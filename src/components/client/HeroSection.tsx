import {
  Box,
  Container,
  Typography,
  Chip,
  keyframes,
} from "@mui/material";
import { Leaf } from "lucide-react";

import SearchBox from "./SearchBox";
import TrustItems from "./TrustItems";
import heroImage from "../../assets/hero-homestay.jpg";

const fadeUp = keyframes`
  from {
    opacity: 0;
    transform: translateY(20px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
`;

const fadeDown = keyframes`
  from {
    opacity: 0;
    transform: translateY(-12px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
`;

function HeroSection() {
  return (
    /* Wrapper ngoài cùng tạo khoảng đệm phía dưới để chứa phần nhô ra của SearchBox */
    <Box sx={{ position: "relative", mb: { xs: 6, md: 10 } }}>
      {/* PHẦN HERO ẢNH NỀN */}
      <Box
        component="section"
        sx={{
          position: "relative",
          backgroundImage: `
            linear-gradient(
              180deg,
              rgba(6, 24, 18, 0.52) 0%,
              rgba(6, 24, 18, 0.45) 60%,
              rgba(6, 24, 18, 0.72) 100%
            ),
            url(${heroImage})
          `,
          backgroundSize: "cover",
          backgroundPosition: "center 45%",
          backgroundRepeat: "no-repeat",
          pt: { xs: 8, md: 11 },
          /* Chừa khoảng trống dưới đáy Hero để nhường chỗ cho SearchBox đè lên */
          pb: { xs: 14, md: 18 },
        }}
      >
        <Container maxWidth="lg" sx={{ position: "relative", zIndex: 2 }}>
          <Box
            sx={{
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              textAlign: "center",
            }}
          >
            {/* Badge */}
            <Chip
              icon={<Leaf size={14} />}
              label="KỲ NGHỈ THẢNH THƠI CÙNG STAYWISE"
              sx={{
                height: 36,
                px: 1.5,
                mb: 2.5,
                borderRadius: "999px",
                color: "#ECFDF5",
                bgcolor: "rgba(255, 255, 255, 0.14)",
                border: "1px solid rgba(255, 255, 255, 0.28)",
                backdropFilter: "blur(10px)",
                fontSize: 11,
                fontWeight: 700,
                letterSpacing: 1.4,
                "& .MuiChip-icon": {
                  color: "#6EE7B7",
                },
                animation: `${fadeDown} 0.7s ease-out both`,
              }}
            />

            {/* Tiêu đề chính */}
            <Typography
              component="h1"
              sx={{
                maxWidth: 850,
                fontSize: { xs: "2rem", sm: "2.85rem", md: "3.65rem" },
                fontWeight: 800,
                lineHeight: 1.16,
                letterSpacing: "-0.02em",
                color: "#FFFFFF",
                textShadow: "0 4px 20px rgba(0, 0, 0, 0.3)",
                animation: `${fadeUp} 0.8s ease-out both`,
              }}
            >
              Tìm Kiếm Chốn Dừng Chân Lý Tưởng
              <Box
                component="span"
                sx={{
                  display: "block",
                  mt: 0.75,
                  color: "#86EFAC",
                }}
              >
                Cho Chuyến Đi Của Bạn
              </Box>
            </Typography>

            {/* Mô tả phụ */}
            <Typography
              sx={{
                maxWidth: 600,
                mt: 2,
                mb: 3.5,
                color: "rgba(255, 255, 255, 0.9)",
                fontSize: { xs: "0.95rem", md: "1.05rem" },
                lineHeight: 1.65,
                textShadow: "0 2px 10px rgba(0, 0, 0, 0.35)",
                animation: `${fadeUp} 0.9s ease-out both`,
              }}
            >
              Khám phá những homestay ấm cúng, biệt thự nghỉ dưỡng và không gian
              tuyệt đẹp trên khắp Việt Nam cùng StayWise.
            </Typography>

            {/* Đưa TrustItems lên ngay dưới mô tả (trên nền tối chữ trắng sẽ rất nổi và sạch) */}
            <Box
              sx={{
                animation: `${fadeUp} 1s ease-out both`,
                "& *": {
                  color: "rgba(255, 255, 255, 0.92)",
                },
              }}
            >
              <TrustItems />
            </Box>
          </Box>
        </Container>
      </Box>

      {/* THANH TÌM KIẾM NỔI NẰM GIỮA RANH GIỚI HERO & NỀN TRẮNG */}
      <Container
        maxWidth="lg"
        sx={{
          position: "relative",
          zIndex: 10,
          /* Kéo thanh tìm kiếm trồi lên đè 50% vào Hero */
          mt: { xs: -9, md: -11 },
        }}
      >
        <Box
          sx={{
           position: "relative",
          zIndex: 10,
          mt: { xs: -9, md: -11 },
          px: { xs: 2, sm: 3 },
          width: "100%",
          display: "flex",
          justifyContent: "center",
          animation: `${fadeUp} 1.05s ease-out both`,
          }}
        >
          <SearchBox />
        </Box>
      </Container>
    </Box>
  );
}

export default HeroSection;