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


### 📅 21/05/2026 - Giai đoạn 20: Phát triển Dashboard Hàng đợi kiểm duyệt cho Quản trị viên (Admin Portal)
*   Xây dựng màn hình back-office `AdminDashboard.jsx` phục vụ công tác thanh tra chất lượng dữ liệu bài đăng tuyển dụng trực quan.
*   Tích hợp giải pháp Prompt Modal thu thập lý do từ chối tương tác chéo, thực thi logic bắt buộc chuỗi văn bản phản hồi lý do thực tế.
*   Liên kết đồng bộ API `/admin/jobs/pending` và cấu hình hệ thống Router bảo mật, khép kín 100% vòng đời của một bài đăng tuyển dụng trên hệ thống.

### 📅 21/05/2026 - Giai đoạn 22: Đồng bộ Trạng thái Navbar và Khởi tạo Cơ chế Phân rã Giao diện Động
* Tái cấu trúc thành công màn hình `MainLayout.jsx`, loại bỏ hoàn toàn các điểm hard-code nút bấm tĩnh lỗi thời.
* Thiết lập cơ chế kiểm tra Token lồng ghép (Token-state Hydration) từ `LocalStorage` phục vụ quá trình kết xuất giao diện tức thời.
* Bổ sung cụm tính năng đăng xuất (Clearance Logout Action) kết hợp bộ lọc phân quyền hiển thị thanh Menu thông minh riêng biệt theo đúng 3 vai trò (`Admin`/`Employer`/`Candidate`).

### 📅 21/05/2026 - Giai đoạn 23: Tái cấu trúc Hệ thống Phân quyền Seeker và Phát triển Module Quản lý CV
* Khớp nối và đồng bộ 100% cấu trúc Danh mục vai trò mới từ Backend tuần tự theo Schema: `Admin = 1`, `Seeker = 2`, `Employer = 3`.
* Xây dựng màn hình quản lý tài nguyên cá nhân `ProfilePage.jsx` dành riêng cho vai trò `Seeker`.
* Tích hợp thành công giải pháp đóng gói File nhị phân `Multipart FormData` kết nối thông suốt với bộ Endpoint của Backend (`/seeker/resumes/upload`), hỗ trợ các thao tác Thiết lập hồ sơ mặc định và thanh trừng CV an toàn.

### 📅 21/05/2026 - Giai đoạn 24: Chuẩn hóa Hệ thống Đa ngành, Giao diện Light Mode, Bộ lọc Tìm kiếm Nâng cao & Trang Giới thiệu Doanh nghiệp
*   **API Chi tiết Doanh nghiệp (Company details API):** Xây dựng `CompanyController.cs` và service frontend `companyApi.js` cung cấp dữ liệu về công ty và danh sách các công việc đang tuyển dụng ở trạng thái `Published`.
*   **Nâng cấp Seed dữ liệu đa ngành:** Thêm dữ liệu seed thực tế cho các doanh nghiệp lớn (Vingroup, Shopee, EY Vietnam) thuộc các lĩnh vực (Sales, Marketing, Kiểm toán, HR) trong `JobPortalDbContext.cs` cùng liên kết đầy đủ các bảng trung gian (`JobSkills`, `JobLocations`).
*   **Tìm kiếm đa dạng & Mở rộng từ khóa:** Tối ưu hóa `JobService.cs` tìm kiếm keyword theo tên doanh nghiệp, kỹ năng, địa điểm, ngành nghề.
*   **Tái thiết kế Giao diện Light Mode:** Chuyển đổi toàn bộ giao diện từ màu tối sang Light Mode tươi sáng với dải màu chuyển sắc (mesh gradients) tinh tế, hiện đại, thân thiện người dùng trên trang chủ (`HomePage.jsx`), trang danh sách việc làm (`JobsPage.jsx`), và trang chi tiết việc làm (`JobDetailPage.jsx`).
*   **Trình bộ lọc tìm kiếm nâng cao (Sidebar Filter):** Nâng cấp `JobsPage.jsx` với sidebar lọc đa chiều (ngành nghề, địa điểm, cấp bậc, hình thức) đồng bộ trực tiếp lên URL qua `useSearchParams`.
*   **Nâng cấp thẻ JobCard & Chi tiết:** Bổ sung hiển thị cấp bậc/hình thức tiếng Việt, hạn nộp hồ sơ, thời gian đăng tuyển và tích hợp liên kết đến trang giới thiệu công ty (`/companies/:id`).
*   **Trang chi tiết Doanh nghiệp (Company Page):** Phát triển màn hình `CompanyPage.jsx` hiển thị đầy đủ cover ảnh, logo, thông tin liên hệ, quy mô nhân sự, trạng thái xác thực và danh sách tin tuyển dụng của riêng doanh nghiệp đó.
*   **Kỹ năng dạng Tag Chips:** Cải tiến trường nhập kỹ năng trong `ProfilePage.jsx` thành giao diện nhập tag tương tác mượt mà (tag chips), tự động xử lý chuẩn hóa chuỗi comma-separated lưu trữ trong Database.

