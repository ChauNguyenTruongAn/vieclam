# Báo cáo Tiến độ - Tuần 3: Phát triển Giao diện Frontend ReactJS & Kết nối Hệ thống (Integration)
**Thời gian thực hiện:** 21/05/2026 - 22/05/2026  
**Người thực hiện:** Châu Nguyễn Trường An  
**Lớp:** DA21TTA  
**Đồ án:** ViệcLàmViệt (Nền tảng tuyển dụng trực tuyến)

---

## 1. Công việc đã hoàn thành (Giai đoạn 16 - 27)

### Xây dựng Giao diện & Kết nối API Ứng viên (Candidate):
*   **Trang Chi tiết Việc làm (`JobDetailPage.jsx`):** Hiển thị mô tả định dạng HTML (thông qua `dangerouslySetInnerHTML`), tích hợp Modal lựa chọn CV cá nhân và tính năng Ứng tuyển nhanh (`Quick Apply`).
*   **Trang Quản lý CV (`ProfilePage.jsx`):** Hỗ trợ kéo thả/chọn tải lên tệp CV. Tích hợp cập nhật ảnh đại diện cá nhân (Avatar) hiển thị biểu tượng Camera hover và hiệu ứng vòng xoay chờ tải lên (loading spinner).
*   **Trình theo dõi ứng tuyển (`ApplicationsTracker.jsx`):** Hiển thị lịch sử ứng tuyển kèm Badge màu tự động đồng bộ theo 5 trạng thái từ backend.

### Xây dựng Giao diện & Kết nối API Nhà tuyển dụng (Employer):
*   **Bảng điều khiển Nhà tuyển dụng (`EmployerDashboard.jsx`):** Thiết kế Bento Grid hiển thị thống kê nhanh số tin tuyển dụng, đơn nộp mới.
    *   *Tab 1 (Posted Jobs):* Danh sách tin tuyển dụng kèm nhãn chỉ trạng thái ở cạnh trái (Xanh lá - Active, Vàng - Chờ duyệt, Đỏ - Bị từ chối). Hiển thị chi tiết lý do từ chối nếu tin bị từ chối.
    *   *Tab 2 (Applications):* Xem hồ sơ ứng viên, tải trực tiếp CV file tĩnh và thay đổi trạng thái duyệt hồ sơ qua dropdown.
    *   *Tab 3 (Company Settings):* Cập nhật thông tin công ty, tải lên Logo và Ảnh bìa (Cover Photo) trực quan.
*   **Đăng tuyển & Chỉnh sửa tin tuyển dụng (`PostJob.jsx`):** Tích hợp chọn nhiều địa điểm, nhiều kỹ năng dạng Tag Chips. Sửa lỗi Enum binding (truyền String thay vì Integer) để tương thích với backend.

### Quản trị viên (Admin Portal) & Authentication:
*   **Kiểm duyệt tin tuyển dụng:** Xây dựng hàng đợi duyệt tin trên `AdminDashboard.jsx`, tích hợp prompt thu thập lý do từ chối trực quan.
*   **Protected Routes:** Cấu hình rào chắn định quyền tuyến đường trong React. Tự động chuyển hướng về trang đăng nhập và trả lại trang yêu cầu trước đó khi thành công.
*   **Đăng nhập 2-trong-1 (`AuthPage.jsx`):** Tích hợp Form đăng ký/đăng nhập chung hiệu ứng chuyển động mượt mà.

### Đồng bộ Tài nguyên tĩnh:
*   Bật `app.UseStaticFiles()` ở .NET Core API. Tự động kiểm tra và khởi tạo các thư mục vật lý `wwwroot/avatars`, `wwwroot/resumes`, `wwwroot/logos`, `wwwroot/covers`.
*   Viết hàm helper `getFullUrl` ở frontend để giải quyết triệt để lỗi hiển thị ảnh logo, ảnh bìa và tải CV (lỗi 404).

---

## 2. Giải pháp kỹ thuật áp dụng
*   Sử dụng kiểu dữ liệu `Multipart FormData` khi gửi các yêu cầu có đính kèm file (CV, ảnh logo, avatar) thay vì kiểu JSON truyền thống, giúp backend .NET bóc tách tệp nhị phân chính xác qua `[FromForm]`.
*   Áp dụng cơ chế so khớp Token State để cập nhật thanh Navbar tức thời mà không bị trễ trang.

---

## 3. Kế hoạch Tuần tiếp theo (Tuần 4)
*   Nâng cấp trang chủ đa thành phần (Top Employers, Why Choose Us, Newsletter).
*   Chuyển đổi giao diện sang Forest Green đơn sắc sang trọng, hiện đại.
*   Phát triển tính năng Lưu việc làm yêu thích (Favorites) đồng bộ xuống cơ sở dữ liệu.
*   Xây dựng Tab Giám sát Hệ thống (System Dashboard) ở trang Admin với số liệu thực tế.
*   Thêm chức năng Sửa & Xóa tin tuyển dụng dành cho Employer.
*   Đổi thương hiệu đồ án sang ViệcLàmViệt với logo thương hiệu mới.
