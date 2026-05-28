# 📘 KHẢO SÁT NGHIỆP VỤ, THIẾT KẾ CƠ SỞ DỮ LIỆU VÀ HỆ THỐNG API CHO NỀN TẢNG VIỆCLÀMVIỆT

Tài liệu này thuyết minh chi tiết quy trình chuyển đổi từ các khảo sát nghiệp vụ thực tế của thị trường tuyển dụng lao động thành mô hình cơ sở dữ liệu quan hệ (Database Schema) và hệ thống API (RESTful API Design) cho nền tảng tuyển dụng **ViệcLàmViệt**.

---

## 1. KHẢO SÁT NGHIỆP VỤ CHI TIẾT (BUSINESS REQUIREMENTS SURVEY)

Nền tảng tuyển dụng **ViệcLàmViệt** hoạt động dựa trên các mối quan hệ tương tác hữu cơ giữa ba tác nhân chính: **Ứng viên (Seeker)**, **Nhà tuyển dụng (Employer)**, và **Quản trị viên (Admin)**. Quy trình khảo sát nghiệp vụ thực tế của từng đối tượng được tóm tắt như sau:

```mermaid
flowchart TD
    Candidate([Ứng viên]) <--> |1. Ứng tuyển & Gửi CV / 2. Xem Tin tuyển dụng| Platform{Nền tảng ViệcLàmViệt}
    Employer([Nhà tuyển dụng]) <--> |3. Đăng tuyển & Quản lý ứng viên / 4. Cập nhật Công ty| Platform
    Admin([Quản trị viên]) <--> |5. Kiểm duyệt Tin tuyển dụng / 6. Quản trị Danh mục| Platform
```

### 1.1. Nghiệp vụ Xác thực & Quản lý Tài khoản (Authentication & Authorization)
- **Nghiệp vụ:** Bất kỳ ai tương tác với hệ thống đều cần một tài khoản định danh duy nhất thông qua địa chỉ Email.
- **Quy trình:**
  - Người dùng đăng ký tài khoản bằng Email và mật khẩu, tự xác định vai trò ban đầu: **Ứng viên** (Seeker/Candidate) hoặc **Nhà tuyển dụng** (Employer). Tài khoản Admin được khởi tạo tĩnh trong hệ thống.
  - Khi đăng nhập thành công, hệ thống cấp phát một chuỗi Token xác thực (JWT Token) chứa thông tin định danh (`UserId`) và vai trò (`Role`) để phân quyền cho các yêu cầu API tiếp theo.
  - Người dùng có thể bị Admin khóa tài khoản (`Locked`) hoặc tạm ngưng kích hoạt (`Inactive`) nếu vi phạm các điều khoản hoạt động của hệ thống.

### 1.2. Nghiệp vụ của Ứng viên (Candidate/Job Seeker)
Ứng viên cần tìm kiếm các cơ hội việc làm phù hợp và nộp hồ sơ trực tuyến. Quy trình nghiệp vụ bao gồm:
- **Hoàn thiện Hồ sơ cá nhân (Seeker Profile):** Khai báo thông tin cơ bản (Họ tên, ngày sinh, giới tính, số điện thoại, địa chỉ, ảnh đại diện) và thông tin năng lực chuyên môn (Vị trí mong muốn, học vấn, kinh nghiệm làm việc, tóm tắt kỹ năng chuyên môn).
- **Quản lý Kho CV cá nhân (Resumes):** Ứng viên được phép tải lên nhiều tệp tin CV định dạng `.PDF`. Để hỗ trợ quy trình ứng tuyển nhanh, ứng viên chỉ định một CV trong kho làm **CV mặc định** (`IsDefault`).
- **Tìm kiếm & Lọc tin tuyển dụng:** Ứng viên tìm kiếm công việc qua từ khóa và thực hiện lọc nâng cao theo: Danh mục ngành nghề (Category), Địa điểm làm việc (Location), Cấp bậc chuyên môn (Job Level), Hình thức làm việc (Work Type) và khoảng lương tối thiểu - tối đa mong muốn.
- **Lưu việc làm (Saved Jobs):** Ứng viên có thể lưu trữ các tin tuyển dụng quan tâm để phục vụ việc cân nhắc và nộp hồ sơ sau.
- **Ứng tuyển việc làm (Application):** Ứng viên thực hiện nộp hồ sơ vào một tin tuyển dụng công khai. Hệ thống cho phép chọn CV mặc định hoặc chọn một CV khác trong kho kèm theo thư xin việc ngắn. Trạng thái ban đầu của hồ sơ là "Mới nộp" (`New`).
- **Theo dõi trạng thái đơn nộp (Application Tracking):** Ứng viên theo dõi tiến trình xử lý hồ sơ ứng tuyển của mình qua các trạng thái (Đang phỏng vấn, Đã tuyển nhận, Bị từ chối...) do nhà tuyển dụng cập nhật theo thời gian thực.

