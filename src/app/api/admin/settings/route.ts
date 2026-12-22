import { NextResponse } from "next/server";
import { quizSettingsSchema } from "@/features/admin/schema";
import { saveQuizSettings } from "@/features/admin/server/mutations";
import { getRetakeAllowed } from "@/features/quiz/server/queries";
import { isAdmin } from "@/lib/session";

export async function GET() {
	if (!(await isAdmin())) return NextResponse.json({ message: "Chưa đăng nhập" }, { status: 401 });

	try {
		return NextResponse.json({ cho_lam_lai: await getRetakeAllowed() });
	} catch (error) {
		console.error("Lấy cài đặt bài trắc nghiệm thất bại:", error);
		return NextResponse.json({ message: "Lỗi hệ thống, vui lòng thử lại sau" }, { status: 500 });
	}
}

export async function PUT(request: Request) {
	if (!(await isAdmin())) return NextResponse.json({ message: "Chưa đăng nhập" }, { status: 401 });

	const parsed = quizSettingsSchema.safeParse(await request.json().catch(() => null));
	if (!parsed.success) {
		return NextResponse.json({ message: "Dữ liệu không hợp lệ" }, { status: 400 });
	}

	try {
		return NextResponse.json(await saveQuizSettings(parsed.data));
	} catch (error) {
		console.error("Lưu cài đặt bài trắc nghiệm thất bại:", error);
		return NextResponse.json({ message: "Lỗi hệ thống, vui lòng thử lại sau" }, { status: 500 });
	}
}
