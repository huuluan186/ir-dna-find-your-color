import { NextResponse } from "next/server";
import { getPublicSound } from "@/features/sound/server/queries";

// Công khai: trang sinh viên (kể cả màn chào, chưa đăng nhập) cần biết nhạc nền đang dùng
export async function GET() {
	try {
		// Mọi máy đang mở trang đều hỏi lại định kỳ: để CDN của Vercel trả lời trong 30 giây, không hỏi CSDL
		return NextResponse.json(await getPublicSound(), {
			headers: { "Cache-Control": "public, s-maxage=30" },
		});
	} catch (error) {
		console.error("Lấy cài đặt âm thanh thất bại:", error);
		return NextResponse.json({ message: "Lỗi hệ thống, vui lòng thử lại sau" }, { status: 500 });
	}
}
