using System;
using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

#pragma warning disable CA1814 // Prefer jagged arrays over multidimensional

namespace JobPortal.Infrastructure.Migrations
{
    /// <inheritdoc />
    public partial class UpdateSeedDataAndRelations : Migration
    {
        /// <inheritdoc />
        protected override void Up(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.InsertData(
                table: "Categories",
                columns: new[] { "Id", "Name" },
                values: new object[,]
                {
                    { 6, "Thiết kế đồ họa / UI-UX" },
                    { 7, "Dịch vụ khách hàng / CSKH" },
                    { 8, "Ngân hàng / Tài chính" },
                    { 9, "Giáo dục / Đào tạo" },
                    { 10, "Logistics / Chuỗi cung ứng" }
                });

            migrationBuilder.InsertData(
                table: "Users",
                columns: new[] { "Id", "CreatedAt", "Email", "PasswordHash", "Role", "Status" },
                values: new object[,]
                {
                    { new Guid("22222222-2222-2222-2222-222222222226"), new DateTime(2026, 5, 21, 0, 0, 0, 0, DateTimeKind.Utc), "hr@techcombank.com.vn", "$2a$11$wK7A6fXN93vL7uX7m1Sze.mO6Pj12Wp8N3Zz9gRzFqZz5xM7m.Tqm", 3, 1 },
                    { new Guid("22222222-2222-2222-2222-222222222227"), new DateTime(2026, 5, 21, 0, 0, 0, 0, DateTimeKind.Utc), "recruitment@vinamilk.com.vn", "$2a$11$wK7A6fXN93vL7uX7m1Sze.mO6Pj12Wp8N3Zz9gRzFqZz5xM7m.Tqm", 3, 1 },
                    { new Guid("22222222-2222-2222-2222-222222222228"), new DateTime(2026, 5, 21, 0, 0, 0, 0, DateTimeKind.Utc), "careers@grab.com", "$2a$11$wK7A6fXN93vL7uX7m1Sze.mO6Pj12Wp8N3Zz9gRzFqZz5xM7m.Tqm", 3, 1 },
                    { new Guid("22222222-2222-2222-2222-222222222229"), new DateTime(2026, 5, 21, 0, 0, 0, 0, DateTimeKind.Utc), "jobs@vng.com.vn", "$2a$11$wK7A6fXN93vL7uX7m1Sze.mO6Pj12Wp8N3Zz9gRzFqZz5xM7m.Tqm", 3, 1 }
                });

            migrationBuilder.InsertData(
                table: "Companies",
                columns: new[] { "Id", "Address", "CompanyName", "CompanySize", "CoverUrl", "Description", "IsLocked", "IsVerified", "LogoUrl", "ShortDescription", "UserId", "Website" },
                values: new object[,]
                {
                    { new Guid("44444444-4444-4444-4444-444444444448"), "119 Trần Hưng Đạo, Quận Hoàn Kiếm, Hà Nội", "Techcombank", "5,000 - 10,000 nhân viên", "https://images.unsplash.com/photo-1559526324-4b87b5e36e44?w=1200&auto=format&fit=crop&q=80", "Techcombank là một trong những ngân hàng cổ phần lớn nhất Việt Nam và là một trong những ngân hàng hàng đầu ở Châu Á, dẫn đầu về cung cấp các giải pháp tài chính số hóa.", false, true, "https://upload.wikimedia.org/wikipedia/commons/e/e8/Techcombank_logo.svg", "Ngân hàng Thương mại Cổ phần Kỹ thương Việt Nam.", new Guid("22222222-2222-2222-2222-222222222226"), "https://techcombank.com" },
                    { new Guid("44444444-4444-4444-4444-444444444449"), "10 Tân Trào, Tân Phú, Quận 7, TP. Hồ Chí Minh", "Vinamilk", "5,000 - 10,000 nhân viên", "https://images.unsplash.com/photo-1527192491265-7e15c55b1ed2?w=1200&auto=format&fit=crop&q=80", "Vinamilk là doanh nghiệp sản xuất sữa hàng đầu Việt Nam. Nằm trong top 40 công ty sữa lớn nhất thế giới về doanh thu, thương hiệu Vinamilk được người tiêu dùng tin tưởng lựa chọn.", false, true, "https://upload.wikimedia.org/wikipedia/commons/2/29/Vinamilk_logo.svg", "Công ty Cổ phần Sữa Việt Nam - Dinh dưỡng vươn cao Việt Nam.", new Guid("22222222-2222-2222-2222-222222222227"), "https://vinamilk.com.vn" },
                    { new Guid("44444444-4444-4444-4444-444444444450"), "Tòa nhà Mapletree Business Centre, 1060 Nguyễn Văn Linh, Quận 7, TP. Hồ Chí Minh", "Grab Vietnam", "1,000 - 5,000 nhân viên", "https://images.unsplash.com/photo-1494959764136-6be9eb3c261e?w=1200&auto=format&fit=crop&q=80", "Grab là siêu ứng dụng hàng đầu Đông Nam Á cung cấp các dịch vụ thiết yếu hàng ngày bao gồm giao nhận, vận chuyển, giao đồ ăn và các dịch vụ tài chính số.", false, true, "https://freelogopng.com/images/all_img/1655829871grab-logo-png.png", "Siêu ứng dụng hàng đầu Đông Nam Á về giao nhận và di chuyển.", new Guid("22222222-2222-2222-2222-222222222228"), "https://grab.com/vn" },
                    { new Guid("44444444-4444-4444-4444-444444444451"), "Z06 Đường số 13, Phường Tân Thuận Đông, Quận 7, TP. Hồ Chí Minh", "VNG Corporation", "2,000 - 5,000 nhân viên", "https://images.unsplash.com/photo-1542751371-adc38448a05e?w=1200&auto=format&fit=crop&q=80", "Kiến tạo công nghệ và Phát triển con người. VNG là công ty Internet hàng đầu Việt Nam sở hữu Zalo, Zing MP3 và phát triển mảng game, dịch vụ điện toán đám mây toàn cầu.", false, true, "https://upload.wikimedia.org/wikipedia/commons/2/22/VNG_logo.svg", "Công ty công nghệ kỳ lân đầu tiên của Việt Nam.", new Guid("22222222-2222-2222-2222-222222222229"), "https://vng.com.vn" }
                });

            migrationBuilder.InsertData(
                table: "JobPosts",
                columns: new[] { "Id", "Benefits", "CategoryId", "CompanyId", "CreatedAt", "Description", "ExpirationDate", "IsHot", "IsNegotiable", "JobLevel", "Quantity", "Requirements", "SalaryMax", "SalaryMin", "Status", "Title", "WorkType" },
                values: new object[,]
                {
                    { new Guid("aaaaaaaa-6666-6666-6666-aaaaaaaaaaaa"), "Tháng lương 13-15 + thưởng doanh số không giới hạn. Lộ trình thăng tiến rõ ràng trong môi trường chuyên nghiệp.", 8, new Guid("44444444-4444-4444-4444-444444444448"), new DateTime(2026, 5, 19, 0, 0, 0, 0, DateTimeKind.Utc), "Quản lý danh mục khách hàng doanh nghiệp, thẩm định tín dụng và phát triển quan hệ đối tác kinh doanh.", new DateTime(2026, 6, 21, 0, 0, 0, 0, DateTimeKind.Utc), true, false, 2, 5, "Tốt nghiệp chuyên ngành Tài chính, Ngân hàng, Kinh tế. Kỹ năng phân tích báo cáo tài chính và giao tiếp xuất sắc.", 35000000m, 18000000m, 1, "Chuyên Viên Quan Hệ Khách Hàng Doanh Nghiệp (RM)", 0 },
                    { new Guid("aaaaaaaa-7777-7777-7777-aaaaaaaaaaaa"), "Môi trường làm việc thuộc top 1 nơi làm việc tốt nhất Việt Nam. Trợ cấp sữa, cơm trưa và BHXH đóng full lương.", 10, new Guid("44444444-4444-4444-4444-444444444449"), new DateTime(2026, 5, 18, 0, 0, 0, 0, DateTimeKind.Utc), "Giám sát chuỗi cung ứng sữa nguyên liệu và thành phẩm, tối ưu chi phí vận tải và quản trị kho vận.", new DateTime(2026, 7, 21, 0, 0, 0, 0, DateTimeKind.Utc), false, false, 2, 2, "Có kinh nghiệm 2 năm làm việc trong mảng Logistics hoặc SCM. Thành thạo tiếng Anh và Excel nâng cao.", 25000000m, 15000000m, 1, "Nhân Viên Quản Lý Chuỗi Cung Ứng (Logistics Specialist)", 0 },
                    { new Guid("aaaaaaaa-8888-8888-8888-aaaaaaaaaaaa"), "Môi trường làm việc thuộc top 1 nơi làm việc tốt nhất Việt Nam. Trợ cấp sữa, cơm trưa và BHXH đóng full lương.", 7, new Guid("44444444-4444-4444-4444-444444444450"), new DateTime(2026, 5, 18, 0, 0, 0, 0, DateTimeKind.Utc), "Giải quyết các khiếu nại, phản hồi của người", new DateTime(2026, 7, 21, 0, 0, 0, 0, DateTimeKind.Utc), false, false, 2, 3, "Có kinh nghiệm 2 năm làm việc trong mảng Logistics hoặc SCM. Thành thạo tiếng Anh và Excel nâng cao.", 16000000m, 10000000m, 1, "Customer Experience Specialist (Chăm sóc Khách hàng)", 0 },
                    { new Guid("aaaaaaaa-9999-9999-9999-aaaaaaaaaaaa"), "Được làm việc trong môi trường công nghệ hàng đầu Việt Nam. Thỏa sức sáng tạo với các dự án quy mô lớn. Hưởng lương tháng 13 và các phúc lợi hấp dẫn khác.", 4, new Guid("44444444-4444-4444-4444-444444444451"), new DateTime(2026, 5, 17, 0, 0, 0, 0, DateTimeKind.Utc), "Thiết kế giao diện cho các sản phẩm game và ứng dụng di động của VNG. Tham gia vào toàn bộ quy trình từ wireframe, mockup đến prototyping.", new DateTime(2026, 6, 21, 0, 0, 0, 0, DateTimeKind.Utc), false, false, 2, 1, "Kinh nghiệm 1-2 năm ở vị trí tương đương. Thành thạo Figma, Sketch, Adobe XD. Có portfolio thể hiện rõ phong cách thiết kế.", 20000000m, 12000000m, 1, "UI/UX Designer (Làm việc tại Quận 7)", 0 }
                });

            migrationBuilder.InsertData(
                table: "JobLocations",
                columns: new[] { "JobPostsId", "LocationsId" },
                values: new object[,]
                {
                    { new Guid("aaaaaaaa-6666-6666-6666-aaaaaaaaaaaa"), 2 },
                    { new Guid("aaaaaaaa-7777-7777-7777-aaaaaaaaaaaa"), 1 },
                    { new Guid("aaaaaaaa-8888-8888-8888-aaaaaaaaaaaa"), 1 },
                    { new Guid("aaaaaaaa-9999-9999-9999-aaaaaaaaaaaa"), 1 }
                });

            migrationBuilder.InsertData(
                table: "JobSkills",
                columns: new[] { "JobPostsId", "SkillsId" },
                values: new object[,]
                {
                    { new Guid("aaaaaaaa-6666-6666-6666-aaaaaaaaaaaa"), 10 },
                    { new Guid("aaaaaaaa-6666-6666-6666-aaaaaaaaaaaa"), 12 },
                    { new Guid("aaaaaaaa-7777-7777-7777-aaaaaaaaaaaa"), 13 },
                    { new Guid("aaaaaaaa-7777-7777-7777-aaaaaaaaaaaa"), 14 },
                    { new Guid("aaaaaaaa-8888-8888-8888-aaaaaaaaaaaa"), 12 },
                    { new Guid("aaaaaaaa-8888-8888-8888-aaaaaaaaaaaa"), 13 },
                    { new Guid("aaaaaaaa-9999-9999-9999-aaaaaaaaaaaa"), 2 },
                    { new Guid("aaaaaaaa-9999-9999-9999-aaaaaaaaaaaa"), 12 }
                });
        }

