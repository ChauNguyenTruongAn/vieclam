# 📘 BÁO CÁO THIẾT KẾ HỆ THỐNG VÀ HIỆN THỰC HÓA NGHIÊN CỨU

Đồ án môn học: **Chuyên đề ASP.NET**  
Đề tài: **Xây dựng nền tảng tuyển dụng trực tuyến ViệcLàmViệt**  
Sinh viên thực hiện: **Châu Nguyễn Trường An** (Lớp **DA21TTA**)

---

## 3.1. Mô tả Bài toán & Quy trình Nghiệp vụ (Business Workflow)

Nền tảng tuyển dụng **ViệcLàmViệt** hoạt động dựa trên mối quan hệ tương tác hữu cơ giữa ba thực thể: **Nhà tuyển dụng (Employer)**, **Quản trị viên (Admin)** và **Ứng viên (Candidate/Seeker)**. Quy trình nghiệp vụ khép kín của một tin tuyển dụng được mô tả chi tiết qua sơ đồ dưới đây:

### 3.1.1. Sơ đồ Quy trình Nghiệp vụ (Activity Diagram)

```mermaid
graph TD
    %% Tác nhân Nhà tuyển dụng
    subgraph Employer [Nhà tuyển dụng]
        A[Đăng ký/Đăng nhập] --> B[Hoàn thiện thông tin công ty]
        B --> C[Đăng tin tuyển dụng mới]
        C --> D{Trạng thái tin}
        H[Nhận CV ứng viên] --> I[Tải/Đọc CV ứng viên]
        I --> J[Cập nhật trạng thái duyệt CV]
    end

    %% Tác nhân Quản trị viên
    subgraph Admin [Quản trị viên]
        D -->|Gửi duyệt| E[Hàng đợi kiểm duyệt]
        E --> F{Xét duyệt?}
        F -->|Từ chối| G[Nhập lý do từ chối & Trả về]
        F -->|Phê duyệt| K[Xuất bản công khai]
        G --> C
    end

    %% Tác nhân Ứng viên
    subgraph Candidate [Ứng viên]
        K --> L[Tìm kiếm & Lọc việc làm]
        L --> M{Lựa chọn?}
        M -->|Lưu việc làm| N[Thư mục Việc làm đã lưu]
        M -->|Ứng tuyển| O[Chọn CV & Viết thư xin việc]
        O --> P[Gửi đơn ứng tuyển]
        P --> H
        J --> Q[Theo dõi trạng thái duyệt CV]
    end

    classDef employer fill:#e0f2fe,stroke:#0284c7,stroke-width:2px;
    classDef admin fill:#fef3c7,stroke:#d97706,stroke-width:2px;
    classDef candidate fill:#dcfce7,stroke:#15803d,stroke-width:2px;
    
    class A,B,C,D,H,I,J employer;
    class E,F,G,K admin;
    class L,M,N,O,P,Q candidate;
```

---

## 3.2. Yêu cầu Chức năng chi tiết (Functional Requirements)

Hệ thống ViệcLàmViệt được chia cấu trúc thành 3 phân hệ chức năng tương ứng với 3 nhóm người dùng:

