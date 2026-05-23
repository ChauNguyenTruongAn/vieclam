import { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { Search, Filter, X, Trash2, LayoutGrid, List } from "lucide-react";
import { jobApi } from "../services/jobApi";
import { masterDataApi } from "../services/masterDataApi";
import { useAuth } from "../contexts/AuthContext";
import { profileApi } from "../services/profileApi";
import JobCard from "../components/JobCard";

const JOB_LEVELS = [
  { value: "0", label: "Thực tập sinh (Intern)" },
  { value: "1", label: "Fresher" },
  { value: "2", label: "Junior" },
  { value: "3", label: "Senior" },
  { value: "4", label: "Trưởng nhóm / Quản lý" }
];

const WORK_TYPES = [
  { value: "0", label: "Toàn thời gian" },
  { value: "1", label: "Bán thời gian" },
  { value: "2", label: "Remote (Từ xa)" },
  { value: "3", label: "Hybrid" },
  { value: "4", label: "Tự do (Freelance)" }
];

const JobsPage = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const { user } = useAuth();

  // States quản lý danh sách việc làm và hiển thị
  const [jobs, setJobs] = useState([]);
  const [totalItems, setTotalItems] = useState(0);
  const [totalPages, setTotalPages] = useState(1);
  const [loading, setLoading] = useState(true);
  const [viewMode, setViewMode] = useState(() => localStorage.getItem("jobsViewMode") || "list");

  // States bộ lọc ngành nghề & địa điểm
  const [categories, setCategories] = useState([]);
  const [locations, setLocations] = useState([]);
  
  // State thống kê thực tế từ database
  const [stats, setStats] = useState({ activeJobsCount: 0, companiesCount: 0, applicationsCount: 0 });
  
  // State kỹ năng ứng viên để tính độ tương thích
  const [candidateSkills, setCandidateSkills] = useState(null);

  // Trích xuất các tham số từ URL
  const keyword = searchParams.get("keyword") || "";
  const locationId = searchParams.get("locationId") || "";
  const categoryId = searchParams.get("categoryId") || "";
  const jobLevel = searchParams.get("jobLevel") || "";
  const workType = searchParams.get("workType") || "";
  const minSalary = searchParams.get("minSalary") || "";
  const pageNumber = parseInt(searchParams.get("pageNumber") || "1");

  // Đồng bộ viewMode vào localStorage
  useEffect(() => {
    localStorage.setItem("jobsViewMode", viewMode);
  }, [viewMode]);

  // Tải kỹ năng của ứng viên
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
  }, [user]);

  // Load danh mục, địa điểm & thống kê làm dữ liệu bộ lọc
  useEffect(() => {
    const fetchFiltersData = async () => {
      try {
        const [categoriesData, locationsData, statsData] = await Promise.all([
          masterDataApi.getCategories(),
          masterDataApi.getLocations(),
          masterDataApi.getStats()
        ]);
        setCategories(categoriesData || []);
        setLocations(locationsData || []);
        if (statsData) {
          setStats(statsData);
        }
      } catch (error) {
        console.error("Lỗi khi tải danh sách bộ lọc và thống kê:", error);
      }
    };
    fetchFiltersData();
  }, []);

  // Khởi chạy API khi tham số thay đổi
  useEffect(() => {
    const fetchJobs = async () => {
      setLoading(true);
      try {
        const queryParams = {
          keyword,
          locationId: locationId ? parseInt(locationId) : undefined,
          categoryId: categoryId ? parseInt(categoryId) : undefined,
          jobLevel: jobLevel !== "" ? parseInt(jobLevel) : undefined,
          workType: workType !== "" ? parseInt(workType) : undefined,
          minSalary: minSalary !== "" ? parseInt(minSalary) : undefined,
          pageNumber,
          pageSize: 6 // Phân bổ 6 bài/trang để đều cho cả grid (2-3 cột) và list
        };

        const response = await jobApi.searchJobs(queryParams);
        setJobs(response.items || []);
        setTotalItems(response.totalItems || 0);
        setTotalPages(response.totalPages || 1);
      } catch (error) {
        console.error("Lỗi khi tìm kiếm việc làm:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchJobs();
  }, [keyword, locationId, categoryId, jobLevel, workType, minSalary, pageNumber]);

  // Cập nhật tham số tìm kiếm động lên URL
  const updateFilter = (name, value) => {
    const nextParams = new URLSearchParams(searchParams);
    if (value) {
      nextParams.set(name, value);
    } else {
      nextParams.delete(name);
    }
    nextParams.set("pageNumber", "1"); // Reset về trang 1 khi lọc
    setSearchParams(nextParams);
  };

  // Nút xóa tất cả bộ lọc
  const handleClearFilters = () => {
    setSearchParams({});
  };

  // Phân trang
  const handlePageChange = (newPage) => {
    if (newPage < 1 || newPage > totalPages) return;
    const nextParams = new URLSearchParams(searchParams);
    nextParams.set("pageNumber", newPage.toString());
    setSearchParams(nextParams);
  };

  const isFiltered = keyword || locationId || categoryId || jobLevel || workType || minSalary;

  return (
    <div className="bg-slate-50/50 min-h-screen py-8">
      <div className="container-custom">
        {/* Banner thống kê thị trường việc làm */}
        <div className="bg-white rounded-3xl p-6 border border-slate-100/70 shadow-sm mb-8 flex flex-col md:flex-row justify-between items-center gap-6 animate-fade-in">
          <div className="flex-1">
            <h1 className="text-2xl font-black text-slate-900 tracking-tight">Thị Trường Việc Làm Hôm Nay</h1>
            <p className="text-sm text-slate-500 mt-1">Cập nhật liên tục cơ hội việc làm mới và phù hợp nhất từ doanh nghiệp.</p>
          </div>
          <div className="flex items-center gap-4 flex-wrap md:flex-nowrap w-full md:w-auto">
            <div className="bg-slate-50 p-4 rounded-2xl border border-slate-100 flex-1 min-w-[125px] text-center shadow-2xs">
              <div className="text-xl font-black text-primary-600">
                {stats.activeJobsCount?.toLocaleString() || "0"}+
              </div>
              <div className="text-[10px] font-bold text-slate-400 uppercase tracking-wider mt-1">Việc làm mới</div>
            </div>
            <div className="bg-slate-50 p-4 rounded-2xl border border-slate-100 flex-1 min-w-[125px] text-center shadow-2xs">
              <div className="text-xl font-black text-indigo-600">
                {stats.companiesCount?.toLocaleString() || "0"}+
              </div>
              <div className="text-[10px] font-bold text-slate-400 uppercase tracking-wider mt-1">Nhà tuyển dụng</div>
            </div>
            <div className="bg-slate-50 p-4 rounded-2xl border border-slate-100 flex-1 min-w-[125px] text-center shadow-2xs">
              <div className="text-xl font-black text-rose-500">
                {stats.applicationsCount?.toLocaleString() || "0"}+
              </div>
              <div className="text-[10px] font-bold text-slate-400 uppercase tracking-wider mt-1">Lượt ứng tuyển</div>
            </div>
          </div>
        </div>

        {/* Layout hai cột: Trái Sidebar, Phải kết quả */}
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          
          {/* CỘT 1: SIDEBAR BỘ LỌC */}
          <div className="lg:col-span-1">
            <div className="bg-white border border-slate-100 rounded-3xl p-6 shadow-xs sticky top-20 flex flex-col gap-6">
              <div className="flex items-center justify-between border-b border-slate-100 pb-4">
                <h2 className="text-base font-bold text-slate-800 flex items-center gap-2">
                  <Filter className="w-4 h-4 text-primary-600" /> Bộ lọc tìm kiếm
                </h2>
                {isFiltered && (
                  <button
                    onClick={handleClearFilters}
                    className="text-xs font-bold text-rose-600 hover:text-rose-700 transition-colors cursor-pointer flex items-center gap-1"
                  >
                    <Trash2 className="w-3 h-3" /> Xóa tất cả
                  </button>
                )}
              </div>

              {/* Bộ lọc 1: Từ khóa */}
              <div className="flex flex-col gap-2">
                <label className="text-xs font-bold text-slate-500 uppercase tracking-wider">Từ khóa</label>
                <div className="relative">
                  <input
                    type="text"
                    placeholder="Tên công việc, công ty..."
                    value={keyword}
                    onChange={(e) => updateFilter("keyword", e.target.value)}
                    className="w-full pl-3 pr-8 py-2.5 bg-slate-50/50 border border-slate-200 rounded-xl text-slate-850 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-primary-500/20 focus:border-primary-500 text-sm transition-all"
                  />
                  {keyword && (
                    <button
                      onClick={() => updateFilter("keyword", "")}
                      className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 cursor-pointer"
                    >
                      <X className="w-3.5 h-3.5" />
                    </button>
                  )}
                </div>
              </div>

              {/* Bộ lọc 2: Địa điểm */}
              <div className="flex flex-col gap-2">
                <label className="text-xs font-bold text-slate-500 uppercase tracking-wider">Địa điểm</label>
                <select
                  value={locationId}
                  onChange={(e) => updateFilter("locationId", e.target.value)}
                  className="w-full px-3 py-2.5 bg-slate-50/50 border border-slate-200 rounded-xl text-slate-700 focus:outline-none focus:ring-2 focus:ring-primary-500/20 focus:border-primary-500 text-sm cursor-pointer transition-all"
                >
                  <option value="">Tất cả địa điểm</option>
                  {locations.map((loc) => (
                    <option key={loc.id} value={loc.id}>
                      {loc.name}
                    </option>
                  ))}
                </select>
              </div>

              {/* Bộ lọc 3: Ngành nghề */}
              <div className="flex flex-col gap-2">
                <label className="text-xs font-bold text-slate-500 uppercase tracking-wider">Ngành nghề</label>
                <select
                  value={categoryId}
                  onChange={(e) => updateFilter("categoryId", e.target.value)}
                  className="w-full px-3 py-2.5 bg-slate-50/50 border border-slate-200 rounded-xl text-slate-700 focus:outline-none focus:ring-2 focus:ring-primary-500/20 focus:border-primary-500 text-sm cursor-pointer transition-all"
                >
                  <option value="">Tất cả ngành nghề</option>
                  {categories.map((cat) => (
                    <option key={cat.id} value={cat.id}>
                      {cat.name}
                    </option>
                  ))}
                </select>
              </div>

              {/* Bộ lọc 4: Lương tối thiểu */}
              <div className="flex flex-col gap-2">
                <label className="text-xs font-bold text-slate-500 uppercase tracking-wider">Lương tối thiểu</label>
                <select
                  value={minSalary}
                  onChange={(e) => updateFilter("minSalary", e.target.value)}
                  className="w-full px-3 py-2.5 bg-slate-50/50 border border-slate-200 rounded-xl text-slate-700 focus:outline-none focus:ring-2 focus:ring-primary-500/20 focus:border-primary-500 text-sm cursor-pointer transition-all font-semibold"
                >
                  <option value="">Tất cả mức lương</option>
                  <option value="5000000">Từ 5 triệu</option>
                  <option value="10000000">Từ 10 triệu</option>
                  <option value="15000000">Từ 15 triệu</option>
                  <option value="20000000">Từ 20 triệu</option>
                  <option value="30000000">Từ 30 triệu</option>
                  <option value="50000000">Từ 50 triệu</option>
                </select>
              </div>

              {/* Bộ lọc 5: Cấp bậc */}
              <div className="flex flex-col gap-2">
                <label className="text-xs font-bold text-slate-500 uppercase tracking-wider">Cấp bậc chuyên môn</label>
                <select
                  value={jobLevel}
                  onChange={(e) => updateFilter("jobLevel", e.target.value)}
                  className="w-full px-3 py-2.5 bg-slate-50/50 border border-slate-200 rounded-xl text-slate-700 focus:outline-none focus:ring-2 focus:ring-primary-500/20 focus:border-primary-500 text-sm cursor-pointer transition-all"
                >
                  <option value="">Tất cả cấp bậc</option>
                  {JOB_LEVELS.map((lvl) => (
                    <option key={lvl.value} value={lvl.value}>
                      {lvl.label}
                    </option>
                  ))}
                </select>
              </div>

              {/* Bộ lọc 6: Hình thức làm việc */}
              <div className="flex flex-col gap-2">
                <label className="text-xs font-bold text-slate-500 uppercase tracking-wider">Hình thức làm việc</label>
                <select
                  value={workType}
                  onChange={(e) => updateFilter("workType", e.target.value)}
                  className="w-full px-3 py-2.5 bg-slate-50/50 border border-slate-200 rounded-xl text-slate-700 focus:outline-none focus:ring-2 focus:ring-primary-500/20 focus:border-primary-500 text-sm cursor-pointer transition-all"
                >
                  <option value="">Tất cả hình thức</option>
                  {WORK_TYPES.map((type) => (
                    <option key={type.value} value={type.value}>
                      {type.label}
                    </option>
                  ))}
                </select>
              </div>
            </div>
          </div>

          {/* CỘT 2: KẾT QUẢ TÌM KIẾM */}
          <div className="lg:col-span-3 flex flex-col gap-6">
            {/* Header thông tin tìm kiếm */}
            <div className="bg-white border border-slate-100 rounded-3xl p-6 shadow-xs flex items-center justify-between">
              <div>
                <h1 className="text-xl font-extrabold text-slate-900">
                  Việc làm phù hợp
                </h1>
                <p className="text-xs text-slate-500 mt-1 font-medium">
                  Tìm thấy <span className="text-primary-600 font-bold">{totalItems}</span> cơ hội việc làm tuyển dụng
                </p>
              </div>

              {/* View Switcher */}
              <div className="flex bg-slate-50 p-1 rounded-xl border border-slate-150 gap-1 flex-shrink-0">
                <button
                  onClick={() => setViewMode("list")}
                  className={`p-2 rounded-lg transition-all cursor-pointer ${
                    viewMode === "list"
                      ? "bg-white text-primary-600 shadow-xs scale-100 font-bold"
                      : "text-slate-400 hover:text-slate-600"
                  }`}
                  title="Xem dạng danh sách"
                >
                  <List className="w-4 h-4" />
                </button>
                <button
                  onClick={() => setViewMode("grid")}
                  className={`p-2 rounded-lg transition-all cursor-pointer ${
                    viewMode === "grid"
                      ? "bg-white text-primary-600 shadow-xs scale-100 font-bold"
                      : "text-slate-400 hover:text-slate-600"
                  }`}
                  title="Xem dạng lưới"
                >
                  <LayoutGrid className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* List/Grid việc làm */}
            {loading ? (
              <div className="bg-white border border-slate-100 rounded-3xl p-16 flex flex-col items-center justify-center gap-4 shadow-sm">
                <div className="w-8 h-8 border-3 border-primary-500 border-t-transparent rounded-full animate-spin"></div>
                <p className="text-slate-500 text-xs font-bold">Đang cập nhật danh sách việc làm...</p>
              </div>
            ) : jobs.length === 0 ? (
              <div className="bg-white border border-slate-100 rounded-3xl p-16 text-center flex flex-col items-center justify-center gap-3 shadow-sm">
                <div className="w-14 h-14 bg-slate-50 rounded-full flex items-center justify-center text-slate-400 shadow-inner">
                  <Search className="w-6 h-6" />
                </div>
                <p className="text-slate-700 font-bold text-sm">Không tìm thấy công việc phù hợp</p>
                <p className="text-slate-400 text-xs max-w-xs mx-auto">
                  Hãy thử điều chỉnh lại bộ lọc tìm kiếm hoặc từ khóa để có thêm nhiều kết quả hơn nhé!
                </p>
              </div>
            ) : (
              <div className={viewMode === "grid" ? "grid grid-cols-1 md:grid-cols-2 gap-4 animate-slide-up" : "flex flex-col gap-4 animate-slide-up"}>
                {jobs.map((job) => (
                  <JobCard key={job.id} job={job} variant={viewMode} userSkills={candidateSkills} />
                ))}
              </div>
            )}

            {/* Điều hướng phân trang */}
            {totalPages > 1 && !loading && (
              <div className="flex items-center justify-center gap-2 mt-4 bg-white border border-slate-100 py-3.5 px-6 rounded-2xl shadow-xs w-fit mx-auto">
                <button
                  onClick={() => handlePageChange(pageNumber - 1)}
                  disabled={pageNumber === 1}
                  className="px-3.5 py-1.5 border border-slate-200 rounded-xl text-xs font-bold bg-white text-slate-700 hover:bg-slate-50 disabled:opacity-40 disabled:hover:bg-white cursor-pointer transition-colors"
                >
                  Trước
                </button>

                <div className="text-xs text-slate-600 font-bold px-4">
                  Trang {pageNumber} / {totalPages}
                </div>

                <button
                  onClick={() => handlePageChange(pageNumber + 1)}
                  disabled={pageNumber === totalPages}
                  className="px-3.5 py-1.5 border border-slate-200 rounded-xl text-xs font-bold bg-white text-slate-700 hover:bg-slate-50 disabled:opacity-40 disabled:hover:bg-white cursor-pointer transition-colors"
                >
                  Sau
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default JobsPage;
