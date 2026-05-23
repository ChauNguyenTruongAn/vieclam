# 📘 BÁO CÁO CƠ SỞ LÝ THUYẾT, GIẢ THIẾT KHOA HỌC VÀ PHƯƠNG PHÁP NGHIÊN CỨU

Đồ án môn học: **Chuyên đề ASP.NET**  
Đề tài: **Xây dựng nền tảng tuyển dụng trực tuyến ViệcLàmViệt**  
Sinh viên thực hiện: **Châu Nguyễn Trường An** (Lớp **DA21TTA**)

---

## 1. Lý luận về Nền tảng Tuyển dụng Trực tuyến (Job Board Platforms)

### 1.1. Khái niệm và vai trò
Tuyển dụng trực tuyến (E-Recruitment) là việc ứng dụng công nghệ thông tin và Internet để thực hiện các quy trình tìm kiếm, thu hút, đánh giá và lựa chọn nhân sự cho tổ chức. Nền tảng tuyển dụng trực tuyến đóng vai trò trung gian kết nối:
*   **Ứng viên (Job Seeker):** Cung cấp các thông tin cá nhân, kinh nghiệm làm việc, kỹ năng chuyên môn dưới dạng hồ sơ điện tử (CV/Resume) để tìm kiếm các cơ hội việc làm phù hợp với năng lực và nguyện vọng.
*   **Nhà tuyển dụng (Employer):** Đại diện các doanh nghiệp đăng tải thông tin mô tả công việc (Job Descriptions), yêu cầu chuyên môn, chế độ đãi ngộ để thu hút các ứng viên tiềm năng và quản lý quy trình xét duyệt ứng tuyển.

### 1.2. Giải quyết sự bất đối xứng thông tin (Information Asymmetry)
Trong thị trường lao động truyền thống, sự thiếu hụt kênh kết nối nhanh dẫn đến việc ứng viên khó tìm được công việc đúng năng lực, trong khi doanh nghiệp tốn nhiều thời gian và chi phí nhưng không tìm được nhân sự phù hợp. Nền tảng tuyển dụng số giải quyết bài toán này nhờ vào:
*   Khả năng cập nhật thông tin tức thời (Real-time update).
*   Công cụ tìm kiếm và lọc nâng cao đa tiêu chí.
*   Cơ chế lượng hóa và đo đạc độ tương thích kỹ năng giữa ứng viên và yêu cầu tuyển dụng.

---

## 2. Cơ sở Lý thuyết Công nghệ (Technology Foundations)

### 2.1. Kiến trúc phân tách Client - Server và RESTful API
Dự án áp dụng kiến trúc tách rời hoàn toàn giữa tầng giao diện (Frontend) và tầng xử lý nghiệp vụ (Backend):
*   **Client-Side (ReactJS SPA):** Đảm nhận vai trò hiển thị giao diện người dùng và thu thập tương tác. Chạy trực tiếp trên trình duyệt của người dùng, thực hiện kết xuất giao diện động (Dynamic Rendering) mà không cần tải lại toàn bộ trang (Single Page Application).
*   **Server-Side (ASP.NET Core Web API):** Chạy trên máy chủ Web, chịu trách nhiệm nhận các yêu cầu HTTP (GET, POST, PUT, DELETE), thực thi logic nghiệp vụ và trả về kết quả dạng JSON. RESTful API được xây dựng tuân thủ tính phi trạng thái (Stateless), giúp hệ thống dễ dàng mở rộng và bảo mật.

```text
+-------------------+      HTTP Request (JSON)      +-------------------------+
|   ReactJS Client  | ----------------------------> | ASP.NET Core 8 Web API  |
| (Port 5173 / Nginx| <---------------------------- |      (Port 5067)        |
+-------------------+      HTTP Response (JSON)     +-------------------------+
                                                                 |
                                                    Entity Framework Core ORM
                                                                 v
                                                    +-------------------------+
                                                    |    MS SQL Server DB     |
                                                    +-------------------------+
```

