# Web theo dõi vận hành Khoa Cấp cứu – Hướng dẫn triển khai

## Cấu trúc
| File | Vai trò |
|---|---|
| `index.html` | Toàn bộ giao diện: Báo cáo trực, Dashboard, Lịch trực, ICD-10, Danh mục thuốc, Cài đặt |
| `icd10.js` | Danh mục ICD-10 khởi đầu (~190 mã hay gặp ở Cấp cứu) |
| `assets/logo.svg` | Logo tạm. Thay bằng logo từ dự án Dashboard vận hành PM |
| `apps-script/Code.gs` | Backend lưu dữ liệu vào Google Sheet riêng của khoa |

## Luồng dữ liệu
GitHub Pages (chỉ giao diện, public) → gửi dữ liệu qua HTTPS → Google Apps Script (kiểm tra ACCESS_KEY) → Google Sheet của khoa (riêng tư).
Repo GitHub **không chứa dữ liệu bệnh nhân, link Apps Script hay mã truy cập**. Link + mã nhập ở trang Cài đặt, lưu trên từng máy.

## Bước 1 – Google Sheet + Apps Script (10 phút)
1. Tạo Google Sheet mới, đặt tên vd "ED_BaoCaoTruc".
2. Extensions → Apps Script → xoá code mẫu → dán `apps-script/Code.gs` → Save.
3. Chọn hàm `setup` → Run → cấp quyền (Advanced → Go to project).
4. Project Settings (bánh răng) → Script Properties → sửa `ACCESS_KEY` thành mã của khoa (vd chuỗi 12+ ký tự).
5. Deploy → New deployment → Type: Web app → Execute as: **Me** → Who has access: **Anyone** → Deploy → copy URL `.../exec`.
6. Mở web → Cài đặt → dán URL + ACCESS_KEY → "Lưu & kết nối".

## Bước 2 – GitHub Pages
1. Tạo repo (nên để **Private** nếu tài khoản có GitHub Pro/Team; Free thì Pages yêu cầu repo Public – vẫn an toàn vì không chứa dữ liệu).
2. Upload toàn bộ thư mục (giữ nguyên cấu trúc).
3. Settings → Pages → Source: Deploy from branch → `main` / root → Save. Link dạng `https://<tên>.github.io/<repo>/`.

## Sử dụng hằng ngày
- **Lịch trực**: import Excel 1 lần/tháng. Báo cáo tự điền tên theo ngày trực.
- **Báo cáo trực**: chọn ngày → "+ Thêm BN cấp cứu". Giờ vào trước 07h30 tự tính vào ngày trực hôm trước; tự chia ca 07h30–16h30 / 16h30–07h30.
- **ICD-10**: gõ mã/tên (không dấu được). Khi gõ chẩn đoán, hệ thống gợi ý mã từ các lần gắn mã trước. Mỗi lần lưu, cặp "chẩn đoán → mã" được ghi vào sheet `ICD_Learned` (đếm tần suất). Liên kết sai có thể xoá ở trang ICD-10.
- **Danh mục thuốc**: import Excel; toa thuốc gợi ý tên và cảnh báo "ngoài danh mục".
- **In / Xuất PDF**: bản in theo đúng bố cục báo cáo trực hiện tại.

## Giới hạn cần biết
- "Tự học ICD" = học từ chính các mã bác sĩ đã gắn (không phải AI tự mã hoá). Bác sĩ vẫn là người chọn mã cuối cùng.
- Danh mục khởi đầu chỉ ~190 mã. Nên import danh mục ICD-10 đầy đủ của Bộ Y tế (Excel cột Mã, Tên) ở trang ICD-10.
- Ai có link Apps Script **và** ACCESS_KEY đều đọc/ghi được dữ liệu → chỉ chia mã cho nhân sự khoa, đổi mã định kỳ (đổi trong Script Properties, không cần deploy lại).
- Nếu mất mạng: dữ liệu giữ trên máy, tự gửi lên khi có mạng (hiện "x thay đổi chưa gửi").
