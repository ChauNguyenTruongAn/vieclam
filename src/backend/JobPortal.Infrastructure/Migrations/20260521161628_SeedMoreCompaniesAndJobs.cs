using System;
using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

#pragma warning disable CA1814 // Prefer jagged arrays over multidimensional

namespace JobPortal.Infrastructure.Migrations
{
    /// <inheritdoc />
    public partial class SeedMoreCompaniesAndJobs : Migration
    {
        /// <inheritdoc />
        protected override void Up(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.UpdateData(
                table: "Companies",
                keyColumn: "Id",
                keyValue: new Guid("44444444-4444-4444-4444-444444444444"),
                columns: new[] { "CompanySize", "Description", "IsVerified", "ShortDescription" },
                values: new object[] { "10,000+ nhân viên", "Tập đoàn công nghệ và dịch vụ CNTT hàng đầu Việt Nam, cung cấp giải pháp chuyển đổi số toàn diện cho các đối tác toàn cầu.", true, "Tập đoàn công nghệ hàng đầu, tiên phong trong chuyển đổi số toàn cầu." });

            migrationBuilder.InsertData(
                table: "JobLocations",
                columns: new[] { "JobPostsId", "LocationsId" },
                values: new object[,]
                {
                    { new Guid("aaaaaaaa-1111-1111-1111-aaaaaaaaaaaa"), 1 },
                    { new Guid("aaaaaaaa-1111-1111-1111-aaaaaaaaaaaa"), 2 },
                    { new Guid("bbbbbbbb-2222-2222-2222-bbbbbbbbbbbb"), 1 },
                    { new Guid("bbbbbbbb-2222-2222-2222-bbbbbbbbbbbb"), 5 },
                    { new Guid("cccccccc-3333-3333-3333-cccccccccccc"), 1 }
                });

            migrationBuilder.UpdateData(
                table: "JobPosts",
                keyColumn: "Id",
                keyValue: new Guid("aaaaaaaa-1111-1111-1111-aaaaaaaaaaaa"),
                columns: new[] { "CreatedAt", "ExpirationDate" },
                values: new object[] { new DateTime(2026, 5, 19, 0, 0, 0, 0, DateTimeKind.Utc), new DateTime(2026, 6, 21, 0, 0, 0, 0, DateTimeKind.Utc) });

            migrationBuilder.UpdateData(
                table: "JobPosts",
                keyColumn: "Id",
                keyValue: new Guid("bbbbbbbb-2222-2222-2222-bbbbbbbbbbbb"),
                columns: new[] { "CreatedAt", "ExpirationDate" },
                values: new object[] { new DateTime(2026, 5, 20, 0, 0, 0, 0, DateTimeKind.Utc), new DateTime(2026, 6, 21, 0, 0, 0, 0, DateTimeKind.Utc) });

            migrationBuilder.UpdateData(
                table: "JobPosts",
                keyColumn: "Id",
                keyValue: new Guid("cccccccc-3333-3333-3333-cccccccccccc"),
                columns: new[] { "CategoryId", "CreatedAt", "ExpirationDate" },
                values: new object[] { 1, new DateTime(2026, 5, 21, 0, 0, 0, 0, DateTimeKind.Utc), new DateTime(2026, 6, 5, 0, 0, 0, 0, DateTimeKind.Utc) });

            migrationBuilder.InsertData(
                table: "JobSkills",
                columns: new[] { "JobPostsId", "SkillsId" },
                values: new object[,]
                {
                    { new Guid("aaaaaaaa-1111-1111-1111-aaaaaaaaaaaa"), 1 },
                    { new Guid("aaaaaaaa-1111-1111-1111-aaaaaaaaaaaa"), 3 },
                    { new Guid("aaaaaaaa-1111-1111-1111-aaaaaaaaaaaa"), 6 },
                    { new Guid("bbbbbbbb-2222-2222-2222-bbbbbbbbbbbb"), 2 },
                    { new Guid("cccccccc-3333-3333-3333-cccccccccccc"), 6 }
                });

            migrationBuilder.InsertData(
                table: "Skills",
                columns: new[] { "Id", "Name" },
                values: new object[,]
                {
                    { 7, "Content Writing" },
                    { 8, "SEO Marketing" },
                    { 9, "Corporate Finance" },
                    { 10, "Negotiation & Sales" },
                    { 11, "Recruitment" },
                    { 12, "Communication" },
                    { 13, "English" },
                    { 14, "Excel" }
                });

            migrationBuilder.UpdateData(
                table: "Users",
                keyColumn: "Id",
                keyValue: new Guid("11111111-1111-1111-1111-111111111111"),
                column: "CreatedAt",
                value: new DateTime(2026, 5, 21, 0, 0, 0, 0, DateTimeKind.Utc));

            migrationBuilder.UpdateData(
                table: "Users",
                keyColumn: "Id",
                keyValue: new Guid("22222222-2222-2222-2222-222222222222"),
                column: "CreatedAt",
                value: new DateTime(2026, 5, 21, 0, 0, 0, 0, DateTimeKind.Utc));

            migrationBuilder.UpdateData(
                table: "Users",
                keyColumn: "Id",
                keyValue: new Guid("33333333-3333-3333-3333-333333333333"),
                column: "CreatedAt",
                value: new DateTime(2026, 5, 21, 0, 0, 0, 0, DateTimeKind.Utc));

            migrationBuilder.InsertData(
                table: "Users",
                columns: new[] { "Id", "CreatedAt", "Email", "PasswordHash", "Role", "Status" },
                values: new object[,]
                {
                    { new Guid("22222222-2222-2222-2222-222222222223"), new DateTime(2026, 5, 21, 0, 0, 0, 0, DateTimeKind.Utc), "hr@vingroup.net", "$2a$11$wK7A6fXN93vL7uX7m1Sze.mO6Pj12Wp8N3Zz9gRzFqZz5xM7m.Tqm", 3, 1 },
                    { new Guid("22222222-2222-2222-2222-222222222224"), new DateTime(2026, 5, 21, 0, 0, 0, 0, DateTimeKind.Utc), "hr@shopee.vn", "$2a$11$wK7A6fXN93vL7uX7m1Sze.mO6Pj12Wp8N3Zz9gRzFqZz5xM7m.Tqm", 3, 1 },
                    { new Guid("22222222-2222-2222-2222-222222222225"), new DateTime(2026, 5, 21, 0, 0, 0, 0, DateTimeKind.Utc), "hr@ey.com", "$2a$11$wK7A6fXN93vL7uX7m1Sze.mO6Pj12Wp8N3Zz9gRzFqZz5xM7m.Tqm", 3, 1 }
                });

            migrationBuilder.InsertData(
                table: "Companies",
                columns: new[] { "Id", "Address", "CompanyName", "CompanySize", "CoverUrl", "Description", "IsVerified", "LogoUrl", "ShortDescription", "UserId", "Website" },
                values: new object[,]
                {
                    { new Guid("44444444-4444-4444-4444-444444444445"), "Số 7 Đường Bằng Lăng 1, KĐT Vinhomes Riverside, Long Biên, Hà Nội", "Vingroup", "10,000+ nhân viên", "https://images.unsplash.com/photo-1579546929518-9e396f3cc809?w=1200&auto=format&fit=crop&q=80", "Vingroup là một trong những tập đoàn kinh tế tư nhân đa ngành lớn nhất Châu Á, tập trung phát triển với 3 nhóm hoạt động trọng tâm: Công nghệ – Công nghiệp, Thương mại Dịch vụ, Thiện nguyện Xã hội.", true, "https://img.vietnamworks.com/pictureprofile/vnw/logo_vingroup.png", "Tập đoàn kinh tế tư nhân đa ngành hàng đầu Việt Nam.", new Guid("22222222-2222-2222-2222-222222222223"), "https://vingroup.net" },
                    { new Guid("44444444-4444-4444-4444-444444444446"), "Tòa nhà Saigon Centre Tower 2, 67 Lê Lợi, Bến Nghé, Quận 1, TP. Hồ Chí Minh", "Shopee Vietnam", "1,000 - 5,000 nhân viên", "https://images.unsplash.com/photo-1557683316-973673baf926?w=1200&auto=format&fit=crop&q=80", "Shopee là nền tảng thương mại điện tử hàng đầu tại Đông Nam Á và Đài Loan. Ra mắt năm 2015, Shopee mang đến trải nghiệm mua sắm trực tuyến dễ dàng, an toàn và nhanh chóng.", true, "https://logodownload.org/wp-content/uploads/2020/09/shopee-logo-1.png", "Nền tảng thương mại điện tử hàng đầu tại Đông Nam Á.", new Guid("22222222-2222-2222-2222-222222222224"), "https://shopee.vn" },
                    { new Guid("44444444-4444-4444-4444-444444444447"), "Tầng 8, Tòa nhà CornerStone, 16 Phan Chu Trinh, Hoàn Kiếm, Hà Nội", "Ernst & Young Vietnam (EY)", "1,000 - 2,000 nhân viên", "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=1200&auto=format&fit=crop&q=80", "EY là tổ chức hàng đầu thế giới về dịch vụ kiểm toán, thuế, giao dịch tài chính và tư vấn, xây dựng niềm tin vào các thị trường vốn và nền kinh tế toàn cầu.", true, "https://logodownload.org/wp-content/uploads/2021/03/ey-ernst-young-logo-0.png", "Một trong bốn hãng kiểm toán lớn nhất thế giới (Big Four).", new Guid("22222222-2222-2222-2222-222222222225"), "https://www.ey.com/vi_vn" }
                });

            migrationBuilder.InsertData(
                table: "JobSkills",
                columns: new[] { "JobPostsId", "SkillsId" },
                values: new object[] { new Guid("bbbbbbbb-2222-2222-2222-bbbbbbbbbbbb"), 12 });

            migrationBuilder.InsertData(
                table: "JobPosts",
                columns: new[] { "Id", "Benefits", "CategoryId", "CompanyId", "CreatedAt", "Description", "ExpirationDate", "IsNegotiable", "JobLevel", "Quantity", "Requirements", "SalaryMax", "SalaryMin", "Status", "Title", "WorkType" },
                values: new object[,]
                {
                    { new Guid("aaaaaaaa-2222-2222-2222-aaaaaaaaaaaa"), "Hoa hồng hấp dẫn theo doanh số, thưởng nóng dự án. Nghỉ dưỡng hàng năm tại các cơ sở Vinpearl.", 5, new Guid("44444444-4444-4444-4444-444444444445"), new DateTime(2026, 5, 18, 0, 0, 0, 0, DateTimeKind.Utc), "Quản lý và điều hành đội ngũ kinh doanh dự án Vinhomes, hỗ trợ tư vấn khách hàng VIP, thúc đẩy doanh số bán hàng.", new DateTime(2026, 6, 21, 0, 0, 0, 0, DateTimeKind.Utc), false, 4, 5, "Tối thiểu 3 năm kinh nghiệm trong lĩnh vực Bất động sản, kỹ năng đàm phán thuyết phục tốt. Có khả năng chịu áp lực cao.", 50000000m, 20000000m, 1, "Trưởng Nhóm Kinh Doanh Bất Động Sản (Vinhomes)", 0 },
                    { new Guid("aaaaaaaa-3333-3333-3333-aaaaaaaaaaaa"), "Môi trường trẻ trung năng động. Trợ cấp ăn trưa, trà chiều miễn phí tại văn phòng Shopee.", 2, new Guid("44444444-4444-4444-4444-444444444446"), new DateTime(2026, 5, 17, 0, 0, 0, 0, DateTimeKind.Utc), "Nghiên cứu từ khóa, tối ưu hóa on-page/off-page cho website Shopee.vn, theo dõi hiệu quả traffic và thứ hạng công cụ tìm kiếm.", new DateTime(2026, 7, 21, 0, 0, 0, 0, DateTimeKind.Utc), false, 2, 2, "1-2 năm kinh nghiệm làm SEO chuyên sâu, sử dụng thành thạo Google Search Console, Ahrefs, Screaming Frog.", 22000000m, 12000000m, 1, "Chuyên Viên SEO Marketing - Thương Mại Điện Tử", 0 },
                    { new Guid("aaaaaaaa-4444-4444-4444-aaaaaaaaaaaa"), "Đào tạo bài bản theo tiêu chuẩn Big 4 toàn cầu. Cơ hội thăng tiến lên Kiểm toán viên chính sau 1-2 năm.", 3, new Guid("44444444-4444-4444-4444-444444444447"), new DateTime(2026, 5, 16, 0, 0, 0, 0, DateTimeKind.Utc), "Hỗ trợ kiểm toán viên chính thực hiện quy trình kiểm toán tại doanh nghiệp khách hàng, đối chiếu chứng từ sổ sách kế toán.", new DateTime(2026, 6, 21, 0, 0, 0, 0, DateTimeKind.Utc), true, 1, 10, "Sinh viên mới tốt nghiệp hoặc dưới 1 năm kinh nghiệm chuyên ngành Kế toán, Kiểm toán, Tài chính. Tiếng Anh tốt.", null, null, 1, "Trợ Lý Kiểm Toán (Audit Assistant)", 0 },
                    { new Guid("aaaaaaaa-5555-5555-5555-aaaaaaaaaaaa"), "Thời gian làm việc linh hoạt, 2 ngày hybrid. Bảo hiểm sức khỏe quốc tế.", 4, new Guid("44444444-4444-4444-4444-444444444446"), new DateTime(2026, 5, 20, 0, 0, 0, 0, DateTimeKind.Utc), "Lập kế hoạch tuyển dụng, tìm kiếm ứng viên qua các kênh, thực hiện phỏng vấn vòng sơ loại cho các vị trí non-tech.", new DateTime(2026, 6, 21, 0, 0, 0, 0, DateTimeKind.Utc), false, 2, 2, "Tối thiểu 1 năm kinh nghiệm tuyển dụng. Kỹ năng giao tiếp và tạo thiện cảm tốt. Ưu tiên ứng viên từng làm headhunter.", 25000000m, 15000000m, 1, "Chuyên Viên Tuyển Dụng (Recruitment Executive)", 3 }
                });

            migrationBuilder.InsertData(
                table: "JobLocations",
                columns: new[] { "JobPostsId", "LocationsId" },
                values: new object[,]
                {
                    { new Guid("aaaaaaaa-2222-2222-2222-aaaaaaaaaaaa"), 2 },
                    { new Guid("aaaaaaaa-3333-3333-3333-aaaaaaaaaaaa"), 1 },
                    { new Guid("aaaaaaaa-4444-4444-4444-aaaaaaaaaaaa"), 2 },
                    { new Guid("aaaaaaaa-5555-5555-5555-aaaaaaaaaaaa"), 1 }
                });

            migrationBuilder.InsertData(
                table: "JobSkills",
                columns: new[] { "JobPostsId", "SkillsId" },
                values: new object[,]
                {
                    { new Guid("aaaaaaaa-2222-2222-2222-aaaaaaaaaaaa"), 10 },
                    { new Guid("aaaaaaaa-2222-2222-2222-aaaaaaaaaaaa"), 12 },
                    { new Guid("aaaaaaaa-2222-2222-2222-aaaaaaaaaaaa"), 13 },
                    { new Guid("aaaaaaaa-3333-3333-3333-aaaaaaaaaaaa"), 7 },
                    { new Guid("aaaaaaaa-3333-3333-3333-aaaaaaaaaaaa"), 8 },
                    { new Guid("aaaaaaaa-3333-3333-3333-aaaaaaaaaaaa"), 13 },
                    { new Guid("aaaaaaaa-4444-4444-4444-aaaaaaaaaaaa"), 9 },
                    { new Guid("aaaaaaaa-4444-4444-4444-aaaaaaaaaaaa"), 13 },
                    { new Guid("aaaaaaaa-4444-4444-4444-aaaaaaaaaaaa"), 14 },
                    { new Guid("aaaaaaaa-5555-5555-5555-aaaaaaaaaaaa"), 11 },
                    { new Guid("aaaaaaaa-5555-5555-5555-aaaaaaaaaaaa"), 12 }
                });
        }