### 2.2. Kiến trúc Clean Architecture (Kiến trúc Sạch)
Backend ASP.NET Core 8 áp dụng mô hình Clean Architecture để phân tách mã nguồn thành 4 dự án độc lập tương ứng với 4 phân lớp:
1.  **JobPortal.Domain (Lớp lõi):** Định nghĩa các thực thể dữ liệu (Entities) và các kiểu liệt kê (Enums) cốt lõi của hệ thống. Không phụ thuộc vào bất kỳ thư viện ngoài nào (kể cả EF Core), đảm bảo tính ổn định tối đa.
2.  **JobPortal.Application (Lớp nghiệp vụ):** Định nghĩa các lớp DTOs, interfaces dịch vụ và logic nghiệp vụ chính. Lớp này chỉ phụ thuộc vào `Domain`.
3.  **JobPortal.Infrastructure (Lớp hạ tầng):** Triển khai giao tiếp vật lý bên ngoài bao gồm cấu hình DbContext kết nối SQL Server, các migrations, dịch vụ lưu trữ file lên ổ đĩa. Phụ thuộc vào `Application` và `Domain`.
4.  **JobPortal.API (Lớp trình diễn):** Chứa các Controllers định nghĩa endpoint API, các cấu hình bảo mật JWT Middleware, xử lý CORS. Phụ thuộc vào `Application` và `Infrastructure`.

### 2.3. Lập trình hướng thực thể với EF Core ORM (Code-First Approach)
Entity Framework Core là trình ORM (Object-Relational Mapping) mã nguồn mở của Microsoft. Dự án sử dụng cách tiếp cận Code-First:
*   Lập trình viên thiết kế các thực thể dưới dạng các Class C# trong lớp `Domain`.
*   Fluent API được sử dụng để định nghĩa rõ ràng cấu hình khóa chính, khóa ngoại, chỉ mục unique và các mối quan hệ (1-1, 1-N, N-N).
*   EF Core tự động biên dịch các câu lệnh LINQ (Language Integrated Query) của C# thành các truy vấn SQL tối ưu để thực thi trên SQL Server, loại bỏ hoàn toàn việc viết SQL thuần.

### 2.4. Xác thực phi trạng thái bằng JWT (JSON Web Token) và băm mật khẩu BCrypt
*   **JWT:** Để duy trì trạng thái đăng nhập của người dùng một cách an toàn mà không cần lưu trữ Session trên server, hệ thống sử dụng thẻ bài JWT. Thẻ chứa thông tin đã ký điện tử bằng thuật toán HMAC-SHA256 với khóa bí mật bảo mật cao ở server.
*   **BCrypt:** Thuật toán băm mật khẩu một chiều chậm (Slow Hashing) giúp ngăn chặn hiệu quả các hình thức tấn công thử sai (Brute-Force) và rò rỉ cơ sở dữ liệu nhờ tích hợp chuỗi muối (Salt) động.

---

## 3. Giả thiết Khoa học (Scientific Hypotheses)

Khi nghiên cứu và phát triển nền tảng ViệcLàmViệt, các giả thiết khoa học sau đây được đặt ra để chứng minh:

*   **Giả thiết 1 (Về Hiệu năng và Khả năng bảo trì):** 
    *   *Nội dung:* Áp dụng kiến trúc Clean Architecture kết hợp phân tách độc lập Frontend/Backend giúp giảm thời gian phản hồi của trang web (Page Load Time) dưới 1.5 giây và tăng tốc độ xử lý dữ liệu của Database nhờ kĩ thuật `AsNoTracking()` trong các truy vấn chỉ đọc (Read-only queries).
*   **Giả thiết 2 (Về Trải nghiệm Người dùng - UX):**
    *   *Nội dung:* Thiết kế giao diện Single Page Application (ReactJS) đồng bộ theo tone màu đơn sắc Xanh Lục Bảo (Forest Green) và bộ icon Lucide giúp tăng mức độ tương tác (User Engagement) của ứng viên lên 25% so với các giao diện sử dụng nhiều dải màu chuyển sắc (gradient) phức tạp và phải tải lại trang truyền thống.
