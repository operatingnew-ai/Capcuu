# Web theo dõi vận hành Khoa Cấp cứu – Hướng dẫn triển khai

## Cấu trúc
| File | Vai trò |
|---|---|
| `index.html` | Toàn bộ giao diện: Báo cáo trực, Dashboard, Lịch trực, ICD-10, Danh mục thuốc, Cài đặt |
| `icd10.js` | Danh mục ICD-10 khởi đầu (~190 mã hay gặp ở Cấp cứu) |
| `assets/logo-sig.png`, `favicon.png` | Logo SIG trên đầu trang và tab trình duyệt |
| `assets/be-gon.gif`, `be-gon.png` | Mascot Bé Gòn (đầu trang, ô trống) |
| `assets/letterhead.jpg` | Giấy tiêu đề SIG dùng cho bản in / PDF |
| `assets/report-template.docx` | File layout.docx làm khung cho file Word xuất ra |
| `apps-script/Code.gs` | Backend lưu dữ liệu vào Google Sheet riêng của khoa |

## Luồng dữ liệu
GitHub Pages (chỉ giao diện, public) → gửi dữ liệu qua HTTPS → Google Apps Script (kiểm tra ACCESS_KEY) → Google Sheet của khoa (riêng tư).
Repo GitHub **không chứa dữ liệu bệnh nhân, link Apps Script hay mã truy cập**. Link + mã nhập ở trang Cài đặt, lưu trên từng máy.

## Bước 1 – Google Sheet + Apps Script (10 phút)
1. Tạo Google Sheet mới, đặt tên vd "ED_BaoCaoTruc".
2. Extensions → Apps Script → xoá code mẫu → dán `apps-script/Code.gs` → Save.
3. Chọn hàm `setup` → Run → cấp quyền (Advanced → Go to project).
4. Project Settings (bánh răng) → Script Properties → sửa `ACCESS_KEY` thành mã của khoa (vd chuỗi 12+ ký tự).
5. Triển khai thành Web app:
   1. Góc trên bên phải màn hình Apps Script, bấm nút xanh **Deploy** (Triển khai) → **New deployment** (Tác vụ triển khai mới).
   2. Cạnh chữ "Select type", bấm **biểu tượng bánh răng** → chọn **Web app** (Ứng dụng web).
   3. Description: gõ "v1". **Execute as**: chọn **Me** (email của bạn). **Who has access**: chọn **Anyone** (Bất kỳ ai).
   4. Bấm **Deploy**. Nếu hiện "Authorize access": chọn tài khoản Google → bấm **Advanced** → **Go to ... (unsafe)** → **Allow**. (Cảnh báo này xuất hiện vì script do bạn tự viết, chưa đăng ký với Google.)
   5. Màn hình hiện **Web app URL** dạng `https://script.google.com/macros/s/.../exec` → bấm **Copy**.
   - Khi sửa code về sau: Deploy → **Manage deployments** → bút chì → Version: **New version** → Deploy (URL giữ nguyên).
6. Mở web → Cài đặt → dán URL + ACCESS_KEY → "Lưu & kết nối".
7. (Bật kiểm tra ICD-10 hằng ngày) Trong Apps Script chọn hàm `installDailyTrigger` → Run → cấp quyền. Từ đó mỗi ngày 06:00 giờ TP.HCM script tự kiểm tra các link ICD đang theo dõi.

**Khi có bản Code.gs mới**: dán đè code → Lưu → Deploy → Manage deployments → bút chì → Version: New version → Deploy (link giữ nguyên).

## Bước 2 – Đưa web lên GitHub Pages (cho người mới)
**A. Tạo tài khoản (bỏ qua nếu đã có)**
1. Vào https://github.com → **Sign up** → nhập email, mật khẩu, username (username sẽ nằm trong link web, vd `nghi-sig`) → xác nhận mã gửi về email.

**B. Tạo repo (kho chứa code)**
1. Đăng nhập GitHub → góc trên bên phải bấm dấu **+** → **New repository**.
2. **Repository name**: gõ `capcuu` (chữ thường, không dấu, không khoảng trắng).
3. Chọn **Public**. (Tài khoản miễn phí chỉ bật được Pages cho repo Public. An toàn vì repo chỉ có giao diện, không có dữ liệu bệnh nhân, link Apps Script hay mã truy cập.)
4. Tick **Add a README file** → bấm **Create repository**.

