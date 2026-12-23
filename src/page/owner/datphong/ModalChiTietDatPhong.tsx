import {
  Box,
  Button,
  Chip,
  Dialog,
  DialogActions,
  DialogContent,
  Divider,
  IconButton,
  Stack,
  Typography,
} from "@mui/material";
import {
  BedDouble,
  CalendarDays,
  CheckCircle2,
  Clock,
  CreditCard,
  FileText,
  Moon,
  ReceiptText,
  User,
  X,
} from "lucide-react";
import type {
  DatPhongResponse,
  TrangThaiDatPhong,
  TrangThaiThanhToan,
} from "../../../types/datPhong";

interface Props {
  open: boolean;
  don: DatPhongResponse | null;
  dangXuLy?: boolean;
  onClose: () => void;
  onXacNhan?: (maDatPhong: number) => void;
}

const cauHinhTrangThai: Record<
  TrangThaiDatPhong,
  { label: string; bgcolor: string; color: string; border: string }
> = {
  CHO_XAC_NHAN: { label: "Chờ xác nhận", bgcolor: "#fef3c7", color: "#b45309", border: "#fde68a" },
  DA_XAC_NHAN: { label: "Đã xác nhận", bgcolor: "#dcfce7", color: "#15803d", border: "#bbf7d0" },
  DA_HUY: { label: "Đã hủy", bgcolor: "#fee2e2", color: "#b91c1c", border: "#fecaca" },
  HOAN_TAT: { label: "Hoàn tất", bgcolor: "#e0f2fe", color: "#0369a1", border: "#bae6fd" },
  TU_CHOI: { label: "Từ chối", bgcolor: "#f1f5f9", color: "#475569", border: "#e2e8f0" },
};

const cauHinhThanhToan: Record<
  TrangThaiThanhToan,
  { label: string; bgcolor: string; color: string; border: string }
> = {
  CHO_THANH_TOAN: { label: "Chờ thanh toán", bgcolor: "#fef3c7", color: "#b45309", border: "#fde68a" },
  DA_THANH_TOAN: { label: "Đã thanh toán", bgcolor: "#dcfce7", color: "#15803d", border: "#bbf7d0" },
  THAT_BAI: { label: "Thất bại", bgcolor: "#fee2e2", color: "#b91c1c", border: "#fecaca" },
  DA_HOAN_TIEN: { label: "Đã hoàn tiền", bgcolor: "#e0f2fe", color: "#0369a1", border: "#bae6fd" },
  DA_HUY: { label: "Đã hủy", bgcolor: "#f1f5f9", color: "#64748b", border: "#e2e8f0" },
};

const dinhDangTien = (gia: number) => `${gia.toLocaleString("vi-VN")}đ`;

const dinhDangNgayGio = (iso?: string | null) =>
  iso
    ? new Date(iso).toLocaleString("vi-VN", {
        day: "2-digit",
        month: "2-digit",
        year: "numeric",
        hour: "2-digit",
        minute: "2-digit",
      })
    : "Không có";

const tinhSoDem = (nhan: string, tra: string) => {
  const s = new Date(nhan).setHours(0, 0, 0, 0);
  const e = new Date(tra).setHours(0, 0, 0, 0);
  return Math.max(1, Math.round((e - s) / 86400000));
};

function DongThongTin({
  icon,
  label,
  value,
}: {
  icon: React.ReactNode;
  label: string;
  value: React.ReactNode;
}) {
  return (
    <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 2 }}>
      <Stack direction="row" spacing={1} sx={{ alignItems: "center", color: "#64748b" }}>
        {icon}
        <Typography sx={{ fontSize: 13.5 }}>{label}</Typography>
      </Stack>
      <Box sx={{ fontSize: 13.5, fontWeight: 700, color: "#0f172a", textAlign: "right" }}>
        {value}
      </Box>
    </Box>
  );
}