### 1.3. Nghiệp vụ của Nhà tuyển dụng (Employer/Company)
Nhà tuyển dụng đại diện cho doanh nghiệp đăng tin tìm kiếm nhân tài và sàng lọc hồ sơ ứng tuyển. Quy trình nghiệp vụ bao gồm:
- **Thiết lập Hồ sơ doanh nghiệp (Company Profile):** Nhà tuyển dụng khởi tạo thông tin quảng bá doanh nghiệp bao gồm: Tên công ty, Logo vuông, ảnh bìa lớn, mô tả ngắn, quy mô nhân viên, địa chỉ trụ sở chính, website doanh nghiệp và giới thiệu chi tiết (hỗ trợ hiển thị văn bản HTML/Markdown). Hồ sơ công ty được gửi tới Admin để xác thực độ tin cậy (hiển thị tích xanh xác minh).
- **Quản lý & Đăng tuyển việc làm (Job Posting):** Nhà tuyển dụng đăng tin tuyển dụng chi tiết: Tiêu đề công việc, ngành nghề phân loại, số lượng cần tuyển, cấp bậc yêu cầu, hình thức làm việc, mức lương tối thiểu/tối đa (hoặc tích chọn Thỏa thuận), thời hạn nhận hồ sơ, mô tả công việc, yêu cầu ứng viên, quyền lợi được hưởng. Nhà tuyển dụng cũng chọn các thẻ tag Tỉnh thành (Locations) và thẻ tag Kỹ năng cần có (Skills) để hệ thống làm cơ sở so khớp.
- **Quy trình kiểm duyệt tin đăng:** Tin tuyển dụng mới tạo hoặc chỉnh sửa sẽ ở trạng thái chờ duyệt (`Pending`). Sau khi được Admin phê duyệt, tin tuyển dụng được xuất bản công khai (`Published`). Tin sẽ tự động chuyển sang trạng thái hết hạn (`Expired`) khi quá hạn thời gian nhận hồ sơ hoặc nhà tuyển dụng chủ động đóng tin sớm.
- **Xử lý Hồ sơ ứng tuyển (Applications Moderation):** Nhà tuyển dụng xem danh sách các ứng viên đã nộp đơn vào các vị trí tuyển dụng của công ty, xem lời nhắn ứng tuyển, tải trực tiếp file CV PDF để xem chi tiết. Nhà tuyển dụng cập nhật trạng thái đơn ứng tuyển (Đã xem, Phỏng vấn, Từ chối...) để phản hồi tự động về tài khoản ứng viên.

### 1.4. Nghiệp vụ của Quản trị viên (Admin)
Quản trị viên đại diện cho ban quản trị nền tảng nhằm vận hành và kiểm soát dữ liệu:
- **Kiểm duyệt Tin tuyển dụng:** Admin phê duyệt bài đăng chờ duyệt (`Pending`) của nhà tuyển dụng. Nếu tin đăng hợp lệ, Admin phê duyệt cho hiển thị public. Nếu bài đăng chứa nội dung không phù hợp hoặc sai lệch, Admin từ chối phê duyệt và bắt buộc phải nhập lý do từ chối để phản hồi cho nhà tuyển dụng làm cơ sở chỉnh sửa lại.
- **Cấu hình Tin HOT:** Admin có thể bật/tắt thủ công cờ tin nổi bật (`IsHot`) cho các bài tuyển dụng uy tín để ưu tiên ghim hiển thị lên trang chủ của ứng viên.
- **Quản trị Ngành nghề & Kỹ năng:** Admin thực hiện CRUD (Thêm, Sửa, Xóa) danh mục Ngành nghề (Category), Kỹ năng (Skill) và Tỉnh thành (Location). Chặn hành vi xóa ngành nghề/kỹ năng nếu có bài đăng tuyển dụng đang liên kết với danh mục đó.
- **Giám sát & Quản trị Doanh nghiệp:** Admin duyệt trạng thái xác minh (`IsVerified`) của doanh nghiệp hoặc khóa/mở khóa tài khoản doanh nghiệp (`IsLocked`) nếu phát hiện hành vi lừa đảo hoặc vi phạm quy chế.

