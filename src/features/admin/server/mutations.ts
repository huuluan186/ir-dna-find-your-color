import "server-only";
import { OPTION_LETTERS } from "@/constants/app";
import { RETAKE_SETTING_KEY } from "@/features/quiz/server/queries";
import { getDb } from "@/lib/db";
import { isSameHexColor } from "@/lib/color-name";
import type {
	QuestionOptionInput,
	QuizSettings,
	SaveQuestionInput,
	UpdateColorInput,
} from "../schema";
import type { AdminColorDetail, AdminQuestionDetail } from "../types";
import { getAdminQuestionDetail } from "./queries";

export async function saveQuizSettings(settings: QuizSettings): Promise<QuizSettings> {
	const { error } = await getDb()
		.from("cai_dat")
		.upsert({ khoa: RETAKE_SETTING_KEY, gia_tri: settings.cho_lam_lai });
	if (error) throw error;
	return settings;
}

// Khoá/mở tài khoản sinh viên. Trả null nếu không có mã SV này.
export async function setStudentLocked(mssv: string, locked: boolean) {
	const { data, error } = await getDb()
		.from("sinh_vien")
		.update({ bi_khoa: locked, khoa_luc: locked ? new Date().toISOString() : null })
		.eq("mssv", mssv)
		.select("mssv, bi_khoa, khoa_luc")
		.maybeSingle();
	if (error) throw error;
	return data;
}

// Cập nhật thông tin mã gen. Trả null nếu không tìm thấy mã gen.
export async function updateAdminColor(
	id: number,
	input: UpdateColorInput
): Promise<AdminColorDetail | null> {
	// Kiểm tra trùng tên màu hoặc mã màu với các mã gen khác đang hoạt động
	const { data: existing } = await getDb()
		.from("mau_gen")
		.select("id_mau_gen, ten_mau, ma_hex")
		.eq("is_deleted", false)
		.neq("id_mau_gen", id);

	if (existing && existing.length > 0) {
		const normTenMau = input.ten_mau.trim().toLowerCase();
		const normMaHex = input.ma_hex.trim().toUpperCase();

		const duplicateName = existing.find((c) => c.ten_mau.trim().toLowerCase() === normTenMau);
		if (duplicateName) {
			throw new Error("DUPLICATE_COLOR_NAME");
		}

		// Kiểm tra trùng mã hex tuyệt đối
		const duplicateHex = existing.find((c) => isSameHexColor(c.ma_hex, normMaHex));
		if (duplicateHex) {
			throw new Error("DUPLICATE_COLOR_HEX");
		}
	}

	const { data, error } = await getDb()
		.from("mau_gen")
		.update({
			ten_mau: input.ten_mau,
			ma_hex: input.ma_hex.toUpperCase(),
			ten_ma_gen: input.ten_ma_gen,
			tu_khoa: input.tu_khoa,
			y_nghia: input.y_nghia,
			linh_vuc: input.linh_vuc,
			ky_nang: input.ky_nang,
			updated_at: new Date().toISOString(),
		})
		.eq("id_mau_gen", id)
		.eq("is_deleted", false)
		.select(
			"id_mau_gen, ten_mau, ma_hex, ten_ma_gen, tu_khoa, y_nghia, linh_vuc, ky_nang, thu_tu, created_at, updated_at"
		)
		.maybeSingle();
	if (error) throw error;
	if (!data) return null;

	return {
		...data,
		tu_khoa: Array.isArray(data.tu_khoa) ? data.tu_khoa : [],
		y_nghia: data.y_nghia ?? "",
		linh_vuc: data.linh_vuc ?? "",
		ky_nang: data.ky_nang ?? "",
	};
}

