import {
    Box,
    Button,
    Chip,
    Divider,
    Paper,
    Stack,
    Typography,
} from "@mui/material";
import {
    BedDouble,
    CheckCircle2,
    Clock,
    Home,
    Maximize2,
    ReceiptText,
    ShieldCheck,
    Users,
} from "lucide-react";
import { useEffect, useState } from "react";
import { danhSachLoaiPhong, type Phong, type ThongTinTimKiemPhong } from "../../../types/phong";
import type { HomeStay } from "../../../types/homestay";
import { layThongTinHomeStay } from "../../../services/homestayService";

interface Props {
    maHomeStay: number;
    timKiem: ThongTinTimKiemPhong;
    danhSachPhong: Phong[];
    onXacNhan: () => void;
    dangGui: boolean;
}

const dinhDangTien = (gia: number) => `${gia.toLocaleString("vi-VN")}đ`;

const tinhSoDem = (checkIn: string, checkOut: string) =>
    Math.max(
        0,
        Math.round(
            (new Date(`${checkOut}T00:00:00`).getTime() -
                new Date(`${checkIn}T00:00:00`).getTime()) /
            86400000
        )
    );

const layTenLoaiPhong = (loaiPhong: Phong["loaiPhong"]) =>
    danhSachLoaiPhong.find((item) => item.value === loaiPhong)?.label ?? loaiPhong;

const layThongTinSucChua = (phong: Phong) => {
    const timSoLuong = (loai: "NGUOI_LON" | "TRE_EM") =>
        phong.danhSachSoNguoi?.find((i) => i.theLoaiNguoi === loai)?.soLuong ?? 0;

    const nguoiLon = timSoLuong("NGUOI_LON");
    const treEm = timSoLuong("TRE_EM");
    return `${nguoiLon} người lớn${treEm > 0 ? `, ${treEm} trẻ em` : ""}`;
};