### 📅 21/05/2026 - Giai đoạn 25: Hoàn thiện Ảnh đại diện Tương tác, Khắc phục lỗi Tải tệp CV và Cấu hình Máy chủ lưu trữ tĩnh
*   **Bật static files ở Server:** Thêm `app.UseStaticFiles()` vào `Program.cs` của API backend để cho phép truy cập tệp tĩnh từ thư mục `wwwroot` (như file CV và ảnh đại diện).
*   **Khởi tạo thư mục tĩnh vật lý:** Tạo cấu trúc thư mục `wwwroot/avatars` và `wwwroot/resumes` trực tiếp trên Server để giải quyết triệt để cảnh báo `The WebRootPath was not found` của .NET Core Middleware khi khởi động ứng dụng.
*   **Khắc phục lỗi Tải CV và Xung đột Khóa ngoại CSDL:**
    *   Cấu hình rõ ràng header `"Content-Type": "multipart/form-data"` cho API `uploadResume` trong `profileApi.js`, khắc phục lỗi model validation `The File field is required` ở backend do mặc định truyền kiểu JSON.
    *   Sửa lỗi 500 khi lưu CV vào CSDL do xung đột khóa ngoại (`FK_Resumes_SeekerProfiles_SeekerProfileId`) bằng cách gán liên kết điều hướng thực thể `SeekerProfile = profile` khi tạo mới `Resume` trong `ApplicationService.cs`.
*   **Xây dựng tính năng Tải ảnh đại diện (Avatar Upload):**
    *   Tạo mới `UploadAvatarDto` và triển khai phương thức `UploadAvatarAsync` trong `ProfileService.cs` để xác thực định dạng ảnh (`.jpg`, `.jpeg`, `.png`), giới hạn dung lượng < 2MB và lưu vật lý vào thư mục `wwwroot/avatars`.
    *   Bổ sung endpoint `POST /api/candidate/avatar` trong `CandidateController.cs`.
*   **Nâng cấp Giao diện Profile cá nhân (`ProfilePage.jsx`):**
    *   Thiết kế lại khối Avatar: Di chuột vào hiển thị lớp phủ mờ với biểu tượng Camera và chữ "Thay đổi ảnh".
    *   Tích hợp chọn file ảnh ẩn, tự động gửi ảnh lên API backend khi được chọn kèm hiệu ứng xoay tròn (loading spinner) đè lên ảnh khi đang tải lên.
    *   Sắp xếp lại huy hiệu "Ứng viên" (Role badge) nằm nhỏ gọn ở góc phải bên dưới của vòng tròn ảnh đại diện.
    *   Xây dựng hàm helper `getFullUrl` ở client để tự động chuyển các đường dẫn file tương đối nhận từ server (`/resumes/...`, `/avatars/...`) thành đường dẫn URL tuyệt đối trỏ tới Host backend, sửa triệt để lỗi 404 khi tải/xem CV.

