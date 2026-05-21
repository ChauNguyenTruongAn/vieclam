// File: src/App.jsx
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import MainLayout from "./layouts/MainLayout";
import HomePage from "./pages/HomePage";
import LoginPage from "./pages/LoginPage";

// Định nghĩa cấu trúc các tuyến đường (Routes)
const router = createBrowserRouter([
  {
    path: "/",
    element: <MainLayout />, // MainLayout bao bọc toàn bộ hệ thống
    children: [
      {
        index: true, // index: true nghĩa là khi vào url '/' thì render element này
        element: <HomePage />,
      },
      {
        path: "login",
        element: <LoginPage />,
      },
      {
        path: "jobs",
        element: (
          <div className="container-custom py-12 font-bold text-xl">
            Danh sách việc làm
          </div>
        ),
      },
    ],
  },
  // Nếu sau này bạn có Layout dành riêng cho Admin (không có Footer chẳng hạn),
  // bạn sẽ định nghĩa một Object mới ở đây, ngang hàng với Object path: '/'
]);

function App() {
  return <RouterProvider router={router} />;
}

export default App;
