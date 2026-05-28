# ĐỒ ÁN MÔN HỌC: CHUYÊN ĐỀ ASP.NET
## ĐỀ TÀI: XÂY DỰNG NỀN TẢNG TUYỂN DỤNG TRỰC TUYẾN "VIỆCLÀMVIỆT"

---

**NHẬN XÉT CỦA GIẢNG VIÊN HƯỚNG DẪN**

.........................................................................................................................................
.........................................................................................................................................
.........................................................................................................................................
.........................................................................................................................................

*Trà Vinh, ngày ….. tháng …… năm 2026*

**Giáo viên hướng dẫn**  
*(Ký tên và ghi rõ họ tên)*

---

**NHẬN XÉT CỦA THÀNH VIÊN HỘI ĐỒNG**

.........................................................................................................................................
.........................................................................................................................................
.........................................................................................................................................
.........................................................................................................................................

*Trà Vinh, ngày ….. tháng …… năm 2026*

**Thành viên hội đồng**  
*(Ký tên và ghi rõ họ tên)*

---

**LỜI CẢM ƠN**

Lời đầu tiên, em xin bày tỏ lòng biết ơn sâu sắc đến Ban Giám hiệu cùng quý Thầy Cô Khoa Công nghệ Thông tin đã tận tình truyền đạt kiến thức, dạy dỗ và tạo mọi điều kiện tốt nhất cho em trong suốt quá trình học tập tại trường.

Đặc biệt, em xin gửi lời cảm ơn chân thành nhất đến Thầy **Antonio Doan**, người đã trực tiếp hướng dẫn, định hướng khoa học và tận tình chỉ bảo, giúp đỡ em hoàn thành đồ án môn học Chuyên đề ASP.NET này. Những lời khuyên, sự chỉ dẫn và những đóng góp quý báu của Thầy là động lực to lớn giúp em hoàn thiện sản phẩm một cách tốt nhất.

Dù đã dành nhiều thời gian nghiên cứu và hoàn thiện, nhưng đồ án chắc chắn không tránh khỏi những thiếu sót do giới hạn về mặt thời gian và kinh nghiệm thực tế. Em rất mong nhận được những ý kiến đóng góp, nhận xét và phê bình quý báu từ quý Thầy Cô để sản phẩm của em ngày càng hoàn thiện hơn.

Em xin chân thành cảm ơn!

---

**TÓM TẮT ĐỒ ÁN**

Đồ án tập trung nghiên cứu và hiện thực hóa nền tảng tuyển dụng trực tuyến **ViệcLàmViệt** (ViệcLàm.Việt) nhằm giải quyết nhu cầu tìm kiếm việc làm của ứng viên và tối ưu quy trình đăng tuyển, quản lý hồ sơ ứng tuyển của doanh nghiệp. 

Hệ thống được xây dựng trên mô hình Client-Server hiện đại:
*   **Backend:** Sử dụng **ASP.NET Core 8 Web API** áp dụng kiến trúc phân tầng **Clean Architecture** (`Domain`, `Application`, `Infrastructure`, `API`), kết hợp với **Entity Framework Core** để tương tác với cơ sở dữ liệu **Microsoft SQL Server**. Hệ thống API được bảo mật bằng cơ chế xác thực **JWT (JSON Web Token)** kết hợp băm mật khẩu `BCrypt`.
*   **Frontend:** Xây dựng bằng thư viện **ReactJS (Vite)**, sử dụng ngôn ngữ Javascript, phong cách thiết kế hiện đại với tone màu chủ đạo là **Xanh Lục Bảo (Forest Green)**. Giao diện được tối ưu hóa trải nghiệm người dùng (UX) bằng các thành phần động, Tag Chips tương tác và thư viện icon đồng bộ **Lucide React**.

Kết quả nghiên cứu mang lại một sản phẩm phần mềm hoàn chỉnh gồm 3 phân hệ chính: Ứng viên (quản lý CV, ứng tuyển, đo độ tương thích kỹ năng, lưu việc làm), Nhà tuyển dụng (đăng tuyển, chỉnh sửa, xóa tin, duyệt hồ sơ ứng tuyển, cập nhật ảnh bìa/logo doanh nghiệp), và Quản trị viên (xét duyệt tin đăng kèm phản hồi lý do từ chối, CRUD ngành nghề, giám sát hệ thống với Dashboard thời gian thực).

---

**MỞ ĐẦU**

### 1. Lý do chọn đề tài
Trong kỷ nguyên số, thị trường lao động đang chuyển dịch mạnh mẽ sang hình thức trực tuyến. Việc tìm kiếm thông tin tuyển dụng qua báo giấy hoặc môi trường thủ công dần được thay thế bằng các nền tảng tuyển dụng số. Tuy nhiên, nhiều nền tảng hiện nay vẫn gặp phải các hạn chế như: giao diện phức tạp, thiếu tính năng tương tác thời gian thực, quản lý CV chưa tối ưu và việc xử lý dữ liệu kiểm duyệt của quản trị viên còn chậm trễ. Do đó, việc xây dựng một nền tảng tìm kiếm việc làm hiện đại, tối giản nhưng mạnh mẽ, bảo mật cao và tối ưu trải nghiệm người dùng là vô cùng cần thiết. Đề tài *"Xây dựng nền tảng tuyển dụng trực tuyến ViệcLàmViệt"* được lựa chọn nhằm đáp ứng nhu cầu thực tiễn đó.

### 2. Mục tiêu nghiên cứu
*   **Về lý thuyết:** Nghiên cứu kiến trúc Clean Architecture trong phát triển ứng dụng web chuyên nghiệp, tìm hiểu cơ chế bảo mật xác thực phân quyền qua JWT và ứng dụng thư viện ReactJS trong xây dựng Single Page Application (SPA).
*   **Về thực tiễn:** Hiện thực hóa thành công ứng dụng web **ViệcLàmViệt** đầy đủ chức năng cho cả Ứng viên, Nhà tuyển dụng và Admin. Đảm bảo giao diện hiện đại, chuyên nghiệp, tốc độ phản hồi nhanh và khả năng vận hành ổn định trên các thiết bị.

