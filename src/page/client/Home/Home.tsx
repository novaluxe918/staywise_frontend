import { useEffect, useRef, useState } from "react";
import {
  Box,
  Button,
  Chip,
  Container,
  Paper,
  Stack,
  Typography,
} from "@mui/material";
import {
  Sparkles,
  Trees,
  Waves,
  Laptop,
  Flame,
  PawPrint,
  ArrowRight,
} from "lucide-react";
import { useNavigate } from "react-router-dom";

import HeroSection from "../../../components/client/HeroSection";
import DiscoverSection from "../../../components/client/DiscoverSection";
import FeaturesSection from "../../../components/client/FeaturesSection";
import BecomeHostBanner from "../../../components/client/BecomeHostBanner";

// Danh sách các "Vibe" nghỉ dưỡng
const VIBES = [
  { id: "all", label: "Tất cả điểm đến", icon: <Sparkles size={16} /> },
  { id: "mountain", label: "Trốn phố lên rừng", icon: <Trees size={16} /> },
  { id: "beach", label: "Chạm sóng biển xanh", icon: <Waves size={16} /> },
  { id: "workation", label: "Workation chill", icon: <Laptop size={16} /> },
  { id: "group", label: "Tụ tập & BBQ", icon: <Flame size={16} /> },
  { id: "pet", label: "Thân thiện thú cưng", icon: <PawPrint size={16} /> },
];

function Home() {
  const navigate = useNavigate();

  const [visible, setVisible] = useState(false);
  // State lưu vibe đang chọn
  const [selectedVibe, setSelectedVibe] = useState<string>("all");
 
  const [bgColor, setBgColor] = useState<string>("#FFFFFF");

  const discoverRef = useRef<HTMLDivElement>(null);
  const featuresRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const discoverEl = discoverRef.current;
    const featuresEl = featuresRef.current;

  
    const revealObserver = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          revealObserver.disconnect();
        }
      },
      { threshold: 0.15 }
    );

    if (discoverEl) revealObserver.observe(discoverEl);

    // 2. Observer đổi màu nền trang nhẹ nhàng khi lướt tới FeaturesSection
    const bgObserver = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setBgColor("#F0FDF4"); // Xanh mint siêu nhạt
        } else {
          setBgColor("#FFFFFF");
        }
      },
      { threshold: 0.3 }
    );

    if (featuresEl) bgObserver.observe(featuresEl);

    return () => {
      revealObserver.disconnect();
      bgObserver.disconnect();
    };
  }, []);

  return (
    <Box
      sx={{
        bgcolor: bgColor,
        transition: "background-color 0.7s ease",
        overflow: "hidden",
      }}
    >
      {/* 1. Banner và thanh tìm kiếm chính */}
      <HeroSection />

      {/* 2. Dải chọn nhanh theo phong cách nghỉ dưỡng (Mood Filter) */}
      <Container maxWidth="lg" sx={{ mt: { xs: 4, md: 6 }, mb: 2 }}>
        <Stack
          direction="row"
          spacing={1.5}
          sx={{
            overflowX: "auto",
            pb: 1,
            justifyContent: { xs: "flex-start", md: "center" },
            "&::-webkit-scrollbar": { display: "none" },
          }}
        >
          {VIBES.map((vibe) => {
            const isActive = selectedVibe === vibe.id;
            return (
              <Chip
                key={vibe.id}
                icon={vibe.icon}
                label={vibe.label}
                onClick={() => setSelectedVibe(vibe.id)}
                sx={{
                  px: 1,
                  py: 2.3,
                  borderRadius: "999px",
                  fontWeight: 600,
                  fontSize: "0.875rem",
                  transition: "all 0.25s ease",
                  bgcolor: isActive ? "#0d9488" : "#F8FAFC",
                  color: isActive ? "#FFFFFF" : "#334155",
                  border: "1px solid",
                  borderColor: isActive ? "#0d9488" : "#E2E8F0",
                  "& .MuiChip-icon": {
                    color: isActive ? "#FFFFFF" : "#0d9488",
                  },
                  "&:hover": {
                    bgcolor: isActive ? "#00695c" : "#F0FDF4",
                    transform: "translateY(-2px)",
                  },
                }}
              />
            );
          })}
        </Stack>
      </Container>

      {/* 3. Khám phá homestay (kèm vệt sáng mờ trang trí phía sau) */}
      <Box sx={{ position: "relative" }}>
        <Box
          sx={{
            position: "absolute",
            top: -60,
            right: -100,
            width: 340,
            height: 340,
            borderRadius: "50%",
            background:
              "radial-gradient(circle, rgba(13,148,136,0.12) 0%, rgba(255,255,255,0) 70%)",
            pointerEvents: "none",
          }}
        />

        <Box ref={discoverRef} sx={{ position: "relative", zIndex: 1 }}>
          <DiscoverSection visible={visible} />
        </Box>
      </Box>

      {/* 4. Dải Banner điểm nhấn AI Dự đoán giá phòng */}
      <Container maxWidth="lg" sx={{ my: { xs: 5, md: 8 } }}>
        <Paper
          elevation={0}
          sx={{
            p: { xs: 3, md: 4.5 },
            borderRadius: 4,
            background: "linear-gradient(135deg, #00695c 0%, #0d9488 100%)",
            color: "#FFFFFF",
            display: "flex",
            flexDirection: { xs: "column", md: "row" },
            alignItems: { xs: "flex-start", md: "center" },
            justifyContent: "space-between",
            gap: 3,
            position: "relative",
            overflow: "hidden",
          }}
        >
          <Box sx={{ maxWidth: 620, zIndex: 1 }}>
            <Stack direction="row" spacing={1} sx={{ alignItems: "center", mb: 1 }}>
              <Sparkles size={18} color="#99F6E4" />
              <Typography
                variant="overline"
                sx={{ color: "#99F6E4", fontWeight: 700, letterSpacing: 1.2 }}
              >
                CÔNG CỤ THÔNG MINH
              </Typography>
            </Stack>
            <Typography variant="h5" sx={{ fontWeight: 700 }} gutterBottom>
              Chưa biết mức giá nào là hợp lý cho chuyến đi?
            </Typography>
            <Typography variant="body2" sx={{ color: "#E2E8F0", lineHeight: 1.6 }}>
              Thử ngay tính năng ước tính giá phòng tự động dựa trên khu vực, sức chứa
              và tiện nghi để lên ngân sách chuẩn xác trước khi đặt.
            </Typography>
          </Box>

          <Button
            variant="contained"
            endIcon={<ArrowRight size={18} />}
            onClick={() => navigate("/du-doan-gia")}
            sx={{
              bgcolor: "#FFFFFF",
              color: "#00695c",
              fontWeight: 700,
              px: 3,
              py: 1.5,
              borderRadius: 2.5,
              textTransform: "none",
              whiteSpace: "nowrap",
              boxShadow: "0 10px 25px rgba(0,0,0,0.12)",
              "&:hover": {
                bgcolor: "#F0FDF4",
                transform: "translateY(-2px)",
              },
              transition: "all 0.2s ease",
            }}
          >
            Thử dự đoán giá ngay
          </Button>
        </Paper>
      </Container>

      {/* 5. Tính năng nổi bật */}
      <Box ref={featuresRef}>
        <FeaturesSection />
      </Box>

      {/* 6. Banner trở thành chủ nhà */}
      <BecomeHostBanner />
    </Box>
  );
}

export default Home;