import { useCallback, useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  Box,
  Button,
  Chip,
  CircularProgress,
  Container,
  Divider,
  Paper,
  Stack,
  Tab,
  Tabs,
  Typography,
} from "@mui/material";
import {
  BedDouble,
  Building2,
  CalendarDays,
  Clock,
  FileText,
  History,
  Moon,
  ReceiptText,
} from "lucide-react";
import type { DatPhongResponse, TrangThaiDatPhong } from "../../../types/datPhong";
import { useAuth } from "../../../context/AuthContext";
import { layLichSuDatPhong } from "../../../services/datPhongService";

type TabFilter = "TAT_CA" | TrangThaiDatPhong;

const cauHinhTrangThai: Record<
  TrangThaiDatPhong,
  { label: string; bgcolor: string; color: string; border: string; accent: string }
> = {
  CHO_XAC_NHAN: {
    label: "Chờ xác nhận",
    bgcolor: "#fef3c7",
    color: "#b45309",
    border: "#fde68a",
    accent: "#f59e0b",
  },
  DA_XAC_NHAN: {
    label: "Đã xác nhận",
    bgcolor: "#dcfce7",
    color: "#15803d",
    border: "#bbf7d0",
    accent: "#10b981",
  },
  DA_HUY: {
    label: "Đã hủy",
    bgcolor: "#fee2e2",
    color: "#b91c1c",
    border: "#fecaca",
    accent: "#ef4444",
  },
  HOAN_TAT: {
    label: "Hoàn tất",
    bgcolor: "#e0f2fe",
    color: "#0369a1",
    border: "#bae6fd",
    accent: "#0ea5e9",
  },
  TU_CHOI: {
    label: "Từ chối",
    bgcolor: "#f1f5f9",
    color: "#475569",
    border: "#e2e8f0",
    accent: "#94a3b8",
  },
};

const dinhDangTien = (gia: number) => `${gia.toLocaleString("vi-VN")}đ`;

const dinhDangNgay = (iso: string) =>
  new Date(iso).toLocaleDateString("vi-VN", {
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
  });

const dinhDangNgayGio = (iso: string) =>
  new Date(iso).toLocaleString("vi-VN", {
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });

const tinhSoDem = (nhan: string, tra: string) => {
  const start = new Date(nhan);
  const end = new Date(tra);
  start.setHours(0, 0, 0, 0);
  end.setHours(0, 0, 0, 0);
  return Math.max(1, Math.round((end.getTime() - start.getTime()) / 86400000));
};

