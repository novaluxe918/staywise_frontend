import { useCallback, useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Box, Button, Chip, CircularProgress, Container, Paper, Stack, Tab, Tabs, Typography } from "@mui/material";
import { History, ReceiptText } from "lucide-react";
import type { DatPhongResponse, TrangThaiDatPhong } from "../../../types/datPhong";
import { useAuth } from "../../../context/AuthContext";
import { huyDatPhong, layLichSuDatPhong } from "../../../services/datPhongService";
import TheDatPhongItem from "./TheDatPhongItem";
import Swal from "sweetalert2";

type TabFilter = "TAT_CA" | TrangThaiDatPhong;

const DANH_SACH_TAB: { label: string; value: TabFilter }[] = [
  { label: "Tất cả", value: "TAT_CA" },
  { label: "Chờ xác nhận", value: "CHO_XAC_NHAN" },
  { label: "Đã xác nhận", value: "DA_XAC_NHAN" },
  { label: "Hoàn tất", value: "HOAN_TAT" },
  { label: "Đã hủy", value: "DA_HUY" },
];

export default function LichSuDatPhong() {
  const navigate = useNavigate();
  const { nguoiDung } = useAuth();
  const [tab, setTab] = useState<TabFilter>("TAT_CA");
  const [danhSach, setDanhSach] = useState<DatPhongResponse[]>([]);
  const [dangTai, setDangTai] = useState(true);

  const taiLichSu = useCallback(async () => {
    if (!nguoiDung?.id) return setDanhSach([]), setDangTai(false);
    setDangTai(true);
    try {
      const data = await layLichSuDatPhong(nguoiDung.id, tab === "TAT_CA" ? undefined : tab);
      setDanhSach(data);
    } catch {
      setDanhSach([]);
    } finally {
      setDangTai(false);
    }
  }, [nguoiDung?.id, tab]);

  useEffect(() => {
    void taiLichSu();
  }, [taiLichSu]);


  const moTrangThanhToan = (don: DatPhongResponse) =>
    navigate(`/thanh-toan/${don.maDatPhong}`, {
      state: {
        donDatPhong: don,
        hanThanhToan: don.hanThanhToan,
        tongTien: don.tongTien,
        trangThaiThanhToan: don.trangThaiThanhToan, 
      },
    });

    const handleKhachHuyDon = async (don: DatPhongResponse) => {
  if (don.trangThaiThanhToan === "DA_THANH_TOAN") {
    await Swal.fire({
      icon: "info",
      title: "Vui lòng liên hệ chủ homestay để hủy & hoàn tiền",
      html: `
        <div style="text-align:left; font-size:14px; line-height:1.6;">
          <p>Đơn <b>#${don.maDatPhong}</b> đã thanh toán nên không thể tự hủy trực tiếp trên hệ thống.</p>
          <p><b>Chính sách hoàn tiền:</b><br/>
            • Chủ chưa xác nhận hoặc trước ≥ 7 ngày: Hoàn <b>100%</b><br/>
            • Trước 3 – 6 ngày: Hoàn <b>50%</b><br/>
            • Dưới 3 ngày (sát ngày): <b>Không hoàn tiền</b>
          </p>
          <p>SĐT chủ homestay: <b style="color:#059669;">${don.sdtChuHomeStay || "Xem trong chi tiết đơn"}</b></p>
        </div>
      `,
      confirmButtonText: "Đã hiểu",
      confirmButtonColor: "#059669",
    });
    return;
  }

  const result = await Swal.fire({
    icon: "warning",
    title: "Xác nhận hủy đặt phòng?",
    input: "textarea",
    inputLabel: "Lý do hủy (tùy chọn)",
    inputPlaceholder: "Nhập lý do bạn muốn hủy...",
    showCancelButton: true,
    confirmButtonText: "Xác nhận hủy",
    cancelButtonText: "Đóng",
    confirmButtonColor: "#dc2626",
  });

  if (!result.isConfirmed) return;

  try {
    await huyDatPhong(don.maDatPhong, result.value || "Khách tự hủy đơn chưa thanh toán");
    await Swal.fire({
      icon: "success",
      title: "Đã hủy đơn đặt phòng",
      confirmButtonColor: "#059669",
      timer: 1500,
      showConfirmButton: false,
    });
    await taiLichSu();
  } catch (error) {
    console.error("Lỗi hủy đơn:", error);
    Swal.fire({
      icon: "error",
      title: "Hủy đơn thất bại",
      text: "Không thể hủy đơn này.",
      confirmButtonColor: "#059669",
    });
  }
};

  if (!nguoiDung) {
    return (
      <Container maxWidth="sm" sx={{ py: 12 }}>
        <Paper elevation={0} sx={{ p: 5, textAlign: "center", borderRadius: 4, border: "1px solid #e2e8f0" }}>
          <History size={32} color="#059669" />
          <Typography sx={{ fontSize: 19, fontWeight: 800, mt: 1.5, mb: 0.75 }}>Bạn chưa đăng nhập</Typography>
          <Typography color="text.secondary" sx={{ fontSize: 14, mb: 3 }}>
            Vui lòng đăng nhập để xem lịch sử đặt phòng của bạn.
          </Typography>
          <Button variant="contained" disableElevation onClick={() => navigate("/dang-nhap")} sx={{ bgcolor: "#059669", textTransform: "none", fontWeight: 700, borderRadius: 2.5 }}>
            Đăng nhập ngay
          </Button>
        </Paper>
      </Container>
    );
  }

  return (
    <Box sx={{ bgcolor: "#f8fafc", minHeight: "100vh", py: 4 }}>
      <Container maxWidth="lg">
        {/* Header */}
        <Stack direction={{ xs: "column", sm: "row" }} spacing={2} sx={{ justifyContent: "space-between", alignItems: { xs: "flex-start", sm: "center" }, mb: 3 }}>
          <Stack direction="row" spacing={1.75} sx={{ alignItems: "center" }}>
            <Box sx={{ width: 48, height: 48, borderRadius: "16px", background: "linear-gradient(135deg,#10b981,#0d9488)", color: "#fff", display: "flex", alignItems: "center", justifyContent: "center" }}>
              <History size={24} />
            </Box>
            <Box>
              <Typography sx={{ fontSize: 24, fontWeight: 800, color: "#0f172a" }}>Lịch sử đặt phòng</Typography>
              <Typography sx={{ fontSize: 13.5, color: "#64748b" }}>Theo dõi trạng thái và thông tin các chuyến đi của bạn tại StayWise.</Typography>
            </Box>
          </Stack>
          {!dangTai && <Chip label={`${danhSach.length} đơn đặt phòng`} sx={{ bgcolor: "#ecfdf5", color: "#047857", fontWeight: 700 }} />}
        </Stack>

        {/* Tabs */}
        <Paper elevation={0} sx={{ mb: 3, px: 1.5, borderRadius: 3.5, border: "1px solid #e2e8f0" }}>
          <Tabs
            value={tab}
            onChange={(_, val: TabFilter) => setTab(val)}
            variant="scrollable"
            scrollButtons="auto"
            sx={{
              "& .MuiTab-root": { textTransform: "none", fontWeight: 600, fontSize: 13.5, color: "#64748b" },
              "& .Mui-selected": { color: "#059669 !important", fontWeight: 700 },
              "& .MuiTabs-indicator": { bgcolor: "#059669", height: 3 },
            }}
          >
            {DANH_SACH_TAB.map((t) => <Tab key={t.value} label={t.label} value={t.value} />)}
          </Tabs>
        </Paper>

        {/* Nội dung */}
        {dangTai ? (
          <Box sx={{ textAlign: "center", py: 10 }}>
            <CircularProgress size={34} sx={{ color: "#059669" }} />
          </Box>
        ) : danhSach.length === 0 ? (
          <Paper elevation={0} sx={{ py: 9, textAlign: "center", borderRadius: 4, border: "1px dashed #cbd5e1" }}>
            <ReceiptText size={32} color="#64748b" />
            <Typography sx={{ fontWeight: 800, fontSize: 17, mt: 1.5 }}>Chưa có đơn đặt phòng nào</Typography>
            <Button variant="contained" disableElevation onClick={() => navigate("/")} sx={{ mt: 2.5, bgcolor: "#059669", textTransform: "none", fontWeight: 700, borderRadius: 2.5 }}>
              Khám phá homestay
            </Button>
          </Paper>
        ) : (
          <Stack spacing={2.25}>
            {danhSach.map((don) => (
              <TheDatPhongItem key={don.maDatPhong} don={don} onMoThanhToan={moTrangThanhToan}  onHuyDon={handleKhachHuyDon} />
            ))}
          </Stack>
        )}
      </Container>
    </Box>
  );
}