        /// <inheritdoc />
        protected override void Down(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DeleteData(
                table: "JobLocations",
                keyColumns: new[] { "JobPostsId", "LocationsId" },
                keyValues: new object[] { new Guid("aaaaaaaa-1111-1111-1111-aaaaaaaaaaaa"), 1 });

            migrationBuilder.DeleteData(
                table: "JobLocations",
                keyColumns: new[] { "JobPostsId", "LocationsId" },
                keyValues: new object[] { new Guid("aaaaaaaa-1111-1111-1111-aaaaaaaaaaaa"), 2 });

            migrationBuilder.DeleteData(
                table: "JobLocations",
                keyColumns: new[] { "JobPostsId", "LocationsId" },
                keyValues: new object[] { new Guid("aaaaaaaa-2222-2222-2222-aaaaaaaaaaaa"), 2 });

            migrationBuilder.DeleteData(
                table: "JobLocations",
                keyColumns: new[] { "JobPostsId", "LocationsId" },
                keyValues: new object[] { new Guid("aaaaaaaa-3333-3333-3333-aaaaaaaaaaaa"), 1 });

            migrationBuilder.DeleteData(
                table: "JobLocations",
                keyColumns: new[] { "JobPostsId", "LocationsId" },
                keyValues: new object[] { new Guid("aaaaaaaa-4444-4444-4444-aaaaaaaaaaaa"), 2 });

            migrationBuilder.DeleteData(
                table: "JobLocations",
                keyColumns: new[] { "JobPostsId", "LocationsId" },
                keyValues: new object[] { new Guid("aaaaaaaa-5555-5555-5555-aaaaaaaaaaaa"), 1 });

            migrationBuilder.DeleteData(
                table: "JobLocations",
                keyColumns: new[] { "JobPostsId", "LocationsId" },
                keyValues: new object[] { new Guid("bbbbbbbb-2222-2222-2222-bbbbbbbbbbbb"), 1 });

            migrationBuilder.DeleteData(
                table: "JobLocations",
                keyColumns: new[] { "JobPostsId", "LocationsId" },
                keyValues: new object[] { new Guid("bbbbbbbb-2222-2222-2222-bbbbbbbbbbbb"), 5 });

            migrationBuilder.DeleteData(
                table: "JobLocations",
                keyColumns: new[] { "JobPostsId", "LocationsId" },
                keyValues: new object[] { new Guid("cccccccc-3333-3333-3333-cccccccccccc"), 1 });

            migrationBuilder.DeleteData(
                table: "JobSkills",
                keyColumns: new[] { "JobPostsId", "SkillsId" },
                keyValues: new object[] { new Guid("aaaaaaaa-1111-1111-1111-aaaaaaaaaaaa"), 1 });

            migrationBuilder.DeleteData(
                table: "JobSkills",
                keyColumns: new[] { "JobPostsId", "SkillsId" },
                keyValues: new object[] { new Guid("aaaaaaaa-1111-1111-1111-aaaaaaaaaaaa"), 3 });

            migrationBuilder.DeleteData(
                table: "JobSkills",
                keyColumns: new[] { "JobPostsId", "SkillsId" },
                keyValues: new object[] { new Guid("aaaaaaaa-1111-1111-1111-aaaaaaaaaaaa"), 6 });

            migrationBuilder.DeleteData(
                table: "JobSkills",
                keyColumns: new[] { "JobPostsId", "SkillsId" },
                keyValues: new object[] { new Guid("aaaaaaaa-2222-2222-2222-aaaaaaaaaaaa"), 10 });

            migrationBuilder.DeleteData(
                table: "JobSkills",
                keyColumns: new[] { "JobPostsId", "SkillsId" },
                keyValues: new object[] { new Guid("aaaaaaaa-2222-2222-2222-aaaaaaaaaaaa"), 12 });

            migrationBuilder.DeleteData(
                table: "JobSkills",
                keyColumns: new[] { "JobPostsId", "SkillsId" },
                keyValues: new object[] { new Guid("aaaaaaaa-2222-2222-2222-aaaaaaaaaaaa"), 13 });

            migrationBuilder.DeleteData(
                table: "JobSkills",
                keyColumns: new[] { "JobPostsId", "SkillsId" },
                keyValues: new object[] { new Guid("aaaaaaaa-3333-3333-3333-aaaaaaaaaaaa"), 7 });

            migrationBuilder.DeleteData(
                table: "JobSkills",
                keyColumns: new[] { "JobPostsId", "SkillsId" },
                keyValues: new object[] { new Guid("aaaaaaaa-3333-3333-3333-aaaaaaaaaaaa"), 8 });

            migrationBuilder.DeleteData(
                table: "JobSkills",
                keyColumns: new[] { "JobPostsId", "SkillsId" },
                keyValues: new object[] { new Guid("aaaaaaaa-3333-3333-3333-aaaaaaaaaaaa"), 13 });

            migrationBuilder.DeleteData(
                table: "JobSkills",
                keyColumns: new[] { "JobPostsId", "SkillsId" },
                keyValues: new object[] { new Guid("aaaaaaaa-4444-4444-4444-aaaaaaaaaaaa"), 9 });

            migrationBuilder.DeleteData(
                table: "JobSkills",
                keyColumns: new[] { "JobPostsId", "SkillsId" },
                keyValues: new object[] { new Guid("aaaaaaaa-4444-4444-4444-aaaaaaaaaaaa"), 13 });

            migrationBuilder.DeleteData(
                table: "JobSkills",
                keyColumns: new[] { "JobPostsId", "SkillsId" },
                keyValues: new object[] { new Guid("aaaaaaaa-4444-4444-4444-aaaaaaaaaaaa"), 14 });

            migrationBuilder.DeleteData(
                table: "JobSkills",
                keyColumns: new[] { "JobPostsId", "SkillsId" },
                keyValues: new object[] { new Guid("aaaaaaaa-5555-5555-5555-aaaaaaaaaaaa"), 11 });

            migrationBuilder.DeleteData(
                table: "JobSkills",
                keyColumns: new[] { "JobPostsId", "SkillsId" },
                keyValues: new object[] { new Guid("aaaaaaaa-5555-5555-5555-aaaaaaaaaaaa"), 12 });

            migrationBuilder.DeleteData(
                table: "JobSkills",
                keyColumns: new[] { "JobPostsId", "SkillsId" },
                keyValues: new object[] { new Guid("bbbbbbbb-2222-2222-2222-bbbbbbbbbbbb"), 2 });

            migrationBuilder.DeleteData(
                table: "JobSkills",
                keyColumns: new[] { "JobPostsId", "SkillsId" },
                keyValues: new object[] { new Guid("bbbbbbbb-2222-2222-2222-bbbbbbbbbbbb"), 12 });

            migrationBuilder.DeleteData(
                table: "JobSkills",
                keyColumns: new[] { "JobPostsId", "SkillsId" },
                keyValues: new object[] { new Guid("cccccccc-3333-3333-3333-cccccccccccc"), 6 });

            migrationBuilder.DeleteData(
                table: "JobPosts",
                keyColumn: "Id",
                keyValue: new Guid("aaaaaaaa-2222-2222-2222-aaaaaaaaaaaa"));

            migrationBuilder.DeleteData(
                table: "JobPosts",
                keyColumn: "Id",
                keyValue: new Guid("aaaaaaaa-3333-3333-3333-aaaaaaaaaaaa"));

            migrationBuilder.DeleteData(
                table: "JobPosts",
                keyColumn: "Id",
                keyValue: new Guid("aaaaaaaa-4444-4444-4444-aaaaaaaaaaaa"));

            migrationBuilder.DeleteData(
                table: "JobPosts",
                keyColumn: "Id",
                keyValue: new Guid("aaaaaaaa-5555-5555-5555-aaaaaaaaaaaa"));

            migrationBuilder.DeleteData(
                table: "Skills",
                keyColumn: "Id",
                keyValue: 7);

            migrationBuilder.DeleteData(
                table: "Skills",
                keyColumn: "Id",
                keyValue: 8);

            migrationBuilder.DeleteData(
                table: "Skills",
                keyColumn: "Id",
                keyValue: 9);

            migrationBuilder.DeleteData(
                table: "Skills",
                keyColumn: "Id",
                keyValue: 10);

            migrationBuilder.DeleteData(
                table: "Skills",
                keyColumn: "Id",
                keyValue: 11);

            migrationBuilder.DeleteData(
                table: "Skills",
                keyColumn: "Id",
                keyValue: 12);

            migrationBuilder.DeleteData(
                table: "Skills",
                keyColumn: "Id",
                keyValue: 13);

            migrationBuilder.DeleteData(
                table: "Skills",
                keyColumn: "Id",
                keyValue: 14);

            migrationBuilder.DeleteData(
                table: "Companies",
                keyColumn: "Id",
                keyValue: new Guid("44444444-4444-4444-4444-444444444445"));

            migrationBuilder.DeleteData(
                table: "Companies",
                keyColumn: "Id",
                keyValue: new Guid("44444444-4444-4444-4444-444444444446"));

            migrationBuilder.DeleteData(
                table: "Companies",
                keyColumn: "Id",
                keyValue: new Guid("44444444-4444-4444-4444-444444444447"));

            migrationBuilder.DeleteData(
                table: "Users",
                keyColumn: "Id",
                keyValue: new Guid("22222222-2222-2222-2222-222222222223"));

            migrationBuilder.DeleteData(
                table: "Users",
                keyColumn: "Id",
                keyValue: new Guid("22222222-2222-2222-2222-222222222224"));

            migrationBuilder.DeleteData(
                table: "Users",
                keyColumn: "Id",
                keyValue: new Guid("22222222-2222-2222-2222-222222222225"));

            migrationBuilder.UpdateData(
                table: "Companies",
                keyColumn: "Id",
                keyValue: new Guid("44444444-4444-4444-4444-444444444444"),
                columns: new[] { "CompanySize", "Description", "IsVerified", "ShortDescription" },
                values: new object[] { null, "Tập đoàn công nghệ và dịch vụ CNTT hàng đầu Việt Nam, môi trường làm việc toàn cầu toàn diện.", false, null });

            migrationBuilder.UpdateData(
                table: "JobPosts",
                keyColumn: "Id",
                keyValue: new Guid("aaaaaaaa-1111-1111-1111-aaaaaaaaaaaa"),
                columns: new[] { "CreatedAt", "ExpirationDate" },
                values: new object[] { new DateTime(2026, 5, 19, 15, 39, 24, 376, DateTimeKind.Utc).AddTicks(5842), new DateTime(2026, 6, 21, 15, 39, 24, 376, DateTimeKind.Utc).AddTicks(5850) });

            migrationBuilder.UpdateData(
                table: "JobPosts",
                keyColumn: "Id",
                keyValue: new Guid("bbbbbbbb-2222-2222-2222-bbbbbbbbbbbb"),
                columns: new[] { "CreatedAt", "ExpirationDate" },
                values: new object[] { new DateTime(2026, 5, 20, 15, 39, 24, 376, DateTimeKind.Utc).AddTicks(5868), new DateTime(2026, 6, 21, 15, 39, 24, 376, DateTimeKind.Utc).AddTicks(5869) });

            migrationBuilder.UpdateData(
                table: "JobPosts",
                keyColumn: "Id",
                keyValue: new Guid("cccccccc-3333-3333-3333-cccccccccccc"),
                columns: new[] { "CategoryId", "CreatedAt", "ExpirationDate" },
                values: new object[] { 3, new DateTime(2026, 5, 21, 15, 39, 24, 376, DateTimeKind.Utc).AddTicks(5879), new DateTime(2026, 6, 5, 15, 39, 24, 376, DateTimeKind.Utc).AddTicks(5880) });

            migrationBuilder.UpdateData(
                table: "Users",
                keyColumn: "Id",
                keyValue: new Guid("11111111-1111-1111-1111-111111111111"),
                column: "CreatedAt",
                value: new DateTime(2026, 5, 21, 15, 39, 24, 376, DateTimeKind.Utc).AddTicks(5685));

            migrationBuilder.UpdateData(
                table: "Users",
                keyColumn: "Id",
                keyValue: new Guid("22222222-2222-2222-2222-222222222222"),
                column: "CreatedAt",
                value: new DateTime(2026, 5, 21, 15, 39, 24, 376, DateTimeKind.Utc).AddTicks(5690));

            migrationBuilder.UpdateData(
                table: "Users",
                keyColumn: "Id",
                keyValue: new Guid("33333333-3333-3333-3333-333333333333"),
                column: "CreatedAt",
                value: new DateTime(2026, 5, 21, 15, 39, 24, 376, DateTimeKind.Utc).AddTicks(5693));
        }
    }
}