| Phân hệ (Role) | Nhóm chức năng chính | Mô tả chi tiết yêu cầu chức năng |
| :--- | :--- | :--- |
| **Ứng viên** *(Candidate)* | **Quản lý Tài khoản** | Đăng ký, Đăng nhập thông qua Email và mật khẩu. Đăng xuất an toàn. |
| | **Hồ sơ chuyên môn** | Cập nhật Họ tên, SĐT, Vị trí mong muốn, Học vấn, Kinh nghiệm và các Tag kỹ năng cá nhân. |
| | **Quản lý CV & Avatar** | Tải lên file CV (.PDF), xóa CV cũ, chọn CV làm mặc định. Upload ảnh đại diện cá nhân trực tiếp. |
| | **Tìm kiếm việc làm** | Tìm kiếm theo từ khóa. Lọc nâng cao theo ngành nghề, tỉnh thành, cấp bậc, hình thức và lọc mức lương tối thiểu. |
| | **Lưu việc làm (Favorites)** | Đánh dấu (Bookmark hình trái tim) các công việc yêu thích và xem lại danh sách đã lưu. |
| | **Ứng tuyển** | Chọn CV mặc định hoặc tải CV mới, viết thư xin việc ngắn để nộp đơn. Xem điểm tương thích kỹ năng (%). |
| | **Theo dõi đơn ứng tuyển** | Xem danh sách lịch sử ứng tuyển kèm Badge trạng thái (Mới nộp, Đã xem, Phỏng vấn...) theo thời gian thực. |
| **Nhà tuyển dụng** *(Employer)* | **Thông tin công ty** | Cập nhật Tên, website, địa chỉ, quy mô, giới thiệu chi tiết (HTML). Tải lên Logo vuông và ảnh bìa (Cover) chữ nhật. |
| | **Quản lý tin đăng** | Đăng tin tuyển dụng mới (chọn tag kỹ năng/địa điểm). Chỉnh sửa tin (tin tự chuyển về chờ duyệt). Xóa tin đăng vĩnh viễn. |
| | **Phê duyệt ứng tuyển** | Xem danh sách ứng viên nộp hồ sơ, tải trực tiếp file CV và cập nhật các trạng thái (Đã xem, Phỏng vấn, Từ chối...). |
| **Quản trị viên** *(Admin)* | **Giám sát hệ thống** | Xem số liệu tổng quan hệ thống (tin đăng, doanh nghiệp, CV) và cấu trúc cơ cấu ngành nghề. |
| | **Kiểm duyệt tin đăng** | Phê duyệt tin đăng chờ duyệt lên trang chủ hoặc từ chối và ghi rõ lý do từ chối gửi về cho Employer. |
| | **Cấu hình tin HOT** | Bật/tắt thủ công cờ `IsHot` để ghim tin tuyển dụng nổi bật lên trang chủ. |
| | **Quản trị ngành nghề** | Thực hiện CRUD (Thêm, Sửa, Xóa) ngành nghề hệ thống (chặn xóa nếu ngành nghề đang có tin đăng). |

---

## 3.3. Mô hình Cơ sở dữ liệu quan hệ (Database Model ERD)

Cơ sở dữ liệu của ViệcLàmViệt được thiết kế chuẩn hóa, loại bỏ dư thừa thông tin và đảm bảo ràng buộc chặt chẽ thông qua các khóa ngoại.

### 3.3.1. Sơ đồ Thực thể liên kết (ERD)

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

