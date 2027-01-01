import { Box, Button, Chip, Divider, Paper, Stack, Typography } from "@mui/material";
import {
  BedDouble,
  Building2,
  CalendarDays,
  CheckCircle2,
  Clock,
  CreditCard,
  Eye,
  FileText,
  Moon,
} from "lucide-react";
import type { DatPhongResponse, TrangThaiDatPhong } from "../../../types/datPhong";

const cauHinhTrangThai: Record<
  TrangThaiDatPhong,
  { label: string; bgcolor: string; color: string; border: string; accent: string }
> = {
  CHO_XAC_NHAN: { label: "Chờ xác nhận", bgcolor: "#fef3c7", color: "#b45309", border: "#fde68a", accent: "#f59e0b" },
  DA_XAC_NHAN: { label: "Đã xác nhận", bgcolor: "#dcfce7", color: "#15803d", border: "#bbf7d0", accent: "#10b981" },
  DA_HUY: { label: "Đã hủy", bgcolor: "#fee2e2", color: "#b91c1c", border: "#fecaca", accent: "#ef4444" },
  HOAN_TAT: { label: "Hoàn tất", bgcolor: "#e0f2fe", color: "#0369a1", border: "#bae6fd", accent: "#0ea5e9" },
  TU_CHOI: { label: "Từ chối", bgcolor: "#f1f5f9", color: "#475569", border: "#e2e8f0", accent: "#94a3b8" },
};

const dinhDangTien = (gia: number) => `${gia.toLocaleString("vi-VN")}đ`;
const dinhDangNgay = (iso: string) =>
  new Date(iso).toLocaleDateString("vi-VN", { day: "2-digit", month: "2-digit", year: "numeric" });
const dinhDangNgayGio = (iso: string) =>
  new Date(iso).toLocaleString("vi-VN", { day: "2-digit", month: "2-digit", year: "numeric", hour: "2-digit", minute: "2-digit" });

const tinhSoDem = (nhan: string, tra: string) => {
  const s = new Date(nhan).setHours(0, 0, 0, 0);
  const e = new Date(tra).setHours(0, 0, 0, 0);
  return Math.max(1, Math.round((e - s) / 86400000));
};

interface Props {
  don: DatPhongResponse;
  onMoThanhToan: (don: DatPhongResponse) => void;
  onHuyDon: (don: DatPhongResponse) => void;
}