export default function LichSuDatPhong() {
  const navigate = useNavigate();
  const { nguoiDung } = useAuth();

  const [tab, setTab] = useState<TabFilter>("TAT_CA");
  const [danhSach, setDanhSach] = useState<DatPhongResponse[]>([]);
  const [dangTai, setDangTai] = useState(true);

  const taiLichSu = useCallback(async () => {
    if (!nguoiDung?.id) {
      setDanhSach([]);
      setDangTai(false);
      return;
    }

    setDangTai(true);
    try {
      const trangThai = tab === "TAT_CA" ? undefined : tab;
      const data = await layLichSuDatPhong(nguoiDung.id, trangThai);
      setDanhSach(data);
    } catch (error) {
      console.error("Lỗi tải lịch sử đặt phòng:", error);
      setDanhSach([]);
    } finally {
      setDangTai(false);
    }
  }, [nguoiDung?.id, tab]);

  useEffect(() => {
    void taiLichSu();
  }, [taiLichSu]);

  if (!nguoiDung) {
    return (
      <Container maxWidth="sm" sx={{ py: 12 }}>
        <Paper
          elevation={0}
          sx={{
            p: 5,
            textAlign: "center",
            borderRadius: 4,
            border: "1px solid #e2e8f0",
            bgcolor: "#ffffff",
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
            <History size={28} />
          </Box>
          <Typography sx={{ fontSize: 19, fontWeight: 800, color: "#0f172a", mb: 0.75 }}>
            Bạn chưa đăng nhập
          </Typography>
          <Typography color="text.secondary" sx={{ fontSize: 14, mb: 3 }}>
            Vui lòng đăng nhập để xem lịch sử đặt phòng của bạn.
          </Typography>
          <Button
            variant="contained"
            disableElevation
            onClick={() => navigate("/dang-nhap")}
            sx={{
              bgcolor: "#059669",
              textTransform: "none",
              fontWeight: 700,
              borderRadius: 2.5,
              px: 3.5,
              py: 1.1,
              "&:hover": { bgcolor: "#047857" },
            }}
          >
            Đăng nhập ngay
          </Button>
        </Paper>
      </Container>
    );
  }

  return (
    <Box sx={{ bgcolor: "#f8fafc", minHeight: "100vh", py: 4 }}>
      <Container maxWidth="lg">
        {/* Header trang */}
        <Stack
          direction={{ xs: "column", sm: "row" }}
          spacing={2}
          sx={{
            justifyContent: "space-between",
            alignItems: { xs: "flex-start", sm: "center" },
            mb: 3,
          }}
        >
          <Stack direction="row" spacing={1.75} sx={{ alignItems: "center" }}>
            <Box
              sx={{
                width: 48,
                height: 48,
                borderRadius: "16px",
                background: "linear-gradient(135deg, #10b981 0%, #0d9488 100%)",
                color: "#ffffff",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                boxShadow: "0 8px 16px -4px rgba(16, 185, 129, 0.35)",
              }}
            >
              <History size={24} />
            </Box>
            <Box>
              <Typography sx={{ fontSize: 24, fontWeight: 800, color: "#0f172a", lineHeight: 1.2 }}>
                Lịch sử đặt phòng
              </Typography>
              <Typography sx={{ fontSize: 13.5, color: "#64748b", mt: 0.3 }}>
                Theo dõi trạng thái và thông tin các chuyến đi của bạn tại StayWise.
              </Typography>
            </Box>
          </Stack>

          {!dangTai && (
            <Chip
              label={`${danhSach.length} đơn đặt phòng`}
              sx={{
                bgcolor: "#ecfdf5",
                color: "#047857",
                border: "1px solid #a7f3d0",
                fontWeight: 700,
                fontSize: 12.5,
                px: 0.75,
              }}
            />
          )}
        </Stack>

        {/* Tabs lọc trạng thái */}
        <Paper
          elevation={0}
          sx={{
            mb: 3,
            px: 1.5,
            borderRadius: 3.5,
            border: "1px solid #e2e8f0",
            bgcolor: "#ffffff",
            boxShadow: "0 2px 10px -4px rgba(15, 23, 42, 0.04)",
          }}
        >
          <Tabs
            value={tab}
            onChange={(_, val: TabFilter) => setTab(val)}
            variant="scrollable"
            scrollButtons="auto"
            sx={{
              "& .MuiTab-root": {
                textTransform: "none",
                fontWeight: 600,
                fontSize: 13.5,
                color: "#64748b",
                minHeight: 50,
                px: 2.25,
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
            <Tab label="Hoàn tất" value="HOAN_TAT" />
            <Tab label="Đã hủy" value="DA_HUY" />
          </Tabs>
        </Paper>

        {/* Danh sách đơn */}
        {dangTai ? (
          <Box sx={{ display: "flex", flexDirection: "column", alignItems: "center", py: 10, gap: 1.5 }}>
            <CircularProgress size={34} sx={{ color: "#059669" }} />
            <Typography sx={{ fontSize: 13.5, color: "#64748b" }}>
              Đang tải lịch sử đặt phòng...
            </Typography>
          </Box>
        ) : danhSach.length === 0 ? (
          <Paper
            elevation={0}
            sx={{
              py: 9,
              px: 3,
              textAlign: "center",
              borderRadius: 4,
              border: "1px dashed #cbd5e1",
              bgcolor: "#ffffff",
            }}
          >
            <Box
              sx={{
                width: 60,
                height: 60,
                mx: "auto",
                mb: 2,
                borderRadius: "18px",
                bgcolor: "#f1f5f9",
                color: "#64748b",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <ReceiptText size={30} />
            </Box>
            <Typography sx={{ fontWeight: 800, fontSize: 17, color: "#0f172a" }}>
              Chưa có đơn đặt phòng nào
            </Typography>
            <Typography sx={{ fontSize: 13.5, color: "#64748b", mt: 0.5, mb: 3 }}>
              Hãy chọn một homestay ưng ý để bắt đầu kỳ nghỉ của bạn.
            </Typography>
            <Button
              variant="contained"
              disableElevation
              onClick={() => navigate("/")}
              sx={{
                bgcolor: "#059669",
                textTransform: "none",
                fontWeight: 700,
                borderRadius: 2.5,
                px: 3,
                py: 1,
                "&:hover": { bgcolor: "#047857" },
              }}
            >
              Khám phá homestay
            </Button>
          </Paper>
        ) : (
          <Stack spacing={2.25}>
            {danhSach.map((don) => {
              const tt = cauHinhTrangThai[don.trangThaiDatPhong];
              const soDem = tinhSoDem(don.ngayNhanPhong, don.ngayTraPhong);

              return (
                <Paper
                  key={don.maDatPhong}
                  elevation={0}
                  sx={{
                    borderRadius: 4,
                    border: "1px solid #e2e8f0",
                    borderLeft: `4px solid ${tt.accent}`,
                    bgcolor: "#ffffff",
                    overflow: "hidden",
                    transition: "all 0.2s ease",
                    "&:hover": {
                      borderColor: "#a7f3d0",
                      borderLeftColor: tt.accent,
                      boxShadow: "0 12px 28px -10px rgba(15, 23, 42, 0.08)",
                    },
                  }}
                >
                  {/* Header thẻ đơn */}
                  <Stack
                    direction={{ xs: "column", sm: "row" }}
                    spacing={1.25}
                    sx={{
                      px: 2.75,
                      py: 2,
                      background: "linear-gradient(90deg, #f8fafc 0%, #ffffff 100%)",
                      justifyContent: "space-between",
                      alignItems: { xs: "flex-start", sm: "center" },
                    }}
                  >
                    <Stack direction="row" spacing={1.5} sx={{ alignItems: "center" }}>
                      <Box
                        sx={{
                          width: 42,
                          height: 42,
                          borderRadius: "13px",
                          bgcolor: "#ecfdf5",
                          color: "#059669",
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          flexShrink: 0,
                        }}
                      >
                        <Building2 size={20} />
                      </Box>
                      <Box>
                        <Typography sx={{ fontSize: 16, fontWeight: 800, color: "#0f172a", lineHeight: 1.25 }}>
                          {don.tenHomeStay || "Homestay"}
                        </Typography>
                        <Stack direction="row" spacing={1} sx={{ alignItems: "center", mt: 0.35 }}>
                          <Typography sx={{ fontSize: 12, color: "#cbd5e1" }}>•</Typography>
                          <Stack direction="row" spacing={0.5} sx={{ alignItems: "center", color: "#64748b" }}>
                            <Clock size={12.5} />
                            <Typography sx={{ fontSize: 12 }}>
                              {dinhDangNgayGio(don.ngayDat)}
                            </Typography>
                          </Stack>
                        </Stack>
                      </Box>
                    </Stack>

                    <Chip
                      label={tt.label}
                      size="small"
                      sx={{
                        bgcolor: tt.bgcolor,
                        color: tt.color,
                        border: `1px solid ${tt.border}`,
                        fontWeight: 700,
                        fontSize: 12,
                        height: 28,
                        px: 0.5,
                      }}
                    />
                  </Stack>

                  <Divider sx={{ borderColor: "#f1f5f9" }} />

                  {/* Nội dung chính */}
                  <Box sx={{ px: 2.75, py: 2.25 }}>
                    <Box
                      sx={{
                        display: "grid",
                        gridTemplateColumns: { xs: "1fr", md: "1.2fr 1.5fr 1fr" },
                        gap: 2,
                        alignItems: "center",
                      }}
                    >
                      {/* Phòng */}
                      <Stack direction="row" spacing={1.25} sx={{ alignItems: "center" }}>
                        <Box
                          sx={{
                            p: 0.9,
                            borderRadius: 2,
                            bgcolor: "#f1f5f9",
                            color: "#475569",
                            display: "flex",
                          }}
                        >
                          <BedDouble size={18} />
                        </Box>
                        <Box>
                          <Typography sx={{ fontSize: 11.5, color: "#64748b", fontWeight: 500 }}>
                            Phòng lưu trú
                          </Typography>
                          <Typography sx={{ fontSize: 14, fontWeight: 700, color: "#1e293b" }}>
                            {don.tenPhong || `Phòng #${don.maPhong}`}
                          </Typography>
                        </Box>
                      </Stack>

                      {/* Thời gian lưu trú */}
                      <Stack direction="row" spacing={1.25} sx={{ alignItems: "center" }}>
                        <Box
                          sx={{
                            p: 0.9,
                            borderRadius: 2,
                            bgcolor: "#ecfdf5",
                            color: "#059669",
                            display: "flex",
                          }}
                        >
                          <CalendarDays size={18} />
                        </Box>
                        <Box>
                          <Typography sx={{ fontSize: 11.5, color: "#64748b", fontWeight: 500 }}>
                            Nhận phòng → Trả phòng
                          </Typography>
                          <Stack direction="row" spacing={1} sx={{ alignItems: "center", flexWrap: "wrap" }}>
                            <Typography sx={{ fontSize: 14, fontWeight: 700, color: "#1e293b" }}>
                              {dinhDangNgay(don.ngayNhanPhong)} → {dinhDangNgay(don.ngayTraPhong)}
                            </Typography>
                            <Chip
                              icon={<Moon size={12} />}
                              label={`${soDem} đêm`}
                              size="small"
                              sx={{
                                height: 21,
                                fontSize: 11,
                                fontWeight: 700,
                                bgcolor: "#f1f5f9",
                                color: "#334155",
                                "& .MuiChip-icon": { color: "#059669", ml: 0.6 },
                              }}
                            />
                          </Stack>
                        </Box>
                      </Stack>

                      {/* Tổng tiền */}
                      <Box
                        sx={{
                          textAlign: { xs: "left", md: "right" },
                          p: { xs: 1.5, md: 0 },
                          borderRadius: 2.5,
                          bgcolor: { xs: "#f0fdf4", md: "transparent" },
                        }}
                      >
                        <Typography sx={{ fontSize: 11.5, color: "#64748b", fontWeight: 500 }}>
                          Tổng thanh toán
                        </Typography>
                        <Typography
                          sx={{
                            fontSize: 20,
                            fontWeight: 800,
                            color: "#047857",
                            letterSpacing: "-0.02em",
                          }}
                        >
                          {dinhDangTien(don.tongTien)}
                        </Typography>
                      </Box>
                    </Box>

                    {/* Ghi chú */}
                    {don.ghiChu && (
                      <Stack
                        direction="row"
                        spacing={1}
                        sx={{
                          mt: 2,
                          px: 1.5,
                          py: 1.1,
                          borderRadius: 2.5,
                          bgcolor: "#f8fafc",
                          border: "1px solid #f1f5f9",
                          color: "#475569",
                          alignItems: "flex-start",
                        }}
                      >
                        <FileText size={15} color="#059669" style={{ marginTop: 2, flexShrink: 0 }} />
                        <Typography sx={{ fontSize: 13, lineHeight: 1.45 }}>
                          <b>Ghi chú:</b> {don.ghiChu}
                        </Typography>
                      </Stack>
                    )}
                  </Box>
                </Paper>
              );
            })}
          </Stack>
        )}
      </Container>
    </Box>
  );
}
