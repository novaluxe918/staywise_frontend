import { useEffect, useState } from "react";
import {
    Box,
    Card,
    CardActionArea,
    Container,
    Grid,
    Skeleton,
    Typography,
} from "@mui/material";
import { MapPin } from "lucide-react";
import { useNavigate } from "react-router-dom";
import type { DiemDenNoiBat } from "../../../types/homestay";
import { getDiemDenNoiBat } from "../../../services/homestayService";


const FALLBACK_IMAGE =
    "https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=800&q=80";

function DiemDenNoiBatSection() {
    const navigate = useNavigate();
    const [items, setItems] = useState<DiemDenNoiBat[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchData = async () => {
            try {
                const data = await getDiemDenNoiBat(4);
                setItems(data);
            } catch (error) {
                console.error("Lỗi khi tải điểm đến nổi bật:", error);
            } finally {
                setLoading(false);
            }
        };
        fetchData();
    }, []);

    if (!loading && items.length === 0) return null;

    return (
        <Container maxWidth="lg" sx={{ my: { xs: 5, md: 7 } }}>
            <Box sx={{ mb: 3 }}>
                <Typography variant="h5" sx={{ fontWeight: 700, color: "#0f172a" }}>
                    Điểm đến nổi bật
                </Typography>
                <Typography variant="body2" sx={{ color: "#64748b", mt: 0.5 }}>
                    Các tỉnh thành đang có nhiều chỗ nghỉ được yêu thích nhất
                </Typography>
            </Box>

            <Grid container spacing={2.5}>
                {loading
                    ? Array.from({ length: 4 }).map((_, idx) => (
                        <Grid size={{ xs: 12, sm: 6, md: 3 }} key={idx}>
                            <Skeleton
                                variant="rounded"
                                height={240}
                                sx={{ borderRadius: 3 }}
                            />
                        </Grid>
                    ))
                    : items.map((item) => (
                        <Grid size={{ xs: 12, sm: 6, md: 3 }} key={item.tinhThanh}>
                            <Card
                                elevation={0}
                                sx={{
                                    borderRadius: 3,
                                    overflow: "hidden",
                                    position: "relative",
                                    height: 240,
                                    boxShadow: "0 6px 20px rgba(0,0,0,0.06)",
                                    transition: "transform 0.25s ease, box-shadow 0.25s ease",
                                    "&:hover": {
                                        transform: "translateY(-4px)",
                                        boxShadow: "0 12px 28px rgba(0,105,92,0.16)",
                                    },
                                    "&:hover .dest-img": {
                                        transform: "scale(1.06)",
                                    },
                                }}
                            >
                                <CardActionArea
                                    sx={{ width: "100%", height: "100%" }}
                                    onClick={() =>
                                        navigate(
                                            `/kham-pha?tinhThanh=${encodeURIComponent(item.tinhThanh)}`
                                        )
                                    }

                                >
                                    <Box
                                        component="img"
                                        className="dest-img"
                                        src={item.anhDaiDien || FALLBACK_IMAGE}
                                        alt={item.tinhThanh}
                                        onError={(e) => {
                                            e.currentTarget.src = FALLBACK_IMAGE;
                                        }}
                                        sx={{
                                            width: "100%",
                                            height: "100%",
                                            objectFit: "cover",
                                            transition: "transform 0.4s ease",
                                        }}
                                    />

                                    {/* Lớp phủ gradient tối để chữ luôn dễ đọc */}
                                    <Box
                                        sx={{
                                            position: "absolute",
                                            inset: 0,
                                            background:
                                                "linear-gradient(to top, rgba(0,0,0,0.72) 0%, rgba(0,0,0,0.1) 55%, rgba(0,0,0,0) 100%)",
                                        }}
                                    />

                                    <Box
                                        sx={{
                                            position: "absolute",
                                            bottom: 16,
                                            left: 16,
                                            right: 16,
                                            color: "#FFFFFF",
                                        }}
                                    >
                                        <Typography
                                            variant="subtitle1"
                                            sx={{ fontWeight: 700, lineHeight: 1.3 }}
                                        >
                                            {item.tinhThanh}
                                        </Typography>
                                        <Box
                                            sx={{
                                                display: "flex",
                                                alignItems: "center",
                                                gap: 0.5,
                                                mt: 0.5,
                                                color: "#CCFBF1",
                                            }}
                                        >
                                            <MapPin size={14} />
                                            <Typography variant="caption" sx={{ fontWeight: 500 }}>
                                                {item.soLuong} chỗ nghỉ
                                            </Typography>
                                        </Box>
                                    </Box>
                                </CardActionArea>
                            </Card>
                        </Grid>
                    ))}
            </Grid>
        </Container>
    );
}

export default DiemDenNoiBatSection;
