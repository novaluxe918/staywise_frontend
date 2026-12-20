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
  CalendarDays,
  Clock,
  FileText,
  History,
  Home,
  ReceiptText,
} from "lucide-react";
import type { DatPhongResponse, TrangThaiDatPhong } from "../../../types/datPhong";
import { useAuth } from "../../../context/AuthContext";
import { layLichSuDatPhong } from "../../../services/datPhongService";


type TabFilter = "TAT_CA" | TrangThaiDatPhong;

const cauHinhTrangThai: Record<
  TrangThaiDatPhong,
  { label: string; bgcolor: string; color: string; border: string }
> = {
  CHO_XAC_NHAN: {
    label: "Chờ xác nhận",
    bgcolor: "#fef3c7",
    color: "#b45309",
    border: "#fde68a",
  },
  DA_XAC_NHAN: {
    label: "Đã xác nhận",
    bgcolor: "#dcfce7",
    color: "#15803d",
    border: "#bbf7d0",
  },
  DA_HUY: {
    label: "Đã hủy",
    bgcolor: "#fee2e2",
    color: "#b91c1c",
    border: "#fecaca",
  },
  HOAN_TAT: {
    label: "Hoàn tất",
    bgcolor: "#e0f2fe",
    color: "#0369a1",
    border: "#bae6fd",
  },
  TU_CHOI: {
    label: "Từ chối",
    bgcolor: "#f1f5f9",
    color: "#475569",
    border: "#e2e8f0",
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
      <Container maxWidth="md" sx={{ py: 10, textAlign: "center" }}>
        <Typography sx={{ fontSize: 18, fontWeight: 700, mb: 1 }}>
          Bạn chưa đăng nhập
        </Typography>
        <Typography color="text.secondary" sx={{ mb: 3 }}>
          Vui lòng đăng nhập để xem lịch sử đặt phòng của bạn.
        </Typography>
        <Button
          variant="contained"
          onClick={() => navigate("/dang-nhap")}
          sx={{
            bgcolor: "#059669",
            textTransform: "none",
            fontWeight: 700,
            borderRadius: 2.5,
            px: 3,
            "&:hover": { bgcolor: "#047857" },
          }}
        >
          Đăng nhập ngay
        </Button>
      </Container>
    );
  }

  return (
    <Box sx={{ bgcolor: "#f8fafc", minHeight: "100vh", py: 4 }}>
      <Container maxWidth="lg">
        {/* Tiêu đề */}
        <Stack direction="row" spacing={1.5} sx={{ alignItems: "center", mb: 3 }}>
          <Box
            sx={{
              width: 44,
              height: 44,
              borderRadius: "14px",
              bgcolor: "#dcfce7",
              color: "#15803d",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <History size={22} />
          </Box>
          <Box>
            <Typography sx={{ fontSize: 24, fontWeight: 800, color: "#0f172a" }}>
              Lịch sử đặt phòng
            </Typography>
            <Typography sx={{ fontSize: 13.5, color: "#64748b" }}>
              Theo dõi trạng thái các đơn đặt phòng của bạn tại StayWise.
            </Typography>
          </Box>
        </Stack>

        {/* Tabs lọc trạng thái */}
        <Paper
          elevation={0}
          sx={{
            mb: 3,
            px: 1.5,
            borderRadius: 3,
            border: "1px solid #e2e8f0",
            bgcolor: "#ffffff",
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
            <Tab label="Hoàn tất" value="HOAN_TAT" />
            <Tab label="Đã hủy" value="DA_HUY" />
          </Tabs>
        </Paper>

        {/* Nội dung */}
        {dangTai ? (
          <Box sx={{ display: "flex", justifyContent: "center", py: 10 }}>
            <CircularProgress sx={{ color: "#059669" }} />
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
            <ReceiptText size={36} color="#94a3b8" />
            <Typography sx={{ fontWeight: 700, fontSize: 16, mt: 1.5, color: "#0f172a" }}>
              Chưa có đơn đặt phòng nào
            </Typography>
            <Typography sx={{ fontSize: 13.5, color: "#64748b", mt: 0.5, mb: 2.5 }}>
              Khi bạn đặt phòng, thông tin và trạng thái đơn sẽ hiển thị tại đây.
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
                "&:hover": { bgcolor: "#047857" },
              }}
            >
              Khám phá homestay
            </Button>
          </Paper>
        ) : (
          <Stack spacing={2}>
            {danhSach.map((don) => {
              const tt = cauHinhTrangThai[don.trangThaiDatPhong];

              return (
                <Paper
                  key={don.maDatPhong}
                  elevation={0}
                  sx={{
                    p: 2.5,
                    borderRadius: 3.5,
                    border: "1px solid #e2e8f0",
                    bgcolor: "#ffffff",
                    transition: "all 0.2s",
                    "&:hover": {
                      borderColor: "#a7f3d0",
                      boxShadow: "0 8px 24px -8px rgba(15, 23, 42, 0.08)",
                    },
                  }}
                >
                  {/* Header của card */}
                  <Stack
                    direction={{ xs: "column", sm: "row" }}
                    spacing={1}
                    sx={{
                      justifyContent: "space-between",
                      alignItems: { xs: "flex-start", sm: "center" },
                    }}
                  >
                    <Stack direction="row" spacing={1.25} sx={{ alignItems: "center" }}>
                      <Typography sx={{ fontWeight: 800, fontSize: 15.5, color: "#0f172a" }}>
                        Đơn đặt phòng #{don.maDatPhong}
                      </Typography>
                      <Chip
                        label={tt.label}
                        size="small"
                        sx={{
                          bgcolor: tt.bgcolor,
                          color: tt.color,
                          border: `1px solid ${tt.border}`,
                          fontWeight: 700,
                          fontSize: 12,
                          height: 24,
                        }}
                      />
                    </Stack>

                    <Stack direction="row" spacing={0.6} sx={{ alignItems: "center", color: "#64748b" }}>
                      <Clock size={14} />
                      <Typography sx={{ fontSize: 12.5 }}>
                        Đặt lúc: {dinhDangNgayGio(don.ngayDat)}
                      </Typography>
                    </Stack>
                  </Stack>

                  <Divider sx={{ my: 1.75, borderColor: "#f1f5f9" }} />

                  {/* Thông tin chính */}
                  <Box
                    sx={{
                      display: "grid",
                      gridTemplateColumns: { xs: "1fr", sm: "repeat(3, 1fr)" },
                      gap: 2,
                      alignItems: "center",
                    }}
                  >
                    <Stack direction="row" spacing={1} sx={{ alignItems: "center" }}>
                      <Home size={16} color="#059669" />
                      <Typography sx={{ fontSize: 13.5, fontWeight: 600, color: "#1e293b" }}>
                        Phòng #{don.maPhong}
                      </Typography>
                    </Stack>

                    <Stack direction="row" spacing={1} sx={{ alignItems: "center" }}>
                      <CalendarDays size={16} color="#059669" />
                      <Typography sx={{ fontSize: 13.5, color: "#334155" }}>
                        {dinhDangNgay(don.ngayNhanPhong)} → {dinhDangNgay(don.ngayTraPhong)}
                      </Typography>
                    </Stack>

                    <Box sx={{ textAlign: { xs: "left", sm: "right" } }}>
                      <Typography sx={{ fontSize: 12, color: "#64748b" }}>
                        Tổng tiền
                      </Typography>
                      <Typography sx={{ fontSize: 18, fontWeight: 800, color: "#047857" }}>
                        {dinhDangTien(don.tongTien)}
                      </Typography>
                    </Box>
                  </Box>

                  {don.ghiChu && (
                    <Stack
                      direction="row"
                      spacing={0.8}
                      sx={{
                        mt: 1.5,
                        p: 1.25,
                        borderRadius: 2,
                        bgcolor: "#f8fafc",
                        color: "#475569",
                        alignItems: "flex-start",
                      }}
                    >
                      <FileText size={15} style={{ marginTop: 2, flexShrink: 0 }} />
                      <Typography sx={{ fontSize: 13 }}>
                        Ghi chú: {don.ghiChu}
                      </Typography>
                    </Stack>
                  )}
                </Paper>
              );
            })}
          </Stack>
        )}
      </Container>
    </Box>
  );
}
