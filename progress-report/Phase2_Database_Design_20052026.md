# Báo cáo Tiến độ - Giai đoạn 2: Thiết kế Cơ sở dữ liệu và Thực thể Core (Entities)
**Ngày báo cáo:** 20/05/2026  
**Người thực hiện:** Châu Nguyễn Trường An  

## 1. Công việc đã hoàn thành
*   **Thiết kế Database Schema:** 
    *   Thiết kế kiến trúc lưu trữ dữ liệu tập trung, phân rã các thông tin mở rộng của Người dùng thành `SeekerProfiles` và `Companies` (Quan hệ 1-1 với bảng `Users`) nhằm tối ưu tốc độ truy vấn auth.
    *   Thiết kế hệ thống Master Data gồm các danh mục: Ngành nghề (`Categories`), Kỹ năng (`Skills`), Tỉnh thành (`Locations`).
    *   Thiết lập mối quan hệ ứng tuyển thông qua thực thể `Applications` kết hợp lưu trữ file đính kèm (`Resumes`).
*   **Triển khai Mã nguồn (Domain Layer):**
    *   Tạo cấu trúc thư mục logic trong `JobPortal.Domain` chia tách rõ ràng giữa `Entities` và `Enums`.
    *   Viết mã nguồn C# định nghĩa toàn bộ 10 thực thể cốt lõi. Sử dụng cú pháp C# mới (File-scoped namespaces) để mã nguồn gọn gàng.
    *   Cấu hình đầy đủ các thực thể quan hệ ràng buộc khóa, tận dụng tính năng tự động tạo bảng trung gian Nhiều - Nhiều của EF Core đối với liên kết giữa Tin tuyển dụng với Kỹ năng/Địa điểm.

## 2. Giải pháp kỹ thuật áp dụng
*   Sử dụng kiểu dữ liệu `UNIQUEIDENTIFIER` (Guid) làm Khóa chính (`PK`) cho các bảng dữ liệu nghiệp vụ quan trọng thay vì kiểu `INT` tăng tự động, giúp bảo mật định danh tài xế/tin tuyển dụng trên URL và dễ dàng mở rộng khi chia tách cơ sở dữ liệu (Sharding) sau này.
*   Dữ liệu Mô tả, Yêu cầu, Quyền lợi được chỉ định kiểu `NVARCHAR(MAX)` nhằm hỗ trợ lưu trữ văn bản định dạng phong phú (Rich Text/HTML) từ trình soạn thảo phía Frontend.

## 3. Kế hoạch Giai đoạn tiếp theo (Giai đoạn 3)
*   Di chuyển sang tầng `JobPortal.Infrastructure` để hiện thực hóa Database trên SQL Server.
*   Viết file `JobPortalDbContext` và cấu hình chi tiết các ràng buộc bằng Fluent API (khóa ngoại, chỉ mục unique, độ dài chuỗi cố định).
*   Thực hiện câu lệnh `Add-Migration` và `Update-Database` đầu tiên để tạo lập cơ sở dữ liệu vật lý.