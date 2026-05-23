import { useEffect, useState } from "react";
import { 
  Briefcase, 
  Layers, 
  Flame, 
  Trash2, 
  Edit2, 
  Plus, 
  Search, 
  Check, 
  X, 
  AlertTriangle, 
  CheckCircle2, 
  Building2, 
  Calendar,
  Lock,
  Unlock,
  ShieldCheck,
  Globe,
  LayoutDashboard,
  Activity,
  BarChart2
} from "lucide-react";
import { adminApi } from "../services/adminApi";
import { masterDataApi } from "../services/masterDataApi";
import { useToast } from "../contexts/ToastContext";

const AdminDashboard = () => {
  const { showToast } = useToast();
  
  // Tabs management: "dashboard" | "jobs" | "categories" | "featured" | "companies"
  const [activeTab, setActiveTab] = useState("dashboard");
  const [dashboardStats, setDashboardStats] = useState(null);
  const [loadingStats, setLoadingStats] = useState(false);

  // 1. States for Jobs Approval
  const [pendingJobs, setPendingJobs] = useState([]);
  const [loadingJobs, setLoadingJobs] = useState(true);
  const [isRejectModalOpen, setIsRejectModalOpen] = useState(false);
  const [selectedJobId, setSelectedJobId] = useState(null);
  const [rejectReason, setRejectReason] = useState("");
  const [actionLoading, setActionLoading] = useState(false);
  const [pendingSearchKeyword, setPendingSearchKeyword] = useState("");

  // 2. States for Categories Management
  const [categories, setCategories] = useState([]);
  const [loadingCategories, setLoadingCategories] = useState(false);
  const [newCategoryName, setNewCategoryName] = useState("");
  const [creatingCategory, setCreatingCategory] = useState(false);
  
  // Category Edit state
  const [editingCategory, setEditingCategory] = useState(null); // { id, name }
  const [editCategoryName, setEditCategoryName] = useState("");
  const [updatingCategory, setUpdatingCategory] = useState(false);

  // 3. States for Manual Hot Config Tab
  const [allJobs, setAllJobs] = useState([]);
  const [loadingAllJobs, setLoadingAllJobs] = useState(false);
  const [jobSearchKeyword, setJobSearchKeyword] = useState("");
  const [togglingHotId, setTogglingHotId] = useState(null);

  // 4. States for Company Management Tab
  const [companies, setCompanies] = useState([]);
  const [loadingCompanies, setLoadingCompanies] = useState(false);
  const [companySearch, setCompanySearch] = useState("");
  const [togglingCompanyId, setTogglingCompanyId] = useState(null);

  // Load Pending Jobs
  const loadPendingJobs = async () => {
    setLoadingJobs(true);
    try {
      const data = await adminApi.getPendingJobs();
      setPendingJobs(data || []);
    } catch (error) {
      console.error("Lỗi khi tải hàng đợi kiểm duyệt:", error);
    } finally {
      setLoadingJobs(false);
    }
  };

  // Load Categories
  const loadCategories = async () => {
    setLoadingCategories(true);
    try {
      const data = await masterDataApi.getCategories();
      setCategories(data || []);
    } catch (error) {
      console.error("Lỗi khi tải danh sách ngành nghề:", error);
    } finally {
      setLoadingCategories(false);
    }
  };

  // Load All Jobs (for Hot Config)
  const loadAllJobs = async () => {
    setLoadingAllJobs(true);
    try {
      const data = await adminApi.getAllJobs();
      setAllJobs(data || []);
    } catch (error) {
      console.error("Lỗi khi tải toàn bộ tin tuyển dụng:", error);
    } finally {
      setLoadingAllJobs(false);
    }
  };

  // Load Companies
  const loadCompanies = async () => {
    setLoadingCompanies(true);
    try {
      const data = await adminApi.getCompanies();
      setCompanies(data || []);
    } catch (error) {
      console.error("Lỗi khi tải danh sách công ty:", error);
    } finally {
      setLoadingCompanies(false);
    }
  };

  // Load Dashboard Stats
  const loadDashboardStats = async () => {
    setLoadingStats(true);
    try {
      const data = await adminApi.getDashboardStats();
      setDashboardStats(data);
    } catch (error) {
      console.error("Lỗi khi tải thống kê hệ thống:", error);
      showToast("Không thể tải thông tin giám sát hệ thống.", "error");
    } finally {
      setLoadingStats(false);
    }
  };

  useEffect(() => {
    loadDashboardStats();
    loadPendingJobs();
  }, []);

  const filteredPendingJobs = pendingJobs.filter(
    (job) =>
      job.title?.toLowerCase().includes(pendingSearchKeyword.toLowerCase()) ||
      (job.companyName || "Doanh nghiệp ẩn danh")
        .toLowerCase()
        .includes(pendingSearchKeyword.toLowerCase()) ||
      job.categoryName?.toLowerCase().includes(pendingSearchKeyword.toLowerCase())
  );

  // Approve Job Post
  const handleApprove = async (jobId) => {
    if (
      !window.confirm(
        "Bạn có chắc chắn muốn phê duyệt và xuất bản tin tuyển dụng này công khai không?",
      )
    )
      return;

    try {
      await adminApi.reviewJob(jobId, { status: "Approved", reason: "" });
      showToast("Đã phê duyệt và xuất bản tin thành công!", "success");
      setPendingJobs((prev) => prev.filter((job) => job.id !== jobId));
      // Nếu đang có dữ liệu allJobs thì load lại
      if (allJobs.length > 0) loadAllJobs();
    } catch (error) {
      showToast("Phê duyệt thất bại. Vui lòng thử lại!", "error");
    }
  };

  // Open Reject Modal
  const handleOpenRejectModal = (jobId) => {
    setSelectedJobId(jobId);
    setRejectReason("");
    setIsRejectModalOpen(true);
  };

  // Confirm Reject
  const handleConfirmReject = async (e) => {
    e.preventDefault();
    if (!rejectReason.trim()) {
      showToast("Bắt buộc phải nhập lý do từ chối để phản hồi cho doanh nghiệp!", "warning");
      return;
    }

    setActionLoading(true);
    try {
      await adminApi.reviewJob(selectedJobId, {
        status: "Rejected",
        reason: rejectReason.trim(),
      });
      showToast("Đã từ chối bài viết và gửi phản hồi lý do thành công.", "success");
      setPendingJobs((prev) => prev.filter((job) => job.id !== selectedJobId));
      setIsRejectModalOpen(false);
      if (allJobs.length > 0) loadAllJobs();
    } catch (error) {
      showToast("Gửi yêu cầu từ chối thất bại.", "error");
    } finally {
      setActionLoading(false);
    }
  };

  // Create Category
  const handleCreateCategory = async (e) => {
    e.preventDefault();
    if (!newCategoryName.trim()) {
      showToast("Vui lòng nhập tên ngành nghề!", "warning");
      return;
    }

    setCreatingCategory(true);
    try {
      const created = await adminApi.createCategory(newCategoryName.trim());
      setCategories((prev) => [...prev, created]);
      setNewCategoryName("");
      showToast(`Đã tạo ngành nghề "${created.name}" thành công!`, "success");
    } catch (error) {
      console.error("Lỗi khi tạo ngành nghề:", error);
    } finally {
      setCreatingCategory(false);
    }
  };

  // Start Edit Category
  const startEditCategory = (cat) => {
    setEditingCategory(cat);
    setEditCategoryName(cat.name);
  };

  // Cancel Edit
  const cancelEditCategory = () => {
    setEditingCategory(null);
    setEditCategoryName("");
  };

  // Update Category
  const handleUpdateCategory = async (e) => {
    e.preventDefault();
    if (!editCategoryName.trim()) {
      showToast("Tên ngành nghề không được để trống!", "warning");
      return;
    }

    setUpdatingCategory(true);
    try {
      const updated = await adminApi.updateCategory(editingCategory.id, editCategoryName.trim());
      setCategories((prev) =>
        prev.map((c) => (c.id === editingCategory.id ? updated : c))
      );
      setEditingCategory(null);
      setEditCategoryName("");
      showToast("Cập nhật ngành nghề thành công!", "success");
    } catch (error) {
      console.error("Lỗi khi cập nhật ngành nghề:", error);
    } finally {
      setUpdatingCategory(false);
    }
  };

  // Delete Category
  const handleDeleteCategory = async (catId, catName) => {
    if (!window.confirm(`Bạn có chắc chắn muốn xóa ngành nghề "${catName}" không?`)) {
      return;
    }

    try {
      await adminApi.deleteCategory(catId);
      setCategories((prev) => prev.filter((c) => c.id !== catId));
      showToast("Xóa ngành nghề thành công!", "success");
    } catch (error) {
      console.error("Lỗi khi xóa ngành nghề:", error);
    }
  };

  // Toggle IsHot Status
  const handleToggleHot = async (jobId) => {
    setTogglingHotId(jobId);
    try {
      const response = await adminApi.toggleJobHot(jobId);
      const isHotNow = response.isHot;
      setAllJobs((prev) =>
        prev.map((j) => (j.id === jobId ? { ...j, isHot: isHotNow } : j))
      );
      showToast(response.message, "success");
    } catch (error) {
      console.error("Lỗi khi bật/tắt tin nổi bật:", error);
    } finally {
      setTogglingHotId(null);
    }
  };

  // Toggle Company Lock
  const handleToggleLock = async (companyId) => {
    setTogglingCompanyId(companyId);
    try {
      const res = await adminApi.toggleLockCompany(companyId);
      setCompanies(prev => prev.map(c => c.id === companyId ? { ...c, isLocked: res.isLocked } : c));
      showToast(res.message, "success");
    } catch (error) {
      showToast("Thao tác thất bại, vui lòng thử lại!", "error");
    } finally {
      setTogglingCompanyId(null);
    }
  };

  // Toggle Company Verify
  const handleToggleVerify = async (companyId) => {
    setTogglingCompanyId(companyId);
    try {
      const res = await adminApi.toggleVerifyCompany(companyId);
      setCompanies(prev => prev.map(c => c.id === companyId ? { ...c, isVerified: res.isVerified } : c));
      showToast(res.message, "success");
    } catch (error) {
      showToast("Thao tác thất bại, vui lòng thử lại!", "error");
    } finally {
      setTogglingCompanyId(null);
    }
  };

  // Filtered jobs in front-end for Search
  const filteredAllJobs = allJobs.filter((job) => {
    const keyword = jobSearchKeyword.toLowerCase();
    return (
      job.title.toLowerCase().includes(keyword) ||
      (job.companyName && job.companyName.toLowerCase().includes(keyword)) ||
      (job.categoryName && job.categoryName.toLowerCase().includes(keyword))
    );
  });

  const filteredCompanies = companies.filter(c => {
    const kw = companySearch.toLowerCase();
    return c.companyName?.toLowerCase().includes(kw) || c.address?.toLowerCase().includes(kw) || c.email?.toLowerCase().includes(kw);
  });

  return (
    <div className="container-custom py-10 flex flex-col gap-6">
      {/* Tiêu đề trang quản trị */}
      <div className="border-b border-slate-200 pb-4 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-black text-slate-900 tracking-tight">
            Trang Quản Trị Hệ Thống (Admin Portal)
          </h1>
          <p className="text-sm text-slate-500 mt-1">
            Quản trị viên kiểm duyệt tin tuyển dụng của doanh nghiệp và thiết lập các thông số hệ thống.
          </p>
        </div>
      </div>

      {/* Tabs thanh lịch bổ sung Tab 3 cấu hình nổi bật */}
      <div className="flex border-b border-slate-200 gap-1 bg-slate-50/50 p-1 rounded-2xl w-fit flex-wrap">
        <button
          onClick={() => {
            setActiveTab("dashboard");
            loadDashboardStats();
          }}
          className={`px-5 py-2.5 rounded-xl font-bold text-xs cursor-pointer transition-all flex items-center gap-2 ${
            activeTab === "dashboard"
              ? "bg-white text-primary-600 shadow-sm border border-slate-100"
              : "text-slate-500 hover:text-slate-700 hover:bg-white/40"
          }`}
        >
          <LayoutDashboard className="w-4 h-4" /> Giám sát hệ thống
        </button>
        <button
          onClick={() => {
            setActiveTab("jobs");
            loadPendingJobs();
          }}
          className={`px-5 py-2.5 rounded-xl font-bold text-xs cursor-pointer transition-all flex items-center gap-2 ${
            activeTab === "jobs"
              ? "bg-white text-amber-600 shadow-sm border border-slate-100"
              : "text-slate-500 hover:text-slate-700 hover:bg-white/40"
          }`}
        >
          <Briefcase className="w-4 h-4" /> Hàng đợi duyệt bài ({pendingJobs.length})
        </button>
        <button
          onClick={() => {
            setActiveTab("categories");
            loadCategories();
          }}
          className={`px-5 py-2.5 rounded-xl font-bold text-xs cursor-pointer transition-all flex items-center gap-2 ${
            activeTab === "categories"
              ? "bg-white text-indigo-650 shadow-sm border border-slate-100"
              : "text-slate-500 hover:text-slate-700 hover:bg-white/40"
          }`}
        >
          <Layers className="w-4 h-4" /> Quản lý ngành nghề ({categories.length})
        </button>
        <button
          onClick={() => {
            setActiveTab("featured");
            loadAllJobs();
          }}
          className={`px-5 py-2.5 rounded-xl font-bold text-xs cursor-pointer transition-all flex items-center gap-2 ${
            activeTab === "featured"
              ? "bg-white text-rose-650 shadow-sm border border-slate-100"
              : "text-slate-500 hover:text-slate-700 hover:bg-white/40"
          }`}
        >
          <Flame className="w-4 h-4 animate-pulse" /> Cấu hình Tin nổi bật ({allJobs.length})
        </button>
        <button
          onClick={() => {
            setActiveTab("companies");
            loadCompanies();
          }}
          className={`px-5 py-2.5 rounded-xl font-bold text-xs cursor-pointer transition-all flex items-center gap-2 ${
            activeTab === "companies"
              ? "bg-white text-blue-650 shadow-sm border border-slate-100"
              : "text-slate-500 hover:text-slate-700 hover:bg-white/40"
          }`}
        >
          <Building2 className="w-4 h-4" /> Quản lý Công ty ({companies.length})
        </button>
      </div>

      {/* TAB 0: GIÁM SÁT HỆ THỐNG (DASHBOARD) */}
      {activeTab === "dashboard" && (
        <div className="space-y-8 animate-fade-in">
          {loadingStats ? (
            <div className="flex flex-col items-center justify-center py-20 gap-3">
              <div className="w-10 h-10 border-4 border-primary-500 border-t-transparent rounded-full animate-spin"></div>
              <p className="text-slate-500 text-sm font-medium">Đang thu thập dữ liệu giám sát hệ thống...</p>
            </div>
          ) : !dashboardStats ? (
            <div className="text-center py-10 bg-white rounded-2xl border border-slate-100 p-8 shadow-sm">
              <p className="text-slate-500 font-semibold text-sm">Không có dữ liệu giám sát.</p>
            </div>
          ) : (
            <>
              {/* Stat Grid */}
              <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                {/* Card 1: Tuyển dụng */}
                <div className="bg-white border border-slate-100 hover:border-violet-100 rounded-3xl p-6 shadow-[0_4px_25px_rgba(0,0,0,0.01)] transition-all duration-300">
                  <div className="flex justify-between items-start mb-4">
                    <div className="w-12 h-12 bg-violet-50 text-violet-600 rounded-2xl flex items-center justify-center">
                      <Briefcase className="w-5 h-5" />
                    </div>
                    <span className="text-xs bg-slate-50 text-slate-400 font-bold px-2 py-1 rounded-lg">Tin tuyển dụng</span>
                  </div>
                  <h4 className="text-3xl font-black text-slate-800">{dashboardStats.jobs.total}</h4>
                  <div className="grid grid-cols-3 gap-2 mt-4 pt-4 border-t border-slate-50 text-[10px] font-bold">
                    <div>
                      <p className="text-emerald-600">{dashboardStats.jobs.published}</p>
                      <p className="text-slate-400">Đã đăng</p>
                    </div>
                    <div>
                      <p className="text-amber-500">{dashboardStats.jobs.pending}</p>
                      <p className="text-slate-400">Chờ duyệt</p>
                    </div>
                    <div>
                      <p className="text-rose-505">{dashboardStats.jobs.rejected}</p>
                      <p className="text-slate-400">Bị từ chối</p>
                    </div>
                  </div>
                </div>

                {/* Card 2: Doanh nghiệp */}
                <div className="bg-white border border-slate-100 hover:border-blue-100 rounded-3xl p-6 shadow-[0_4px_25px_rgba(0,0,0,0.01)] transition-all duration-300">
                  <div className="flex justify-between items-start mb-4">
                    <div className="w-12 h-12 bg-blue-50 text-blue-600 rounded-2xl flex items-center justify-center">
                      <Building2 className="w-5 h-5" />
                    </div>
                    <span className="text-xs bg-slate-50 text-slate-400 font-bold px-2 py-1 rounded-lg">Doanh nghiệp</span>
                  </div>
                  <h4 className="text-3xl font-black text-slate-800">{dashboardStats.companies.total}</h4>
                  <div className="grid grid-cols-2 gap-2 mt-4 pt-4 border-t border-slate-50 text-[10px] font-bold">
                    <div>
                      <p className="text-indigo-600">{dashboardStats.companies.verified}</p>
                      <p className="text-slate-400">Đã xác thực</p>
                    </div>
                    <div>
                      <p className="text-rose-600">{dashboardStats.companies.locked}</p>
                      <p className="text-slate-400">Đang khóa</p>
                    </div>
                  </div>
                </div>

                {/* Card 3: Ứng viên */}
                <div className="bg-white border border-slate-100 hover:border-emerald-100 rounded-3xl p-6 shadow-[0_4px_25px_rgba(0,0,0,0.01)] transition-all duration-300">
                  <div className="flex justify-between items-start mb-4">
                    <div className="w-12 h-12 bg-emerald-50 text-emerald-600 rounded-2xl flex items-center justify-center">
                      <ShieldCheck className="w-5 h-5" />
                    </div>
                    <span className="text-xs bg-slate-50 text-slate-400 font-bold px-2 py-1 rounded-lg">Ứng viên</span>
                  </div>
                  <h4 className="text-3xl font-black text-slate-800">{dashboardStats.candidates.total}</h4>
                  <div className="flex gap-4 mt-4 pt-4 border-t border-slate-50 text-[10px] font-bold">
                    <div>
                      <p className="text-emerald-600">{dashboardStats.candidates.resumes}</p>
                      <p className="text-slate-400">Hồ sơ CV tải lên</p>
                    </div>
                  </div>
                </div>

                {/* Card 4: Đơn ứng tuyển */}
                <div className="bg-white border border-slate-100 hover:border-rose-100 rounded-3xl p-6 shadow-[0_4px_25px_rgba(0,0,0,0.01)] transition-all duration-300">
                  <div className="flex justify-between items-start mb-4">
                    <div className="w-12 h-12 bg-rose-50 text-rose-600 rounded-2xl flex items-center justify-center">
                      <Activity className="w-5 h-5" />
                    </div>
                    <span className="text-xs bg-slate-50 text-slate-400 font-bold px-2 py-1 rounded-lg">Đơn ứng tuyển</span>
                  </div>
                  <h4 className="text-3xl font-black text-slate-800">{dashboardStats.applications.total}</h4>
                  <div className="grid grid-cols-4 gap-1 mt-4 pt-4 border-t border-slate-50 text-[9px] font-bold leading-tight">
                    <div>
                      <p className="text-indigo-650">{dashboardStats.applications.new}</p>
                      <p className="text-slate-400">Mới nộp</p>
                    </div>
                    <div>
                      <p className="text-amber-500">{dashboardStats.applications.interviewing}</p>
                      <p className="text-slate-400">Phỏng vấn</p>
                    </div>
                    <div>
                      <p className="text-emerald-600">{dashboardStats.applications.accepted}</p>
                      <p className="text-slate-400">Nhận việc</p>
                    </div>
                    <div>
                      <p className="text-rose-505">{dashboardStats.applications.rejected}</p>
                      <p className="text-slate-400">Từ từ chối</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Data Visualization charts / tables */}
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                {/* Left: Category stats bar chart */}
                <div className="bg-white border border-slate-100 rounded-3xl p-6 shadow-[0_4px_25px_rgba(0,0,0,0.01)] lg:col-span-2">
                  <h3 className="font-bold text-slate-800 text-sm mb-6 flex items-center gap-2">
                    <BarChart2 className="w-4 h-4 text-primary-505" />
                    Phân bố việc làm theo Ngành nghề tuyển dụng
                  </h3>
                  <div className="space-y-4">
                    {dashboardStats.categoryStats.length === 0 ? (
                      <p className="text-slate-400 text-xs py-8 text-center">Chưa có số liệu phân loại ngành nghề.</p>
                    ) : (
                      dashboardStats.categoryStats.map((c, i) => {
                        const maxCount = Math.max(...dashboardStats.categoryStats.map(x => x.count), 1);
                        const percentage = (c.count / maxCount) * 100;
                        return (
                          <div key={i} className="space-y-1.5">
                            <div className="flex justify-between text-xs font-semibold">
                              <span className="text-slate-700">{c.categoryName}</span>
                              <span className="text-primary-600">{c.count} công việc</span>
                            </div>
                            <div className="w-full bg-slate-100 h-2.5 rounded-full overflow-hidden">
                              <div
                                className="bg-primary-600 h-full rounded-full transition-all duration-500 animate-slide-right"
                                style={{ width: `${percentage}%` }}
                              />
                            </div>
                          </div>
                        );
                      })
                    )}
                  </div>
                </div>

                {/* Right: Recent Jobs feed */}
                <div className="bg-white border border-slate-100 rounded-3xl p-6 shadow-[0_4px_25px_rgba(0,0,0,0.01)]">
                  <h3 className="font-bold text-slate-800 text-sm mb-6 flex items-center gap-2">
                    <Activity className="w-4 h-4 text-emerald-500" />
                    Hoạt động hệ thống: Việc làm vừa đăng
                  </h3>
                  <div className="space-y-4">
                    {dashboardStats.recentJobs.length === 0 ? (
                      <p className="text-slate-400 text-xs py-8 text-center">Chưa có tin tuyển dụng nào đăng gần đây.</p>
                    ) : (
                      dashboardStats.recentJobs.map((j, i) => (
                        <div key={i} className="flex items-start gap-3 border-b border-slate-50 pb-3 last:border-0 last:pb-0">
                          <div className={`w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0 text-xs font-bold ${
                            j.status === "Published" ? "bg-emerald-50 text-emerald-600" :
                            j.status === "Pending" ? "bg-amber-50 text-amber-600" : "bg-rose-50 text-rose-600"
                          }`}>
                            {j.status === "Published" ? "P" : j.status === "Pending" ? "W" : "R"}
                          </div>
                          <div className="flex-1 min-w-0">
                            <h4 className="font-bold text-slate-800 text-xs truncate leading-snug">{j.title}</h4>
                            <p className="text-[10px] text-slate-505 truncate mt-0.5">{j.companyName}</p>
                          </div>
                          <span className="text-[9px] text-slate-400 whitespace-nowrap">
                            {new Date(j.createdAt).toLocaleDateString("vi-VN")}
                          </span>
                        </div>
                      ))
                    )}
                  </div>
                </div>
              </div>
            </>
          )}
        </div>
      )}

      {/* TAB 1: DUYỆT BÀI ĐĂNG */}
      {activeTab === "jobs" && (
        <div className="space-y-6">
          {loadingJobs ? (
            <div className="flex flex-col items-center justify-center py-20 gap-3">
              <div className="w-10 h-10 border-4 border-amber-500 border-t-transparent rounded-full animate-spin"></div>
              <p className="text-slate-500 text-sm font-medium">Đang tải hàng đợi kiểm duyệt...</p>
            </div>
          ) : pendingJobs.length === 0 ? (
            <div className="text-center py-16 bg-white rounded-3xl border border-slate-100 shadow-sm max-w-2xl mx-auto w-full animate-fade-in flex flex-col items-center justify-center gap-3">
              <CheckCircle2 className="w-12 h-12 text-emerald-500" />
              <p className="text-slate-600 font-bold text-lg">Hàng đợi trống rỗng!</p>
              <p className="text-slate-400 text-xs max-w-xs">
                Toàn bộ các bài đăng tuyển dụng trên hệ thống đã được xử lý sạch sẽ.
              </p>
            </div>
          ) : (
            <div className="space-y-4">
              {/* Tìm kiếm nhanh hàng đợi */}
              <div className="relative max-w-md w-full">
                <input
                  type="text"
                  placeholder="Tìm nhanh theo tiêu đề, tên doanh nghiệp..."
                  value={pendingSearchKeyword}
                  onChange={(e) => setPendingSearchKeyword(e.target.value)}
                  className="w-full bg-white border border-slate-200 focus:border-amber-500 focus:ring-1 focus:ring-amber-500 rounded-xl py-2.5 pl-10 pr-4 text-xs font-semibold text-slate-700 outline-none transition-all shadow-xs"
                />
                <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              </div>

              {filteredPendingJobs.length === 0 ? (
                <div className="text-center py-16 bg-white rounded-3xl border border-slate-100 shadow-sm max-w-2xl mx-auto w-full animate-fade-in flex flex-col items-center justify-center gap-2">
                  <Search className="w-10 h-10 text-slate-300" />
                  <p className="text-slate-600 font-bold text-sm">Không tìm thấy kết quả phù hợp</p>
                  <p className="text-slate-400 text-xs">
                    Thử thay đổi từ khóa tìm kiếm của bạn.
                  </p>
                </div>
              ) : (
                <div className="grid grid-cols-1 gap-4 animate-slide-up">
                  {filteredPendingJobs.map((job) => (
                    <div
                      key={job.id}
                      className="bg-white border border-slate-100 shadow-sm hover:shadow-md rounded-2xl p-5 flex flex-col lg:flex-row justify-between gap-5 relative overflow-hidden"
                    >
                      <div className="absolute top-0 left-0 w-1.5 h-full bg-amber-500" />
                      
                      {/* Cột trái: Nội dung tóm tắt bài đăng */}
                      <div className="flex-1 space-y-3 pl-2">
                        <div className="flex items-center gap-3">
                          <span className="bg-amber-50 text-amber-700 text-[10px] font-bold px-2 py-0.5 rounded-lg border border-amber-100">
                            Chờ kiểm duyệt
                          </span>
                          <span className="text-slate-400 text-xs">
                            Đăng lúc: {new Date(job.createdAt).toLocaleDateString("vi-VN")}
                          </span>
                        </div>
                        <h2 className="text-lg font-bold text-slate-900">{job.title}</h2>
                        <div className="flex items-center gap-4 text-xs font-semibold text-slate-500">
                          <span className="text-primary-600 flex items-center gap-1"><Building2 className="w-3.5 h-3.5 text-slate-400" /> {job.companyName || "Doanh nghiệp ẩn danh"}</span>
                          <span className="flex items-center gap-1"><Layers className="w-3.5 h-3.5 text-slate-400" /> {job.categoryName}</span>
                          <span className="text-rose-500 flex items-center gap-1"><Calendar className="w-3.5 h-3.5 text-rose-450" /> Hạn nộp: {new Date(job.expirationDate).toLocaleDateString("vi-VN")}</span>
                        </div>
                      </div>

                      {/* Cột phải: Cụm nút bấm phê duyệt/từ chối */}
                      <div className="flex lg:flex-col justify-end items-center lg:items-end gap-3 border-t lg:border-t-0 border-slate-100 pt-4 lg:pt-0 flex-shrink-0">
                        <button
                          onClick={() => handleApprove(job.id)}
                          className="bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs px-5 py-2.5 rounded-xl transition-all shadow-sm active:scale-95 w-full lg:w-36 text-center cursor-pointer flex items-center justify-center gap-1"
                        >
                          Phê Duyệt <Check className="w-3.5 h-3.5" />
                        </button>
                        <button
                          onClick={() => handleOpenRejectModal(job.id)}
                          className="bg-rose-50 hover:bg-rose-100 text-rose-600 font-bold text-xs px-5 py-2.5 rounded-xl transition-all border border-rose-200 active:scale-95 w-full lg:w-36 text-center cursor-pointer flex items-center justify-center gap-1"
                        >
                          Từ Chối <X className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}
        </div>
      )}

      {/* TAB 2: QUẢN LÝ NGÀNH NGHỀ */}
      {activeTab === "categories" && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start animate-fade-in">
          {/* Cột 1: Form Thêm mới / Cập nhật */}
          <div className="lg:col-span-1 bg-white border border-slate-100 p-6 rounded-2xl shadow-sm space-y-4">
            <h2 className="text-base font-bold text-slate-900 border-l-4 border-indigo-600 pl-3">
              {editingCategory ? "Cập nhật ngành nghề" : "Thêm ngành nghề mới"}
            </h2>
            
            {editingCategory ? (
              <form onSubmit={handleUpdateCategory} className="space-y-4">
                <div>
                  <label className="block text-xs font-bold text-slate-600 mb-1.5">Tên ngành nghề hiện tại</label>
                  <input
                    type="text"
                    required
                    value={editCategoryName}
                    onChange={(e) => setEditCategoryName(e.target.value)}
                    placeholder="Ví dụ: Công nghệ thông tin..."
                    className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 focus:border-indigo-500 focus:bg-white rounded-xl text-sm font-semibold outline-none transition-all"
                  />
                </div>
                <div className="flex gap-2.5 pt-2">
                  <button
                    type="button"
                    onClick={cancelEditCategory}
                    className="flex-1 px-4 py-2 border border-slate-200 rounded-xl text-xs font-bold text-slate-500 hover:bg-slate-50 cursor-pointer transition-colors"
                  >
                    Hủy bỏ
                  </button>
                  <button
                    type="submit"
                    disabled={updatingCategory}
                    className="flex-1 bg-indigo-600 hover:bg-indigo-700 disabled:opacity-50 text-white font-bold text-xs px-4 py-2 rounded-xl cursor-pointer transition-colors flex items-center justify-center gap-1.5"
                  >
                    {updatingCategory ? "Đang lưu..." : "Cập nhật"}
                  </button>
                </div>
              </form>
            ) : (
              <form onSubmit={handleCreateCategory} className="space-y-4">
                <div>
                  <label className="block text-xs font-bold text-slate-600 mb-1.5">Tên ngành nghề</label>
                  <input
                    type="text"
                    required
                    value={newCategoryName}
                    onChange={(e) => setNewCategoryName(e.target.value)}
                    placeholder="Ví dụ: Du lịch / Nhà hàng..."
                    className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 focus:border-indigo-500 focus:bg-white rounded-xl text-sm font-semibold outline-none transition-all"
                  />
                </div>
                <button
                  type="submit"
                  disabled={creatingCategory}
                  className="w-full bg-indigo-600 hover:bg-indigo-700 disabled:opacity-50 text-white font-bold text-xs px-4 py-2.5 rounded-xl cursor-pointer transition-colors flex items-center justify-center gap-1.5 shadow-sm shadow-indigo-500/15"
                >
                  {creatingCategory ? "Đang tạo..." : (
                    <>
                      <Plus className="w-3.5 h-3.5" /> Thêm Ngành Nghề
                    </>
                  )}
                </button>
              </form>
            )}
          </div>

          {/* Cột 2 & 3: Danh sách Ngành nghề */}
          <div className="lg:col-span-2 bg-white border border-slate-100 p-6 rounded-2xl shadow-sm">
            <h2 className="text-base font-bold text-slate-900 border-l-4 border-indigo-600 pl-3 mb-6">
              Danh sách ngành nghề hiện có
            </h2>

            {loadingCategories ? (
              <div className="flex flex-col items-center justify-center py-16 gap-3">
                <div className="w-8 h-8 border-3 border-indigo-600 border-t-transparent rounded-full animate-spin"></div>
                <p className="text-slate-400 text-xs">Đang tải danh sách ngành nghề...</p>
              </div>
            ) : categories.length === 0 ? (
              <div className="text-center py-10 text-slate-400 text-sm">
                Chưa có ngành nghề nào được lưu trong hệ thống.
              </div>
            ) : (
              <div className="border border-slate-100 rounded-2xl overflow-hidden shadow-xs">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="bg-slate-50/50 text-[10px] font-black text-slate-400 uppercase border-b border-slate-100">
                      <th className="py-3.5 px-4 w-16">ID</th>
                      <th className="py-3.5 px-4">Tên ngành nghề</th>
                      <th className="py-3.5 px-4 w-28 text-right">Thao tác</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 text-sm text-slate-700 font-semibold">
                    {categories.map((cat) => (
                      <tr key={cat.id} className="hover:bg-slate-50/30 transition-colors">
                        <td className="py-3.5 px-4 text-slate-400 font-mono text-xs">{cat.id}</td>
                        <td className="py-3.5 px-4 text-slate-950 font-bold">{cat.name}</td>
                        <td className="py-3.5 px-4 text-right flex justify-end gap-2.5">
                          <button
                            onClick={() => startEditCategory(cat)}
                            className="inline-flex items-center gap-1 text-xs font-bold text-indigo-600 hover:text-indigo-850 hover:underline cursor-pointer"
                          >
                            <Edit2 className="w-3 h-3" /> Sửa
                          </button>
                          <button
                            onClick={() => handleDeleteCategory(cat.id, cat.name)}
                            className="inline-flex items-center gap-1 text-xs font-bold text-rose-600 hover:text-rose-850 hover:underline cursor-pointer"
                          >
                            <Trash2 className="w-3 h-3" /> Xóa
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        </div>
      )}

      {/* TAB 3: CẤU HÌNH TIN NỔI BẬT (HOT JOBS CONFIG) */}
      {activeTab === "featured" && (
        <div className="bg-white border border-slate-100 p-6 rounded-2xl shadow-sm space-y-6 animate-fade-in">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-100 pb-4">
            <div>
              <h2 className="text-base font-bold text-slate-900 border-l-4 border-rose-600 pl-3">
                Thiết lập Tin tuyển dụng nổi bật (IsHot)
              </h2>
              <p className="text-xs text-slate-400 mt-1 font-semibold">
                Các bài đăng tuyển dụng được chọn "Nổi bật" sẽ được ghim dạng card tại khu vực VIP đầu trang chủ.
              </p>
            </div>
            
            {/* Thanh tìm kiếm nhanh tin tuyển dụng */}
            <div className="w-full md:w-80 relative">
              <input
                type="text"
                value={jobSearchKeyword}
                onChange={(e) => setJobSearchKeyword(e.target.value)}
                placeholder="Tìm tin tuyển dụng, công ty..."
                className="w-full pl-9 pr-4 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs font-semibold focus:outline-none focus:ring-2 focus:ring-rose-500/20 focus:border-rose-500 transition-all"
              />
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 w-4 h-4" />
            </div>
          </div>

          {loadingAllJobs ? (
            <div className="flex flex-col items-center justify-center py-16 gap-3">
              <div className="w-8 h-8 border-3 border-rose-500 border-t-transparent rounded-full animate-spin"></div>
              <p className="text-slate-400 text-xs">Đang tải danh sách bài viết...</p>
            </div>
          ) : filteredAllJobs.length === 0 ? (
            <div className="text-center py-10 text-slate-400 text-xs font-semibold">
              Không tìm thấy tin tuyển dụng nào phù hợp điều kiện.
            </div>
          ) : (
            <div className="border border-slate-100 rounded-2xl overflow-hidden shadow-xs">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-slate-50/50 text-[10px] font-black text-slate-400 uppercase border-b border-slate-100">
                    <th className="py-3.5 px-4">Tin tuyển dụng</th>
                    <th className="py-3.5 px-4 w-48">Công ty</th>
                    <th className="py-3.5 px-4 w-32">Trạng thái duyệt</th>
                    <th className="py-3.5 px-4 w-28 text-center">Nổi bật (HOT)</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 text-xs text-slate-700 font-semibold">
                  {filteredAllJobs.map((job) => (
                    <tr key={job.id} className="hover:bg-slate-50/30 transition-colors">
                      <td className="py-3.5 px-4">
                        <div className="font-bold text-slate-900 text-sm">{job.title}</div>
                        <div className="text-slate-400 text-[10px] mt-0.5 flex items-center gap-1.5">
                          <span className="flex items-center gap-0.5">
                            <Layers className="w-3 h-3 text-slate-400" /> {job.categoryName}
                          </span>
                          <span>|</span>
                          <span className="flex items-center gap-0.5">
                            <Calendar className="w-3 h-3 text-slate-400" /> Hạn: {new Date(job.expirationDate).toLocaleDateString("vi-VN")}
                          </span>
                        </div>
                      </td>
                      <td className="py-3.5 px-4 text-slate-700 font-bold">{job.companyName || "Ẩn danh"}</td>
                      <td className="py-3.5 px-4">
                        <span className={`px-2 py-0.5 rounded-lg text-[9px] font-bold border ${
                          job.status === "Published"
                            ? "bg-emerald-50 border-emerald-100 text-emerald-700"
                            : job.status === "Pending"
                              ? "bg-amber-50 border-amber-100 text-amber-700"
                              : "bg-rose-50 border-rose-100 text-rose-700"
                        }`}>
                          {job.status === "Published" ? "Công khai" : job.status === "Pending" ? "Chờ duyệt" : "Từ chối"}
                        </span>
                      </td>
                      <td className="py-3.5 px-4 text-center">
                        <div className="flex items-center justify-center">
                          {/* Toggle Switch Button */}
                          <button
                            type="button"
                            disabled={togglingHotId !== null}
                            onClick={() => handleToggleHot(job.id)}
                            className={`w-11 h-6 flex items-center rounded-full p-1 cursor-pointer transition-all duration-300 ${
                              job.isHot ? "bg-rose-500 justify-end" : "bg-slate-200 justify-start"
                            } ${togglingHotId === job.id ? "opacity-50" : ""}`}
                          >
                            <span className="bg-white w-4 h-4 rounded-full shadow-md transition-all duration-300"></span>
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      )}

      {/* TAB 4: QUẢN LÝ CÔNG TY */}
      {activeTab === "companies" && (
        <div className="bg-white border border-slate-100 p-6 rounded-2xl shadow-sm space-y-6 animate-fade-in">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-100 pb-4">
            <div>
              <h2 className="text-base font-bold text-slate-900 border-l-4 border-blue-600 pl-3">
                Quản lý Doanh nghiệp trên hệ thống
              </h2>
              <p className="text-xs text-slate-400 mt-1 font-semibold">
                Xem, xác thực và khóa các tài khoản công ty tuyển dụng.
              </p>
            </div>
            <div className="w-full md:w-80 relative">
              <input
                type="text"
                value={companySearch}
                onChange={(e) => setCompanySearch(e.target.value)}
                placeholder="Tìm công ty theo tên, địa chỉ..."
                className="w-full pl-9 pr-4 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs font-semibold focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all"
              />
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 w-4 h-4" />
            </div>
          </div>

          {loadingCompanies ? (
            <div className="flex flex-col items-center justify-center py-16 gap-3">
              <div className="w-8 h-8 border-3 border-blue-500 border-t-transparent rounded-full animate-spin"></div>
              <p className="text-slate-400 text-xs">Đang tải danh sách công ty...</p>
            </div>
          ) : filteredCompanies.length === 0 ? (
            <div className="text-center py-10 text-slate-400 text-xs font-semibold">
              Không tìm thấy công ty phù hợp.
            </div>
          ) : (
            <div className="border border-slate-100 rounded-2xl overflow-hidden shadow-xs">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-slate-50/50 text-[10px] font-black text-slate-400 uppercase border-b border-slate-100">
                    <th className="py-3.5 px-4">Công ty</th>
                    <th className="py-3.5 px-4 w-40">Email tài khoản</th>
                    <th className="py-3.5 px-4 w-24 text-center">Tin đăng</th>
                    <th className="py-3.5 px-4 w-28 text-center">Xác thực</th>
                    <th className="py-3.5 px-4 w-24 text-center">Trạng thái</th>
                    <th className="py-3.5 px-4 w-32 text-center">Thao tác</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 text-xs text-slate-700 font-semibold">
                  {filteredCompanies.map((company) => (
                    <tr key={company.id} className={`hover:bg-slate-50/30 transition-colors ${company.isLocked ? 'opacity-60 bg-red-50/20' : ''}`}>
                      <td className="py-3.5 px-4">
                        <div className="font-bold text-slate-900 text-sm">{company.companyName}</div>
                        {company.address && (
                          <div className="text-slate-400 text-[10px] mt-0.5">{company.address}</div>
                        )}
                      </td>
                      <td className="py-3.5 px-4 text-slate-500">{company.email || "—"}</td>
                      <td className="py-3.5 px-4 text-center">
                        <span className="bg-slate-100 text-slate-700 px-2 py-0.5 rounded-lg text-[10px] font-bold">
                          {company.jobCount} tin
                        </span>
                      </td>
                      <td className="py-3.5 px-4 text-center">
                        {company.isVerified ? (
                          <span className="inline-flex items-center gap-1 bg-blue-50 text-blue-700 text-[10px] font-bold px-2 py-0.5 rounded-lg border border-blue-100">
                            <ShieldCheck className="w-3 h-3" /> Đã xác thực
                          </span>
                        ) : (
                          <span className="inline-flex items-center gap-1 bg-slate-50 text-slate-500 text-[10px] font-bold px-2 py-0.5 rounded-lg border border-slate-200">
                            Chưa xác thực
                          </span>
                        )}
                      </td>
                      <td className="py-3.5 px-4 text-center">
                        {company.isLocked ? (
                          <span className="inline-flex items-center gap-1 bg-rose-50 text-rose-600 text-[10px] font-bold px-2 py-0.5 rounded-lg border border-rose-100">
                            <Lock className="w-3 h-3" /> Đã khóa
                          </span>
                        ) : (
                          <span className="inline-flex items-center gap-1 bg-emerald-50 text-emerald-700 text-[10px] font-bold px-2 py-0.5 rounded-lg border border-emerald-100">
                            Hoạt động
                          </span>
                        )}
                      </td>
                      <td className="py-3.5 px-4 text-center">
                        <div className="flex items-center justify-center gap-2">
                          <button
                            onClick={() => handleToggleVerify(company.id)}
                            disabled={togglingCompanyId === company.id}
                            title={company.isVerified ? "Hủy xác thực" : "Xác thực công ty"}
                            className={`p-1.5 rounded-lg transition-all cursor-pointer disabled:opacity-50 ${
                              company.isVerified
                                ? "bg-blue-50 text-blue-600 hover:bg-blue-100"
                                : "bg-slate-100 text-slate-500 hover:bg-blue-50 hover:text-blue-600"
                            }`}
                          >
                            <ShieldCheck className="w-3.5 h-3.5" />
                          </button>
                          <button
                            onClick={() => handleToggleLock(company.id)}
                            disabled={togglingCompanyId === company.id}
                            title={company.isLocked ? "Mở khóa công ty" : "Khóa tài khoản công ty"}
                            className={`p-1.5 rounded-lg transition-all cursor-pointer disabled:opacity-50 ${
                              company.isLocked
                                ? "bg-emerald-50 text-emerald-600 hover:bg-emerald-100"
                                : "bg-rose-50 text-rose-600 hover:bg-rose-100"
                            }`}
                          >
                            {company.isLocked ? <Unlock className="w-3.5 h-3.5" /> : <Lock className="w-3.5 h-3.5" />}
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      )}

      {/* --- REJECT PROMPT MODAL (Bắt buộc nhập lý do) --- */}
      {isRejectModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-xs p-4 animate-fade-in">
          <div className="bg-white w-full max-w-md p-6 rounded-2xl shadow-lg border border-slate-100 relative animate-slide-up">
            <h3 className="text-lg font-bold text-slate-900 mb-1">
              Lý do từ chối bài đăng
            </h3>
            <p className="text-xs text-slate-400 mb-4 font-semibold">
              Nội dung này sẽ hiển thị trực tiếp cho Nhà tuyển dụng để họ biết đường chỉnh sửa lại thông tin.
            </p>

            <form onSubmit={handleConfirmReject} className="space-y-4">
              <div>
                <textarea
                  rows="4"
                  required
                  value={rejectReason}
                  onChange={(e) => setRejectReason(e.target.value)}
                  placeholder="Ví dụ: Nội dung tuyển dụng chứa thông tin liên hệ cá nhân bên ngoài / Sai lệch thông tin mức lương đề xuất..."
                  className="w-full px-4 py-2.5 bg-slate-50 border border-slate-200 rounded-2xl text-sm font-semibold focus:outline-none focus:ring-2 focus:ring-rose-500/20 focus:border-rose-500 focus:bg-white transition-all outline-none"
                ></textarea>
              </div>

              <div className="flex gap-2.5 justify-end pt-2">
                <button
                  type="button"
                  onClick={() => setIsRejectModalOpen(false)}
                  className="px-4 py-2 border border-slate-200 rounded-xl text-xs font-bold text-slate-500 hover:bg-slate-50 cursor-pointer transition-colors"
                >
                  Hủy bỏ
                </button>
                <button
                  type="submit"
                  disabled={actionLoading}
                  className="px-5 py-2 bg-rose-600 hover:bg-rose-700 disabled:opacity-50 text-white text-xs font-bold rounded-xl shadow-sm transition-colors cursor-pointer"
                >
                  {actionLoading ? "Đang xử lý..." : "Xác nhận từ chối"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminDashboard;
