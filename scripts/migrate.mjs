// Chạy các file trong supabase/migrations/ lên CSDL trong biến DB_URL (chỉ file chưa chạy).
// Local: npm run db:migrate (đọc .env.local). Vercel: gọi từ vercel-build, chỉ chạy ở Production.
import { spawnSync } from "node:child_process";
import { setTimeout as wait } from "node:timers/promises";

if (process.env.VERCEL && process.env.VERCEL_ENV !== "production") {
	console.log("Bỏ qua migration: không phải môi trường Production.");
	process.exit(0);
}

if (!process.env.DB_URL) {
	console.error("Thiếu biến môi trường DB_URL (chuỗi Session pooler của Supabase).");
	process.exit(1);
}

// Pooler của Supabase đôi lúc tự ngắt kết nối làm hỏng cả lần deploy: trên Vercel thử lại tối đa 3 lần.
// Chạy lại an toàn vì db push bỏ qua các file đã chạy.
const maxAttempts = process.env.VERCEL ? 3 : 1;
let status = 1;
for (let attempt = 1; attempt <= maxAttempts; attempt++) {
	const result = spawnSync("npx", ["supabase", "db", "push", "--db-url", process.env.DB_URL], {
		stdio: "inherit",
		shell: true,
	});
	status = result.status ?? 1;
	if (status === 0 || attempt === maxAttempts) break;
	console.warn(`Migration lỗi (lần ${attempt}/${maxAttempts}), thử lại sau 15 giây.`);
	await wait(15_000);
}
process.exit(status);