### 📅 22/05/2026 - Giai đoạn 26: Hoàn thiện Bảng điều khiển tuyển dụng (Employer Dashboard) & Cấu hình Hồ sơ Công ty
*   **Tạo API Bảng điều khiển Nhà tuyển dụng (Employer Dashboard API):**
    *   Đăng ký thêm DTO `UploadCompanyFileDto` phục vụ việc nhận file logo/cover gửi từ client.
    *   Mở rộng `UpdateEmployerProfileDto` bổ sung `CoverUrl`, `ShortDescription`, và `CompanySize`.
    *   Cập nhật `IProfileService.cs` và `ProfileService.cs` triển khai `UploadCompanyLogoAsync` và `UploadCompanyCoverAsync` để lưu trữ ảnh bìa và logo của doanh nghiệp trực tiếp vào thư mục vật lý `wwwroot/logos` và `wwwroot/covers`.
    *   Hỗ trợ tự động khởi tạo (auto-initialize) bản ghi hồ sơ `Company` mặc định nếu nhà tuyển dụng chưa có thông tin công ty để tránh lỗi tham chiếu null khi truy cập.
    *   Bổ sung phương thức `GetEmployerJobsAsync` trong `JobService.cs` và `GetApplicationsForEmployerAsync` trong `ApplicationService.cs` phục vụ thống kê tin đăng tuyển kèm số lượng hồ sơ nộp, danh sách thông tin ứng viên chi tiết cùng đường dẫn tải CV.
    *   Bổ sung đầy đủ các endpoint phục vụ nhà tuyển dụng (`/profile`, `/logo`, `/cover`, `/jobs`, `/applications`) trong `EmployerController.cs`.
*   **Sửa lỗi lệch API kiểm duyệt kiểm duyệt bài đăng (Admin Job Approval Mismatch):**
    *   Cấu hình đồng bộ `adminApi.js` thay thế đường dẫn `/admin/jobs/${id}/review` cũ bằng `/admin/jobs/${id}/approve` chính xác của backend.
    *   Map dữ liệu duyệt tin (`"Approved"` -> `1`, `"Rejected"` -> `3`) khớp hoàn toàn với cấu trúc enum `JobStatus` của backend.
*   **Xây dựng Bảng điều khiển tuyển dụng cao cấp (`EmployerDashboard.jsx`):**
    *   Thiết kế màn hình Dashboard hiện đại với dải màu gradient sống động, bo góc tinh tế, hiển thị thống kê nhanh (Tin tuyển dụng đang mở, Đơn tuyển chờ duyệt, Hồ sơ mới...).
    *   **Tab 1 - Tin tuyển dụng đã đăng (Posted Jobs):** Danh sách các tin tuyển dụng, hiển thị trực quan trạng thái kiểm duyệt (Hoạt động, Chờ duyệt, Bị từ chối, Hết hạn). Nếu tin tuyển dụng bị Admin từ chối, hệ thống tự động tách xuất và hiển thị banner đỏ nêu rõ lý do từ chối phản hồi từ quản trị viên.
    *   **Tab 2 - Quản lý đơn ứng tuyển (Applications Tracker):** Liệt kê chi tiết danh sách ứng viên nộp hồ sơ, thời gian nộp, hỗ trợ xem/tải CV trực tiếp, và dropdown cập nhật trạng thái hồ sơ (Mới nộp, Đã xem, Đã liên hệ, Phỏng vấn, Đề nghị nhận việc, Từ chối).
    *   **Tab 3 - Hồ sơ doanh nghiệp (Company Settings):** Form tùy chỉnh thông tin công ty (Tên, quy mô, website, trụ sở chính, mô tả chi tiết), kết hợp khu vực thay đổi Logo & Ảnh bìa (Cover) tương tác click-to-upload trực quan kèm hiệu ứng chờ xoay tròn (loading spinner) khi đang tải file lên server.
*   **Tích hợp đồng bộ địa chỉ tệp tĩnh (Asset URL Resolution):**
    *   Đăng ký tuyến đường `/employer/dashboard` trỏ về component `EmployerDashboard` trong `App.jsx`.
    *   Sử dụng helper `getFullUrl` tại các component `JobCard.jsx`, `JobDetailPage.jsx`, `CompanyPage.jsx` và `EmployerDashboard.jsx` để tự động bổ sung tiền tố host backend cho `logoUrl` và `coverUrl` tĩnh lưu trữ trên server, loại bỏ triệt để lỗi ảnh logo hay ảnh bìa bị lỗi hiển thị (404).

