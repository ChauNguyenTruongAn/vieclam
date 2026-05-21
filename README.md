# Nền tảng Tìm kiếm Việc làm (Job Portal) 🚀

Dự án này là một nền tảng tuyển dụng trực tuyến, kết nối Ứng viên (Job Seeker) và Nhà tuyển dụng (Employer), được quản trị tập trung bởi Admin.

## 🛠 Công nghệ sử dụng (Tech Stack)
*   **Backend:** .NET 8 Web API (Clean Architecture)
*   **Frontend:** ReactJS (Vite, TypeScript, Feature-based Structure)
*   **Database:** SQL Server (Entity Framework Core)

## 📂 Cấu trúc thư mục tài liệu
*   `/progress-report`: Chứa các báo cáo tiến độ sau mỗi giai đoạn.
*   `/setup`: Các script, file cấu hình, hướng dẫn cài đặt môi trường.
*   `/src`: Mã nguồn chính của dự án (gồm cả backend và frontend).
*   `/thesis`: Tài liệu báo cáo, slide thuyết trình, bản nháp đặc tả.

---

## 📖 Nhật ký phát triển (Development Diary)

Nhật ký này ghi lại hành trình xây dựng dự án, các quyết định kỹ thuật và những cột mốc đã đạt được.

### 📅 20/05/2026 - Giai đoạn 1: Khởi tạo và Đặc tả
*   Hoàn thiện tài liệu Đặc tả Yêu cầu (Functional Specification) cho 3 phân hệ: Seeker, Employer, Admin.
*   Thiết lập cấu trúc thư mục gốc để quản lý tài liệu và mã nguồn.
*   Khởi tạo dự án backend `.NET 8 Web API` áp dụng Clean Architecture.
*   Khởi tạo dự án frontend `ReactJS` áp dụng cấu trúc thư mục Feature-based.
*   **[Xem chi tiết Báo cáo Giai đoạn 1](./progress-report/Phase1_Setup_20052026.md)**


### 📅 20/05/2026 - Giai đoạn 2: Thiết kế Cơ sở dữ liệu và Khởi tạo Core Entities
*   Hoàn thành thiết kế cấu trúc Cơ sở dữ liệu (Database Schema) tối ưu chuẩn hóa, thiết lập rõ ràng các mối quan hệ (1-1, 1-N, N-N).
*   Định nghĩa toàn bộ các hệ thống Enums quản lý trạng thái hệ thống bảo mật chặt chẽ về kiểu dữ liệu (`UserRole`, `JobStatus`, `ApplicationStatus`...).
*   Xây dựng thành công toàn bộ các lớp thực thể (Entity Classes) bằng C# trong project `JobPortal.Domain`.
*   Cấu hình các thuộc tính điều hướng (Navigation Properties) chuẩn hóa phục vụ cho Entity Framework Core.
*   **[Xem chi tiết Báo cáo Giai đoạn 2](./progress-report/Phase2_Database_Design_20052026.md)**

### 📅 20/05/2026 - Giai đoạn 3: Hiện thực hóa Database (Migration)
*   Cấu hình thành công EF Core DbContext và Fluent API với cấu trúc tách biệt theo từng Entity.
*   Giải quyết triệt để các xung đột thư viện và tham chiếu giữa các Layer trong dự án.
*   Chạy thành công Migration đầu tiên (`InitialCreate`) và tạo Database `JobPortalDb` trên SQL Server.


### 📅 20/05/2026 - Giai đoạn 4: Triển khai Authentication
*   Hoàn thiện luồng xác thực (Authentication) sử dụng JWT (JSON Web Token).
*   Sử dụng BCrypt để bảo mật mật khẩu trong Database.
*   Xây dựng `AuthController` với các endpoint `/login` và `/register`.
*   Cấu hình `JwtBearer` Middleware để bảo vệ API.
*   **[Xem chi tiết Báo cáo Giai đoạn 4](./progress-report/Phase4_Auth_20052026.md)**

### 📅 20/05/2026 - Giai đoạn 5: Kết nối Giao diện Đăng ký / Đăng nhập
*   Cấu hình chính sách CORS ở backend .NET 8, mở cổng kết nối cho client ReactJS.
*   Thiết lập Axios Client trung gian tích hợp Interceptor tự động đính kèm Bearer JWT Token vào header.
*   Xây dựng hoàn chỉnh giao diện màn hình Đăng nhập và Đăng ký bằng React Hook Form + Yup Validation.