---

## 2. CHUYỂN HÓA SANG THIẾT KẾ CƠ SỞ DỮ LIỆU (DATABASE SCHEMA DESIGN)

Dựa trên các phân tích nghiệp vụ thực tế, cấu trúc cơ sở dữ liệu quan hệ được thiết kế chuẩn hóa để tránh dư thừa dữ liệu và thiết lập các ràng buộc khóa ngoại chặt chẽ.

### 2.1. Lược đồ Thực thể Liên kết (Entity Relationship Diagram - ERD)
Mối quan hệ giữa các bảng được biểu diễn qua sơ đồ thực thể liên kết dưới đây:

```mermaid
erDiagram
    Users ||--|| SeekerProfiles : "UserId (1-1)"
    Users ||--|| Companies : "UserId (1-1)"
    Companies ||--o{ JobPosts : "CompanyId (1-N)"
    Categories ||--o{ JobPosts : "CategoryId (1-N)"
    SeekerProfiles ||--o{ Resumes : "SeekerProfileId (1-N)"
    SeekerProfiles ||--o{ SavedJobs : "SeekerProfileId (1-N)"
    JobPosts ||--o{ SavedJobs : "JobPostId (1-N)"
    JobPosts ||--o{ Applications : "JobPostId (1-N)"
    Resumes ||--o{ Applications : "ResumeId (1-N)"
    JobPosts }|--|{ Skills : "JobPostSkill (N-N)"
    JobPosts }|--|{ Locations : "JobPostLocation (N-N)"
```

### 2.2. Chi tiết cấu trúc các bảng CSDL (Schema Specification)

Cấu trúc các bảng dữ liệu vật lý được ánh xạ trực tiếp từ các thực thể C# thuộc dự án `JobPortal.Domain.Entities`:

#### 1. Bảng `Users` (Lưu thông tin tài khoản chung)
- **Khóa chính:** `Id` (GUID / UNIQUEIDENTIFIER).
- **Mô tả cấu trúc:**
  | Tên trường | Kiểu dữ liệu | Ràng buộc | Mô tả |
  | :--- | :--- | :--- | :--- |
  | `Id` | UNIQUEIDENTIFIER | Primary Key | Định danh tài khoản người dùng |
  | `Email` | NVARCHAR(256) | NOT NULL, UNIQUE | Email đăng nhập của tài khoản |
  | `PasswordHash` | NVARCHAR(MAX) | NOT NULL | Mật khẩu băm (BCrypt) |
  | `Role` | INT | NOT NULL | Vai trò (1: Admin, 2: Seeker, 3: Employer) |
  | `Status` | INT | NOT NULL | Trạng thái (1: Active, 2: Inactive, 3: Locked) |
  | `CreatedAt` | DATETIME2 | NOT NULL, Default: UtcNow | Time created |

#### 2. Bảng `SeekerProfiles` (Hồ sơ cá nhân ứng viên)
- **Khóa chính:** `Id` (GUID / UNIQUEIDENTIFIER).
- **Khóa ngoại:** `UserId` trỏ tới `Users(Id)` (Mối quan hệ 1-1).
- **Mô tả cấu trúc:**
  | Tên trường | Kiểu dữ liệu | Ràng buộc | Mô tả |
  | :--- | :--- | :--- | :--- |
  | `Id` | UNIQUEIDENTIFIER | Primary Key | Định danh hồ sơ ứng viên |
  | `UserId` | UNIQUEIDENTIFIER | Foreign Key | Liên kết 1-1 với tài khoản đăng nhập |
  | `FullName` | NVARCHAR(150) | NOT NULL | Họ và tên ứng viên |
  | `Dob` | DATETIME2 | NULL | Ngày tháng năm sinh |
  | `Gender` | INT | NULL | Giới tính (1: Nam, 2: Nữ, 3: Khác) |
  | `Phone` | NVARCHAR(20) | NULL | Số điện thoại |
  | `Address` | NVARCHAR(250) | NULL | Địa chỉ thường trú |
  | `AvatarUrl` | NVARCHAR(500) | NULL | Đường dẫn file ảnh đại diện của ứng viên |
  | `Title` | NVARCHAR(150) | NULL | Tiêu đề công việc mong muốn (ví dụ: Fullstack Developer) |
  | `Experience` | NVARCHAR(MAX) | NULL | Kinh nghiệm làm việc chi tiết |
  | `Education` | NVARCHAR(MAX) | NULL | Trình độ học vấn & Bằng cấp |
  | `SkillsSummary` | NVARCHAR(MAX) | NULL | Tóm tắt các kỹ năng chuyên môn chính |
  | `Description` | NVARCHAR(MAX) | NULL | Phần mô tả tóm tắt bản thân |

