
import { useEffect, useState } from "react";
import {
    Box,
    Container,
    Typography,
    Grid,
    Card,
    CardMedia,
    CardContent,
    Button,
    Chip,
    CircularProgress,
    Alert,
    Stack,
    Pagination,
} from "@mui/material";

import { useNavigate } from "react-router-dom";
import { Clock, MapPin, Tags } from "lucide-react";

import type { UuDaiClient } from "../../../types/khuyenMai";
import type { PageResponse } from "../../../services/api";
import { getDanhSachUuDaiClient } from "../../../services/khuyenMaiPhongService";


export default function DanhSachUuDai() {
    const navigate = useNavigate();

    const [danhSachUuDai, setDanhSachUuDai] = useState<UuDaiClient[]>([]);
    const [trang, setTrang] = useState(1);
    const [tongSoTrang, setTongSoTrang] = useState(0);
    const [dangTai, setDangTai] = useState(false);
    const [loi, setLoi] = useState("");

    const kichThuoc = 12;

    useEffect(() => {
        const fetchUuDai = async () => {
            try {
                setDangTai(true);
                setLoi("");

                const data: PageResponse<UuDaiClient> =
                    await getDanhSachUuDaiClient(trang - 1, kichThuoc);

                setDanhSachUuDai(data.content);
                setTongSoTrang(data.page.totalPages);
            } catch (error) {
                console.error("Lỗi lấy danh sách ưu đãi:", error);
                setLoi("Không thể tải danh sách ưu đãi. Vui lòng thử lại.");
            } finally {
                setDangTai(false);
            }
        };

        fetchUuDai();
    }, [trang]);

    const formatTien = (gia: number) =>
        new Intl.NumberFormat("vi-VN", {
            style: "currency",
            currency: "VND",
        }).format(gia);

    const tinhPhanTramGiam = (item: UuDaiClient) => {
        if (item.giaGoc <= 0) return 0;

        return Math.round(
            ((item.giaGoc - item.giaSauGiam) / item.giaGoc) * 100
        );
    };

    const tinhNhanGiam = (item: UuDaiClient) => {
        if (item.loaiGiam === "PHAN_TRAM") {
            return `-${item.giaTriGiam}%`;
        }

        return `-${formatTien(item.giaTriGiam)}`;
    };

    const formatNgay = (ngay: string) =>
        new Date(ngay).toLocaleDateString("vi-VN");

    return (
        <Box sx={{ bgcolor: "#f8fafc", minHeight: "100vh", pb: 6 }}>

            {/* Banner */}
            <Box
                sx={{
                    background: "linear-gradient(120deg, #14532d, #15803d)",
                    color: "#fff",
                    py: { xs: 5, md: 7 },
                }}
            >
                <Container maxWidth="lg">
                    <Stack
                        component="div"
                        direction="row"
                        spacing={2}
                        sx={{ alignItems: "center" }}
                    >
                        <Tags size={42} />
                        <Box>
                            <Typography variant="h4" sx={{ fontWeight: 800 }}>
                                Ưu đãi đặc biệt
                            </Typography>

                            <Typography sx={{ mt: 1, opacity: 0.9 }}>
                                Khám phá những căn phòng đang có giá ưu đãi
                                hấp dẫn tại StayWise.
                            </Typography>
                        </Box>
                    </Stack>
                </Container>
            </Box>

            <Container maxWidth="lg" sx={{ mt: 5 }}>

                {/* Tiêu đề */}
                <Box sx={{ mb: 3 }}>
                    <Typography variant="h5" sx={{ fontWeight: 700, color: "#14532d" }}>
                        Phòng đang giảm giá
                    </Typography>

                    <Typography color="text.secondary" sx={{ mt: 0.5 }}>
                        Những ưu đãi đang có hiệu lực dành cho bạn
                    </Typography>
                </Box>

                {/* Đang tải */}
                {dangTai && (
                    <Box sx={{ display: "flex", justifyContent: "center", py: 8 }}>
                        <CircularProgress sx={{ color: "#15803d" }} />
                    </Box>
                )}

                {/* Lỗi */}
                {!dangTai && loi && (
                    <Alert severity="error">{loi}</Alert>
                )}

                {/* Không có ưu đãi */}
                {!dangTai && !loi && danhSachUuDai.length === 0 && (
                    <Box
                        sx={{
                            py: 8,
                            textAlign: "center",
                            bgcolor: "#fff",
                            borderRadius: 3,
                        }}
                    >
                        <Tags size={48} color="#94a3b8" />

                        <Typography variant="h6" sx={{ mt: 2, fontWeight: 700 }}>
                            Hiện chưa có ưu đãi nào
                        </Typography>

                        <Typography color="text.secondary" sx={{ mt: 1 }}>
                            Hãy quay lại sau để khám phá những chương trình
                            giảm giá mới nhé!
                        </Typography>
                    </Box>
                )}

                {/* Danh sách ưu đãi */}
                {!dangTai && !loi && danhSachUuDai.length > 0 && (
                    <>
                        <Grid container spacing={3}>
                            {danhSachUuDai.map((item) => (
                                <Grid
                                    key={item.id}
                                    size={{ xs: 12, sm: 6, md: 4 }}
                                >
                                    <Card
                                        sx={{
                                            height: "100%",
                                            borderRadius: 3,
                                            overflow: "hidden",
                                            boxShadow: "0 3px 14px rgba(0,0,0,0.07)",
                                            transition: "0.25s",
                                            "&:hover": {
                                                transform: "translateY(-5px)",
                                                boxShadow: "0 8px 24px rgba(0,0,0,0.12)",
                                            },
                                        }}
                                    >
                                        {/* Ảnh Homestay */}
                                        <Box sx={{ position: "relative" }}>
                                            <CardMedia
                                                component="img"
                                                height="210"
                                                image={
                                                    item.anhDaiDienHomeStay ||
                                                    "/images/no-image.png"
                                                }
                                                alt={item.tenHomeStay}
                                                sx={{ objectFit: "cover" }}
                                            />

                                            <Chip
                                                label={tinhNhanGiam(item)}
                                                sx={{
                                                    position: "absolute",
                                                    top: 12,
                                                    left: 12,
                                                    bgcolor: "#dc2626",
                                                    color: "#fff",
                                                    fontWeight: 700,
                                                }}
                                            />
                                        </Box>

                                        <CardContent sx={{ p: 2.5 }}>
                                            {/* Tên phòng */}
                                            <Typography
                                                variant="h6"
                                                sx={{ fontWeight: 700 }}
                                                noWrap
                                            >
                                                {item.tenPhong}
                                            </Typography>

                                            {/* Tên Homestay */}
                                            <Stack
                                                direction="row"
                                                spacing={0.7}
                                                sx={{ alignItems: "center", mt: 1 }}
                                            >
                                                <MapPin size={16} color="#64748b" />

                                                <Typography
                                                    variant="body2"
                                                    color="text.secondary"
                                                    noWrap
                                                >
                                                    {item.tenHomeStay}
                                                </Typography>
                                            </Stack>

                                            {/* Giá */}
                                            <Box sx={{ mt: 2 }}>
                                                <Typography
                                                    variant="body2"
                                                    color="text.secondary"
                                                    sx={{ textDecoration: "line-through" }}
                                                >
                                                    {formatTien(item.giaGoc)}
                                                </Typography>

                                                <Stack
                                                    direction="row"
                                                    spacing={1}
                                                    sx={{ alignItems: "center", flexWrap: "wrap" }}
                                                >
                                                    <Typography
                                                        variant="h5"
                                                        sx={{ fontWeight: 800 }}
                                                        color="#15803d"
                                                    >
                                                        {formatTien(item.giaSauGiam)}
                                                    </Typography>

                                                    <Chip
                                                        size="small"
                                                        color="success"
                                                        label={`Tiết kiệm ${tinhPhanTramGiam(item)}%`}
                                                    />
                                                </Stack>

                                                <Typography
                                                    variant="caption"
                                                    color="text.secondary"
                                                >
                                                    Giá phòng theo thời gian áp dụng
                                                </Typography>
                                            </Box>

                                            {/* Thời gian */}
                                            <Box
                                                sx={{
                                                    mt: 2,
                                                    p: 1.5,
                                                    bgcolor: "#f0fdf4",
                                                    borderRadius: 2,
                                                }}
                                            >
                                                <Stack
                                                    direction="row"
                                                    spacing={1}
                                                    sx={{ alignItems: "center" }}
                                                >
                                                    <Clock size={16} color="#15803d" />

                                                    <Typography
                                                        variant="caption"
                                                        color="#166534"
                                                    >
                                                        Áp dụng đến:{" "}
                                                        {formatNgay(item.ngayKetThuc)}
                                                    </Typography>
                                                </Stack>
                                            </Box>

                                            {/* Nút xem phòng */}
                                            <Button
                                                fullWidth
                                                variant="contained"
                                                sx={{
                                                    mt: 2,
                                                    py: 1.2,
                                                    borderRadius: 2,
                                                    bgcolor: "#15803d",
                                                    fontWeight: 700,
                                                    "&:hover": {
                                                        bgcolor: "#14532d",
                                                    },
                                                }}
                                                onClick={() =>
                                                    navigate(`/chi-tiet-phong?maPhong=${item.maPhong}`)
                                                }
                                            >
                                                Xem phòng
                                            </Button>
                                        </CardContent>
                                    </Card>
                                </Grid>
                            ))}
                        </Grid>

                        {/* Phân trang */}
                        {tongSoTrang > 1 && (
                            <Box sx={{ display: "flex", justifyContent: "center", mt: 5 }}>
                                <Pagination
                                    count={tongSoTrang}
                                    page={trang}
                                    onChange={(_, value) => setTrang(value)}
                                    color="primary"
                                    shape="rounded"
                                />
                            </Box>
                        )}
                    </>
                )}
            </Container>
        </Box>
    );
}
