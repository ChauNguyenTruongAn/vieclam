# Báo cáo Tiến độ - Giai đoạn 1: Khởi tạo Hệ thống
**Ngày báo cáo:** 20/05/2026  
**Người thực hiện:** Châu Nguyễn Trường An  

## 1. Công việc đã hoàn thành
*   **Phân tích yêu cầu:** Chốt danh sách các tính năng cốt lõi cho MVP (Minimum Viable Product).
*   **Thiết kế kiến trúc thư mục:** Phân chia rõ ràng các thư mục tài liệu (`thesis`, `progress-report`) và thư mục mã nguồn (`src`).
*   **Setup Backend:** 
    *   Tạo thành công Solution `JobPortal` trên .NET 8.
    *   Cấu hình Clean Architecture với các project: `Domain`, `Application`, `Infrastructure`, và `API`.
*   **Setup Frontend:** 
    *   Khởi tạo project ReactJS bằng Vite + TypeScript.
    *   Cấu trúc thư mục theo tính năng (Feature-based) để dễ dàng chia layout cho 3 role: Candidate, Employer, Admin.

## 2. Các vấn đề gặp phải & Giải pháp
*   *Chưa phát sinh vấn đề kỹ thuật trong giai đoạn khởi tạo.* 

## 3. Kế hoạch Giai đoạn tiếp theo (Giai đoạn 2)
*   Phân tích và thiết kế Cơ sở dữ liệu (Database Schema / ERD).
*   Định nghĩa các Entity classes trong thư mục `Domain` của .NET.
*   Cấu hình Entity Framework Core và thực hiện lần Migration đầu tiên để tạo DB trên SQL Server.