#### 3. Bảng `Companies` (Hồ sơ doanh nghiệp tuyển dụng)
- **Khóa chính:** `Id` (GUID / UNIQUEIDENTIFIER).
- **Khóa ngoại:** `UserId` trỏ tới `Users(Id)` (Mối quan hệ 1-1).
- **Mô tả cấu trúc:**
  | Tên trường | Kiểu dữ liệu | Ràng buộc | Mô tả |
  | :--- | :--- | :--- | :--- |
  | `Id` | UNIQUEIDENTIFIER | Primary Key | Định danh hồ sơ doanh nghiệp |
  | `UserId` | UNIQUEIDENTIFIER | Foreign Key | Liên kết 1-1 với tài khoản đăng nhập của doanh nghiệp |
  | `CompanyName` | NVARCHAR(200) | NOT NULL | Tên công ty/doanh nghiệp |
  | `LogoUrl` | NVARCHAR(500) | NULL | Đường dẫn ảnh đại diện (Logo) công ty |
  | `CoverUrl` | NVARCHAR(500) | NULL | Đường dẫn ảnh bìa trang thông tin công ty |
  | `ShortDescription`| NVARCHAR(500) | NULL | Tóm tắt giới thiệu ngắn về doanh nghiệp |
  | `Address` | NVARCHAR(250) | NULL | Địa chỉ văn phòng/Trụ sở chính |
  | `CompanySize` | NVARCHAR(50) | NULL | Quy mô nhân sự doanh nghiệp |
  | `Website` | NVARCHAR(256) | NULL | Liên kết trang web chính thức của doanh nghiệp |
  | `IsVerified` | BIT | NOT NULL, Default: 0 | Cờ đánh dấu doanh nghiệp đã xác thực thành công |
  | `IsLocked` | BIT | NOT NULL, Default: 0 | Cờ báo tài khoản doanh nghiệp bị Admin khóa |
  | `Description` | NVARCHAR(MAX) | NULL | Thông tin giới thiệu chi tiết doanh nghiệp (HTML/Markdown) |

#### 4. Bảng `Categories` (Danh mục ngành nghề)
- **Khóa chính:** `Id` (INT, tự động tăng).
- **Mô tả cấu trúc:**
  | Tên trường | Kiểu dữ liệu | Ràng buộc | Mô tả |
  | :--- | :--- | :--- | :--- |
  | `Id` | INT | Primary Key, Identity | Định danh danh mục ngành nghề |
  | `Name` | NVARCHAR(150) | NOT NULL, UNIQUE | Tên ngành nghề (ví dụ: Công nghệ thông tin) |

#### 5. Bảng `Skills` (Danh mục kỹ năng chuyên môn)
- **Khóa chính:** `Id` (INT, tự động tăng).
- **Mô tả cấu trúc:**
  | Tên trường | Kiểu dữ liệu | Ràng buộc | Mô tả |
  | :--- | :--- | :--- | :--- |
  | `Id` | INT | Primary Key, Identity | Định danh kỹ năng |
  | `Name` | NVARCHAR(100) | NOT NULL, UNIQUE | Tên kỹ năng chuyên môn (ví dụ: ASP.NET, ReactJS) |

#### 6. Bảng `Locations` (Danh mục Tỉnh thành)
- **Khóa chính:** `Id` (INT, tự động tăng).
- **Mô tả cấu trúc:**
  | Tên trường | Kiểu dữ liệu | Ràng buộc | Mô tả |
  | :--- | :--- | :--- | :--- |
  | `Id` | INT | Primary Key, Identity | Định danh Tỉnh thành |
  | `Name` | NVARCHAR(100) | NOT NULL, UNIQUE | Tên tỉnh/thành phố (ví dụ: TP. Hồ Chí Minh) |