function TomTatDatPhong({ maHomeStay, timKiem, danhSachPhong, onXacNhan, dangGui }: Props) {
    const [homeStay, setHomeStay] = useState<HomeStay | null>(null);

    useEffect(() => {
        if (!maHomeStay) {
            setHomeStay(null);
            return;
        }
        let cancelled = false;
        layThongTinHomeStay(maHomeStay)
            .then((data) => !cancelled && setHomeStay(data))
            .catch((err) => {
                console.error("Lỗi lấy thông tin HomeStay:", err);
                if (!cancelled) setHomeStay(null);
            });

        return () => {
            cancelled = true;
        };
    }, [maHomeStay]);

    const soDem = tinhSoDem(timKiem.checkIn, timKiem.checkOut);
    const tongTien = danhSachPhong.reduce((tong, p) => tong + (p.tongTien ?? 0), 0);

    const thongSoChung = [
        { label: "Số phòng", value: `${danhSachPhong.length} phòng` },
        { label: "Thời gian", value: `${soDem} đêm` },
        { label: "Tổng khách", value: `${timKiem.nguoiLon + timKiem.treEm} khách` },
    ];

    return (
        <Stack spacing={2.5} sx={{ position: { md: "sticky" }, top: 24 }}>
            <Paper
                elevation={0}
                sx={{
                    borderRadius: 4,
                    border: "1px solid #e2e8f0",
                    bgcolor: "#ffffff",
                    overflow: "hidden",
                    boxShadow: "0 4px 20px -2px rgba(15, 23, 42, 0.04)",
                }}
            >
                {/* Header */}
                <Stack
                    direction="row"
                    spacing={1.5}
                    sx={{
                        px: 3,
                        py: 2.25,
                        alignItems: "center",
                        background: "linear-gradient(135deg, #f0fdf4 0%, #ffffff 100%)",
                        borderBottom: "1px solid #f1f5f9",
                    }}
                >
                    <Box
                        sx={{
                            width: 40,
                            height: 40,
                            borderRadius: 2.5,
                            bgcolor: "#dcfce7",
                            color: "#15803d",
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center",
                            flexShrink: 0,
                        }}
                    >
                        <ReceiptText size={20} strokeWidth={2.2} />
                    </Box>

                    <Box>
                        <Typography sx={{ fontWeight: 800, fontSize: 17, color: "#0f172a", lineHeight: 1.2 }}>
                            Tóm tắt đặt phòng
                        </Typography>
                        <Stack direction="row" spacing={0.5} sx={{ mt: 0.4, color: "#64748b", alignItems: "center" }}>
                            <Home size={12.5} />
                            <Typography sx={{ fontSize: 12 }}>
                                {homeStay?.tenHomeStay || `Homestay #${maHomeStay}`}
                            </Typography>
                        </Stack>
                    </Box>
                </Stack>

                <Box sx={{ p: 3 }}>
                    {/* Thông số chung */}
                    <Box
                        sx={{
                            display: "grid",
                            gridTemplateColumns: "repeat(3, 1fr)",
                            bgcolor: "#f8fafc",
                            border: "1px solid #f1f5f9",
                            borderRadius: 2.5,
                            p: 1.5,
                            mb: 2.5,
                            textAlign: "center",
                        }}
                    >
                        {thongSoChung.map((item, idx) => (
                            <Box key={item.label} sx={{ borderRight: idx < 2 ? "1px solid #e2e8f0" : "none", px: 0.5 }}>
                                <Typography sx={{ fontSize: 11.5, color: "#64748b" }}>{item.label}</Typography>
                                <Typography sx={{ fontSize: 14, fontWeight: 800, color: "#0f172a", mt: 0.25 }}>
                                    {item.value}
                                </Typography>
                            </Box>
                        ))}
                    </Box>

                    {/* Danh sách phòng */}
                    <Typography
                        sx={{
                            fontSize: 12,
                            fontWeight: 700,
                            textTransform: "uppercase",
                            letterSpacing: "0.06em",
                            color: "#64748b",
                            mb: 1.5,
                        }}
                    >
                        Phòng đã chọn ({danhSachPhong.length})
                    </Typography>

                    <Stack spacing={1.5}>
                        {danhSachPhong.map((phong) => {
                            const thongSoPhong = [
                                { icon: Maximize2, text: `${phong.dienTich} m²` },
                                { icon: BedDouble, text: `${phong.danhSachGiuong?.length ?? 0} loại giường` },
                                { icon: Users, text: layThongTinSucChua(phong) },
                            ];

                            return (
                                <Box
                                    key={phong.id}
                                    sx={{ p: 2, borderRadius: 3, bgcolor: "#f8fafc", border: "1px solid #f1f5f9" }}
                                >
                                    <Stack direction="row" spacing={1} sx={{ justifyContent: "space-between", alignItems: "flex-start" }}>
                                        <Box>
                                            <Typography sx={{ fontWeight: 700, fontSize: 14.5, color: "#0f172a" }}>
                                                {phong.tenPhong}
                                            </Typography>
                                            <Chip
                                                label={layTenLoaiPhong(phong.loaiPhong)}
                                                size="small"
                                                sx={{
                                                    mt: 0.5,
                                                    height: 20,
                                                    fontSize: 11,
                                                    fontWeight: 600,
                                                    bgcolor: "#e2e8f0",
                                                    color: "#334155",
                                                }}
                                            />
                                        </Box>
                                        <CheckCircle2 size={18} color="#15803d" style={{ flexShrink: 0, marginTop: 2 }} />
                                    </Stack>

                                    <Stack direction="row" spacing={2} sx={{ mt: 1.25, color: "#64748b", flexWrap: "wrap" }}>
                                        {thongSoPhong.map(({ icon: Icon, text }) => (
                                            <Stack key={text} direction="row" spacing={0.5} sx={{ alignItems: "center" }}>
                                                <Icon size={13.5} />
                                                <Typography sx={{ fontSize: 12 }}>{text}</Typography>
                                            </Stack>
                                        ))}
                                    </Stack>

                                    {phong.danhSachGiuong?.length > 0 && (
                                        <Stack direction="row" spacing={0.75} sx={{ mt: 1, flexWrap: "wrap" }}>
                                            {phong.danhSachGiuong.map((giuong, idx) => (
                                                <Typography
                                                    key={`${phong.id}-${idx}`}
                                                    sx={{
                                                        fontSize: 11.5,
                                                        color: "#475569",
                                                        bgcolor: "#ffffff",
                                                        border: "1px solid #e2e8f0",
                                                        px: 1,
                                                        py: 0.25,
                                                        borderRadius: 1.5,
                                                    }}
                                                >
                                                    {giuong.tenGiuong} × {giuong.soLuong}
                                                </Typography>
                                            ))}
                                        </Stack>
                                    )}
                                </Box>
                            );
                        })}
                    </Stack>

                    {/* Chi tiết thanh toán */}
                    <Box sx={{ mt: 2.5, p: 2.25, borderRadius: 3, bgcolor: "#f0fdf4", border: "1px solid #bbf7d0" }}>
                        <Typography sx={{ fontSize: 13, fontWeight: 800, color: "#166534", mb: 1.5 }}>
                            Chi tiết thanh toán
                        </Typography>

                        <Stack spacing={1.5}>
                            {danhSachPhong.map((phong) => (
                                <Box key={phong.id}>
                                    <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "baseline" }}>
                                        <Typography sx={{ fontSize: 13, fontWeight: 700, color: "#14532d" }}>
                                            {phong.tenPhong}
                                        </Typography>
                                        <Typography sx={{ fontSize: 13.5, fontWeight: 700, color: "#15803d" }}>
                                            {phong.tongTien != null ? dinhDangTien(phong.tongTien) : "Chưa có giá"}
                                        </Typography>
                                    </Box>
                                    <Typography sx={{ fontSize: 11.5, color: "#4d7c0f", mt: 0.2 }}>
                                        {phong.giaTrungBinhMoiDem != null
                                            ? `${dinhDangTien(phong.giaTrungBinhMoiDem)} / đêm × ${soDem} đêm`
                                            : "Chưa có giá trung bình"}
                                    </Typography>
                                </Box>
                            ))}
                        </Stack>

                        <Divider sx={{ my: 1.75, borderStyle: "dashed", borderColor: "#86efac" }} />

                        <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "baseline" }}>
                            <Box>
                                <Typography sx={{ fontSize: 14, fontWeight: 800, color: "#14532d" }}>
                                    Tổng cộng
                                </Typography>
                                <Typography sx={{ fontSize: 11, color: "#166534" }}>
                                    {danhSachPhong.length} phòng · {soDem} đêm
                                </Typography>
                            </Box>
                            <Typography sx={{ fontSize: 22, fontWeight: 900, color: "#15803d", letterSpacing: "-0.02em" }}>
                                {dinhDangTien(tongTien)}
                            </Typography>
                        </Box>
                    </Box>

                         <Stack
                        direction="row"
                        spacing={1}
                        sx={{
                            mt: 2,
                            p: 1.5,
                            borderRadius: 2.5,
                            bgcolor: "#fffbeb",
                            border: "1px solid #fde68a",
                            alignItems: "center",
                        }}
                    >
                        <Clock size={16} color="#d97706" style={{ flexShrink: 0 }} />
                        <Typography sx={{ fontSize: 12, color: "#92400e", lineHeight: 1.4 }}>
                            Sau khi bấm xác nhận, hệ thống sẽ <b>tạm giữ phòng trong 5 phút</b> để bạn hoàn tất thanh toán.
                        </Typography>
                    </Stack>

                    {/* Nút xác nhận */}
                    <Button
                        fullWidth
                        variant="contained"
                        disableElevation
                        disabled={dangGui}
                        onClick={onXacNhan}
                        sx={{
                            mt: 2.5,
                            py: 1.5,
                            borderRadius: 2.5,
                            bgcolor: "#15803d",
                            fontSize: 15,
                            fontWeight: 800,
                            textTransform: "none",
                            boxShadow: "0 4px 12px rgba(21, 128, 61, 0.25)",
                            "&:hover": {
                                bgcolor: "#166534",
                                boxShadow: "0 6px 16px rgba(21, 128, 61, 0.35)",
                            },
                        }}
                    >
                        {dangGui ? "Đang xử lý..." : "Xác nhận đặt phòng"}
                    </Button>

                    <Typography sx={{ fontSize: 11.5, textAlign: "center", mt: 1.25, color: "#64748b" }}>
                        Vui lòng kiểm tra kỹ thông tin trước khi xác nhận.
                    </Typography>
                </Box>
            </Paper>

            {/* Cam kết bảo mật */}
            <Paper
                elevation={0}
                sx={{ p: 2, borderRadius: 3, border: "1px solid #dcfce7", bgcolor: "#f0fdf4" }}
            >
                <Stack direction="row" spacing={1.5} sx={{ alignItems: "flex-start" }}>
                    <Box sx={{ p: 0.75, borderRadius: 2, bgcolor: "#dcfce7", color: "#15803d", display: "flex" }}>
                        <ShieldCheck size={20} />
                    </Box>
                    <Box>
                        <Typography sx={{ fontSize: 13.5, fontWeight: 800, color: "#166534" }}>
                            Đặt phòng an toàn
                        </Typography>
                        <Typography sx={{ fontSize: 12, mt: 0.3, color: "#475569", lineHeight: 1.4 }}>
                            Thông tin của bạn được bảo mật và chỉ sử dụng để hỗ trợ xác nhận đặt phòng.
                        </Typography>
                    </Box>
                </Stack>
            </Paper>
        </Stack>
    );
}

export default TomTatDatPhong;