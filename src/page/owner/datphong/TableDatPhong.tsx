import { useEffect, useState } from "react";
import {
  Box,
  Button,
  Chip,
  CircularProgress,
  IconButton,
  Paper,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Tooltip,
  Typography,
} from "@mui/material";
import { CalendarDays, CheckCircle2, Clock, Eye, Inbox } from "lucide-react";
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
  onHoanTat: (maDatPhong: number) => void;
  onHuyDon: (maDatPhong: number) => void;
  onXacNhanHoanTien: (maDatPhong: number) => void;
  trang: number;
  kichThuoc: number;
  tongSoBanGhi: number;
  onChangePage: (trangMoi: number) => void;
  onChangeRowsPerPage: (kichThuocMoi: number) => void;
}

type ChipStyle = { label: string; bgcolor: string; color: string; border: string };

const TRANG_THAI_MAP: Record<TrangThaiDatPhong, ChipStyle> = {
  CHO_XAC_NHAN: { label: "Chờ xác nhận", bgcolor: "#fef3c7", color: "#b45309", border: "#fde68a" },
  DA_XAC_NHAN: { label: "Đã xác nhận", bgcolor: "#dcfce7", color: "#15803d", border: "#bbf7d0" },
  DA_HUY: { label: "Đã hủy", bgcolor: "#fee2e2", color: "#b91c1c", border: "#fecaca" },
  HOAN_TAT: { label: "Hoàn tất", bgcolor: "#e0f2fe", color: "#0369a1", border: "#bae6fd" },
  TU_CHOI: { label: "Từ chối", bgcolor: "#f1f5f9", color: "#475569", border: "#e2e8f0" },
};

const THANH_TOAN_MAP: Record<TrangThaiThanhToan, ChipStyle> = {
  CHO_THANH_TOAN: { label: "Chờ thanh toán", bgcolor: "#fef3c7", color: "#b45309", border: "#fde68a" },
  DA_THANH_TOAN: { label: "Đã thanh toán", bgcolor: "#dcfce7", color: "#15803d", border: "#bbf7d0" },
  CHO_HOAN_TIEN: { label: "Chờ hoàn tiền", bgcolor: "#ffedd5", color: "#c2410c", border: "#fed7aa" },
  THAT_BAI: { label: "Thất bại", bgcolor: "#fee2e2", color: "#b91c1c", border: "#fecaca" },
  DA_HOAN_TIEN: { label: "Đã hoàn tiền", bgcolor: "#e0f2fe", color: "#0369a1", border: "#bae6fd" },
  DA_HUY: { label: "Đã hủy", bgcolor: "#f1f5f9", color: "#64748b", border: "#e2e8f0" },
};

const dinhDangTien = (gia: number) => `${gia.toLocaleString("vi-VN")}đ`;
const dinhDangNgay = (iso: string) =>
  new Date(iso).toLocaleDateString("vi-VN", { day: "2-digit", month: "2-digit", year: "numeric" });

const tinhDemNguoc = (hanXacNhan?: string | null, nowMs = Date.now()) => {
  if (!hanXacNhan) return null;
  const conLaiMs = new Date(hanXacNhan).getTime() - nowMs;
  if (conLaiMs <= 0) return { text: "Quá hạn xác nhận", canhBao: true };

  const tongGiay = Math.floor(conLaiMs / 1000);
  const phut = String(Math.floor(tongGiay / 60)).padStart(2, "0");
  const giay = String(tongGiay % 60).padStart(2, "0");
  return { text: `Còn ${phut}:${giay}`, canhBao: conLaiMs <= 15 * 60 * 1000 };
};

const StatusChip = ({ config }: { config: ChipStyle }) => (
  <Chip
    label={config.label}
    size="small"
    sx={{
      bgcolor: config.bgcolor,
      color: config.color,
      border: `1px solid ${config.border}`,
      fontWeight: 700,
      fontSize: 11.5,
      height: 25,
    }}
  />
);

const cellSx = { px: 1.5, py: 1.5, whiteSpace: "nowrap" as const };
const headSx = { ...cellSx, py: 1.75, fontWeight: 700, color: "#475569", fontSize: 12 };
const actionBtnSx = {
  textTransform: "none" as const,
  fontWeight: 700,
  fontSize: 12,
  borderRadius: "10px",
  px: 1.25,
  py: 0.55,
  whiteSpace: "nowrap" as const,
};

