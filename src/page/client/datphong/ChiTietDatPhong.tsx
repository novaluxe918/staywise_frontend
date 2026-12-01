
import { useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { Box, CircularProgress, Typography } from "@mui/material";
import type { NguoiDungResponse } from "../../../types/nguoiDung";
import { layThongTinNguoiDung } from "../../../services/nguoiDungService";
import type { DuLieuDatPhong } from "../../../types/datPhong";
import ThongTinNguoiDat from "./ThongTinNguoiDat";
import ThongTinLuuTru from "./ThongTinLuuTru";
import GhiChuDatPhong from "./GhiChuDatPhong";
import TomTatDatPhong from "./TomTatDatPhong";



function ChiTietDatPhong() {
    const location = useLocation();
    const navigate = useNavigate();

    const duLieu = location.state as DuLieuDatPhong | null;

    const [nguoiDung, setNguoiDung] =
        useState<NguoiDungResponse | null>(null);

    const [ghiChu, setGhiChu] = useState("");
    const [dangTai, setDangTai] = useState(true);

    useEffect(() => {
        if (
            !duLieu?.maHomeStay ||
            !duLieu.timKiem ||
            !duLieu.danhSachPhong?.length
        ) {
            navigate("/chon-phong", { replace: true });
            return;
        }

        let active = true;

        const taiDuLieu = async () => {
            try {
                const data = await layThongTinNguoiDung();

                if (active) setNguoiDung(data);
            } catch (error) {
                console.error("Lỗi lấy thông tin người dùng:", error);
            } finally {
                if (active) setDangTai(false);
            }
        };

        taiDuLieu();

        return () => {
            active = false;
        };
    }, [duLieu, navigate]);

    if (!duLieu?.danhSachPhong?.length) return null;

    if (dangTai) {
        return (
            <Box sx={{ display: "flex", justifyContent: "center", py: 10 }}>
                <CircularProgress />
            </Box>
        );
    }

    return (
        <Box sx={{ bgcolor: "#f8fafc", minHeight: "100vh", py: 4 }}>
            <Box sx={{ maxWidth: 1200, mx: "auto", px: 2 }}>
                <Typography variant="h4" sx={{ fontWeight: 800, mb: 1 }}>
                    Xác nhận đặt phòng
                </Typography>

                <Typography color="text.secondary" sx={{ mb: 4 }}>
                    Kiểm tra thông tin trước khi hoàn tất đặt phòng.
                </Typography>

                <Box
                    sx={{
                        display: "grid",
                        gridTemplateColumns: {
                            xs: "1fr",
                            md: "1.7fr 1fr",
                        },
                        gap: 3,
                        alignItems: "start",
                    }}
                >
                    <Box sx={{ display: "flex", flexDirection: "column", gap: 3 }}>
                        <ThongTinNguoiDat nguoiDung={nguoiDung} />

                        <ThongTinLuuTru timKiem={duLieu.timKiem} />

                        <GhiChuDatPhong
                            ghiChu={ghiChu}
                            setGhiChu={setGhiChu}
                        />
                    </Box>

                    <TomTatDatPhong
                        maHomeStay={duLieu.maHomeStay}
                        timKiem={duLieu.timKiem}
                        danhSachPhong={duLieu.danhSachPhong}
                    />
                </Box>
            </Box>
        </Box>
    );
}

export default ChiTietDatPhong;
