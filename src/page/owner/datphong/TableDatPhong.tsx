import { useState } from "react";
import {
  Box,
  Button,
  Chip,
  CircularProgress,
  IconButton,
  Paper,
  Stack,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Tooltip,
  Typography,
} from "@mui/material";
import { CalendarDays, CheckCircle2, Eye, Inbox } from "lucide-react";
import type {
  DatPhongResponse,
  TrangThaiDatPhong,
  TrangThaiThanhToan,
} from "../../../types/datPhong";
import ModalChiTietDatPhong from "./ModalChiTietDatPhong";
import Pagination from "../../../components/common/Pagination";

interface Props {
  danhSach: DatPhongResponse[];
  dangTai: boolean;
  dangXuLyId: number | null;
  onXacNhan: (maDatPhong: number) => void;
  trang: number;
  kichThuoc: number;
  tongSoBanGhi: number;
  onChangePage: (trangMoi: number) => void;
  onChangeRowsPerPage: (kichThuocMoi: number) => void;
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
const dinhDangNgay = (iso: string) =>
  new Date(iso).toLocaleDateString("vi-VN", {
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
  });

const headCellSx = {
  fontWeight: 700,
  color: "#475569",
  fontSize: 12,
  px: 1.5,
  py: 1.75,
  whiteSpace: "nowrap" as const,
};

const bodyCellSx = {
  px: 1.5,
  py: 1.5,
  whiteSpace: "nowrap" as const,
};

function TableDatPhong({
  danhSach,
  dangTai,
  dangXuLyId,
  onXacNhan,
  trang,
  kichThuoc,
  tongSoBanGhi,
  onChangePage,
  onChangeRowsPerPage,
}: Props) {
  const [donDangXem, setDonDangXem] = useState<DatPhongResponse | null>(null);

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
    <>
      <Box>
        <TableContainer
          component={Paper}
          elevation={0}
          sx={{
            borderRadius: 4,
            border: "1px solid #e2e8f0",
            boxShadow: "0 4px 20px -4px rgba(15, 23, 42, 0.04)",
            overflowX: "auto",
          }}
        >
          <Table sx={{ minWidth: 1050, tableLayout: "auto" }}>
            <TableHead sx={{ bgcolor: "#f8fafc" }}>
              <TableRow>
                <TableCell align="center" sx={{ ...headCellSx, width: 52 }}>
                  STT
                </TableCell>
                <TableCell sx={headCellSx}>NGÀY ĐẶT</TableCell>
                <TableCell sx={headCellSx}>PHÒNG</TableCell>
                <TableCell sx={headCellSx}>KHÁCH HÀNG</TableCell>
                <TableCell sx={headCellSx}>THỜI GIAN LƯU TRÚ</TableCell>
                <TableCell align="right" sx={headCellSx}>
                  TỔNG TIỀN
                </TableCell>
                <TableCell align="center" sx={headCellSx}>
                  THANH TOÁN
                </TableCell>
                <TableCell align="center" sx={headCellSx}>
                  TRẠNG THÁI
                </TableCell>
                <TableCell align="right" sx={headCellSx}>
                  THAO TÁC
                </TableCell>
              </TableRow>
            </TableHead>

            <TableBody>
              {danhSach.map((item, index) => {
                const tt = cauHinhTrangThai[item.trangThaiDatPhong];
                const ttThanhToan = item.trangThaiThanhToan
                  ? cauHinhThanhToan[item.trangThaiThanhToan]
                  : null;
                const dangXuLy = dangXuLyId === item.maDatPhong;
                const stt = trang * kichThuoc + index + 1;
                const tenPhong = item.tenPhong || `Phòng #${item.maPhong}`;
                const tenKhach = item.tenNguoiDung || `Khách hàng #${item.maNguoiDung}`;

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
                    <TableCell align="center" sx={bodyCellSx}>
                      <Typography sx={{ fontWeight: 700, color: "#0f172a", fontSize: 13 }}>
                        {stt}
                      </Typography>
                    </TableCell>

                    <TableCell sx={bodyCellSx}>
                      <Typography sx={{ fontSize: 13, color: "#475569", fontWeight: 500 }}>
                        {dinhDangNgay(item.ngayDat)}
                      </Typography>
                    </TableCell>

                    <TableCell sx={{ ...bodyCellSx, maxWidth: 180 }}>
                      <Typography
                        noWrap
                        title={tenPhong}
                        sx={{ fontWeight: 600, color: "#1e293b", fontSize: 13 }}
                      >
                        {tenPhong}
                      </Typography>
                    </TableCell>

                    <TableCell sx={{ ...bodyCellSx, maxWidth: 160 }}>
                      <Typography
                        noWrap
                        title={tenKhach}
                        sx={{ fontSize: 13, color: "#334155", fontWeight: 500 }}
                      >
                        {tenKhach}
                      </Typography>
                    </TableCell>

                    <TableCell sx={bodyCellSx}>
                      <Stack direction="row" spacing={0.75} sx={{ alignItems: "center", color: "#334155" }}>
                        <CalendarDays size={14} color="#059669" style={{ flexShrink: 0 }} />
                        <Typography sx={{ fontSize: 13, fontWeight: 500 }}>
                          {dinhDangNgay(item.ngayNhanPhong)} → {dinhDangNgay(item.ngayTraPhong)}
                        </Typography>
                      </Stack>
                    </TableCell>

                    <TableCell align="right" sx={bodyCellSx}>
                      <Typography sx={{ fontWeight: 800, color: "#047857", fontSize: 13.5 }}>
                        {dinhDangTien(item.tongTien)}
                      </Typography>
                    </TableCell>

                    <TableCell align="center" sx={bodyCellSx}>
                      {ttThanhToan ? (
                        <Chip
                          label={ttThanhToan.label}
                          size="small"
                          sx={{
                            bgcolor: ttThanhToan.bgcolor,
                            color: ttThanhToan.color,
                            border: `1px solid ${ttThanhToan.border}`,
                            fontWeight: 700,
                            fontSize: 11.5,
                            height: 25,
                          }}
                        />
                      ) : (
                        <Typography sx={{ fontSize: 12, color: "#94a3b8" }}>Chưa có</Typography>
                      )}
                    </TableCell>

                    <TableCell align="center" sx={bodyCellSx}>
                      <Chip
                        label={tt.label}
                        size="small"
                        sx={{
                          bgcolor: tt.bgcolor,
                          color: tt.color,
                          border: `1px solid ${tt.border}`,
                          fontWeight: 700,
                          fontSize: 11.5,
                          height: 25,
                        }}
                      />
                    </TableCell>

                    <TableCell align="right" sx={bodyCellSx}>
                      <Stack
                        direction="row"
                        spacing={0.75}
                        sx={{ justifyContent: "flex-end", alignItems: "center" }}
                      >
                        <Tooltip title="Xem chi tiết">
                          <IconButton
                            size="small"
                            onClick={() => setDonDangXem(item)}
                            sx={{
                              color: "#059669",
                              bgcolor: "#ecfdf5",
                              border: "1px solid #a7f3d0",
                              "&:hover": { bgcolor: "#d1fae5" },
                            }}
                          >
                            <Eye size={15} />
                          </IconButton>
                        </Tooltip>

                        {item.trangThaiDatPhong === "CHO_XAC_NHAN" && (
                          <Button
                            size="small"
                            variant="contained"
                            disableElevation
                            disabled={dangXuLy}
                            startIcon={<CheckCircle2 size={14} />}
                            onClick={() => onXacNhan(item.maDatPhong)}
                            sx={{
                              bgcolor: "#059669",
                              textTransform: "none",
                              fontWeight: 700,
                              fontSize: 12,
                              borderRadius: "10px",
                              px: 1.25,
                              py: 0.55,
                              whiteSpace: "nowrap",
                              "&:hover": { bgcolor: "#047857" },
                            }}
                          >
                            {dangXuLy ? "Đang duyệt..." : "Xác nhận"}
                          </Button>
                        )}
                      </Stack>
                    </TableCell>
                  </TableRow>
                );
              })}
            </TableBody>
          </Table>
        </TableContainer>

        <Pagination
          trang={trang}
          kichThuoc={kichThuoc}
          tongSoBanGhi={tongSoBanGhi}
          onChangePage={onChangePage}
          onChangeRowsPerPage={onChangeRowsPerPage}
          tenBanGhi="đơn đặt phòng"
        />
      </Box>

      <ModalChiTietDatPhong
        open={Boolean(donDangXem)}
        don={donDangXem}
        dangXuLy={donDangXem ? dangXuLyId === donDangXem.maDatPhong : false}
        onClose={() => setDonDangXem(null)}
        onXacNhan={onXacNhan}
      />
    </>
  );
}

export default TableDatPhong;
