import { Navigate, Route, Routes, useLocation } from "react-router-dom";

import Dasboard from "../page/owner/dasboard/Dasboard";
import QuanLyPhong from "../page/owner/phong/QuanLyPhong";

import DangKy from "../page/auth/dangky/DangKy";
import DangNhap from "../page/auth/dangnhap/DangNhap";
import DangKyThongTin from "../page/owner/homestay/DangKyThongTin";

import ClientLayout from "../page/client/layout/ClientLayout";
import Home from "../page/client/home/Home";
import QuanLyTheLoai from "../page/admin/theloaitienich/QuanLyTheLoai";
import QuanLyTienIch from "../page/admin/tienichcoso/QuanLyTienIch";
import QuanLyDichVu from "../page/admin/dichvu/QuanLyDichVu";
import ProfilePage from "../page/owner/profile/ProfilePage";
import AdminDasboard from "../page/admin/dasboard/AdminDasboard";
import LayoutOwner from "../page/owner/layout/LayoutOwner";
import LayoutAdmin from "../page/admin/layout/LayoutAdmin";
import QuanLyOwner from "../page/admin/homestayowner/QuanLyOwner";
import QuanLyHomeStay from "../page/admin/homestay/QuanLyHomeStay";
import QuanLyUser from "../page/admin/user/QuanLyUser";
import HoSo from "../page/owner/homestay/HoSo";
import QuanLyGiuong from "../page/admin/giuong/QuanLyGiuong";
import QuanLyGiaPhong from "../page/owner/giaphong/QuanLyGiaPhong";
import ChiTietHomeStay from "../page/client/homestay/ChiTietHomeStay";
import ChiTietPhong from "../page/client/phong/ChiTietPhong";
import ChiTietDatPhong from "../page/client/datphong/ChiTietDatPhong";
import DanhSachHomeStay from "../page/client/homestay/DanhSachHomeStay";
import Profile from "../page/client/profile/Profile";
import About from "../page/client/home/About";
import KhamPhaHomeStay from "../page/client/homestay/KhamPhaHomeStay";
import QuanLyKhuyenMai from "../page/owner/khuyenMai/QuanLyKhuyenMai";
import QuanLyUuDai from "../page/admin/khuyenMai/QuanLyUuDai";
import UuDai from "../page/client/uudai/UuDai";
import QuanLyDatPhong from "../page/owner/datphong/QuanLyDatPhong";
import LichSuDatPhong from "../page/client/thanhtoan/LichSuDatPhong";
import DanhGiaTuKhach from "../page/owner/danhGia/DanhGiaTuKhach";
import { useAuth } from "../context/AuthContext";
import ChatPage from "../components/chat/ChatPage";
import { SUPPORT_TEAM_ID } from "../types/chat";
import ThanhToan from "../page/client/thanhtoan/ThanhToan";
import LichSuThanhToanPage from "../page/owner/thanhtoan/LichSuThanhToanPage";

function getDefaultRouteByRole(vaiTro?: string) {
  const role = (vaiTro || "").replace("ROLE_", "").toUpperCase();
  if (role === "ADMIN" || role === "SUPER_ADMIN") {
    return "/admin/tong-quan";
  }
  if (role === "OWNER") {
    return "/tong-quan";
  }
  return "/";
}

function ProtectedRoute({
  children,
  allowedRoles,
}: {
  children: React.ReactNode;
  allowedRoles?: string[];
}) {
  const { nguoiDung } = useAuth();
  const location = useLocation();

  if (!nguoiDung?.id) {
    return <Navigate to="/dang-nhap" state={{ from: location }} replace />;
  }

  const role = (nguoiDung.vaiTro || "").replace("ROLE_", "").toUpperCase();
  if (allowedRoles && !allowedRoles.includes(role)) {
    return <Navigate to={getDefaultRouteByRole(nguoiDung.vaiTro)} replace />;
  }

  return <>{children}</>;
}

function HomeRedirect() {
  const { nguoiDung } = useAuth();

  if (nguoiDung?.id) {
    const target = getDefaultRouteByRole(nguoiDung.vaiTro);
    if (target !== "/") {
      return <Navigate to={target} replace />;
    }
  }

  return <Home />;
}

function GuestRoute({ children }: { children: React.ReactNode }) {
  const { nguoiDung } = useAuth();

  if (nguoiDung?.id) {
    return <Navigate to={getDefaultRouteByRole(nguoiDung.vaiTro)} replace />;
  }

  return <>{children}</>;
}

