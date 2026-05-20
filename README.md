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