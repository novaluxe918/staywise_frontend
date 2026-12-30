import { useEffect, useMemo, useState } from "react";
import {
  Box,
  Chip,
  CircularProgress,
  MenuItem,
  Paper,
  Select,
  Stack,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Typography,
} from "@mui/material";
import { CheckCircle2, CreditCard, RotateCcw, Wallet } from "lucide-react";
import type { LichSuThanhToan, TrangThaiThanhToan } from "../../../types/thanhtoan";
import { useAuth } from "../../../context/AuthContext";
import { useHomeStay } from "../../../context/HomeStayContext";
import { getLichSuThanhToanByHomeStay } from "../../../services/thanhToanService";
import Pagination from "../../../components/common/Pagination";

type TrangThaiHienThi = "DA_THANH_TOAN" | "DA_HOAN_TIEN";

const CAU_HINH_TRANG_THAI: Record<
  TrangThaiHienThi,
  { label: string; bgcolor: string; color: string; border: string }
> = {
  DA_THANH_TOAN: {
    label: "Đã thanh toán",
    bgcolor: "#dcfce7",
    color: "#15803d",
    border: "#bbf7d0",
  },
  DA_HOAN_TIEN: {
    label: "Đã hoàn tiền",
    bgcolor: "#e0f2fe",
    color: "#0369a1",
    border: "#bae6fd",
  },
};

const getTrangThaiChip = (status: TrangThaiThanhToan) => {
  const cauHinh = CAU_HINH_TRANG_THAI[status as TrangThaiHienThi];
  if (!cauHinh) return null;

  return (
    <Chip
      icon={
        status === "DA_THANH_TOAN" ? (
          <CheckCircle2 size={14} />
        ) : (
          <RotateCcw size={14} />
        )
      }
      label={cauHinh.label}
      size="small"
      sx={{
        bgcolor: cauHinh.bgcolor,
        color: cauHinh.color,
        border: `1px solid ${cauHinh.border}`,
        fontWeight: 700,
        fontSize: 12,
        "& .MuiChip-icon": { color: cauHinh.color, ml: 0.5 },
      }}
    />
  );
};

// Chuyển mã phương thức thanh toán sang tiếng Việt
const formatPhuongThuc = (phuongThuc?: string | null) => {
  if (!phuongThuc) return "—";
  const map: Record<string, string> = {
    CHUYEN_KHOAN_QR: "Chuyển khoản QR",
    CHUYEN_KHOAN: "Chuyển khoản ngân hàng",
    VIETQR: "Chuyển khoản VietQR",
    TIEN_MAT: "Tiền mặt",
    VNPAY: "Ví VNPay",
    MOMO: "Ví MoMo",
    ZALOPAY: "Ví ZaloPay",
    THE_NGAN_HANG: "Thẻ ngân hàng",
  };
  return map[phuongThuc.toUpperCase()] ?? phuongThuc;
};

const dinhDangTien = (soTien: number) =>
  `${Number(soTien || 0).toLocaleString("vi-VN")} đ`;

