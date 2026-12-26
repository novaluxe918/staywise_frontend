import { useEffect, useState } from "react";
import {
  Box,
  Container,
  Grid,
  Pagination,
  Skeleton,
  Stack,
  Typography,
} from "@mui/material";
import { Tag } from "lucide-react";
import { getDanhSachHomeStayUuDai } from "../../../services/khuyenMaiPhongService";
import type { HomeStayUuDai } from "../../../types/khuyenMai";
import type { HomeStay } from "../../../types/homestay";
import HomeStayCard from "../card/HomeStayCard";


function UuDai() {
  const [danhSachUuDai, setDanhSachUuDai] = useState<HomeStayUuDai[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [trang, setTrang] = useState<number>(1); 
  const [tongTrang, setTongTrang] = useState<number>(0);
  const [tongSoLuong, setTongSoLuong] = useState<number>(0);

  const KICH_THUOC = 12;

  useEffect(() => {
    const fetchHomeStayUuDai = async () => {
      try {
        setLoading(true);

        const res = await getDanhSachHomeStayUuDai(trang - 1, KICH_THUOC);
        setDanhSachUuDai(res.content || []);
        const duLieuTrang = res as unknown as {
          totalPages?: number;
          tongTrang?: number;
          tongSoTrang?: number;
        };
        setTongTrang(
          duLieuTrang.totalPages ?? duLieuTrang.tongTrang ?? duLieuTrang.tongSoTrang ?? 0
        );
        const duLieuTongSoLuong = res as unknown as {
          totalElements?: number;
          tongSoLuong?: number;
          tongSoPhanTu?: number;
        };
        setTongSoLuong(
          duLieuTongSoLuong.totalElements ??
            duLieuTongSoLuong.tongSoLuong ??
            duLieuTongSoLuong.tongSoPhanTu ??
            0
        );
      } catch (error) {
        console.error("Lỗi khi tải danh sách homestay ưu đãi:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchHomeStayUuDai();
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [trang]);

  const mapToHomeStay = (item: HomeStayUuDai): HomeStay =>
    ({
      id: item.id,
      tenHomeStay: item.tenHomeStay,
      diaChi: item.diaChi,
      tinhThanh: item.tinhThanh,
      phuongXa: item.phuongXa,
      tenTheLoaiHomeStay: `Ưu đãi: ${item.tenPhong}`,
      giaThapNhat: item.giaSauGiamUuDai,
      danhSachHinhAnh: item.anhDaiDien
        ? [{ id: 0, duongDan: item.anhDaiDien, laAnhDaiDien: true }]
        : [],
    } as HomeStay);

  return (
    <Box sx={{ bgcolor: "#F8FAFC", minHeight: "80vh", py: 5 }}>
      <Container maxWidth="xl">
        {/* Header của trang Ưu đãi */}
        <Stack spacing={1} sx={{ mb: 4 }}>
          <Stack direction="row" spacing={1} sx={{ alignItems: "center" }}>
            <Box
              sx={{
                p: 1,
                borderRadius: 2,
                bgcolor: "#DCFCE7",
                color: "#15803D",
                display: "flex",
              }}
            >
              <Tag size={22} />
            </Box>
            <Typography variant="h4" sx={{ fontWeight: 800, color: "#172B24" }}>
              Ưu đãi Homestay hấp dẫn
            </Typography>
          </Stack>

          <Typography sx={{ color: "#64748B", fontSize: 15 }}>
            {loading
              ? "Đang tìm kiếm các chương trình giảm giá tốt nhất..."
              : `Tìm thấy ${tongSoLuong} homestay đang có chương trình giảm giá trực tiếp`}
          </Typography>
        </Stack>

        {/* Danh sách Card */}
        {loading ? (
          <Grid container spacing={3}>
            {Array.from({ length: 8 }).map((_, idx) => (
              <Grid key={idx} size={{ xs: 12, sm: 6, md: 4, lg: 3 }}>
                <Skeleton
                  variant="rectangular"
                  height={320}
                  sx={{ borderRadius: 3 }}
                />
              </Grid>
            ))}
          </Grid>
        ) : danhSachUuDai.length === 0 ? (
          <Box
            sx={{
              textAlign: "center",
              py: 10,
              bgcolor: "#fff",
              borderRadius: 3,
              border: "1px dashed #CBD5E1",
            }}
          >
            <Typography variant="h6" sx={{ fontWeight: 700, color: "#334155" }}>
              Hiện chưa có chương trình ưu đãi nào
            </Typography>
            <Typography sx={{ color: "#64748B", mt: 0.5 }}>
              Vui lòng quay lại sau để săn các deal giảm giá mới nhất từ StayWise!
            </Typography>
          </Box>
        ) : (
          <>
            <Grid container spacing={3}>
              {danhSachUuDai.map((item) => (
                <Grid key={item.id} size={{ xs: 12, sm: 6, md: 4, lg: 3 }}>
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

            {/* Phân trang */}
            {tongTrang > 1 && (
              <Box sx={{ mt: 5, display: "flex", justifyContent: "center" }}>
                <Pagination
                  count={tongTrang}
                  page={trang}
                  onChange={(_, value) => setTrang(value)}
                  color="primary"
                  shape="rounded"
                  sx={{
                    "& .Mui-selected": {
                      bgcolor: "#15803D !important",
                      color: "#fff",
                    },
                  }}
                />
              </Box>
            )}
          </>
        )}
      </Container>
    </Box>
  );
}

export default UuDai;