#### 7. Bảng `JobPosts` (Tin tuyển dụng)
- **Khóa chính:** `Id` (GUID / UNIQUEIDENTIFIER).
- **Khóa ngoại:**
  - `CompanyId` trỏ tới `Companies(Id)` (Quan hệ 1-N).
  - `CategoryId` trỏ tới `Categories(Id)` (Quan hệ 1-N).
- **Mô tả cấu trúc:**
  | Tên trường | Kiểu dữ liệu | Ràng buộc | Mô tả |
  | :--- | :--- | :--- | :--- |
  | `Id` | UNIQUEIDENTIFIER | Primary Key | Định danh bài tuyển dụng |
  | `CompanyId` | UNIQUEIDENTIFIER | Foreign Key | Liên kết tới nhà tuyển dụng đăng bài |
  | `CategoryId` | INT | Foreign Key | Liên kết tới ngành nghề phân loại chính |
  | `Title` | NVARCHAR(200) | NOT NULL | Tiêu đề công việc |
  | `JobLevel` | INT | NOT NULL | Cấp bậc yêu cầu (0: Intern, 1: Fresher, 2: Junior, 3: Senior...) |
  | `WorkType` | INT | NOT NULL | Hình thức làm việc (0: FullTime, 1: PartTime, 2: Remote...) |
  | `Quantity` | INT | NOT NULL, Default: 1 | Số lượng cần tuyển |
  | `SalaryMin` | DECIMAL(18,2) | NULL | Mức lương tối thiểu đề xuất |
  | `SalaryMax` | DECIMAL(18,2) | NULL | Mức lương tối đa đề xuất |
  | `IsNegotiable` | BIT | NOT NULL, Default: 0 | Cờ báo mức lương Thỏa thuận |
  | `Description` | NVARCHAR(MAX) | NOT NULL | Mô tả chi tiết công việc và trách nhiệm |
  | `Requirements` | NVARCHAR(MAX) | NOT NULL | Yêu cầu đối với ứng viên |
  | `Benefits` | NVARCHAR(MAX) | NOT NULL | Quyền lợi & Chế độ đãi ngộ |
  | `ExpirationDate` | DATETIME2 | NOT NULL | Hạn chót nhận hồ sơ ứng tuyển |
  | `Status` | INT | NOT NULL, Default: 0 | Trạng thái tin (0: Pending, 1: Published, 2: Expired...) |
  | `IsHot` | BIT | NOT NULL, Default: 0 | Cờ đánh dấu tin tuyển dụng nổi bật nổi trội |
  | `CreatedAt` | DATETIME2 | NOT NULL, Default: UtcNow | Thời điểm tạo tin tuyển dụng |

- **Các bảng liên kết quan hệ nhiều-nhiều (N-N):**
  - **`JobPostSkill`**: Chứa cặp khóa ngoại `JobPostId` và `SkillId`.
  - **`JobPostLocation`**: Chứa cặp khóa ngoại `JobPostId` và `LocationId`.

#### 8. Bảng `Resumes` (Hồ sơ CV cá nhân)
- **Khóa chính:** `Id` (GUID / UNIQUEIDENTIFIER).
- **Khóa ngoại:** `SeekerId` trỏ tới `SeekerProfiles(Id)` (Quan hệ 1-N).
- **Mô tả cấu trúc:**
  | Tên trường | Kiểu dữ liệu | Ràng buộc | Mô tả |
  | :--- | :--- | :--- | :--- |
  | `Id` | UNIQUEIDENTIFIER | Primary Key | Định danh tệp tin CV |
  | `SeekerId` | UNIQUEIDENTIFIER | Foreign Key | Liên kết với hồ sơ ứng viên tải lên |
  | `FileName` | NVARCHAR(256) | NOT NULL | Tên gốc của file PDF tải lên |
  | `FileUrl` | NVARCHAR(500) | NOT NULL | Đường dẫn URL tải file từ Server (thư mục static) |
  | `IsDefault` | BIT | NOT NULL, Default: 0 | Cờ chỉ định làm CV mặc định nộp nhanh |
  | `CreatedAt` | DATETIME2 | NOT NULL, Default: UtcNow | Thời điểm tải lên hệ thống |