### 3.3.2. Mô tả chi tiết các bảng CSDL
1.  **Users:** Lưu thông tin tài khoản chung. Khóa chính `Id` (GUID). Khóa ngoại không có. Trường `Role` lưu vai trò người dùng (1: Admin, 2: Seeker, 3: Employer).
2.  **SeekerProfiles:** Lưu hồ sơ cá nhân ứng viên. Khóa chính `Id` (GUID). Khóa ngoại `UserId` liên kết 1-1 với `Users`. Trường `AvatarUrl` lưu đường dẫn ảnh đại diện.
3.  **Companies:** Lưu thông tin doanh nghiệp. Khóa chính `Id` (GUID). Khóa ngoại `UserId` liên kết 1-1 với `Users`. Trường `LogoUrl` và `CoverUrl` lưu tài nguyên ảnh công ty. `IsLocked` (Bit) dùng để khóa tài khoản doanh nghiệp.
4.  **Categories:** Lưu danh mục ngành nghề. Khóa chính `Id` (Int, tự tăng).
5.  **Skills:** Lưu danh mục kỹ năng chuyên môn. Khóa chính `Id` (Int, tự tăng).
6.  **Locations:** Lưu danh mục Tỉnh thành. Khóa chính `Id` (Int, tự tăng).
7.  **JobPosts:** Lưu thông tin tin tuyển dụng. Khóa chính `Id` (GUID). Khóa ngoại `CompanyId` trỏ tới `Companies`, `CategoryId` trỏ tới `Categories`. Trường `Status` lưu trạng thái duyệt (0: Pending, 1: Published, 2: Expired, 3: Rejected). Trường `IsHot` dùng làm cờ ghim tin nổi bật.
8.  **Resumes:** Lưu trữ file CV của ứng viên. Khóa chính `Id` (GUID). Khóa ngoại `SeekerProfileId` trỏ tới `SeekerProfiles`. Trường `FileUrl` chứa tệp PDF lưu vật lý trên máy chủ.
9.  **Applications:** Lưu đơn ứng tuyển. Khóa chính `Id` (GUID). Khóa ngoại `JobPostId` trỏ tới `JobPosts` và `ResumeId` trỏ tới `Resumes`. Trường `Status` lưu trạng thái phê duyệt của nhà tuyển dụng.
10. **SavedJobs:** Bảng liên kết trung gian thể hiện việc lưu tin tuyển dụng. Khóa chính là sự kết hợp của `SeekerProfileId` và `JobPostId`.

---

## 3.4. Lược đồ Use Case Hệ thống (Use Case Diagrams)

### 3.4.1. Lược đồ Use Case Tổng quan (System Overview Use Case)

```mermaid
graph TD
    %% Tác nhân
    Candidate([Ứng viên])
    Employer([Nhà tuyển dụng])
    Admin([Quản trị viên])

    %% Use Cases chung
    UC_Login((Đăng nhập/Đăng ký))
    UC_Profile((Quản lý Hồ sơ cá nhân))

    %% Use Cases Candidate
    UC_Search((Tìm kiếm & Lọc việc làm))
    UC_Save((Lưu việc làm yêu thích))
    UC_Apply((Ứng tuyển & Gửi CV))
    UC_Track((Theo dõi trạng thái đơn nộp))

    %% Use Cases Employer
    UC_Post((Đăng tin tuyển dụng))
    UC_EditJob((Sửa/Xóa tin đăng))
    UC_Company((Cập nhật Logo/Cover Công ty))
    UC_Review((Duyệt CV & Cập nhật trạng thái))

    %% Use Cases Admin
    UC_Monitor((Giám sát Dashboard hệ thống))
    UC_Approve((Duyệt/Từ chối tin tuyển dụng))
    UC_Hot((Cấu hình tin nổi bật HOT))
    UC_Category((Quản trị Ngành nghề CRUD))

    %% Kết nối
    Candidate --> UC_Login
    Candidate --> UC_Profile
    Candidate --> UC_Search
    Candidate --> UC_Save
    Candidate --> UC_Apply
    Candidate --> UC_Track

    Employer --> UC_Login
    Employer --> UC_Company
    Employer --> UC_Post
    Employer --> UC_EditJob
    Employer --> UC_Review

    Admin --> UC_Login
    Admin --> UC_Monitor
    Admin --> UC_Approve
    Admin --> UC_Hot
    Admin --> UC_Category
```

---

### 3.4.2. Kịch bản sử dụng Use Case chi tiết (Flow of Events)

