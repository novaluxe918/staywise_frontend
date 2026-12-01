
import { Box, Divider, Paper, Stack, Typography } from "@mui/material";
import { CalendarDays, Clock, Users } from "lucide-react";
import type { ThongTinTimKiemPhong } from "../../../types/phong";


interface Props {
    timKiem: ThongTinTimKiemPhong;
}

const dinhDangNgay = (ngay: string) => {
    const [nam, thang, ngayTrongThang] = ngay.split("-");
    return `${ngayTrongThang}/${thang}/${nam}`;
};

const tinhSoDem = (checkIn: string, checkOut: string) => {
    const batDau = new Date(`${checkIn}T00:00:00`);
    const ketThuc = new Date(`${checkOut}T00:00:00`);

    return Math.max(
        0,
        Math.round(
            (ketThuc.getTime() - batDau.getTime()) / 86400000
        )
    );
};

function ThongTinLuuTru({ timKiem }: Props) {
    const soDem = tinhSoDem(timKiem.checkIn, timKiem.checkOut);

    return (
        <Paper elevation={0} sx={{ p: 3, borderRadius: 3, border: "1px solid #e2e8f0" }}>
            <Stack direction="row" spacing={1.5} sx={{ alignItems: "center", mb: 3 }}>
                <CalendarDays color="#15803D" size={22} />
                <Typography sx={{ fontWeight: 800, fontSize: 18 }}>
                    Thông tin lưu trú
                </Typography>
            </Stack>

            <Box
                sx={{
                    display: "grid",
                    gridTemplateColumns: { xs: "1fr", sm: "1fr 1fr" },
                    gap: 2,
                }}
            >
                <Box sx={{ bgcolor: "#f8fafc", p: 2, borderRadius: 2 }}>
                    <Typography sx={{ fontSize: 13 }} color="text.secondary">
                        NHẬN PHÒNG
                    </Typography>
                    <Typography sx={{ fontSize: 20, fontWeight: 800, mt: 1 }}>
                        {dinhDangNgay(timKiem.checkIn)}
                    </Typography>
                    <Stack direction="row" spacing={0.5} sx={{ alignItems: "center", mt: 1 }}>
                        <Clock size={15} />
                        <Typography sx={{ fontSize: 13 }} color="text.secondary">
                            14:00
                        </Typography>
                    </Stack>
                </Box>

                <Box sx={{ bgcolor: "#f8fafc", p: 2, borderRadius: 2 }}>
                    <Typography sx={{ fontSize: 13 }} color="text.secondary">
                        TRẢ PHÒNG
                    </Typography>
                    <Typography sx={{ fontSize: 20, fontWeight: 800, mt: 1 }}>
                        {dinhDangNgay(timKiem.checkOut)}
                    </Typography>
                    <Stack direction="row" spacing={0.5} sx={{ alignItems: "center", mt: 1 }}>
                        <Clock size={15} />
                        <Typography sx={{ fontSize: 13 }} color="text.secondary">
                            12:00
                        </Typography>
                    </Stack>
                </Box>
            </Box>

            <Divider sx={{ my: 2.5 }} />

            <Stack direction="row" sx={{ flexWrap: "wrap" }} spacing={3}>
                <Stack direction="row" spacing={1} sx={{ alignItems: "center" }}>
                    <Users size={18} color="#15803D" />
                    <Typography sx={{ fontSize: 14 }}>
                        {timKiem.nguoiLon} người lớn
                    </Typography>
                </Stack>

                <Stack direction="row" spacing={1} sx={{ alignItems: "center" }}>
                    <Users size={18} color="#15803D" />
                    <Typography sx={{ fontSize: 14 }}>
                        {timKiem.treEm} trẻ em
                    </Typography>
                </Stack>

                <Typography sx={{ fontSize: 14, fontWeight: 700 }}>
                    {soDem} đêm
                </Typography>
            </Stack>
        </Paper>
    );
}

export default ThongTinLuuTru;
