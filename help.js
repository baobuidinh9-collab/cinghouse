/* CING HOUSE – TRỢ GIÚP & HƯỚNG DẪN (dùng chung cho App nhân viên, Quản lý, Chốt ca/Kế toán)
 * Trang chủ gọi: window.CH_HELP = { app:'nv'|'ql'|'tc', role:()=>'Thu ngân' } rồi nạp file này.
 * Hướng dẫn "Chỉ trên màn hình" làm sáng đúng nút thật của app → luôn khớp phiên bản app đang chạy.
 * Cập nhật hướng dẫn: sửa mảng TOPICS bên dưới (không cần triển khai lại Apps Script).
 */
(function () {
  if (window.CHHelp) return;
  const CFG = window.CH_HELP || { app: 'nv' };
  const VER = '2026-12-12';
  const ICON_LINK = 'https://baobuidinh9-collab.github.io/cinghouse/?cai';

  /* ---------- nội dung ---------- */
  // r: vai trò được xem (ql, kt, tn = thu ngân, pc = pha chế, pv = phục vụ, tc = trưởng ca / quản lý ca, pt = part-time, all = mọi nhân viên)
  // s: các bước { t: chữ, go: [nút cần bấm để tới màn hình], sel: phần tử cần chỉ, d: hình minh hoạ }
  const B = (txt, cls) => `<span class="chh-d-b ${cls || ''}">${txt}</span>`;
  const TOPICS = [
    /* ===== QUẢN LÝ ===== */
    { id: 'ql-nv', app: 'ql', r: ['ql'], g: 'Nhân sự', t: 'Khai báo / sửa thông tin nhân viên', k: 'nhân viên vị trí chức vụ sửa thông tin khai báo',
      s: [
        { t: 'Bấm tab <b>Nhân viên</b> trên thanh menu.', go: [], sel: 'nav button[data-v="nv"]' },
        { t: 'Chọn <b>Danh sách & lương</b>.', go: ['nav button[data-v="nv"]'], sel: '[data-sub="ds"]' },
        { t: 'Bấm <b>Sửa</b> ở dòng nhân viên cần sửa.', go: ['nav button[data-v="nv"]', '[data-sub="ds"]'], sel: '[data-dse]' },
        { t: 'Chọn <b>Vị trí</b> (Thu ngân, Pha chế, Phục vụ, Trưởng ca…). Vị trí quyết định checklist, nhiệm vụ và cách chia khoán.', go: ['nav button[data-v="nv"]', '[data-sub="ds"]', '[data-dse]'], sel: '#d_pos' },
        { t: 'Kiểm tra <b>Ngày vào làm</b>, <b>Giờ vào chuẩn</b> (để tính đi muộn), rồi bấm <b>Lưu</b>.', go: ['nav button[data-v="nv"]', '[data-sub="ds"]', '[data-dse]'], sel: '#d_save' }
      ] },
    { id: 'ql-nv-moi', app: 'ql', r: ['ql'], g: 'Nhân sự', t: 'Khai báo nhân viên mới', k: 'thêm nhân viên mới tuyển dụng',
      s: [
        { t: 'Vào <b>Nhân viên → Danh sách & lương</b>, bấm <b>+ Thêm nhân viên</b>.', go: ['nav button[data-v="nv"]', '[data-sub="ds"]'], sel: '#dsadd', d: B('+ Thêm nhân viên', 'p') },
        { t: 'Nhập <b>Họ tên</b> (đúng như tên muốn hiện trên app), chọn <b>Vị trí</b> và <b>Chế độ lương</b>: Full (khoán P1–P4) hoặc Part-time (lương giờ).', go: ['nav button[data-v="nv"]', '[data-sub="ds"]', '#dsadd'], sel: '#d_name' },
        { t: 'Part-time: chọn <b>Level 1/2</b> và <b>Ca chính</b> (VD 7-12h). Full: nhập <b>Lương cứng</b> và <b>Lương tuân thủ</b>/tháng.', go: ['nav button[data-v="nv"]', '[data-sub="ds"]', '#dsadd'], sel: '#d_loai' },
        { t: 'Nhập <b>Ngày vào làm</b> (để trống = hôm nay) rồi bấm <b>Lưu</b>.', go: ['nav button[data-v="nv"]', '[data-sub="ds"]', '#dsadd'], sel: '#d_vao' },
        { t: 'Cuối cùng <b>đăng ký khuôn mặt</b> cho bạn ấy (xem hướng dẫn "Đăng ký khuôn mặt").', sel: 'nav button[data-v="face"]' }
      ] },
    { id: 'ql-face', app: 'ql', r: ['ql'], g: 'Nhân sự', t: 'Đăng ký khuôn mặt cho nhân viên', k: 'khuôn mặt nhận diện face chụp mẫu',
      s: [
        { t: 'Chỉ đăng ký khi nhân viên <b>đã đồng ý bằng văn bản</b> cho dùng ảnh khuôn mặt để chấm công.' },
        { t: 'Bấm tab <b>Khuôn mặt</b>.', sel: 'nav button[data-v="face"]' },
        { t: 'Bấm <b>Đăng ký</b> (hoặc <b>Thêm mẫu</b>) ở dòng nhân viên, chụp chính diện. Nên có 2–3 mẫu ở ánh sáng khác nhau.', go: ['nav button[data-v="face"]'], sel: '[data-en]', d: B('Đăng ký', 'p') },
        { t: 'Nhân viên thử bấm <b>Chấm công bằng khuôn mặt</b> trên app. Nếu báo không khớp thì thêm 1 mẫu nữa.' }
      ] },
    { id: 'ql-luong-setup', app: 'ql', r: ['ql'], g: 'Lương', t: 'Set up lương (Full / Part-time)', k: 'cài đặt lương thiết lập part time full khoán chia quỹ level',
      s: [
        { t: 'Mỗi nhân viên có <b>Chế độ lương</b> riêng ở <b>Nhân viên → Danh sách & lương → Sửa</b>.', go: ['nav button[data-v="nv"]', '[data-sub="ds"]'], sel: '[data-dse]' },
        { t: '<b>Full – khoán</b>: P1 = lương cứng/26 × công · P2 = lương tuân thủ/26 × công × điểm tuân thủ · P3/P4 khoán ca theo vị trí.' },
        { t: '<b>Part-time</b>: L1 19.000đ / L2 21.000đ mỗi giờ trong ca chính · giờ ngoài ca chính tính tăng ca · 23h–6h +2.000đ/giờ · trách nhiệm 4.000đ/giờ × KPI · chuyên cần 200.000đ/tháng.' },
        { t: '<b>Được chia khoán ca</b>: tích để bạn ấy được chia P3/P4 của thu ngân / phục vụ. <b>Chia quỹ P3 pha chế</b>: tích cho người pha chế.', go: ['nav button[data-v="nv"]', '[data-sub="ds"]', '[data-dse]'], sel: '#d_khoan' },
        { t: 'Đơn giá (19.000, 4.000, 200.000…), ngưỡng điểm, % thưởng nằm ở sheet <b>ThamSoLuong</b> – sửa ở đó, lần tính lương sau sẽ áp dụng.' }
      ] },
    { id: 'ql-luong-ngay', app: 'ql', r: ['ql'], g: 'Lương', t: 'Xem & tính lại lương ngày', k: 'lương ngày tính lại p1 p2 p3 p4',
      s: [
        { t: 'Tab <b>Ngày</b> hiện lương tạm tính của từng người trong ngày.', sel: 'nav button[data-v="day"]' },
        { t: 'Chọn <b>ngày làm việc</b> cần xem.', go: ['nav button[data-v="day"]'], sel: '#dt' },
        { t: 'Sau khi sửa chấm công / số ly hủy / chế độ lương, bấm <b>Tính lại lương ngày</b>.', go: ['nav button[data-v="day"]'], sel: '#re' }
      ] },
    { id: 'ql-chot-thang', app: 'ql', r: ['ql'], g: 'Lương', t: 'Chốt lương tháng (gồm chuyên cần Part-time)', k: 'chốt lương tháng chuyên cần nghỉ đi muộn bảng lương',
      s: [
        { t: 'Bấm tab <b>Tháng</b>, chọn tháng cần chốt.', go: ['nav button[data-v="month"]'], sel: '#mo' },
        { t: 'Ở bảng <b>Chuyên cần Part-time</b>: nhập <b>số buổi nghỉ</b> của từng bạn (đi muộn app tự đếm). Đạt 200.000đ khi nghỉ ≤ 2 buổi và muộn ≤ 3 lần.', go: ['nav button[data-v="month"]'], sel: '#ccpt' },
        { t: 'Bấm <b>Chốt lương tháng</b>. Bảng lương ghi vào sheet <b>LuongThang</b>; chốt lại nhiều lần được.', go: ['nav button[data-v="month"]'], sel: '#chot', d: B('Chốt lương tháng', 'p') }
      ] },
    { id: 'ql-bc-luong', app: 'ql', r: ['ql'], g: 'Báo cáo', t: 'Lấy báo cáo lương', k: 'báo cáo lương xuất excel tải xuống bảng lương tháng',
      s: [
        { t: 'Xem nhanh: tab <b>Tháng</b> → <b>Chốt lương tháng</b> → bảng lương hiện ngay bên dưới (P1–P4, tổng, phải hoàn).', go: ['nav button[data-v="month"]'], sel: '#chot' },
        { t: 'Tải file: mở Google Sheets → sheet <b>LuongThang</b> (theo tháng) hoặc <b>LuongNgay</b> (từng ngày) → <b>Tệp → Tải xuống → Microsoft Excel</b>.' },
        { t: 'Biểu đồ doanh thu, khoán, tiến độ: tab <b>Báo cáo</b>, chọn Hôm nay / 7 ngày / Tháng này…', sel: 'nav button[data-v="report"]' }
      ] },
    { id: 'ql-bc-ns', app: 'ql', r: ['ql'], g: 'Báo cáo', t: 'Báo cáo nhân sự: ngày vào làm, ngày nghỉ việc', k: 'nhân sự vào làm nghỉ việc nghỉ việc biến động headcount',
      s: [
        { t: 'Vào <b>Nhân viên → Danh sách & lương</b>, kéo xuống thẻ <b>Báo cáo nhân sự</b>.', go: ['nav button[data-v="nv"]', '[data-sub="ds"]'], sel: '#hrc' },
        { t: 'Chọn <b>Từ ngày – Đến ngày</b>, bấm <b>Xem báo cáo</b>: danh sách vào làm, nghỉ việc, số người đang làm theo vị trí.', go: ['nav button[data-v="nv"]', '[data-sub="ds"]'], sel: '#hr_go' },
        { t: 'Bấm <b>⬇ Tải Excel (CSV)</b> để lấy toàn bộ danh sách kèm ngày vào / nghỉ.' },
        { t: 'Khi một bạn nghỉ: <b>Sửa</b> → bỏ tích <b>Đang làm</b> → Lưu. App tự ghi ngày nghỉ việc (sửa lại được).' }
      ] },
    { id: 'ql-khoan', app: 'ql', r: ['ql'], g: 'Khoán & doanh thu', t: 'Nhập doanh thu khoán (khoán thông minh)', k: 'khoán ca doanh thu mục tiêu thời tiết ngày lễ cộng dồn',
      s: [
        { t: 'Bấm tab <b>Khoán</b>.', sel: 'nav button[data-v="khoan"]' },
        { t: 'Chọn tháng, nhập <b>Tổng khoán doanh thu tháng</b> (VD 1.200.000.000) và bấm <b>Lưu & tính khoán</b>.', go: ['nav button[data-v="khoan"]'], sel: '#km_t' },
        { t: 'App tự chia theo <b>thứ trong tuần</b> (số liệu tháng trước), <b>ngày lễ</b>, <b>dự báo thời tiết</b>; phần thiếu ngày trước được <b>cộng dồn</b> vào các ngày sau.', go: ['nav button[data-v="khoan"]'], sel: '#km_save' },
        { t: 'Muốn cập nhật thời tiết mới nhất: <b>↻ Cập nhật thời tiết & tính lại</b> (khoán hôm nay giữ nguyên trừ khi tích "Tính lại cả hôm nay").', go: ['nav button[data-v="khoan"]'], sel: '#km_re' },
        { t: 'Sửa % ngày lễ ở sheet <b>NgayLe</b>; hệ số mưa/rét ở <b>ThamSoLuong</b>.' }
      ] },
    { id: 'ql-khoahoc', app: 'ql', r: ['ql'], g: 'Đào tạo', t: 'Set up khoá học & lịch học', k: 'khoá học lớp học lịch học đào tạo nhiệm vụ xác nhận học xong',
      s: [
        { t: 'Khoá học là nhiệm vụ loại "lớp học" của từng vị trí: <b>Nhân viên → Cài đặt nhiệm vụ</b>.', go: ['nav button[data-v="nv"]'], sel: '[data-sub="viec"]' },
        { t: 'Xếp buổi học: <b>Nhân viên → Lịch học</b>, chọn lớp, ngày giờ, số chỗ, có thể lặp hằng tuần.', go: ['nav button[data-v="nv"]'], sel: '[data-sub="lich"]' },
        { t: 'Nhân viên đăng ký trên app; học xong bấm báo hoàn thành. Quản lý vào <b>Xác nhận học xong</b> để duyệt (tính vào tiến độ và P2).', go: ['nav button[data-v="nv"]'], sel: '[data-sub="xn"]' }
      ] },
    { id: 'ql-nhiemvu', app: 'ql', r: ['ql'], g: 'Nhiệm vụ', t: 'Nhiệm vụ của quản lý', k: 'nhiệm vụ quản lý việc cần làm quá hạn',
      s: [
        { t: 'Tab <b>Nhiệm vụ</b>: việc hằng ngày / tuần / tháng, chấm đỏ là số việc quá hạn.', sel: 'nav button[data-v="tasks"]' },
        { t: 'Tích ô vuông khi xong; việc cần bộ phận khác xác nhận sẽ chuyển "Chờ xác nhận".', go: ['nav button[data-v="tasks"]'], sel: '.ck input' }
      ] },
    { id: 'ql-btp', app: 'ql', r: ['ql'], g: 'Báo cáo', t: 'Báo cáo bán thành phẩm & xuất file kế toán', k: 'bán thành phẩm btp kiểm kho hủy hỏng hết hạn',
      s: [
        { t: 'Tab <b>BTP</b>, chọn tháng.', go: ['nav button[data-v="btp"]'], sel: '#bym' },
        { t: 'Bấm <b>📤 Xuất file gửi kế toán</b>.', go: ['nav button[data-v="btp"]'], sel: '#bx' }
      ] },
    { id: 'ql-chotca', app: 'ql', r: ['ql', 'tc', 'tn', 'kt'], g: 'Tiền & chốt ca', t: 'Chốt ca, duyệt bill hủy, xem báo cáo chốt ca', k: 'chốt ca tiền mặt bill hủy cọc grab shopee phiếu',
      s: [
        { t: 'Thu ngân / pha chế / trưởng ca bấm <b>💰 Chốt ca</b> trên màn hình chấm công của mình. Quản lý mở link <b>?v=tc</b> và đăng nhập mã PIN quản lý.' },
        { t: 'Bill hủy cần quản lý bấm <b>Xác nhận hủy</b> trong trang chốt ca.', d: B('Xác nhận hủy', 'p') },
        { t: 'Báo cáo tổng hợp các phiếu chốt ca: tab <b>Báo cáo tổng hợp</b> → lọc → <b>Xuất Excel</b>.' }
      ] },
    /* ===== CHỐT CA / KẾ TOÁN ===== */
    { id: 'tc-chot', app: 'tc', r: ['tn', 'pc', 'tc', 'ql'], g: 'Tiền & chốt ca', t: 'Chốt ca & in phiếu A4', k: 'chốt ca in phiếu tiền mặt đếm chênh lệch nộp tiền',
      s: [
        { t: 'Trên máy CUKCUK: <b>kết ca</b> như bình thường (app không tự đóng ca CUKCUK).' },
        { t: 'Bấm <b>🔄 Cập nhật số liệu CUKCUK ngay</b> để lấy doanh thu mới nhất.', sel: '#ckBtn' },
        { t: 'Nhập các khoản <b>Chi trong ca</b> (ship, tiếp khách, chụp SP…) kèm ghi chú.', sel: '#nDm' },
        { t: 'Nhập <b>Tiền mặt đếm thực tế</b> → app tính <b>Chênh lệch</b>.', sel: '#cCash' },
        { t: 'Bấm <b>Lưu & in phiếu A4</b>, ký phiếu, bỏ tiền + phiếu vào phong bì.', sel: 'button[onclick^="chot("]', d: B('Lưu & in phiếu A4', 'p') }
      ] },
    { id: 'tc-coc', app: 'tc', r: ['tn', 'pc', 'tc', 'ql'], g: 'Tiền & chốt ca', t: 'Nhận cọc / trừ cọc của khách', k: 'cọc đặt cọc trừ cọc khách đặt trước',
      s: [
        { t: 'Ở trang chốt ca, phần <b>Tiền cọc</b>: nhập tên khách, SĐT, số tiền cọc.', sel: '#kKh' },
        { t: 'Ngày khách đến lấy hàng: bấm <b>trừ cọc</b> ở dòng cọc đó – doanh thu hôm đó tự trừ phần đã cọc.' }
      ] },
    { id: 'tc-dacbiet', app: 'tc', r: ['tn', 'pc', 'tc', 'ql'], g: 'Tiền & chốt ca', t: 'Tiền mặt đặc biệt (tiền lẻ đầu ca, thu hộ)', k: 'tiền lẻ đổi đầu ca thu hộ tiền mặt đặc biệt',
      s: [{ t: 'Phần <b>Tiền mặt đặc biệt</b>: chọn loại, nhập số tiền và <b>bắt buộc ghi chú</b>. Khoản này không tính doanh thu, không tính vào tiền nộp.', sel: '#dDm' }] },
    { id: 'tc-kt-saoke', app: 'tc', r: ['kt', 'ql'], g: 'Kế toán', t: 'Đối chiếu sao kê ngân hàng', k: 'sao kê ngân hàng chuyển khoản đối chiếu kế toán techcombank',
      s: [
        { t: 'Đăng nhập bằng <b>mã PIN kế toán</b>, chọn tab <b>Kế toán</b>.', sel: 'nav button[data-tab="kt"]' },
        { t: 'Chọn file sao kê (Excel/CSV) – app tự tải lên và khớp từng giao dịch với ca (QR tại quầy, Grab, ShopeeFood, nộp tiền mặt).', go: ['nav button[data-tab="kt"]'], sel: '#skFile' },
        { t: 'Xem bảng <b>đối chiếu theo ngày</b>: chênh lệch chuyển khoản thực tế so với CUKCUK.' }
      ] },
    { id: 'tc-bc', app: 'tc', r: ['kt', 'ql'], g: 'Kế toán', t: 'Báo cáo tổng hợp phiếu chốt ca & xuất Excel', k: 'báo cáo tổng hợp xuất excel lọc phiếu chốt ca',
      s: [
        { t: 'Chọn tab <b>Báo cáo tổng hợp</b>.', sel: 'nav button[data-tab="bc"]' },
        { t: 'Chọn khoảng ngày, lọc theo ca / thu ngân / trạng thái, gõ ô <b>Tìm</b>.', go: ['nav button[data-tab="bc"]'], sel: '#fQ' },
        { t: 'Bấm <b>Xuất Excel</b> để tải file đối chiếu.' }
      ] },
    /* ===== NHÂN VIÊN ===== */
    { id: 'nv-vaoca', app: 'nv', r: ['all'], g: 'Hằng ngày', t: 'Chấm công vào ca', k: 'chấm công vào ca khuôn mặt check in',
      s: [
        { t: 'Bấm nút lớn <b>Chấm công bằng khuôn mặt</b>.', sel: '#scan', d: '<span class="chh-d-big">Chấm công bằng khuôn mặt<small>Vào ca · Ra ca</small></span>' },
        { t: 'Nhìn thẳng camera, đủ sáng, không đeo khẩu trang. Khi app chào tên bạn, bấm <b>Xác nhận VÀO CA</b>.', d: B('Xác nhận VÀO CA', 'p') },
        { t: 'Nếu app nhận nhầm người: bấm <b>Không phải tôi</b> và báo quản lý thêm mẫu khuôn mặt.' }
      ] },
    { id: 'nv-raca', app: 'nv', r: ['all'], g: 'Hằng ngày', t: 'Ra ca & làm checklist', k: 'ra ca checklist check out vệ sinh kiểm kê',
      s: [
        { t: 'Chấm công khuôn mặt → màn hình của bạn → bấm <b>RA CA – làm checklist</b>.', sel: '#out', d: B('RA CA – làm checklist', 'p') },
        { t: 'Tích / nhập từng hạng mục. Hạng mục có ảnh thì chụp ảnh thật. Phải xong <b>tất cả hạng mục bắt buộc</b> mới ra ca được.' },
        { t: 'Hạng mục tự động (chốt ca, Grab/Shopee, bill hủy) cập nhật khi bạn làm xong ở trang chốt ca – bấm <b>↻ Kiểm tra lại</b>.', sel: '#rf' },
        { t: 'Bấm <b>RA CA (chụp mặt xác nhận)</b>.' }
      ] },
    { id: 'nv-nhiemvu', app: 'nv', r: ['all'], g: 'Hằng ngày', t: 'Làm nhiệm vụ & xem việc quá hạn', k: 'nhiệm vụ quá hạn cần làm tích hoàn thành',
      s: [
        { t: 'Ô màu trên cùng: <b>Quá hạn / Cần làm / Sắp tới / Đã xong</b> – bấm để lọc.', sel: '[data-f]' },
        { t: 'Làm xong việc nào thì bấm ô tròn bên phải để tích ✓ (bấm lại để bỏ tích).', sel: '.chk', d: '<span class="chh-d-chk">✓</span>' },
        { t: 'Việc bắt buộc làm đúng hạn được cộng vào <b>điểm tuân thủ</b> (P2).' }
      ] },
    { id: 'nv-khoahoc', app: 'nv', r: ['all'], g: 'Đào tạo', t: 'Đăng ký & hoàn thành khoá học', k: 'khoá học lớp học đăng ký học bài kiểm tra',
      s: [
        { t: 'Lớp học hiện trong danh sách nhiệm vụ, có nút <b>Đăng ký</b>. Bấm để chọn 1 buổi học.', sel: '[data-dt]' },
        { t: 'Học xong bấm <b>Báo đã học xong</b>; quản lý xác nhận thì mới tính hoàn thành.', sel: '[data-dtx]' }
      ] },
    { id: 'nv-luong', app: 'nv', r: ['all'], g: 'Lương', t: 'Xem lương của tôi', k: 'xem lương tiền lương hôm nay tháng này',
      s: [
        { t: 'Bấm <b>Xem lương của tôi</b> rồi chụp mặt (hoặc bấm ngay trong màn hình của bạn sau khi chấm công).', sel: '#pay', d: B('Xem lương của tôi') },
        { t: 'Lương hôm nay là <b>tạm tính</b>, cập nhật sau khi ra ca và khi có số liệu CUKCUK; cuối tháng quản lý chốt.' }
      ] },
    { id: 'nv-tiendo', app: 'nv', r: ['all'], g: 'Lương', t: 'Tiến độ & điểm tuân thủ', k: 'tiến độ điểm tuân thủ p2 kpi',
      s: [
        { t: 'Trong màn hình của bạn bấm <b>📈 Tiến độ của tôi</b>.', sel: '#td' },
        { t: 'Điểm tuân thủ tháng phải ≥ 70 (Full) để hưởng P2. Part-time: ≥ 95 hưởng đủ lương trách nhiệm, 80–95 hưởng theo %.' }
      ] },
    { id: 'nv-chotca', app: 'nv', r: ['tn', 'pc', 'tc', 'ql'], g: 'Tiền & chốt ca', t: 'Mở trang chốt ca từ màn hình của tôi', k: 'chốt ca thu ngân pha chế tiền mặt',
      s: [
        { t: 'Sau khi chấm công, bấm <b>💰 Chốt ca</b> trong màn hình của bạn.', sel: 'a[href*="v=tc"]', d: B('💰 Chốt ca – tiền mặt, chi, cọc, Grab/Shopee') },
        { t: 'Làm theo hướng dẫn "Chốt ca & in phiếu A4". Phiếu ghi tên người chốt.' }
      ] },
    { id: 'pc-btp', app: 'nv', r: ['pc', 'tc', 'ql'], g: 'Pha chế', t: 'Ghi mẻ bán thành phẩm', k: 'bán thành phẩm btp mẻ in tem hạn dùng',
      s: [
        { t: 'Ở màn hình chính bấm <b>Ghi mẻ bán thành phẩm</b>.', sel: 'a[href*="v=btp"]', d: B('Ghi mẻ bán thành phẩm') },
        { t: 'Chọn BTP, nhập số lượng – app ghi giờ sản xuất, hạn dùng; in tem ở máy chính.' }
      ] },
    { id: 'pt-luong', app: 'nv', r: ['pt', 'pv', 'all'], g: 'Lương', t: 'Lương Part-time tính thế nào?', k: 'part time lương giờ tăng ca ca đêm chuyên cần trách nhiệm',
      s: [
        { t: 'Giờ trong <b>ca chính</b> đã đăng ký × 19.000đ (Level 1) hoặc 21.000đ (Level 2).' },
        { t: 'Giờ ngoài ca chính = <b>tăng ca</b>: 19.500đ / 21.500đ. Làm từ 23h đến 6h cộng thêm <b>2.000đ/giờ</b>.' },
        { t: '<b>Lương trách nhiệm</b> 4.000đ/giờ: điểm tuân thủ ≥ 95 hưởng đủ, 80–95 hưởng theo %, dưới 80 không có.' },
        { t: '<b>Chuyên cần 200.000đ/tháng</b> nếu nghỉ không quá 2 buổi và đi muộn không quá 3 lần.' }
      ] },
    { id: 'nv-icon', app: '*', r: ['all', 'ql', 'kt'], g: 'Cài đặt', t: 'Thêm icon Cing House ra màn hình điện thoại', k: 'icon màn hình chính cài app điện thoại',
      s: [
        { t: `Mở link <b>${ICON_LINK.replace('https://', '')}</b> bằng <b>Chrome</b> (Android) hoặc <b>Safari</b> (iPhone) – không mở trong Zalo/Facebook.` },
        { t: 'Android: <b>⋮ → Thêm vào màn hình chính</b> (máy mới: ⋮ → Chia sẻ → Thêm vào màn hình chính). iPhone: <b>Chia sẻ → Thêm vào MH chính</b>.' },
        { t: 'Chạm icon Cing House là vào thẳng app chấm công.' }
      ] }
  ];

  /* ---------- tiện ích ---------- */
  const norm = s => String(s || '').normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/đ/g, 'd').replace(/Đ/g, 'D').toLowerCase();
  const strip = h => String(h || '').replace(/<[^>]+>/g, ' ');
  const esc = s => String(s ?? '').replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const el = (tag, attrs, html) => { const e = document.createElement(tag); Object.assign(e, attrs || {}); if (html != null) e.innerHTML = html; return e; };
  const vis = e => e && e.getClientRects().length && getComputedStyle(e).visibility !== 'hidden';
  const q = sel => { try { return [...document.querySelectorAll(sel)].find(vis) || null; } catch (e) { return null; } };
  const sleep = ms => new Promise(r => setTimeout(r, ms));
  async function waitFor(sel, ms) { const t0 = Date.now(); while (Date.now() - t0 < (ms || 8000)) { const e = q(sel); if (e) return e; await sleep(150); } return null; }
  function roleKeys() {
    if (CFG.app === 'ql') return ['ql'];
    let r = ''; try { r = String(CFG.role ? CFG.role() : '') } catch (e) { }
    const n = norm(r), k = ['all'];
    if (/thu ngan|^tn$/.test(n)) k.push('tn');
    if (/pha che/.test(n)) k.push('pc');
    if (/phuc vu/.test(n)) k.push('pv');
    if (/truong ca|quan ly ca/.test(n)) k.push('tc');
    if (/quan ly|^ql$/.test(n)) k.push('ql');
    if (/ke toan|^kt$/.test(n)) k.push('kt');
    if (/part/.test(n)) k.push('pt');
    return k;
  }

  /* ---------- giao diện ---------- */
  const css = `
  body{padding-bottom:64px}
  #chh-btn{position:fixed;right:14px;bottom:14px;z-index:9990;border:0;border-radius:999px;background:#C8405F;color:#fff;font:600 15px/1 system-ui,sans-serif;padding:12px 16px;box-shadow:0 4px 16px rgba(200,64,95,.35);cursor:pointer}
  #chh-ov{position:fixed;inset:0;z-index:9995;background:rgba(26,26,26,.45);display:flex;justify-content:center;align-items:flex-end}
  #chh-p{background:#FFF8F9;width:100%;max-width:640px;max-height:92vh;border-radius:18px 18px 0 0;display:flex;flex-direction:column;font:15px/1.5 system-ui,-apple-system,sans-serif;color:#1A1A1A}
  @media(min-width:700px){#chh-ov{align-items:center}#chh-p{border-radius:18px}}
  #chh-p header{padding:14px 16px 10px;border-bottom:1px solid #F3D9DF;position:static;background:none}
  #chh-p h3{margin:0 0 8px;font-size:18px;width:100%;display:flex;justify-content:space-between;align-items:center}
  #chh-p .x{border:0;background:#FFE9ED;border-radius:999px;width:34px;height:34px;font-size:18px;cursor:pointer;color:#8E2440}
  #chh-q{width:100%;padding:11px 14px;border:1.5px solid #F3D9DF;border-radius:12px;font:inherit;outline:none;background:#fff}
  #chh-q:focus{border-color:#C8405F}
  #chh-body{overflow:auto;padding:8px 16px 18px}
  .chh-g{font-weight:700;color:#8E2440;margin:14px 0 6px;font-size:13px;text-transform:uppercase;letter-spacing:.03em}
  .chh-i{display:block;width:100%;text-align:left;background:#fff;border:1px solid #F3D9DF;border-radius:12px;padding:11px 14px;margin:6px 0;font:inherit;cursor:pointer;color:inherit}
  .chh-i small{display:block;color:#6E5A5F;font-size:12px}
  .chh-st{display:flex;gap:10px;background:#fff;border:1px solid #F3D9DF;border-radius:12px;padding:10px 12px;margin:8px 0}
  .chh-n{flex:none;width:26px;height:26px;border-radius:999px;background:#C8405F;color:#fff;font-weight:700;display:flex;align-items:center;justify-content:center;font-size:13px}
  .chh-sh{margin-top:6px;border:0;background:#FFE9ED;color:#8E2440;border-radius:8px;padding:5px 10px;font:600 13px system-ui;cursor:pointer}
  .chh-go{display:block;width:100%;margin:10px 0 4px;border:0;border-radius:12px;background:#C8405F;color:#fff;padding:12px;font:700 15px system-ui;cursor:pointer}
  .chh-back{border:0;background:none;color:#C8405F;font:600 14px system-ui;cursor:pointer;padding:0;margin-bottom:6px}
  .chh-demo{margin-top:6px;padding:8px;background:#FFF1F4;border-radius:10px;border:1px dashed #F3B8C5}
  .chh-d-b{display:inline-block;padding:8px 14px;border-radius:10px;border:1.5px solid #C8405F;color:#C8405F;background:#fff;font-weight:700;font-size:14px}
  .chh-d-b.p{background:#C8405F;color:#fff}
  .chh-d-big{display:inline-block;padding:12px 16px;border-radius:14px;background:#C8405F;color:#fff;font-weight:700}.chh-d-big small{display:block;font-weight:400;opacity:.85}
  .chh-d-chk{display:inline-flex;width:30px;height:30px;border-radius:999px;border:2px solid #1E6B52;background:#1E6B52;color:#fff;align-items:center;justify-content:center;font-weight:700}
  .chh-media img{max-width:100%;border-radius:10px;margin-top:6px}.chh-media iframe{width:100%;aspect-ratio:16/9;border:0;border-radius:10px;margin-top:6px}
  .chh-tag{display:inline-block;font-size:11px;padding:1px 7px;border-radius:99px;background:#FFE9ED;color:#8E2440;margin-left:6px;vertical-align:middle}
  #chh-spot{position:fixed;z-index:9996;border-radius:10px;box-shadow:0 0 0 9999px rgba(0,0,0,.55),0 0 0 3px #FFD54F;transition:all .25s;pointer-events:none}
  #chh-tip{position:fixed;z-index:9997;max-width:340px;width:calc(100vw - 24px);background:#fff;border-radius:14px;padding:12px 14px;box-shadow:0 8px 28px rgba(0,0,0,.3);font:14px/1.5 system-ui,sans-serif;color:#1A1A1A}
  #chh-tip .r{display:flex;gap:8px;justify-content:space-between;margin-top:10px}
  #chh-tip button{border:0;border-radius:9px;padding:8px 12px;font:600 13px system-ui;cursor:pointer;background:#FFE9ED;color:#8E2440}
  #chh-tip button.p{background:#C8405F;color:#fff}
  #chh-tip .k{font-size:12px;color:#6E5A5F}`;
  let CUSTOM = [], ST = { q: '', topic: null, all: false };
  function list() {
    const keys = roleKeys();
    const mine = t => (t.app === CFG.app || t.app === '*') && (ST.all || t.r.some(r => keys.includes(r)));
    const T = TOPICS.filter(t => ST.all ? true : mine(t)).concat(CUSTOM.filter(c => ST.all || c.r.some(r => keys.includes(r)) || c.r.includes('*')));
    const words = norm(ST.q).split(/\s+/).filter(Boolean);
    return T.filter(t => { const h = norm(t.t + ' ' + t.k + ' ' + t.g + ' ' + t.s.map(x => strip(x.t)).join(' ')); return words.every(w => h.includes(w)); });
  }
  function media(u) {
    u = String(u || '').trim(); if (!u) return '';
    let m = u.match(/drive\.google\.com\/(?:file\/d\/|open\?id=|uc\?id=)([\w-]{20,})/);
    if (m) return /video|mp4|\.mov/i.test(u) ? `<iframe src="https://drive.google.com/file/d/${m[1]}/preview" allow="autoplay"></iframe>` : `<a href="${esc(u)}" target="_blank"><img src="https://drive.google.com/thumbnail?id=${m[1]}&sz=w1000" alt=""></a><div><a href="https://drive.google.com/file/d/${m[1]}/preview" target="_blank" style="font-size:12px">▶ Mở (ảnh / video)</a></div>`;
    m = u.match(/(?:youtu\.be\/|youtube\.com\/(?:watch\?v=|shorts\/|embed\/))([\w-]{6,})/);
    if (m) return `<iframe src="https://www.youtube.com/embed/${m[1]}" allowfullscreen></iframe>`;
    if (/\.(png|jpe?g|gif|webp)(\?|$)/i.test(u)) return `<img src="${esc(u)}" alt="">`;
    return `<a href="${esc(u)}" target="_blank">${esc(u)}</a>`;
  }
  function render() {
    const body = document.getElementById('chh-body'); if (!body) return;
    if (ST.topic) {
      const t = ST.topic, canTour = t.app === CFG.app && t.s.some(x => x.sel);
      body.innerHTML = `<button class="chh-back" id="chh-bk">← Tất cả hướng dẫn</button><h3 style="margin:2px 0 4px">${esc(t.t)}</h3><div style="color:#6E5A5F;font-size:13px">${esc(t.g)}${t.custom ? ' · do quản lý soạn' : ''}</div>
        ${canTour ? '<button class="chh-go" id="chh-tour">▶ Hướng dẫn từng bước trên màn hình</button>' : ''}
        ${t.s.map((x, i) => `<div class="chh-st"><div class="chh-n">${i + 1}</div><div style="flex:1">${x.t}${x.d ? `<div class="chh-demo">${x.d}</div>` : ''}${x.m ? `<div class="chh-media">${x.m.map(media).join('')}</div>` : ''}
          ${t.app === CFG.app && x.sel ? `<div><button class="chh-sh" data-i="${i}">👆 Chỉ trên màn hình</button></div>` : ''}</div></div>`).join('')}
        ${t.app !== CFG.app && t.app !== '*' && !t.custom ? `<p style="color:#6E5A5F;font-size:13px">Hướng dẫn này dành cho màn hình ${({ ql: 'Quản lý', nv: 'chấm công của nhân viên', tc: 'Chốt ca / Kế toán' })[t.app]}.</p>` : ''}`;
      document.getElementById('chh-bk').onclick = () => { ST.topic = null; render(); };
      const b = document.getElementById('chh-tour'); if (b) b.onclick = () => tour(t, t.s.findIndex(x => x.sel));
      body.querySelectorAll('[data-i]').forEach(x => x.onclick = () => tour(t, +x.dataset.i));
      return;
    }
    const L = list(), G = [...new Set(L.map(t => t.g))];
    body.innerHTML = (L.length ? G.map(g => `<div class="chh-g">${esc(g)}</div>` + L.filter(t => t.g === g).map(t => `<button class="chh-i" data-id="${esc(t.id)}">${esc(t.t)}${t.custom ? '<span class="chh-tag">tài liệu</span>' : ''}<small>${esc(strip(t.s[0] ? t.s[0].t : '')).slice(0, 90)}…</small></button>`).join('')).join('')
      : `<p style="color:#6E5A5F">Không tìm thấy "${esc(ST.q)}". Thử từ khác, VD: <i>lương, chốt ca, khuôn mặt, khoán</i>.</p>`)
      + `<label style="display:flex;gap:8px;align-items:center;margin-top:16px;color:#6E5A5F;font-size:13px"><input type="checkbox" id="chh-all" ${ST.all ? 'checked' : ''}> Xem cả hướng dẫn của các vị trí / màn hình khác</label>
      <p style="color:#6E5A5F;font-size:12px;margin-top:10px">Phiên bản hướng dẫn ${VER}. Quản lý thêm tài liệu riêng (ảnh, video) ở sheet <b>TroGiup</b>.</p>`;
    body.querySelectorAll('[data-id]').forEach(b => b.onclick = () => { ST.topic = TOPICS.concat(CUSTOM).find(t => t.id === b.dataset.id); render(); body.scrollTop = 0; });
    document.getElementById('chh-all').onchange = e => { ST.all = e.target.checked; render(); };
  }
  function open(id) {
    close();
    const ov = el('div', { id: 'chh-ov' }, `<div id="chh-p" role="dialog" aria-label="Trợ giúp"><header><h3>❓ Trợ giúp & hướng dẫn <button class="x" id="chh-x" aria-label="Đóng">✕</button></h3>
      <input id="chh-q" type="search" placeholder="Tìm: lương, chốt ca, khuôn mặt, khoán…" value="${esc(ST.q)}"></header><div id="chh-body"></div></div>`);
    document.body.appendChild(ov);
    ov.onclick = e => { if (e.target === ov) close(); };
    document.getElementById('chh-x').onclick = close;
    const qi = document.getElementById('chh-q'); qi.oninput = () => { ST.q = qi.value; ST.topic = null; render(); };
    if (id) ST.topic = TOPICS.concat(CUSTOM).find(t => t.id === id) || null;
    render();
  }
  function close() { const o = document.getElementById('chh-ov'); if (o) o.remove(); }

  /* ---------- hướng dẫn trên màn hình thật ---------- */
  let TR = null;
  function endTour() { ['chh-spot', 'chh-tip'].forEach(i => { const e = document.getElementById(i); if (e) e.remove(); }); window.removeEventListener('resize', place); window.removeEventListener('scroll', place, true); TR = null; }
  function place() {
    if (!TR) return;
    const sp = document.getElementById('chh-spot'), tip = document.getElementById('chh-tip'); if (!tip) return;
    const W = innerWidth, H = innerHeight;
    if (TR.el && vis(TR.el)) {
      const r = TR.el.getBoundingClientRect(), pad = 6;
      Object.assign(sp.style, { display: 'block', left: r.left - pad + 'px', top: r.top - pad + 'px', width: r.width + pad * 2 + 'px', height: r.height + pad * 2 + 'px' });
      const th = tip.offsetHeight, tw = tip.offsetWidth;
      let top = r.bottom + 14; if (top + th > H - 8) top = Math.max(8, r.top - th - 14);
      let left = Math.min(Math.max(8, r.left + r.width / 2 - tw / 2), W - tw - 8);
      Object.assign(tip.style, { top: top + 'px', left: left + 'px' });
    } else {
      Object.assign(sp.style, { display: 'block', left: W / 2 + 'px', top: H / 2 + 'px', width: '0px', height: '0px' });
      Object.assign(tip.style, { top: Math.max(8, H / 2 - tip.offsetHeight / 2) + 'px', left: Math.max(8, W / 2 - tip.offsetWidth / 2) + 'px' });
    }
  }
  async function tour(t, i) {
    close(); endTour();
    TR = { t, i: Math.max(0, i), el: null };
    document.body.appendChild(el('div', { id: 'chh-spot' }));
    document.body.appendChild(el('div', { id: 'chh-tip' }));
    window.addEventListener('resize', place); window.addEventListener('scroll', place, true);
    step();
  }
  async function step() {
    const { t, i } = TR, x = t.s[i], tip = document.getElementById('chh-tip');
    tip.innerHTML = `<div class="k">${esc(t.t)} · bước ${i + 1}/${t.s.length}</div><div>${x.t}</div><div class="k" id="chh-wait">${x.sel ? 'Đang mở màn hình…' : ''}</div>
      <div class="r"><button id="chh-pv" ${i ? '' : 'disabled style="opacity:.4"'}>‹ Trước</button><button id="chh-end">Thoát</button><button class="p" id="chh-nx">${i < t.s.length - 1 ? 'Tiếp ›' : 'Xong ✓'}</button></div>`;
    document.getElementById('chh-pv').onclick = () => { if (TR.i > 0) { TR.i--; step(); } };
    document.getElementById('chh-end').onclick = () => { endTour(); open(t.id); };
    document.getElementById('chh-nx').onclick = () => { if (TR.i < t.s.length - 1) { TR.i++; step(); } else endTour(); };
    TR.el = null; place();
    if (!x.sel) return;
    let e = q(x.sel);
    if (!e && x.go) for (const g of x.go) {
      const target = q(x.sel); if (target) { e = target; break; }
      const b = await waitFor(g, 4000); if (!TR || TR.t !== t || TR.i !== i) return;
      if (b) { b.click(); await sleep(350); }
    }
    if (!e) e = await waitFor(x.sel, 4000);
    if (!TR || TR.t !== t || TR.i !== i) return;
    const w = document.getElementById('chh-wait');
    if (e) { e.scrollIntoView({ block: 'center', behavior: 'smooth' }); TR.el = e; if (w) w.textContent = ''; setTimeout(place, 350); }
    else if (w) w.textContent = '(Bước này hiện ở màn hình khác – ví dụ sau khi chấm công khuôn mặt. Bấm "Tiếp" để xem bước sau.)';
    place();
  }

  /* ---------- tài liệu quản lý tự thêm (sheet TroGiup) ---------- */
  function loadCustom() {
    try {
      if (!(window.google && google.script && google.script.run)) return;
      google.script.run.withSuccessHandler(rows => {
        CUSTOM = (rows || []).map((r, i) => ({ id: 'cus-' + i, custom: true, app: '*', g: r.g || 'Tài liệu học tập', t: r.t, k: r.k || '',
          r: r.r && r.r.length ? r.r : ['*'], s: (r.steps.length ? r.steps : ['']).map((txt, j) => ({ t: esc(txt), m: j === 0 ? r.links : null })) }));
        if (document.getElementById('chh-ov')) render();
      }).withFailureHandler(() => { }).trgDanhSach();
    } catch (e) { }
  }

  function init() {
    if (document.getElementById('chh-btn')) return;
    document.head.appendChild(el('style', {}, css));
    const b = el('button', { id: 'chh-btn', type: 'button', title: 'Trợ giúp' }, '❓ Trợ giúp');
    b.onclick = () => open();
    document.body.appendChild(b);
    loadCustom();
  }
  window.CHHelp = { open, tour: (id, i) => { const t = TOPICS.find(x => x.id === id); if (t) tour(t, i || 0); }, topics: TOPICS, ver: VER };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})();
