import { useEffect, useState } from "react";
import {
    Box,
    Container,
    Typography,
    Grid,
    Card,
    CardMedia,
    CardContent,
    CircularProgress,
    Pagination,
    Chip
} from "@mui/material";
import type { HomeStayUuDai } from "../../../types/khuyenMai";
import { getDanhSachHomeStayUuDai } from "../../../services/khuyenMaiPhongService";


export default function UuDai() {

    const [danhSach, setDanhSach] = useState<HomeStayUuDai[]>([]);
    const [trang, setTrang] = useState(0);
    const [tongSoTrang, setTongSoTrang] = useState(0);
    const [dangTai, setDangTai] = useState(false);

    useEffect(() => {
        const fetchUuDai = async () => {
            try {
                setDangTai(true);

                const data = await getDanhSachHomeStayUuDai(trang, 12);

                console.log("========== API HOMESTAY ƯU ĐÃI ==========");
                console.log("Toàn bộ response:", data);
                console.log("Danh sách content:", data.content);
                console.log("Số lượng Homestay:", data.content.length);

                setDanhSach(data.content);
                setTongSoTrang(data.page.totalPages);

            } catch (error) {
                console.error("Lỗi lấy danh sách ưu đãi:", error);
            } finally {
                setDangTai(false);
            }
        };

        fetchUuDai();
    }, [trang]);

    const formatTien = (gia: number) => {
        return gia.toLocaleString("vi-VN") + "đ";
    };

    return (
        <Container maxWidth="lg" sx={{ py: 4 }}>

            <Typography variant="h4" sx={{ fontWeight: 700, mb: 1 }}>
                Ưu đãi hấp dẫn
            </Typography>

            <Typography color="text.secondary" sx={{ mb: 3 }}>
                Khám phá những Homestay đang có chương trình giảm giá.
            </Typography>

            {dangTai ? (
                <Box sx={{ display: "flex", justifyContent: "center", py: 8 }}>
                    <CircularProgress />
                </Box>
            ) : danhSach.length === 0 ? (
                <Typography sx={{ textAlign: "center", py: 8 }}>
                    Hiện chưa có Homestay nào có ưu đãi.
                </Typography>
            ) : (
                <>
                    <Grid container spacing={3}>
                        {danhSach.map((item) => (
                            <Grid key={item.id} size={{ xs: 12, sm: 6, md: 4 }}>
                                <Card
                                    sx={{
                                        height: "100%",
                                        borderRadius: 3,
                                        overflow: "hidden"
                                    }}
                                >
                                    <Box sx={{ position: "relative" }}>
                                        <CardMedia
                                            component="img"
                                            height="210"
                                            image={item.anhDaiDien || "/images/no-image.png"}
                                            alt={item.tenHomeStay}
                                        />

                                        <Chip
                                            label={`-${item.phanTramTietKiem}%`}
                                            color="error"
                                            sx={{
                                                position: "absolute",
                                                top: 12,
                                                left: 12,
                                                fontWeight: 700
                                            }}
                                        />
                                    </Box>

                                    <CardContent>
                                        <Typography
                                            variant="h6"
                                            sx={{ fontWeight: 700 }}
                                            gutterBottom
                                        >
                                            {item.tenHomeStay}
                                        </Typography>

                                        <Typography
                                            variant="body2"
                                            color="text.secondary"
                                            sx={{ mb: 2 }}
                                        >
                                            {item.diaChi}
                                        </Typography>

                                        <Typography
                                            variant="body2"
                                            color="text.secondary"
                                        >
                                            {item.tenPhong}
                                        </Typography>

                                        <Box sx={{ display: "flex", alignItems: "center", gap: 1, mt: 1 }}>
                                            <Typography
                                                variant="body2"
                                                sx={{
                                                    textDecoration: "line-through",
                                                    color: "text.secondary"
                                                }}
                                            >
                                                {formatTien(item.giaGocUuDai)}
                                            </Typography>

                                            <Typography
                                                variant="h6"
                                                color="success.main"
                                                sx={{ fontWeight: 700 }}
                                            >
                                                {formatTien(item.giaSauGiamUuDai)}
                                            </Typography>
                                        </Box>
                                    </CardContent>
                                </Card>
                            </Grid>
                        ))}
                    </Grid>

                    <Box sx={{ display: "flex", justifyContent: "center", mt: 4 }}>
                        <Pagination
                            count={tongSoTrang}
                            page={trang + 1}
                            onChange={(_, value) => setTrang(value - 1)}
                            color="primary"
                        />
                    </Box>
                </>
            )}

        </Container>
    );
}