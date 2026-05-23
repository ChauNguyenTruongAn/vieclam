import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { DollarSign, Briefcase, Layers, Users, Calendar, Building2, MapPin, Globe, Star, Share2 } from "lucide-react";
import { jobApi } from "../services/jobApi";
import { profileApi } from "../services/profileApi";
import { useAuth } from "../contexts/AuthContext";
import { translateJobLevel, translateWorkType, formatTextToHtml } from "../utils/translators";
import { useToast } from "../contexts/ToastContext";

const JobDetailPage = () => {
  const { id } = useParams(); // Lấy mã Job Id từ thanh URL
  const { showToast } = useToast();
  const { user } = useAuth();
  
  const [job, setJob] = useState(null);
  const [loading, setLoading] = useState(true);
  const [logoError, setLogoError] = useState(false);

  // States quản lý việc làm liên quan
  const [relatedJobs, setRelatedJobs] = useState([]);
  const [candidateSkills, setCandidateSkills] = useState(null);

  // States quản lý trạng thái mở Modal Ứng tuyển và nộp đơn
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [resumes, setResumes] = useState([]);
  const [selectedResumeId, setSelectedResumeId] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  
  // Trạng thái lưu tin tuyển dụng
  const [isBookmarked, setIsBookmarked] = useState(false);

  // Helper to get static file URLs
  const getFullUrl = (path) => {
    if (!path) return "";
    if (path.startsWith("http://") || path.startsWith("https://")) return path;
    const baseUrl = import.meta.env.VITE_API_URL.replace("/api", "");
    return `${baseUrl}/${path.replace(/^\//, "")}`;
  };

  // Tải chi tiết công việc
  useEffect(() => {
    const fetchJobDetail = async () => {
      setLoading(true);
      try {
        const data = await jobApi.getJobDetail(id);
        setJob(data);
        setLogoError(false); // Reset lỗi logo khi đổi Job
      } catch (error) {
        console.error("Lỗi khi tải chi tiết công việc:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchJobDetail();
  }, [id]);

  // Tải kỹ năng của ứng viên nếu đã đăng nhập
  useEffect(() => {
    const fetchCandidateSkills = async () => {
      if (user && user.role === "Candidate") {
        try {
          const profileData = await profileApi.getMyProfile();
          if (profileData && profileData.skillsSummary) {
            setCandidateSkills(profileData.skillsSummary);
          }
        } catch (error) {
          console.error("Lỗi khi tải kỹ năng ứng viên:", error);
        }
      }
    };
    fetchCandidateSkills();
  }, [user, id]);

  // Tải các việc làm liên quan (cùng ngành nghề)
  useEffect(() => {
    if (job && job.categoryId) {
      const fetchRelated = async () => {
        try {
          const response = await jobApi.searchJobs({
            categoryId: job.categoryId,
            pageSize: 4
          });
          // Loại bỏ công việc hiện tại ra khỏi danh sách liên quan
          const filtered = (response.items || []).filter(item => item.id !== job.id).slice(0, 3);
          setRelatedJobs(filtered);
        } catch (error) {
          console.error("Lỗi khi tải việc làm liên quan:", error);
        }
      };
      fetchRelated();
    }
  }, [job?.id, job?.categoryId]);

  // Đồng bộ trạng thái Bookmark
  useEffect(() => {
    if (job) {
      const bookmarked = JSON.parse(localStorage.getItem("bookmarkedJobs") || "[]");
      setIsBookmarked(bookmarked.includes(job.id));
    }
  }, [job?.id]);

  const handleBookmarkToggle = () => {
    if (!job) return;
    const bookmarked = JSON.parse(localStorage.getItem("bookmarkedJobs") || "[]");
    let updated;
    if (bookmarked.includes(job.id)) {
      updated = bookmarked.filter(id => id !== job.id);
      setIsBookmarked(false);
      showToast("Đã bỏ lưu tin tuyển dụng này!", "info");
    } else {
      updated = [...bookmarked, job.id];
      setIsBookmarked(true);
      showToast("Đã lưu tin tuyển dụng thành công!", "success");
    }
    localStorage.setItem("bookmarkedJobs", JSON.stringify(updated));
    window.dispatchEvent(new Event("bookmarksChanged"));
  };

  const handleShareLink = () => {
    navigator.clipboard.writeText(window.location.href);
    showToast("Đã sao chép liên kết chia sẻ vào bộ nhớ tạm!", "success");
  };

  // Xử lý khi nhấn nút "Ứng tuyển ngay" -> Mở Modal chọn CV
  const handleOpenApplyModal = async () => {
    if (!user) {
      showToast("Vui lòng đăng nhập tài khoản ứng viên để ứng tuyển!", "warning");
      return;
    }
    if (user.role !== "Candidate") {
      showToast("Chỉ tài khoản ứng viên mới có thể thực hiện ứng tuyển!", "warning");
      return;
    }
    
    setIsModalOpen(true);
    try {
      // Gọi API lấy kho CV đã tải lên của ứng viên
      const resumeList = await jobApi.getMyResumes();
      setResumes(resumeList || []);
      // Tự động chọn CV mặc định nếu có
      const defaultResume = resumeList.find((r) => r.isDefault);
      if (defaultResume) setSelectedResumeId(defaultResume.id);
    } catch (error) {
      console.error("Không thể lấy danh sách CV:", error);
    }
  };

  // Xử lý gửi đơn ứng tuyển vật lý xuống API Backend
  const handleSubmitApplication = async (e) => {
    e.preventDefault();
    if (!selectedResumeId) {
      showToast("Vui lòng chọn một file CV để ứng tuyển!", "warning");
      return;
    }

    setIsSubmitting(true);
    try {
      await jobApi.applyJob({ jobId: id, resumeId: selectedResumeId });
      showToast(
        "Nộp đơn ứng tuyển thành công! Nhà tuyển dụng đã nhận được CV của bạn.",
        "success"
      );
      setIsModalOpen(false);
    } catch (error) {
      const errMsg = error.response?.data?.message || "Ứng tuyển thất bại. Vui lòng thử lại!";
      showToast(errMsg, "error");
    } finally {
      setIsSubmitting(false);
    }
  };

  // Tính độ tương thích kỹ năng
  const jobSkills = job && job.skills ? job.skills.map(s => s.name.toLowerCase().trim()) : [];
  const parsedCandidateSkills = Array.isArray(candidateSkills)
    ? candidateSkills.map(s => s.toLowerCase().trim())
    : (typeof candidateSkills === "string"
      ? candidateSkills.split(",").map(s => s.toLowerCase().trim()).filter(Boolean)
      : []);

  const hasSkillsForMatching = job && jobSkills.length > 0 && parsedCandidateSkills.length > 0;
  
  let matchScore = 0;
  if (hasSkillsForMatching) {
    const matchCount = jobSkills.filter(skill => parsedCandidateSkills.includes(skill)).length;
    matchScore = Math.round((matchCount / jobSkills.length) * 100);
  }

  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center py-32 gap-3">
        <div className="w-10 h-10 border-4 border-primary-500 border-t-transparent rounded-full animate-spin"></div>
        <p className="text-slate-500 text-sm">Đang tải chi tiết công việc...</p>
      </div>
    );
  }

  if (!job) {
    return (
      <div className="container-custom py-20 text-center">
        <h2 className="text-xl font-bold text-slate-800">
          Không tìm thấy thông tin công việc!
        </h2>
        <Link
          to="/jobs"
          className="text-primary-650 hover:underline mt-4 inline-block font-semibold"
        >
          Quay lại danh sách việc làm
        </Link>
      </div>
    );
  }

  return (
    <div className="container-custom py-8">
      {/* --- BANNER ĐẦU TRANG CHI TIẾT --- */}
      <div className="bg-white border border-slate-100 p-6 rounded-3xl shadow-sm flex flex-col md:flex-row justify-between items-start md:items-center gap-6 mb-8 animate-fade-in">
        <div className="flex gap-5 items-center min-w-0 flex-1">
          {job.company ? (
            <Link
              to={`/companies/${job.company.id}`}
              className="w-20 h-20 bg-slate-50 border border-slate-100 rounded-2xl flex items-center justify-center overflow-hidden flex-shrink-0 hover:border-primary-300 transition-colors shadow-2xs p-1"
            >
              {job.company.logoUrl && !logoError ? (
                <img
                  src={getFullUrl(job.company.logoUrl)}
                  alt={job.company.companyName}
                  className="object-contain w-full h-full"
                  onError={() => setLogoError(true)}
                />
              ) : (
                <span className="text-3xl font-extrabold text-primary-600">
                  {job.company.companyName?.charAt(0)}
                </span>
              )}
            </Link>
          ) : (
            <div className="w-20 h-20 bg-slate-50 border border-slate-100 rounded-2xl flex items-center justify-center overflow-hidden flex-shrink-0 shadow-2xs">
              <span className="text-3xl font-bold text-slate-400">?</span>
            </div>
          )}
          <div className="min-w-0 flex-1">
            <h1 className="text-xl md:text-2xl font-black text-slate-900 leading-tight mb-2 truncate">
              {job.title}
            </h1>
            <div className="flex flex-wrap items-center gap-3">
              {job.company ? (
                <Link
                  to={`/companies/${job.company.id}`}
                  className="text-base text-primary-600 font-bold hover:underline"
                >
                  {job.company.companyName}
                </Link>
              ) : (
                <span className="text-base text-slate-500 font-medium">Doanh nghiệp ẩn danh</span>
              )}
              {job.company?.isVerified && (
                <span className="inline-flex items-center gap-0.5 text-[10px] bg-blue-50 text-blue-700 font-bold px-2 py-0.5 rounded-full border border-blue-100">
                  Doanh nghiệp xác thực
                </span>
              )}
            </div>
            
            {/* Match score bar inside header */}
            {hasSkillsForMatching && (
              <div className="mt-3 flex items-center gap-3 bg-emerald-50/50 border border-emerald-100/50 p-2.5 px-4 rounded-2xl max-w-xs md:max-w-sm">
                <div className="flex-1">
                  <div className="flex justify-between items-center text-[10px] font-bold mb-1">
                    <span className="text-emerald-700">Độ tương thích hồ sơ</span>
                    <span className="text-emerald-600">{matchScore}% khớp</span>
                  </div>
                  <div className="w-full bg-slate-200/70 h-1.5 rounded-full overflow-hidden">
                    <div
                      className="bg-emerald-600 h-1.5 rounded-full transition-all duration-500"
                      style={{ width: `${matchScore}%` }}
                    />
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Cụm nút hành động */}
        <div className="flex flex-col sm:flex-row gap-3.5 w-full md:w-auto flex-shrink-0">
          <button
            onClick={handleBookmarkToggle}
            className={`px-4 py-3.5 rounded-xl transition-all border font-bold text-xs flex items-center justify-center gap-1.5 cursor-pointer active:scale-95 ${
              isBookmarked
                ? "bg-amber-50 text-amber-700 border-amber-205"
                : "bg-white text-slate-600 border-slate-200 hover:bg-slate-50"
            }`}
            title={isBookmarked ? "Bỏ lưu việc làm này" : "Lưu việc làm này"}
          >
            <Star className={`w-4 h-4 ${isBookmarked ? "fill-amber-500 text-amber-500" : "text-slate-400"}`} />
            {isBookmarked ? "Đã lưu" : "Lưu tin"}
          </button>
          
          <button
            onClick={handleShareLink}
            className="bg-white hover:bg-slate-50 text-slate-600 border border-slate-200 font-bold px-4 py-3.5 rounded-xl transition-all active:scale-95 flex items-center justify-center gap-1.5 cursor-pointer text-xs"
            title="Sao chép liên kết chia sẻ"
          >
            <Share2 className="w-4 h-4 text-slate-450" />
            Chia sẻ
          </button>

          <button
            onClick={handleOpenApplyModal}
            className="bg-primary-600 hover:bg-primary-700 text-white font-bold px-6 py-3.5 rounded-xl transition-all shadow-sm active:scale-95 text-center cursor-pointer text-xs flex-1 sm:flex-none"
          >
            Ứng tuyển ngay
          </button>
        </div>
      </div>

      {/* --- BỐ CỤC 2 CỘT NỘI DUNG CHI TIẾT --- */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start animate-slide-up">
        
        {/* Cột trái: Nội dung chi tiết công việc & Timeline (70%) */}
        <div className="lg:col-span-2 space-y-6">
          <div className="bg-white border border-slate-100 p-6 rounded-3xl shadow-sm space-y-8">
            <div>
              <h2 className="text-lg font-bold text-slate-900 border-l-4 border-primary-500 pl-3 mb-4">
                Mô tả công việc
              </h2>
              <div
                className="text-slate-700 leading-relaxed space-y-2 text-sm"
                dangerouslySetInnerHTML={{ __html: formatTextToHtml(job.description) }}
              />
            </div>

            <div>
              <h2 className="text-lg font-bold text-slate-900 border-l-4 border-primary-500 pl-3 mb-4">
                Yêu cầu công việc
              </h2>
              <div
                className="text-slate-700 leading-relaxed space-y-2 text-sm"
                dangerouslySetInnerHTML={{ __html: formatTextToHtml(job.requirements) }}
              />
            </div>

            <div>
              <h2 className="text-lg font-bold text-slate-900 border-l-4 border-primary-500 pl-3 mb-4">
                Quyền lợi đãi ngộ
              </h2>
              <div
                className="text-slate-700 leading-relaxed space-y-2 text-sm"
                dangerouslySetInnerHTML={{ __html: formatTextToHtml(job.benefits) }}
              />
            </div>
          </div>

          {/* Sơ đồ Quy trình tuyển dụng */}
          <div className="bg-white border border-slate-100 p-6 rounded-3xl shadow-sm space-y-6">
            <h2 className="text-lg font-bold text-slate-900 border-l-4 border-primary-500 pl-3">
              Quy trình tuyển dụng tham chiếu
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4 relative pt-2">
              <div className="flex flex-col items-center text-center p-3 relative group">
                <div className="w-10 h-10 rounded-full bg-primary-50 border border-primary-200 flex items-center justify-center font-bold text-primary-700 text-sm shadow-sm transition-all duration-300 group-hover:scale-105 group-hover:bg-primary-100">
                  1
                </div>
                <h4 className="text-xs font-bold text-slate-800 mt-2.5">Nộp Hồ Sơ</h4>
                <p className="text-[10px] text-slate-400 mt-1 max-w-[120px] mx-auto leading-relaxed">Ứng tuyển nhanh qua hệ thống.</p>
              </div>
              
              <div className="flex flex-col items-center text-center p-3 relative group">
                <div className="w-10 h-10 rounded-full bg-indigo-50 border border-indigo-200 flex items-center justify-center font-bold text-indigo-700 text-sm shadow-sm transition-all duration-300 group-hover:scale-105 group-hover:bg-indigo-100">
                  2
                </div>
                <h4 className="text-xs font-bold text-slate-800 mt-2.5">Sơ Tuyển CV</h4>
                <p className="text-[10px] text-slate-400 mt-1 max-w-[120px] mx-auto leading-relaxed">Nhà tuyển dụng đánh giá kỹ năng.</p>
              </div>

              <div className="flex flex-col items-center text-center p-3 relative group">
                <div className="w-10 h-10 rounded-full bg-violet-50 border border-violet-200 flex items-center justify-center font-bold text-violet-700 text-sm shadow-sm transition-all duration-300 group-hover:scale-105 group-hover:bg-violet-100">
                  3
                </div>
                <h4 className="text-xs font-bold text-slate-800 mt-2.5">Phỏng Vấn</h4>
                <p className="text-[10px] text-slate-400 mt-1 max-w-[120px] mx-auto leading-relaxed">Phỏng vấn chuyên môn hoặc trực tuyến.</p>
              </div>

              <div className="flex flex-col items-center text-center p-3 relative group">
                <div className="w-10 h-10 rounded-full bg-emerald-50 border border-emerald-200 flex items-center justify-center font-bold text-emerald-700 text-sm shadow-sm transition-all duration-300 group-hover:scale-105 group-hover:bg-emerald-100">
                  4
                </div>
                <h4 className="text-xs font-bold text-slate-800 mt-2.5">Nhận Offer</h4>
                <p className="text-[10px] text-slate-400 mt-1 max-w-[120px] mx-auto leading-relaxed">Thống nhất các đãi ngộ và bắt đầu.</p>
              </div>
            </div>
          </div>
        </div>

        {/* Cột phải: Thông tin tổng hợp & Hộp công ty (30%) */}
        <div className="space-y-6 col-span-1">
          {/* Hộp thông tin chung */}
          <div className="bg-white border border-slate-100 p-6 rounded-3xl shadow-sm space-y-4">
            <h3 className="text-lg font-bold text-slate-900 border-b border-slate-100 pb-3">
              Thông tin tổng quan
            </h3>
            <div className="space-y-3 text-sm">
              <div className="flex items-center justify-between py-1.5 border-b border-slate-50">
                <span className="text-slate-500 flex items-center gap-2">
                  <DollarSign className="w-4 h-4 text-slate-400" />
                  Mức lương
                </span>
                <span className="font-bold text-emerald-600">
                  {job.isNegotiable
                    ? "Thỏa thuận"
                    : `${job.salaryMin?.toLocaleString()} - ${job.salaryMax?.toLocaleString()} VND`}
                </span>
              </div>
              <div className="flex items-center justify-between py-1.5 border-b border-slate-50">
                <span className="text-slate-500 flex items-center gap-2">
                  <Briefcase className="w-4 h-4 text-slate-400" />
                  Hình thức
                </span>
                <span className="font-bold text-slate-800">
                  {translateWorkType(job.workType)}
                </span>
              </div>
              <div className="flex items-center justify-between py-1.5 border-b border-slate-50">
                <span className="text-slate-500 flex items-center gap-2">
                  <Layers className="w-4 h-4 text-slate-400" />
                  Cấp bậc
                </span>
                <span className="font-bold text-slate-800">
                  {translateJobLevel(job.jobLevel)}
                </span>
              </div>
              <div className="flex items-center justify-between py-1.5 border-b border-slate-50">
                <span className="text-slate-500 flex items-center gap-2">
                  <Users className="w-4 h-4 text-slate-400" />
                  Số lượng
                </span>
                <span className="font-bold text-slate-800">
                  {job.quantity} người
                </span>
              </div>
              <div className="flex items-center justify-between py-1.5 border-b border-slate-50">
                <span className="text-slate-500 flex items-center gap-2">
                  <Calendar className="w-4 h-4 text-slate-400" />
                  Hạn nộp
                </span>
                <span className="font-bold text-rose-500">
                  {new Date(job.expirationDate).toLocaleDateString("vi-VN")}
                </span>
              </div>
            </div>

            {/* Kỹ năng yêu cầu */}
            <div className="pt-4 border-t border-slate-100">
              <h4 className="text-sm font-bold text-slate-900 mb-2.5">
                Kỹ năng yêu cầu:
              </h4>
              <div className="flex flex-wrap gap-1.5">
                {job.skills?.map((s) => (
                  <span
                    key={s.id}
                    className="bg-primary-50 text-primary-650 text-xs px-2.5 py-1 rounded-lg font-medium border border-primary-100/50"
                  >
                    {s.name}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Hộp thông tin doanh nghiệp chi tiết */}
          {job.company && (
            <div className="bg-white border border-slate-100 p-6 rounded-3xl shadow-sm space-y-4">
              <h3 className="text-lg font-bold text-slate-900 border-b border-slate-100 pb-3 flex items-center gap-2">
                <Building2 className="w-5 h-5 text-primary-600" /> Về công ty
              </h3>
              <div className="flex gap-4 items-center">
                <div className="w-14 h-14 bg-slate-50 rounded-xl border border-slate-100 flex items-center justify-center overflow-hidden flex-shrink-0 shadow-2xs p-1">
                  {job.company.logoUrl && !logoError ? (
                    <img
                      src={getFullUrl(job.company.logoUrl)}
                      alt={job.company.companyName}
                      className="object-contain w-full h-full"
                      onError={() => setLogoError(true)}
                    />
                  ) : (
                    <span className="text-xl font-bold text-primary-600">
                      {job.company.companyName?.charAt(0)}
                    </span>
                  )}
                </div>
                <div className="min-w-0 flex-1">
                  <Link
                    to={`/companies/${job.company.id}`}
                    className="font-bold text-slate-900 hover:text-primary-600 transition-colors block truncate text-sm"
                  >
                    {job.company.companyName}
                  </Link>
                  {job.company.isVerified && (
                    <span className="inline-flex items-center gap-0.5 text-[9px] bg-blue-50 text-blue-700 font-bold px-1.5 py-0.5 rounded mt-1 border border-blue-100">
                      Đã xác thực
                    </span>
                  )}
                </div>
              </div>
              
              {job.company.shortDescription && (
                <p className="text-xs text-slate-500 leading-relaxed italic border-l-2 border-slate-200 pl-2">
                  "{job.company.shortDescription}"
                </p>
              )}
              
              <div className="space-y-2 text-xs border-t border-slate-100 pt-3">
                {job.company.address && (
                  <div className="flex items-start gap-2">
                    <MapPin className="w-3.5 h-3.5 text-slate-400 mt-0.5 flex-shrink-0" />
                    <span className="text-slate-600 leading-relaxed">{job.company.address}</span>
                  </div>
                )}
                {job.company.website && (
                  <div className="flex items-center gap-2">
                    <Globe className="w-3.5 h-3.5 text-slate-400 flex-shrink-0" />
                    <a
                      href={job.company.website}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-primary-600 hover:underline font-semibold truncate block"
                    >
                      {job.company.website.replace(/^https?:\/\//, "")}
                    </a>
                  </div>
                )}
              </div>
              
              <Link
                to={`/companies/${job.company.id}`}
                className="block bg-slate-50 hover:bg-slate-100 text-slate-700 font-bold text-xs py-2.5 rounded-xl transition-all text-center border border-slate-100 cursor-pointer"
              >
                Trang doanh nghiệp
              </Link>
            </div>
          )}
        </div>
      </div>

      {/* --- PHẦN VIỆC LÀM LIÊN QUAN --- */}
      {relatedJobs.length > 0 && (
        <div className="mt-12 bg-white border border-slate-100 p-6 rounded-3xl shadow-sm space-y-6 animate-slide-up">
          <h2 className="text-lg font-bold text-slate-900 border-l-4 border-primary-500 pl-3">
            Cơ hội việc làm tương tự cùng chuyên ngành
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {relatedJobs.map((rJob) => (
              <Link
                key={rJob.id}
                to={`/jobs/${rJob.id}`}
                className="group block p-5 rounded-2xl border border-slate-100 hover:border-primary-350 shadow-sm hover:shadow-md transition-all duration-300 bg-white hover:-translate-y-0.5"
              >
                <h3 className="font-bold text-slate-900 group-hover:text-primary-600 transition-colors line-clamp-1 mb-1 text-sm" title={rJob.title}>
                  {rJob.title}
                </h3>
                <p className="text-xs text-slate-500 font-semibold mb-3">
                  {rJob.company?.companyName || "Doanh nghiệp ẩn danh"}
                </p>
                <div className="flex items-center justify-between text-[11px] border-t border-slate-50 pt-2.5">
                  <span className="text-emerald-600 font-extrabold">
                    {rJob.isNegotiable
                      ? "Thỏa thuận"
                      : `${rJob.salaryMin?.toLocaleString()} - ${rJob.salaryMax?.toLocaleString()} VND`}
                  </span>
                  <span className="text-slate-400">
                    {rJob.locations?.[0]?.name || "Nhiều nơi"}
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      )}

      {/* --- QUICK APPLY POP-UP MODAL --- */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/55 backdrop-blur-xs p-4 animate-fade-in">
          <div className="bg-white w-full max-w-md p-6 rounded-3xl shadow-xl border border-slate-100 relative animate-slide-up">
            <h3 className="text-lg font-bold text-slate-900 mb-4">
              Ứng tuyển vị trí tuyển dụng
            </h3>

            <form onSubmit={handleSubmitApplication} className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">
                  Chọn CV ứng tuyển từ kho của bạn:
                </label>
                {resumes.length === 0 ? (
                  <div className="text-xs text-slate-500 py-4 text-center border border-dashed border-slate-200 rounded-2xl bg-slate-50">
                    Bạn chưa tải lên bất kỳ tài liệu CV nào. <br />
                    <Link
                      to="/profile"
                      className="text-primary-600 font-semibold hover:underline mt-1.5 inline-block"
                    >
                      Đến trang cá nhân tải lên CV
                    </Link>
                  </div>
                ) : (
                  <select
                    value={selectedResumeId}
                    onChange={(e) => setSelectedResumeId(e.target.value)}
                    className="w-full px-3 py-2.5 bg-slate-55 border border-slate-250 rounded-xl text-xs text-slate-700 focus:outline-none focus:ring-2 focus:ring-primary-500/20 focus:bg-white cursor-pointer"
                  >
                    <option value="">-- Chọn CV nộp đơn --</option>
                    {resumes.map((r) => (
                      <option key={r.id} value={r.id}>
                        {r.fileName} {r.isDefault ? "(Mặc định)" : ""}
                      </option>
                    ))}
                  </select>
                )}
              </div>

              <div className="flex gap-3 justify-end pt-2">
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="px-4 py-2.5 border border-slate-200 rounded-xl text-xs font-semibold hover:bg-slate-50 cursor-pointer text-slate-600"
                >
                  Hủy bỏ
                </button>
                <button
                  type="submit"
                  disabled={isSubmitting || resumes.length === 0}
                  className="px-5 py-2.5 bg-primary-600 hover:bg-primary-700 disabled:opacity-50 text-white text-xs font-bold rounded-xl shadow-sm transition-colors cursor-pointer"
                >
                  {isSubmitting ? "Đang gửi hồ sơ..." : "Nộp đơn ứng tuyển"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default JobDetailPage;