// Thêm mới một mã gen
export async function createAdminColor(input: UpdateColorInput): Promise<AdminColorDetail> {
	// Kiểm tra trùng tên màu hoặc mã màu với các mã gen đang hoạt động
	const { data: existing } = await getDb()
		.from("mau_gen")
		.select("id_mau_gen, ten_mau, ma_hex")
		.eq("is_deleted", false);

	if (existing && existing.length > 0) {
		const normTenMau = input.ten_mau.trim().toLowerCase();
		const normMaHex = input.ma_hex.trim().toUpperCase();

		const duplicateName = existing.find((c) => c.ten_mau.trim().toLowerCase() === normTenMau);
		if (duplicateName) {
			throw new Error("DUPLICATE_COLOR_NAME");
		}

		// Kiểm tra trùng mã hex tuyệt đối
		const duplicateHex = existing.find((c) => isSameHexColor(c.ma_hex, normMaHex));
		if (duplicateHex) {
			throw new Error("DUPLICATE_COLOR_HEX");
		}
	}

	const { data: maxRow } = await getDb()
		.from("mau_gen")
		.select("thu_tu")
		.order("thu_tu", { ascending: false })
		.limit(1)
		.maybeSingle();
	const nextOrder = (maxRow?.thu_tu ?? 0) + 1;

	const { data, error } = await getDb()
		.from("mau_gen")
		.insert({
			ten_mau: input.ten_mau,
			ma_hex: input.ma_hex.toUpperCase(),
			ten_ma_gen: input.ten_ma_gen,
			tu_khoa: input.tu_khoa,
			y_nghia: input.y_nghia,
			linh_vuc: input.linh_vuc,
			ky_nang: input.ky_nang,
			thu_tu: nextOrder,
		})
		.select(
			"id_mau_gen, ten_mau, ma_hex, ten_ma_gen, tu_khoa, y_nghia, linh_vuc, ky_nang, thu_tu, created_at, updated_at"
		)
		.single();
	if (error) throw error;

	return {
		...data,
		tu_khoa: Array.isArray(data.tu_khoa) ? data.tu_khoa : [],
		y_nghia: data.y_nghia ?? "",
		linh_vuc: data.linh_vuc ?? "",
		ky_nang: data.ky_nang ?? "",
	};
}

// Xoá mềm mã gen (is_deleted = true). Trả null nếu không tìm thấy.
// Gen còn gán cho phương án (kể cả câu đang tạm ẩn) thì không cho xoá: xoá là mọi bài nộp đều chấm lỗi.
export async function deleteAdminColor(id: number): Promise<{ id_mau_gen: number } | null> {
	const { data: used, error: usedError } = await getDb()
		.from("diem_dap_an")
		.select("id_dap_an, dap_an!inner(is_deleted)")
		.eq("id_mau_gen", id)
		.eq("dap_an.is_deleted", false)
		.limit(1);
	if (usedError) throw usedError;
	if (used.length > 0) throw new Error("COLOR_IN_USE");

	const { data, error } = await getDb()
		.from("mau_gen")
		.update({
			is_deleted: true,
			deleted_at: new Date().toISOString(),
		})
		.eq("id_mau_gen", id)
		.eq("is_deleted", false)
		.select("id_mau_gen")
		.maybeSingle();
	if (error) throw error;
	return data;
}

// Ghi 4 phương án của một câu và gán mã gen (+1 điểm). Phương án không còn trong form thì xoá mềm.
// shortcut: các bước không nằm chung một transaction, lỗi giữa chừng thì admin phải lưu lại;
// cần tuyệt đối thì chuyển sang một hàm Postgres.
async function saveQuestionOptions(
	id_cau_hoi: number,
	input: QuestionOptionInput[],
	existingIds: number[]
) {
	const db = getDb();
	const now = new Date().toISOString();
	const options = input.map((option, i) => ({ ...option, thu_tu: i + 1 }));
	const keptIds = new Set(options.map((o) => o.id_dap_an).filter((id) => id !== undefined));

	const saved = await Promise.all(
		options.map(({ id_dap_an, id_mau_gen, noi_dung, thu_tu }) => {
			const query =
				id_dap_an !== undefined && existingIds.includes(id_dap_an)
					? db
							.from("dap_an")
							.update({ noi_dung, thu_tu, updated_at: now })
							.eq("id_dap_an", id_dap_an)
					: db.from("dap_an").insert({ id_cau_hoi, noi_dung, thu_tu });
			return query
				.select("id_dap_an")
				.single()
				.then(({ data, error }) => {
					if (error) throw error;
					return { id_dap_an: data.id_dap_an, id_mau_gen, diem: 1 };
				});
		})
	);

	const { error: pointError } = await db
		.from("diem_dap_an")
		.upsert(saved, { onConflict: "id_dap_an" });
	if (pointError) throw pointError;

	const removedIds = existingIds.filter((id) => !keptIds.has(id));
	if (removedIds.length === 0) return;
	const { error: removeError } = await db
		.from("dap_an")
		.update({ is_deleted: true, deleted_at: now })
		.in("id_dap_an", removedIds);
	if (removeError) throw removeError;
}

