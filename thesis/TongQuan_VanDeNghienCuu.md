# 📘 CHƯƠNG 1: TỔNG QUAN VỀ VẤN ĐỀ NGHIÊN CỨU VÀ GIẢI QUYẾT

Đồ án môn học: **Chuyên đề ASP.NET**  
Đề tài: **Xây dựng nền tảng tuyển dụng trực tuyến ViệcLàmViệt**  
Sinh viên thực hiện: **Châu Nguyễn Trường An** (Lớp **DA21TTA**)

---

## 1.1. Bối cảnh thực tế của bài toán tuyển dụng trực tuyến

Trong kỷ nguyên số hóa và sự bùng nổ của cuộc Cách mạng Công nghiệp 4.0, thị trường lao động tại Việt Nam đang có những bước chuyển dịch mạnh mẽ. Phương thức tuyển dụng truyền thống thông qua báo giấy, trung tâm môi giới lao động hay ngày hội việc làm trực tiếp đang dần bộc lộ nhiều hạn chế về mặt chi phí, thời gian và phạm vi tiếp cận. Thay vào đó, việc ứng dụng các nền tảng số hóa để kết nối cung - cầu nhân lực đã trở thành xu thế tất yếu.

Nhu cầu tuyển dụng lao động chất lượng cao, đặc biệt là trong các lĩnh vực công nghệ, dịch vụ và kỹ thuật tại các thành phố lớn như TP. Hồ Chí Minh, Hà Nội, Đà Nẵng ngày càng gia tăng. Do đó, một hệ thống kết nối việc làm hiệu quả không chỉ đơn thuần là nơi đăng tải thông tin, mà phải đóng vai trò là một cầu nối thông minh, bảo mật và mang lại trải nghiệm tối ưu cho cả ba bên tham gia: ứng viên tìm việc, doanh nghiệp tuyển dụng và cơ quan quản lý vận hành.

---

## 1.2. Phát biểu vấn đề và những hạn chế của các hệ thống hiện hành

Mặc dù thị trường hiện nay có không ít các cổng thông tin việc làm lớn, tuy nhiên qua khảo sát thực tế, quy trình kết nối và vận hành tuyển dụng trực tuyến vẫn đang đối mặt với nhiều bất cập cốt lõi:

1.  **Sự bất đối xứng thông tin (Information Asymmetry):** 
    Ứng viên thường gặp khó khăn trong việc tự đánh giá mức độ phù hợp của bản thân đối với một vị trí công việc cụ thể trước khi ứng tuyển. Ngược lại, các nhà tuyển dụng phải đối mặt với hàng trăm hồ sơ (CV) chất lượng không đồng đều, thiếu các công cụ định lượng sơ khởi để lọc ra các ứng viên có kỹ năng phù hợp nhất, gây lãng phí lớn về mặt thời gian sàng lọc thủ công.
2.  **Trải nghiệm người dùng (UI/UX) chưa tối ưu:**
    Nhiều trang web tuyển dụng hiện tại thiết kế giao diện phức tạp, lạm dụng quá nhiều biểu đồ và các dải màu chuyển sắc (gradient) sặc sỡ gây mỏi mắt cho người dùng khi sử dụng liên tục. Đồng thời, cấu trúc web kiểu truyền thống (Multi-Page Application) bắt buộc trình duyệt phải tải lại toàn bộ trang (reload) sau mỗi thao tác lọc hoặc tìm kiếm, làm giảm đáng kể tốc độ phản hồi và trải nghiệm liền mạch.
3.  **Vấn đề an toàn thông tin và bảo mật dữ liệu:**
    Trong môi trường web, các lỗi bảo mật liên quan đến phân quyền chéo (Cross-tenant data exposure) rất dễ xảy ra. Nếu hệ thống API không được thiết kế chặt chẽ, một Nhà tuyển dụng A hoàn toàn có thể tìm cách can thiệp, sửa đổi hoặc xóa thông tin bài đăng của Nhà tuyển dụng B, hoặc xem trộm hồ sơ ứng viên của doanh nghiệp khác, gây ảnh hưởng nghiêm trọng đến tính bảo mật dữ liệu của doanh nghiệp.
4.  **Quy trình kiểm duyệt tin tuyển dụng thiếu chặt chẽ:**
    Một số hệ thống cho phép doanh nghiệp tự ý xuất bản tin đăng ngay lập tức mà không qua kiểm duyệt, dẫn đến nguy cơ xuất hiện các thông tin tuyển dụng ảo, lừa đảo. Ngược lại, những hệ thống có kiểm duyệt lại thiếu đi cơ chế tương tác rõ ràng; khi Quản trị viên từ chối duyệt một bài đăng, nhà tuyển dụng không hề nhận được lý do cụ thể để tiến hành sửa đổi, dẫn đến quy trình làm việc bị đình trệ.
5.  **Khó khăn trong việc triển khai và đồng bộ môi trường:**
    Mã nguồn của nhiều dự án gặp khó khăn trong việc thiết lập môi trường chạy thử (Setup) ở máy cục bộ của giảng viên hoặc lập trình viên khác do sự sai lệch về phiên bản cơ sở dữ liệu, thiếu dữ liệu mẫu để kiểm thử dòng nghiệp vụ đầy đủ, hoặc xung đột cấu hình hệ điều hành.

