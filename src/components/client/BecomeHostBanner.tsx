import { Box, Button, Container, Stack, Typography } from "@mui/material";
import { ArrowRight, CheckCircle2, Home } from "lucide-react";
import { useNavigate } from "react-router-dom";

const HOST_PERKS = [
    "Đăng tin và quản lý phòng, bảng giá linh hoạt",
    "Công cụ AI định giá phòng tự động theo thị trường",
    "Theo dõi doanh thu và lịch đặt phòng trực quan",
];

export default function BecomeHostBanner() {
    const navigate = useNavigate();

    return (
        <Box sx={{ py: { xs: 6, md: 9 }, bgcolor: "#FFF" }}>
            <Container maxWidth="lg">
                <Box sx={{
                    display: "grid",
                    gridTemplateColumns: { xs: "1fr", md: "1.15fr 0.85fr" },
                    borderRadius: 4,
                    overflow: "hidden",
                    bgcolor: "#F0FDF4",
                    border: "1px solid #DCFCE7",
                }}>
                    {/* Cột trái: Nội dung */}
                    <Box sx={{ p: { xs: 3.5, sm: 5, md: 6 }, display: "flex", flexDirection: "column", justifyContent: "center" }}>
                        <Stack direction="row" spacing={1} sx={{ alignItems: "center", mb: 1.5 }}>
                            <Box sx={{ p: 0.8, borderRadius: 1.5, bgcolor: "#DCFCE7", color: "#15803D", display: "flex" }}>
                                <Home size={16} />
                            </Box>
                            <Typography sx={{ color: "#15803D", fontSize: 13, fontWeight: 700, letterSpacing: 1.2, textTransform: "uppercase" }}>
                                Dành cho chủ chỗ nghỉ
                            </Typography>
                        </Stack>

                        <Typography sx={{ fontSize: { xs: 25, md: 32 }, fontWeight: 800, color: "#0F172A", lineHeight: 1.25, mb: 1.5 }}>
                            Trở thành đối tác của StayWise ngay hôm nay
                        </Typography>

                        <Typography sx={{ color: "#475569", fontSize: 15, lineHeight: 1.75, mb: 3 }}>
                            Tối ưu công suất phòng và tiếp cận hàng ngàn khách du lịch yêu thích trải nghiệm lưu trú bản địa.
                        </Typography>

                        <Stack spacing={1.3} sx={{ mb: 4 }}>
                            {HOST_PERKS.map((perk, i) => (
                                <Box key={i} sx={{ display: "flex", flexDirection: "row", alignItems: "center", gap: 1.2 }}>
                                    <CheckCircle2 size={18} color="#15803D" style={{ flexShrink: 0 }} />
                                    <Typography sx={{ fontSize: 14.5, fontWeight: 500, color: "#1E293B" }}>
                                        {perk}
                                    </Typography>
                                </Box>
                            ))}
                        </Stack>

                        <Box>
                            <Button
                                variant="contained"
                                size="large"
                                endIcon={<ArrowRight size={18} />}
                                onClick={() => navigate("/dang-nhap")}
                                sx={{
                                    bgcolor: "#15803D",
                                    fontWeight: 700,
                                    textTransform: "none",
                                    px: 3.5,
                                    py: 1.4,
                                    borderRadius: 2.5,
                                    boxShadow: "none",
                                    "&:hover": { bgcolor: "#166534", boxShadow: "none" },
                                }}
                            >
                                Bắt đầu cho thuê ngay
                            </Button>
                        </Box>
                    </Box>

                    {/* Cột phải: Hình ảnh minh họa */}
                    <Box sx={{ position: "relative", minHeight: { xs: 240, md: "100%" } }}>
                        <Box
                            component="img"
                            src="https://images.unsplash.com/photo-1510798831971-661eb04b3739?auto=format&fit=crop&w=900&q=80"
                            alt="Không gian homestay StayWise"
                            sx={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }}
                        />
                        <Box sx={{
                            position: "absolute",
                            bottom: 20,
                            left: 20,
                            right: 20,
                            p: 2,
                            borderRadius: 3,
                            bgcolor: "rgba(255, 255, 255, 0.92)",
                            backdropFilter: "blur(8px)",
                            boxShadow: "0 8px 24px rgba(15, 23, 42, 0.12)",
                        }}>
                            <Typography sx={{ fontSize: 13.5, fontWeight: 700, color: "#0F172A" }}>
                                Quản lý dễ dàng trên StayWise Host
                            </Typography>
                            <Typography sx={{ fontSize: 12.5, color: "#64748B", mt: 0.3 }}>
                                Đăng ký nhanh gọn • Hỗ trợ duyệt hồ sơ trong 24h
                            </Typography>
                        </Box>
                    </Box>
                </Box>
            </Container>
        </Box>
    );
}