### 📅 22/05/2026 - Giai đoạn 27: Sửa lỗi Đăng tin Tuyển dụng, Tối ưu chuyển hướng Đăng nhập & Chuẩn hóa Hệ thống Toast
*   **Sửa lỗi Đăng tin (Model Binding Enum):** Sửa đổi Frontend trong `PostJob.jsx` truyền giá trị Enum dưới dạng chuỗi (String, e.g. `"Fresher"`, `"FullTime"`) thay vì số nguyên (Integer). Việc này giúp khớp hoàn toàn với `JsonStringEnumConverter` đã đăng ký ở backend `Program.cs`, loại bỏ triệt để lỗi `400 Bad Request` và lỗi `"The request field is required."`.
*   **Tối ưu hóa chuyển hướng Đăng nhập:** Loại bỏ block `setTimeout` trì hoãn 1 giây khi đăng nhập thành công trong `AuthPage.jsx`. Trạng thái đăng nhập được cập nhật đồng bộ ngay lập tức và tự động chuyển hướng tức thì sang dashboard phù hợp mà không gây cảm giác gián đoạn hay lag.
*   **Chuẩn hóa thông báo lỗi qua Toast (Tránh trùng lặp):** Di chuyển và chuẩn hóa toàn bộ các thông báo trong `EmployerDashboard.jsx` sang hook `useToast` toàn cục. Loại bỏ các dòng `showToast` báo lỗi thủ công tại block `catch` của `EmployerDashboard.jsx`, `ProfilePage.jsx`, và `AuthPage.jsx`, giúp hiển thị chính xác duy nhất một thông báo lỗi duyên dáng được xử lý tập trung bởi interceptor của `axiosClient.js`.

### 📅 23/05/2026 - Giai đoạn 28: Việc làm Nổi bật, Thống kê Thực tế, Quản lý Ngành nghề cho Admin & Tạo Kỹ năng cho Doanh nghiệp
*   **Thêm trường IsHot & Seed dữ liệu:** Bổ sung cột `IsHot` (boolean) vào thực thể `JobPost` và cập nhật seed data đánh dấu các vị trí chất lượng làm tin hot hiển thị trên trang chủ.
*   **Chạy Migration dữ liệu:** Tạo và chạy thành công migration `AddIsHotToJobPost` để cập nhật cấu trúc bảng trong SQL Server database.
*   **Hệ thống Thống kê Thực tế:** Xây dựng endpoint thống kê thực tế `/masterdata/stats` nạp dữ liệu đếm số lượng tin tuyển dụng hoạt động, số lượng doanh nghiệp và số lượt ứng tuyển thực tế từ database hiển thị trực tiếp lên trang chủ.
*   **Trang chủ Premium với Tin tuyển dụng Nổi bật (HOT):** Nâng cấp giao diện trang chủ `HomePage.jsx` với khu vực **"Việc Làm Nổi Bật (HOT)"** dạng lưới 3 cột tinh tế kèm huy hiệu `HOT` nổi bật bên cạnh danh sách "Việc làm mới nhất" truyền thống.
*   **Định dạng văn bản thông minh (Multi-line & List formatting):** Xây dựng helper `formatTextToHtml` tự động chuyển đổi văn bản xuống dòng từ textarea thành các đoạn văn `<p>`, thẻ xuống dòng `<br/>` và tự động nhóm các dòng có dấu gạch đầu dòng `-` hoặc số `1.` thành các thẻ danh sách `<ul>`, `<ol>` tương ứng trên giao diện chi tiết công việc `JobDetailPage.jsx`.
*   **Tạo Kỹ năng mới từ Nhà tuyển dụng:** Thiết lập API `/employer/skills` và tích hợp ô nhập kèm nút tạo nhanh kỹ năng trực tiếp tại trang đăng tuyển `PostJob.jsx`, tự động cập nhật danh sách kỹ năng trên UI và gán chọn nhanh cho tin đăng hiện tại.
*   **Quản lý Ngành nghề cho Admin (Category CRUD):** Xây dựng `AdminCategoryController.cs` và mở rộng `AdminDashboard.jsx` theo cấu trúc Tab hiện đại: Tab 1 quản lý phê duyệt tin tuyển dụng, Tab 2 cho phép Admin thực hiện CRUD ngành nghề (Thêm, Sửa tên, Xóa) có ràng buộc an toàn (chặn xóa nếu ngành nghề đó đang có tin tuyển dụng liên kết).