**C. Tải file lên**
1. Trên máy: giải nén `ed-app.zip` (chuột phải → Extract All / Giải nén). Mở thư mục `ed-app`, sẽ thấy: `index.html`, `icd10.js`, `HUONG-DAN.md`, thư mục `assets`, thư mục `apps-script`.
2. Trong trang repo vừa tạo, bấm **Add file** → **Upload files**.
3. Chọn tất cả mục bên trong thư mục `ed-app` (Ctrl+A), **kéo thả** vào khung "Drag files here" (dùng Chrome hoặc Edge để kéo được cả thư mục). Lưu ý: kéo các file bên trong, không kéo cả thư mục `ed-app`, và không tải file .zip lên.
4. Chờ tải xong → kéo xuống dưới bấm **Commit changes**.
5. Kiểm tra: trang repo phải thấy `index.html` nằm ngay ngoài cùng (không nằm trong thư mục con).

**D. Bật GitHub Pages**
1. Trong repo bấm tab **Settings** (bánh răng, hàng trên cùng).
2. Cột trái bấm **Pages**.
3. Mục **Build and deployment** → Source: **Deploy from a branch**. Branch: chọn **main**, thư mục **/ (root)** → **Save**.
4. Đợi 1–3 phút, tải lại trang. Phía trên hiện "Your site is live at `https://<username>.github.io/capcuu/`" → bấm **Visit site**.
5. Mở web → trang **Cài đặt** → dán Web app URL + ACCESS_KEY (Bước 1) → **Lưu & kết nối**. Mỗi máy/điện thoại dùng lần đầu đều cần nhập 1 lần.

**E. Cập nhật về sau**: vào repo → bấm vào file cần thay → biểu tượng ⋯ / thùng rác để xoá, hoặc **Add file → Upload files** tải file mới cùng tên đè lên → **Commit changes**. Web tự cập nhật sau 1–3 phút.

## Đồng bộ mọi thiết bị với Google Sheets (từ V.15)
Mục tiêu: máy nào nhập thì máy khác cũng thấy. Web tự gửi + tải dữ liệu **mỗi 3 phút**, và mỗi khi mở lại tab.

**A. Kiểm tra Google Sheet + Apps Script (làm 1 lần, trên máy tính)**
1. Mở Google Sheet của khoa (vd "ED_BaoCaoTruc") → menu **Tiện ích mở rộng (Extensions) → Apps Script**.
2. Bấm vào file `Code.gs` bên trái → bấm vào vùng code → **Ctrl+A** → Delete → mở file `apps-script/Code.gs` trong thư mục `ed-app` bằng Notepad → Ctrl+A, Ctrl+C → quay lại dán (**Ctrl+V**) → bấm **biểu tượng đĩa mềm (Lưu)**.
3. Lấy mã truy cập: bấm **bánh răng (Cài đặt dự án / Project Settings)** ở cột trái → kéo xuống **Thuộc tính tập lệnh (Script Properties)** → xem dòng `ACCESS_KEY`. Đây là "mật khẩu" của dữ liệu; nên đổi thành chuỗi dễ nhớ với khoa nhưng khó đoán (vd `SIG-capcuu-2026-xx`) → **Lưu**.
4. Cập nhật bản triển khai: nút xanh **Triển khai (Deploy) → Quản lý tác vụ triển khai (Manage deployments)** → bấm **bút chì** → ô Phiên bản chọn **Phiên bản mới (New version)** → **Triển khai**.
   - Nếu chưa từng triển khai: **Triển khai → Tác vụ triển khai mới** → bánh răng → **Ứng dụng web** → Thực thi với tư cách: **Tôi** · Người có quyền truy cập: **Bất kỳ ai** → Triển khai → cấp quyền (Advanced → Go to … → Allow).
5. Bấm **Sao chép (Copy)** dòng **URL ứng dụng web** (dạng `https://script.google.com/macros/s/…/exec`). Gửi URL + ACCESS_KEY cho nhân sự khoa qua kênh nội bộ (không đăng lên nhóm công khai).

**B. Trên MỖI thiết bị (máy tính, điện thoại, máy tính bảng)**
1. Mở web `https://operatingnew-ai.github.io/Capcuu/` → bấm **Cài đặt** (menu trên cùng).
2. Dán **Apps Script Web App URL** và **Mã truy cập (ACCESS_KEY)**.
3. Ô **Tên người dùng**: ghi tên người dùng máy đó (vd "BS Đức Huy" hoặc "Máy trực CC 1") để biết ai sửa hồ sơ.
4. Bấm **Lưu & kết nối**. Góc trên trang hiện chấm xanh **"Đã đồng bộ HH:MM · tự động 3 phút"** là xong.
5. Nếu web hỏi **"Gửi dữ liệu đang có trên máy này lên Google Sheets?"**: chỉ bấm **OK** ở máy đã nhập dữ liệu thật trước đó (để đẩy lên Sheet). Máy mới, chưa nhập gì thì bấm **Huỷ**.

