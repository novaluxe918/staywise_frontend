import { Box, Container, Paper, Stack, Typography } from "@mui/material";
import { ShieldCheck, Sparkles, Zap, Headphones } from "lucide-react";

const FEATURES = [
    {
        icon: <ShieldCheck size={24} />,
        title: "Chỗ nghỉ xác thực",
        desc: "100% homestay và chủ nhà được kiểm duyệt thông tin, hình ảnh thực tế trước khi hiển thị.",
    },
    {
        icon: <Sparkles size={24} />,
        title: "Gợi ý giá thông minh",
        desc: "Tích hợp AI phân tích dữ liệu giúp bạn dễ dàng đánh giá mức giá hợp lý cho từng khu vực.",
    },
    {
        icon: <Zap size={24} />,
        title: "Đặt phòng nhanh chóng",
        desc: "Thao tác đơn giản, xem phòng trống trực quan và nhận xác nhận chỉ trong vài bước.",
    },
    {
        icon: <Headphones size={24} />,
        title: "Hỗ trợ tận tâm",
        desc: "Kết nối trực tiếp với chủ nhà và đội ngũ StayWise xuyên suốt hành trình nghỉ dưỡng.",
    },
];

export default function FeaturesSection() {
    return (
        <Box sx={{ py: { xs: 6, md: 9 }, bgcolor: "#F8FAFC" }}>
            <Container maxWidth="lg">
                <Box sx={{ textAlign: "center", maxWidth: 620, mx: "auto", mb: 5 }}>
                    <Typography sx={{ color: "#15803D", fontSize: 13, fontWeight: 700, letterSpacing: 1.5, textTransform: "uppercase", mb: 1 }}>
                        Vì sao chọn StayWise
                    </Typography>
                    <Typography sx={{ fontSize: { xs: 24, md: 32 }, fontWeight: 800, color: "#0F172A" }}>
                        Trải nghiệm đặt phòng an tâm và minh bạch
                    </Typography>
                </Box>

                <Box sx={{ display: "grid", gridTemplateColumns: { xs: "1fr", sm: "1fr 1fr", md: "repeat(4, 1fr)" }, gap: 2.5 }}>
                    {FEATURES.map((item, i) => (
                        <Paper
                            key={i}
                            elevation={0}
                            sx={{
                                p: 3,
                                borderRadius: 3.5,
                                border: "1px solid #E2E8F0",
                                bgcolor: "#FFF",
                                transition: "all 0.25s ease",
                                "&:hover": {
                                    transform: "translateY(-4px)",
                                    boxShadow: "0 12px 24px rgba(15, 23, 42, 0.06)",
                                    borderColor: "#BBF7D0",
                                },
                            }}
                        >
                            <Box sx={{
                                width: 48, height: 48, borderRadius: 2.5,
                                bgcolor: "#F0FDF4", color: "#15803D",
                                display: "grid", placeItems: "center", mb: 2.2,
                            }}>
                                {item.icon}
                            </Box>
                            <Typography sx={{ fontSize: 17, fontWeight: 700, color: "#0F172A", mb: 1 }}>
                                {item.title}
                            </Typography>
                            <Typography sx={{ fontSize: 14, color: "#64748B", lineHeight: 1.7 }}>
                                {item.desc}
                            </Typography>
                        </Paper>
                    ))}
                </Box>
            </Container>
        </Box>
    );
}