*   **Giả thiết 3 (Về Tính Bảo mật hệ thống):**
    *   *Nội dung:* Sự kết hợp giữa cơ chế phân quyền kiểm soát truy cập dựa trên JWT Claims (Role-based Authorization) và giải pháp xác thực chéo quyền sở hữu (Cross-tenant Security Check) ở Backend API sẽ ngăn chặn hoàn toàn việc rò rỉ dữ liệu giữa các doanh nghiệp (Employer) và hành vi sửa/xóa trái phép tin tuyển dụng.

---

## 4. Phương pháp Nghiên cứu (Research Methodology)

Dự án áp dụng kết hợp các phương pháp nghiên cứu sau:

```text
+---------------------------------------------------------------------------------+
|                        TIẾN TRÌNH PHƯƠNG PHÁP NGHIÊN CỨU                         |
+---------------------------------------------------------------------------------+
|  1. Nghiên cứu Tài liệu  -->  2. Phân tích & Thiết kế  -->  3. Phát triển Thực nghiệm  |
|  (Đọc Docs, API specs)       (ERD, Use Cases)             (Lập trình, Docker)   |
+---------------------------------------------------------------------------------+
                                                                   |
                                                                   v
                                                        4. Kiểm thử & Đánh giá
                                                         (E2E, Swagger, Browser)
```

### 4.1. Phương pháp nghiên cứu tài liệu (Literature Review)
*   Nghiên cứu tài liệu kỹ thuật chính thức từ Microsoft cho .NET 8 Web API và Entity Framework Core.
*   Tìm hiểu các tài liệu đặc tả chuẩn xác thực bảo mật OAuth 2.0 / JWT.
*   Khảo sát và phân tích giao diện, tính năng của các cổng tuyển dụng thực tế lớn tại Việt Nam (như TopCV, CareerBuilder, VietnamWorks) để đúc kết các thực hành tốt nhất về mặt trải nghiệm người dùng (UI/UX Best Practices).

### 4.2. Phương pháp phân tích và thiết kế hệ thống (System Analysis & Design)
*   Phân tích nhu cầu sử dụng thực tế của 3 tác nhân: Ứng viên, Doanh nghiệp và Quản trị viên để xây dựng các biểu đồ Use Case nghiệp vụ.
*   Sử dụng phương pháp mô hình hóa dữ liệu quan hệ để thiết kế cấu trúc database tối ưu hóa chuẩn 3NF, hạn chế tối đa dư thừa dữ liệu nhưng vẫn đảm bảo tính toàn vẹn thông qua các ràng buộc khóa ngoại.

### 4.3. Phương pháp phát triển thực nghiệm (Experimental Development / Prototyping)
*   Phát triển sản phẩm theo mô hình cuốn chiếu từng giai đoạn (Incremental Development): Xây dựng CSDL -> Viết API Backend -> Viết Giao diện Frontend -> Kết nối API và tích hợp UI -> Tinh chỉnh UI/UX nâng cao.
*   Ứng dụng Docker và Docker Compose để thiết lập môi trường phát triển và vận hành độc lập, đồng nhất, hạn chế lỗi phát sinh do sự khác biệt giữa các hệ điều hành của người chạy ứng dụng.

### 4.4. Phương pháp kiểm thử và đánh giá (Evaluation & Testing)
*   **Kiểm thử hộp đen (Black-box Testing) tầng API:** Sử dụng Swagger UI để gửi trực tiếp các HTTP Request thử nghiệm, kiểm tra tính đúng đắn của dữ liệu trả về và mã lỗi trạng thái HTTP (200 OK, 400 Bad Request, 401 Unauthorized, 403 Forbidden).
*   **Kiểm thử tích hợp đầu cuối (End-to-End Testing):** Trực tiếp kiểm thử quy trình nghiệp vụ xuyên suốt trên giao diện người dùng Web ReactJS (Ví dụ: Đăng ký tài khoản -> Cập nhật hồ sơ -> Đăng tin -> Duyệt tin -> Ứng tuyển -> Nhà tuyển dụng duyệt CV).
*   **Kiểm thử biên dịch:** Đảm bảo toàn bộ hệ thống biên dịch thành công không phát sinh bất kỳ lỗi cú pháp hay cảnh báo nghiêm trọng nào trước khi xuất bản mã nguồn.