#### Kịch bản 1: Đăng tin Tuyển dụng (Employer)
*   **Tác nhân chính:** Nhà tuyển dụng (Employer).
*   **Mục đích:** Tạo một chiến dịch tuyển dụng mới và gửi tin đăng chờ Admin kiểm duyệt.
*   **Điều kiện tiên quyết:** Đã đăng nhập tài khoản Employer và hoàn thiện thông tin công ty.
*   **Luồng sự kiện chính:**
    1.  Nhà tuyển dụng truy cập vào menu "Quản lý tuyển dụng" -> Chọn tab "Đăng tin tuyển dụng".
    2.  Nhập đầy đủ thông tin: Tiêu đề công việc, Số lượng tuyển, Mức lương (hoặc tích chọn thỏa thuận), Hạn nộp hồ sơ, Cấp bậc, Hình thức làm việc, Mô tả chi tiết, Yêu cầu ứng viên và Quyền lợi.
    3.  Lựa chọn các tag Tỉnh thành làm việc và chọn/nhập các tag Kỹ năng yêu cầu (Tag chips).
    4.  Nhấp nút "Đăng tuyển dụng".
    5.  Hệ thống kiểm tra tính hợp lệ của dữ liệu đầu vào. Nếu hợp lệ, lưu bản ghi vào CSDL ở trạng thái `Pending` và hiển thị thông báo gửi duyệt thành công.
*   **Ngoại lệ:** Trường dữ liệu bắt buộc bị bỏ trống hoặc ngày hết hạn nhỏ hơn ngày hiện tại -> Hệ thống hiển thị cảnh báo đỏ và chặn submit.

#### Kịch bản 2: Ứng tuyển nhanh (Candidate)
*   **Tác nhân chính:** Ứng viên (Candidate).
*   **Mục đích:** Gửi hồ sơ ứng tuyển kèm thư xin việc tới nhà tuyển dụng.
*   **Điều kiện tiên quyết:** Đã đăng nhập tài khoản Candidate và đã tải lên ít nhất một file CV dạng PDF.
*   **Luồng sự kiện chính:**
    1.  Ứng viên duyệt xem tin tuyển dụng ở trạng thái `Published`.
    2.  Hệ thống hiển thị thang điểm tương thích kỹ năng (%) dựa trên hồ sơ của ứng viên.
    3.  Ứng viên nhấp nút "Ứng tuyển ngay".
    4.  Hệ thống hiển thị cửa sổ Modal chứa danh sách các CV hiện có trong tài khoản của ứng viên.
    5.  Ứng viên chọn CV mong muốn (hoặc kéo thả tải lên file CV mới trực tiếp tại đây) và viết lời nhắn/thư xin việc ngắn.
    6.  Ứng viên nhấp nút "Xác nhận nộp đơn".
    7.  Hệ thống lưu thông tin vào bảng `Applications`, cập nhật số lượt ứng tuyển và gửi thông báo thành công cho ứng viên.
*   **Ngoại lệ:** Ứng viên đã nộp đơn trước đó cho công việc này -> Hệ thống chặn không cho nộp lần hai để tránh spam và thông báo "Bạn đã ứng tuyển công việc này".

#### Kịch bản 3: Phê duyệt tin đăng (Admin)
*   **Tác nhân chính:** Quản trị viên (Admin).
*   **Mục đích:** Phê duyệt hoặc từ chối bài đăng của doanh nghiệp để kiểm soát chất lượng dữ liệu.
*   **Điều kiện tiên quyết:** Đã đăng nhập tài khoản Admin.
*   **Luồng sự kiện chính:**
    1.  Quản trị viên truy cập vào Bảng điều khiển admin -> Chọn tab "Hàng đợi duyệt bài".
    2.  Hệ thống tải danh sách các công việc ở trạng thái `Pending` sắp xếp theo thời gian cũ nhất.
    3.  Admin click xem chi tiết nội dung tin đăng tuyển.
    4.  *Trường hợp 1 (Duyệt tin):* Admin click nút "Duyệt". Hệ thống chuyển trạng thái sang `Published` và hiển thị tin công khai trên trang chủ.
    5.  *Trường hợp 2 (Từ chối):* Admin click nút "Từ chối". Hệ thống mở popup yêu cầu Admin nhập lý do từ chối. Sau khi Admin nhập lý do và bấm "Xác nhận", hệ thống chuyển trạng thái sang `Rejected` kèm lý do lưu vào DB để phản hồi cho nhà tuyển dụng.