#### 9. Bảng `Applications` (Thông tin đơn ứng tuyển)
- **Khóa chính:** `Id` (GUID / UNIQUEIDENTIFIER).
- **Khóa ngoại:**
  - `JobId` trỏ tới `JobPosts(Id)` (Quan hệ 1-N).
  - `SeekerId` trỏ tới `SeekerProfiles(Id)` (Quan hệ 1-N).
  - `ResumeId` trỏ tới `Resumes(Id)` (Quan hệ 1-N).
- **Mô tả cấu trúc:**
  | Tên trường | Kiểu dữ liệu | Ràng buộc | Mô tả |
  | :--- | :--- | :--- | :--- |
  | `Id` | UNIQUEIDENTIFIER | Primary Key | Định danh đơn ứng tuyển |
  | `JobId` | UNIQUEIDENTIFIER | Foreign Key | Liên kết tới tin đăng tuyển được nộp đơn |
  | `SeekerId` | UNIQUEIDENTIFIER | Foreign Key | Liên kết tới hồ sơ ứng viên nộp bài |
  | `ResumeId` | UNIQUEIDENTIFIER | Foreign Key | Liên kết tới file CV cụ thể được sử dụng |
  | `Status` | INT | NOT NULL, Default: 0 | Trạng thái xử lý hồ sơ (0: New, 1: Viewed, 2: Interviewing...) |
  | `AppliedAt` | DATETIME2 | NOT NULL, Default: UtcNow | Ngày giờ ứng viên thực hiện nộp đơn |

#### 10. Bảng `SavedJobs` (Danh sách việc làm đã lưu)
- **Khóa chính:** Khóa chính kép gồm `SeekerId` + `JobId`.
- **Khóa ngoại:**
  - `SeekerId` trỏ tới `SeekerProfiles(Id)`.
  - `JobId` trỏ tới `JobPosts(Id)`.
- **Mô tả cấu trúc:**
  | Tên trường | Kiểu dữ liệu | Ràng buộc | Mô tả |
  | :--- | :--- | :--- | :--- |
  | `SeekerId` | UNIQUEIDENTIFIER | PK, Foreign Key | Trỏ đến hồ sơ ứng viên thực hiện lưu tin |
  | `JobId` | UNIQUEIDENTIFIER | PK, Foreign Key | Trỏ đến tin tuyển dụng được lưu lại |
  | `SavedAt` | DATETIME2 | NOT NULL, Default: UtcNow | Thời gian thực hiện lưu tin |

---

## 3. THIẾT KẾ HỆ THỐNG API (RESTFUL API ENDPOINTS DESIGN)

Để đáp ứng toàn bộ các luồng nghiệp vụ trên, các API Endpoint được xây dựng chuẩn RESTful và phân quyền truy cập thông qua mã JWT Bearer Token đính kèm ở Header.

### 3.1. Nhóm API Xác thực (`AuthController`)
Địa chỉ cơ sở: `/api/auth`
- **`POST /register`**: Đăng ký tài khoản người dùng mới.
  - *Tham số đầu vào (JSON Body):*
    ```json
    {
      "email": "candidate@example.com",
      "password": "StrongPassword123",
      "role": 2
    }
    ```
  - *Dữ liệu trả về (200 OK):*
    ```json
    { "message": "Đăng ký thành công!" }
    ```
- **`POST /login`**: Đăng nhập tài khoản, xác thực thông tin và cấp Token.
  - *Tham số đầu vào (JSON Body):*
    ```json
    {
      "email": "candidate@example.com",
      "password": "StrongPassword123"
    }
    ```
  - *Dữ liệu trả về (200 OK):*
    ```json
    {
      "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
      "role": "Seeker",
      "message": "Đăng nhập thành công!"
    }
    ```