### 3. Đối tượng và phạm vi nghiên cứu
*   **Đối tượng nghiên cứu:** Các công nghệ lập trình web hiện đại của Microsoft (.NET 8 Core) và hệ sinh thái Javascript (ReactJS, Vite, Axios).
*   **Phạm vi nghiên cứu:** Thiết kế và cài đặt hệ thống tuyển dụng trực tuyến tập trung vào 3 phân hệ chức năng: Ứng viên (Candidate), Nhà tuyển dụng (Employer) và Quản trị viên (Admin). Giới hạn thử nghiệm dữ liệu trên các doanh nghiệp và ngành nghề phổ biến tại Việt Nam.

### 4. Phương pháp nghiên cứu
*   **Phương pháp nghiên cứu lý thuyết:** Đọc tài liệu chính thức (Official Documentation) của Microsoft, React, nghiên cứu các mô hình bảo mật JWT và cơ chế mapping cơ sở dữ liệu quan hệ của EF Core.
*   **Phương pháp nghiên cứu thực nghiệm:** Trực tiếp lập trình xây dựng mã nguồn Backend API và Frontend, thiết kế CSDL SQL Server, chạy thử nghiệm kiểm thử các luồng dữ liệu (đăng ký, đăng nhập, upload CV, đăng tin, duyệt tin, ứng tuyển) để đánh giá tính đúng đắn và hiệu năng của hệ thống.

---

# CHƯƠNG 1: TỔNG QUAN VỀ VẤN ĐỀ NGHIÊN CỨU VÀ GIẢI QUYẾT

## 1.1. Bối cảnh thực tế của bài toán tuyển dụng trực tuyến

Trong kỷ nguyên số hóa và sự bùng nổ của cuộc Cách mạng Công nghiệp 4.0, thị trường lao động tại Việt Nam đang có những bước chuyển dịch mạnh mẽ. Phương thức tuyển dụng truyền thống thông qua báo giấy, trung tâm môi giới lao động hay ngày hội việc làm trực tiếp đang dần bộc lộ nhiều hạn chế về mặt chi phí, thời gian và phạm vi tiếp cận. Thay vào đó, việc ứng dụng các nền tảng số hóa để kết nối cung - cầu nhân lực đã trở thành xu thế tất yếu.

Nhu cầu tuyển dụng lao động chất lượng cao, đặc biệt là trong các lĩnh vực công nghệ, dịch vụ và kỹ thuật tại các thành phố lớn như TP. Hồ Chí Minh, Hà Nội, Đà Nẵng ngày càng gia tăng. Do đó, một hệ thống kết nối việc làm hiệu quả không chỉ đơn thuần là nơi đăng tải thông tin, mà phải đóng vai trò là một cầu nối thông minh, bảo mật và mang lại trải nghiệm tối ưu cho cả ba bên tham gia: ứng viên tìm việc, doanh nghiệp tuyển dụng và cơ quan quản lý vận hành.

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

## 1.3. Vấn đề tập trung giải quyết trong đề tài

Nhằm khắc phục triệt để các hạn chế nêu trên, đề tài **"Xây dựng nền tảng tuyển dụng trực tuyến ViệcLàmViệt"** tập trung nghiên cứu, thiết kế và hiện thực hóa một giải pháp toàn diện bao gồm:

