using System;
using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

namespace JobPortal.Infrastructure.Migrations
{
    /// <inheritdoc />
    public partial class AddCreatedAtToResume : Migration
    {
        /// <inheritdoc />
        protected override void Up(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.AddColumn<DateTime>(
                name: "CreatedAt",
                table: "Resumes",
                type: "datetime2",
                nullable: false,
                defaultValue: new DateTime(1, 1, 1, 0, 0, 0, 0, DateTimeKind.Unspecified));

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
                columns: new[] { "CreatedAt", "ExpirationDate" },
                values: new object[] { new DateTime(2026, 5, 21, 15, 39, 24, 376, DateTimeKind.Utc).AddTicks(5879), new DateTime(2026, 6, 5, 15, 39, 24, 376, DateTimeKind.Utc).AddTicks(5880) });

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

        /// <inheritdoc />
        protected override void Down(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropColumn(
                name: "CreatedAt",
                table: "Resumes");

            migrationBuilder.UpdateData(
                table: "JobPosts",
                keyColumn: "Id",
                keyValue: new Guid("aaaaaaaa-1111-1111-1111-aaaaaaaaaaaa"),
                columns: new[] { "CreatedAt", "ExpirationDate" },
                values: new object[] { new DateTime(2026, 5, 19, 8, 49, 13, 912, DateTimeKind.Utc).AddTicks(3297), new DateTime(2026, 6, 21, 8, 49, 13, 912, DateTimeKind.Utc).AddTicks(3302) });

            migrationBuilder.UpdateData(
                table: "JobPosts",
                keyColumn: "Id",
                keyValue: new Guid("bbbbbbbb-2222-2222-2222-bbbbbbbbbbbb"),
                columns: new[] { "CreatedAt", "ExpirationDate" },
                values: new object[] { new DateTime(2026, 5, 20, 8, 49, 13, 912, DateTimeKind.Utc).AddTicks(3310), new DateTime(2026, 6, 21, 8, 49, 13, 912, DateTimeKind.Utc).AddTicks(3311) });

            migrationBuilder.UpdateData(
                table: "JobPosts",
                keyColumn: "Id",
                keyValue: new Guid("cccccccc-3333-3333-3333-cccccccccccc"),
                columns: new[] { "CreatedAt", "ExpirationDate" },
                values: new object[] { new DateTime(2026, 5, 21, 8, 49, 13, 912, DateTimeKind.Utc).AddTicks(3316), new DateTime(2026, 6, 5, 8, 49, 13, 912, DateTimeKind.Utc).AddTicks(3316) });

            migrationBuilder.UpdateData(
                table: "Users",
                keyColumn: "Id",
                keyValue: new Guid("11111111-1111-1111-1111-111111111111"),
                column: "CreatedAt",
                value: new DateTime(2026, 5, 21, 8, 49, 13, 912, DateTimeKind.Utc).AddTicks(3234));

            migrationBuilder.UpdateData(
                table: "Users",
                keyColumn: "Id",
                keyValue: new Guid("22222222-2222-2222-2222-222222222222"),
                column: "CreatedAt",
                value: new DateTime(2026, 5, 21, 8, 49, 13, 912, DateTimeKind.Utc).AddTicks(3237));

            migrationBuilder.UpdateData(
                table: "Users",
                keyColumn: "Id",
                keyValue: new Guid("33333333-3333-3333-3333-333333333333"),
                column: "CreatedAt",
                value: new DateTime(2026, 5, 21, 8, 49, 13, 912, DateTimeKind.Utc).AddTicks(3238));
        }
    }
}