export default function TheDatPhongItem({ don, onMoThanhToan, onHuyDon }: Props) {
  const tt = cauHinhTrangThai[don.trangThaiDatPhong];
  const soDem = tinhSoDem(don.ngayNhanPhong, don.ngayTraPhong);

  const daThanhToan = don.trangThaiThanhToan === "DA_THANH_TOAN";
  const choHoanTien = don.trangThaiThanhToan === "CHO_HOAN_TIEN";
  const daHoanTien = don.trangThaiThanhToan === "DA_HOAN_TIEN";
  const coTheHuy =
    don.trangThaiDatPhong === "CHO_XAC_NHAN" ||
    don.trangThaiDatPhong === "DA_XAC_NHAN";
  const conHan =
    don.trangThaiDatPhong === "CHO_XAC_NHAN" &&
    !daThanhToan &&
    !choHoanTien &&
    Boolean(don.hanThanhToan) &&
    new Date(don.hanThanhToan!).getTime() > Date.now();

  const nhanThanhToan = daThanhToan
    ? {
        label: "Đã thanh toán",
        bgcolor: "#dcfce7",
        color: "#15803d",
        icon: <CheckCircle2 size={13} />,
      }
    : choHoanTien
      ? {
          label: "Chờ chủ hoàn tiền",
          bgcolor: "#ffedd5",
          color: "#c2410c",
          icon: <Clock size={13} />,
        }
      : daHoanTien
        ? {
            label: "Đã hoàn tiền",
            bgcolor: "#e0f2fe",
            color: "#0369a1",
            icon: undefined,
          }
        : conHan
          ? {
              label: "Chờ thanh toán (còn hạn 5p)",
              bgcolor: "#fef3c7",
              color: "#b45309",
              icon: <Clock size={13} />,
            }
          : don.trangThaiDatPhong === "CHO_XAC_NHAN"
            ? {
                label: "Đã hết hạn thanh toán",
                bgcolor: "#fee2e2",
                color: "#b91c1c",
                icon: undefined,
              }
            : null;

  return (
    <Paper
      elevation={0}
      sx={{
        borderRadius: 4,
        border: "1px solid #e2e8f0",
        borderLeft: `4px solid ${tt.accent}`,
        bgcolor: "#fff",
        overflow: "hidden",
        transition: "all 0.2s",
        "&:hover": {
          borderColor: "#a7f3d0",
          borderLeftColor: tt.accent,
          boxShadow: "0 12px 28px -10px rgba(15,23,42,0.08)",
        },
      }}
    >
      {/* Header */}
      <Stack
        direction={{ xs: "column", sm: "row" }}
        spacing={1.25}
        sx={{
          px: 2.75,
          py: 2,
          bgcolor: "#f8fafc",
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
            }}
          >
            <Building2 size={20} />
          </Box>
          <Box>
            <Typography sx={{ fontSize: 16, fontWeight: 800, color: "#0f172a" }}>
              {don.tenHomeStay || "Homestay"}
            </Typography>
            <Stack direction="row" spacing={1} sx={{ alignItems: "center", color: "#64748b", fontSize: 12 }}>
              <Typography sx={{ fontSize: 12, fontWeight: 600 }}>#{don.maDatPhong}</Typography>
              <span>•</span>
              <Clock size={12.5} />
              <Typography sx={{ fontSize: 12 }}>{dinhDangNgayGio(don.ngayDat)}</Typography>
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
          }}
        />
      </Stack>

      <Divider sx={{ borderColor: "#f1f5f9" }} />

      {/* Nội dung */}
      <Box sx={{ px: 2.75, py: 2.25 }}>
        <Box
          sx={{
            display: "grid",
            gridTemplateColumns: { xs: "1fr", md: "1.2fr 1.5fr 1fr" },
            gap: 2,
            alignItems: "center",
          }}
        >
          <Stack direction="row" spacing={1.25} sx={{ alignItems: "center" }}>
            <Box sx={{ p: 0.9, borderRadius: 2, bgcolor: "#f1f5f9", color: "#475569", display: "flex" }}>
              <BedDouble size={18} />
            </Box>
            <Box>
              <Typography sx={{ fontSize: 11.5, color: "#64748b" }}>Phòng lưu trú</Typography>
              <Typography sx={{ fontSize: 14, fontWeight: 700, color: "#1e293b" }}>
                {don.tenPhong || `Phòng #${don.maPhong}`}
              </Typography>
            </Box>
          </Stack>

          <Stack direction="row" spacing={1.25} sx={{ alignItems: "center" }}>
            <Box sx={{ p: 0.9, borderRadius: 2, bgcolor: "#ecfdf5", color: "#059669", display: "flex" }}>
              <CalendarDays size={18} />
            </Box>
            <Box>
              <Typography sx={{ fontSize: 11.5, color: "#64748b" }}>Nhận phòng → Trả phòng</Typography>
              <Stack direction="row" spacing={1} sx={{ alignItems: "center", flexWrap: "wrap" }}>
                <Typography sx={{ fontSize: 14, fontWeight: 700, color: "#1e293b" }}>
                  {dinhDangNgay(don.ngayNhanPhong)} → {dinhDangNgay(don.ngayTraPhong)}
                </Typography>
                <Chip
                  icon={<Moon size={12} />}
                  label={`${soDem} đêm`}
                  size="small"
                  sx={{ height: 21, fontSize: 11, fontWeight: 700, bgcolor: "#f1f5f9" }}
                />
              </Stack>
            </Box>
          </Stack>

          <Box sx={{ textAlign: { xs: "left", md: "right" } }}>
            <Typography sx={{ fontSize: 11.5, color: "#64748b" }}>Tổng thanh toán</Typography>
            <Typography sx={{ fontSize: 20, fontWeight: 800, color: "#047857" }}>
              {dinhDangTien(don.tongTien)}
            </Typography>
          </Box>
        </Box>

        {don.ghiChu && (
          <Stack
            direction="row"
            spacing={1}
            sx={{
              mt: 2,
              p: 1.25,
              borderRadius: 2.5,
              bgcolor: "#f8fafc",
              border: "1px solid #f1f5f9",
              color: "#475569",
            }}
          >
            <FileText size={15} color="#059669" style={{ marginTop: 2, flexShrink: 0 }} />
            <Typography sx={{ fontSize: 13 }}>
              <b>Ghi chú:</b> {don.ghiChu}
            </Typography>
          </Stack>
        )}

        {/* Thanh hành động */}
        <Divider sx={{ my: 2, borderColor: "#f1f5f9" }} />
        <Stack
          direction={{ xs: "column", sm: "row" }}
          spacing={1.5}
          sx={{
            justifyContent: "space-between",
            alignItems: { xs: "stretch", sm: "center" },
          }}
        >
          <Box>
            {nhanThanhToan && (
              <Chip
                icon={nhanThanhToan.icon}
                label={nhanThanhToan.label}
                size="small"
                sx={{
                  bgcolor: nhanThanhToan.bgcolor,
                  color: nhanThanhToan.color,
                  fontWeight: 700,
                  fontSize: 12,
                  "& .MuiChip-icon": { color: nhanThanhToan.color, ml: 0.6 },
                }}
              />
            )}
          </Box>

          <Stack direction="row" spacing={1.25} sx={{ justifyContent: "flex-end" }}>
            {conHan && (
              <Button
                variant="contained"
                disableElevation
                size="small"
                startIcon={<CreditCard size={15} />}
                onClick={() => onMoThanhToan(don)}
                sx={{
                  bgcolor: "#059669",
                  textTransform: "none",
                  fontWeight: 700,
                  borderRadius: 2,
                  "&:hover": { bgcolor: "#047857" },
                }}
              >
                Thanh toán ngay
              </Button>
            )}
            {coTheHuy && (
              <Button
                variant="outlined"
                color="error"
                size="small"
                onClick={() => onHuyDon(don)}
                sx={{
                  textTransform: "none",
                  fontWeight: 600,
                  borderRadius: 2,
                }}
              >
                Hủy đặt phòng
              </Button>
            )}
            <Button
              variant="outlined"
              size="small"
              startIcon={<Eye size={15} />}
              onClick={() => onMoThanhToan(don)}
              sx={{
                borderColor: "#cbd5e1",
                color: "#334155",
                textTransform: "none",
                fontWeight: 600,
                borderRadius: 2,
                "&:hover": { borderColor: "#059669", color: "#059669", bgcolor: "#ecfdf5" },
              }}
            >
              Chi tiết thanh toán
            </Button>
          </Stack>
        </Stack>
      </Box>
    </Paper>
  );
}
