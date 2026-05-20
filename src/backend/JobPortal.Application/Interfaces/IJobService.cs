// File: JobPortal.Application/Interfaces/IJobService.cs
using JobPortal.Application.DTOs;

namespace JobPortal.Application.Interfaces;

public interface IJobService
{
    Task<Guid?> CreateJobPostAsync(Guid userId, CreateJobPostRequest request);
}