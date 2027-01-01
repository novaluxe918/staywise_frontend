import { useCallback, useEffect, useState } from "react";
import { Box, Paper, Tab, Tabs, Typography } from "@mui/material";
import { Building2, CheckCircle2, Clock, ListChecks } from "lucide-react";
import Swal from "sweetalert2";
import TableDatPhong from "./TableDatPhong";
import { useHomeStay } from "../../../context/HomeStayContext";
import type { DatPhongResponse, TrangThaiDatPhong } from "../../../types/datPhong";
import { hoanTatDatPhong, huyDatPhong, showAllDatPhong, xacNhanDaHoanTien, xacNhanDatPhong } from "../../../services/datPhongService";

type TabFilter = "TAT_CA" | TrangThaiDatPhong;

function QuanLyDatPhong() {
  const { homeStayDangChon } = useHomeStay();

  const [tab, setTab] = useState<TabFilter>("TAT_CA");
  const [danhSach, setDanhSach] = useState<DatPhongResponse[]>([]);
  const [dangTai, setDangTai] = useState(false);
  const [dangXuLyId, setDangXuLyId] = useState<number | null>(null);

  const [trang, setTrang] = useState(0);
  const [kichThuoc, setKichThuoc] = useState(5);
  const [tongSoBanGhi, setTongSoBanGhi] = useState(0);

  const taiDanhSach = useCallback(
    async (imLang = false) => {
      if (!homeStayDangChon) {
        setDanhSach([]);
        setTongSoBanGhi(0);
        return;
      }
      if (!imLang) setDangTai(true);
      try {
        const trangThai = tab === "TAT_CA" ? undefined : tab;
        const data = await showAllDatPhong({
          maHomeStay: Number(homeStayDangChon),
          trangThai,
          trang,
          kichThuoc,
        });
        setDanhSach(data.content);
        setTongSoBanGhi(data.page.totalElements);
      } catch (error) {
        console.error("Lỗi tải danh sách đặt phòng:", error);
        if (!imLang) {
          Swal.fire({
            icon: "error",
            title: "Không tải được dữ liệu",
            text: "Vui lòng kiểm tra kết nối và thử lại.",
            confirmButtonColor: "#059669",
          });
        }
      } finally {
        if (!imLang) setDangTai(false);
      }
    },
    [homeStayDangChon, tab, trang, kichThuoc]
  );

  useEffect(() => {
    void taiDanhSach();
  }, [taiDanhSach]);

  useEffect(() => {
    const coDonChoDuyet = danhSach.some(
      (item) =>
        item.trangThaiDatPhong === "CHO_XAC_NHAN" &&
        item.trangThaiThanhToan === "DA_THANH_TOAN"
    );

    if (!coDonChoDuyet) return;

    const interval = setInterval(() => {
      void taiDanhSach(true);
    }, 15000);

    return () => clearInterval(interval);
  }, [danhSach, taiDanhSach]);

  const handleDoiTab = (_: React.SyntheticEvent, val: TabFilter) => {
    setTab(val);
    setTrang(0);
  };

  const handleDoiKichThuoc = (kichThuocMoi: number) => {
    setKichThuoc(kichThuocMoi);
    setTrang(0);
  };

  const handleXacNhan = async (maDatPhong: number) => {
    const result = await Swal.fire({
      icon: "question",
      title: "Xác nhận đơn đặt phòng?",
      text: `Đơn #${maDatPhong} sẽ chuyển sang trạng thái Đã xác nhận.`,
      showCancelButton: true,
      confirmButtonText: "Xác nhận",
      cancelButtonText: "Hủy",
      confirmButtonColor: "#059669",
      cancelButtonColor: "#94a3b8",
    });

    if (!result.isConfirmed) return;

    setDangXuLyId(maDatPhong);
    try {
      await xacNhanDatPhong(maDatPhong);
      await Swal.fire({
        icon: "success",
        title: "Đã xác nhận đơn!",
        text: "Trạng thái đơn đặt phòng đã được cập nhật.",
        confirmButtonColor: "#059669",
        timer: 1800,
        showConfirmButton: false,
      });
      await taiDanhSach();
    } catch (error) {
      console.error("Lỗi xác nhận đơn:", error);
      Swal.fire({
        icon: "error",
        title: "Xác nhận thất bại",
        text: "Không thể cập nhật trạng thái đơn này.",
        confirmButtonColor: "#059669",
      });
    } finally {
      setDangXuLyId(null);
    }
  };

  const handleHoanTat = async (maDatPhong: number) => {
    const result = await Swal.fire({
      icon: "question",
      title: "Xác nhận khách đã trả phòng?",
      text: `Đơn #${maDatPhong} sẽ chuyển sang trạng thái Hoàn tất.`,
      showCancelButton: true,
      confirmButtonText: "Hoàn tất",
      cancelButtonText: "Hủy",
      confirmButtonColor: "#059669",
      cancelButtonColor: "#94a3b8",
    });

    if (!result.isConfirmed) return;

    setDangXuLyId(maDatPhong);
    try {
      await hoanTatDatPhong(maDatPhong);
      await Swal.fire({
        icon: "success",
        title: "Đã hoàn tất đơn!",
        text: "Trạng thái đơn đặt phòng đã được cập nhật.",
        confirmButtonColor: "#059669",
        timer: 1800,
        showConfirmButton: false,
      });
      await taiDanhSach();
    } catch (error) {
      console.error("Lỗi hoàn tất đơn:", error);
      Swal.fire({
        icon: "error",
        title: "Thao tác thất bại",
        text: "Không thể hoàn tất đơn này.",
        confirmButtonColor: "#059669",
      });
    } finally {
      setDangXuLyId(null);
    }
  };

  const handleHuyDon = async (maDatPhong: number) => {
    const result = await Swal.fire({
      icon: "warning",
      title: "Xác nhận hủy đơn đặt phòng?",
      text: "Nếu đơn thuộc diện hoàn tiền (≥ 3 ngày hoặc chưa duyệt), trạng thái thanh toán sẽ chuyển sang Chờ hoàn tiền.",
      input: "textarea",
      inputLabel: "Lý do hủy & ghi chú hoàn tiền",
      inputPlaceholder: "VD: Khách gọi hủy trước 4 ngày, cần hoàn 50%...",
      inputValidator: (value) => {
        if (!value || !value.trim()) return "Vui lòng nhập lý do hủy!";
        return null;
      },
      showCancelButton: true,
      confirmButtonText: "Xác nhận hủy",
      cancelButtonText: "Đóng",
      confirmButtonColor: "#dc2626",
    });

    if (!result.isConfirmed) return;

    setDangXuLyId(maDatPhong);
    try {
      await huyDatPhong(maDatPhong, result.value);
      await Swal.fire({
        icon: "success",
        title: "Đã hủy đơn thành công",
        confirmButtonColor: "#059669",
        timer: 1500,
        showConfirmButton: false,
      });
      await taiDanhSach();
    } catch {
      Swal.fire({
        icon: "error",
        title: "Hủy đơn thất bại",
        text: "Không thể hủy đơn này (có thể đã đến/qua ngày nhận phòng).",
        confirmButtonColor: "#059669",
      });
    } finally {
      setDangXuLyId(null);
    }
  };

  // 3. Hàm xác nhận đã chuyển khoản hoàn tiền thật cho khách:
  const handleXacNhanHoanTien = async (maDatPhong: number) => {
    const result = await Swal.fire({
      icon: "question",
      title: "Xác nhận đã hoàn tiền cho khách?",
      text: "Chỉ bấm xác nhận sau khi bạn đã chuyển khoản hoàn tiền thành công qua ngân hàng.",
      showCancelButton: true,
      confirmButtonText: "Đã hoàn tiền",
      cancelButtonText: "Đóng",
      confirmButtonColor: "#059669",
    });

    if (!result.isConfirmed) return;

    setDangXuLyId(maDatPhong);
    try {
      await xacNhanDaHoanTien(maDatPhong);
      await Swal.fire({
        icon: "success",
        title: "Đã cập nhật trạng thái hoàn tiền",
        confirmButtonColor: "#059669",
        timer: 1500,
        showConfirmButton: false,
      });
      await taiDanhSach();
    } catch {
      Swal.fire({
        icon: "error",
        title: "Thao tác thất bại",
        text: "Không thể cập nhật trạng thái hoàn tiền.",
        confirmButtonColor: "#059669",
      });
    } finally {
      setDangXuLyId(null);
    }
  };

  if (!homeStayDangChon) {
    return (
      <Box sx={{ p: { xs: 2, md: 3.5 } }}>
        <Paper
          elevation={0}
          sx={{
            p: 8,
            textAlign: "center",
            borderRadius: 4,
            border: "1px dashed #cbd5e1",
            bgcolor: "#f8fafc",
          }}
        >
          <Box
            sx={{
              width: 56,
              height: 56,
              mx: "auto",
              mb: 2,
              borderRadius: "18px",
              bgcolor: "#ecfdf5",
              color: "#059669",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <Building2 size={28} />
          </Box>
          <Typography sx={{ fontWeight: 700, fontSize: 16, color: "#0f172a" }}>
            Chưa chọn cơ sở HomeStay
          </Typography>
          <Typography sx={{ fontSize: 13.5, color: "#64748b", mt: 0.5 }}>
            Vui lòng chọn một cơ sở ở thanh tiêu đề phía trên để xem đơn đặt phòng.
          </Typography>
        </Paper>
      </Box>
    );
  }

  const soChoXacNhan = danhSach.filter(
    (d) => d.trangThaiDatPhong === "CHO_XAC_NHAN"
  ).length;
  const soDaXacNhan = danhSach.filter(
    (d) => d.trangThaiDatPhong === "DA_XAC_NHAN"
  ).length;

  const thongKe = [
    {
      label: "Tổng số đơn",
      value: tongSoBanGhi,
      icon: ListChecks,
      bg: "#f0fdf4",
      color: "#059669",
    },
    {
      label: "Đang chờ xác nhận (trang này)",
      value: soChoXacNhan,
      icon: Clock,
      bg: "#fffbeb",
      color: "#d97706",
    },
    {
      label: "Đã xác nhận (trang này)",
      value: soDaXacNhan,
      icon: CheckCircle2,
      bg: "#ecfdf5",
      color: "#15803d",
    },
  ];

  return (
    <Box sx={{ p: { xs: 2, md: 3.5 }, maxWidth: 1400, mx: "auto" }}>
      <Box sx={{ mb: 3 }}>
        <Typography sx={{ fontSize: 24, fontWeight: 800, color: "#0f172a" }}>
          Quản lý đặt phòng
        </Typography>
        <Typography sx={{ fontSize: 14, color: "#64748b", mt: 0.4 }}>
          Theo dõi và xác nhận các đơn đặt phòng từ khách hàng cho cơ sở đang chọn.
        </Typography>
      </Box>

      <Box
        sx={{
          display: "grid",
          gridTemplateColumns: { xs: "1fr", sm: "repeat(3, 1fr)" },
          gap: 2,
          mb: 3,
        }}
      >
        {thongKe.map(({ label, value, icon: Icon, bg, color }) => (
          <Paper
            key={label}
            elevation={0}
            sx={{
              p: 2.25,
              borderRadius: 3.5,
              border: "1px solid #e2e8f0",
              bgcolor: "#ffffff",
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
            }}
          >
            <Box>
              <Typography sx={{ fontSize: 12.5, fontWeight: 600, color: "#64748b" }}>
                {label}
              </Typography>
              <Typography sx={{ fontSize: 26, fontWeight: 800, color: "#0f172a", mt: 0.25 }}>
                {value}
              </Typography>
            </Box>
            <Box
              sx={{
                width: 46,
                height: 46,
                borderRadius: "14px",
                bgcolor: bg,
                color,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <Icon size={22} />
            </Box>
          </Paper>
        ))}
      </Box>

      <Paper
        elevation={0}
        sx={{
          mb: 2.5,
          px: 1.5,
          borderRadius: 3,
          border: "1px solid #e2e8f0",
          bgcolor: "#ffffff",
        }}
      >
        <Tabs
          value={tab}
          onChange={handleDoiTab}
          sx={{
            "& .MuiTab-root": {
              textTransform: "none",
              fontWeight: 600,
              fontSize: 13.5,
              color: "#64748b",
              minHeight: 48,
            },
            "& .Mui-selected": { color: "#059669 !important", fontWeight: 700 },
            "& .MuiTabs-indicator": {
              bgcolor: "#059669",
              height: 3,
              borderRadius: "3px 3px 0 0",
            },
          }}
        >
          <Tab label="Tất cả" value="TAT_CA" />
          <Tab label="Chờ xác nhận" value="CHO_XAC_NHAN" />
          <Tab label="Đã xác nhận" value="DA_XAC_NHAN" />
        </Tabs>
      </Paper>

      <TableDatPhong
        danhSach={danhSach}
        dangTai={dangTai}
        dangXuLyId={dangXuLyId}
        onXacNhan={handleXacNhan}
        onHoanTat={handleHoanTat}
        onHuyDon={handleHuyDon}
        onXacNhanHoanTien={handleXacNhanHoanTien}
        trang={trang}
        kichThuoc={kichThuoc}
        tongSoBanGhi={tongSoBanGhi}
        onChangePage={setTrang}
        onChangeRowsPerPage={handleDoiKichThuoc}
      />
    </Box>
  );
}

export default QuanLyDatPhong;