### 📅 23/05/2026 - Giai đoạn 29: Giao diện Tím Violet, Trang chủ phong phú (Employers, Why Choose Us, Newsletter), Việc làm 2 cột & Cấu hình Tin nổi bật Admin
*   **Tone màu Violet Premium:** Đổi màu chủ đạo hệ thống sang màu Tím Violet (`#7c3aed`) cao cấp thông qua cấu hình `@theme` trong `index.css`.
*   **Nâng cấp trang chủ đa thành phần giống cổng việc làm thật:**
    *   Chia danh sách việc làm mới nhất thành bố cục 2 cột song song (`grid-cols-1 md:grid-cols-2 gap-6`).
    *   Bổ sung phần **Top Employers** dạng lưới logo các doanh nghiệp lớn (FPT Software, Vingroup, Shopee, EY Vietnam) kèm liên kết nhanh và đếm việc làm thực tế.
    *   Thêm phần **Why Choose Us** làm nổi bật ưu thế nền tảng và **Bản tin việc làm (Newsletter)** đăng ký nhận tin tiện lợi.
    *   Nâng cấp thiết kế **Thanh tìm kiếm** với icon đẹp mắt, đổ bóng sâu và gradient.
*   **Admin Cấu hình tin nổi bật thủ công:**
    *   Xây dựng API `GET /api/admin/jobs` lấy tất cả tin tuyển dụng và `PUT /api/admin/jobs/{id}/toggle-hot` để đổi trạng thái nổi bật.
    *   Bổ sung Tab **"Cấu hình Tin nổi bật"** trong `AdminDashboard.jsx` với giao diện toggle bật/tắt cờ `IsHot` mượt mà cho mọi bài viết.

### 📅 23/05/2026 - Giai đoạn 30: Màu đơn sắc (Solid Color), Icons hiện đại (Lucide), Sửa lỗi Lệch lưới Trang chủ & Hiển thị Vai trò (Role)
*   **Sửa lỗi Lệch lưới việc làm Trang chủ (JobCard Grid Layout):**
    *   Tái cấu trúc `JobCard.jsx` hỗ trợ prop `variant` với hai chế độ hiển thị: `"list"` (dạng hàng ngang cho danh sách lớn) và `"grid"` (dạng khối đứng cho lưới nhiều cột).
    *   Giúp thẻ công việc hiển thị cân đối và không bị lệch chữ hay chèn ép chiều rộng khi thu nhỏ trên các màn hình trung bình hoặc trong bố cục 2 cột ở Trang chủ.
*   **Loại bỏ màu Gradient sang Màu đơn sắc (Solid Brand Colors):**
    *   Chuyển đổi toàn bộ các dải màu gradient lòe loẹt sang các tông màu đơn sắc (solid) cao cấp và chuyên nghiệp hơn.
    *   Sử dụng màu Tím Violet (`#7c3aed`) và màu Xám tối (`#0f172a` hoặc `#1e293b`) có độ tương phản cao cho nút bấm, nền Hero, statistics card, v.v.
*   **Tích hợp Thư viện Icons Lucide (Lucide React):**
    *   Cài đặt và cấu hình thư viện `lucide-react` để thay thế toàn bộ emoji và các biểu tượng SVG tự tạo rải rác trên hệ thống.
    *   Đồng bộ giao diện các icon tìm kiếm, danh mục ngành nghề, thống kê số liệu, các bộ lọc, các nút điều hướng và menu dropdown tài khoản.
*   **Đánh dấu và làm nổi bật trang đang truy cập trên Navbar:**
    *   Sử dụng `useLocation()` từ `react-router-dom` để theo dõi URL thực tế của ứng dụng.
    *   Tự động tô màu tím và hiển thị thanh gạch chân động dưới liên kết trang tương ứng (Trang chủ, Việc làm, Quản lý tuyển dụng, Hàng đợi duyệt bài) để nâng cao trải nghiệm điều hướng.
*   **Thiết kế lại huy hiệu và thông tin Vai trò (Role Display Redesign):**
    *   Redesign badge vai trò đè góc phải của Avatar thành vòng tròn nhỏ với icon Lucide (`Shield` cho Admin, `Briefcase` cho Employer, `User` cho Seeker) cùng các nền màu đơn sắc riêng biệt (vàng, tím, xanh lá).
    *   Bên trong Dropdown Menu tài khoản, hiển thị vai trò dưới dạng một Pill Badge đơn sắc có kèm icon đi kèm, làm nổi bật thông tin đăng nhập của người dùng.