export default function ModalChiTietDatPhong({
  open,
  don,
  dangXuLy = false,
  onClose,
  onXacNhan,
}: Props) {
  if (!don) return null;

  const tt = cauHinhTrangThai[don.trangThaiDatPhong];
  const ttThanhToan = don.trangThaiThanhToan ? cauHinhThanhToan[don.trangThaiThanhToan] : null;
  const soDem = tinhSoDem(don.ngayNhanPhong, don.ngayTraPhong);

  return (
    <Dialog
      open={open}
      onClose={onClose}
      maxWidth="sm"
      fullWidth
      slotProps={{
        paper: {
          sx: { borderRadius: 4, overflow: "hidden", boxShadow: "0 20px 40px -12px rgba(15,23,42,0.18)" },
        },
      }}
    >
      {/* Header */}
      <Stack
        direction="row"
        sx={{
          px: 3,
          py: 2.25,
          background: "linear-gradient(135deg, #ecfdf5 0%, #f0fdfa 100%)",
          borderBottom: "1px solid #d1fae5",
          justifyContent: "space-between",
          alignItems: "center",
        }}
      >
        <Stack direction="row" spacing={1.5} sx={{ alignItems: "center" }}>
          <Box
            sx={{
              width: 42,
              height: 42,
              borderRadius: 2.5,
              bgcolor: "#059669",
              color: "#fff",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <ReceiptText size={21} />
          </Box>
          <Box>
            <Typography sx={{ fontWeight: 800, fontSize: 17.5, color: "#0f172a" }}>
              Chi tiết đơn #{don.maDatPhong}
            </Typography>
            <Typography sx={{ fontSize: 12.5, color: "#475569" }}>
              Đặt lúc: {dinhDangNgayGio(don.ngayDat)}
            </Typography>
          </Box>
        </Stack>
        <IconButton size="small" onClick={onClose} sx={{ color: "#475569" }}>
          <X size={20} />
        </IconButton>
      </Stack>

      <DialogContent sx={{ p: 3 }}>
        {/* Trạng thái nhanh */}
        <Box
          sx={{
            display: "grid",
            gridTemplateColumns: "1fr 1fr",
            gap: 1.5,
            mb: 2.5,
            p: 1.75,
            borderRadius: 3,
            bgcolor: "#f8fafc",
            border: "1px solid #e2e8f0",
          }}
        >
          <Box>
            <Typography sx={{ fontSize: 11.5, color: "#64748b", mb: 0.6 }}>
              Trạng thái đơn
            </Typography>
            <Chip
              label={tt.label}
              size="small"
              sx={{
                bgcolor: tt.bgcolor,
                color: tt.color,
                border: `1px solid ${tt.border}`,
                fontWeight: 700,
              }}
            />
          </Box>
          <Box>
            <Typography sx={{ fontSize: 11.5, color: "#64748b", mb: 0.6 }}>
              Trạng thái thanh toán
            </Typography>
            {ttThanhToan ? (
              <Chip
                label={ttThanhToan.label}
                size="small"
                sx={{
                  bgcolor: ttThanhToan.bgcolor,
                  color: ttThanhToan.color,
                  border: `1px solid ${ttThanhToan.border}`,
                  fontWeight: 700,
                }}
              />
            ) : (
              <Typography sx={{ fontSize: 13, color: "#94a3b8", fontWeight: 600 }}>
                Chưa có giao dịch
              </Typography>
            )}
          </Box>
        </Box>

        {/* Thông tin lưu trú */}
        <Stack spacing={1.5}>
          <DongThongTin
            icon={<BedDouble size={16} color="#059669" />}
            label="Phòng lưu trú"
            value={don.tenPhong || `Phòng #${don.maPhong}`}
          />
          <DongThongTin
            icon={<User size={16} color="#059669" />}
            label="Khách hàng"
            value={don.tenNguoiDung || `Khách hàng #${don.maNguoiDung}`}
          />
          <DongThongTin
            icon={<CalendarDays size={16} color="#059669" />}
            label="Nhận phòng"
            value={dinhDangNgayGio(don.ngayNhanPhong)}
          />
          <DongThongTin
            icon={<CalendarDays size={16} color="#059669" />}
            label="Trả phòng"
            value={dinhDangNgayGio(don.ngayTraPhong)}
          />
          <DongThongTin
            icon={<Moon size={16} color="#059669" />}
            label="Số đêm lưu trú"
            value={`${soDem} đêm`}
          />
          <DongThongTin
            icon={<Clock size={16} color="#d97706" />}
            label="Hạn thanh toán"
            value={dinhDangNgayGio(don.hanThanhToan)}
          />
        </Stack>

        <Divider sx={{ my: 2.25, borderStyle: "dashed" }} />

        {/* Tổng tiền */}
        <Box
          sx={{
            p: 2,
            borderRadius: 3,
            bgcolor: "#f0fdf4",
            border: "1px solid #bbf7d0",
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
          }}
        >
          <Stack direction="row" spacing={1} sx={{ alignItems: "center", color: "#166534" }}>
            <CreditCard size={18} />
            <Typography sx={{ fontSize: 14, fontWeight: 700 }}>Tổng thanh toán</Typography>
          </Stack>
          <Typography sx={{ fontSize: 21, fontWeight: 900, color: "#047857" }}>
            {dinhDangTien(don.tongTien)}
          </Typography>
        </Box>

        {/* Ghi chú */}
        <Stack
          direction="row"
          spacing={1}
          sx={{
            mt: 2,
            p: 1.5,
            borderRadius: 2.5,
            bgcolor: "#f8fafc",
            border: "1px solid #f1f5f9",
            color: "#475569",
          }}
        >
          <FileText size={16} color="#059669" style={{ marginTop: 2, flexShrink: 0 }} />
          <Typography sx={{ fontSize: 13 }}>
            <b>Ghi chú:</b> {don.ghiChu || "Không có ghi chú"}
          </Typography>
        </Stack>
      </DialogContent>

      <DialogActions sx={{ px: 3, pb: 2.5, pt: 0, gap: 1 }}>
        <Button
          variant="outlined"
          onClick={onClose}
          sx={{
            borderColor: "#cbd5e1",
            color: "#475569",
            textTransform: "none",
            fontWeight: 600,
            borderRadius: 2.5,
            px: 2.5,
          }}
        >
          Đóng
        </Button>

        {don.trangThaiDatPhong === "CHO_XAC_NHAN" && onXacNhan && (
          <Button
            variant="contained"
            disableElevation
            disabled={dangXuLy}
            startIcon={<CheckCircle2 size={16} />}
            onClick={() => {
              onXacNhan(don.maDatPhong);
              onClose();
            }}
            sx={{
              bgcolor: "#059669",
              textTransform: "none",
              fontWeight: 700,
              borderRadius: 2.5,
              px: 2.5,
              "&:hover": { bgcolor: "#047857" },
            }}
          >
            {dangXuLy ? "Đang duyệt..." : "Xác nhận đơn"}
          </Button>
        )}
      </DialogActions>
    </Dialog>
  );
}
