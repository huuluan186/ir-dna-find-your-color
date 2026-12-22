# TIẾN ĐỘ & BÀN GIAO - IR DNA – FIND YOUR COLOR

File này để một AI (hoặc người) mới vào dự án nắm nhanh: dự án là gì, đã làm tới đâu, việc gì tiếp theo. **Cập nhật file này mỗi khi xong một bước.** Cập nhật lần cuối: 22/12/2026.

> **Hiện trạng:** mọi màn sinh viên và 6 trang quản trị đã xong, đọc dữ liệu thật. Việc còn lại ở mục 5. Mục 3, 4 và nhật ký phía dưới là lịch sử, có chỗ đã được thay thế; cách hệ thống đang chạy xem `kien_truc.md` và `docs/huong-dan-su-dung.md`.

Đọc theo thứ tự: `AGENTS.md` → `.ai/rules/quy_tac_code.md` → file này → `.ai/system/kien_truc.md` → `.ai/system/thiet_ke_csdl.md`.

---

## 1. DỰ ÁN LÀ GÌ

Web app trắc nghiệm cho **Trạm 2 "FIND YOUR COLOR"** của triển lãm **IDENTITY (WHO WE ARE) – IR DNA**, môn Nhập môn Quan hệ quốc tế, HUFLIT. Sinh viên quét mã QR tại trạm, làm bài trắc nghiệm trên điện thoại, nhận **mã gen màu sắc** nổi bật (1 trong 6 gen), rồi sang Trạm 3 tìm hiểu lĩnh vực nghề nghiệp. Nhóm tổ chức có trang `/admin` để sửa nội dung, xem thống kê, xuất CSV, in mã QR.

- Kết quả chỉ mang tính tham khảo, không phải công cụ đánh giá tâm lý (phải có dòng lưu ý này trên trang kết quả).
- Công nghệ: Next.js 16 (App Router) + React 19 + TypeScript, Mantine 9, TanStack Query 5, Supabase Postgres, deploy Vercel. Chi tiết ở `kien_truc.md` mục 8.

**Nội dung thật từ nhóm tổ chức** nằm trong `docs/`:
- `docs/noi-dung-web.md`: **bộ 12 câu hỏi chính thức, bảng gán mã gen, quy tắc tính điểm, nội dung 6 gen hiển thị trên trang kết quả, checklist trước triển lãm.** Đây là nguồn sự thật cho nội dung và luật chấm.
- `docs/kich-ban-trien-lam.pdf`: kịch bản tổng thể 4 trạm của triển lãm (bối cảnh, không có yêu cầu kỹ thuật).

## 2. QUY ƯỚC LÀM VIỆC VỚI HUU (CHỦ DỰ ÁN)

- Làm trên nhánh `develop`, commit 1 dòng đúng chuẩn `quy_tac_code.md` mục 1, stage từng file, push `develop` rồi tạo PR vào `main`. Merge `main` là deploy bản chạy thật (kèm chạy migration).
- **Không tự chạy `npm run dev`** hay mở server; Huu tự chạy. Được chạy lệnh một lần rồi thoát (`tsc`, `next build`, `eslint`, `prettier`).
- **Không viết unit test**, không cài Vitest. Muốn kiểm tra logic thì viết script tạm, chạy (`node --experimental-strip-types`), xong xoá, không commit.
- Làm **từng bước nhỏ**, xong một bước thì báo kết quả rồi dừng, chờ Huu chọn bước tiếp.
- Trả lời Huu bằng tiếng Việt.

## 3. ĐÃ LÀM XONG