### 📅 20/05/2026 - Giai đoạn 6: Bảo mật Route phía Client (Protected Routes)
*   Xây dựng thành công Component `ProtectedRoute` đóng vai trò rào chắn phân quyền dựa trên dữ liệu giải mã từ JWT.
*   Thiết lập phân luồng kiểm soát truy cập chặt chẽ cho 3 vai trò: Admin (1), Seeker (2), Employer (3).
*   Tích hợp tính năng chuyển hướng thông minh (Smart Redirect) đưa người dùng quay lại đúng tuyến đường mong muốn sau khi thực hiện đăng nhập.

### 📅 20/05/2026 - Giai đoạn 7: Xây dựng API Đăng tin Tuyển dụng (Employer)
*   Thiết kế DTO xử lý nhận dữ liệu đầu vào bao gồm cả mảng đa trị (Array Ids) cho Kỹ năng và Địa điểm.
*   Ứng dụng cơ chế Navigation Properties của EF Core để tự động mapping và thêm dữ liệu vào các bảng trung gian Nhiều-Nhiều (`JobSkills`, `JobLocations`).
*   Xây dựng `JobController` kết hợp bảo mật `[Authorize(Roles = "3")]` và tự động trích xuất định danh `UserId` từ JWT Token.


### 📅 20/05/2026 - Giai đoạn 8: Hoàn thiện Master Data và Seed Dữ liệu danh mục
*   Xây dựng `MasterDataController` cung cấp các API lấy danh sách Ngành nghề, Kỹ năng, Tỉnh thành công khai.
*   Ứng dụng Fluent API `.HasData()` để thực hiện tự động nạp (Seed) dữ liệu danh mục chuẩn hóa vào database SQL Server.

### 📅 20/05/2026 - Giai đoạn 9: Hoàn thiện API Tìm kiếm & Phân trang nâng cao
*   Xây dựng hệ thống cấu trúc lọc động đa tiêu chí (`JobSearchFilter`) hỗ trợ tìm kiếm toàn diện cho Ứng viên.
*   Ứng dụng `IQueryable` và kĩ thuật `AsNoTracking()` trong EF Core tối ưu hiệu năng truy vấn Linq.
*   Xây dựng cơ chế Phân trang phía Server (Server-side Pagination) trả về metadata đầy đủ phục vụ render UI.

### 📅 20/05/2026 - Giai đoạn 10: Xây dựng API Kiểm duyệt bài đăng dành cho Admin
*   Xây dựng `AdminJobController` tích hợp bộ lọc quyền hạn nghiêm ngặt `[Authorize(Roles = "1")]`.
*   Phát triển API lấy danh sách tin tuyển dụng đang chờ xử lý (`/pending`) sắp xếp theo thời gian nộp cũ nhất.
*   Triển khai API xử lý đổi trạng thái phê duyệt linh hoạt, ràng buộc bắt buộc nhập lý do khi từ chối hồ sơ doanh nghiệp.

### 📅 20/05/2026 - Giai đoạn 11: Hoàn thiện cụm API Ứng tuyển & Lưu trữ CV (Candidate)
*   Xây dựng hệ thống quản lý siêu dữ liệu CV (`Resumes`), hỗ trợ cơ chế thiết lập file đính kèm mặc định cho Ứng viên.
*   Phát triển logic kiểm tra ràng buộc nghiêm ngặt cho hành vi ứng tuyển: Chặn spam nộp trùng lặp, check hạn nộp và kiểm tra trạng thái kiểm duyệt bài đăng.
*   Xây dựng API `Application Tracker` hỗ trợ theo dõi tiến trình xử lý hồ sơ trực quan của Ứng viên theo thời gian thực.

### 📅 20/05/2026 - Giai đoạn 12: Tích hợp Swagger Security và Hoàn tất Kiểm thử Tầng API
*   Cấu hình thành công giải pháp `OpenApiSecurityScheme` mở khóa giao diện ghim Token trực quan trên Swagger UI.
*   Kiểm thử thông suốt toàn bộ luồng dữ liệu liên tầng (End-to-End API Testing) từ Auth, Cấp quyền Role, Đăng tin trung gian đến Nộp đơn ứng tuyển vật lý.

