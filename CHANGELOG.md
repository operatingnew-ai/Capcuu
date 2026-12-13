# Lịch sử cập nhật

| Phiên bản | Ngày | Nội dung |
|---|---|---|
| V.21 | 14/12/2026 | Danh mục thuốc cộng dồn: import xem trước (mới / thay đổi / giữ nguyên) rồi Áp dụng; thuốc cũ không có trong file vẫn giữ; trường khoa nhập tay được giữ; kê toa dùng toàn bộ thuốc của mọi lần import. |
| V.20 | 14/12/2026 | Chọn thuốc là tự hiện Đơn vị + Đường dùng theo Danh mục thuốc; Đơn vị chọn từ danh sách đơn vị trong danh mục; Đường dùng thống nhất tiếng Việt (hồ sơ cũ PO/IV… tự đổi khi in); Danh mục thuốc thêm cột Đường dùng. |
| V.19 | 13/12/2026 | Toa ra viện theo mẫu (Sáng/Trưa/Chiều/Tối, SL tự tính, BS ký cuối toa); Chuyển khoa chọn khoa / Chuyển viện chọn nơi (có tự gõ); ô xuất viện = Ra viện + Xin về + Chuyển viện; "Tổng số bệnh nhân nhập viện" = Chuyển khoa + Nhập nội trú; chuyển khoa tự tạo BN nội trú + nhắc hoàn thành; 4 ô số đổi màu (0 nhạt, có số đậm, >10 cam nhấp nháy). |
| V.18 | 13/12/2026 | Ô Mã ICD-10: gợi ý ★ cụm chẩn đoán bác sĩ hay dùng, xếp theo số lần dùng; bấm lại ô Mã đã chọn hiện danh sách để đổi mã; mã gõ tay đúng định dạng (kể cả chưa có trong danh mục) được giữ; trang ICD-10 sửa được mã của cụm đã học. |
| V.17 | 13/12/2026 | Bản in: giờ ra/chuyển viện nối vào dòng kết quả ("… vào lúc 18h55, ngày 13/12/2026"); BN nội trú tự chuyển sang ngày sau đến khi bấm "🏁 Hoàn thành – BN ra viện", hiện ngày nằm viện thứ N / tổng số ngày; chẩn đoán nội trú dùng bảng Mã ICD-10 + Tên như cấp cứu; khung gợi ý ICD to, rộng, dễ chọn. |
| V.16 | 13/12/2026 | Bỏ chữ "Kết cục" trong bản in; thuốc đánh số thứ tự, thuốc nguy cơ cao in đậm (tự nhận diện + cột "Nguy cơ cao" trong danh mục); mã QR + link ở Cài đặt mở chế độ chỉ "Báo cáo trực" (tự kết nối Sheets); nút "✓ Hoàn tất & lưu". |
| V.15 | 13/12/2026 | Toa thuốc thêm cột Số ngày, SL tự tính = liều/lần × lần/ngày × số ngày (vẫn sửa tay được); ẩn/hiện Dashboard gạt xong bấm Lưu mới áp dụng, lưu lên Google Sheets cho mọi máy; tự đồng bộ Google Sheets mỗi 3 phút. |
| V.14 | 13/12/2026 | Upload ICD-10 và Danh mục thuốc: nút "📂 Chọn file…", ghi rõ định dạng; tự tìm dòng tiêu đề và cột mã/tên (file có tiêu đề, nhiều cột, nhiều sheet vẫn đọc được); báo lỗi cụ thể khi sai định dạng/PDF scan/mạng chặn thư viện. |
| V.13 | 13/12/2026 | "✎ Sửa hồ sơ" luôn mở form nhập của BN (kể cả khi một phần dữ liệu lỗi hoặc trình duyệt cũ), báo lỗi cụ thể trong form + thanh đỏ đầu trang; tự chuẩn hoá dữ liệu BN tải từ Google Sheets. |
| V.12 | 13/12/2026 | Ẩn/hiện chuyển sang Dashboard (mục lớn, từng KPI, từng biểu đồ; tắt thì không hiện, không in) + nút In Dashboard; báo cáo trực in đầy đủ như trước. Sửa hồ sơ: thông báo rõ khi lưu/lỗi, thẻ BN vừa lưu nổi bật. Thành phần tua trực có nút "✓ Xác nhận & lưu": tên khác lịch trực cập nhật vào Lịch trực + ghi Lịch sử thay đổi. Chữ ghi chú màu sáng cũ đổi sang màu đậm. |
| V.11 | 12/12/2026 | Nút ẩn/hiện từng mục trong file báo cáo (phần lớn và từng dòng trong BN cấp cứu/nội trú), mục tắt không in ra PDF/Word/Zalo, hotline luôn hiện; Dashboard thêm 2 biểu đồ tròn % theo chuyên khoa (hội chẩn on-call; nhập viện/chuyển khoa), bấm để lọc chéo. |
| V.10 | 12/12/2026 | "Sửa hồ sơ" luôn mở từ đầu form + khung vàng báo đang sửa (trước đây form giữ vị trí cuộn cũ nên tưởng không có dữ liệu); BN đã sửa có dấu * đỏ + nhãn "✎ Đã sửa N lần" kèm mục đã sửa; khoá sửa/xoá BN cấp cứu sau 48 giờ kể từ khi tạo (chỉ xem). |
| V.9 | 12/12/2026 | BN cấp cứu xếp ca sáng/tối và ngày trực theo giờ hoàn thành case (giờ ra viện/chuyển), chưa xong thì tạm theo giờ vào; nút "✎ Sửa hồ sơ" nổi bật, bấm tên BN cũng mở sửa. |
| V.8 | 12/12/2026 | Báo cáo chỉ hiện mục có dữ liệu (ẩn dòng trống như Hội chẩn ……, Chuyển viện ……, sinh hiệu chưa đo, thành phần trực trống); phải điền đủ mục có dấu * mới lưu được, ô thiếu tô đỏ + thông báo đầu form. |
| V.7 | 12/12/2026 | CĐ nhập viện và ra viện cùng giao diện Mã ICD-10 + Tên chẩn đoán (gõ tên bệnh ở ô Mã → tự lấy mã + tên đúng, tên sửa được); khung HOTLINE đỏ luôn hiện (trang báo cáo, PDF, Word); chữ xám đậm hơn; Kho lịch trực theo tháng + lịch sử thay đổi (ngày, vị trí, người cũ → mới) + tải lại Excel; danh mục thuốc lưu phiên bản mỗi lần import. Không cần thay Code.gs. |
| V.6 | 12/12/2026 | Nền web xanh nhạt; đầu trang màu xanh navy + vàng của bệnh viện; đánh số phiên bản V.1 → V.x. |
| V.5 | 12/12/2026 | Thuốc ở xử trí ban đầu + đường dùng; toa có liều/lần, lần/ngày, đường dùng; cảnh báo liều theo bảng khoa nhập; CĐ ra viện chọn mã ICD → tên tự hiện; sinh hiệu trước ra viện; tô đỏ sinh hiệu bất thường; màu ca sáng/tối; dashboard lọc chéo. |
| V.4 | 12/12/2026 | Đồng hồ giờ TP.HCM; ghi số lần lưu hồ sơ; khung hotline đỏ; ký "Bác sĩ trực"; cập nhật ICD-10 từ link/PDF (cần thay Code.gs). |
| V.3 | 12/12/2026 | Đọc file "Lịch trực ngoài giờ"; lịch tháng, bảng chi tiết, thống kê số buổi trực. |
| V.2 | 12/12/2026 | Nhận diện SIG, in PDF giấy tiêu đề, xuất Word theo layout.docx. |
| V.1 | 12/12/2026 | Bản đầu tiên. |