---

## 1.3. Vấn đề tập trung giải quyết trong đề tài

Nhằm khắc phục triệt để các hạn chế nêu trên, đề tài **"Xây dựng nền tảng tuyển dụng trực tuyến ViệcLàmViệt"** tập trung nghiên cứu, thiết kế và hiện thực hóa một giải pháp toàn diện bao gồm:

### 1.3.1. Giải quyết bài toán nghiệp vụ kết nối thông minh
*   **Đo độ tương thích chuyên môn (Matching Score):** Hệ thống tự động so khớp tập hợp kỹ năng yêu cầu trong tin tuyển dụng với danh sách kỹ năng chuyên môn được khai báo trong hồ sơ của ứng viên, đưa ra số điểm phần trăm tương thích hiển thị trực quan để hỗ trợ ứng viên tự đánh giá.
*   **Quản lý ứng tuyển trực quan:** Cung cấp công cụ **Applications Tracker** hiển thị lịch sử ứng tuyển với các Badge trạng thái màu sắc thay đổi theo thời gian thực (Mới nộp, Đã xem, Phỏng vấn, Nhận việc...) giúp ứng viên dễ dàng nắm bắt lộ trình hồ sơ của mình.
*   **Hàng đợi kiểm duyệt thông minh của Admin:** Thiết lập quy trình kiểm duyệt bài đăng nghiêm ngặt. Khi Admin từ chối phê duyệt tin đăng, hệ thống bắt buộc ghi nhận lý do chi tiết (Reject Reason) để hiển thị trực tiếp lên bảng điều khiển của Nhà tuyển dụng làm cơ sở chỉnh sửa lại tin bài.

### 1.3.2. Tối ưu hóa kiến trúc công nghệ và hiệu năng hệ thống
*   **Kiến trúc Clean Architecture phân tầng:** Tách biệt rõ ràng Backend API thành 4 dự án độc lập (`Domain`, `Application`, `Infrastructure`, `API`) để đảm bảo nguyên lý Separation of Concerns, giúp mã nguồn dễ đọc, dễ kiểm thử và mở rộng.
*   **Single Page Application (ReactJS/Vite):** Xây dựng frontend động sử dụng ReactJS kết hợp Vite cho tốc độ khởi động nhanh, kết nối dữ liệu mượt mà qua Axios Client mà không reload trang.
*   **Tối ưu hóa Database Access:** Sử dụng EF Core Code-First thiết lập database SQL Server chuẩn hóa, ứng dụng kỹ thuật `AsNoTracking()` đối với các truy vấn đọc dữ liệu để tăng tốc độ phản hồi API dưới 1.5 giây.

### 1.3.3. Nâng cao trải nghiệm UI/UX cao cấp và đồng bộ
*   **Thiết kế đơn sắc Forest Green:** Sử dụng tông màu chủ đạo **Xanh Lục Bảo (#15803d)** chuyên nghiệp, tạo cảm giác tin cậy và thư thái. Sử dụng bộ icon Lucide đồng bộ toàn hệ thống.
*   **Dashboard dạng Bento Grid:** Thiết kế bảng điều khiển cho Nhà tuyển dụng và Quản trị viên theo phong cách Bento Grid hiện đại, gom nhóm thông tin thống kê trực quan.
*   **Sử dụng Tag Chips động:** Hỗ trợ nhập liệu kỹ năng dạng Tag Chips co giãn, dễ dàng thêm mới và hiển thị tinh tế trên các thẻ card việc làm.

### 1.3.4. Đảm bảo an toàn thông tin và dễ dàng triển khai
*   **Bảo mật JWT và Cross-tenant Check:** Xác thực phi trạng thái qua JWT Token. Viết các bộ kiểm tra chéo ở tầng Controller/Service để đảm bảo một người dùng chỉ có quyền tác động vào tài nguyên thuộc sở hữu của chính họ.
*   **Container hóa bằng Docker Compose:** Đóng gói toàn bộ mã nguồn frontend, backend và cơ sở dữ liệu SQL Server thành các container Docker riêng biệt, cho phép cài đặt và chạy thử nghiệm hệ thống hoàn chỉnh chỉ bằng một câu lệnh `docker-compose up --build`.

---

## 1.4. Ý nghĩa thực tiễn của đề tài

Việc giải quyết thành công các vấn đề trên mang lại ý nghĩa thực tiễn to lớn:
*   **Đối với xã hội:** Tạo ra một nền tảng tìm việc làm hiện đại, uy tín và hoàn toàn miễn phí, rút ngắn khoảng cách kết nối giữa người lao động và doanh nghiệp.
*   **Đối với học thuật:** Đồ án đóng vai trò như một mô hình tham khảo chuẩn chỉnh về cách thiết kế ứng dụng web doanh nghiệp sử dụng .NET 8 Web API (Clean Architecture) và ReactJS SPA, tuân thủ các quy chuẩn thiết kế UI/UX và bảo mật thông tin hiện đại.
*   **Đối với sinh viên:** Giúp sinh viên nắm vững kỹ năng lập trình fullstack chuyên nghiệp, tư duy thiết kế hệ thống hướng đối tượng, làm việc với cơ sở dữ liệu lớn và quy trình triển khai ứng dụng bằng Docker.