| Phần | File | Ghi chú |
| :--- | :--- | :--- |
| Khung dự án | `package.json`, `next.config.ts`, `postcss.config.mjs`, `.prettierrc`, `eslint.config.mjs` | Prettier 1 TAB. PostCSS preset Mantine |
| Theme, font, Providers | `src/theme.ts`, `src/app/layout.tsx`, `src/components/shared/Providers.tsx` | Màu chính `dna` (#1E4FA3), Be Vietnam Pro, QueryClient + devtools khi dev |
| Khung giao diện sinh viên | `src/components/shared/StudentFrame.tsx` + `.module.css` | Toàn màn hình trên điện thoại, thẻ 480px ở giữa từ 768px |
| Màn chào tạm | `src/app/page.tsx` | Chỉ có tiêu đề, chưa có form |
| Hằng số | `src/constants/` (`routes`, `api-endpoints`, `query-keys`, `assets`, `app`) | Đã khai báo sẵn đường dẫn cho mọi trang/API dự kiến |
| QueryClient | `src/lib/query-client.ts` | Server tạo mới mỗi request, trình duyệt dùng một bản |
| CSDL | `supabase/migrations/0001_init.sql`, `0002_update_quiz_results.sql` | 7 bảng, bật RLS. **Chưa chạy migration trên Supabase thật**; thông tin local trong `.env` chưa được xác nhận là project dùng cho app |
| Dữ liệu quiz | `src/mock-data/quiz.ts` | Đã thay bằng 12 câu, 48 phương án và 6 gen chính thức từ `docs/noi-dung-web.md`; dữ liệu vẫn ở mock-data nên giao diện cần badge "P" cho đến khi chuyển sang CSDL |
| Chấm điểm | `src/lib/scoring.ts` | Đã viết lại theo `kien_truc.md` mục 4: mỗi lựa chọn +1, xác thực mỗi câu có một đáp án, giữ nguyên đồng hạng và trả `kind` |
| Màn chào + form sinh viên | `src/app/page.tsx`, `src/components/student/WelcomeForm.tsx`, `src/components/shared/PrototypeBadge.tsx` | Có form MSSV/họ tên, dữ liệu sinh viên mẫu và badge "P" dùng chung; hiện chưa lưu dữ liệu hay nối sang luồng quiz |

Màn mở đầu đã được chỉnh thành bố cục hai cột trên desktop, một cột trên mobile; có bộ điều khiển ngôn ngữ Việt/Anh bằng `next-intl` và giao diện sáng/tối ở cấp ứng dụng. Nội dung tiếng Anh/Việt hiện áp dụng cho màn mở đầu và form. Thay đổi đang ở working tree, chưa commit/deploy.

Build `next build` chạy qua, `tsc` không lỗi (14/10/2026).

Đã deploy prototype lên Vercel: <https://ir-dna-find-your-color.vercel.app>. `.github/workflows/ci.yml` hiện được chỉnh để chỉ chạy khi có PR vào `main`; thay đổi workflow chưa commit/deploy. Vercel GitHub integration **chưa kết nối**; sau khi kết nối, cần đặt `main` làm Production Branch để merge mới tự deploy production.

**Thư viện chưa cài** (có trong `kien_truc.md` mục 8 nhưng chưa có trong `package.json`): `@mantine/notifications`, `@mantine/charts` + `recharts`, `motion`, `canvas-confetti`, `qrcode.react`; dev: `@types/canvas-confetti` (đã cài: `howler`, `zzfx`, `@types/howler`, `@supabase/supabase-js`, `zod`, `jose`, `server-only`, `@mantine/form`). Cài khi bước nào cần tới, hỏi Huu trước.

## 4. NỘI DUNG THẬT KHÁC THIẾT KẾ CŨ (ĐÃ CHỐT 14/10/2026)

Mock-data, `scoring.ts`, `thiet_ke_csdl.md` và migration `0001` được viết **trước** khi có nội dung thật. `kien_truc.md` mục 2–4 đã sửa theo nội dung thật. So với `docs/noi-dung-web.md`:

| # | Thiết kế hiện tại | Nội dung thật yêu cầu |
| :---: | :--- | :--- |
| 1 | 8–10 câu | **12 câu**, mỗi câu 4 phương án, 3–5 phút |
| 2 | Mỗi đáp án cộng 1–5 điểm cho 1–3 màu (admin: chính +3, phụ +1) | **Mỗi phương án gán đúng 1 gen, cộng 1 điểm.** Tổng điểm 6 gen luôn = 12 |
| 3 | Phần trăm = điểm / điểm tối đa, xếp hạng, phá hoà theo câu gần cuối, trộn màu riêng 2 màu đầu | **Gen điểm cao nhất thắng. Không phá hoà.** 2 gen hoà: "DNA kết hợp" (VD Gen Đỏ × Gen Cam). ≥3 gen hoà: hiện tất cả. Cả 6 bằng nhau (2 điểm mỗi gen): "DNA đa sắc" + câu thông báo riêng |
| 4 | 6 màu tự đặt: Lam/Ngoại giao, Vàng/Truyền thông, Tím/Chiến lược, Cam/Kinh tế đối ngoại, Xanh lá/Phát triển bền vững, Đỏ/Lãnh đạo | 6 gen thật: **Đỏ – Người dẫn dắt, Cam – Người kết nối, Vàng – Người truyền cảm hứng, Xanh lá – Người kiến tạo, Xanh dương – Người phân tích, Tím – Người sáng tạo chiến lược**. Mã hex: xem bảng dưới |
| 5 | `mau_gen` có `tu_khoa`, `ky_nang` | Đã thêm vào thiết kế và migration `0002` ngày 15/10/2026 |
| 6 | `ket_qua` lưu `top_mau_gen_ids` + `loai_ket_qua` | Đã thay `id_mau_chinh`/`ma_hex_rieng` bằng migration `0002`; kết quả cũ được chuyển thành loại `don` |
| 7 | Nhập mã SV (+ họ tên) trước khi làm bài | Tài liệu chỉ nói: trang mở đầu có nút **"Bắt đầu khám phá"**, không nhắc đăng nhập. **Huu chốt giữ bước nhập mã SV** |
| 8 | Thanh tiến độ dạng chuỗi DNA | Có thanh tiến trình kiểu **"Câu 3/12"**, bắt buộc chọn đáp án mới qua câu, cuối bài nút **"Xem kết quả IR DNA"** |
| 9 | Không xáo đáp án | Nếu xáo thứ tự phương án thì gen phải đi theo phương án, không theo chữ A/B/C/D |

Câu chốt cuối trang kết quả và câu thông báo "DNA đa sắc" lấy nguyên văn trong file nội dung.

**Huu đã chốt:**
- **Làm đúng theo tài liệu nội dung:** bỏ phần trăm, bỏ phá hoà, bỏ trộn màu riêng.
- **Vẫn giữ bước nhập mã SV** (+ họ tên lần đầu) trước khi làm bài, dù tài liệu không nhắc.
- **Mã màu do AI tự chọn**, admin sửa sau bằng color picker (`ColorInput` của Mantine). Mã đã chọn:

| Gen | Tên | Mã hex |
| :--- | :--- | :--- |
| Đỏ | Người dẫn dắt | `#E53935` |
| Cam | Người kết nối | `#FB8C00` |
| Vàng | Người truyền cảm hứng | `#FDD835` |
| Xanh lá | Người kiến tạo | `#43A047` |
| Xanh dương | Người phân tích | `#1E4FA3` (trùng màu chính của theme) |
| Tím | Người sáng tạo chiến lược | `#8E24AA` |

Vàng sáng, chữ đặt trên nền vàng phải dùng màu tối.

## 5. VIỆC TIẾP THEO

0. **Chặn triển lãm:** ngày 22/12/2026 `ir-dna-find-your-color.vercel.app` chuyển khách sang trang đăng nhập Vercel. Huu cần tắt Deployment Protection cho Production, đồng thời đặt vùng máy chủ là Singapore, cùng vùng với Supabase prod (`docs/huong-dan-su-dung.md` mục 3.4).
1. Merge PR `develop` → `main`, chờ Vercel deploy xong.
2. Kiểm tra trên bản chạy thật: đủ biến môi trường (danh sách ở `docs/huong-dan-su-dung.md` mục 3.1), Redirect URI trên Azure, đăng nhập bằng email sinh viên thật.
3. Thử trên iPhone Safari, Chrome Android, trong Zalo, trên laptop. Thử tắt mạng đúng lúc nộp bài.
4. Chạy checklist triển lãm (`docs/huong-dan-su-dung.md` mục 4), in và quét thử mã QR.

Chưa làm, chờ Huu quyết định: dịch câu hỏi và nội dung gen sang tiếng Anh (hiện chỉ có chữ giao diện), nút lưu/chia sẻ ảnh kết quả.

Luật chưa khớp code, chờ Huu chốt: `quy_tac_code.md` ghi chuyển động dùng Motion (thực tế dùng CSS, chưa cài Motion) và giao diện sinh viên nằm trong khung ~480px trên desktop (thực tế có bố cục rộng riêng).

## 6. NHẬT KÝ

Cấu trúc component đã được gom theo thư mục riêng; mỗi component có index.ts, TSX và CSS Module tương ứng, còn app import qua barrel index.ts. Thay đổi chưa commit.
Màn chào desktop được thu gọn theo chiều cao viewport thấp; trên màn hình cao và mobile giữ bố cục hiện tại.

Màn làm bài `/quiz` (15/10/2026, chưa commit): `src/app/quiz/page.tsx` + `src/components/student/QuizScreen/` đọc `MOCK_CAU_HOI`, tiến độ "Câu x/12", phím 1–4/A–D chọn, Enter qua câu, cuối bài gọi `score()` và hiện tạm tên gen nổi bật. Form chào đã chuyển sang `/quiz` sau khi nhập hợp lệ (bỏ lời chào tạm). Còn thiếu: badge "P" trên màn làm bài, màn chờ giải mã, màn kết quả đầy đủ, nội dung câu hỏi chưa dịch tiếng Anh, chưa lưu sinh viên/đáp án.

CSDL + deploy (15/10/2026, chưa merge vào `main`): migration `0003_seed_noi_dung.sql` nạp 6 gen, 12 câu, 48 phương án chính thức. Đã chạy `0001`–`0003` lên project Supabase **dev** (`qyodfhyjerlbovrrzzhb`, dùng trong `.env.local`). Project **prod** là `fppcvertxbaevhjemrwi`; biến `DB_URL` (Session pooler, chỉ Production) đã có trên Vercel. `npm run db:migrate` chạy tay ở local (đọc `DB_URL` từ `.env.local`); trên Vercel script `vercel-build` tự chạy `scripts/migrate.mjs` rồi `next build`, chỉ ở Production. Vercel đã kết nối GitHub nên merge vào `main` tự deploy (bỏ ý định viết `cd.yml`). Đã thêm Vercel Speed Insights. Còn thiếu trên Vercel: `SUPABASE_URL`, `SUPABASE_SERVICE_ROLE_KEY` của prod, `SESSION_SECRET`, `ADMIN_PASSWORD`.
Việc tiếp theo: `src/lib/db.ts`, route `api/quiz` (bỏ gen khỏi phương án), hook TanStack Query, `QuizScreen` đọc từ API rồi gỡ badge "P", rồi `api/quiz/submit`.

Đăng nhập thật (15/10/2026, chưa commit): `POST /api/auth/student` (`src/app/api/auth/student/route.ts`) kiểm tra Zod theo cột `sinh_vien` (`src/features/auth/schema.ts`, dùng chung với form), mã SV đã có thì giữ họ tên đã lưu, chưa có thì thêm, rồi đặt cookie JWT httpOnly 7 ngày (`src/lib/session.ts`, `src/lib/db.ts`). Form dùng `@mantine/form`, lỗi tự ẩn khi bấm vào ô; `/quiz` chuyển về `/` nếu chưa có phiên. Đã bỏ `mock-data/student.ts`. Cần thêm `SESSION_SECRET` (≥ 32 ký tự) vào `.env.local` và Vercel; prod còn cần `SUPABASE_URL`, `SUPABASE_SERVICE_ROLE_KEY`. Dòng "Dữ liệu thử" trên form vẫn còn, bỏ khi chốt.
Đăng nhập đổi sang 2 bước đúng `kien_truc.md` mục 3: nhập mã SV → đã có thì đăng nhập luôn và hiện "Chào {tên}" để xác nhận; chưa có thì server trả `{ need_name: true }`, form hiện thêm ô họ tên rồi gửi lại. Badge "P" và dòng "Dữ liệu thử" đã bỏ theo yêu cầu Huu (dù `/quiz` vẫn đọc mock-data).

**Migration prod (15/10/2026):** `0001`, `0002` từng chạy tay trên prod nên phải ghi bù vào `supabase_migrations.schema_migrations`. **Từ nay không chạy migration tay trong SQL Editor**: thêm file vào `supabase/migrations/` rồi merge `main` (Vercel tự chạy), local dùng `npm run db:migrate`.

Trang admin bước 1 (15/10/2026, chưa commit): đăng nhập bằng `ADMIN_PASSWORD` (`/admin/login`, `POST/DELETE /api/auth/admin`, cookie 12 giờ, khoá IP 15 phút sau 5 lần sai, đếm trong bộ nhớ từng instance). `src/proxy.ts` chặn `/admin/*` và `/api/admin/*`; layout `(dashboard)` và từng API kiểm tra lại phiên. Token sinh viên/admin tách bằng `audience` (cookie sinh viên cũ phải đăng nhập lại). Trang `/admin/sinh-vien`: danh sách, tìm không dấu theo mã SV/họ tên, phân trang 20 dòng ở client; `/admin/sinh-vien/[mssv]`: thông tin + lịch sử làm bài (loại kết quả, gen nổi bật, điểm 6 gen). Dữ liệu SSR prefetch + `HydrationBoundary`. Chưa có: sửa/xoá sinh viên, xuất CSV, các trang gen/câu hỏi/kết quả/QR.

Trang admin bước 2 (15/10/2026): sidebar (`AppShell` layout alt, menu khai báo ở `src/constants/admin-nav.ts`, mục chưa làm có nhãn "Sắp có"), banner tiêu đề trang, bảng sinh viên sắp xếp từng cột + cột `#` + cột "Thao tác" dính phải, phân trang ở client (4/8/10/15/20, mặc định 8 desktop, 4 điện thoại, `ADMIN_TABLE`), bảng cuộn bên trong để trang không cuộn, xem chi tiết bằng modal (form ô disabled). Theme: mọi ô disabled in nghiêng. URL trang đổi chỉ ở `ROUTES`: `ROUTE_TO_PAGE_DIR` + rewrites/redirects trong `next.config.ts` map về thư mục thật (đổi xong phải khởi động lại dev server). Dev: `turbopackFileSystemCacheForDev: false`, có `npm run dev:clean`.
Biến môi trường Production cần có trên Vercel: `DB_URL`, `SUPABASE_URL`, `SUPABASE_SERVICE_ROLE_KEY`, `SESSION_SECRET`, `ADMIN_PASSWORD`.

Âm thanh (16/10/2026, chưa commit): nhạc nền + tiếng bấm cho mọi trang sinh viên (cả màn đăng nhập), nút bật/tắt tiếng cạnh VI/EN, trang admin `/admin/am-thanh` (menu "Cài đặt hệ thống → Âm thanh": bật/tắt nhạc, âm lượng, hiệu ứng, chọn 1 trong 3 bài CC0 có sẵn hoặc bài tải lên MP3/M4A ≤ 4 MB, nghe thử, xoá; tự lưu mỗi thao tác, không có nút Lưu). Màn làm bài: tiếng chọn đáp án, câu tiếp, câu trước, xem kết quả; Enter trên đáp án đang focus nay qua câu tiếp (trước đây bấm lại đáp án). Migration `0004_am_thanh.sql` (bảng `nhac_nen`, `cai_dat.am_thanh`, bucket Storage `am-thanh`) **chưa chạy** trên dev: chạy `npm run db:migrate`; chưa chạy thì trang sinh viên vẫn phát bài mặc định, còn trang admin Âm thanh báo "Không tải được dữ liệu". Chi tiết: `.ai/system/am_thanh.md`.

Quản lý người dùng (16/10/2026, chưa commit): trang `/admin/quan-ly-nguoi-dung` đổi chữ "Sinh viên" thành "Người dùng", thêm cột Vai trò, Trạng thái; dòng "admin" (mật khẩu chung, Huu chốt **không** làm tài khoản admin riêng) ghim đầu bảng, không khoá được. Khoá/mở sinh viên (`PATCH /api/admin/students/[mssv]`, optimistic update; khoá có hỏi lại). Migration `0005_khoa_tai_khoan.sql` (`sinh_vien.bi_khoa`, `khoa_luc`) **đã chạy trên dev**. Bị khoá: đăng nhập trả 403, form báo "Tài khoản này đã bị khoá"; `/quiz` kiểm tra lại CSDL mỗi lần tải trang. **Khi làm `api/quiz/submit` phải từ chối sinh viên `bi_khoa`.**

Tách UI quản trị dùng chung (17/10/2026): tách bảng dữ liệu, nút thao tác dòng và modal chi tiết từ `StudentTable`, `StudentDetail`, `SoundSettings` thành 3 bộ component dùng chung trong `src/components/admin/` để các menu quản lý tiếp theo (`Mã gen`, `Câu hỏi`, `Kết quả`) áp dụng thống nhất:
- `AdminDataTable` (`AdminDataTable`, `AdminPinnedRow`, `AdminCellButton`, `AdminBadge`, `AdminStatusBadge`, `adminTableClasses`, `normalizeSearch`, `matchesSearch`): tìm kiếm không dấu, sắp xếp theo cột, phân trang client theo thiết bị, dòng ghim đầu bảng, cột `#` và cột `Thao tác` dính phải.
- `AdminRowActions` (`AdminIconAction`, `AdminConfirmAction`, `AdminToggleAction`): nút icon có Tooltip (hỗ trợ `disabled` vẫn hiện Tooltip), nút hành động nguy hiểm có Popover xác nhận (khoá tài khoản, xoá bài nhạc...), nút bật/tắt 2 chiều.
- `AdminDetailModal` (`AdminDetailModal`, `useDetailModal`, `AdminDetailShell`, `AdminFieldset`, `AdminReadonlyGrid`): quản lý mở/đóng modal giữ nội dung khi chạy hiệu ứng đóng, khung tải/lỗi (`AdminSkeleton`), nhóm `Fieldset` và lưới ô chỉ đọc `TextInput disabled`.

Nối màn làm bài `/quiz` vào CSDL thật & bỏ `mock-data` (17/10/2026): tạo lát cắt `src/features/quiz/` (`types.ts`, `server/queries.ts`, `client/api.ts`, `client/hooks.ts`), route `GET /api/quiz` (`src/app/api/quiz/route.ts`) trả danh sách câu hỏi và đáp án đang bật từ CSDL (đã loại bỏ thông tin mã gen/điểm). `/quiz/page.tsx` prefetch bộ đề ở SSR qua `HydrationBoundary`, `QuizScreen` đọc từ `useQuiz()` (`staleTime: Infinity`). Đã xoá `src/mock-data/quiz.ts`. Sửa `src/lib/sound.ts`: tắt `Howler.autoSuspend`, luôn lấy `Howler.ctx` hiện tại cho ZzFX và tự `resume()` khi người dùng bấm (khắc phục lỗi mất tiếng hiệu ứng khi `Howler._unlockAudio()` đóng `ctx` đầu tiên trên thiết bị 48 kHz).

Nộp bài trắc nghiệm, màn giải mã & màn kết quả `/result` (18/10/2026):
- Backend nộp bài & lấy kết quả: `src/features/quiz/schema.ts` (Zod kiểm tra mảng `selected`), `src/features/quiz/server/mutations.ts` (`submitQuiz` kiểm tra phiên, chặn sinh viên `bi_khoa`, kiểm tra `cai_dat.cho_lam_lai`, gọi `score()` từ `src/lib/scoring.ts` và lưu snapshot vào bảng `ket_qua`), `src/features/quiz/server/queries.ts` (`getLatestQuizResult`, `getActiveGenes`, `getRetakeAllowed`), `src/app/api/quiz/submit/route.ts` (`GET`/`POST`), `useSubmitQuiz()` (`retry: 3` với backoff cho lỗi mạng/5xx) và `useLatestResult()`.
- Âm thanh & pháo hoa chúc mừng: bổ sung hiệu ứng ZzFX `"decode"` (khi bắt đầu giải mã) và `"celebrate"` (chuỗi hợp âm 3 nốt nhẹ nhàng khi mở kết quả) trong `src/lib/sound.ts`; tạo `src/lib/confetti.ts` dùng `canvas-confetti` bắn pháo hoa giấy theo đúng mã màu hex của các gen dẫn đầu của sinh viên (tự tắt khi bật `prefers-reduced-motion`). Đặt mặc định tắt nhạc nền (`nhac_nen: null`) ở `DEFAULT_SOUND_SETTINGS` và CSDL; ẩn nút icon loa ở góc trên trang người dùng khi nhạc nền đang tắt (vẫn giữ đầy đủ âm thanh hiệu ứng bấm nút).
- Giao diện động mượt mà ở `/quiz` và `/result`: `QuizScreen` có chuyển động trượt theo hướng câu trước/sau, đáp án xuất hiện so le (stagger), hiệu ứng chọn đáp án và màn chờ giải mã vòng xoáy 6 sắc màu IR DNA; `/result` (`src/app/result/page.tsx` + `src/components/student/ResultScreen/`) hiển thị đủ 4 trường hợp kết quả (`don`, `ket_hop`, `dong_hang`, `da_sac`), thẻ hồ sơ từng gen có nền/viền màu động (tự dùng chữ tối trên nền Vàng `#FDD835`), biểu đồ thanh điểm 6 mã gen (`diem/12`), thông điệp chung cuối trang, nút bắn lại pháo hoa và nút làm lại trắc nghiệm.

Quản lý mã gen `/admin/mau-gen` (21/10/2026):
- Tạo trang `/admin/mau-gen` (`src/app/admin/(dashboard)/mau-gen/page.tsx`), mở menu sidebar (`ADMIN_NAV.navGenes` -> `ready: true`).
- Bảng danh sách `ColorTable` (`src/components/admin/ColorTable/`) kế thừa `AdminDataTable` dùng chung: hiển thị STT, swatch màu kèm mã HEX, tên màu, tên mã gen, các từ khoá (Badge), lĩnh vực, kỹ năng. Hỗ trợ tìm kiếm theo tên màu, tên mã gen, mã hex và từ khoá; sắp xếp theo các cột.
- Modal chỉnh sửa `ColorEditor` (`src/components/admin/ColorEditor/`) kế thừa `AdminDetailModal`: cho phép sửa tên màu, mã HEX (Mantine `ColorInput` với bảng swatches màu DNA), tên mã gen, từ khoá (Mantine `TagsInput`), ý nghĩa, lĩnh vực gợi ý và kỹ năng phát triển. Xác thực form bằng Zod `updateColorSchema`.
- Backend & API: `GET /api/admin/colors`, `PATCH /api/admin/colors/[id]`, queries `listAdminColors`, mutations `updateAdminColor`, hook `useAdminColors`, `useUpdateAdminColor` với optimistic update và invalidate cache.

Quản lý câu hỏi `/admin/cau-hoi` (27/10/2026):
- Tạo trang `/admin/cau-hoi` (`src/app/admin/(dashboard)/cau-hoi/page.tsx`), mở menu sidebar (`ADMIN_NAV.navQuestions` -> `ready: true`).
- Bảng câu hỏi `QuestionTable` (`src/components/admin/QuestionTable/`) kế thừa `AdminDataTable`: hiển thị thứ tự, nội dung câu hỏi, danh sách 4 phương án kèm nhãn màu sắc mã gen liên kết, trạng thái hoạt động (bật/tắt). Hỗ trợ tìm kiếm theo nội dung câu hỏi, phương án, tên mã gen; lọc theo trạng thái và mã gen.
- Thao tác đầy đủ: xem chi tiết (`QuestionDetail`), thêm mới / chỉnh sửa câu hỏi (`QuestionEditor`), bật/tắt nhanh trạng thái câu hỏi, xoá mềm câu hỏi và các phương án liên quan kèm modal xác nhận.
- Widget cân bằng mã gen `QuestionBalance` (`src/components/admin/QuestionBalance/`): thống kê trực quan tần suất xuất hiện của 6 mã gen trong các câu hỏi đang bật (chuẩn: 8 lần/gen cho bộ 12 câu x 4 phương án = 48 phương án / 6 gen), cảnh báo lệch tỷ lệ và hiển thị thanh tiến độ trực quan.
- Backend & API: `GET /api/admin/questions`, `POST /api/admin/questions`, `GET /api/admin/questions/[id]`, `PATCH /api/admin/questions/[id]`, `PATCH /api/admin/questions/[id]/status`, `DELETE /api/admin/questions/[id]`, queries `listAdminQuestions`, `getAdminQuestionDetail`, mutations `createAdminQuestion`, `updateAdminQuestion`, `toggleAdminQuestionStatus`, `deleteAdminQuestion`, validation `saveQuestionSchema` chặn trùng mã gen trong cùng 1 câu hỏi, hooks TanStack Query tương ứng.

Thống kê & Quản lý kết quả `/admin/ket-qua` (10/11/2026):
- Tạo trang `/admin/ket-qua` (`src/app/admin/(dashboard)/ket-qua/page.tsx`), mở menu sidebar (`ADMIN_NAV.navResults` -> `ready: true`).
- Widget thống kê `ResultStats` (`src/components/admin/ResultStats/`): hiển thị tổng số sinh viên tham gia, tổng lượt làm, công tắc chuyển giữa kết quả gần nhất của mỗi sinh viên (`latest`) và tất cả lượt làm (`all`), thanh phân bổ 6 màu tổng hợp, lưới 6 ô mã gen (responsive 2/3/6 cột) và bộ đếm 4 loại kết quả (`don`, `ket_hop`, `dong_hang`, `da_sac`). Hỗ trợ bấm trực tiếp vào từng ô màu hoặc loại kết quả để lọc bảng.
- Bảng kết quả `ResultTable` (`src/components/admin/ResultTable/`) kế thừa `AdminDataTable`: hiển thị mã SV, họ tên (kèm nhãn lần làm), mã gen nổi bật, loại kết quả, bản đồ điểm 6 gen thu gọn, thời gian nộp. Hỗ trợ tìm kiếm không dấu, lọc theo mã gen và loại kết quả, xem chi tiết trong modal (`ResultDetail`), xoá kết quả thử nghiệm và xuất file CSV chuẩn UTF-8 BOM (`GET /api/admin/export`).
- Backend & API: `GET /api/admin/results`, `DELETE /api/admin/results/[id]`, `GET /api/admin/export`, query `listAdminResults`, mutation `deleteAdminResult`, hook `useAdminResults` (`refetchInterval: 15_000`) và `useDeleteAdminResult`.

Tạo & In mã QR trạm triển lãm `/admin/qr` (14/11/2026):
- Nâng cấp bảo mật Next.js `16.4.0` → `16.4.6` (`experimental.agentUpgrade: "security"`), thêm `suppressHydrationWarning` cho `<body>` trong `src/app/layout.tsx` để tránh cảnh báo hydration khi trình duyệt có cài extension.
- Cài `qrcode.react`, tạo trang `/admin/qr` (`src/app/admin/(dashboard)/qr/page.tsx`), mở menu sidebar (`ADMIN_NAV.navQr` -> `ready: true`).
- Giao diện `QrPanel` (`src/components/admin/QrPanel/`):
  - Thẻ Poster QR Trạm 2 trực quan với dải 6 màu IR DNA, nhãn trạm, tiêu đề và mã QR vector sắc nét.
  - Tuỳ chỉnh đường dẫn đích (tự lấy domain hiện tại hoặc `NEXT_PUBLIC_APP_URL`, sao chép nhanh, mở tab mới), đổi màu mã QR (Đen tiêu chuẩn, Xanh IR DNA, màu mã gen), chọn độ phân giải ảnh PNG (`512px`, `1024px`, `2048px`), mức sửa lỗi (`M`, `Q`, `H`) và viền trắng an toàn (`marginSize`).
  - Xuất file ảnh PNG chất lượng cao, vector SVG nguyên bản cho thiết kế ấn phẩm, và in trực tiếp thẻ Poster QR (`@media print` tự ẩn thanh công cụ/sidebar).

Đăng nhập Microsoft OAuth2 / Entra ID giới hạn mail sinh viên HUFLIT (15/11/2026):
- Thêm tiện ích xác thực OIDC Microsoft `src/lib/microsoft-auth.ts` dùng `jose` (`createRemoteJWKSet`, `jwtVerify`), kiểm tra CSRF `state` + `nonce` qua cookie JWT ngắn hạn (`ir-dna-ms-oauth-state`), bắt buộc tên miền email khớp `MICROSOFT_ALLOWED_DOMAIN` (mặc định `st.huflit.edu.vn`), tự tách `mssv` từ phần trước `@` và chuẩn hoá `ho_ten` từ hồ sơ Microsoft.
- Tạo 2 route `GET /api/auth/microsoft` (`src/app/api/auth/microsoft/route.ts`) và `GET /api/auth/microsoft/callback` (`src/app/api/auth/microsoft/callback/route.ts`): tự động đăng ký/cập nhật vào bảng `sinh_vien`, chặn tài khoản `bi_khoa`, cấp cookie phiên `ir-dna-student` và chuyển hướng vào `/quiz`.
- Cập nhật `WelcomeForm` (`src/components/student/WelcomeForm/WelcomeForm.tsx`): chỉ giữ nút "Đăng nhập bằng Microsoft" kèm thông báo lỗi tiếng Việt/Anh khi đăng nhập sai tên miền hoặc tài khoản bị khoá; xoá bỏ hoàn toàn luồng nhập MSSV/họ tên thủ công (`src/app/api/auth/student/route.ts`, schema/hook/API client đăng nhập MSSV).
- Tuỳ biến `Button` toàn cục trong `src/theme.ts` và `src/theme.module.css`: khi `loading`, giữ nguyên chữ và icon tại chỗ (bỏ hiệu ứng trượt biến mất xuống dưới mặc định của Mantine), chỉ phủ lớp mờ kèm vòng xoay loading ở giữa.

Hoàn thiện toàn hệ thống (22/12/2026):
- **Màn sinh viên:** thêm `DnaHelix` (chuỗi xoắn kép bằng CSS) dùng ở màn chào, màn giải mã, kết quả đồng hạng; `StudentLoading` cho lúc chờ tải trang. Thanh tiến độ là chuỗi DNA. Màn kết quả có nền theo màu gen, chữ tự chọn màu đủ tương phản. Bố cục riêng cho điện thoại, tablet, laptop.
- **Không mất bài:** đáp án lưu ở `sessionStorage` theo mã SV, tải lại trang vẫn còn; mất mạng có thông báo và tự gửi lại; hết phiên hoặc bộ câu hỏi đổi giữa chừng có nút xử lý.
- **Sửa lỗi:** làm lại bài bị kẹt ở màn giải mã (Next giữ state của trang cũ); lỗi hydration khi chọn giao diện tối; nút cuối bài tràn màn hình điện thoại; bảng quản trị chỉ còn 1 dòng trên laptop.
- **Đăng nhập Microsoft:** đã có kết quả thì vào `/result`, chưa có thì vào `/quiz`.
- **Quản trị:** công tắc "Cho phép làm lại bài" ở `/admin/cau-hoi` (`GET/PUT /api/admin/settings`). Không cho xoá gen đang gán cho phương án, không cho bật câu thiếu phương án (409). Danh sách đọc theo trang 1000 dòng vì Supabase giới hạn. CSV chặn công thức Excel.
- **Chấm điểm:** `score()` không còn bắt buộc đúng 6 gen.
- **Tài liệu:** thêm `docs/huong-dan-su-dung.md`, sửa `README.md`, `kien_truc.md` theo code.

Rà soát thuật toán và truy vấn (22/12/2026):
- **Chấm điểm:** luật giữ nguyên. Xáo phương án theo mã SV để bỏ lệch vị trí (Gen Đỏ ở A 7/8 lần, Gen Tím luôn ở D). Tính trên bộ đề hiện tại, chọn ngẫu nhiên đều thì mỗi gen dẫn đầu một mình 10,6%, tỉ lệ hoà 36%.
- **Nộp bài:** gửi lại cùng bài trong 10 phút không ghi thêm lượt.
- **Tốc độ:** `/quiz` đọc CSDL song song; tìm kiếm trong bảng bỏ dấu một lần; CSV dùng chung một bộ định dạng ngày; `/api/sound` có bộ đệm CDN.
- **Quản trị:** danh sách trên 1000 dòng không lặp khi có người nộp bài đúng lúc tải; lưu câu hỏi ghi phương án trước, bật câu sau cùng.
