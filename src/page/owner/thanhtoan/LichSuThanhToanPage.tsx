import { useEffect, useMemo, useState } from "react";
import {
  Box,
  Chip,
  CircularProgress,
  MenuItem,
  Paper,
  Select,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Typography,
} from "@mui/material";
import type { LichSuThanhToan, TrangThaiThanhToan } from "../../../types/thanhtoan";
import { useAuth } from "../../../context/AuthContext";
import { useHomeStay } from "../../../context/HomeStayContext";
import { getLichSuThanhToanByHomeStay } from "../../../services/thanhToanService";
import Pagination from "../../../components/common/Pagination";

const getTrangThaiChip = (status: TrangThaiThanhToan) => {
  switch (status) {
    case "DA_THANH_TOAN":
      return (
        <Chip
          label="Đã thanh toán"
          size="small"
          sx={{ bgcolor: "#d1fae5", color: "#065f46", fontWeight: 600 }}
        />
      );
    case "CHO_THANH_TOAN":
      return <Chip label="Chờ thanh toán" size="small" color="warning" />;
    case "DA_HUY":
    case "THAT_BAI":
      return <Chip label="Đã hủy / Thất bại" size="small" color="error" />;
    default:
      return <Chip label={status} size="small" />;
  }
};

export default function LichSuThanhToanPage() {
  const { nguoiDung } = useAuth();
  const { homeStayDangChon } = useHomeStay();

  const [data, setData] = useState<LichSuThanhToan[]>([]);
  const [trangThai, setTrangThai] = useState<TrangThaiThanhToan | "">("");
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
          nguoiDung.id,
          Number(homeStayDangChon),
          trangThai
        );
        setData(result);
        setTrang(0); 
      } catch (error) {
        console.error("Lỗi lấy lịch sử thanh toán:", error);
      } finally {
        setLoading(false);
      }
    };

    void fetchLichSu();
  }, [nguoiDung?.id, homeStayDangChon, trangThai]);

  const duLieuPhanTrang = useMemo(() => {
    const batDau = trang * kichThuoc;
    return data.slice(batDau, batDau + kichThuoc);
  }, [data, trang, kichThuoc]);

  const handleChangePage = (trangMoi: number) => {
    setTrang(trangMoi);
  };

  const handleChangeRowsPerPage = (kichThuocMoi: number) => {
    setKichThuoc(kichThuocMoi);
    setTrang(0);
  };

  return (
    <Box sx={{ p: 3 }}>
      <Box
        sx={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          mb: 2.5,
        }}
      >
        <Typography variant="h6" sx={{ fontWeight: 700, color: "#00695c" }}>
          Lịch sử thanh toán
        </Typography>

        <Select
          size="small"
          displayEmpty
          value={trangThai}
          onChange={(e) => setTrangThai(e.target.value as TrangThaiThanhToan | "")}
          sx={{ minWidth: 190, bgcolor: "#fff", borderRadius: "10px" }}
        >
          <MenuItem value="">Tất cả trạng thái</MenuItem>
          <MenuItem value="DA_THANH_TOAN">Đã thanh toán</MenuItem>
          <MenuItem value="CHO_THANH_TOAN">Chờ thanh toán</MenuItem>
          <MenuItem value="DA_HUY">Đã hủy</MenuItem>
        </Select>
      </Box>

      {!homeStayDangChon ? (
        <Paper variant="outlined" sx={{ p: 4, textAlign: "center", borderRadius: "14px" }}>
          <Typography color="text.secondary">
            Vui lòng chọn một HomeStay ở thanh trên cùng để xem lịch sử thanh toán.
          </Typography>
        </Paper>
      ) : (
        <>
          <TableContainer component={Paper} variant="outlined" sx={{ borderRadius: "14px" }}>
            <Table size="small">
              <TableHead sx={{ bgcolor: "#f0fdfa" }}>
                <TableRow>
                  <TableCell sx={{ fontWeight: 700 }}>STT</TableCell>
                  <TableCell sx={{ fontWeight: 700 }}>Mã GD</TableCell>
                  <TableCell sx={{ fontWeight: 700 }}>Phòng</TableCell>
                  <TableCell sx={{ fontWeight: 700 }}>Khách hàng</TableCell>
                  <TableCell sx={{ fontWeight: 700 }}>Số tiền</TableCell>
                  <TableCell sx={{ fontWeight: 700 }}>Phương thức</TableCell>
                  <TableCell sx={{ fontWeight: 700 }}>Ngày thanh toán</TableCell>
                  <TableCell sx={{ fontWeight: 700 }}>Trạng thái</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {loading ? (
                  <TableRow>
                    <TableCell colSpan={8} align="center" sx={{ py: 4 }}>
                      <CircularProgress size={26} sx={{ color: "#00695c" }} />
                    </TableCell>
                  </TableRow>
                ) : duLieuPhanTrang.length === 0 ? (
                  <TableRow>
                    <TableCell colSpan={8} align="center" sx={{ py: 4 }}>
                      Chưa có giao dịch thanh toán nào cho cơ sở này.
                    </TableCell>
                  </TableRow>
                ) : (
                  duLieuPhanTrang.map((item, index) => (
                    <TableRow key={item.maThanhToan} hover>
                      {/* STT tính cộng dồn theo trang hiện tại */}
                      <TableCell>{trang * kichThuoc + index + 1}</TableCell>
                      <TableCell>{item.maGiaoDich || "—"}</TableCell>
                      <TableCell>{item.tenPhong}</TableCell>
                      <TableCell>{item.tenKhachHang}</TableCell>
                      <TableCell sx={{ fontWeight: 600 }}>
                        {Number(item.soTien).toLocaleString("vi-VN")} đ
                      </TableCell>
                      <TableCell>{item.phuongThuc || "—"}</TableCell>
                      <TableCell>
                        {item.ngayThanhToan
                          ? new Date(item.ngayThanhToan).toLocaleString("vi-VN")
                          : "Chưa thanh toán"}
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