### 📅 23/05/2026 - Giai đoạn 31: Xanh Lục Bảo (Forest Green Theme), Redesign Dropdown Lề & Dashboard Tuyển dụng Premium
*   **Chuyển đổi sang Tone Màu Xanh Lục Bảo (Forest Green Theme):**
    *   Thay thế toàn bộ hệ màu chính (`primary`) từ tím Violet sang màu **Xanh Lục Bảo `#15803d`** và dải xám dịu mắt trong `index.css`.
    *   Đồng bộ toàn bộ dải màu trên tất cả các trang, nút bấm và chi tiết việc làm sang tone xanh lục bảo hiện đại và sang trọng.
*   **Redesign Dropdown Menu Tài khoản:**
    *   Di chuyển vị trí khối Dropdown vào bên trong relative parent của Avatar tại `MainLayout.jsx`, loại bỏ triệt để hiện tượng dropdown bị lệch lề phải so với Avatar.
    *   Thêm cấu hình `@keyframes scaleUp` và class tiện ích `animate-scale-up` để dropdown mở với hiệu ứng phóng to mượt mà.
    *   Tối ưu hóa màu nền hover của các lựa chọn menu sang tone xanh lá dịu nhẹ (`bg-primary-50/50`).
*   **Nâng cấp Bảng điều khiển Tuyển dụng (Employer Dashboard):**
    *   Thiết kế lại phần Thống kê nhanh (Quick Stats Panel) sang phong cách Bento Grid cao cấp với icon Lucide chỉ thị riêng cho từng trường.
    *   Bổ sung dải chỉ thị màu ở cạnh trái của các thẻ tin đăng tuyển dụng (Posted Jobs Card) tương ứng với các trạng thái duyệt ( Published - Lục, Pending - Vàng, Rejected - Đỏ).
    *   Làm đẹp dropdown lựa chọn trạng thái ứng viên (Applications Tracker) dạng badge màu nhẹ tương phản dễ nhìn.
*   **Đồng bộ hóa 100% Icons Lucide trên Toàn hệ thống:**
    *   Quét sạch và loại bỏ hoàn toàn các emoji và các biểu tượng SVG tự vẽ còn sót lại tại các trang Admin, Profile, Job Detail, Post Job.
    *   Thay thế bằng các biểu tượng Lucide đồng nhất.
*   **Kiểm thử Biên dịch:**
    *   Chạy biên dịch thành công `npm run build` không phát sinh bất kỳ lỗi cú pháp hay thiếu import nào.

### 📅 23/05/2026 - Giai đoạn 32: Bộ Lọc Lọc Lương Tối Thiểu, Logo Fallback, Đồng bộ Bookmark & Đo Độ Tương Thích Kỹ Năng (Matching Score)
*   **Logo Fallback:** Khắc phục lỗi logo doanh nghiệp bằng SVG Wikipedia sạch và thiết lập state `logoError` tự động hiển thị chữ cái đầu của doanh nghiệp trên nền màu Forest Green khi ảnh bị lỗi.
*   **Sao Bookmark & Lọc Lương:** Tích hợp nút Bookmark ngôi sao đồng bộ với `localStorage` qua custom events. Thêm bộ lọc mức lương tối thiểu (Minimum Salary) kết nối API Backend.
*   **Đo Độ Tương Thích Kỹ Năng:** Triển khai thanh đo và tỷ lệ tương thích kỹ năng (%) so khớp giữa hồ sơ ứng viên và tin đăng tuyển dụng.

### 📅 23/05/2026 - Giai đoạn 33: Thay Đổi Icon Trái Tim, Trường Avatar Ứng Viên & Tự Khởi Tạo Hồ Sơ Seeker
*   **Tự động tạo Seeker Profile:** Tránh lỗi upload CV/Avatar khi chưa có profile bằng cách tự động tạo hồ sơ mặc định trống nếu phát hiện ứng viên chưa có bản ghi profile trong DB.
*   **Avatar Ứng Viên:** Thêm trường `AvatarUrl` ứng viên trong danh sách ứng tuyển dành cho Employer.
*   **Icon Trái Tim (Heart Icon):** Chuyển đổi toàn bộ biểu tượng lưu từ hình ngôi sao/bookmark sang hình Trái Tim (`Heart` của Lucide-react) với viền hồng đỏ nổi bật.
*   **Chi tiết Doanh nghiệp:** Cung cấp đầy đủ thuộc tính mô tả ngắn, quy mô nhân sự, trạng thái xác thực và ảnh cover ở phần Sidebar trang chi tiết công việc.