function TableDatPhong({
  danhSach,
  dangTai,
  dangXuLyId,
  onXacNhan,
  onHoanTat,
  onHuyDon,
  onXacNhanHoanTien,
  trang,
  kichThuoc,
  tongSoBanGhi,
  onChangePage,
  onChangeRowsPerPage,
}: Props) {
  const [donDangXem, setDonDangXem] = useState<DatPhongResponse | null>(null);
  const [nowMs, setNowMs] = useState(() => Date.now());

  useEffect(() => {
    const timer = setInterval(() => setNowMs(Date.now()), 1000);
    return () => clearInterval(timer);
  }, []);

  if (dangTai) {
    return (
      <Paper elevation={0} sx={{ py: 10, borderRadius: 4, border: "1px solid #e2e8f0", textAlign: "center" }}>
        <CircularProgress size={32} sx={{ color: "#059669", mb: 1.5 }} />
        <Typography sx={{ fontSize: 13.5, color: "#64748b" }}>Đang tải danh sách đặt phòng...</Typography>
      </Paper>
    );
  }

  if (!danhSach.length) {
    return (
      <Paper elevation={0} sx={{ py: 8, px: 3, textAlign: "center", borderRadius: 4, border: "1px dashed #cbd5e1", bgcolor: "#f8fafc" }}>
        <Box sx={{ width: 52, height: 52, mx: "auto", mb: 1.5, borderRadius: "16px", bgcolor: "#ecfdf5", color: "#059669", display: "flex", alignItems: "center", justifyContent: "center" }}>
          <Inbox size={26} />
        </Box>
        <Typography sx={{ fontWeight: 700, color: "#0f172a", fontSize: 15 }}>Chưa có đơn đặt phòng nào</Typography>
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
          sx={{ borderRadius: 4, border: "1px solid #e2e8f0", boxShadow: "0 4px 20px -4px rgba(15,23,42,0.04)", overflowX: "auto" }}
        >
          <Table sx={{ minWidth: 1050 }}>
            <TableHead sx={{ bgcolor: "#f8fafc" }}>
              <TableRow>
                <TableCell align="center" sx={{ ...headSx, width: 52 }}>STT</TableCell>
                <TableCell sx={headSx}>NGÀY ĐẶT</TableCell>
                <TableCell sx={headSx}>PHÒNG</TableCell>
                <TableCell sx={headSx}>KHÁCH HÀNG</TableCell>
                <TableCell sx={headSx}>THỜI GIAN LƯU TRÚ</TableCell>
                <TableCell align="right" sx={headSx}>TỔNG TIỀN</TableCell>
                <TableCell align="center" sx={headSx}>THANH TOÁN</TableCell>
                <TableCell align="center" sx={headSx}>TRẠNG THÁI</TableCell>
                <TableCell align="right" sx={headSx}>THAO TÁC</TableCell>
              </TableRow>
            </TableHead>

            <TableBody>
              {danhSach.map((item, index) => {
                const tenPhong = item.tenPhong || `Phòng #${item.maPhong}`;
                const tenKhach = item.tenNguoiDung || `Khách hàng #${item.maNguoiDung}`;
                const choDuyet =
                  item.trangThaiDatPhong === "CHO_XAC_NHAN" &&
                  item.trangThaiThanhToan === "DA_THANH_TOAN";
                const daXacNhan = item.trangThaiDatPhong === "DA_XAC_NHAN";
                const coTheHuy = choDuyet || daXacNhan;
                const choHoanTien = item.trangThaiThanhToan === "CHO_HOAN_TIEN";
                const demNguoc = choDuyet ? tinhDemNguoc(item.hanXacNhan, nowMs) : null;
                const dangXuLy = dangXuLyId === item.maDatPhong;

                return (
                  <TableRow
                    key={item.maDatPhong}
                    hover
                    sx={{ "&:last-child td": { border: 0 }, "&:hover": { bgcolor: "#f0fdf4" } }}
                  >
                    <TableCell align="center" sx={cellSx}>
                      <Typography sx={{ fontWeight: 700, color: "#0f172a", fontSize: 13 }}>
                        {trang * kichThuoc + index + 1}
                      </Typography>
                    </TableCell>

                    <TableCell sx={cellSx}>
                      <Typography sx={{ fontSize: 13, color: "#475569", fontWeight: 500 }}>
                        {dinhDangNgay(item.ngayDat)}
                      </Typography>
                    </TableCell>

                    <TableCell sx={{ ...cellSx, maxWidth: 180 }}>
                      <Typography noWrap title={tenPhong} sx={{ fontWeight: 600, color: "#1e293b", fontSize: 13 }}>
                        {tenPhong}
                      </Typography>
                    </TableCell>

                    <TableCell sx={{ ...cellSx, maxWidth: 160 }}>
                      <Typography noWrap title={tenKhach} sx={{ fontSize: 13, color: "#334155", fontWeight: 500 }}>
                        {tenKhach}
                      </Typography>
                    </TableCell>

                    <TableCell sx={cellSx}>
                      <Box sx={{ display: "flex", alignItems: "center", gap: 0.75, color: "#334155" }}>
                        <CalendarDays size={14} color="#059669" style={{ flexShrink: 0 }} />
                        <Typography sx={{ fontSize: 13, fontWeight: 500 }}>
                          {dinhDangNgay(item.ngayNhanPhong)} → {dinhDangNgay(item.ngayTraPhong)}
                        </Typography>
                      </Box>
                    </TableCell>

                    <TableCell align="right" sx={cellSx}>
                      <Typography sx={{ fontWeight: 800, color: "#047857", fontSize: 13.5 }}>
                        {dinhDangTien(item.tongTien)}
                      </Typography>
                    </TableCell>

                    <TableCell align="center" sx={cellSx}>
                      {item.trangThaiThanhToan ? (
                        <StatusChip config={THANH_TOAN_MAP[item.trangThaiThanhToan]} />
                      ) : (
                        <Typography sx={{ fontSize: 12, color: "#94a3b8" }}>Chưa có</Typography>
                      )}
                    </TableCell>

                    <TableCell align="center" sx={cellSx}>
                      <Box sx={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 0.5 }}>
                        <Tooltip title={item.lyDoHuy || ""}>
                          <span>
                            <StatusChip config={TRANG_THAI_MAP[item.trangThaiDatPhong]} />
                          </span>
                        </Tooltip>
                        {demNguoc && (
                          <Box
                            sx={{
                              display: "flex",
                              alignItems: "center",
                              gap: 0.4,
                              color: demNguoc.canhBao ? "#dc2626" : "#b45309",
                            }}
                          >
                            <Clock size={11} />
                            <Typography sx={{ fontSize: 11, fontWeight: 700, fontVariantNumeric: "tabular-nums" }}>
                              {demNguoc.text}
                            </Typography>
                          </Box>
                        )}
                      </Box>
                    </TableCell>

                    <TableCell align="right" sx={cellSx}>
                      <Box sx={{ display: "flex", gap: 0.75, justifyContent: "flex-end", alignItems: "center" }}>
                        <Tooltip title="Xem chi tiết">
                          <IconButton
                            size="small"
                            onClick={() => setDonDangXem(item)}
                            sx={{ color: "#059669", bgcolor: "#ecfdf5", border: "1px solid #a7f3d0", "&:hover": { bgcolor: "#d1fae5" } }}
                          >
                            <Eye size={15} />
                          </IconButton>
                        </Tooltip>

                        {choDuyet && (
                          <Button
                            size="small"
                            variant="contained"
                            disableElevation
                            disabled={dangXuLy}
                            startIcon={<CheckCircle2 size={14} />}
                            onClick={() => onXacNhan(item.maDatPhong)}
                            sx={{ ...actionBtnSx, bgcolor: "#059669", "&:hover": { bgcolor: "#047857" } }}
                          >
                            {dangXuLy ? "Đang duyệt..." : "Xác nhận"}
                          </Button>
                        )}

                        {daXacNhan && (
                          <Button
                            size="small"
                            variant="outlined"
                            disabled={dangXuLy}
                            startIcon={<CheckCircle2 size={14} />}
                            onClick={() => onHoanTat(item.maDatPhong)}
                            sx={{
                              ...actionBtnSx,
                              borderColor: "#059669",
                              color: "#059669",
                              "&:hover": { bgcolor: "#ecfdf5", borderColor: "#047857" },
                            }}
                          >
                            {dangXuLy ? "Đang xử lý..." : "Hoàn tất"}
                          </Button>
                        )}

                        {coTheHuy && (
                          <Button
                            size="small"
                            variant="outlined"
                            color="error"
                            disabled={dangXuLy}
                            onClick={() => onHuyDon(item.maDatPhong)}
                            sx={actionBtnSx}
                          >
                            Hủy đơn
                          </Button>
                        )}

                        {choHoanTien && (
                          <Button
                            size="small"
                            variant="contained"
                            disableElevation
                            disabled={dangXuLy}
                            onClick={() => onXacNhanHoanTien(item.maDatPhong)}
                            sx={{ ...actionBtnSx, bgcolor: "#ea580c", "&:hover": { bgcolor: "#c2410c" } }}
                          >
                            {dangXuLy ? "Đang xử lý..." : "Đã hoàn tiền"}
                          </Button>
                        )}
                      </Box>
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