// Thêm mới một câu hỏi kèm các phương án và mã gen
export async function createAdminQuestion(input: SaveQuestionInput): Promise<AdminQuestionDetail> {
	// Tạo ở trạng thái tạm ẩn, đủ phương án rồi mới bật: lỗi giữa chừng thì câu thiếu không lọt vào bộ đề
	const { data, error } = await getDb()
		.from("cau_hoi")
		.insert({ noi_dung: input.noi_dung, thu_tu: input.thu_tu, dang_bat: false })
		.select("id_cau_hoi")
		.single();
	if (error) throw error;

	await saveQuestionOptions(data.id_cau_hoi, input.dap_an, []);
	if (input.dang_bat) await toggleAdminQuestionStatus(data.id_cau_hoi, true);

	const created = await getAdminQuestionDetail(data.id_cau_hoi);
	if (!created) throw new Error("Không thể tải thông tin câu hỏi vừa tạo");
	return created;
}

// Cập nhật câu hỏi và các phương án. Trả null nếu không tìm thấy câu hỏi.
export async function updateAdminQuestion(
	id: number,
	input: SaveQuestionInput
): Promise<AdminQuestionDetail | null> {
	const current = await getAdminQuestionDetail(id);
	if (!current) return null;

	await saveQuestionOptions(
		id,
		input.dap_an,
		current.dap_an.map((option) => option.id_dap_an)
	);

	// Ghi câu hỏi sau cùng: phương án lưu lỗi thì câu đang ẩn không bị bật lên
	const { error } = await getDb()
		.from("cau_hoi")
		.update({
			noi_dung: input.noi_dung,
			thu_tu: input.thu_tu,
			dang_bat: input.dang_bat,
			updated_at: new Date().toISOString(),
		})
		.eq("id_cau_hoi", id)
		.eq("is_deleted", false);
	if (error) throw error;

	return getAdminQuestionDetail(id);
}

// Bật hoặc tắt trạng thái hoạt động của câu hỏi. Chỉ bật được câu có đủ 4 phương án đã gán mã gen
export async function toggleAdminQuestionStatus(
	id: number,
	dang_bat: boolean
): Promise<{ id_cau_hoi: number; dang_bat: boolean } | null> {
	if (dang_bat) {
		const question = await getAdminQuestionDetail(id);
		if (!question) return null;
		const complete =
			question.dap_an.length === OPTION_LETTERS.length &&
			question.dap_an.every((option) => option.id_mau_gen > 0);
		if (!complete) throw new Error("QUESTION_INCOMPLETE");
	}

	const { data, error } = await getDb()
		.from("cau_hoi")
		.update({
			dang_bat,
			updated_at: new Date().toISOString(),
		})
		.eq("id_cau_hoi", id)
		.eq("is_deleted", false)
		.select("id_cau_hoi, dang_bat")
		.maybeSingle();

	if (error) throw error;
	return data;
}

// Xoá mềm câu hỏi (is_deleted = true) và các phương án liên quan
export async function deleteAdminQuestion(id: number): Promise<{ id_cau_hoi: number } | null> {
	const db = getDb();
	const now = new Date().toISOString();

	const { data, error } = await db
		.from("cau_hoi")
		.update({
			is_deleted: true,
			deleted_at: now,
		})
		.eq("id_cau_hoi", id)
		.eq("is_deleted", false)
		.select("id_cau_hoi")
		.maybeSingle();

	if (error) throw error;
	if (!data) return null;

	// Soft-delete các phương án đi kèm
	await db
		.from("dap_an")
		.update({
			is_deleted: true,
			deleted_at: now,
		})
		.eq("id_cau_hoi", id)
		.eq("is_deleted", false);

	return data;
}

// Xoá một bản ghi kết quả làm bài (dùng khi dọn dữ liệu test). Trả null nếu không tìm thấy.
export async function deleteAdminResult(id: number): Promise<{ id_ket_qua: number } | null> {
	const { data, error } = await getDb()
		.from("ket_qua")
		.delete()
		.eq("id_ket_qua", id)
		.select("id_ket_qua")
		.maybeSingle();

	if (error) throw error;
	return data;
}
