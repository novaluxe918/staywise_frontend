import {
    Box,
    Button,
    Chip,
    Container,
    Grid,
    Paper,
    Stack,
    Typography,
} from "@mui/material";
import {
    Compass,
    HeartHandshake,
    ShieldCheck,
    Sparkles,
    ArrowRight,
    CheckCircle2,
    Home,
    Users,
    MapPin,
    Star,
} from "lucide-react";
import { useNavigate } from "react-router-dom";

const THONG_KE = [
    { icon: Home, soLieu: "500+", nhan: "HomeStay chọn lọc" },
    { icon: MapPin, soLieu: "25+", nhan: "Tỉnh thành phủ sóng" },
    { icon: Users, soLieu: "50.000+", nhan: "Khách hàng hài lòng" },
    { icon: Star, soLieu: "4.9/5", nhan: "Đánh giá trung bình" },
];

const GIA_TRI_COT_LOI = [
    {
        icon: ShieldCheck,
        tieuDe: "Minh bạch & Tin cậy",
        moTa: "Mọi HomeStay đều được kiểm duyệt hình ảnh thực tế, giá niêm yết rõ ràng và không phát sinh chi phí ẩn.",
    },
    {
        icon: HeartHandshake,
        tieuDe: "Trải nghiệm bản địa",
        moTa: "Kết nối du khách với những không gian lưu trú mang đậm dấu ấn văn hóa và sự hiếu khách của người địa phương.",
    },
    {
        icon: Sparkles,
        tieuDe: "Đặt phòng thông minh",
        moTa: "Tìm kiếm nhanh theo nhu cầu, lọc tiện ích chi tiết và xác nhận đặt phòng chỉ trong vài bước đơn giản.",
    },
    {
        icon: Compass,
        tieuDe: "Đồng hành 24/7",
        moTa: "Đội ngũ hỗ trợ luôn sẵn sàng giải đáp và xử lý mọi vấn đề trước, trong và sau chuyến đi của bạn.",
    },
];

const CAM_KET = [
    "Hình ảnh và thông tin tiện ích đúng 100% thực tế",
    "Hỗ trợ đổi lịch linh hoạt theo chính sách từng chủ nhà",
    "Thanh toán an toàn, bảo mật thông tin tuyệt đối",
];

