# 💼 ViệcLàmViệt - Nền tảng tuyển dụng trực tuyến thế hệ mới 🚀

Đồ án môn học: **Chuyên đề ASP.NET**  
Trường Đại học: **Trường Công nghệ & Kỹ thuật**

---

## 📌 Thông tin Sinh viên & Đề tài

*   **Họ và tên:** Châu Nguyễn Trường An
*   **Mã số sinh viên:** *[Điền MSSV tại đây]*
*   **Lớp:** DA21TTA
*   **Giảng viên hướng dẫn:** Thầy Antonio Doan (📧 [antonio86doan@gmail.com](mailto:antonio86doan@gmail.com))
*   **Email liên hệ:** [an.chaunguyentruong.student@gmail.com](mailto:an.chaunguyentruong.student@gmail.com)
*   **Số điện thoại:** 090x.xxx.xxx
*   **GitHub Repository:** `ASPNET-da21tta-chaunguyentruongan-VieclamViet`

---

## 📖 Giới thiệu Đề tài "ViệcLàmViệt"

**ViệcLàmViệt** (ViệcLàm.Việt) là một nền tảng kết nối việc làm hiện đại, hỗ trợ toàn diện cho ba đối tượng chính: **Ứng viên (Candidate)** tìm kiếm cơ hội nghề nghiệp, **Nhà tuyển dụng (Employer)** đăng tuyển & quản lý hồ sơ ứng tuyển, và **Quản trị viên (Admin)** kiểm duyệt & giám sát vận hành hệ thống.

Dự án được xây dựng với mục tiêu mang lại trải nghiệm chuyên nghiệp, mượt mà và trực quan thông qua giao diện hiện đại sử dụng tone màu **Xanh Lục Bảo (Forest Green)** tinh tế và hiệu năng cao nhờ kiến trúc phân tầng ở backend kết hợp Single Page Application ở frontend.

---

## 🛠 Công nghệ sử dụng (Tech Stack)

### 🖥 Tầng Backend (.NET 8 Web API)
*   **Kiến trúc:** Clean Architecture (tách biệt rõ ràng 4 tầng: `Domain`, `Application`, `Infrastructure`, `API`) giúp dễ bảo trì và mở rộng.
*   **Database Access:** Entity Framework Core (Code First) với Fluent API để cấu hình quan hệ phức tạp (1-1, 1-N, N-N).
*   **Xác thực & Phân quyền:** JWT (JSON Web Token) kết hợp băm mật khẩu `BCrypt`.
*   **Tệp tĩnh:** Phân phối file CV (`wwwroot/resumes`), ảnh đại diện (`wwwroot/avatars`), logo doanh nghiệp (`wwwroot/logos`), và ảnh bìa (`wwwroot/covers`).

### 🎨 Tầng Frontend (ReactJS)
*   **Công cụ build:** Vite (nhanh, tối ưu hóa bundle).
*   **Quản lý Router:** React Router DOM (hỗ trợ Protected Routes phân quyền truy cập chặt chẽ cho từng vai trò).
*   **CSS & UI:** Vanilla CSS tùy biến cao, bộ phối màu Forest Green chuyên nghiệp, hiệu ứng micro-animations, và thư viện icon đồng bộ **Lucide React**.
*   **Kết nối API:** Axios Client tích hợp Interceptors tự động đính kèm Token và xử lý lỗi tập trung.

### 💾 Hệ quản trị Cơ sở dữ liệu
*   **Cơ sở dữ liệu:** Microsoft SQL Server.

---

## 📂 Cấu trúc cây thư mục Repository

