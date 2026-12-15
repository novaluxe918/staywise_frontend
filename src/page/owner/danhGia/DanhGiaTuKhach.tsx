import { useEffect, useState } from "react";
import { Box, Typography, CircularProgress, Paper } from "@mui/material";
import { useHomeStay } from "../../../context/HomeStayContext";
import type { DanhGiaResponse } from "../../../types/danhgia";
import { layDanhGiaTheoHomeStay } from "../../../services/danhGiaService";
import ThongKeDanhGia from "./ThongKeDanhGia";
import DanhGiaItem from "./DanhGiaItem";

export default function DanhGiaTuKhach() {
    const { homeStayDangChon, danhSachHomeStay, dangTaiHomeStay } = useHomeStay();

    const [danhSachDanhGia, setDanhSachDanhGia] = useState<DanhGiaResponse[]>([]);
    const [dangTai, setDangTai] = useState(false);
    const [loi, setLoi] = useState("");

    const homeStayHienTai = danhSachHomeStay.find((item) => item.id === homeStayDangChon);

    useEffect(() => {
        if (!homeStayDangChon) {
            setDanhSachDanhGia([]);
            return;
        }

        let huyRequest = false;

        const taiDanhSach = async () => {
            try {
                setDangTai(true);
                setLoi("");
                const data = await layDanhGiaTheoHomeStay(homeStayDangChon);
                if (!huyRequest) setDanhSachDanhGia(data);
            } catch (error) {
                console.error("Lỗi lấy đánh giá:", error);
                if (!huyRequest) {
                    setLoi("Không thể tải danh sách đánh giá.");
                    setDanhSachDanhGia([]);
                }
            } finally {
                if (!huyRequest) setDangTai(false);
            }
        };

        void taiDanhSach();
        return () => {
            huyRequest = true;
        };
    }, [homeStayDangChon]);

    if (dangTaiHomeStay) return <CircularProgress />;
    if (!homeStayDangChon) return <Typography>Bạn chưa có HomeStay để quản lý.</Typography>;

    const handleCapNhatDanhGia = (danhGiaMoi: DanhGiaResponse) => {
        setDanhSachDanhGia((prev) =>
            prev.map((dg) => (dg.id === danhGiaMoi.id ? danhGiaMoi : dg))
        );
    };

    const renderDanhSach = () => {
        if (dangTai) {
            return (
                <Box sx={{ display: "flex", justifyContent: "center", p: 4 }}>
                    <CircularProgress />
                </Box>
            );
        }
        if (loi) return <Typography color="error">{loi}</Typography>;
        if (danhSachDanhGia.length === 0) {
            return (
                <Paper sx={{ p: 4, textAlign: "center" }}>
                    <Typography color="text.secondary">
                        HomeStay này chưa có đánh giá nào.
                    </Typography>
                </Paper>
            );
        }
        return danhSachDanhGia.map((dg) => (
            <DanhGiaItem
                key={dg.id}
                danhGia={dg}
                onCapNhatThanhCong={handleCapNhatDanhGia}
            />
        ));
    };

    return (
        <Box>
            <Typography variant="h5" sx={{ fontWeight: 700, mb: 1 }}>
                Đánh giá từ khách
            </Typography>
            <Typography sx={{ color: "text.secondary", mb: 3 }}>
                HomeStay: {homeStayHienTai?.tenHomeStay}
            </Typography>

            <ThongKeDanhGia maHomeStay={homeStayDangChon} />

            {renderDanhSach()}
        </Box>
    );
}