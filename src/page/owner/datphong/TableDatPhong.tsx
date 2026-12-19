import {
  Box,
  Button,
  Chip,
  CircularProgress,
  Paper,
  Stack,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Typography,
} from "@mui/material";
import { CalendarDays, CheckCircle2, Inbox } from "lucide-react";
import type { DatPhongResponse, TrangThaiDatPhong } from "../../../types/datPhong";

interface Props {
  danhSach: DatPhongResponse[];
  dangTai: boolean;
  dangXuLyId: number | null;
  onXacNhan: (maDatPhong: number) => void;
}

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

function TableDatPhong({ danhSach, dangTai, dangXuLyId, onXacNhan }: Props) {
  if (dangTai) {
    return (
      <Paper
        elevation={0}
        sx={{
          py: 10,
          borderRadius: 4,
          border: "1px solid #e2e8f0",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: 1.5,
        }}
      >
        <CircularProgress size={32} sx={{ color: "#059669" }} />
        <Typography sx={{ fontSize: 13.5, color: "#64748b" }}>
          Đang tải danh sách đặt phòng...
        </Typography>
      </Paper>
    );
  }

  if (!danhSach.length) {
    return (
      <Paper
        elevation={0}
        sx={{
          py: 8,
          px: 3,
          textAlign: "center",
          borderRadius: 4,
          border: "1px dashed #cbd5e1",
          bgcolor: "#f8fafc",
        }}
      >
        <Box
          sx={{
            width: 52,
            height: 52,
            mx: "auto",
            mb: 1.5,
            borderRadius: "16px",
            bgcolor: "#ecfdf5",
            color: "#059669",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <Inbox size={26} />
        </Box>
        <Typography sx={{ fontWeight: 700, color: "#0f172a", fontSize: 15 }}>
          Chưa có đơn đặt phòng nào
        </Typography>
        <Typography sx={{ fontSize: 13, color: "#64748b", mt: 0.5 }}>
          Các đơn đặt phòng mới cho cơ sở này sẽ hiển thị tại đây.
        </Typography>
      </Paper>
    );
  }

  return (
    <TableContainer
      component={Paper}
      elevation={0}
      sx={{
        borderRadius: 4,
        border: "1px solid #e2e8f0",
        boxShadow: "0 4px 20px -4px rgba(15, 23, 42, 0.04)",
        overflow: "hidden",
      }}
    >
      <Table sx={{ minWidth: 850 }}>
        <TableHead sx={{ bgcolor: "#f8fafc" }}>
          <TableRow>
            <TableCell sx={{ fontWeight: 700, color: "#475569", fontSize: 12.5 }}>
              MÃ ĐƠN
            </TableCell>
            <TableCell sx={{ fontWeight: 700, color: "#475569", fontSize: 12.5 }}>
              PHÒNG / KHÁCH
            </TableCell>
            <TableCell sx={{ fontWeight: 700, color: "#475569", fontSize: 12.5 }}>
              THỜI GIAN LƯU TRÚ
            </TableCell>
            <TableCell sx={{ fontWeight: 700, color: "#475569", fontSize: 12.5 }}>
              TỔNG TIỀN
            </TableCell>
            <TableCell sx={{ fontWeight: 700, color: "#475569", fontSize: 12.5 }}>
              GHI CHÚ
            </TableCell>
            <TableCell sx={{ fontWeight: 700, color: "#475569", fontSize: 12.5 }}>
              TRẠNG THÁI
            </TableCell>
            <TableCell
              align="right"
              sx={{ fontWeight: 700, color: "#475569", fontSize: 12.5 }}
            >
              THAO TÁC
            </TableCell>
          </TableRow>
        </TableHead>

        <TableBody>
          {danhSach.map((item) => {
            const tt = cauHinhTrangThai[item.trangThaiDatPhong];
            const dangXuLy = dangXuLyId === item.maDatPhong;

            return (
              <TableRow
                key={item.maDatPhong}
                hover
                sx={{
                  "&:last-child td, &:last-child th": { border: 0 },
                  "&:hover": { bgcolor: "#f0fdf4" },
                  transition: "background-color 0.15s",
                }}
              >
                <TableCell>
                  <Typography sx={{ fontWeight: 700, color: "#0f172a", fontSize: 13.5 }}>
                    #{item.maDatPhong}
                  </Typography>
                  <Typography sx={{ fontSize: 11.5, color: "#94a3b8" }}>
                    {dinhDangNgay(item.ngayDat)}
                  </Typography>
                </TableCell>

                <TableCell>
                  <Typography sx={{ fontWeight: 600, color: "#1e293b", fontSize: 13.5 }}>
                    Phòng #{item.maPhong}
                  </Typography>
                  <Typography sx={{ fontSize: 12, color: "#64748b" }}>
                    Khách hàng #{item.maNguoiDung}
                  </Typography>
                </TableCell>

                <TableCell>
                  <Stack direction="row" spacing={0.75} sx={{ alignItems: "center", color: "#334155" }}>
                    <CalendarDays size={15} color="#059669" />
                    <Typography sx={{ fontSize: 13, fontWeight: 500 }}>
                      {dinhDangNgay(item.ngayNhanPhong)} → {dinhDangNgay(item.ngayTraPhong)}
                    </Typography>
                  </Stack>
                </TableCell>

                <TableCell>
                  <Typography sx={{ fontWeight: 800, color: "#047857", fontSize: 14 }}>
                    {dinhDangTien(item.tongTien)}
                  </Typography>
                </TableCell>

                <TableCell sx={{ maxWidth: 200 }}>
                  <Typography
                    noWrap
                    title={item.ghiChu || ""}
                    sx={{ fontSize: 13, color: item.ghiChu ? "#475569" : "#94a3b8" }}
                  >
                    {item.ghiChu || "Không có ghi chú"}
                  </Typography>
                </TableCell>

                <TableCell>
                  <Chip
                    label={tt.label}
                    size="small"
                    sx={{
                      bgcolor: tt.bgcolor,
                      color: tt.color,
                      border: `1px solid ${tt.border}`,
                      fontWeight: 700,
                      fontSize: 12,
                      height: 26,
                    }}
                  />
                </TableCell>

                <TableCell align="right">
                  {item.trangThaiDatPhong === "CHO_XAC_NHAN" ? (
                    <Button
                      size="small"
                      variant="contained"
                      disableElevation
                      disabled={dangXuLy}
                      startIcon={<CheckCircle2 size={15} />}
                      onClick={() => onXacNhan(item.maDatPhong)}
                      sx={{
                        bgcolor: "#059669",
                        textTransform: "none",
                        fontWeight: 700,
                        fontSize: 12.5,
                        borderRadius: "10px",
                        px: 1.75,
                        py: 0.7,
                        "&:hover": { bgcolor: "#047857" },
                      }}
                    >
                      {dangXuLy ? "Đang duyệt..." : "Xác nhận"}
                    </Button>
                  ) : (
                    <Typography sx={{ fontSize: 12, color: "#94a3b8", fontWeight: 500 }}>
                      Đã xử lý
                    </Typography>
                  )}
                </TableCell>
              </TableRow>
            );
          })}
        </TableBody>
      </Table>
    </TableContainer>
  );
}

export default TableDatPhong;