*   **Giải quyết bài toán nghiệp vụ kết nối thông minh:** Tự động so khớp tập hợp kỹ năng yêu cầu trong tin tuyển dụng với danh sách kỹ năng chuyên môn trong hồ sơ của ứng viên, đưa ra số điểm phần trăm tương thích hiển thị trực quan (Matching Score). Cung cấp công cụ Applications Tracker hiển thị lịch sử ứng tuyển với các Badge trạng thái màu sắc thay đổi theo thời gian thực (Mới nộp, Đã xem, Phỏng vấn, Nhận việc...). Thiết lập hàng đợi kiểm duyệt bài đăng nghiêm ngặt; khi Admin từ chối phê duyệt tin đăng, hệ thống bắt buộc ghi nhận lý do chi tiết (Reject Reason) phản hồi cho Nhà tuyển dụng chỉnh sửa lại.
*   **Tối ưu hóa kiến trúc công nghệ và hiệu năng hệ thống:** Tách biệt rõ ràng Backend API thành 4 dự án độc lập (Domain, Application, Infrastructure, API) theo mô hình Clean Architecture để đảm bảo nguyên lý Separation of Concerns, giúp mã nguồn dễ đọc, dễ kiểm thử và mở rộng. Xây dựng frontend động sử dụng ReactJS kết hợp Vite cho tốc độ khởi động nhanh, kết nối dữ liệu mượt mà qua Axios Client mà không reload trang. Tối ưu hóa Database Access: Sử dụng EF Core Code-First thiết lập database SQL Server chuẩn hóa, ứng dụng kỹ thuật AsNoTracking() đối với các truy vấn đọc dữ liệu để tăng tốc độ phản hồi API dưới 1.5 giây.
*   **Nâng cao trải nghiệm UI/UX cao cấp và đồng bộ:** Sử dụng tông màu chủ đạo Xanh Lục Bảo (#15803d) chuyên nghiệp, tạo cảm giác tin cậy và thư thái. Sử dụng bộ icon Lucide đồng bộ toàn hệ thống. Thiết kế bảng điều khiển cho Nhà tuyển dụng và Quản trị viên theo phong cách Bento Grid hiện đại. Hỗ trợ nhập liệu kỹ năng dạng Tag Chips co giãn, hiển thị tinh tế trên các thẻ card việc làm.
*   **Đảm bảo an toàn thông tin và dễ dàng triển khai:** Xác thực phi trạng thái qua JWT Token. Viết các bộ kiểm tra chéo ở tầng Controller/Service để đảm bảo một người dùng chỉ có quyền tác động vào tài nguyên thuộc sở hữu của chính họ. Đóng gói toàn bộ mã nguồn frontend, backend và cơ sở dữ liệu SQL Server thành các container Docker riêng biệt, cho phép cài đặt và chạy thử nghiệm hệ thống hoàn chỉnh chỉ bằng một câu lệnh `docker-compose up --build`.

## 1.4. Ý nghĩa thực tiễn của đề tài

*   **Đối với xã hội:** Tạo ra một nền tảng tìm việc làm hiện đại, uy tín và hoàn toàn miễn phí, rút ngắn khoảng cách kết nối giữa người lao động và doanh nghiệp.
*   **Đối với học thuật:** Đồ án đóng vai trò như một mô hình tham khảo chuẩn chỉnh về cách thiết kế ứng dụng web doanh nghiệp sử dụng .NET 8 Web API (Clean Architecture) và ReactJS SPA, tuân thủ các quy chuẩn thiết kế UI/UX và bảo mật thông tin hiện đại.
*   **Đối với sinh viên:** Giúp sinh viên nắm vững kỹ năng lập trình fullstack chuyên nghiệp, tư duy thiết kế hệ thống hướng đối tượng, làm việc với cơ sở dữ liệu lớn và quy trình triển khai ứng dụng bằng Docker.

---

# CHƯƠNG 2: NGHIÊN CỨU LÝ THUYẾT

## 1.1. Công nghệ phía Server (Backend)
*   **ASP.NET Core 8 Web API:** Là một khung làm việc (Framework) mã nguồn mở, đa nền tảng và có hiệu năng cực cao của Microsoft, được thiết kế chuyên biệt để xây dựng các dịch vụ RESTful API. Phiên bản .NET 8 mang lại nhiều cải tiến về tốc độ thực thi, cơ chế model binding và tối ưu hóa bộ nhớ.
*   **Clean Architecture (Kiến trúc Sạch):** Giúp tổ chức mã nguồn thành các lớp độc lập, giảm thiểu sự phụ thuộc chéo:
    *   *Domain Layer:* Chứa các thực thể lõi (Entities) và các kiểu liệt kê (Enums), hoàn toàn độc lập với các thư viện bên ngoài.
    *   *Application Layer:* Định nghĩa các Interface dịch vụ, DTOs (Data Transfer Objects) và các luồng xử lý nghiệp vụ chính.
    *   *Infrastructure Layer:* Triển khai các dịch vụ tương tác vật lý bên ngoài như DbContext (EF Core), lưu trữ tệp tin tĩnh lên đĩa cứng.
    *   *API Layer:* Điểm tiếp nhận request từ Client, chịu trách nhiệm định tuyến, kiểm soát Middleware và phân quyền Role.
*   **Entity Framework Core (EF Core):** Trình ánh xạ quan hệ thực thể (ORM) giúp lập trình viên giao tiếp với SQL Server bằng ngôn ngữ C# (LINQ) thay vì viết SQL thuần, hỗ trợ cơ chế Code-First giúp đồng bộ cấu trúc class C# thành các bảng CSDL tự động qua Migration.

## 1.2. Công nghệ phía Client (Frontend)
*   **ReactJS:** Thư viện Javascript phổ biến hàng đầu của Meta để phát triển giao diện người dùng Single Page Application (SPA). React quản lý UI theo dạng các thành phần độc lập (Components) và sử dụng cơ chế Virtual DOM giúp cập nhật giao diện cực nhanh mà không cần tải lại toàn bộ trang.
*   **Vite:** Công cụ đóng gói mã nguồn (Build Tool) thế hệ mới, thay thế cho Webpack cũ, cung cấp tốc độ phản hồi cực nhanh nhờ sử dụng Native ESM trong môi trường lập trình và cơ chế Hot Module Replacement (HMR) tức thời.
*   **Axios:** Thư viện HTTP Client dựa trên Promise, được cấu hình tập trung bằng các Interceptors nhằm tự động chèn JWT Token vào Header của mọi request gửi lên server và bắt lỗi tập trung (như lỗi 401 Unauthorized để tự động đăng xuất).

## 1.3. Hệ quản trị Cơ sở dữ liệu
*   **Microsoft SQL Server:** Hệ quản trị cơ sở dữ liệu quan hệ (RDBMS) mạnh mẽ, bảo mật cao của Microsoft, quản lý dữ liệu hiệu quả và tương thích tối đa với Entity Framework Core. Dữ liệu văn bản dài như mô tả công việc hoặc giới thiệu công ty được cấu hình kiểu `NVARCHAR(MAX)` để lưu trữ định dạng mã HTML.

## 1.4. Xác thực và Phân quyền (Security)
*   **JWT (JSON Web Token):** Phương thức xác thực không trạng thái (Stateless). Khi đăng nhập thành công, Server sinh ra một chuỗi Token mã hóa chứa thông tin định danh và vai trò (Role Claims) của người dùng. Client lưu trữ token này vào `LocalStorage` để đính kèm vào header `Authorization: Bearer <Token>` trong các request tiếp theo.
*   **BCrypt:** Thuật toán mã hóa băm mật khẩu một chiều mạnh mẽ, tích hợp sẵn chuỗi muối tự động (Salt) chống lại các cuộc tấn công dò mật khẩu (Brute Force) hiệu quả.

---

# CHƯƠNG 3: HIỆN THỰC HÓA NGHIÊN CỨU

## 2.1. Mô tả bài toán nghiệp vụ
Quy trình nghiệp vụ cốt lõi của nền tảng ViệcLàmViệt được mô tả qua các bước sau:
1.  **Khởi tạo thông tin:** Người dùng đăng ký tài khoản và đăng nhập. Ứng viên cập nhật thông tin cá nhân và tải lên CV PDF. Nhà tuyển dụng hoàn thiện thông tin doanh nghiệp (Tên, quy mô, website, ảnh đại diện, ảnh bìa).
2.  **Đăng tin tuyển dụng:** Nhà tuyển dụng tạo tin đăng mới (chọn kỹ năng, địa điểm, nhập mức lương, mô tả, yêu cầu). Tin đăng sau khi tạo sẽ nằm trong hàng đợi ở trạng thái `Pending` (Chờ duyệt).
3.  **Kiểm duyệt tin:** Quản trị viên (Admin) xem xét tin chờ duyệt. Nếu hợp lệ, Admin phê duyệt tin chuyển sang trạng thái `Published`. Nếu không hợp lệ, Admin từ chối phê duyệt và phải nhập lý do từ chối để phản hồi lại cho Nhà tuyển dụng chỉnh sửa.
4.  **Tìm kiếm & Ứng tuyển:** Tin tuyển dụng ở trạng thái `Published` sẽ hiển thị công khai. Ứng viên có thể lọc công việc theo kỹ năng, địa điểm, mức lương và xem tỷ lệ tương thích kỹ năng với hồ sơ của mình. Ứng viên thực hiện Lưu việc làm yêu thích hoặc tiến hành Ứng tuyển bằng cách chọn CV đã tải lên.
5.  **Duyệt hồ sơ:** Nhà tuyển dụng xem danh sách hồ sơ ứng tuyển, xem hoặc tải trực tiếp file CV của ứng viên và cập nhật các trạng thái xử lý (Đã xem, Phỏng vấn, Từ chối, Nhận việc) để ứng viên theo dõi trong màn hình lịch sử ứng tuyển.

## 2.2. Yêu cầu chức năng chi tiết

### 2.2.1. Phân hệ Ứng viên (Candidate)
*   **Đăng ký/Đăng nhập:** Tạo tài khoản ứng viên, đăng nhập để nhận JWT Token.
*   **Quản lý Hồ sơ cá nhân:** Cập nhật thông tin chuyên môn, danh sách kỹ năng cá nhân (dạng Tag Chips), upload ảnh đại diện (có hiệu ứng camera hover) và tải lên/thiết lập tệp tin CV mặc định (PDF).
*   **Tìm kiếm & Lọc nâng cao:** Tìm kiếm theo từ khóa liên quan đến tiêu đề việc làm, tên công ty; lọc theo ngành nghề, địa điểm, cấp bậc, hình thức làm việc và mức lương tối thiểu.
*   **Lưu việc làm yêu thích (Bookmark):** Click chọn biểu tượng Trái tim đỏ để lưu công việc mong muốn vào DB và quản lý danh sách việc làm đã lưu.
*   **Ứng tuyển & Theo dõi:** Gửi CV ứng tuyển trực tiếp, xem lịch sử ứng tuyển kèm Badge trạng thái (Mới nộp, Đã xem, Phỏng vấn...) hiển thị thời gian thực.
*   **Độ tương thích kỹ năng:** Hệ thống tự động so khớp kỹ năng yêu cầu của tin tuyển dụng với kỹ năng trong hồ sơ ứng viên để hiển thị điểm tương thích %.

### 2.2.2. Phân hệ Nhà tuyển dụng (Employer)
*   **Quản lý doanh nghiệp:** Cập nhật hồ sơ công ty (Tên, quy mô nhân sự, mô tả giới thiệu dạng HTML, website) và upload Logo/Ảnh bìa.
*   **Đăng & Quản lý tin tuyển dụng:** Tạo tin đăng mới (hỗ trợ nhập tag kỹ năng trực quan và gán nhanh kỹ năng mới). Xem danh sách tin đã đăng phân biệt theo màu trạng thái (Active, Pending, Rejected).
*   **Chỉnh sửa & Xóa tin:** Có quyền sửa đổi tin tuyển dụng (tin sửa xong tự chuyển về trạng thái `Pending` để duyệt lại) hoặc xóa vĩnh viễn tin đăng.
*   **Duyệt hồ sơ ứng tuyển:** Xem thông tin ứng viên ứng tuyển, click để xem/tải trực tiếp file CV tĩnh từ server và cập nhật trạng thái ứng tuyển thông qua dropdown tiện lợi.

### 2.2.3. Phân hệ Quản trị viên (Admin)
*   **Giám sát hệ thống (Dashboard):** Xem các thẻ Bento thống kê tổng số việc làm, doanh nghiệp, CV, xem biểu đồ CSS phân bố ngành nghề và danh sách việc làm mới cập nhật.
*   **Hàng đợi kiểm duyệt:** Phê duyệt tin đăng tuyển hoặc từ chối duyệt kèm yêu cầu nhập lý do chi tiết.
*   **Cấu hình tin tuyển dụng nổi bật (HOT):** Bật/tắt thủ công thuộc tính `IsHot` để ghim công việc lên vị trí nổi bật nhất ở trang chủ.
*   **Quản trị danh mục ngành nghề (Category CRUD):** Thêm, sửa, xóa các ngành nghề kinh doanh trong hệ thống (chặn xóa nếu ngành nghề đó đang có tin tuyển dụng liên kết).

## 2.3. Mô hình cơ sở dữ liệu quan hệ (Database Diagram)

### 2.3.1. Mô tả sơ đồ thực thể liên kết (ERD) bằng chữ
*   Bảng **Users** lưu thông tin tài khoản chung (Email, PasswordHash, Role, CreatedAt). Bảng này có quan hệ 1-1 với bảng **SeekerProfiles** (thông qua khóa ngoại `UserId` là duy nhất) và quan hệ 1-1 với bảng **Companies** (thông qua khóa ngoại `UserId` là duy nhất).
*   Bảng **Companies** lưu thông tin chi tiết nhà tuyển dụng. Có quan hệ 1-N với bảng **JobPosts** (một doanh nghiệp đăng nhiều công việc, thông qua khóa ngoại `CompanyId`).
*   Bảng **SeekerProfiles** lưu hồ sơ chuyên môn của ứng viên. Có quan hệ 1-N với bảng **Resumes** (một ứng viên tải lên nhiều CV, thông qua khóa ngoại `SeekerProfileId`).
*   Bảng **Categories** (Ngành nghề) có quan hệ 1-N với bảng **JobPosts** (mỗi công việc thuộc về một ngành nghề nhất định, thông qua khóa ngoại `CategoryId`).
*   Bảng **JobPosts** có quan hệ 1-N với bảng **Applications** (một công việc nhận được nhiều đơn ứng tuyển, thông qua khóa ngoại `JobPostId`) và quan hệ 1-N với bảng **SavedJobs** (việc làm được lưu bởi nhiều ứng viên).
*   Bảng **Resumes** có quan hệ 1-N với bảng **Applications** (một CV được dùng để nộp cho nhiều công việc khác nhau).
*   Bảng **Skills** (Kỹ năng) có quan hệ Nhiều - Nhiều (N-N) với bảng **JobPosts** thông qua bảng liên kết trung gian **JobPostSkill** (gồm khóa ngoại `JobPostsId` và `SkillsId`).
*   Bảng **Locations** (Tỉnh thành) có quan hệ Nhiều - Nhiều (N-N) với bảng **JobPosts** thông qua bảng liên kết trung gian **JobPostLocation** (gồm khóa ngoại `JobPostsId` và `LocationsId`).
*   Bảng **SavedJobs** (Lưu việc làm) là bảng liên kết thể hiện mối quan hệ giữa **SeekerProfiles** và **JobPosts** (chứa khóa ngoại `SeekerProfileId` và `JobPostId`).

---

### 2.3.2. Mô tả cấu trúc chi tiết các bảng dữ liệu

#### 1. Bảng Users (Tài khoản người dùng)
*   `Id` (Uniqueidentifier, PK): Khóa chính dạng GUID.
*   `Email` (Nvarchar(256)): Email đăng nhập (Unique).
*   `PasswordHash` (Nvarchar(MAX)): Mật khẩu đã băm băm bằng BCrypt.
*   `Role` (Int): Quyền hạn (1 = Admin, 2 = Seeker, 3 = Employer).
*   `CreatedAt` (Datetime2): Thời gian khởi tạo tài khoản.

#### 2. Bảng SeekerProfiles (Thông tin ứng viên)
*   `Id` (Uniqueidentifier, PK): Khóa chính.
*   `UserId` (Uniqueidentifier, FK): Khóa ngoại trỏ đến bảng `Users` (1-1).
*   `FullName` (Nvarchar(256)): Họ và tên.
*   `Phone` (Nvarchar(20)): Số điện thoại liên hệ.
*   `Title` (Nvarchar(256)): Vị trí chuyên môn (Ví dụ: Senior .NET Developer).
*   `Experience` (Nvarchar(MAX)): Kinh nghiệm làm việc chi tiết.
*   `Education` (Nvarchar(MAX)): Học vấn.
*   `SkillsSummary` (Nvarchar(MAX)): Chuỗi danh sách kỹ năng phân tách bằng dấu phẩy.
*   `AvatarUrl` (Nvarchar(MAX)): Đường dẫn ảnh đại diện tương đối trên server.

#### 3. Bảng Companies (Thông tin doanh nghiệp)
*   `Id` (Uniqueidentifier, PK): Khóa chính.
*   `UserId` (Uniqueidentifier, FK): Khóa ngoại trỏ đến bảng `Users` (1-1).
*   `CompanyName` (Nvarchar(256)): Tên doanh nghiệp.
*   `LogoUrl` (Nvarchar(MAX)): Đường dẫn logo công ty trên server.
*   `CoverUrl` (Nvarchar(MAX)): Đường dẫn ảnh bìa công ty trên server.
*   `Website` (Nvarchar(256)): Địa chỉ website.
*   `Address` (Nvarchar(500)): Địa chỉ trụ sở chính.
*   `CompanySize` (Nvarchar(100)): Quy mô nhân viên (Ví dụ: 100 - 500 nhân viên).
*   `ShortDescription` (Nvarchar(500)): Giới thiệu ngắn về doanh nghiệp.
*   `Description` (Nvarchar(MAX)): Giới thiệu chi tiết doanh nghiệp (định dạng HTML).
*   `IsLocked` (Bit): Trạng thái khóa tài khoản của Admin (mặc định = false).

#### 4. Bảng Categories (Ngành nghề)
*   `Id` (Int, PK): Khóa chính tự tăng.
*   `Name` (Nvarchar(100)): Tên ngành nghề (Ví dụ: Công nghệ thông tin, Kế toán...).

#### 5. Bảng Skills (Kỹ năng)
*   `Id` (Int, PK): Khóa chính tự tăng.
*   `Name` (Nvarchar(100)): Tên kỹ năng (Ví dụ: C#, ReactJS, SQL Server...).

#### 6. Bảng Locations (Tỉnh thành)
*   `Id` (Int, PK): Khóa chính tự tăng.
*   `Name` (Nvarchar(100)): Tên tỉnh thành (Ví dụ: TP. Hồ Chí Minh, Hà Nội, Đà Nẵng...).

#### 7. Bảng JobPosts (Tin đăng tuyển dụng)
*   `Id` (Uniqueidentifier, PK): Khóa chính.
*   `CompanyId` (Uniqueidentifier, FK): Khóa ngoại trỏ đến bảng `Companies` (N-1).
*   `CategoryId` (Int, FK): Khóa ngoại trỏ đến bảng `Categories` (N-1).
*   `Title` (Nvarchar(256)): Tiêu đề công việc.
*   `Quantity` (Int): Số lượng cần tuyển.
*   `SalaryMin` (Decimal): Mức lương tối thiểu (null nếu thỏa thuận).
*   `SalaryMax` (Decimal): Mức lương tối đa (null nếu thỏa thuận).
*   `IsNegotiable` (Bit): Cờ thỏa thuận lương.
*   `JobLevel` (Int): Cấp bậc (Intern, Fresher, Junior, Middle, Senior, Manager).
*   `WorkType` (Int): Hình thức làm việc (FullTime, PartTime, Contract, Hybrid, Remote).
*   `Description` (Nvarchar(MAX)): Mô tả công việc (định dạng HTML).
*   `Requirements` (Nvarchar(MAX)): Yêu cầu công việc (định dạng HTML).
*   `Benefits` (Nvarchar(MAX)): Quyền lợi được hưởng (định dạng HTML).
*   `Status` (Int): Trạng thái tin đăng (0 = Pending, 1 = Published, 2 = Expired, 3 = Rejected).
*   `RejectReason` (Nvarchar(MAX)): Lý do Admin từ chối phê duyệt tin.
*   `IsHot` (Bit): Cờ đánh dấu việc làm nổi bật hiển thị ở trang chủ.
*   `CreatedAt` (Datetime2): Ngày đăng tin.
*   `ExpirationDate` (Datetime2): Hạn nộp hồ sơ.

#### 8. Bảng Resumes (Danh sách CV của ứng viên)
*   `Id` (Uniqueidentifier, PK): Khóa chính.
*   `SeekerProfileId` (Uniqueidentifier, FK): Khóa ngoại trỏ tới `SeekerProfiles`.
*   `ResumeName` (Nvarchar(256)): Tên gợi nhớ của CV.
*   `FileUrl` (Nvarchar(MAX)): Đường dẫn tương đối lưu tệp tin PDF trên server.
*   `IsDefault` (Bit): Đánh dấu CV mặc định để nộp nhanh.
*   `CreatedAt` (Datetime2): Thời điểm tải lên.

#### 9. Bảng Applications (Đơn ứng tuyển)
*   `Id` (Uniqueidentifier, PK): Khóa chính.
*   `JobPostId` (Uniqueidentifier, FK): Khóa ngoại trỏ tới `JobPosts`.
*   `ResumeId` (Uniqueidentifier, FK): Khóa ngoại trỏ tới `Resumes`.
*   `AppliedAt` (Datetime2): Ngày nộp đơn.
*   `Status` (Int): Trạng thái duyệt của Employer (0 = Applied, 1 = Reviewed, 2 = Contacted, 3 = Interviewing, 4 = Offered, 5 = Rejected).
*   `CoverLetter` (Nvarchar(MAX)): Thư xin việc ngắn của ứng viên.

#### 10. Bảng SavedJobs (Lưu việc làm)
*   `SeekerProfileId` (Uniqueidentifier, PK, FK): Khóa ngoại trỏ đến `SeekerProfiles`.
*   `JobPostId` (Uniqueidentifier, PK, FK): Khóa ngoại trỏ đến `JobPosts`.
*   `SavedAt` (Datetime2): Ngày thực hiện lưu.

---

## 2.4. Lược đồ Use Case hệ thống (Mô tả bằng chữ)

### 2.4.1. Tác nhân (Actors)
*   **Ứng viên (Candidate/Seeker):** Người tìm kiếm việc làm, quản lý hồ sơ và CV cá nhân.
*   **Nhà tuyển dụng (Employer):** Đại diện doanh nghiệp đăng tin, chỉnh sửa và quản lý ứng tuyển.
*   **Quản trị viên (Admin):** Kiểm soát dữ liệu hệ thống, xét duyệt tin đăng và giám sát số liệu.

### 2.4.2. Danh sách Use Cases theo Tác nhân

#### 1. Use Cases dành cho Ứng viên:
*   *Đăng ký & Đăng nhập:* Đăng nhập hệ thống để thực hiện các quyền hạn của Seeker.
*   *Quản lý Hồ sơ:* Thay đổi thông tin cá nhân, cập nhật kỹ năng chuyên môn.
*   *Quản lý ảnh đại diện & CV:* Upload file CV (.pdf) và ảnh thẻ đại diện cá nhân lên máy chủ.
*   *Tìm kiếm & Lọc việc làm:* Tra cứu các công việc đang tuyển dụng theo nhiều bộ lọc khác nhau.
*   *Xem chi tiết việc làm:* Đọc thông tin mô tả, quyền lợi, yêu cầu và xem điểm tương thích kỹ năng.
*   *Lưu việc làm:* Đánh dấu công việc yêu thích và xem lại danh sách trong quản lý việc làm đã lưu.
*   *Ứng tuyển việc làm:* Gửi CV đính kèm cùng thư xin việc để ứng tuyển vào một vị trí cụ thể.
*   *Theo dõi trạng thái ứng tuyển:* Xem tiến trình nhà tuyển dụng phản hồi đơn nộp của mình.

#### 2. Use Cases dành cho Nhà tuyển dụng:
*   *Đăng ký thông tin doanh nghiệp:* Điền thông tin mô tả công ty, cập nhật logo & ảnh bìa.
*   *Đăng tin tuyển dụng:* Soạn thảo và gửi tin tuyển dụng mới lên hệ thống chờ Admin duyệt.
*   *Quản lý tin đăng:* Xem trạng thái các tin đã đăng, tiến hành chỉnh sửa nội dung hoặc xóa tin tuyển dụng.
*   *Quản lý ứng viên:* Xem danh sách ứng viên nộp hồ sơ ứng tuyển, tải CV và cập nhật trạng thái duyệt (nhận việc, phỏng vấn, từ chối...).

#### 3. Use Cases dành cho Quản trị viên (Admin):
*   *Đăng nhập Admin:* Truy cập vào khu vực quản trị đặc quyền.
*   *Giám sát hệ thống:* Theo dõi tổng quan số liệu thống kê việc làm, CV và cơ cấu ngành nghề tại Dashboard.
*   *Kiểm duyệt tin đăng:* Phê duyệt tin đăng mới lên trang chủ hoặc từ chối và ghi rõ lý do từ chối gửi về cho doanh nghiệp.
*   *Cấu hình tin HOT:* Ghim các tin tuyển dụng chất lượng lên mục nổi bật ở trang chủ.
*   *Quản trị ngành nghề:* Thực hiện thêm, sửa tên hoặc xóa các danh mục ngành nghề kinh doanh trong hệ thống.

---

## 2.5. Kiến trúc hệ thống
Hệ thống áp dụng mô hình kiến trúc **Client-Server tách biệt**:
1.  **Client Layer (ReactJS SPA):** Đóng vai trò là giao diện hiển thị và tương tác trực tiếp với người dùng. Client giao tiếp với Server hoàn toàn thông qua giao thức HTTP/HTTPS bằng cách gọi các RESTful API. Dữ liệu trao đổi định dạng JSON.
2.  **Server Layer (ASP.NET Core Web API):** Tiếp nhận request, xử lý logic nghiệp vụ và trả về response.
    *   *Routing & Controller:* Định tuyến các API endpoint phù hợp.
    *   *Application Services:* Xử lý nghiệp vụ logic chính.
    *   *Repository / Data Access (EF Core):* Giao tiếp truy vấn dữ liệu từ database.
3.  **Database Layer (SQL Server):** Lưu trữ dữ liệu lâu dài và có cấu trúc.
4.  **Static Files Store (Server Storage):** Lưu trữ vật lý các file ảnh đại diện, logo, cover và file CV định dạng PDF của ứng viên trong thư mục `wwwroot` của máy chủ Web.

---

# CHƯƠNG 4: KẾT QUẢ NGHIÊN CỨU

Hệ thống đã được thiết kế hoàn thiện giao diện bằng tone màu **Xanh Lục Bảo (Forest Green)** hiện đại và sang trọng, loại bỏ các dải màu gradient lòe loẹt, sử dụng bộ icon Lucide đồng nhất. Sau đây là mô tả giao diện và kết quả chức năng chính:

### 3.1. Giao diện Trang chủ (HomePage)
*   **Mô tả giao diện:**
    *   *Phần Hero:* Nằm ở đầu trang với tiêu đề thương hiệu **ViệcLàmViệt** nổi bật trên nền xám tối tối giản, đi kèm thanh tìm kiếm thông minh tích hợp biểu tượng tìm kiếm và bộ lọc nhanh địa điểm/ngành nghề.
    *   *Phần Thống kê nhanh:* Hiển thị 3 khối số liệu thống kê thực tế lấy trực tiếp từ database (Ví dụ: 12 Việc làm hoạt động, 5 Doanh nghiệp kết nối, 8 Lượt ứng tuyển) kèm các biểu tượng chỉ thị Lucide trực quan.
    *   *Phần Việc làm nổi bật (HOT):* Lưới hiển thị các công việc được gắn cờ `HOT` từ Admin, sắp xếp đẹp mắt với các thẻ card bo góc mềm mại, đổ bóng nhẹ, viền mảnh chuyên nghiệp. Mỗi card hiển thị logo doanh nghiệp, mức lương, hạn nộp và huy hiệu `HOT` màu nổi bật.
    *   *Phần Việc làm mới nhất:* Danh sách việc làm mới cập nhật chia bố cục thành **2 cột song song**, giúp tối ưu không gian hiển thị trên màn hình lớn.
    *   *Phần Top Employers:* Hiển thị lưới logo của các doanh nghiệp liên kết lớn (FPT, Techcombank, Grab, Vinamilk...) đi kèm đếm số lượng tin tuyển dụng thực tế đang mở.
    *   *Phần Why Choose Us & Đăng ký bản tin:* Giới thiệu ngắn ưu thế nền tảng và ô đăng ký nhận tin bản tin việc làm ở cuối trang ngay trước Footer.
*   **Hướng dẫn chèn ảnh:** *(Chụp lại giao diện trang chủ ViệcLàmViệt hiển thị đầy đủ các phần Hero, việc làm 2 cột và Top Employers, lưu tên `homepage.png` và chèn vào đây)*.

### 3.2. Giao diện Trang danh sách và tìm kiếm việc làm (JobsPage)
*   **Mô tả giao diện:**
    *   *Thanh tìm kiếm hàng đầu:* Cho phép nhập từ khóa tìm kiếm nhanh.
    *   *Sidebar bộ lọc bên trái:* Bao gồm bộ lọc đa chiều (Ngành nghề, Địa điểm, Cấp bậc, Hình thức làm việc, Lọc mức lương tối thiểu thông qua ô nhập lương số thực tế).
    *   *Danh sách hiển thị bên phải:* Kết quả danh sách việc làm dạng hàng ngang dài (`variant="list"`), giúp hiển thị được nhiều thông tin chi tiết như mức lương, địa điểm làm việc, danh sách tag kỹ năng yêu cầu và nút Ứng tuyển nhanh.
*   **Hướng dẫn chèn ảnh:** *(Chụp lại giao diện trang JobsPage hiển thị thanh Sidebar bộ lọc bên trái và kết quả tìm việc làm bên phải, lưu tên `jobspage.png` và chèn vào đây)*.

### 3.3. Giao diện Trang chi tiết công việc và Ứng tuyển (JobDetailPage)
*   **Mô tả giao diện:**
    *   *Cột bên trái (Thông tin chính):* Hiển thị tiêu đề công việc lớn, tên công ty có link dẫn tới trang giới thiệu doanh nghiệp, nút trái tim Lưu việc làm và nút **Ứng tuyển ngay**. Phía dưới là mô tả chi tiết công việc, yêu cầu ứng viên và quyền lợi được hiển thị phân chia theo đoạn văn và danh sách gạch đầu dòng rõ ràng (nhờ bộ helper tự động format text sang HTML).
    *   *Cột bên phải (Sidebar thông tin nhanh & Đo độ tương thích):*
        *   Thanh đo độ tương thích kỹ năng (%) so khớp trực tiếp kỹ năng trong hồ sơ ứng viên với kỹ năng công việc yêu cầu.
        *   Khối thông tin nhanh: Mức lương, cấp bậc, hình thức, hạn nộp, quy mô nhân sự và website công ty.
    *   *Modal Ứng tuyển nhanh:* Khi click "Ứng tuyển ngay", hiển thị cửa sổ Modal cho phép ứng viên chọn nhanh một CV đã tải lên trong tài khoản hoặc kéo thả tệp CV mới để nộp trực tiếp.
*   **Hướng dẫn chèn ảnh:** *(Chụp lại giao diện trang chi tiết việc làm gồm thanh đo tương thích kỹ năng và cửa sổ Modal chọn CV ứng tuyển, lưu tên `jobdetail.png` và chèn vào đây)*.

### 3.4. Giao diện Trang quản lý CV ứng viên (ProfilePage)
*   **Mô tả giao diện:**
    *   *Khối Avatar:* Ảnh tròn đại diện của ứng viên có đính kèm huy hiệu vai trò ở góc dưới. Khi di chuột vào hiển thị overlay đen mờ "Thay đổi ảnh", click vào sẽ chọn file ảnh và tự động upload lên server kèm vòng xoay loading.
    *   *Khối Hồ sơ chuyên môn:* Form cập nhật Họ tên, SĐT, Vị trí mong muốn, Kinh nghiệm, Học vấn và ô nhập Tag kỹ năng (tag chips).
    *   *Khối Quản lý CV:* Khu vực kéo thả file CV (.pdf) lên server. Danh sách các CV đã tải lên hiển thị dưới dạng bảng, có nút chọn CV làm mặc định và nút xóa CV (biểu tượng Thùng rác đỏ).
*   **Hướng dẫn chèn ảnh:** *(Chụp lại màn hình trang cá nhân của ứng viên bao gồm phần tải ảnh đại diện và bảng quản lý danh sách file CV, lưu tên `profilepage.png` và chèn vào đây)*.

### 3.5. Giao diện Việc làm đã lưu (SavedJobs)
*   **Mô tả giao diện:**
    *   Màn hình hiển thị danh sách các công việc ứng viên đã click Lưu (Bookmark hình trái tim). Dữ liệu được truy vấn trực tiếp từ bảng `SavedJobs` ở Backend Database.
    *   Ứng viên có thể xem chi tiết nhanh các công việc này hoặc click hủy lưu (bỏ chọn trái tim) để xóa nhanh khỏi danh sách yêu thích trực tiếp tại màn hình này.
*   **Hướng dẫn chèn ảnh:** *(Chụp lại màn hình trang việc làm đã lưu hiển thị danh sách các card việc làm yêu thích của ứng viên, lưu tên `savedjobs.png` và chèn vào đây)*.

### 3.6. Bảng điều khiển nhà tuyển dụng (EmployerDashboard)
*   **Mô tả giao diện:**
    *   *Khối Thống kê:* Panel bento hiển thị 3 thẻ số liệu lớn (Việc làm đã đăng, Hồ sơ chờ duyệt, Hồ sơ mới nhận) kèm icon Lucide.
    *   *Tab Tin tuyển dụng đã đăng:* Danh sách các tin tuyển dụng do doanh nghiệp đăng tải, phân biệt rõ trạng thái (Published - viền xanh, Pending - viền vàng, Rejected - viền đỏ). Hiển thị cụm nút hành động nhanh: Chi tiết, Sửa (Icon Edit xanh), và Xóa (Icon Trash đỏ có xác nhận).
    *   *Tab Quản lý đơn ứng tuyển:* Bảng danh sách ứng viên nộp hồ sơ, hiển thị thông tin ứng viên, ảnh đại diện, file CV kèm link tải trực tiếp, và dropdown đổi trạng thái ứng tuyển (Applied -> Offered -> Rejected) sử dụng các badge màu tinh tế.
    *   *Tab Thông tin doanh nghiệp:* Form tùy chỉnh thông tin công ty, nơi tải lên ảnh logo vuông và ảnh cover chữ nhật của doanh nghiệp.
*   **Hướng dẫn chèn ảnh:** *(Chụp màn hình trang Dashboard nhà tuyển dụng hiển thị danh sách các bài đăng kèm cụm nút Sửa/Xóa và tab duyệt hồ sơ ứng viên, lưu tên `employerdashboard.png` và chèn vào đây)*.

### 3.7. Bảng điều khiển Quản trị viên (AdminDashboard)
*   **Mô tả giao diện:**
    *   *Tab Giám sát hệ thống (Dashboard):* (Tab mặc định) Gồm các thẻ Bento thống kê tổng số việc làm, doanh nghiệp, CV ứng viên. Phía dưới là danh sách tin đăng mới nhất và biểu đồ phân bổ ngành nghề (vẽ bằng các thanh progress bar CSS chuyên nghiệp).
    *   *Tab Phê duyệt tin:* Hàng đợi chứa các bài viết chờ duyệt. Admin click Duyệt (tin chuyển sang `Published`) hoặc Từ chối (hiển thị popup bắt buộc nhập lý do từ chối trước khi lưu).
    *   *Tab Cấu hình tin HOT:* Danh sách việc làm kèm công tắc Toggle bật/tắt cờ `IsHot` mượt mà để ghim tin lên trang chủ.
    *   *Tab Quản lý ngành nghề:* Danh sách ngành nghề kèm nút Thêm ngành nghề mới, sửa tên và xóa ngành nghề.
*   **Hướng dẫn chèn ảnh:** *(Chụp lại màn hình trang Admin Dashboard hiển thị tab giám sát hệ thống với các thẻ số liệu và biểu đồ ngành nghề bằng CSS, lưu tên `admindashboard.png` và chèn vào đây)*.

---

# CHƯƠNG 5: KẾT LUẬN VÀ HƯỚNG PHÁT TRIỂN

### 1. Kết luận và Kết quả đạt được
Qua quá trình thực hiện đồ án chuyên đề ASP.NET, đề tài **ViệcLàmViệt** đã hoàn thành 100% mục tiêu đề ra:
*   **Về mặt kỹ thuật:** Hiện thực hóa thành công mô hình Client-Server hiện đại, phân tách rõ ràng backend API .NET 8 và frontend ReactJS. Hệ thống chạy ổn định, tối ưu hóa các câu truy vấn thông qua EF Core, bảo mật và phân quyền chặt chẽ bằng JWT Token và băm mật khẩu `BCrypt`.
*   **Về mặt sản phẩm:** Thiết kế giao diện hiện đại với tone màu Xanh Lục Bảo chuyên nghiệp và tối giản. Cung cấp đầy đủ các tính năng nâng cao hỗ trợ tối đa cho Ứng viên (upload CV/Avatar, so khớp kỹ năng %, lưu việc làm), Nhà tuyển dụng (CRUD tin đăng, duyệt ứng tuyển, tùy chỉnh hồ sơ doanh nghiệp) và Admin (giám sát Dashboard, duyệt tin, CRUD ngành nghề).
*   **Về mặt quản lý:** Dự án được quản lý chuyên nghiệp bằng Git, commit thường xuyên, có cấu hình container hóa Docker hoàn chỉnh và tài liệu hướng dẫn cài đặt cụ thể trong thư mục `setup` giúp dễ dàng triển khai.

### 2. Hạn chế của hệ thống
*   Hệ thống chưa hỗ trợ gửi email thông báo tự động cho ứng viên khi nhà tuyển dụng thay đổi trạng thái hồ sơ.
*   Chưa có tính năng chat trực tuyến thời gian thực giữa nhà tuyển dụng và ứng viên để trao đổi trực tiếp.

### 3. Hướng phát triển trong tương lai
*   **Tích hợp AI:** Sử dụng thuật toán học máy để tự động gợi ý việc làm phù hợp cho ứng viên dựa trên kinh nghiệm và hành vi tìm kiếm.
*   **Tính năng Real-time Chat:** Tích hợp SignalR ở backend để phát triển kênh chat trực tiếp giữa Nhà tuyển dụng và Ứng viên.
*   **Hệ thống thông báo:** Tích hợp gửi Email / SMS thông báo tự động (qua Twilio hoặc SendGrid) khi có tin đăng được duyệt hoặc có ứng viên mới nộp hồ sơ.

---

# DANH MỤC TÀI LIỆU THAM KHẢO

1.  **Microsoft Docs**, *"ASP.NET Core Web API documentation"*, [Online]. Available: [https://docs.microsoft.com/en-us/aspnet/core/web-api/](https://docs.microsoft.com/en-us/aspnet/core/web-api/)
2.  **React Documentation**, *"React - A JavaScript library for building user interfaces"*, [Online]. Available: [https://react.dev/](https://react.dev/)
3.  **Entity Framework Core Docs**, *"EF Core Overview"*, [Online]. Available: [https://docs.microsoft.com/en-us/ef/core/](https://docs.microsoft.com/en-us/ef/core/)
4.  **JWT.io**, *"JSON Web Token Introduction"*, [Online]. Available: [https://jwt.io/introduction/](https://jwt.io/introduction/)
5.  **Andrew Lock**, *"ASP.NET Core in Action, Second Edition"*, Manning Publications, 2021.
6.  **Robin Wieruch**, *"The Road to React"*, CreateSpace Independent Publishing Platform, 2020.
7.  **IEEE Standard for Software Test Documentation**, *"IEEE Std 829-2008"*, IEEE, 2008.