function ChatRoute({ isAdminRoute = false }: { isAdminRoute?: boolean }) {
  const { nguoiDung } = useAuth();
  if (!nguoiDung?.id) return <Navigate to="/dang-nhap" replace />;

  const hoTen =
    nguoiDung.hoTen?.replace(/\+/g, " ") ||
    (isAdminRoute ? "Admin" : "Chủ HomeStay");

  return (
    <ChatPage
      isAdmin={isAdminRoute}
      realUserName={hoTen}
      currentUser={{
        id: isAdminRoute ? SUPPORT_TEAM_ID : String(nguoiDung.id),
        name: isAdminRoute ? "Hỗ trợ StayWise" : hoTen,
        avatar: nguoiDung.anhDaiDien || "",
      }}
      initialReceiver={
        !isAdminRoute
          ? { id: SUPPORT_TEAM_ID, name: "Hỗ trợ StayWise" }
          : undefined
      }
    />
  );
}

function AppRoutes() {
  return (
    <Routes>
      {/* Trang xác thực */}
      <Route
        path="/dang-ky"
        element={
          <GuestRoute>
            <DangKy />
          </GuestRoute>
        }
      />
      <Route
        path="/dang-nhap"
        element={
          <GuestRoute>
            <DangNhap />
          </GuestRoute>
        }
      />

      {/* Giao diện khách hàng (Public) */}
      <Route path="/" element={<ClientLayout />}>
        <Route index element={<HomeRedirect />} />
        <Route path="/homestay/:id" element={<ChiTietHomeStay />} />
        <Route path="/chon-phong" element={<ChiTietPhong />} />
        <Route path="/homestay" element={<DanhSachHomeStay />} />
        <Route path="/uu-dai" element={<UuDai />} />
        <Route path="/ve-chung-toi" element={<About />} />
        <Route path="/kham-pha" element={<KhamPhaHomeStay />} />

        {/* Các trang khách hàng yêu cầu đăng nhập */}
        <Route
          path="/chi-tiet-dat"
          element={
            <ProtectedRoute>
              <ChiTietDatPhong />
            </ProtectedRoute>
          }
        />
        <Route
          path="/tai-khoan"
          element={
            <ProtectedRoute>
              <Profile />
            </ProtectedRoute>
          }
        />
        <Route
          path="/lich-su"
          element={
            <ProtectedRoute>
              <LichSuDatPhong />
            </ProtectedRoute>
          }
        />
        <Route
          path="/thanh-toan/:maDatPhong"
          element={
            <ProtectedRoute>
              <ThanhToan />
            </ProtectedRoute>
          }
        />
      </Route>

      {/* Giao diện quản lý ADMIN */}
      <Route
        path="/admin"
        element={
          <ProtectedRoute allowedRoles={["ADMIN", "SUPER_ADMIN"]}>
            <LayoutAdmin />
          </ProtectedRoute>
        }
      >
        <Route index element={<Navigate to="tong-quan" replace />} />
        <Route path="tong-quan" element={<AdminDasboard />} />
        <Route path="chu-homestay" element={<QuanLyOwner />} />
        <Route path="tien-ich" element={<QuanLyTheLoai />} />
        <Route path="tien-ichcs" element={<QuanLyTienIch />} />
        <Route path="dich-vu" element={<QuanLyDichVu />} />
        <Route path="homestays" element={<QuanLyHomeStay />} />
        <Route path="users" element={<QuanLyUser />} />
        <Route path="giuong" element={<QuanLyGiuong />} />
        <Route path="khuyen-mai" element={<QuanLyUuDai />} />
        <Route path="chat" element={<ChatRoute isAdminRoute={true} />} />
      </Route>

      {/* Giao diện quản lý OWNER */}
      <Route
        element={
          <ProtectedRoute allowedRoles={["OWNER"]}>
            <LayoutOwner />
          </ProtectedRoute>
        }
      >
        <Route path="/tong-quan" element={<Dasboard />} />
        <Route path="/quan-ly-phong" element={<QuanLyPhong />} />
        <Route path="/ho-so" element={<HoSo />} />
        <Route path="/gia-phong" element={<QuanLyGiaPhong />} />
        <Route path="/khuyen-mai" element={<QuanLyKhuyenMai />} />
        <Route path="/quan-ly-dat-phong" element={<QuanLyDatPhong />} />
        <Route path="/danh-gia-tu-khach" element={<DanhGiaTuKhach />} />
        <Route path="/chat" element={<ChatRoute isAdminRoute={false} />} />
        <Route path="/lich-su-thanh-toan" element={<LichSuThanhToanPage />} />

      </Route>

      {/* Đăng ký thông tin HomeStay & Cập nhật thông tin */}
      <Route
        path="/dang-ky-homestay"
        element={
          <ProtectedRoute>
            <DangKyThongTin />
          </ProtectedRoute>
        }
      />
      <Route
        path="/cap-nhat-thong-tin"
        element={
          <ProtectedRoute>
            <ProfilePage />
          </ProtectedRoute>
        }
      />
    </Routes>
  );
}

export default AppRoutes;
