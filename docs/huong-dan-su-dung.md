# HƯỚNG DẪN SỬ DỤNG IR DNA – FIND YOUR COLOR

Tài liệu cho mọi người dùng hệ thống tại Trạm 2. Tìm vai trò của bạn rồi đọc đúng phần đó.

| Bạn là | Đọc phần | Vào bằng |
| :--- | :--- | :--- |
| Sinh viên tham gia triển lãm | [1. Sinh viên](#1-sinh-viên) | Quét mã QR tại trạm, đăng nhập Microsoft bằng email trường |
| Ban tổ chức, người trực trạm | [2. Ban tổ chức (quản trị)](#2-ban-tổ-chức-quản-trị) | `/admin/login`, mật khẩu chung của nhóm |
| Người phụ trách kỹ thuật | [3. Kỹ thuật, vận hành](#3-kỹ-thuật-vận-hành) | Vercel, Supabase, Azure, GitHub |

Trước ngày mở cửa, làm theo [4. Checklist triển lãm](#4-checklist-triển-lãm). Gặp trục trặc, tra [5. Xử lý sự cố](#5-xử-lý-sự-cố).

---

## 1. SINH VIÊN

Cần: điện thoại hoặc laptop có mạng, và email sinh viên HUFLIT (`...@st.huflit.edu.vn`). Không cần cài app.

### 1.1. Bắt đầu

1. Quét mã QR tại Trạm 2 bằng camera điện thoại hoặc Zalo.
2. Bấm **Đăng nhập bằng Microsoft** và đăng nhập bằng email sinh viên.
3. Hệ thống tự lấy mã sinh viên và họ tên từ tài khoản trường, bạn không phải nhập gì thêm.

Lần đầu, bạn vào thẳng bài trắc nghiệm. Nếu đã từng làm, bạn được đưa tới kết quả gần nhất.

### 1.2. Làm bài

- Có 12 câu, khoảng 3–5 phút. **Không có đáp án đúng hay sai**, hãy chọn điều gần với bạn nhất.
- Thứ tự 4 phương án của mỗi bạn khác nhau, nên đừng so chữ A, B, C, D với bạn bên cạnh.
- Mỗi câu chọn 1 trong 4 phương án rồi bấm **Câu tiếp theo**. Phải chọn mới qua được câu sau.
- Chuỗi DNA phía trên là tiến độ: trả lời xong câu nào, bậc của câu đó có màu. Màu này theo thứ tự câu, không tiết lộ kết quả.
- Muốn đổi đáp án: bấm nút mũi tên lùi, hoặc bấm vào bậc DNA của câu đó.
- Câu cuối, bấm **Xem kết quả IR DNA**.

Dùng laptop thì có phím tắt:

| Phím | Tác dụng |
| :--- | :--- |
| `1`–`4` hoặc `A`–`D` | Chọn phương án |
| `Enter` hoặc `→` | Câu tiếp theo, hoặc nộp bài ở câu cuối |
| `←` | Câu trước |

**Lỡ tải lại trang hoặc rớt mạng?** Các câu đã chọn vẫn còn, miễn là bạn không đóng tab. Nếu mất mạng đúng lúc nộp, giữ nguyên trang, bài sẽ tự gửi khi có mạng lại.

### 1.3. Đọc kết quả

Mỗi câu trả lời cộng 1 điểm cho một mã gen màu. Gen nhiều điểm nhất là gen nổi bật của bạn.

| Kết quả | Khi nào |
| :--- | :--- |
| **Mã gen nổi bật** | Một gen dẫn đầu |
| **DNA kết hợp** | Hai gen cùng điểm cao nhất, ví dụ Gen Đỏ × Gen Cam |
| **Đa mã gen đồng hạng** | Ba đến năm gen cùng điểm cao nhất |
| **DNA đa sắc** | Cả sáu gen bằng điểm nhau |

Mỗi gen có từ khoá tính cách, mô tả, lĩnh vực gợi ý và kỹ năng nên phát triển. Bên dưới là điểm của cả 6 gen. Bấm **Bắn pháo hoa** để ăn mừng thêm lần nữa, và chụp màn hình để khoe với bạn bè.

Bấm **Làm lại trắc nghiệm** nếu muốn thử lại. Nút này không hiện khi ban tổ chức chỉ cho làm một lần.

> Kết quả là gợi ý để khám phá bản thân, không phải nhãn tính cách cố định hay kết luận về nghề nghiệp.

### 1.4. Tuỳ chọn ở góc trên bên phải

- **VI / EN:** đổi ngôn ngữ các nút và thông báo. Câu hỏi và mô tả gen hiện chỉ có tiếng Việt.
- **Mặt trăng / mặt trời:** đổi giao diện tối hoặc sáng.
- **Loa:** tắt hoặc bật tiếng, chỉ hiện khi ban tổ chức đang bật nhạc nền.

---

## 2. BAN TỔ CHỨC (QUẢN TRỊ)

### 2.1. Đăng nhập, đăng xuất

1. Mở `https://<tên-miền>/admin/login`, nhập mật khẩu chung của nhóm.
2. Phiên đăng nhập kéo dài 12 giờ, hết giờ thì đăng nhập lại.
3. Dùng xong trên máy chung, bấm **Đăng xuất** ở cuối menu bên trái.

Nhập sai 5 lần thì phải chờ 15 phút. Trên điện thoại, bấm nút ba gạch để mở menu.

Mọi bảng dữ liệu dùng giống nhau: ô tìm kiếm không cần gõ dấu, bấm tiêu đề cột để sắp xếp, nút góc phải bảng để phóng to toàn màn hình (`Esc` để thu lại), chọn số dòng mỗi trang ở cuối bảng.

### 2.2. Người dùng

Danh sách sinh viên đã đăng nhập, số lần làm bài và lần làm gần nhất.

- **Hình con mắt:** xem chi tiết.
- **Hình ổ khoá:** khoá tài khoản. Sinh viên bị khoá không đăng nhập và nộp bài được, kết quả cũ vẫn giữ. Bấm lại để mở khoá.
- Dòng `admin` là mật khẩu chung của nhóm, không khoá được.

### 2.3. Mã gen

Nội dung và màu của 6 gen hiện trên trang kết quả.

- **Sửa** (hình bút): tên màu, mã màu, tên mã gen, từ khoá, ý nghĩa, lĩnh vực, kỹ năng. Trang kết quả tự chọn chữ trắng hoặc chữ đậm để đọc rõ trên màu bạn chọn.
- **Xoá:** chỉ xoá được gen không còn gán cho phương án nào. Nếu hệ thống báo gen đang được dùng, sang trang Câu hỏi đổi các phương án đó sang gen khác trước.
- Sửa nội dung gen thì kết quả sinh viên đã làm cũng hiện nội dung mới. Điểm và gen nổi bật của họ không đổi.

### 2.4. Câu hỏi

**Khung "Cân bằng phân bổ mã gen"** cho biết mỗi gen xuất hiện bao nhiêu lần trong các câu đang bật. Chuẩn là 8 lần mỗi gen với 12 câu × 4 phương án. Khung báo **Chưa cân bằng** nghĩa là có gen dễ thắng hơn gen khác, nên chỉnh lại.

**Công tắc "Cho phép làm lại bài":**

| Trạng thái | Sinh viên đã có kết quả |
| :--- | :--- |
| Bật | Thấy nút **Làm lại trắc nghiệm**, làm bao nhiêu lần cũng được |
| Tắt | Chỉ xem lại được kết quả cũ, không vào bài làm được nữa |

Thay đổi có hiệu lực ngay, không cần bấm lưu.

**Thêm hoặc sửa câu hỏi:**

1. Bấm **Thêm câu hỏi**, hoặc hình bút ở dòng cần sửa.
2. Nhập nội dung, thứ tự và đủ 4 phương án.
3. Mỗi phương án chọn đúng 1 mã gen. Bốn phương án trong một câu phải thuộc bốn gen khác nhau.
4. Bấm lưu, rồi xem lại khung cân bằng.

Thứ tự phương án bạn nhập chỉ dùng ở trang quản trị. Sinh viên thấy thứ tự đã xáo để vị trí A, B, C, D không làm lệch kết quả.

**Ẩn tạm** một câu: bấm hình con mắt gạch chéo. Câu ẩn không xuất hiện trong bài, bật lại lúc nào cũng được. Câu thiếu phương án hoặc thiếu mã gen thì không bật được.

> **Không sửa câu hỏi trong giờ triển lãm.** Sinh viên đang làm dở có thể phải tải lại câu hỏi khi nộp. Nếu buộc phải sửa, chọn lúc vắng khách.

### 2.5. Kết quả

Trang này tự cập nhật mỗi 15 giây, có thể mở trên màn hình lớn để theo dõi trực tiếp.

- **Theo SV (gần nhất):** mỗi sinh viên tính một lần, lấy lượt mới nhất. Dùng số này khi báo cáo.
- **Tất cả lượt làm:** tính cả các lần làm lại.
- Bấm một ô màu hoặc một loại kết quả để lọc bảng.
- **Xuất CSV:** tải bảng theo bộ lọc đang chọn, mở được bằng Excel và hiện đúng tiếng Việt.
- **Xoá kết quả** (thùng rác): dùng để dọn lượt làm thử. **Xoá xong không lấy lại được.**

### 2.6. Mã QR

1. Kiểm tra **Đường dẫn đích** là tên miền chính thức, không phải `localhost` hay link xem thử.
2. Chọn màu. **Đen tiêu chuẩn** dễ quét nhất, tránh các màu gen sáng như cam vì tương phản thấp.
3. Tải **PNG** để chèn vào ảnh, slide, **SVG** để đưa vào file thiết kế in khổ lớn, hoặc bấm **In thẻ QR** để in ngay.
4. Quét thử bản in bằng ít nhất 2 điện thoại khác nhau trước khi in số lượng nhiều.

### 2.7. Âm thanh

Mọi thay đổi tự lưu. Trang sinh viên đang mở tự nhận cài đặt mới trong khoảng 1 phút.

- **Phát nhạc nền:** mặc định tắt. Bật lên rồi chọn 1 bài có sẵn hoặc bài đã tải lên.
- **Âm lượng nhạc nền:** 0–100%.
- **Hiệu ứng âm thanh:** tiếng khi bấm nút, chọn đáp án, mở kết quả.
- **Tải nhạc lên:** file MP3 hoặc M4A, tối đa 4 MB. Chỉ dùng nhạc bạn có quyền sử dụng.
- Bài đang phát thì không xoá được, chọn bài khác trước.

Trình duyệt chỉ cho phát nhạc sau khi người dùng chạm màn hình lần đầu, nên trang vừa mở sẽ chưa có tiếng.

---

## 3. KỸ THUẬT, VẬN HÀNH

Kiến trúc chi tiết: [kien_truc.md](../.ai/system/kien_truc.md). CSDL: [thiet_ke_csdl.md](../.ai/system/thiet_ke_csdl.md).

### 3.1. Biến môi trường

Trên máy đặt trong `.env.local` (mẫu ở `.env.example`), bản chạy thật đặt ở Vercel → Settings → Environment Variables. Đổi biến trên Vercel xong phải **deploy lại** mới có tác dụng.

| Biến | Lấy ở đâu |
| :--- | :--- |
| `SUPABASE_URL`, `SUPABASE_SERVICE_ROLE_KEY` | Supabase → Settings → API |
| `DB_URL` | Supabase → Connect → Session pooler. Dùng để chạy migration |
| `SESSION_SECRET` | Chuỗi ngẫu nhiên từ 32 ký tự. Đổi chuỗi này thì mọi người phải đăng nhập lại |
| `ADMIN_PASSWORD` | Nhóm tự đặt, nên dài và khó đoán |
| `NEXT_PUBLIC_APP_URL` | Tên miền chính thức, dùng làm link mặc định của mã QR |
| `MICROSOFT_CLIENT_ID`, `MICROSOFT_CLIENT_SECRET` | Azure Portal → App registrations |
| `MICROSOFT_TENANT_ID` | Mã tenant của trường, hoặc `common` |
| `MICROSOFT_ALLOWED_DOMAIN` | `st.huflit.edu.vn` |

`SUPABASE_SERVICE_ROLE_KEY`, `DB_URL`, `SESSION_SECRET`, `ADMIN_PASSWORD` và `MICROSOFT_CLIENT_SECRET` là bí mật: không commit, không gửi qua nhóm chat. Máy local dùng CSDL dev, bản chạy thật dùng CSDL prod, **không dùng chung**.

### 3.2. Đăng nhập Microsoft

Trong Azure Portal → App registrations → ứng dụng → **Authentication**, thêm Redirect URI loại **Web** cho từng địa chỉ dùng thật:

```text
https://<tên-miền-chính-thức>/api/auth/microsoft/callback
http://localhost:3000/api/auth/microsoft/callback
```

- Đổi tên miền thì phải thêm URI mới, nếu không Microsoft báo lỗi `redirect_uri`.
- Link xem thử của Vercel có tên miền riêng nên không đăng nhập được, trừ khi thêm URI của link đó.
- Client secret có ngày hết hạn. Kiểm tra ngày này trước triển lãm.

### 3.3. Chạy trên máy

Cần Node.js 22.

```bash
npm install
cp .env.example .env.local
npm run db:migrate
npm run dev
```

Điền `.env.local` trước khi chạy `db:migrate`. Mở `http://localhost:3000`.

### 3.4. Đưa lên bản chạy thật

1. Làm trên nhánh `develop` (hoặc nhánh riêng), push rồi tạo PR vào `main`.
2. CI chạy lint và build trên PR. Chỉ merge khi CI xanh.
3. Merge vào `main`: Vercel tự chạy migration mới trên CSDL prod rồi deploy.
4. Mở trang chính thức, đăng nhập và làm thử một bài.

**Trang phải mở được khi chưa đăng nhập Vercel.** Vercel → Settings → Deployment Protection: bản Production không được bật yêu cầu đăng nhập. Kiểm tra bằng cửa sổ ẩn danh.

**Máy chủ nên đặt gần CSDL.** Vercel → Settings → Functions → Region: chọn Singapore (`sin1`), cùng vùng với CSDL thật. Đặt xa thì mỗi lần đọc dữ liệu chậm thêm.

Có lỗi sau khi deploy: Vercel → Deployments → chọn bản chạy tốt gần nhất → **Promote to Production**. Thao tác này chỉ quay lại code, không hoàn tác thay đổi CSDL.

Đổi cấu trúc CSDL luôn bằng file mới trong `supabase/migrations/`. Không chạy SQL tay trên prod, vì lần deploy sau sẽ lệch lịch sử migration.

### 3.5. Theo dõi và sao lưu

- Lỗi server: Vercel → Logs.
- Sao lưu kết quả: **Xuất CSV** ở trang Kết quả, cuối mỗi ngày triển lãm.
- Supabase gói miễn phí tự tạm dừng project khi lâu không có truy cập. Mở trang trước ngày triển lãm để chắc CSDL đang chạy.

---

## 4. CHECKLIST TRIỂN LÃM

**Trước 3–5 ngày**

- [ ] Mở link chính thức bằng cửa sổ ẩn danh, thấy màn chào chứ không phải trang đăng nhập Vercel.
- [ ] Khung cân bằng mã gen báo **Cân bằng hoàn hảo**, có đủ 12 câu đang bật.
- [ ] Đọc lại nội dung 6 gen ở trang Mã gen.
- [ ] Đăng nhập Microsoft bằng một email sinh viên thật trên trang chính thức.
- [ ] Làm thử trên iPhone (Safari), Android (Chrome), trong Zalo và trên laptop.
- [ ] In mã QR, quét thử bản in bằng nhiều điện thoại.
- [ ] Nhờ vài sinh viên làm thử, ghi lại câu khó hiểu.

**Sáng ngày mở cửa**

- [ ] Xoá các kết quả làm thử ở trang Kết quả.
- [ ] Chọn bật hoặc tắt **Cho phép làm lại bài**.
- [ ] Chọn nhạc nền, thử âm lượng tại trạm.
- [ ] Thử wifi tại trạm, chuẩn bị 4G dự phòng.
- [ ] Mở trang Kết quả trên màn hình theo dõi.

**Cuối ngày**

- [ ] Xuất CSV và lưu lại.
- [ ] Đăng xuất trang quản trị trên máy chung.

---

## 5. XỬ LÝ SỰ CỐ

| Hiện tượng | Cách xử lý |
| :--- | :--- |
| Quét QR ra trang đăng nhập của Vercel | Báo kỹ thuật tắt Deployment Protection cho bản Production (mục 3.4) |
| "Vui lòng đăng nhập bằng email sinh viên HUFLIT" | Sinh viên chọn nhầm tài khoản cá nhân. Đăng nhập lại, chọn email `@st.huflit.edu.vn` |
| "Xác thực Microsoft không thành công" | Bấm đăng nhập lại. Nếu đang mở trong Zalo hoặc Messenger, chọn mở bằng Safari hoặc Chrome. Nhiều người cùng bị thì báo kỹ thuật kiểm tra client secret và Redirect URI |
| "Chưa cấu hình đăng nhập Microsoft" | Thiếu biến `MICROSOFT_*` trên Vercel (mục 3.1) |
| "Tài khoản này đã bị khoá" | Mở khoá ở trang Người dùng |
| "Chưa gửi được bài làm" | Kiểm tra mạng rồi bấm nút xem kết quả lần nữa, đáp án vẫn còn |
| "Ban tổ chức vừa cập nhật bộ câu hỏi" | Bấm **Tải lại câu hỏi** rồi làm tiếp từ câu có thay đổi |
| "Phiên đăng nhập đã hết hạn" | Bấm **Đăng nhập lại** trong cùng tab, các câu đã chọn vẫn giữ |
| Không có nút làm lại | Bật **Cho phép làm lại bài** ở trang Câu hỏi |
| Không nghe tiếng | Chạm màn hình một lần, tắt chế độ im lặng của iPhone, kiểm tra trang Âm thanh |
| Chuỗi DNA đứng yên | Máy đang bật giảm chuyển động, hoặc trình duyệt cũ. Vẫn làm bài bình thường |
| Deploy lỗi `failed to connect to postgres` | Hệ thống đã tự thử 3 lần. Mở Supabase xem project thật có đang chạy không, rồi bấm **Redeploy** trên Vercel. Vẫn lỗi thì lấy lại chuỗi Session pooler và cập nhật `DB_URL`. Bản cũ vẫn chạy trong lúc này |
| Quên mật khẩu quản trị | Đổi `ADMIN_PASSWORD` trên Vercel rồi deploy lại |
| Trang quản trị báo "Không tải được dữ liệu" | Bấm **Thử lại**. Vẫn lỗi thì kiểm tra Supabase có đang tạm dừng không và xem Vercel Logs |