### 3.2. Nhóm API dành cho Ứng viên (`CandidateController`)
Địa chỉ cơ sở: `/api/candidate`
*Yêu cầu:* Token hợp lệ với vai trò `Seeker`.
- **`GET /profile`**: Truy xuất hồ sơ cá nhân và chuyên môn của ứng viên đang đăng nhập.
- **`PUT /profile`**: Cập nhật thông tin chi tiết hồ sơ cá nhân (họ tên, liên hệ, học vấn, kinh nghiệm).
- **`POST /avatar`**: Upload ảnh thẻ đại diện của ứng viên (`multipart/form-data`).
- **`POST /resume`**: Tải file CV định dạng PDF mới lên hệ thống (`multipart/form-data`).
- **`GET /resume`**: Lấy danh sách toàn bộ các file CV đã tải lên của ứng viên.
- **`PUT /resume/{id}/set-default`**: Chỉ định một CV làm file nộp mặc định.
- **`DELETE /resume/{id}`**: Xóa vĩnh viễn tệp CV khỏi tài khoản.
- **`POST /apply`**: Nộp hồ sơ ứng tuyển vào một tin tuyển dụng cụ thể.
  - *Tham số đầu vào (JSON Body):*
    ```json
    {
      "jobId": "3fa85f64-5717-4562-b3fc-2c963f66afa6",
      "resumeId": "3fa85f64-5717-4562-b3fc-2c963f66afa6"
    }
    ```
  - *Dữ liệu trả về (200 OK):* `{ "message": "Nộp đơn ứng tuyển thành công!..." }`
- **`GET /applications`**: Lấy lịch sử theo dõi tiến trình đơn tuyển dụng ứng viên đã nộp.
- **`POST /saved-jobs/{jobId}`**: Đánh dấu lưu một tin tuyển dụng yêu thích.
- **`DELETE /saved-jobs/{jobId}`**: Bỏ đánh dấu lưu tin tuyển dụng.
- **`GET /saved-jobs`**: Lấy danh sách các tin tuyển dụng đã lưu của ứng viên.

### 3.3. Nhóm API dành cho Nhà tuyển dụng (`EmployerController`)
Địa chỉ cơ sở: `/api/employer`
*Yêu cầu:* Token hợp lệ với vai trò `Employer`.
- **`GET /profile`**: Xem chi tiết thông tin hồ sơ doanh nghiệp.
- **`PUT /profile`**: Cập nhật thông tin giới thiệu và liên hệ của công ty.
- **`POST /logo`**: Tải lên hình ảnh Logo đại diện công ty (`multipart/form-data`).
- **`POST /cover`**: Tải lên hình ảnh bìa thương hiệu của công ty (`multipart/form-data`).
- **`GET /jobs`**: Liệt kê toàn bộ các tin tuyển dụng đã đăng tải của doanh nghiệp này kèm số lượng hồ sơ nộp vào.
- **`GET /applications`**: Lấy danh sách tất cả hồ sơ ứng tuyển từ các ứng viên nộp vào các tin đăng của công ty.
- **`PUT /applications/{id}/status`**: Cập nhật trạng thái xử lý hồ sơ (Duyệt/Từ chối/Hẹn phỏng vấn).
  - *Tham số đầu vào (JSON Body):*
    ```json
    {
      "status": 3
    }
    ```
- **`POST /skills`**: Tạo nhanh kỹ năng mới vào danh mục kỹ năng dùng chung.
- **`GET /candidate/{userId}`**: Cho phép nhà tuyển dụng xem chi tiết hồ sơ cá nhân công khai của ứng viên để xem xét năng lực.

### 3.4. Nhóm API Quản lý Tin đăng tuyển dụng (`JobController`)
Địa chỉ cơ sở: `/api/job`
- **`POST /`** *(Yêu cầu Role: Employer)*: Đăng tuyển dụng mới. Bài viết mặc định ở trạng thái chờ duyệt.
  - *Tham số đầu vào (JSON Body):*
    ```json
    {
      "title": "Kỹ sư .NET 8 Backend Developer",
      "categoryId": 1,
      "jobLevel": 2,
      "workType": 0,
      "quantity": 3,
      "salaryMin": 15000000.00,
      "salaryMax": 25000000.00,
      "isNegotiable": false,
      "description": "...",
      "requirements": "...",
      "benefits": "...",
      "expirationDate": "2026-06-30T17:00:00Z",
      "skillIds": [1, 2, 5],
      "locationIds": [1]
    }
    ```
- **`GET /search`** *(Tự do truy cập)*: Tìm kiếm tin tuyển dụng với bộ lọc nâng cao và phân trang.
  - *Tham số truy vấn (Query String):* `?keyword=dotnet&categoryId=1&locationId=1&pageNumber=1&pageSize=10`
  - *Dữ liệu trả về (200 OK):*
    ```json
    {
      "items": [
        {
          "id": "guid",
          "title": "Kỹ sư .NET 8 Backend Developer",
          "companyName": "Công ty Cổ phần ViệcLàmViệt",
          "salaryMin": 15000000,
          "salaryMax": 25000000,
          "locations": [{"id": 1, "name": "TP. Hồ Chí Minh"}],
          "skills": [{"id": 1, "name": "C#"}, {"id": 2, "name": "SQL Server"}],
          "createdAt": "2026-05-28T08:00:00Z"
        }
      ],
      "totalItems": 12,
      "pageNumber": 1,
      "pageSize": 10,
      "totalPages": 2
    }
    ```
