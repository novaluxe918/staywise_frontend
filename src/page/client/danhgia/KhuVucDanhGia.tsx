
import { useEffect, useState } from "react";
import {
    Avatar,
    Box,
    Button,
    CircularProgress,
    Divider,
    Paper,
    Rating,
    Stack,
    TextField,
    Typography,
} from "@mui/material";
import Swal from "sweetalert2";

import {
    themDanhGia,
    layDanhSachDanhGia,
    layTongQuanDanhGia,
} from "../../../services/danhGiaService";
import type { DanhGiaResponse, DanhGiaTongQuan } from "../../../types/danhgia";


interface Props {
    maHomeStay: number;
    daDangNhap: boolean;
}

const green = "#15803D";

export default function KhuVucDanhGia({
    maHomeStay,
    daDangNhap,
}: Props) {

    const [danhSach, setDanhSach] = useState<DanhGiaResponse[]>([]);
    const [tongQuan, setTongQuan] = useState<DanhGiaTongQuan>({
        diemTrungBinh: 0,
        tongDanhGia: 0,
    });

    const [soSao, setSoSao] = useState<number | null>(5);
    const [noiDung, setNoiDung] = useState("");
    const [dangTai, setDangTai] = useState(true);
    const [dangGui, setDangGui] = useState(false);

    // Lấy danh sách đánh giá
    const taiDanhGia = async () => {
        try {
            setDangTai(true);

            const [ds, tong] = await Promise.all([
                layDanhSachDanhGia(maHomeStay),
                layTongQuanDanhGia(maHomeStay),
            ]);

            setDanhSach(ds);
            setTongQuan(tong);

        } catch (error) {
            console.error("Lỗi lấy đánh giá:", error);
        } finally {
            setDangTai(false);
        }
    };

    useEffect(() => {
        taiDanhGia();
    }, [maHomeStay]);


    const handleGuiDanhGia = async () => {

        if (!daDangNhap) {
            Swal.fire({
                icon: "warning",
                title: "Bạn chưa đăng nhập",
                text: "Vui lòng đăng nhập để gửi đánh giá.",
            });
            return;
        }

        if (!soSao) {
            Swal.fire("Thông báo", "Vui lòng chọn số sao.", "warning");
            return;
        }

        if (!noiDung.trim()) {
            Swal.fire("Thông báo", "Vui lòng nhập nội dung.", "warning");
            return;
        }

        try {
            setDangGui(true);

            await themDanhGia(maHomeStay, {
                soSao,
                noiDung: noiDung.trim(),
            });

            Swal.fire({
                toast: true,
                position: "top-end",
                icon: "success",
                title: "Đánh giá thành công!",
                showConfirmButton: false,
                timer: 2500,
            });

            setSoSao(5);
            setNoiDung("");

            // Tải lại danh sách và điểm trung bình
            await taiDanhGia();

        } catch (error: any) {
            Swal.fire({
                icon: "error",
                title: "Không thể gửi đánh giá",
                text: error.response?.data?.message
                    || "Đã xảy ra lỗi, vui lòng thử lại.",
            });
        } finally {
            setDangGui(false);
        }
    };

    return (
        <Paper
            elevation={0}
            sx={{
                p: { xs: 2.5, md: 3 },
                borderRadius: 3.5,
                border: "1px solid #E2E8F0",
            }}
        >
            {/* Tiêu đề */}
            <Typography
                sx={{
                    fontSize: { xs: 19, md: 21 },
                    fontWeight: 800,
                    color: "#0F172A",
                    mb: 2,
                }}
            >
                Đánh giá của khách hàng
            </Typography>

            {/* Tổng quan */}
            <Box
                sx={{
                    bgcolor: "#F0FDF4",
                    borderRadius: 3,
                    p: 2.5,
                    mb: 3,
                }}
            >
                <Stack
                    direction="row"
                    spacing={2}
                    sx={{ alignItems: "center" }}
                >
                    <Typography
                        sx={{
                            fontSize: 38,
                            fontWeight: 800,
                            color: green,
                        }}
                    >
                        {tongQuan.diemTrungBinh.toFixed(1)}
                    </Typography>

                    <Box>
                        <Rating
                            value={tongQuan.diemTrungBinh}
                            precision={0.1}
                            readOnly
                        />

                        <Typography
                            sx={{ fontSize: 13, color: "#64748B" }}
                        >
                            {tongQuan.tongDanhGia} đánh giá
                        </Typography>
                    </Box>
                </Stack>
            </Box>

            {/* Form đánh giá */}
            <Typography
                sx={{ fontWeight: 800, mb: 1.5 }}
            >
                Viết đánh giá của bạn
            </Typography>

            {!daDangNhap ? (
                <Typography color="text.secondary" sx={{ mb: 2 }}>
                    Vui lòng đăng nhập để viết đánh giá.
                </Typography>
            ) : (
                <Stack spacing={2} sx={{ mb: 3 }}>
                    <Box>
                        <Typography
                            sx={{ fontSize: 14, mb: 0.5 }}
                        >
                            Bạn đánh giá HomeStay này bao nhiêu sao?
                        </Typography>

                        <Rating
                            value={soSao}
                            onChange={(_, value) => setSoSao(value)}
                            size="large"
                        />
                    </Box>

                    <TextField
                        fullWidth
                        multiline
                        minRows={3}
                        maxRows={6}
                        placeholder="Chia sẻ trải nghiệm của bạn..."
                        value={noiDung}
                        onChange={(e) => setNoiDung(e.target.value)}
                    />

                    <Button
                        variant="contained"
                        disabled={dangGui}
                        onClick={handleGuiDanhGia}
                        sx={{
                            alignSelf: "flex-start",
                            bgcolor: green,
                            textTransform: "none",
                            fontWeight: 700,
                            px: 3,
                            "&:hover": { bgcolor: "#14532D" },
                        }}
                    >
                        {dangGui ? "Đang gửi..." : "Gửi đánh giá"}
                    </Button>
                </Stack>
            )}

            <Divider sx={{ mb: 2.5 }} />

            {/* Danh sách bình luận */}
            <Typography
                sx={{ fontWeight: 800, mb: 2 }}
            >
                Bình luận ({tongQuan.tongDanhGia})
            </Typography>

            {dangTai ? (
                <Box sx={{ display: "flex", justifyContent: "center", py: 4 }}>
                    <CircularProgress sx={{ color: green }} />
                </Box>
            ) : danhSach.length === 0 ? (
                <Typography
                    color="text.secondary"
                    sx={{ py: 4, textAlign: "center" }}
                >
                    Chưa có đánh giá nào. Hãy là người đầu tiên đánh giá!
                </Typography>
            ) : (
                <Stack spacing={2.5}>
                    {danhSach.map((item) => (
                        <Box key={item.id}>
                            <Stack
                                direction="row"
                                spacing={1.5}
                                sx={{ alignItems: "center" }}
                            >
                                <Avatar
                                    src={item.anhDaiDien || undefined}
                                    alt={item.tenNguoiDung}
                                >
                                    {item.tenNguoiDung?.charAt(0)}
                                </Avatar>

                                <Box sx={{ flex: 1 }}>
                                    <Typography sx={{ fontWeight: 700 }}>
                                        {item.tenNguoiDung}
                                    </Typography>

                                    <Typography
                                        sx={{
                                            fontSize: 12,
                                            color: "#94A3B8",
                                        }}
                                    >
                                        {new Date(
                                            item.ngayDanhGia
                                        ).toLocaleDateString("vi-VN")}
                                    </Typography>
                                </Box>
                            </Stack>

                            <Rating
                                value={item.soSao}
                                readOnly
                                size="small"
                                sx={{ mt: 1 }}
                            />

                            <Typography
                                sx={{
                                    mt: 0.5,
                                    color: "#334155",
                                    fontSize: 14.5,
                                    lineHeight: 1.8,
                                    whiteSpace: "pre-line",
                                }}
                            >
                                {item.noiDung}
                            </Typography>

                            {item.phanHoi && (
                                <Box
                                    sx={{
                                        mt: 2,
                                        ml: { xs: 0, sm: 5.5 },
                                        p: 2,
                                        bgcolor: "#F0FDF4",
                                        borderRadius: 2,
                                        borderLeft: "4px solid #15803D",
                                    }}
                                >
                                    <Typography
                                        sx={{
                                            fontWeight: 700,
                                            color: "#15803D",
                                            fontSize: 14,
                                            mb: 1,
                                        }}
                                    >
                                        Phản hồi từ chủ HomeStay
                                    </Typography>

                                    <Typography
                                        sx={{
                                            color: "#334155",
                                            fontSize: 14,
                                            lineHeight: 1.8,
                                            whiteSpace: "pre-line",
                                        }}
                                    >
                                        {item.phanHoi}
                                    </Typography>

                                    {item.ngayPhanHoi && (
                                        <Typography
                                            sx={{
                                                mt: 1,
                                                fontSize: 12,
                                                color: "#64748B",
                                            }}
                                        >
                                            Phản hồi lúc:{" "}
                                            {new Date(item.ngayPhanHoi).toLocaleString("vi-VN")}
                                        </Typography>
                                    )}
                                </Box>
                            )}

                            <Divider sx={{ mt: 2 }} />

                        </Box>
                    ))}
                </Stack>
            )}
        </Paper>
    );
}