        /// <inheritdoc />
        protected override void Down(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DeleteData(
                table: "Categories",
                keyColumn: "Id",
                keyValue: 6);

            migrationBuilder.DeleteData(
                table: "Categories",
                keyColumn: "Id",
                keyValue: 9);

            migrationBuilder.DeleteData(
                table: "JobLocations",
                keyColumns: new[] { "JobPostsId", "LocationsId" },
                keyValues: new object[] { new Guid("aaaaaaaa-6666-6666-6666-aaaaaaaaaaaa"), 2 });

            migrationBuilder.DeleteData(
                table: "JobLocations",
                keyColumns: new[] { "JobPostsId", "LocationsId" },
                keyValues: new object[] { new Guid("aaaaaaaa-7777-7777-7777-aaaaaaaaaaaa"), 1 });

            migrationBuilder.DeleteData(
                table: "JobLocations",
                keyColumns: new[] { "JobPostsId", "LocationsId" },
                keyValues: new object[] { new Guid("aaaaaaaa-8888-8888-8888-aaaaaaaaaaaa"), 1 });

            migrationBuilder.DeleteData(
                table: "JobLocations",
                keyColumns: new[] { "JobPostsId", "LocationsId" },
                keyValues: new object[] { new Guid("aaaaaaaa-9999-9999-9999-aaaaaaaaaaaa"), 1 });

            migrationBuilder.DeleteData(
                table: "JobSkills",
                keyColumns: new[] { "JobPostsId", "SkillsId" },
                keyValues: new object[] { new Guid("aaaaaaaa-6666-6666-6666-aaaaaaaaaaaa"), 10 });

            migrationBuilder.DeleteData(
                table: "JobSkills",
                keyColumns: new[] { "JobPostsId", "SkillsId" },
                keyValues: new object[] { new Guid("aaaaaaaa-6666-6666-6666-aaaaaaaaaaaa"), 12 });

            migrationBuilder.DeleteData(
                table: "JobSkills",
                keyColumns: new[] { "JobPostsId", "SkillsId" },
                keyValues: new object[] { new Guid("aaaaaaaa-7777-7777-7777-aaaaaaaaaaaa"), 13 });

            migrationBuilder.DeleteData(
                table: "JobSkills",
                keyColumns: new[] { "JobPostsId", "SkillsId" },
                keyValues: new object[] { new Guid("aaaaaaaa-7777-7777-7777-aaaaaaaaaaaa"), 14 });

            migrationBuilder.DeleteData(
                table: "JobSkills",
                keyColumns: new[] { "JobPostsId", "SkillsId" },
                keyValues: new object[] { new Guid("aaaaaaaa-8888-8888-8888-aaaaaaaaaaaa"), 12 });

            migrationBuilder.DeleteData(
                table: "JobSkills",
                keyColumns: new[] { "JobPostsId", "SkillsId" },
                keyValues: new object[] { new Guid("aaaaaaaa-8888-8888-8888-aaaaaaaaaaaa"), 13 });

            migrationBuilder.DeleteData(
                table: "JobSkills",
                keyColumns: new[] { "JobPostsId", "SkillsId" },
                keyValues: new object[] { new Guid("aaaaaaaa-9999-9999-9999-aaaaaaaaaaaa"), 2 });

            migrationBuilder.DeleteData(
                table: "JobSkills",
                keyColumns: new[] { "JobPostsId", "SkillsId" },
                keyValues: new object[] { new Guid("aaaaaaaa-9999-9999-9999-aaaaaaaaaaaa"), 12 });

            migrationBuilder.DeleteData(
                table: "JobPosts",
                keyColumn: "Id",
                keyValue: new Guid("aaaaaaaa-6666-6666-6666-aaaaaaaaaaaa"));

            migrationBuilder.DeleteData(
                table: "JobPosts",
                keyColumn: "Id",
                keyValue: new Guid("aaaaaaaa-7777-7777-7777-aaaaaaaaaaaa"));

            migrationBuilder.DeleteData(
                table: "JobPosts",
                keyColumn: "Id",
                keyValue: new Guid("aaaaaaaa-8888-8888-8888-aaaaaaaaaaaa"));

            migrationBuilder.DeleteData(
                table: "JobPosts",
                keyColumn: "Id",
                keyValue: new Guid("aaaaaaaa-9999-9999-9999-aaaaaaaaaaaa"));

            migrationBuilder.DeleteData(
                table: "Categories",
                keyColumn: "Id",
                keyValue: 7);

            migrationBuilder.DeleteData(
                table: "Categories",
                keyColumn: "Id",
                keyValue: 8);

            migrationBuilder.DeleteData(
                table: "Categories",
                keyColumn: "Id",
                keyValue: 10);

            migrationBuilder.DeleteData(
                table: "Companies",
                keyColumn: "Id",
                keyValue: new Guid("44444444-4444-4444-4444-444444444448"));

            migrationBuilder.DeleteData(
                table: "Companies",
                keyColumn: "Id",
                keyValue: new Guid("44444444-4444-4444-4444-444444444449"));

            migrationBuilder.DeleteData(
                table: "Companies",
                keyColumn: "Id",
                keyValue: new Guid("44444444-4444-4444-4444-444444444450"));

            migrationBuilder.DeleteData(
                table: "Companies",
                keyColumn: "Id",
                keyValue: new Guid("44444444-4444-4444-4444-444444444451"));

            migrationBuilder.DeleteData(
                table: "Users",
                keyColumn: "Id",
                keyValue: new Guid("22222222-2222-2222-2222-222222222226"));

            migrationBuilder.DeleteData(
                table: "Users",
                keyColumn: "Id",
                keyValue: new Guid("22222222-2222-2222-2222-222222222227"));

            migrationBuilder.DeleteData(
                table: "Users",
                keyColumn: "Id",
                keyValue: new Guid("22222222-2222-2222-2222-222222222228"));

            migrationBuilder.DeleteData(
                table: "Users",
                keyColumn: "Id",
                keyValue: new Guid("22222222-2222-2222-2222-222222222229"));
        }
    }
}
