# 📘 TÓM TẮT ĐỒ ÁN (THESIS ABSTRACT)

Đồ án môn học: **Chuyên đề ASP.NET**  
Đề tài: **Xây dựng nền tảng tuyển dụng trực tuyến ViệcLàmViệt**  
Sinh viên thực hiện: **Châu Nguyễn Trường An** (Lớp **DA21TTA**)

---

### 1. Vấn đề nghiên cứu (Research Problem)
Trong thời đại chuyển đổi số, việc kết nối cung - cầu lao động trực tuyến đang trở thành xu thế tất yếu. Tuy nhiên, các hệ thống tìm kiếm việc làm hiện tại tại Việt Nam vẫn đối mặt với nhiều bài toán chưa được giải quyết tối ưu:
*   **Trải nghiệm người dùng (UI/UX) kém:** Giao diện cồng kềnh, tải lại trang liên tục gây mất thời gian, và hiển thị thông tin thiếu trực quan.
*   **Kiến trúc thiếu tách biệt:** Sự đan xen quá chặt chẽ giữa mã nguồn hiển thị giao diện và logic nghiệp vụ backend dẫn đến mã nguồn khó bảo trì, khó mở rộng.
*   **Rủi ro bảo mật dữ liệu chéo:** Thiếu các cơ chế kiểm tra chéo quyền hạn (Cross-tenant Authorization) giữa các tài khoản nhà tuyển dụng dẫn đến nguy cơ rò rỉ hoặc chỉnh sửa trái phép dữ liệu của nhau.
*   **Quy trình kiểm duyệt thủ công chậm trễ:** Thiếu công cụ giám sát trực quan cho quản trị viên và kênh phản hồi lý do từ chối rõ ràng cho doanh nghiệp khi tin đăng bị từ chối duyệt.

---

### 2. Hướng tiếp cận (Proposed Approaches)
Để giải quyết triệt để các vấn đề trên, đồ án lựa chọn các hướng tiếp cận công nghệ hiện đại sau:
*   **Phân tách Kiến trúc Client - Server:** Xây dựng backend dạng dịch vụ API độc lập và frontend dạng ứng dụng đơn trang Single Page Application (SPA) nhằm tối ưu hiệu năng tải trang và tăng tốc độ tương tác.
*   **Ứng dụng mô hình Clean Architecture:** Phân rã backend thành 4 tầng độc lập (`Domain`, `Application`, `Infrastructure`, `API`) để cô lập nghiệp vụ cốt lõi khỏi sự phụ thuộc vào các thư viện và công nghệ bên ngoài.
*   **Tiếp cận Cơ sở dữ liệu Code-First:** Thiết kế mô hình dữ liệu quan hệ tối ưu hóa chuẩn hóa bằng Entity Framework Core (Fluent API) trên Microsoft SQL Server.
*   **Xây dựng Giao diện Đơn sắc Hiện đại (Solid UI):** Áp dụng thiết kế giao diện màu Xanh Lục Bảo (Forest Green) hiện đại, loại bỏ màu gradient, đồng bộ biểu tượng bằng thư viện Lucide Icons và tối ưu hóa các thành phần tag chips nhập liệu động.
*   **Container hóa toàn diện (Dockerization):** Đóng gói toàn bộ ứng dụng (Client, API, Database) vào các Container độc lập để đảm bảo khả năng triển khai tức thời và nhất quán trên mọi môi trường.

---

### 3. Cách giải quyết vấn đề (System Implementation)
Hệ thống được hiện thực hóa thông qua 3 phân hệ chức năng tương tác đồng bộ:
*   **Phân hệ Ứng viên (Candidate):** Phát triển chức năng quản lý CV (.pdf) và ảnh đại diện tải lên trực tiếp server; xây dựng tính năng lưu việc làm yêu thích (Bookmark) đồng bộ thời gian thực xuống database; tích hợp thuật toán đo độ tương thích kỹ năng chuyên môn (Matching Score %); xây dựng trang theo dõi trạng thái hồ sơ (Applications Tracker) trực quan.
*   **Phân hệ Nhà tuyển dụng (Employer):** Phát triển bảng điều khiển Bento Grid quản lý tin đăng; tích hợp form đăng tin tuyển dụng có tag chips đa lựa chọn; xây dựng API cập nhật/xóa bài đăng tích hợp cơ chế bảo vệ chéo (Cross-tenant Security Check); xây dựng trang quản lý thông tin doanh nghiệp (tải logo/ảnh bìa) và phê duyệt hồ sơ ứng viên.
*   **Phân hệ Quản trị viên (Admin):** Xây dựng Dashboard giám sát hệ thống thời gian thực (đếm tổng việc làm, doanh nghiệp, CV ứng viên và biểu đồ cơ cấu ngành nghề bằng CSS); thiết lập hàng đợi kiểm duyệt tin bài bắt buộc ghi nhận lý do từ chối; phát triển công cụ toggle bật/tắt tin tuyển dụng nổi bật (HOT) và trình CRUD quản lý danh mục ngành nghề (Category CRUD).

---

### 4. Kết quả đạt được (Key Achievements)
*   **Sản phẩm hoàn chỉnh:** Hoàn thành xây dựng nền tảng tuyển dụng **ViệcLàmViệt** (ViệcLàm.Việt) chạy thực tế mượt mà, bảo mật cao và tốc độ phản hồi API cực nhanh.
*   **Kiến trúc sạch & Khả năng mở rộng:** Mã nguồn dự án được tổ chức khoa học, tách biệt rõ ràng, không bị xung đột tham chiếu chéo, dễ dàng tích hợp thêm các công nghệ mới (như AI, Chat Real-time) trong tương lai.
*   **Đồng bộ đóng gói:** Toàn bộ cơ sở dữ liệu mẫu được nạp đầy đủ (Grab, FPT, VNG, Vinamilk, Techcombank...). Hệ thống được đóng gói Docker giúp khởi chạy toàn bộ 3 dịch vụ chỉ với lệnh duy nhất `docker-compose up`.
*   **Tài liệu chuẩn hóa:** Cung cấp đầy đủ hướng dẫn cài đặt và các tài liệu thiết kế học thuật (ERD, Use Cases, Activity Diagrams) đáp ứng xuất sắc các tiêu chí đánh giá của đồ án chuyên đề ASP.NET.