**C. Kiểm tra đồng bộ**
1. Máy A: thêm 1 BN thử → Lưu.
2. Máy B: đợi tối đa 3 phút (hoặc vào Cài đặt bấm **Đồng bộ lại**) → BN thử hiện ra. Mở Google Sheet sẽ thấy dòng mới ở tab `ED_Patients`.
3. Xoá BN thử.

**D. Khi gặp lỗi**
| Góc trên hiện | Nguyên nhân | Cách xử lý |
|---|---|---|
| "Chế độ cục bộ" | Máy chưa nhập URL/mã | Làm lại phần B |
| "Lỗi kết nối: Sai mã truy cập" | ACCESS_KEY gõ sai (phân biệt hoa/thường) | Copy lại mã ở Script Properties |
| "Lỗi kết nối: Failed to fetch" | URL sai, hoặc lúc triển khai chưa chọn "Bất kỳ ai" | Copy lại URL ở bước A5, kiểm tra quyền truy cập |
| "N thay đổi chưa gửi" | Mất mạng / mạng bệnh viện chặn Google | Dữ liệu vẫn nằm trên máy, có mạng sẽ tự gửi; hoặc bấm Đồng bộ lại |
| Máy khác chưa thấy dữ liệu | Chưa tới chu kỳ 3 phút | Cài đặt → Đồng bộ lại, hoặc Ctrl+F5 |

Ghi chú: khi đang mở form nhập/sửa BN hoặc đang gõ, web tạm hoãn tải dữ liệu về (vẫn gửi dữ liệu đi) để không làm mất chữ đang gõ; tải lại ngay khi bạn đóng form.

## Sử dụng hằng ngày
- **Lịch trực**: mỗi tháng import nguyên file "Lịch trực ngoài giờ" của bệnh viện (không cần sửa). Web tự nhận 17 vị trí, tháng/năm và dòng tô vàng (trực 24h); báo cáo tự điền tên theo ngày. Trang Lịch trực có 3 chế độ xem: Lịch tháng, Bảng chi tiết, Thống kê số buổi trực; ô tìm tên để xem lịch của 1 người.
- **Báo cáo trực**: chọn ngày → "+ Thêm BN cấp cứu". Giờ vào trước 07h30 tự tính vào ngày trực hôm trước; tự chia ca 07h30–16h30 / 16h30–07h30.
- **Cập nhật ICD-10**: trang ICD-10 → dán link file của Bộ Y tế (PDF có chữ/Excel/CSV) → "Tải & đọc" → xem trước mã mới/đổi tên → "Áp dụng". Bấm "Theo dõi link này hằng ngày" để Apps Script tự kiểm tra; khi nguồn thay đổi, menu ICD-10 hiện dấu ●. PDF scan (ảnh) không đọc được.
- **Phiên bản**: số phiên bản phần mềm ở đầu trang, lịch sử ở trang Cài đặt. Mỗi hồ sơ ghi số lần lưu (v1, v2…), giờ lưu (giờ TP.HCM) và người lưu.
- **ICD-10**: gõ mã/tên (không dấu được). Khi gõ chẩn đoán, hệ thống gợi ý mã từ các lần gắn mã trước. Mỗi lần lưu, cặp "chẩn đoán → mã" được ghi vào sheet `ICD_Learned` (đếm tần suất). Liên kết sai có thể xoá ở trang ICD-10.
- **Danh mục thuốc**: import Excel; toa thuốc gợi ý tên và cảnh báo "ngoài danh mục".
- **In / Xuất PDF**: bản in theo đúng bố cục báo cáo trực hiện tại.

## Giới hạn cần biết
- "Tự học ICD" = học từ chính các mã bác sĩ đã gắn (không phải AI tự mã hoá). Bác sĩ vẫn là người chọn mã cuối cùng.
- Danh mục khởi đầu chỉ ~190 mã. Nên import danh mục ICD-10 đầy đủ của Bộ Y tế (Excel cột Mã, Tên) ở trang ICD-10.
- Ai có link Apps Script **và** ACCESS_KEY đều đọc/ghi được dữ liệu → chỉ chia mã cho nhân sự khoa, đổi mã định kỳ (đổi trong Script Properties, không cần deploy lại).
- Nếu mất mạng: dữ liệu giữ trên máy, tự gửi lên khi có mạng (hiện "x thay đổi chưa gửi").
