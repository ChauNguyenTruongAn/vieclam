using System;
using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

#pragma warning disable CA1814 // Prefer jagged arrays over multidimensional

namespace JobPortal.Infrastructure.Migrations
{
    /// <inheritdoc />
    public partial class SeedInitialMockData : Migration
    {
        /// <inheritdoc />
        protected override void Up(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.InsertData(
                table: "Users",
                columns: new[] { "Id", "CreatedAt", "Email", "PasswordHash", "Role", "Status" },
                values: new object[,]
                {
                    { new Guid("11111111-1111-1111-1111-111111111111"), new DateTime(2026, 5, 21, 8, 49, 13, 912, DateTimeKind.Utc).AddTicks(3234), "admin@jobportal.com", "$2a$11$wK7A6fXN93vL7uX7m1Sze.mO6Pj12Wp8N3Zz9gRzFqZz5xM7m.Tqm", 1, 1 },
                    { new Guid("22222222-2222-2222-2222-222222222222"), new DateTime(2026, 5, 21, 8, 49, 13, 912, DateTimeKind.Utc).AddTicks(3237), "hr@fpt.com", "$2a$11$wK7A6fXN93vL7uX7m1Sze.mO6Pj12Wp8N3Zz9gRzFqZz5xM7m.Tqm", 3, 1 },
                    { new Guid("33333333-3333-3333-3333-333333333333"), new DateTime(2026, 5, 21, 8, 49, 13, 912, DateTimeKind.Utc).AddTicks(3238), "an.nguyen@gmail.com", "$2a$11$wK7A6fXN93vL7uX7m1Sze.mO6Pj12Wp8N3Zz9gRzFqZz5xM7m.Tqm", 2, 1 }
                });

            migrationBuilder.InsertData(
                table: "Companies",
                columns: new[] { "Id", "Address", "CompanyName", "CompanySize", "CoverUrl", "Description", "IsVerified", "LogoUrl", "ShortDescription", "UserId", "Website" },
                values: new object[] { new Guid("44444444-4444-4444-4444-444444444444"), "Khu Công Nghệ Cao, Quận 9, TP. Hồ Chí Minh", "FPT Software", null, null, "Tập đoàn công nghệ và dịch vụ CNTT hàng đầu Việt Nam, môi trường làm việc toàn cầu toàn diện.", false, "https://img.vietnamworks.com/pictureprofile/vnw/logo_fpt_software.png", null, new Guid("22222222-2222-2222-2222-222222222222"), "https://fpt-software.com" });

            migrationBuilder.InsertData(
                table: "JobPosts",
                columns: new[] { "Id", "Benefits", "CategoryId", "CompanyId", "CreatedAt", "Description", "ExpirationDate", "IsNegotiable", "JobLevel", "Quantity", "Requirements", "SalaryMax", "SalaryMin", "Status", "Title", "WorkType" },
                values: new object[,]
                {
                    { new Guid("aaaaaaaa-1111-1111-1111-aaaaaaaaaaaa"), "Mức lương cạnh tranh, thưởng tháng 13 + thưởng hiệu quả dự án. Bảo hiểm FPT Care cao cấp dành riêng cho nhân viên.", 1, new Guid("44444444-4444-4444-4444-444444444444"), new DateTime(2026, 5, 19, 8, 49, 13, 912, DateTimeKind.Utc).AddTicks(3297), "Phát triển các mô-đun dịch vụ RESTful API, tối ưu truy vấn SQL Server cho hệ thống Core Banking.", new DateTime(2026, 6, 21, 8, 49, 13, 912, DateTimeKind.Utc).AddTicks(3302), false, 2, 3, "Có ít nhất 1-2 năm kinh nghiệm làm việc thực tế với ASP.NET Core, C#, EF Core. Nắm chắc kiến trúc OOP.", 30000000m, 15000000m, 1, "Chuyên Viên Phát Triển Hệ Thống Backend .NET Core", 0 },
                    { new Guid("bbbbbbbb-2222-2222-2222-bbbbbbbbbbbb"), "Làm việc theo mô hình Hybrid linh hoạt 2 ngày tại văn phòng. Cơ hội đi Onsite làm việc trực tiếp tại thị trường Nhật Bản.", 1, new Guid("44444444-4444-4444-4444-444444444444"), new DateTime(2026, 5, 20, 8, 49, 13, 912, DateTimeKind.Utc).AddTicks(3310), "Xây dựng các Dashboard quản trị hệ thống phức tạp, tối ưu hóa tốc độ tải trang Core Web Vitals cho đối tác nước ngoài.", new DateTime(2026, 6, 21, 8, 49, 13, 912, DateTimeKind.Utc).AddTicks(3311), false, 3, 2, "Thành thạo JavaScript/TypeScript, có kinh nghiệm sâu sắc về ReactJS (Hooks, Redux/Context API). Biết Tailwind là điểm cộng.", 35000000m, 18000000m, 1, "Frontend Developer (ReactJS / Tailwind CSS)", 3 },
                    { new Guid("cccccccc-3333-3333-3333-cccccccccccc"), "Mức lương thỏa thuận kịch trần theo năng lực thực tế. Thưởng cổ phiếu ESOP và trợ cấp thiết bị làm việc Macbook Pro.", 3, new Guid("44444444-4444-4444-4444-444444444444"), new DateTime(2026, 5, 21, 8, 49, 13, 912, DateTimeKind.Utc).AddTicks(3316), "Thiết kế kiến trúc hệ thống Microservices, thiết lập đường ống CI/CD tự động hóa hạ tầng đám mây AWS.", new DateTime(2026, 6, 5, 8, 49, 13, 912, DateTimeKind.Utc).AddTicks(3316), true, 4, 1, "Có kinh nghiệm sâu với Docker, Kubernetes, Jenkins hoặc GitHub Actions. Sở hữu chứng chỉ AWS là lợi thế lớn.", null, null, 0, "[Hỏa Tốc] Cloud DevOps Engineer (AWS / Docker)", 0 }
                });
        }

        /// <inheritdoc />
        protected override void Down(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DeleteData(
                table: "JobPosts",
                keyColumn: "Id",
                keyValue: new Guid("aaaaaaaa-1111-1111-1111-aaaaaaaaaaaa"));

            migrationBuilder.DeleteData(
                table: "JobPosts",
                keyColumn: "Id",
                keyValue: new Guid("bbbbbbbb-2222-2222-2222-bbbbbbbbbbbb"));

            migrationBuilder.DeleteData(
                table: "JobPosts",
                keyColumn: "Id",
                keyValue: new Guid("cccccccc-3333-3333-3333-cccccccccccc"));

            migrationBuilder.DeleteData(
                table: "Users",
                keyColumn: "Id",
                keyValue: new Guid("11111111-1111-1111-1111-111111111111"));

            migrationBuilder.DeleteData(
                table: "Users",
                keyColumn: "Id",
                keyValue: new Guid("33333333-3333-3333-3333-333333333333"));

            migrationBuilder.DeleteData(
                table: "Companies",
                keyColumn: "Id",
                keyValue: new Guid("44444444-4444-4444-4444-444444444444"));

            migrationBuilder.DeleteData(
                table: "Users",
                keyColumn: "Id",
                keyValue: new Guid("22222222-2222-2222-2222-222222222222"));
        }
    }
}