Cây thư mục được tổ chức chuẩn hóa theo hướng dẫn của giảng viên hướng dẫn tại [require.md](file:///d:/dotnet/jobportal/require.md):

```text
jobportal/
├── progress-report/      # Chứa các file báo cáo tiến độ hàng tuần (.md)
├── setup/                # Chứa tài liệu cài đặt, script SQL backup, dữ liệu mẫu
├── src/                  # Mã nguồn chính của đồ án
│   ├── backend/          # Dự án Backend ASP.NET Core 8 Web API (Clean Architecture)
│   │   ├── JobPortal.Domain/          # Thực thể (Entities), Enums cốt lõi
│   │   ├── JobPortal.Application/     # Interfaces, Services, DTOs xử lý nghiệp vụ
│   │   ├── JobPortal.Infrastructure/  # DbContext, Migrations, Repository triển khai vật lý
│   │   ├── JobPortal.API/             # Controllers, Middlewares, Cấu hình Program.cs
│   │   └── JobPortal.sln              # File Solution tổng quản lý backend
│   └── frontend/         # Dự án Frontend ReactJS (Vite)
│       └── job-portal-web/            # Mã nguồn ReactJS
│           ├── public/                # Logo, Favicon tĩnh
│           ├── src/
│           │   ├── assets/            # CSS, hình ảnh dùng chung
│           │   ├── components/        # Components tái sử dụng (Navbar, Footer, JobCard...)
│           │   ├── context/           # React Context (Auth Context quản lý đăng nhập)
│           │   ├── pages/             # Các màn hình (HomePage, JobsPage, JobDetailPage...)
│           │   ├── services/          # Các file gọi API (authApi, jobApi, profileApi...)
│           │   ├── App.jsx            # Cấu hình Routing chính
│           │   └── main.jsx           # Điểm khởi tạo ứng dụng React
│           └── package.json
└── thesis/               # Chứa các tập tin tài liệu văn bản đồ án
    ├── doc/              # Tài liệu thuyết minh định dạng .DOC
    ├── pdf/              # Tài liệu thuyết minh định dạng .PDF
    ├── html/             # Các trang tài liệu web tham khảo
    ├── abs/              # Slide báo cáo (.PPT), video demo (.AVI)
    └── refs/             # Tài liệu, bài báo khoa học tham khảo
```

---

## ✨ Các tính năng nổi bật đã hoàn thành

### 1. Phân hệ Ứng viên (Candidate/Seeker)
*   **Trang chủ sinh động:** Lưới hiển thị 2 cột, thanh tìm kiếm kết hợp lọc địa điểm/ngành nghề, danh sách doanh nghiệp nổi bật, thống kê số liệu thật từ DB.
*   **Quản lý CV & Hồ sơ:** Tải lên tệp CV chuyên nghiệp, thay đổi Avatar kéo thả mượt mà với hiệu ứng loading spinner.
*   **Lưu việc làm (Favorites):** Chức năng Thêm/Xóa việc làm yêu thích (Bookmark hình Trái tim) tương tác thời gian thực và đồng bộ với database backend.
*   **Ứng tuyển nhanh (Quick Apply):** Chọn CV mặc định hoặc tải lên CV mới và gửi trực tiếp cho Nhà tuyển dụng từ trang chi tiết việc làm.
*   **Theo dõi Trạng thái:** Công cụ **Applications Tracker** hiển thị lịch sử ứng tuyển với Badge màu trạng thái trực quan.
*   **Đo độ tương thích:** Tự động tính toán điểm tương thích (%) giữa kỹ năng của ứng viên với yêu cầu công việc.

### 2. Phân hệ Nhà tuyển dụng (Employer)
*   **Bảng điều khiển Bento Grid:** Thống kê số lượng tin đăng, hồ sơ đang chờ duyệt, hồ sơ mới nộp.
*   **Quản lý tin đăng:** Đăng tin tuyển dụng (nhập kỹ năng dạng Tag Chips tiện lợi), Chỉnh sửa tin tuyển dụng (tự động đưa về trạng thái chờ duyệt), Xóa tin đăng.
*   **Cài đặt doanh nghiệp:** Tải lên Logo, Ảnh bìa (Cover Photo), cập nhật Quy mô, Website, Trụ sở chính và phần giới thiệu chi tiết định dạng HTML phong phú.
*   **Phê duyệt hồ sơ ứng viên:** Đọc và tải trực tiếp CV của ứng viên, cập nhật trạng thái ứng tuyển (Đã xem, Phỏng vấn, Từ chối, Nhận việc...).

### 3. Phân hệ Quản trị viên (Admin)
*   **Giám sát hệ thống (Dashboard):** Tổng quan số lượng bài đăng, doanh nghiệp, ứng viên, biểu đồ phân bố ngành nghề bằng CSS, danh sách tin đăng mới nhất.
*   **Kiểm duyệt tin đăng:** Hàng đợi xét duyệt tin tuyển dụng. Bắt buộc nhập lý do từ chối khi từ chối tin đăng (gửi phản hồi cho Employer).
*   **Cấu hình tin tuyển dụng Nổi bật (IsHot):** Admin bật/tắt thủ công huy hiệu `HOT` cho các công việc chất lượng để ghim lên đầu trang chủ.
*   **Quản lý Ngành nghề (Category CRUD):** Quản trị danh mục ngành nghề, ràng buộc khóa ngoại (chỉ cho phép xóa ngành nghề chưa có tin tuyển dụng).

---

## 🚀 Hướng dẫn cài đặt và khởi chạy dự án

### 📋 Yêu cầu hệ thống
*   [.NET 8.0 SDK](https://dotnet.microsoft.com/download/dotnet/8.0)
*   [Node.js (phiên bản 18+)](https://nodejs.org/)
*   [SQL Server Express hoặc localDB](https://www.microsoft.com/en-us/sql-server/sql-server-downloads)

---

### 1. Cấu hình Backend & Cơ sở dữ liệu

**Bước 1:** Di chuyển vào thư mục backend:
```bash
cd src/backend
```

**Bước 2:** Mở file `JobPortal.API/appsettings.json` và điều chỉnh chuỗi kết nối SQL Server của bạn tại mục `DefaultConnection`:
```json
"ConnectionStrings": {
  "DefaultConnection": "Server=YOUR_SERVER;Database=JobPortalDb;Trusted_Connection=True;TrustServerCertificate=True;"
}
```

**Bước 3:** Cập nhật công cụ EF Core (nếu chưa cài đặt) và chạy lệnh cập nhật database (tự động chạy các bản Migration và Seed dữ liệu mẫu):
```bash
# Cài đặt công cụ EF Core toàn cục nếu chưa có
dotnet tool install --global dotnet-ef

# Áp dụng Migrations và cập nhật DB kèm Seed Data
dotnet ef database update --project JobPortal.Infrastructure --startup-project JobPortal.API
```

**Bước 4:** Khởi chạy Backend API:
```bash
dotnet run --project JobPortal.API
```
*   *Backend mặc định chạy tại:* `http://localhost:5067`
*   *Tài liệu Swagger UI mở tại:* `http://localhost:5067/swagger/index.html`

---

### 2. Cấu hình và Chạy Frontend

**Bước 1:** Di chuyển vào thư mục frontend:
```bash
cd src/frontend/job-portal-web
```

**Bước 2:** Cài đặt các gói thư viện phụ thuộc:
```bash
npm install
```

**Bước 3:** Tạo file `.env` tại thư mục này và cấu hình URL API Backend (đã có sẵn file cấu hình mẫu):
```env
VITE_API_URL=http://localhost:5067/api
VITE_BASE_URL=http://localhost:5067
```

**Bước 4:** Khởi chạy dự án ở chế độ lập trình (Development Mode):
```bash
npm run dev
```
*   *Frontend mặc định chạy tại:* `http://localhost:5173`

---

## 👥 Tài khoản kiểm thử nhanh (Demo Accounts)

Hệ thống đã được seed sẵn các tài khoản mẫu với đầy đủ vai trò và dữ liệu phong phú để phục vụ kiểm thử:

| Vai trò (Role) | Email | Mật khẩu | Chức năng kiểm thử |
| :--- | :--- | :--- | :--- |
| **Admin** | `admin@vieclamviet.vn` | `Admin@123` | Giám sát Dashboard, kiểm duyệt tin đăng, quản trị ngành nghề. |
| **Employer** | `recruitment@fpt.com` | `Employer@123` | Quản lý tin tuyển dụng FPT, chỉnh sửa hồ sơ công ty FPT, duyệt CV. |
| **Employer** | `careers@grab.com` | `Employer@123` | Quản lý tin tuyển dụng Grab Vietnam. |
| **Candidate** | `candidate@gmail.com` | `Candidate@123` | Xem chi tiết, ứng tuyển, quản lý CV, lưu việc làm yêu thích, xem tracker. |

---

## 📅 Lịch sử và Tiến độ Commit
Dự án được cam kết thực hiện commit tối thiểu 1 tuần một lần, tuân thủ nghiêm ngặt quy định quản lý mã nguồn bằng Git. Lịch sử commit chi tiết được lưu trữ đầy đủ trên GitHub repository. Các báo cáo tiến độ chi tiết hàng tuần được sắp xếp tại thư mục [progress-report/](file:///d:/dotnet/jobportal/progress-report).

---
*Chúc Thầy Cô và các bạn có trải nghiệm tốt khi kiểm thử nền tảng **ViệcLàmViệt**! Mọi phản hồi vui lòng gửi về email hoặc thông tin liên hệ phía trên.* 💚#   v i e c l a m  
 