function About() {
    const navigate = useNavigate();

    return (
        <Box sx={{ bgcolor: "#fff" }}>
            {/* 1. HERO SECTION */}
            <Box
                sx={{
                    py: { xs: 7, md: 10 },
                    background:
                        "linear-gradient(135deg, #F0FDF4 0%, #ECFDF5 50%, #F8FAFC 100%)",
                    borderBottom: "1px solid #E2E8F0",
                }}
            >
                <Container maxWidth="lg">
                    <Stack
                        spacing={2.5}
                        sx={{
                            alignItems: "center",
                            textAlign: "center",
                            maxWidth: 760,
                            mx: "auto",
                        }}
                    >
                        <Chip
                            label="VỀ STAYWISE"
                            size="small"
                            sx={{
                                fontWeight: 800,
                                letterSpacing: 1,
                                bgcolor: "#DCFCE7",
                                color: "#15803D",
                                px: 1,
                            }}
                        />

                        <Typography
                            variant="h3"
                            sx={{
                                fontWeight: 850,
                                color: "#172B24",
                                fontSize: { xs: 30, sm: 40, md: 46 },
                                lineHeight: 1.2,
                            }}
                        >
                            Chạm vào nhịp sống bản địa theo cách{" "}
                            <Box component="span" sx={{ color: "#15803D" }}>
                                tinh tế nhất
                            </Box>
                        </Typography>

                        <Typography
                            sx={{
                                color: "#475569",
                                fontSize: { xs: 15, md: 17 },
                                lineHeight: 1.7,
                            }}
                        >
                            StayWise ra đời với sứ mệnh kết nối những tâm hồn yêu xê
                            dịch với các không gian HomeStay ấm cúng, độc bản và
                            đáng tin cậy trên khắp Việt Nam.
                        </Typography>

                        <Stack
                            direction={{ xs: "column", sm: "row" }}
                            spacing={1.5}
                            sx={{ pt: 1 }}
                        >
                            <Button
                                variant="contained"
                                size="large"
                                endIcon={<ArrowRight size={18} />}
                                onClick={() => navigate("/")}
                                sx={{
                                    bgcolor: "#15803D",
                                    textTransform: "none",
                                    fontWeight: 700,
                                    px: 3.5,
                                    py: 1.3,
                                    borderRadius: 2.5,
                                    boxShadow: "none",
                                    "&:hover": {
                                        bgcolor: "#166534",
                                        boxShadow: "none",
                                    },
                                }}
                            >
                                Khám phá HomeStay
                            </Button>
                        </Stack>
                    </Stack>
                </Container>
            </Box>

            {/* 2. THỐNG KÊ NỔI BẬT */}
            <Container maxWidth="lg" sx={{ mt: { xs: 4, md: -4.5 } }}>
                <Paper
                    elevation={0}
                    sx={{
                        p: { xs: 3, md: 4 },
                        borderRadius: 4,
                        border: "1px solid #E2E8F0",
                        bgcolor: "#fff",
                        boxShadow: "0 12px 32px rgba(15, 23, 42, 0.06)",
                    }}
                >
                    <Grid container spacing={3}>
                        {THONG_KE.map((item) => {
                            const Icon = item.icon;
                            return (
                                <Grid key={item.nhan} size={{ xs: 6, md: 3 }}>
                                    <Stack
                                        spacing={0.8}
                                        sx={{
                                            alignItems: "center",
                                            textAlign: "center",
                                        }}
                                    >
                                        <Box
                                            sx={{
                                                width: 44,
                                                height: 44,
                                                borderRadius: 2.5,
                                                bgcolor: "#ECFDF5",
                                                color: "#15803D",
                                                display: "grid",
                                                placeItems: "center",
                                                mb: 0.5,
                                            }}
                                        >
                                            <Icon size={22} />
                                        </Box>
                                        <Typography
                                            sx={{
                                                fontSize: { xs: 24, md: 30 },
                                                fontWeight: 850,
                                                color: "#172B24",
                                            }}
                                        >
                                            {item.soLieu}
                                        </Typography>
                                        <Typography
                                            sx={{
                                                fontSize: 13.5,
                                                color: "#64748B",
                                                fontWeight: 500,
                                            }}
                                        >
                                            {item.nhan}
                                        </Typography>
                                    </Stack>
                                </Grid>
                            );
                        })}
                    </Grid>
                </Paper>
            </Container>

            {/* 3. CÂU CHUYỆN & SỨ MỆNH */}
            <Container maxWidth="lg" sx={{ py: { xs: 7, md: 10 } }}>
                <Grid
                    container
                    spacing={{ xs: 4, md: 6 }}
                    sx={{ alignItems: "center" }}
                >
                    <Grid size={{ xs: 12, md: 6 }}>
                        <Box
                            sx={{
                                position: "relative",
                                borderRadius: 4,
                                overflow: "hidden",
                                boxShadow: "0 20px 40px rgba(15, 23, 42, 0.1)",
                            }}
                        >
                            <Box
                                component="img"
                                src="https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?auto=format&fit=crop&w=1000&q=80"
                                alt="Không gian StayWise"
                                sx={{
                                    width: "100%",
                                    height: { xs: 280, md: 390 },
                                    objectFit: "cover",
                                    display: "block",
                                }}
                            />
                        </Box>
                    </Grid>

                    <Grid size={{ xs: 12, md: 6 }}>
                        <Stack spacing={2}>
                            <Typography
                                sx={{
                                    fontSize: 13,
                                    fontWeight: 800,
                                    color: "#15803D",
                                    letterSpacing: 1,
                                }}
                            >
                                CÂU CHUYỆN CỦA CHÚNG TÔI
                            </Typography>

                            <Typography
                                variant="h4"
                                sx={{
                                    fontWeight: 800,
                                    color: "#172B24",
                                    fontSize: { xs: 24, md: 32 },
                                    lineHeight: 1.3,
                                }}
                            >
                                Hơn cả một chỗ nghỉ, đó là cảm giác thuộc về
                            </Typography>

                            <Typography
                                sx={{
                                    color: "#475569",
                                    fontSize: 15,
                                    lineHeight: 1.75,
                                }}
                            >
                                Chúng tôi tin rằng mỗi chuyến đi đều xứng đáng có một
                                điểm dừng chân truyền cảm hứng. Từ những căn nhà gỗ
                                giữa rừng thông Đà Lạt đến những góc nhỏ bình yên ven
                                biển Đà Nẵng, StayWise giúp bạn dễ dàng tìm thấy nơi
                                lưu trú phù hợp nhất với phong cách của riêng mình.
                            </Typography>

                            <Stack spacing={1.2} sx={{ pt: 1 }}>
                                {CAM_KET.map((text) => (
                                    <Stack
                                        key={text}
                                        direction="row"
                                        spacing={1.2}
                                        sx={{ alignItems: "center" }}
                                    >
                                        <CheckCircle2
                                            size={19}
                                            color="#15803D"
                                            style={{ flexShrink: 0 }}
                                        />
                                        <Typography
                                            sx={{
                                                fontSize: 14.5,
                                                fontWeight: 600,
                                                color: "#1E293B",
                                            }}
                                        >
                                            {text}
                                        </Typography>
                                    </Stack>
                                ))}
                            </Stack>
                        </Stack>
                    </Grid>
                </Grid>
            </Container>

            {/* 4. GIÁ TRỊ CỐT LÕI */}
            <Box sx={{ py: { xs: 7, md: 9 }, bgcolor: "#F8FAFC" }}>
                <Container maxWidth="lg">
                    <Stack
                        spacing={1}
                        sx={{
                            textAlign: "center",
                            maxWidth: 600,
                            mx: "auto",
                            mb: 5,
                        }}
                    >
                        <Typography
                            sx={{
                                fontSize: 13,
                                fontWeight: 800,
                                color: "#15803D",
                                letterSpacing: 1,
                            }}
                        >
                            TẠI SAO CHỌN STAYWISE
                        </Typography>
                        <Typography
                            variant="h4"
                            sx={{
                                fontWeight: 800,
                                color: "#172B24",
                                fontSize: { xs: 24, md: 32 },
                            }}
                        >
                            Giá trị cốt lõi của chúng tôi
                        </Typography>
                    </Stack>

                    <Grid container spacing={3}>
                        {GIA_TRI_COT_LOI.map((item) => {
                            const Icon = item.icon;
                            return (
                                <Grid key={item.tieuDe} size={{ xs: 12, sm: 6, md: 3 }}>
                                    <Paper
                                        elevation={0}
                                        sx={{
                                            p: 3,
                                            height: "100%",
                                            borderRadius: 3.5,
                                            border: "1px solid #E2E8F0",
                                            bgcolor: "#fff",
                                            transition: "all 0.2s ease",
                                            "&:hover": {
                                                borderColor: "#15803D",
                                                transform: "translateY(-4px)",
                                                boxShadow:
                                                    "0 12px 24px rgba(15, 23, 42, 0.06)",
                                            },
                                        }}
                                    >
                                        <Box
                                            sx={{
                                                width: 48,
                                                height: 48,
                                                borderRadius: 3,
                                                bgcolor: "#ECFDF5",
                                                color: "#15803D",
                                                display: "grid",
                                                placeItems: "center",
                                                mb: 2,
                                            }}
                                        >
                                            <Icon size={24} />
                                        </Box>

                                        <Typography
                                            sx={{
                                                fontSize: 17,
                                                fontWeight: 750,
                                                color: "#172B24",
                                                mb: 1,
                                            }}
                                        >
                                            {item.tieuDe}
                                        </Typography>

                                        <Typography
                                            sx={{
                                                fontSize: 14,
                                                color: "#64748B",
                                                lineHeight: 1.65,
                                            }}
                                        >
                                            {item.moTa}
                                        </Typography>
                                    </Paper>
                                </Grid>
                            );
                        })}
                    </Grid>
                </Container>
            </Box>

            {/* 5. CTA BANNER */}
            <Container maxWidth="lg" sx={{ py: { xs: 7, md: 9 } }}>
                <Box
                    sx={{
                        p: { xs: 4, md: 6 },
                        borderRadius: 4,
                        background:
                            "linear-gradient(120deg, #172B24 0%, #15803D 100%)",
                        color: "#fff",
                        textAlign: "center",
                    }}
                >
                    <Stack
                        spacing={2}
                        sx={{ maxWidth: 620, mx: "auto", alignItems: "center" }}
                    >
                        <Typography
                            variant="h4"
                            sx={{
                                fontWeight: 800,
                                fontSize: { xs: 24, md: 32 },
                            }}
                        >
                            Sẵn sàng cho kỳ nghỉ tiếp theo của bạn?
                        </Typography>

                        <Typography
                            sx={{
                                color: "rgba(255,255,255,0.85)",
                                fontSize: 15,
                                lineHeight: 1.6,
                            }}
                        >
                            Hàng trăm HomeStay đẹp với mức giá ưu đãi đang chờ bạn
                            khám phá ngay hôm nay.
                        </Typography>

                        <Button
                            variant="contained"
                            size="large"
                            onClick={() => navigate("/")}
                            sx={{
                                mt: 1,
                                bgcolor: "#fff",
                                color: "#15803D",
                                fontWeight: 750,
                                textTransform: "none",
                                px: 4,
                                py: 1.3,
                                borderRadius: 2.5,
                                "&:hover": {
                                    bgcolor: "#F0FDF4",
                                },
                            }}
                        >
                            Tìm HomeStay ngay
                        </Button>
                    </Stack>
                </Box>
            </Container>
        </Box>
    );
}

export default About;