- **`GET /{id}`** *(Tự do truy cập)*: Xem thông tin chi tiết một tin tuyển dụng.
- **`PUT /{id}`** *(Yêu cầu Role: Employer - Chủ sở hữu tin)*: Cập nhật thông tin tin tuyển dụng (tin tự chuyển về chờ duyệt).
- **`DELETE /{id}`** *(Yêu cầu Role: Employer - Chủ sở hữu tin)*: Gỡ bỏ tin đăng tuyển.

### 3.5. Nhóm API dành cho Quản trị viên (`Admin` Controllers)
Địa chỉ cơ sở: `/api/admin` hoặc theo Controller tương ứng.
*Yêu cầu:* Token hợp lệ với vai trò `Admin`.
- **`GET/POST/PUT/DELETE /api/admincategory`**: CRUD Danh mục ngành nghề của hệ thống.
- **`PUT /api/admincompany/{id}/verify`**: Cấp xác thực danh nghiệp (tích xanh).
- **`PUT /api/admincompany/{id}/lock`**: Khóa hoặc mở khóa tài khoản doanh nghiệp vi phạm.
- **`GET /api/adminjob/pending`**: Danh sách tin đăng đang ở trạng thái chờ duyệt.
- **`PUT /api/adminjob/{id}/approve`**: Phê duyệt cho phép bài đăng hiển thị công khai.
- **`PUT /api/adminjob/{id}/reject`**: Từ chối bài đăng tuyển dụng của doanh nghiệp.
  - *Tham số đầu vào (JSON Body):*
    ```json
    {
      "reason": "Mức lương đề xuất không hợp lệ hoặc thông tin công ty chưa chính xác."
    }
    ```
- **`PUT /api/adminjob/{id}/toggle-hot`**: Đóng/mở cờ tin nổi bật `IsHot`.

### 3.6. Nhóm API Dữ liệu chung phục vụ bộ lọc (`MasterDataController`)
Địa chỉ cơ sở: `/api/masterdata`
*Cho phép khách và mọi người dùng truy cập công khai không cần token.*
- **`GET /categories`**: Lấy danh sách tất cả các ngành nghề.
- **`GET /locations`**: Lấy danh sách tất cả các Tỉnh thành.
- **`GET /skills`**: Lấy danh sách tất cả các kỹ năng chuyên môn.

---

## 4. TÍNH BẢO MẬT VÀ TOÀN VẸN CỦA HỆ THỐNG API

- **Bảo vệ chống can thiệp chéo dữ liệu (Cross-tenant Protection):**
  Hệ thống thiết lập cơ chế kiểm tra quyền sở hữu đối với các API thao tác trực tiếp lên tài nguyên cá nhân/doanh nghiệp. Khi một `Employer` gửi yêu cầu chỉnh sửa tin đăng `PUT /api/job/{id}`, hệ thống Backend tự động trích xuất `UserId` từ JWT Token của phiên làm việc, tìm kiếm hồ sơ `Company` liên kết, sau đó truy vấn tin đăng để đối sánh xem tin đăng này có thuộc sở hữu của công ty đó không. Nếu không khớp, API sẽ trả về mã lỗi `400 Bad Request` hoặc `403 Forbidden` thay vì cho phép chỉnh sửa tùy ý.
- **Ràng buộc toàn vẹn dữ liệu gốc (Data Integrity):**
  CSDL được thiết kế với các ràng buộc khóa ngoại chặt chẽ. Cơ chế Cascade Delete được cấu hình có chủ ý (Ví dụ: Khi xóa hồ sơ ứng viên `SeekerProfile` thì toàn bộ CV `Resumes` liên kết và đơn nộp `Applications` liên đới sẽ tự động bị xóa). Đối với các danh mục dùng chung (như `Category`), hệ thống sẽ chặn không cho phép xóa danh mục nếu đang tồn tại bất kỳ tin đăng `JobPost` nào tham chiếu tới danh mục đó.