### 📅 23/05/2026 - Giai đoạn 34: Sửa Lỗi Link 'undefined' & Thêm Trạng Thế Việc Làm Quá Hạn
*   **Sửa lỗi ID bị undefined:** Đưa thêm `JobId = a.JobId` vào đối tượng API `GetApplicationTrackerAsync` và thêm fallback casing `app.jobId || app.JobId` ở frontend để sửa lỗi link dẫn sang `/jobs/undefined` gây crash.
*   **Trạng thái Quá hạn:** Tự động tính toán ngày hết hạn để hiển thị badge cảnh báo màu hồng đỏ **"Tin tuyển dụng hết hạn"** kèm ghi nhận trạng thái lúc đóng của đơn ứng tuyển.

### 📅 23/05/2026 - Giai đoạn 35: Hiển Thị Định Dạng Mô Tả Chi Tiết Doanh Nghiệp Trên Trang Công Ty
*   **Định dạng HTML chi tiết:** Tích hợp helper `formatTextToHtml` trên [CompanyPage.jsx](file:///d:/dotnet/jobportal/src/frontend/job-portal-web/src/pages/CompanyPage.jsx) để hiển thị chi tiết giới thiệu doanh nghiệp phân theo nhiều đoạn `<p>` và danh sách `<ul>`/`<li>` thay vì hiển thị thô dạng một dòng chữ dính liền.

### 📅 23/05/2026 - Giai đoạn 36: Thay Đổi Thương Hiệu Thành "ViệcLàmViệt" & Thiết Kế Logo & Tab Icon Mới
*   **Thay đổi thương hiệu:** Chuyển đổi tên thương hiệu toàn hệ thống từ tiếng Anh `JobPortal` sang tên thuần Việt **ViệcLàmViệt** (ViệcLàm.Việt) đồng bộ từ tiêu đề trang `index.html`, header, footer đến các nhãn trang chủ.
*   **Thiết kế Logo mới:** Overwrite logo [favicon.svg](file:///d:/dotnet/jobportal/src/frontend/job-portal-web/public/favicon.svg) với thiết kế vòng bo tròn gradient xanh lục cao cấp, chứa biểu tượng cách điệu chữ **V** (ViệcLàmViệt) kết hợp quai xách Vali (Briefcase) tượng trưng cho việc làm.
*   **Đồng bộ Tab & Navbar:** Cập nhật file `index.html` để nạp logo favicon mới lên trình duyệt tab. Thêm thẻ ảnh logo favicon đính kèm chữ ViệcLàmViệt trên thanh điều hướng Navbar và Footer.

### 📅 23/05/2026 - Giai đoạn 37: Chức năng Chỉnh sửa và Xóa tin tuyển dụng dành cho Nhà tuyển dụng
*   **Backend:**
    *   Bổ sung phương thức `UpdateJobPostAsync` và `DeleteJobPostAsync` trong `JobService.cs` và `IJobService.cs`.
    *   Xây dựng các endpoint `PUT /api/job/{id}` và `DELETE /api/job/{id}` trong `JobController.cs` phân quyền role `Employer`, thực hiện kiểm tra kiểm soát quyền sở hữu doanh nghiệp chéo (Cross-tenant security) trước khi cho phép cập nhật hoặc xóa tin.
    *   Tự động hoàn trả trạng thái tin tuyển dụng đã chỉnh sửa về `Pending` (Chờ duyệt) để quản trị viên (Admin) phê duyệt lại.
*   **Frontend:**
    *   Bổ sung `updateJobPost` và `deleteJobPost` trong `employerApi.js` kết nối trực tiếp với backend.
    *   Khai báo route `/employer/edit-job/:id` ánh xạ tới component `PostJob.jsx` trong `App.jsx`.
    *   Cải tiến `PostJob.jsx` hỗ trợ Edit Mode: Tự động tải thông tin cũ của bài viết theo `id` từ url, chuẩn hóa định dạng thời gian input date, đổi tiêu đề thành "Chỉnh sửa tin tuyển dụng" và đổi nút submit để gọi `updateJobPost`.
    *   Cải tiến `EmployerDashboard.jsx`: Thêm cụm nút hành động gồm **Chi tiết**, **Sửa** (icon `Edit` màu xanh lá), và **Xóa** (icon `Trash2` màu đỏ hồng). Khi click xóa, hiển thị prompt xác nhận trước khi thực hiện gọi API và cập nhật state danh sách cục bộ lập tức.

