import { Box, Typography, Paper, Stack, Button, Divider } from "@mui/material";
import { type Phong, type ThongTinTimKiemPhong } from "../../../types/phong";
import { dinhDangTien, layNhanLoaiPhong } from "../../../utils/phongHelper";

const CAM_KET_DAT_PHONG = [
    "- Chỉ mất có 2 phút",
    "- Bạn sẽ không bị trừ tiền ngay",
];

export interface TomTatDatProps {
    timKiem: ThongTinTimKiemPhong;
    danhSachPhongDaChon: Phong[];
    onDatCho: () => void;
}

export default function TomTatDat({
    timKiem,
    danhSachPhongDaChon,
    onDatCho,
}: TomTatDatProps) {
    const { checkIn, checkOut, nguoiLon, treEm } = timKiem;

    const tongTienTamTinh = danhSachPhongDaChon.reduce(
        (tong, phong) => tong + (phong.tongTien ?? 0),
        0
    );

    return (
        <Paper
            elevation={0}
            sx={{
                p: 2.5,
                borderRadius: 3,
                border: "1px solid #E2E8F0",
                bgcolor: "#FFFFFF",
                position: { lg: "sticky" },
                top: 24,
                boxShadow: "0 10px 25px -5px rgba(15, 23, 42, 0.06)",
            }}
        >
            <Typography sx={{ fontWeight: 700, fontSize: 16, mb: 1.5, color: "#0F172A" }}>
                Tóm tắt đặt phòng
            </Typography>

            <Box sx={{ p: 1.2, mb: 2, borderRadius: 2, bgcolor: "#F8FAFC", border: "1px solid #E2E8F0" }}>
                <Typography sx={{ fontSize: 12.5, color: "text.secondary" }}>Thời gian lưu trú</Typography>
                <Typography sx={{ fontSize: 13, fontWeight: 700, color: "#0F172A" }}>
                    {checkIn} → {checkOut}
                </Typography>
                <Typography sx={{ fontSize: 12.5, color: "#475569", mt: 0.3 }}>
                    {nguoiLon} người lớn{treEm > 0 ? ` • ${treEm} trẻ em` : ""}
                </Typography>
            </Box>

            {danhSachPhongDaChon.length === 0 ? (
                <Typography sx={{ fontSize: 13, color: "text.secondary", mb: 2 }}>
                    Bấm "Chọn phòng" ở bảng bên trái để tiếp tục đặt chỗ.
                </Typography>
            ) : (
                <Stack spacing={1} sx={{ mb: 2 }}>
                    {danhSachPhongDaChon.map((p) => (
                        <Box
                            key={p.id}
                            sx={{ p: 1.2, borderRadius: 2, bgcolor: "#F0FDF4", border: "1px solid #BBF7D0" }}
                        >
                            <Typography sx={{ fontSize: 13, fontWeight: 700, color: "#15803D" }}>
                                {p.tenPhong}
                            </Typography>
                            <Typography sx={{ fontSize: 12, color: "#475569" }}>
                                {layNhanLoaiPhong(p.loaiPhong)} • {p.dienTich} m²
                            </Typography>
                        </Box>
                    ))}

                    <Divider sx={{ my: 1 }} />

                    <Stack direction="row" sx={{ justifyContent: "space-between", alignItems: "center" }}>
                        <Typography sx={{ fontSize: 13.5, fontWeight: 600 }}>Số phòng đã chọn:</Typography>
                        <Typography sx={{ fontSize: 15, fontWeight: 800, color: "#00695c" }}>
                            {danhSachPhongDaChon.length} phòng
                        </Typography>
                    </Stack>

                    {tongTienTamTinh > 0 && (
                        <Stack direction="row" sx={{ justifyContent: "space-between", alignItems: "center" }}>
                            <Typography sx={{ fontSize: 13.5, fontWeight: 600 }}>Tổng tạm tính:</Typography>
                            <Typography sx={{ fontSize: 16, fontWeight: 800, color: "#15803D" }}>
                                {dinhDangTien(tongTienTamTinh)}
                            </Typography>
                        </Stack>
                    )}
                </Stack>
            )}

            <Button
                fullWidth
                variant="contained"
                size="large"
                onClick={onDatCho}
                sx={{
                    py: 1.4,
                    borderRadius: 2.5,
                    fontSize: 15,
                    fontWeight: 700,
                    textTransform: "none",
                    background: "linear-gradient(135deg, #16A34A 0%, #15803D 100%)",
                    boxShadow: "0 8px 20px -4px rgba(21, 128, 61, 0.35)",
                    "&:hover": { background: "linear-gradient(135deg, #15803D 0%, #166534 100%)" },
                }}
            >
                Đặt chỗ
            </Button>

            <Stack spacing={0.8} sx={{ mt: 2 }}>
                {CAM_KET_DAT_PHONG.map((camKet) => (
                    <Typography key={camKet} sx={{ fontSize: 12.5, color: "text.secondary" }}>
                        {camKet}
                    </Typography>
                ))}
            </Stack>
        </Paper>
    );
}