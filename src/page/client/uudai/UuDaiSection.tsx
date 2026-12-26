
import { useEffect, useState } from "react";
import {
  Box,
  Button,
  Container,
  Grid,
  Skeleton,
  Typography,
} from "@mui/material";
import { Tag, ArrowRight } from "lucide-react";
import { useNavigate } from "react-router-dom";

import type { HomeStayUuDai } from "../../../types/khuyenMai";
import { getDanhSachHomeStayUuDai } from "../../../services/khuyenMaiPhongService";
import type { HomeStay } from "../../../types/homestay";
import HomeStayCard from "../card/HomeStayCard";

function UuDaiSection() {
  const navigate = useNavigate();

  const [danhSachUuDai, setDanhSachUuDai] = useState<HomeStayUuDai[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchUuDai = async () => {
      try {
        setLoading(true);

        const res = await getDanhSachHomeStayUuDai(0, 4);
        setDanhSachUuDai(res.content || []);
      } catch (error) {
        console.error("Lỗi tải danh sách HomeStay ưu đãi:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchUuDai();
  }, []);

  const mapToHomeStay = (item: HomeStayUuDai): HomeStay =>
    ({
      id: item.id,
      tenHomeStay: item.tenHomeStay,
      diaChi: item.diaChi,
       phuongXa: item.phuongXa,
    tinhThanh: item.tinhThanh,
      tenTheLoaiHomeStay: `Ưu đãi: ${item.tenPhong}`,
      giaThapNhat: item.giaSauGiamUuDai,
      danhSachHinhAnh: item.anhDaiDien
        ? [
            {
              id: 0,
              duongDan: item.anhDaiDien,
              laAnhDaiDien: true,
            },
          ]
        : [],
    } as HomeStay);

  if (!loading && danhSachUuDai.length === 0) {
    return null;
  }

  return (
    <Box
      sx={{
        bgcolor: "#FFFFFF",
        py: { xs: 3, md: 4 },
      }}
    >
      <Container maxWidth="lg">
        {/* Header */}
        <Box
          sx={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            gap: 2,
            mb: 2.5,
          }}
        >
          <Box>
            <Box
              sx={{
                display: "flex",
                alignItems: "center",
                gap: 1,
              }}
            >
              <Box
                sx={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  color: "#15803D",
                }}
              >
                <Tag size={21} />
              </Box>

              <Typography
                variant="h5"
                sx={{
                  fontWeight: 800,
                  color: "#172B24",
                  fontSize: { xs: 19, md: 24 },
                }}
              >
                Homestay đang ưu đãi
              </Typography>
            </Box>

            <Typography
              sx={{
                color: "#64748B",
                mt: 0.5,
                fontSize: { xs: 12, md: 13 },
              }}
            >
              Những lựa chọn nghỉ dưỡng với mức giá hấp dẫn.
            </Typography>
          </Box>

          <Button
            onClick={() => navigate("/uu-dai")}
            endIcon={<ArrowRight size={16} />}
            sx={{
              color: "#15803D",
              fontWeight: 700,
              textTransform: "none",
              whiteSpace: "nowrap",
              fontSize: { xs: 12, md: 13 },
              minWidth: "auto",
              px: 1,
              "&:hover": {
                bgcolor: "#F0FDF4",
              },
            }}
          >
            Xem tất cả
          </Button>
        </Box>

        {/* Danh sách HomeStay */}
        <Grid container spacing={2}>
          {loading
            ? Array.from({ length: 4 }).map((_, index) => (
                <Grid
                  key={index}
                  size={{ xs: 12, sm: 6, md: 3 }}
                >
                  <Skeleton
                    variant="rectangular"
                    height={280}
                    sx={{ borderRadius: 3 }}
                  />
                </Grid>
              ))
            : danhSachUuDai.map((item) => (
                <Grid
                  key={item.maPhong}
                  size={{ xs: 12, sm: 6, md: 3 }}
                >
                  <HomeStayCard
                    homeStay={mapToHomeStay(item)}
                    giaThapNhat={item.giaSauGiamUuDai}
                    giaGoc={item.giaGocUuDai}
                    phanTramTietKiem={item.phanTramTietKiem}
                    variant="vertical"
                  />
                </Grid>
              ))}
        </Grid>
      </Container>
    </Box>
  );
}

export default UuDaiSection;
