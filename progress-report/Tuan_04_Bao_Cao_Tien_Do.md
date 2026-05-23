# Báo cáo Tiến độ - Tuần 4: Chức năng Nâng cao, Quản lý Việc làm đã lưu & Hoàn thiện Hệ thống
**Thời gian thực hiện:** 22/05/2026 - 23/05/2026  
**Người thực hiện:** Châu Nguyễn Trường An  
**Lớp:** DA21TTA  
**Đồ án:** ViệcLàmViệt (Nền tảng tuyển dụng trực tuyến)

---

## 1. Công việc đã hoàn thành (Giai đoạn 28 - 37)

### Nâng cấp Trang chủ & Thay đổi Thương hiệu:
*   **Thương hiệu ViệcLàmViệt:** Đổi tên đề tài từ tiếng Anh sang tiếng Việt **ViệcLàmViệt** (ViệcLàm.Việt) đồng bộ toàn bộ giao diện từ `index.html`, Header đến Footer.
*   **Thiết kế Logo & Favicon mới:** Tạo tệp logo favicon mới (`favicon.svg`) có biểu tượng chữ V lồng ghép quai xách Vali tuyển dụng cao cấp.
*   **Bố cục Trang chủ nâng cao:**
    *   Chia danh sách việc làm mới nhất thành 2 cột song song cân đối.
    *   Tích hợp danh sách **Doanh nghiệp nổi bật (Top Employers)** tải trực tiếp từ DB kèm đếm việc làm thực tế.
    *   Thêm phần **Why Choose Us** (Tại sao chọn ViệcLàmViệt) và **Đăng ký Bản tin (Newsletter)**.
    *   Thiết kế lại các thẻ Card mềm mại hơn (giảm border dày, thêm shadow nhẹ).

### Chức năng Lưu việc làm Yêu thích (Saved Jobs):
*   **Đồng bộ Cơ sở dữ liệu:** Hiện thực hóa các API backend (`SaveJobAsync`, `UnsaveJobAsync`, `GetSavedJobsAsync`) lưu thông tin việc làm yêu thích trực tiếp vào bảng `SavedJobs` thay vì chỉ lưu `localStorage` tạm thời.
*   **Frontend Saved Jobs Page:** Xây dựng màn hình **Việc làm đã lưu** (`SavedJobs.jsx`) hiển thị danh sách dạng lưới, tích hợp nút hủy lưu hình trái tim đỏ/hồng tương tác mượt mà và đăng ký định tuyến `/saved-jobs`.

### Giám sát Hệ thống (Admin Monitoring Dashboard):
*   **API Thống kê Admin:** Phát triển API `/admin/jobs/dashboard-stats` tổng hợp: Tổng số việc làm, doanh nghiệp, CV ứng viên, cơ cấu ngành nghề và các tin đăng mới nhất từ DB sử dụng kĩ thuật `AsNoTracking()`.
*   **Tab Giám sát Hệ thống:** Thiết kế giao diện Dashboard quản trị sang trọng làm mặc định cho Admin với các thẻ số liệu bento, thanh tiến trình cơ cấu ngành nghề vẽ bằng CSS nguyên bản, và lưới việc làm mới cập nhật.

### Quản trị Tin tuyển dụng (Employer CRUD):
*   **Sửa & Xóa tin:** Phát triển endpoint `PUT /api/job/{id}` và `DELETE /api/job/{id}` có cơ chế bảo vệ chéo (Cross-tenant security) đảm bảo Employer chỉ được chỉnh sửa/xóa tin của chính họ.
*   **Chế độ Edit Mode:** Nâng cấp màn hình `PostJob.jsx` tự động nạp dữ liệu tin tuyển dụng cũ để chỉnh sửa và cập nhật trạng thái tin về `Pending` (Chờ duyệt lại). Bổ sung nút Xóa nhanh kèm cảnh báo xác nhận trên Employer Dashboard.

### Tinh chỉnh UI/UX & Master Data:
*   **Tone màu Emerald Green:** Cập nhật toàn bộ hệ thống sang màu xanh lục bảo chủ đạo `#15803d` đơn sắc tạo cảm giác chuyên nghiệp, độ tương phản cao, đúng chuẩn phối màu hiện đại.
*   **Lucide Icons:** Cài đặt thư viện `lucide-react` và thay thế toàn bộ các emoji/SVG cũ bằng bộ icon Lucide đồng bộ toàn hệ thống.
*   **Độ tương thích Kỹ năng:** So khớp danh sách kỹ năng của ứng viên với yêu cầu tuyển dụng để hiển thị Matching Score (%) trực quan.
*   **Sửa lỗi Avatar/Resume:** Tự động tạo hồ sơ trống (`SeekerProfile`) cho tài khoản Candidate mới khi đăng ký để tránh các lỗi null reference khi upload CV hay ảnh đại diện lần đầu.
*   **Lọc lương:** Thêm bộ lọc mức lương tối thiểu (Minimum Salary) ở Sidebar tìm kiếm.

---

## 2. Giải pháp kỹ thuật áp dụng
*   Áp dụng cơ chế **Cross-tenant Validation** ở backend để kiểm tra kỹ lưỡng: chỉ chủ sở hữu bài đăng (`CompanyId` ứng với `UserId` đăng nhập) mới được phép thực thi cập nhật hoặc xóa bài viết.
*   Sử dụng CSS Variables (`--primary`, `--primary-hover`) để quản trị bảng màu đơn sắc Forest Green toàn diện, giúp đổi giao diện nhanh chóng và nhất quán.

---

## 3. Tổng kết Đồ án
*   Hệ thống đã hoàn thành **100% các chức năng cốt lõi** phục vụ đồ án môn học Chuyên đề ASP.NET.
*   Mã nguồn backend và frontend được cấu trúc ngăn nắp, dễ đọc, có hướng dẫn chi tiết kèm tài khoản demo trong file `README.md`.
*   Dữ liệu thử nghiệm đã được nạp đầy đủ (Techcombank, Vinamilk, Grab, VNG...) mang lại cảm giác sống động cho giao diện.
