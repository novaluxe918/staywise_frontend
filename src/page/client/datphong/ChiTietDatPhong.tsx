
import { useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { Box, CircularProgress, Typography } from "@mui/material";
import type { NguoiDungResponse } from "../../../types/nguoiDung";
import { layThongTinNguoiDung } from "../../../services/nguoiDungService";
import ThongTinNguoiDat from "./ThongTinNguoiDat";
import ThongTinLuuTru from "./ThongTinLuuTru";
import GhiChuDatPhong from "./GhiChuDatPhong";
import TomTatDatPhong from "./TomTatDatPhong";
import type { DuLieuDatPhong } from "../../../types/datPhong";
import Swal from "sweetalert2";
import { taoDatPhong } from "../../../services/datPhongService";



function ChiTietDatPhong() {
      const location = useLocation();
    const navigate = useNavigate();

    const duLieu = location.state as DuLieuDatPhong | null;

    const [nguoiDung, setNguoiDung] = useState<NguoiDungResponse | null>(null);
    const [ghiChu, setGhiChu] = useState("");
    const [dangTai, setDangTai] = useState(true);
    const [dangGui, setDangGui] = useState(false);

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

  const handleXacNhanDatPhong = async () => {
    if (!nguoiDung?.id || !duLieu) {
        Swal.fire({
            icon: "warning",
            title: "Thiếu thông tin",
            text: "Vui lòng đăng nhập để hoàn tất đặt phòng.",
            confirmButtonColor: "#15803d",
        });
        return;
    }

    setDangGui(true);
    try {
        const ngayNhanPhong = `${duLieu.timKiem.checkIn}T14:00:00`;
        const ngayTraPhong = `${duLieu.timKiem.checkOut}T12:00:00`;

        // 1. Tạo danh sách số người đặt (NGUOI_LON, TRE_EM)
        const soNguoiDats: { theLoaiNguoi: "NGUOI_LON" | "TRE_EM"; soLuong: number }[] = [];
        if (duLieu.timKiem.nguoiLon > 0) {
            soNguoiDats.push({
                theLoaiNguoi: "NGUOI_LON",
                soLuong: duLieu.timKiem.nguoiLon,
            });
        }
        if (duLieu.timKiem.treEm > 0) {
            soNguoiDats.push({
                theLoaiNguoi: "TRE_EM",
                soLuong: duLieu.timKiem.treEm,
            });
        }

        const ketQuaDatPhongs = await Promise.all(
            duLieu.danhSachPhong.map((phong) =>
                taoDatPhong({
                    maNguoiDung: nguoiDung.id,
                    maPhong: phong.id,
                    ngayNhanPhong,
                    ngayTraPhong,
                    tongTien: phong.tongTien ?? 0,
                    ghiChu: ghiChu.trim(),
                    theLoaiNguoi: "NGUOI_LON",
                    soNguoiDats,
                })
            )
        );

        const donDauTien = ketQuaDatPhongs[0];

        await Swal.fire({
            icon: "success",
            title: "Đã tạm giữ phòng trong 5 phút!",
            text: "Vui lòng hoàn tất thanh toán trong vòng 5 phút để giữ chỗ.",
            confirmButtonColor: "#15803d",
            confirmButtonText: "Đến trang thanh toán",
        });

        navigate(`/thanh-toan/${donDauTien.maDatPhong}`, {
            state: {
                hanThanhToan: donDauTien.hanThanhToan,
                danhSachDon: ketQuaDatPhongs,
            },
        });
    } catch (error: any) {
        console.error("Lỗi đặt phòng:", error);

        if (error?.response?.status === 409) {
            await Swal.fire({
                icon: "warning",
                title: "Phòng vừa có người đặt",
                text:
                    error.response?.data ||
                    "Phòng này vừa có người giữ chỗ hoặc đặt trong khoảng ngày bạn chọn. Vui lòng chọn phòng khác!",
                confirmButtonColor: "#15803d",
            });
            // Quay lại trang trước để khách chọn phòng khác (hoặc gọi lại API tải danh sách phòng)
            navigate(-1);
            return;
        }

        Swal.fire({
            icon: "error",
            title: "Đặt phòng thất bại",
            text:
                typeof error?.response?.data === "string"
                    ? error.response.data
                    : "Đã có lỗi xảy ra, vui lòng thử lại sau.",
            confirmButtonColor: "#15803d",
        });
    } finally {
        setDangGui(false);
    }
};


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
                        onXacNhan={handleXacNhanDatPhong}
                        dangGui={dangGui}
                    />
                </Box>
            </Box>
        </Box>
    );
}

export default ChiTietDatPhong;
