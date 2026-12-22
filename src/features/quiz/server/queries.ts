import "server-only";
import { createHash } from "node:crypto";
import { getDb } from "@/lib/db";
import type { ScoreKind } from "@/lib/scoring";
import type { GeneProfile, QuizQuestion, QuizResultData, RankingItem } from "../types";

export const RETAKE_SETTING_KEY = "cho_lam_lai";

// Khoá sắp xếp phương án: xáo khác nhau giữa các sinh viên nhưng cố định với mỗi người,
// nên tải lại trang vẫn đúng thứ tự. Không xáo thì gen hay nằm ở phương án A được lợi.
function shuffleKey(mssv: string, optionId: number) {
	return createHash("sha256").update(`${mssv}:${optionId}`).digest("hex");
}

// Lấy bộ câu hỏi đang bật theo thứ tự hiển thị, phương án xáo theo mã SV.
// Tuyệt đối không lấy bảng diem_dap_an để trình duyệt không biết phương án thuộc mã gen nào.
export async function getActiveQuiz(mssv: string): Promise<QuizQuestion[]> {
	const { data, error } = await getDb()
		.from("cau_hoi")
		.select("id_cau_hoi, noi_dung, thu_tu, dap_an(id_dap_an, noi_dung, is_deleted)")
		.eq("dang_bat", true)
		.eq("is_deleted", false)
		.order("thu_tu", { ascending: true })
		.order("id_cau_hoi", { ascending: true });
	if (error) throw error;

	return data.map(({ dap_an, ...question }) => ({
		...question,
		dap_an: dap_an
			.filter((option) => !option.is_deleted)
			.map(({ id_dap_an, noi_dung }) => ({ id_dap_an, noi_dung }))
			.sort((a, b) => (shuffleKey(mssv, a.id_dap_an) < shuffleKey(mssv, b.id_dap_an) ? -1 : 1)),
	}));
}

export async function getActiveGenes(): Promise<GeneProfile[]> {
	const { data, error } = await getDb()
		.from("mau_gen")
		.select("id_mau_gen, ten_mau, ma_hex, ten_ma_gen, tu_khoa, y_nghia, linh_vuc, ky_nang, thu_tu")
		.eq("is_deleted", false)
		.order("thu_tu", { ascending: true })
		.order("id_mau_gen", { ascending: true });
	if (error) throw error;

	return data.map((row) => ({
		...row,
		tu_khoa: Array.isArray(row.tu_khoa) ? row.tu_khoa : [],
		y_nghia: row.y_nghia ?? "",
		linh_vuc: row.linh_vuc ?? "",
		ky_nang: row.ky_nang ?? "",
	}));
}

export async function getRetakeAllowed(): Promise<boolean> {
	const { data, error } = await getDb()
		.from("cai_dat")
		.select("gia_tri")
		.eq("khoa", RETAKE_SETTING_KEY)
		.maybeSingle();
	if (error) throw error;

	return typeof data?.gia_tri === "boolean" ? data.gia_tri : true;
}

export async function hasQuizResult(mssv: string): Promise<boolean> {
	const { count, error } = await getDb()
		.from("ket_qua")
		.select("id_ket_qua", { count: "exact", head: true })
		.eq("mssv", mssv);
	if (error) throw error;
	return (count ?? 0) > 0;
}

export async function findLatestResultRow(mssv: string) {
	const { data, error } = await getDb()
		.from("ket_qua")
		.select(
			"id_ket_qua, mssv, dap_an_da_chon, bang_xep_hang, top_mau_gen_ids, loai_ket_qua, created_at"
		)
		.eq("mssv", mssv)
		.order("created_at", { ascending: false })
		.order("id_ket_qua", { ascending: false })
		.limit(1)
		.maybeSingle();
	if (error) throw error;
	return data;
}

export function toQuizResult(
	row: NonNullable<Awaited<ReturnType<typeof findLatestResultRow>>>,
	ho_ten: string,
	genes: GeneProfile[],
	cho_lam_lai: boolean
): QuizResultData {
	return {
		id_ket_qua: row.id_ket_qua,
		mssv: row.mssv,
		ho_ten,
		loai_ket_qua: row.loai_ket_qua as ScoreKind,
		top_mau_gen_ids: Array.isArray(row.top_mau_gen_ids) ? (row.top_mau_gen_ids as number[]) : [],
		bang_xep_hang: Array.isArray(row.bang_xep_hang) ? (row.bang_xep_hang as RankingItem[]) : [],
		genes,
		cho_lam_lai,
		created_at: row.created_at,
	};
}

export async function getLatestQuizResult(student: {
	mssv: string;
	ho_ten: string;
}): Promise<QuizResultData | null> {
	const [row, genes, choLamLai] = await Promise.all([
		findLatestResultRow(student.mssv),
		getActiveGenes(),
		getRetakeAllowed(),
	]);
	return row && toQuizResult(row, student.ho_ten, genes, choLamLai);
}
