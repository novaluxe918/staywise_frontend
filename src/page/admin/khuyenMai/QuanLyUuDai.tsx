
import { useEffect, useState } from "react";
import {
    Box,
    Typography,
    Paper,
    CircularProgress,
} from "@mui/material";

import type { KhuyenMaiPhong } from "../../../types/khuyenMai";
import { getAllKhuyenMai, khoaKhuyenMai } from "../../../services/khuyenMaiPhongService";
import ThongKeKhuyenMai from "./component/ThongKeKhuyenMai";
import BoLocKhuyenMai from "./component/BoLocKhuyenMai";
import BangKhuyenMai from "./component/BangKhuyenMai";
import ModalKhoaKhuyenMai from "./component/ModalKhoaKhuyenMai";



export default function QuanLyUuDai() {

    const [openModalKhoa, setOpenModalKhoa] = useState(false);
    const [khuyenMaiDuocChon, setKhuyenMaiDuocChon] =
        useState<KhuyenMaiPhong | null>(null);
    const [dangXuLy, setDangXuLy] = useState(false);
    const [danhSach, setDanhSach] = useState<KhuyenMaiPhong[]>([]);
    const [dangTai, setDangTai] = useState(false);
    const [tuKhoa, setTuKhoa] = useState("");
    const [trangThai, setTrangThai] = useState("");

    const danhSachDaLoc = danhSach.filter((km) => {
        const khopTuKhoa =
            km.tenKhuyenMai.toLowerCase().includes(tuKhoa.toLowerCase()) ||
            (km.tenPhong || "").toLowerCase().includes(tuKhoa.toLowerCase());

        const khopTrangThai =
            trangThai === "" || km.trangThaiKhuyenMai === trangThai;

        return khopTuKhoa && khopTrangThai;
    });

    const layDanhSachKhuyenMai = async () => {
        try {
            setDangTai(true);

            const data = await getAllKhuyenMai(0, 10);

            setDanhSach(data.content);
        } catch (error) {
            console.error("Lỗi lấy danh sách khuyến mãi:", error);
        } finally {
            setDangTai(false);
        }
    };

    useEffect(() => {
        layDanhSachKhuyenMai();
    }, []);

    const handleKhoa = (km: KhuyenMaiPhong) => {
        setKhuyenMaiDuocChon(km);
        setOpenModalKhoa(true);
    };

    const handleMoKhoa = (km: KhuyenMaiPhong) => {
        console.log("Khuyến mãi cần mở khóa:", km);
    };

    const handleDongModalKhoa = () => {
        setOpenModalKhoa(false);
        setKhuyenMaiDuocChon(null);
    };
    const handleXacNhanKhoa = async (id: number, lyDo: string) => {
        try {
            setDangXuLy(true);

            await khoaKhuyenMai(id, lyDo);

            handleDongModalKhoa();

            await layDanhSachKhuyenMai();

        } catch (error) {
            console.error("Lỗi khóa khuyến mãi:", error);
        } finally {
            setDangXuLy(false);
        }
    };

    return (
        <Box sx={{ p: 3 }}>
            {/* Tiêu đề */}
            <Box sx={{ mb: 3 }}>
                <Typography variant="h5" sx={{ fontWeight: 700, mb: 1 }}>
                    Quản lý khuyến mãi
                </Typography>

                <Typography color="text.secondary">
                    Theo dõi và kiểm duyệt các chương trình giảm giá trên StayWise.
                </Typography>
            </Box>

            {/* Nội dung */}
            {dangTai ? (
                <Box sx={{ display: "flex", justifyContent: "center", py: 5 }}>
                    <CircularProgress />
                </Box>
            ) : (
                <>
                    {/* Thống kê */}
                    <ThongKeKhuyenMai danhSach={danhSach} />

                    <BoLocKhuyenMai
                        tuKhoa={tuKhoa}
                        setTuKhoa={setTuKhoa}
                        trangThai={trangThai}
                        setTrangThai={setTrangThai}
                    />
                    <BangKhuyenMai
                        danhSach={danhSachDaLoc}
                        onKhoa={handleKhoa}
                        onMoKhoa={handleMoKhoa}
                    />

                    <ModalKhoaKhuyenMai
                        open={openModalKhoa}
                        khuyenMai={khuyenMaiDuocChon}
                        dangXuLy={dangXuLy}
                        onClose={handleDongModalKhoa}
                        onConfirm={handleXacNhanKhoa}
                    />
                </>
            )}
        </Box>
    );
}
