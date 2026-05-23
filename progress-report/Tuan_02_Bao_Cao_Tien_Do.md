# Báo cáo Tiến độ - Tuần 2: Xây dựng Hệ thống API Backend & Bảo mật (JWT Authentication)
**Thời gian thực hiện:** 20/05/2026 - 21/05/2026  
**Người thực hiện:** Châu Nguyễn Trường An  
**Lớp:** DA21TTA  
**Đồ án:** ViệcLàmViệt (Nền tảng tuyển dụng trực tuyến)

---

## 1. Công việc đã hoàn thành (Giai đoạn 3 - 15)

### Tầng Infrastructure & Cấu hình CSDL:
*   **Cấu hình DbContext:** Tạo cấu trúc Fluent API riêng cho từng Entity (`User`, `JobPost`, `Resume`, `Company`, `SeekerProfile`...) nhằm đảm bảo tính toàn vẹn và tối ưu hóa quan hệ trong SQL Server.
*   **Database Migration:** Khởi chạy thành công Migration đầu tiên (`InitialCreate`) và khởi tạo cấu trúc các bảng vật lý trên SQL Server local.
*   **Seed Master Data:** Tự động nạp dữ liệu danh mục Tỉnh thành (`Locations`), Kỹ năng (`Skills`), và Ngành nghề (`Categories`) ban đầu thông qua Fluent API `.HasData()`.

### Bảo mật & Xác thực (Authentication/Authorization):
*   **Xác thực JWT:** Xây dựng cơ chế đăng nhập và cấp thẻ JWT Token. Tích hợp JWT Bearer Middleware bảo vệ toàn bộ hệ thống API.
*   **Mã hóa mật khẩu:** Sử dụng thư viện `BCrypt.Net-Next` để băm mật khẩu người dùng trước khi lưu trữ xuống Database.
*   **Đăng ký & Đăng nhập:** Hoàn thiện `AuthController` cung cấp hai API `/register` và `/login`.

### Nghiệp vụ Nhà tuyển dụng & Kiểm duyệt của Admin:
*   **API Đăng tin (Employer):** Xây dựng API cho phép Employer đăng bài viết mới, tự động giải quyết mối quan hệ Nhiều - Nhiều với Skills và Locations thông qua các bảng liên kết trung gian.
*   **API Kiểm duyệt (Admin):** Xây dựng `AdminJobController` cho phép Admin lấy danh sách tin chờ duyệt (`/pending`), duyệt tin (`Approved`), hoặc từ chối tin (`Rejected`) bắt buộc kèm lý do từ chối.

### Nghiệp vụ Tìm kiếm & Ứng tuyển (Candidate):
*   **API Tìm kiếm nâng cao:** Viết logic tìm kiếm động kết hợp `IQueryable` và kĩ thuật `AsNoTracking()` trong EF Core để lọc đa tiêu chí (keyword, địa điểm, ngành nghề, cấp bậc) và phân trang server-side.
*   **API Quản lý CV & Ứng tuyển:** Xây dựng thực thể `Resume` lưu đường dẫn CV tĩnh và API ứng tuyển (`applyJob`) kiểm soát chặt chẽ các ràng buộc (chặn spam ứng tuyển trùng lặp, check hạn nộp).
*   **Ứng tuyển Tracker:** Xây dựng API `GetApplicationTrackerAsync` trả về tiến trình xử lý hồ sơ ứng viên.

---

## 2. Giải pháp kỹ thuật áp dụng
*   Tối ưu hóa hiệu năng bằng `AsNoTracking()` cho các truy vấn chỉ đọc (tìm kiếm, xem chi tiết).
*   Đăng ký `OpenApiSecurityScheme` trong Swagger giúp lập trình viên dễ dàng đính kèm header `Authorization: Bearer <Token>` để kiểm thử trực tiếp trên giao diện Swagger UI.

---

## 3. Kế hoạch Tuần tiếp theo (Tuần 3)
*   Chuyển sang xây dựng giao diện Frontend ReactJS.
*   Tích hợp Axios Client với Interceptors tự động đính kèm token.
*   Xây dựng luồng Định tuyến Bảo vệ (Protected Routes) phân quyền cho 3 role.
*   Xây dựng màn hình chi tiết công việc, đăng tin tuyển dụng, hàng đợi duyệt bài admin, và trang quản lý CV.
