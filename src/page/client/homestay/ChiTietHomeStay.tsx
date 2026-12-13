import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import type { HomeStay } from "../../../types/homestay";
import { layThongTinHomeStay } from "../../../services/homestayService";
import {
    Box, Button, Chip, CircularProgress, Container, Dialog,
    Divider, IconButton, Paper, Stack, Typography,
} from "@mui/material";
import {
    ArrowLeft, CalendarCheck, CheckCircle2, ChevronLeft, ChevronRight,
    Image as ImageIcon, Mail, MapPin, Phone, Sparkles, UserRound, Wifi, X,
} from "lucide-react";
import KhuVucDanhGia from "../danhgia/KhuVucDanhGia";
import { useAuth } from "../../../context/AuthContext";

const green = "#15803D";
const cardSx = { p: { xs: 2.5, md: 3 }, borderRadius: 3.5, border: "1px solid #E2E8F0" };
const titleSx = { fontSize: { xs: 19, md: 21 }, fontWeight: 800, color: "#0F172A" };
const iconBoxSx = (bg = "#F0FDF4", color = green) => ({
    width: 42, height: 42, borderRadius: 2.5, bgcolor: bg, color,
    display: "grid", placeItems: "center", flexShrink: 0,
});

export default function ChiTietHomeStay() {
    const { id } = useParams<{ id: string }>();
    const navigate = useNavigate();
     const { nguoiDung } = useAuth();


    const [homeStay, setHomeStay] = useState<HomeStay | null>(null);
    const [loading, setLoading] = useState(true);
    const [lightboxIdx, setLightboxIdx] = useState<number | null>(null);
    const handleDatNgay = () => {
        if (!homeStay) return;
        const params = new URLSearchParams({
            maHomeStay: String(homeStay.id),
        });
        navigate(`/chon-phong?${params.toString()}`);
    };

    useEffect(() => {
        if (!id || !Number.isInteger(Number(id)) || Number(id) <= 0) return setLoading(false);
        layThongTinHomeStay(Number(id)).then(setHomeStay).catch(console.error).finally(() => setLoading(false));
    }, [id]);

    if (loading) return <Box sx={{ minHeight: "70vh", display: "grid", placeItems: "center" }}><CircularProgress sx={{ color: green }} /></Box>;

    if (!homeStay) {
        return (
            <Box sx={{ textAlign: "center", py: 14 }}>
                <Typography color="text.secondary" sx={{ mb: 2 }}>Không tìm thấy thông tin HomeStay.</Typography>
                <Button variant="outlined" startIcon={<ArrowLeft size={18} />} onClick={() => navigate(-1)} sx={{ color: green, borderColor: green, textTransform: "none" }}>
                    Quay lại
                </Button>
            </Box>
        );
    }

    const rawImgs = homeStay.danhSachHinhAnh ?? [];
    const mainImg = rawImgs.find((a) => a.laAnhDaiDien) || rawImgs[0];
    const images = mainImg ? [mainImg, ...rawImgs.filter((a) => a.duongDan !== mainImg.duongDan)] : [];
    const subImgs = images.slice(1, 5);

    const fullAddress = [homeStay.diaChi, homeStay.phuongXa, homeStay.tinhThanh].filter(Boolean).join(", ");
    const contacts = [
        { icon: <UserRound size={20} />, label: "Chủ HomeStay", value: homeStay.tenChuHomeStay },
        { icon: <Phone size={20} />, label: "Số điện thoại", value: homeStay.soDienThoai },
        { icon: <Mail size={20} />, label: "Email", value: homeStay.email },
    ];

    return (
        <Box sx={{ bgcolor: "#F8FAFC", minHeight: "100vh", py: { xs: 3, md: 5 } }}>
            <Container maxWidth="lg">
                <Button startIcon={<ArrowLeft size={18} />} onClick={() => navigate(-1)} sx={{ color: "#64748B", fontWeight: 600, textTransform: "none", mb: 2, px: 0 }}>
                    Quay lại
                </Button>

                {/* Header */}
                <Box sx={{ display: "flex", flexDirection: { xs: "column", sm: "row" }, justifyContent: "space-between", alignItems: { sm: "center" }, gap: 1, mb: 1 }}>
                    <Typography sx={{ fontSize: { xs: 25, md: 33 }, fontWeight: 800, color: "#0F172A" }}>
                        {homeStay.tenHomeStay}
                    </Typography>
                    {homeStay.tenTheLoaiHomeStay && (
                        <Chip label={homeStay.tenTheLoaiHomeStay} sx={{ bgcolor: "#DCFCE7", color: "#166534", fontWeight: 700, borderRadius: 2 }} />
                    )}
                </Box>

                <Box sx={{ display: "flex", flexDirection: "row", alignItems: "center", gap: 0.8, mb: 3.5 }}>
                    <MapPin size={17} color={green} />
                    <Typography sx={{ color: "#64748B", fontSize: 14.5 }}>{fullAddress || homeStay.diaChi}</Typography>
                </Box>

                {/* Thư viện ảnh Bento tự co giãn */}
                <Box sx={{
                    position: "relative", display: "grid", gap: 1.5, mb: 4.5, borderRadius: 4, overflow: "hidden",
                    gridTemplateColumns: { xs: "1fr", md: subImgs.length ? "1.65fr 1fr" : "1fr" },
                    height: { xs: 270, sm: 360, md: 430 }, bgcolor: "#E2E8F0",
                }}>
                    {images[0] ? (
                        <Box onClick={() => setLightboxIdx(0)} sx={{ height: "100%", cursor: "pointer", overflow: "hidden", "&:hover img": { transform: "scale(1.03)" } }}>
                            <Box component="img" src={images[0].duongDan} alt={homeStay.tenHomeStay} sx={{ width: "100%", height: "100%", objectFit: "cover", transition: "0.4s" }} />
                        </Box>
                    ) : (
                        <Stack sx={{ height: "100%", color: "#64748B", alignItems: "center", justifyContent: "center" }}>
                            <ImageIcon size={42} strokeWidth={1.5} />
                            <Typography sx={{ mt: 1 }}>Chưa có hình ảnh</Typography>
                        </Stack>
                    )}

                    {subImgs.length > 0 && (
                        <Box sx={{ display: { xs: "none", md: "grid" }, gap: 1.5, gridTemplateColumns: subImgs.length >= 2 ? "1fr 1fr" : "1fr", gridTemplateRows: subImgs.length >= 3 ? "1fr 1fr" : "1fr" }}>
                            {subImgs.map((img, i) => (
                                <Box key={img.id ?? i} onClick={() => setLightboxIdx(i + 1)} sx={{ height: "100%", cursor: "pointer", overflow: "hidden", "&:hover img": { transform: "scale(1.04)" } }}>
                                    <Box component="img" src={img.duongDan} alt={homeStay.tenHomeStay} sx={{ width: "100%", height: "100%", objectFit: "cover", transition: "0.4s" }} />
                                </Box>
                            ))}
                        </Box>
                    )}

                    {images.length > 1 && (
                        <Button size="small" startIcon={<ImageIcon size={16} />} onClick={() => setLightboxIdx(0)}
                            sx={{ position: "absolute", bottom: 16, right: 16, bgcolor: "rgba(255,255,255,0.92)", color: "#0F172A", fontWeight: 700, textTransform: "none", borderRadius: 2.5, "&:hover": { bgcolor: "#fff" } }}>
                            Xem tất cả {images.length} ảnh
                        </Button>
                    )}
                </Box>

                {/* Nội dung 2 cột */}
                <Box sx={{ display: "grid", gridTemplateColumns: { xs: "1fr", md: "1.75fr 1fr" }, gap: 3.5, alignItems: "start" }}>
                    <Stack spacing={3}>
                        <Paper elevation={0} sx={cardSx}>
                            <Typography sx={{ ...titleSx, mb: 1.5 }}>Giới thiệu chỗ nghỉ</Typography>
                            <Typography sx={{ color: "#334155", fontSize: 15, lineHeight: 1.85, whiteSpace: "pre-line" }}>
                                {homeStay.moTa || "Chưa có mô tả cho chỗ nghỉ này."}
                            </Typography>
                        </Paper>

                        <Paper elevation={0} sx={cardSx}>
                            <Stack direction="row" spacing={1.2} sx={{ alignItems: "center", mb: 2.5 }}>
                                <Box sx={iconBoxSx()}><Wifi size={20} /></Box>
                                <Typography sx={titleSx}>Tiện ích nổi bật</Typography>
                            </Stack>
                            {homeStay.tienIchHienThi?.length ? (
                                <Box sx={{ display: "grid", gridTemplateColumns: { xs: "1fr", sm: "1fr 1fr" }, gap: 1.6 }}>
                                    {homeStay.tienIchHienThi.map((item, i) => (
                                        <Stack key={i} direction="row" spacing={1.2} sx={{ alignItems: "center" }}>
                                            <CheckCircle2 size={18} color={green} />
                                            <Typography sx={{ color: "#334155", fontSize: 14.5, fontWeight: 500 }}>{item}</Typography>
                                        </Stack>
                                    ))}
                                </Box>
                            ) : <Typography color="text.secondary" sx={{ fontSize: 14 }}>Chưa có thông tin tiện ích.</Typography>}
                        </Paper>

                        <Paper elevation={0} sx={cardSx}>
                            <Stack direction="row" spacing={1.2} sx={{ alignItems: "center", mb: 2.5 }}>
                                <Box sx={iconBoxSx("#FEF3C7", "#D97706")}><Sparkles size={20} /></Box>
                                <Typography sx={titleSx}>Dịch vụ tại chỗ nghỉ</Typography>
                            </Stack>
                            {homeStay.dichVuHienThi?.length ? (
                                <Box sx={{ display: "flex", flexWrap: "wrap", gap: 1 }}>
                                    {homeStay.dichVuHienThi.map((item, i) => (
                                        <Chip key={i} label={item} sx={{ bgcolor: "#F8FAFC", border: "1px solid #E2E8F0", fontWeight: 600, borderRadius: 2 }} />
                                    ))}
                                </Box>
                            ) : <Typography color="text.secondary" sx={{ fontSize: 14 }}>Chưa có thông tin dịch vụ.</Typography>}
                        </Paper>

                        <Paper elevation={0} sx={cardSx}>
                            <KhuVucDanhGia
                                maHomeStay={homeStay.id}
                                daDangNhap={Boolean(nguoiDung)}
                            />
                        </Paper>
                    </Stack>

                    {/* Cột liên hệ */}
                    <Paper elevation={0} sx={{ ...cardSx, boxShadow: "0 10px 30px rgba(15, 23, 42, 0.05)", position: { md: "sticky" }, top: 96 }}>
                        <Box
                            sx={{
                                p: 2.2,
                                mb: 2.5,
                                borderRadius: 3,
                                background: "linear-gradient(135deg, #F0FDF4 0%, #ECFDF5 100%)",
                                border: "1px solid #BBF7D0",
                            }}
                        >
                            <Typography sx={{ fontSize: 16.5, fontWeight: 800, color: "#0F172A", mb: 0.5 }}>
                                Sẵn sàng cho kỳ nghỉ của bạn?
                            </Typography>
                            <Typography sx={{ fontSize: 13, color: "#475569", mb: 2 }}>
                                Chọn phòng phù hợp và nhận xác nhận đặt chỗ nhanh chóng.
                            </Typography>

                            <Button
                                fullWidth
                                variant="contained"
                                size="large"
                                startIcon={<CalendarCheck size={19} />}
                                onClick={handleDatNgay}
                                sx={{
                                    py: 1.4,
                                    borderRadius: 2.5,
                                    fontSize: 15,
                                    fontWeight: 700,
                                    textTransform: "none",
                                    background: "linear-gradient(135deg, #16A34A 0%, #15803D 100%)",
                                    boxShadow: "0 8px 20px -4px rgba(21, 128, 61, 0.35)",
                                    transition: "all 0.2s ease",
                                    "&:hover": {
                                        background: "linear-gradient(135deg, #15803D 0%, #166534 100%)",
                                        boxShadow: "0 12px 24px -4px rgba(21, 128, 61, 0.45)",
                                        transform: "translateY(-1px)",
                                    },
                                }}
                            >
                                Chọn Phòng
                            </Button>
                        </Box>
                        <Typography sx={{ ...titleSx, mb: 0.5 }}>Thông tin liên hệ</Typography>
                        <Typography sx={{ color: "#64748B", fontSize: 13.5, mb: 2.5 }}>Liên hệ trực tiếp chủ nhà để được hỗ trợ</Typography>

                        <Stack spacing={2.2}>
                            {contacts.map((c, i) => (
                                <Stack key={i} direction="row" spacing={1.8} sx={{ alignItems: "center" }}>
                                    <Box sx={iconBoxSx()}>{c.icon}</Box>
                                    <Box sx={{ minWidth: 0 }}>
                                        <Typography sx={{ fontSize: 12.5, color: "#64748B" }}>{c.label}</Typography>
                                        <Typography color="#0F172A" sx={{ fontSize: 14.5, fontWeight: 700, overflowWrap: "anywhere" }}>
                                            {c.value || "Chưa cập nhật"}
                                        </Typography>
                                    </Box>
                                </Stack>
                            ))}
                        </Stack>

                        <Divider sx={{ my: 2.5 }} />

                        <Box sx={{ bgcolor: "#F8FAFC", p: 2, borderRadius: 2.5 }}>
                            <Stack direction="row" spacing={1} sx={{ alignItems: "center", mb: 0.5 }}>
                                <MapPin size={17} color={green} />
                                <Typography sx={{ fontWeight: 700, color: "#0F172A", fontSize: 14 }}>Địa chỉ chi tiết</Typography>
                            </Stack>
                            <Typography sx={{ color: "#64748B", fontSize: 13.5, lineHeight: 1.7 }}>{fullAddress || "Chưa cập nhật"}</Typography>
                        </Box>


                    </Paper>




                </Box>
            </Container>

            <Dialog open={lightboxIdx !== null} onClose={() => setLightboxIdx(null)} maxWidth="lg" fullWidth slotProps={{ paper: { sx: { bgcolor: "#0F172A", borderRadius: 3 } } }}>
                {lightboxIdx !== null && (
                    <Box sx={{ position: "relative", textAlign: "center", p: 2 }}>
                        <IconButton onClick={() => setLightboxIdx(null)} sx={{ position: "absolute", top: 12, right: 12, color: "#fff", bgcolor: "rgba(255,255,255,0.15)" }}>
                            <X size={20} />
                        </IconButton>
                        <Box component="img" src={images[lightboxIdx]?.duongDan} sx={{ maxHeight: "78vh", maxWidth: "100%", objectFit: "contain", borderRadius: 2 }} />
                        {images.length > 1 && (
                            <Box sx={{ display: "flex", flexDirection: "row", justifyContent: "center", alignItems: "center", gap: 3, mt: 1.5, color: "#fff" }}>
                                <IconButton onClick={() => setLightboxIdx((lightboxIdx - 1 + images.length) % images.length)} sx={{ color: "#fff" }}><ChevronLeft /></IconButton>
                                <Typography sx={{ fontSize: 14 }}>{lightboxIdx + 1} / {images.length}</Typography>
                                <IconButton onClick={() => setLightboxIdx((lightboxIdx + 1) % images.length)} sx={{ color: "#fff" }}><ChevronRight /></IconButton>
                            </Box>
                        )}
                    </Box>
                )}
            </Dialog>
        </Box>
    );
}