### 📅 20/05/2026 - Giai đoạn 14: Tổng duyệt Tầng API và Đồng bộ Hệ thống dữ liệu
*   Đồng bộ thành công cấu trúc thực thể `SeekerProfile` (Title, Experience, Education, SkillsSummary) thông qua EF Migration.
*   Rà soát toàn diện danh mục các API Endpoint, chuẩn hóa thiết kế theo kiến trúc RESTful sẵn sàng cung cấp tài nguyên cho Frontend.

### 📅 20/05/2026 - Giai đoạn 15: Hoàn tất 100% Tầng API Nghiệp vụ Hệ thống
*   Bổ sung API lấy chi tiết bài viết công khai (`GET /api/job/{id}`) tích hợp cơ chế nạp eager-loading đa tầng tối ưu.
*   Xây dựng `EmployerController` cùng giải pháp bảo mật chéo (Cross-tenant Validation) ngăn chặn rò rỉ dữ liệu khi cập nhật trạng thái đơn ứng tuyển.
*   Chính thức nghiệm thu tầng Backend Clean Architecture, sẵn sàng cung cấp tài nguyên cho Frontend kết nối.


### 📅 21/05/2026 - Giai đoạn 16: Phát triển Trang Chi tiết Việc làm và Cửa sổ Ứng tuyển (Quick Apply)
*   Xây dựng màn hình `JobDetailPage.jsx` hiển thị trọn vẹn mô tả dữ liệu dạng HTML thông qua cơ chế `dangerouslySetInnerHTML`.
*   Tích hợp Modal tương tác nạp động danh sách CV cá nhân (`/candidate/resume`) giúp ứng viên lựa chọn hồ sơ linh hoạt.
*   Kết nối đồng bộ API Endpoint ứng tuyển (`/candidate/apply`), thiết lập trạng thái gửi đơn bảo mật cao dựa trên JWT.


### 📅 21/05/2026 - Giai đoạn 17: Triển khai Giao diện Xác thực 2-trong-1 và Quản lý Trạng thái Token
*   Xây dựng màn hình `AuthPage.jsx` xử lý động hai trạng thái Đăng ký/Đăng nhập tích hợp hiệu ứng UI linh hoạt.
*   Thiết lập cơ chế phân phối quyền, tự động lưu trữ JWT Token và User Role an toàn vào `LocalStorage` ngay sau khi đăng nhập thành công.
*   Cấu hình cơ chế điều phối định tuyến thông minh (Smart-routing) đưa người dùng về đúng trang Dashboard quản trị riêng biệt dựa trên thẻ Claims nhận về.

### 📅 21/05/2026 - Giai đoạn 18: Phát triển Trình Theo dõi Trạng thái Đơn ứng tuyển (Applications Tracker)
*   Xây dựng cấu trúc màn hình `ApplicationsTracker.jsx` hiển thị lịch sử nộp CV dưới cấu trúc bảng lưới tinh tế, tối ưu trải nghiệm.
*   Thiết lập Component phân tách màu sắc trạng thái (State-driven Badges) tương ứng với 5 cột mốc xử lý hồ sơ thực tế của doanh nghiệp.
*   Đồng bộ kết nối API `/candidate/applications`, hỗ trợ tự động cập nhật tiến độ duyệt của nhà tuyển dụng theo thời gian thực.

### 📅 21/05/2026 - Giai đoạn 19: Triển khai Giao diện Đăng tin tuyển dụng Đa tương tác (Post Job)
*   Phát triển thành công màn hình `PostJob.jsx` hỗ trợ Doanh nghiệp thiết lập chiến dịch tuyển dụng toàn diện.
*   Xây dựng giải pháp quản lý State động cho phép nhấp chọn/bỏ chọn Nhiều Địa Điểm và Nhiều Kỹ Năng dạng thẻ Badge (Multiple Tags System) trực quan.
*   Kết nối đồng bộ API `POST /job`, tự động chuẩn hóa kiểu dữ liệu mảng nguyên thủy (`locationIds`, `skillIds`) trước khi đẩy xuống Entity Framework Core xử lý.