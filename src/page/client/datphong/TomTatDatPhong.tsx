
import {
    Box,
    Button,
    Divider,
    Paper,
    Stack,
    Typography,
} from "@mui/material";

import {
    BedDouble,
    CheckCircle2,
    Maximize2,
    ShieldCheck,
} from "lucide-react";
import type { Phong, ThongTinTimKiemPhong } from "../../../types/phong";



interface Props {
    maHomeStay: number;
    timKiem: ThongTinTimKiemPhong;
    danhSachPhong: Phong[];
}

const tenLoaiPhong: Record<string, string> = {
    PHONG_DON: "Phòng đơn",
    PHONG_DOI: "Phòng đôi",
    PHONG_GIA_DINH: "Phòng gia đình",
    PHONG_DORM: "Phòng tập thể",
    PHONG_VIP: "Phòng VIP",
    PHONG_STUDIO: "Phòng Studio",
    PHONG_BUNGALOW: "Bungalow",
};

function TomTatDatPhong({
    maHomeStay,
    timKiem,
    danhSachPhong,
}: Props) {
    const soDem = Math.max(
        0,
        Math.round(
            (new Date(`${timKiem.checkOut}T00:00:00`).getTime() -
                new Date(`${timKiem.checkIn}T00:00:00`).getTime()) /
            86400000
        )
    );

    return (
        <Stack spacing={3} sx={{ position: { md: "sticky" }, top: 24 }}>
            <Paper elevation={0} sx={{ p: 3, borderRadius: 3, border: "1px solid #e2e8f0" }}>
                <Typography sx={{ fontWeight: 800, fontSize: 19, mb: 2.5 }}>
                    Tóm tắt đặt phòng
                </Typography>

                <Typography sx={{ fontWeight: 700 }}>
                    Homestay của bạn
                </Typography>

                <Typography sx={{ fontSize: 13 }} color="text.secondary">
                    Mã Homestay: {maHomeStay}
                </Typography>

                <Divider sx={{ my: 2 }} />

                <Typography sx={{ fontWeight: 700, mb: 2 }}>
                    Phòng đã chọn ({danhSachPhong.length})
                </Typography>

                <Stack spacing={2}>
                    {danhSachPhong.map((phong) => (
                        <Box key={phong.id}>
                            <Stack
                                direction="row"
                                sx={{
                                    justifyContent: "space-between",
                                    alignItems: "center",
                                }}
                            >
                                <Box>
                                    <Typography sx={{ fontWeight: 700, fontSize: 14 }}>
                                        {phong.tenPhong}
                                    </Typography>
                                    <Typography sx={{ fontSize: 12 }} color="text.secondary">
                                        {tenLoaiPhong[phong.loaiPhong] || phong.loaiPhong}
                                    </Typography>
                                </Box>

                                <CheckCircle2 size={19} color="#15803D" />
                            </Stack>

                            <Stack direction="row" spacing={2} sx={{ mt: 1 }}>
                                <Stack direction="row" spacing={0.5} sx={{ alignItems: "center" }}>
                                    <Maximize2 size={14} />
                                    <Typography sx={{ fontSize: 12 }} color="text.secondary">
                                        {phong.dienTich} m²
                                    </Typography>
                                </Stack>

                                <Stack direction="row" spacing={0.5} sx={{ alignItems: "center" }}>
                                    <BedDouble size={14} />
                                    <Typography sx={{ fontSize: 12 }} color="text.secondary">
                                        {phong.danhSachGiuong?.length || 0} loại giường
                                    </Typography>
                                </Stack>
                            </Stack>

                            {phong.danhSachGiuong?.map((giuong, index) => (
                                <Typography
                                    key={`${phong.id}-${index}`}
                                    sx={{ fontSize: 12, mt: 0.5 }}
                                    color="text.secondary"
                                >
                                    • {giuong.tenGiuong} x {giuong.soLuong}
                                </Typography>
                            ))}
                        </Box>
                    ))}
                </Stack>

                <Divider sx={{ my: 2.5 }} />

                <Stack spacing={1.5}>
                    <Stack direction="row" sx={{ justifyContent: "space-between" }}>
                        <Typography sx={{ fontSize: 14 }} color="text.secondary">
                            Số phòng
                        </Typography>
                        <Typography sx={{ fontWeight: 700 }}>
                            {danhSachPhong.length} phòng
                        </Typography>
                    </Stack>

                    <Stack direction="row" sx={{ justifyContent: "space-between" }}>
                        <Typography sx={{ fontSize: 14 }} color="text.secondary">
                            Thời gian
                        </Typography>
                        <Typography sx={{ fontWeight: 700 }}>
                            {soDem} đêm
                        </Typography>
                    </Stack>

                    <Stack direction="row" sx={{ justifyContent: "space-between" }}>
                        <Typography sx={{ fontSize: 14 }} color="text.secondary">
                            Tổng khách
                        </Typography>
                        <Typography sx={{ fontWeight: 700 }}>
                            {timKiem.nguoiLon + timKiem.treEm} khách
                        </Typography>
                    </Stack>
                </Stack>

                <Divider sx={{ my: 2.5 }} />

                <Box sx={{ bgcolor: "#f0fdf4", p: 2, borderRadius: 2 }}>
                    <Typography color="#166534" sx={{ fontSize: 14, fontWeight: 700 }}>
                        Giá phòng
                    </Typography>
                    <Typography sx={{ fontSize: 12, mt: 0.5 }} color="#166534">
                        Sẽ được cập nhật sau khi kiểm tra bảng giá.
                    </Typography>
                </Box>

                <Button
                    fullWidth
                    disabled
                    variant="contained"
                    sx={{
                        mt: 2.5,
                        py: 1.5,
                        borderRadius: 2,
                        bgcolor: "#15803D",
                        fontWeight: 800,
                        textTransform: "none",
                    }}
                >
                    Xác nhận đặt phòng
                </Button>

                <Typography
                    sx={{ fontSize: 11, textAlign: "center", mt: 1.5 }}
                    color="text.secondary"
                >
                    Vui lòng kiểm tra kỹ thông tin đặt phòng.
                </Typography>
            </Paper>

            <Paper
                elevation={0}
                sx={{
                    p: 2.5,
                    borderRadius: 3,
                    border: "1px solid #dcfce7",
                    bgcolor: "#f0fdf4",
                }}
            >
                <Stack direction="row" spacing={1.5}>
                    <ShieldCheck color="#15803D" size={24} />
                    <Box>
                        <Typography sx={{ fontSize: 14, fontWeight: 800 }} color="#166534">
                            Đặt phòng an toàn
                        </Typography>
                        <Typography sx={{ fontSize: 12, mt: 0.5 }} color="text.secondary">
                            Thông tin của bạn được sử dụng để hỗ trợ xác nhận
                            và quản lý đặt phòng.
                        </Typography>
                    </Box>
                </Stack>
            </Paper>
        </Stack>
    );
}

export default TomTatDatPhong;
