import "server-only";
import { findStudent } from "@/features/auth/server/queries";
import { getDb } from "@/lib/db";
import { score, type ScoreInput } from "@/lib/scoring";
import type { QuizResultData, RankingItem } from "../types";
import { findLatestResultRow, getActiveGenes, getRetakeAllowed, toQuizResult } from "./queries";

export type SubmitQuizErrorCode =
	"unauthorized" | "account_locked" | "retake_disabled" | "invalid_submission";

export class SubmitQuizError extends Error {
	constructor(
		public readonly code: SubmitQuizErrorCode,
		public readonly status: number
	) {
		super(code);
	}
}

// Cùng một bài gửi lại trong khoảng này là do mất phản hồi, không phải làm lại
const RESEND_WINDOW_MS = 10 * 60 * 1000;

type RawPoint = { id_mau_gen: number; diem: number };
type RawOption = {
	id_dap_an: number;
	thu_tu: number;
	is_deleted: boolean;
	diem_dap_an: RawPoint | RawPoint[] | null;
};

function extractColorId(raw: RawOption["diem_dap_an"]): number | null {
	if (!raw) return null;
	const first = Array.isArray(raw) ? raw[0] : raw;
	return first ? first.id_mau_gen : null;
}

async function getScoringQuestions(): Promise<ScoreInput["questions"]> {
	const { data, error } = await getDb()
		.from("cau_hoi")
		.select(
			"id_cau_hoi, thu_tu, dap_an(id_dap_an, thu_tu, is_deleted, diem_dap_an(id_mau_gen, diem))"
		)
		.eq("dang_bat", true)
		.eq("is_deleted", false)
		.order("thu_tu", { ascending: true })
		.order("id_cau_hoi", { ascending: true });
	if (error) throw error;

	return data.map((q) => {
		const options = (q.dap_an as unknown as RawOption[])
			.filter((opt) => !opt.is_deleted)
			.sort((a, b) => a.thu_tu - b.thu_tu || a.id_dap_an - b.id_dap_an)
			.flatMap((opt) => {
				const colorId = extractColorId(opt.diem_dap_an);
				return colorId !== null ? [{ id: opt.id_dap_an, colorId }] : [];
			});
		return { id: q.id_cau_hoi, options };
	});
}

export async function submitQuiz(mssv: string, selected: number[]): Promise<QuizResultData> {
	const [student, choLamLai, genes, questions, latest] = await Promise.all([
		findStudent(mssv),
		getRetakeAllowed(),
		getActiveGenes(),
		getScoringQuestions(),
		findLatestResultRow(mssv),
	]);

	if (!student) throw new SubmitQuizError("unauthorized", 401);
	if (student.bi_khoa) throw new SubmitQuizError("account_locked", 403);

	// Bài đã lưu nhưng phản hồi bị mất thì máy sinh viên tự gửi lại: trả kết quả cũ, không ghi thêm lượt.
	// shortcut: hai lần gửi đến đúng cùng lúc vẫn ghi hai dòng; cần chặn tuyệt đối thì thêm cột mã lần nộp UNIQUE.
	if (
		latest &&
		String(latest.dap_an_da_chon) === String(selected) &&
		Date.now() - Date.parse(latest.created_at) < RESEND_WINDOW_MS
	) {
		return toQuizResult(latest, student.ho_ten, genes, choLamLai);
	}

	if (!choLamLai && latest) throw new SubmitQuizError("retake_disabled", 403);

	let scored: ReturnType<typeof score>;
	try {
		scored = score({
			colorIds: genes.map((gene) => gene.id_mau_gen),
			questions,
			selected,
		});
	} catch {
		throw new SubmitQuizError("invalid_submission", 400);
	}

	const geneMap = new Map(genes.map((gene) => [gene.id_mau_gen, gene]));
	const bang_xep_hang: RankingItem[] = scored.points.map((pt) => ({
		id_mau_gen: pt.colorId,
		ten_mau: geneMap.get(pt.colorId)?.ten_mau ?? "",
		diem: pt.points,
	}));

	const row = {
		mssv,
		dap_an_da_chon: selected,
		bang_xep_hang,
		top_mau_gen_ids: scored.topColorIds,
		loai_ket_qua: scored.kind,
	};
	const { data: inserted, error: insertError } = await getDb()
		.from("ket_qua")
		.insert(row)
		.select("id_ket_qua, created_at")
		.single();
	if (insertError) throw insertError;

	return toQuizResult({ ...row, ...inserted }, student.ho_ten, genes, choLamLai);
}
