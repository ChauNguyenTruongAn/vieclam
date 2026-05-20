// File: JobPortal.Infrastructure/Services/JobService.cs
using JobPortal.Application.DTOs;
using JobPortal.Application.Interfaces;
using JobPortal.Domain.Entities;
using JobPortal.Infrastructure.Data;
using Microsoft.EntityFrameworkCore;

namespace JobPortal.Infrastructure.Services;

public class JobService : IJobService
{
    private readonly JobPortalDbContext _context;

    public JobService(JobPortalDbContext context)
    {
        _context = context;
    }

    public async Task<Guid?> CreateJobPostAsync(Guid userId, CreateJobPostRequest request)
    {
        // 1. Tìm hồ sơ Công ty dựa trên UserId của người đang đăng nhập
        var company = await _context.Companies.FirstOrDefaultAsync(c => c.UserId == userId);
        if (company == null) return null; // Chưa có hồ sơ công ty

        // 2. Map dữ liệu cơ bản
        var jobPost = new JobPost
        {
            CompanyId = company.Id,
            CategoryId = request.CategoryId,
            Title = request.Title,
            JobLevel = request.JobLevel,
            WorkType = request.WorkType,
            Quantity = request.Quantity,
            SalaryMin = request.SalaryMin,
            SalaryMax = request.SalaryMax,
            IsNegotiable = request.IsNegotiable,
            Description = request.Description,
            Requirements = request.Requirements,
            Benefits = request.Benefits,
            ExpirationDate = request.ExpirationDate,
            Status = Domain.Enums.JobStatus.Pending // Mặc định chờ Admin duyệt
        };

        // 3. Lấy danh sách Skills từ Database và gán vào Navigation Property
        if (request.SkillIds.Any())
        {
            var skills = await _context.Skills.Where(s => request.SkillIds.Contains(s.Id)).ToListAsync();
            jobPost.Skills = skills;
        }

        // 4. Lấy danh sách Locations từ Database và gán vào Navigation Property
        if (request.LocationIds.Any())
        {
            var locations = await _context.Locations.Where(l => request.LocationIds.Contains(l.Id)).ToListAsync();
            jobPost.Locations = locations;
        }

        // 5. Lưu vào DB (EF Core sẽ lo vụ bảng trung gian)
        _context.JobPosts.Add(jobPost);
        await _context.SaveChangesAsync();

        return jobPost.Id;
    }
}