
import { useEffect, useState } from "react";
import {
    Box,
    Paper,
    Typography,
    CircularProgress,
} from "@mui/material";
import StarIcon from "@mui/icons-material/Star";

import {
    thongKeDanhGia,
} from "../../../services/danhGiaService";

import type {
    DanhGiaThongKe,
} from "../../../types/danhgia";

interface ThongKeDanhGiaProps {
    maHomeStay: number | "";
}

export default function ThongKeDanhGia({
    maHomeStay,
}: ThongKeDanhGiaProps) {

    const [thongKe, setThongKe] =
        useState<DanhGiaThongKe | null>(null);

    const [dangTai, setDangTai] = useState(false);
    const [loi, setLoi] = useState("");

    useEffect(() => {

        if (!maHomeStay) {
            setThongKe(null);
            return;
        }

        let huyRequest = false;

        const taiThongKe = async () => {
            try {
                setDangTai(true);
                setLoi("");
                setThongKe(null);

                const data = await thongKeDanhGia(maHomeStay);

                if (!huyRequest) {
                    setThongKe(data);
                }

            } catch (error) {
                console.error("Lỗi tải thống kê đánh giá:", error);

                if (!huyRequest) {
                    setLoi("Không thể tải thống kê đánh giá.");
                }

            } finally {
                if (!huyRequest) {
                    setDangTai(false);
                }
            }
        };

        void taiThongKe();

        return () => {
            huyRequest = true;
        };

    }, [maHomeStay]);

    if (dangTai) {
        return (
            <Box sx={{ display: "flex", justifyContent: "center", p: 3 }}>
                <CircularProgress />
            </Box>
        );
    }

    if (loi) {
        return (
            <Typography color="error" sx={{ mb: 2 }}>
                {loi}
            </Typography>
        );
    }

    if (!thongKe) return null;

    const cacMucThongKe = [
        {
            tieuDe: "Tổng đánh giá",
            giaTri: thongKe.tongDanhGia,
            moTa: "Lượt đánh giá",
        },
        {
            tieuDe: "Điểm trung bình",
            giaTri: thongKe.diemTrungBinh.toFixed(1),
            moTa: "Trên 5 sao",
        },
        {
            tieuDe: "Đã phản hồi",
            giaTri: thongKe.daPhanHoi,
            moTa: "Đánh giá đã trả lời",
        },
        {
            tieuDe: "Chưa phản hồi",
            giaTri: thongKe.chuaPhanHoi,
            moTa: "Đánh giá cần trả lời",
        },
    ];

    const danhSachSao = [
        { sao: 5, soLuong: thongKe.soDanhGia5Sao },
        { sao: 4, soLuong: thongKe.soDanhGia4Sao },
        { sao: 3, soLuong: thongKe.soDanhGia3Sao },
        { sao: 2, soLuong: thongKe.soDanhGia2Sao },
        { sao: 1, soLuong: thongKe.soDanhGia1Sao },
    ];

    return (
        <Box sx={{ mb: 3 }}>

            {/* 4 thẻ thống kê */}
            <Box
                sx={{
                    display: "grid",
                    gridTemplateColumns: {
                        xs: "1fr 1fr",
                        md: "repeat(4, 1fr)",
                    },
                    gap: 2,
                    mb: 3,
                }}
            >
                {cacMucThongKe.map((item, index) => (
                    <Paper
                        key={index}
                        elevation={0}
                        sx={{
                            p: 2.5,
                            border: "1px solid #e5e7eb",
                            borderRadius: 2,
                        }}
                    >
                        <Typography
                            variant="body2"
                            color="text.secondary"
                            sx={{ mb: 1 }}
                        >
                            {item.tieuDe}
                        </Typography>

                        <Typography
                            variant="h4"
                            sx={{ color: "#15803D", fontWeight: 700 }}
                        >
                            {item.giaTri}
                            {index === 1 && (
                                <StarIcon
                                    sx={{
                                        ml: 0.5,
                                        color: "#EAB308",
                                        fontSize: 25,
                                    }}
                                />
                            )}
                        </Typography>

                        <Typography
                            variant="caption"
                            color="text.secondary"
                        >
                            {item.moTa}
                        </Typography>
                    </Paper>
                ))}
            </Box>

            {/* Phân bố đánh giá theo số sao */}
            <Paper
                elevation={0}
                sx={{
                    p: 3,
                    border: "1px solid #e5e7eb",
                    borderRadius: 2,
                }}
            >
                <Typography sx={{ mb: 2, fontWeight: 700 }}>
                    Phân bố đánh giá
                </Typography>

                {danhSachSao.map((item) => {
                    const phanTram = thongKe.tongDanhGia > 0
                        ? (item.soLuong / thongKe.tongDanhGia) * 100
                        : 0;

                    return (
                        <Box
                            key={item.sao}
                            sx={{
                                display: "flex",
                                alignItems: "center",
                                gap: 2,
                                mb: 1.5,
                            }}
                        >
                            <Typography
                                variant="body2"
                                sx={{ width: 45, flexShrink: 0 }}
                            >
                                {item.sao} sao
                            </Typography>

                            <Box
                                sx={{
                                    flex: 1,
                                    height: 10,
                                    bgcolor: "#e5e7eb",
                                    borderRadius: 10,
                                    overflow: "hidden",
                                }}
                            >
                                <Box
                                    sx={{
                                        width: `${phanTram}%`,
                                        height: "100%",
                                        bgcolor: "#EAB308",
                                        borderRadius: 10,
                                    }}
                                />
                            </Box>

                            <Typography
                                variant="body2"
                                color="text.secondary"
                                sx={{
                                    width: 65,
                                    textAlign: "right",
                                    flexShrink: 0,
                                }}
                            >
                                {item.soLuong} ({phanTram.toFixed(0)}%)
                            </Typography>
                        </Box>
                    );
                })}
            </Paper>

        </Box>
    );
}