export default function LichSuThanhToanPage() {
  const { nguoiDung } = useAuth();
  const { homeStayDangChon } = useHomeStay();

  const [data, setData] = useState<LichSuThanhToan[]>([]);
  const [trangThai, setTrangThai] = useState<TrangThaiHienThi | "">("");
  const [loading, setLoading] = useState(false);

  const [trang, setTrang] = useState(0);
  const [kichThuoc, setKichThuoc] = useState(10);

  useEffect(() => {
    if (!nguoiDung?.id || !homeStayDangChon) {
      setData([]);
      return;
    }

    const fetchLichSu = async () => {
      try {
        setLoading(true);
        const result = await getLichSuThanhToanByHomeStay(
          Number(homeStayDangChon),
          trangThai
        );

        // Chỉ giữ lại 2 trạng thái: Đã thanh toán & Đã hoàn tiền
        const daLoc = result.filter(
          (item) =>
            item.trangThaiThanhToan === "DA_THANH_TOAN" ||
            item.trangThaiThanhToan === "DA_HOAN_TIEN"
        );
        setData(daLoc);
        setTrang(0);
      } catch (error) {
        console.error("Lỗi lấy lịch sử thanh toán:", error);
      } finally {
        setLoading(false);
      }
    };

    void fetchLichSu();
  }, [nguoiDung?.id, homeStayDangChon, trangThai]);

  const thongKe = useMemo(() => {
    return data.reduce(
      (acc, item) => {
        if (item.trangThaiThanhToan === "DA_THANH_TOAN") {
          acc.tongDaThanhToan += Number(item.soTien || 0);
          acc.soDonThanhToan += 1;
        } else if (item.trangThaiThanhToan === "DA_HOAN_TIEN") {
          acc.tongHoanTien += Number(item.soTien || 0);
          acc.soDonHoan += 1;
        }
        return acc;
      },
      { tongDaThanhToan: 0, tongHoanTien: 0, soDonThanhToan: 0, soDonHoan: 0 }
    );
  }, [data]);

  const duLieuPhanTrang = useMemo(() => {
    const batDau = trang * kichThuoc;
    return data.slice(batDau, batDau + kichThuoc);
  }, [data, trang, kichThuoc]);

  const handleChangePage = (trangMoi: number) => setTrang(trangMoi);
  const handleChangeRowsPerPage = (kichThuocMoi: number) => {
    setKichThuoc(kichThuocMoi);
    setTrang(0);
  };

  return (
    <Box sx={{ p: 3 }}>
      {/* Header */}
      <Stack
        direction={{ xs: "column", sm: "row" }}
        spacing={2}
        sx={{
          justifyContent: "space-between",
          alignItems: { xs: "flex-start", sm: "center" },
          mb: 3,
        }}
      >
        <Stack direction="row" spacing={1.5} sx={{ alignItems: "center" }}>
          <Box
            sx={{
              width: 44,
              height: 44,
              borderRadius: "14px",
              bgcolor: "#dcfce7",
              color: "#00695c",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <CreditCard size={22} />
          </Box>
          <Box>
            <Typography variant="h6" sx={{ fontWeight: 800, color: "#0f172a", lineHeight: 1.2 }}>
              Lịch sử thanh toán
            </Typography>
            <Typography sx={{ fontSize: 13, color: "#64748b" }}>
              Theo dõi các giao dịch đã thanh toán và đã hoàn tiền của cơ sở.
            </Typography>
          </Box>
        </Stack>

        <Select
          size="small"
          displayEmpty
          value={trangThai}
          onChange={(e) => setTrangThai(e.target.value as TrangThaiHienThi | "")}
          sx={{
            minWidth: 200,
            bgcolor: "#fff",
            borderRadius: "10px",
            fontWeight: 600,
            fontSize: 14,
          }}
        >
          <MenuItem value="">Tất cả trạng thái</MenuItem>
          <MenuItem value="DA_THANH_TOAN">Đã thanh toán</MenuItem>
          <MenuItem value="DA_HOAN_TIEN">Đã hoàn tiền</MenuItem>
        </Select>
      </Stack>

      {!homeStayDangChon ? (
        <Paper
          variant="outlined"
          sx={{ p: 5, textAlign: "center", borderRadius: "16px", borderStyle: "dashed" }}
        >
          <Wallet size={30} color="#64748b" />
          <Typography color="text.secondary" sx={{ mt: 1, fontWeight: 500 }}>
            Vui lòng chọn một HomeStay ở thanh trên cùng để xem lịch sử thanh toán.
          </Typography>
        </Paper>
      ) : (
        <>
          {/* Thẻ thống kê nhanh */}
          <Box
            sx={{
              display: "grid",
              gridTemplateColumns: { xs: "1fr", sm: "repeat(3, 1fr)" },
              gap: 2,
              mb: 2.5,
            }}
          >
            <Paper
              elevation={0}
              sx={{
                p: 2.25,
                borderRadius: "14px",
                border: "1px solid #e2e8f0",
                bgcolor: "#fff",
              }}
            >
              <Typography sx={{ fontSize: 12.5, color: "#64748b", fontWeight: 600 }}>
                Tổng số giao dịch
              </Typography>
              <Typography sx={{ fontSize: 22, fontWeight: 800, color: "#0f172a", mt: 0.5 }}>
                {data.length}
              </Typography>
            </Paper>

            <Paper
              elevation={0}
              sx={{
                p: 2.25,
                borderRadius: "14px",
                border: "1px solid #bbf7d0",
                bgcolor: "#f0fdf4",
              }}
            >
              <Typography sx={{ fontSize: 12.5, color: "#15803d", fontWeight: 600 }}>
                Đã thanh toán ({thongKe.soDonThanhToan} giao dịch)
              </Typography>
              <Typography sx={{ fontSize: 22, fontWeight: 800, color: "#15803d", mt: 0.5 }}>
                {dinhDangTien(thongKe.tongDaThanhToan)}
              </Typography>
            </Paper>

            <Paper
              elevation={0}
              sx={{
                p: 2.25,
                borderRadius: "14px",
                border: "1px solid #bae6fd",
                bgcolor: "#f0f9ff",
              }}
            >
              <Typography sx={{ fontSize: 12.5, color: "#0369a1", fontWeight: 600 }}>
                Đã hoàn tiền ({thongKe.soDonHoan} giao dịch)
              </Typography>
              <Typography sx={{ fontSize: 22, fontWeight: 800, color: "#0369a1", mt: 0.5 }}>
                {dinhDangTien(thongKe.tongHoanTien)}
              </Typography>
            </Paper>
          </Box>

          {/* Bảng dữ liệu */}
          <TableContainer
            component={Paper}
            elevation={0}
            sx={{
              borderRadius: "14px",
              border: "1px solid #e2e8f0",
              overflow: "hidden",
            }}
          >
            <Table size="small">
              <TableHead sx={{ bgcolor: "#f0fdfa" }}>
                <TableRow>
                  <TableCell sx={{ fontWeight: 700, py: 1.75, color: "#0f172a" }}>STT</TableCell>
                  <TableCell sx={{ fontWeight: 700, color: "#0f172a" }}>Mã giao dịch</TableCell>
                  <TableCell sx={{ fontWeight: 700, color: "#0f172a" }}>Phòng</TableCell>
                  <TableCell sx={{ fontWeight: 700, color: "#0f172a" }}>Khách hàng</TableCell>
                  <TableCell sx={{ fontWeight: 700, color: "#0f172a" }}>Số tiền</TableCell>
                  <TableCell sx={{ fontWeight: 700, color: "#0f172a" }}>Phương thức</TableCell>
                  <TableCell sx={{ fontWeight: 700, color: "#0f172a" }}>Ngày thanh toán</TableCell>
                  <TableCell sx={{ fontWeight: 700, color: "#0f172a" }}>Trạng thái</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {loading ? (
                  <TableRow>
                    <TableCell colSpan={8} align="center" sx={{ py: 5 }}>
                      <CircularProgress size={28} sx={{ color: "#00695c" }} />
                    </TableCell>
                  </TableRow>
                ) : duLieuPhanTrang.length === 0 ? (
                  <TableRow>
                    <TableCell colSpan={8} align="center" sx={{ py: 5, color: "#64748b" }}>
                      Chưa có giao dịch đã thanh toán hoặc đã hoàn tiền nào cho cơ sở này.
                    </TableCell>
                  </TableRow>
                ) : (
                  duLieuPhanTrang.map((item, index) => (
                    <TableRow key={item.maThanhToan} hover sx={{ "&:last-child td": { borderBottom: 0 } }}>
                      <TableCell sx={{ py: 1.5, color: "#64748b", fontWeight: 600 }}>
                        {trang * kichThuoc + index + 1}
                      </TableCell>
                      <TableCell sx={{ fontFamily: "monospace", fontSize: 12.5, color: "#334155" }}>
                        {item.maGiaoDich || "—"}
                      </TableCell>
                      <TableCell sx={{ fontWeight: 600, color: "#0f172a" }}>
                        {item.tenPhong}
                      </TableCell>
                      <TableCell>{item.tenKhachHang}</TableCell>
                      <TableCell
                        sx={{
                          fontWeight: 700,
                          color:
                            item.trangThaiThanhToan === "DA_HOAN_TIEN"
                              ? "#0369a1"
                              : "#15803d",
                        }}
                      >
                        {dinhDangTien(item.soTien)}
                      </TableCell>
                      <TableCell>{formatPhuongThuc(item.phuongThuc)}</TableCell>
                      <TableCell sx={{ color: "#475569", fontSize: 13 }}>
                        {item.ngayThanhToan
                          ? new Date(item.ngayThanhToan).toLocaleString("vi-VN")
                          : "—"}
                      </TableCell>
                      <TableCell>{getTrangThaiChip(item.trangThaiThanhToan)}</TableCell>
                    </TableRow>
                  ))
                )}
              </TableBody>
            </Table>
          </TableContainer>

          <Pagination
            trang={trang}
            kichThuoc={kichThuoc}
            tongSoBanGhi={data.length}
            onChangePage={handleChangePage}
            onChangeRowsPerPage={handleChangeRowsPerPage}
            tenBanGhi="giao dịch"
          />
        </>
      )}
    </Box>
  );
}
