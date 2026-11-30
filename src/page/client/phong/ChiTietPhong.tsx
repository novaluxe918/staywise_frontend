import React, { useEffect, useMemo, useState } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import {
    Box,
    Container,
    Typography,
    Paper,
    Stack,
    TextField,
    Button,
    Chip,
    Divider,
    InputAdornment,
    CircularProgress,
    Dialog,
    DialogTitle,
    DialogContent,
    DialogActions,
    IconButton,
} from "@mui/material";
import {
    Calendar,
    Users,
    Search,
    BedDouble,
    Maximize2,
    CheckCircle2,
    ShieldCheck,
    ArrowLeft,
    Clock,
    Sparkles,
    Check,
    Plus,
    X,
} from "lucide-react";
import { danhSachLoaiPhong, type Phong } from "../../../types/phong";
import { showAllPhong } from "../../../services/phongService";
import { toast } from "../../../utils/toast";
import { saveDatPhong } from "../../../services/datPhongService";

export default function ChiTietPhong() {
    const [searchParams, setSearchParams] = useSearchParams();
    const navigate = useNavigate();

    const maHomeStay = Number(searchParams.get("maHomeStay")) || undefined;
    const homNay = new Date().toISOString().split("T")[0];
    const ngayMai = new Date(Date.now() + 86400000).toISOString().split("T")[0];

    const [checkIn, setCheckIn] = useState(searchParams.get("checkIn") || homNay);
    const [checkOut, setCheckOut] = useState(searchParams.get("checkOut") || ngayMai);
    const [nguoiLon, setNguoiLon] = useState(Number(searchParams.get("nguoiLon")) || 2);
    const [treEm, setTreEm] = useState(Number(searchParams.get("treEm")) || 0);

    const [danhSachPhong, setDanhSachPhong] = useState<Phong[]>([]);
    const [loading, setLoading] = useState(false);

    const [phongDaChonIds, setPhongDaChonIds] = useState<number[]>([]);

    // State cho Modal xác nhận đặt phòng
    const [openXacNhan, setOpenXacNhan] = useState(false);
    const [ghiChu, setGhiChu] = useState("");
    const [submitting, setSubmitting] = useState(false);

    const taiDanhSachPhong = async () => {
        if (!maHomeStay) return;
        try {
            setLoading(true);
            const res = await showAllPhong(0, 50, maHomeStay);
            setDanhSachPhong(res.content ?? []);
        } catch (error) {
            console.error("Lỗi tải danh sách phòng:", error);
            toast.error("Không thể tải danh sách phòng!");
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        taiDanhSachPhong();
    }, [maHomeStay]);

    const handleThayDoiTimKiem = () => {
        const params: Record<string, string> = {
            checkIn,
            checkOut,
            nguoiLon: String(nguoiLon),
            treEm: String(treEm),
        };
        if (maHomeStay) params.maHomeStay = String(maHomeStay);
        setSearchParams(params);
        taiDanhSachPhong();
    };

    const layNhanLoaiPhong = (loaiPhong: Phong["loaiPhong"]) =>
        danhSachLoaiPhong.find((item) => item.value === loaiPhong)?.label ?? loaiPhong;

    const laySoNguoi = (phong: Phong, loai: "NGUOI_LON" | "TRE_EM") =>
        phong.danhSachSoNguoi?.find((item) => item.theLoaiNguoi === loai)?.soLuong ?? 0;

    const toggleChonPhong = (phongId: number) => {
        setPhongDaChonIds((prev) =>
            prev.includes(phongId)
                ? prev.filter((id) => id !== phongId)
                : [...prev, phongId]
        );
    };

    const danhSachPhongDaChon = useMemo(
        () => danhSachPhong.filter((p) => phongDaChonIds.includes(p.id)),
        [danhSachPhong, phongDaChonIds]
    );

    const handleMoXacNhan = () => {
        if (phongDaChonIds.length === 0) {
            toast.warning("Vui lòng chọn ít nhất 1 phòng trước khi đặt chỗ!");
            return;
        }
        if (!checkIn || !checkOut || checkOut <= checkIn) {
            toast.warning("Ngày trả phòng phải sau ngày nhận phòng!");
            return;
        }
        setOpenXacNhan(true);
    };

    const handleGuiDatPhong = async () => {
        try {
            setSubmitting(true);
            await saveDatPhong({
                danhSachMaPhong: phongDaChonIds,
                ngayNhanPhong: `${checkIn}T14:00:00`,
                ngayTraPhong: `${checkOut}T12:00:00`,
                tongTien: 0,
                ghiChu: ghiChu.trim(),
                danhSachSoNguoi: [
                    { theLoaiNguoi: "NGUOI_LON", soLuong: nguoiLon },
                    { theLoaiNguoi: "TRE_EM", soLuong: treEm },
                ],
            });

            toast.success("Đặt phòng thành công! Vui lòng chờ chủ nhà xác nhận.");
            setOpenXacNhan(false);
            setPhongDaChonIds([]);
            setGhiChu("");
        } catch (error: any) {
            console.error("Lỗi đặt phòng:", error);
            if (error.response?.status === 401 || error.response?.status === 403) {
                toast.error("Vui lòng đăng nhập để thực hiện đặt phòng!");
            } else {
                toast.error(error.response?.data?.message || "Đặt phòng thất bại!");
            }
        } finally {
            setSubmitting(false);
        }
    };

    return (
        <Box sx={{ bgcolor: "#F8FAFC", minHeight: "100vh", py: 4 }}>
            <Container maxWidth="xl">
                {/* HEADER */}
                <Stack
                    direction={{ xs: "column", sm: "row" }}
                    spacing={1}
                    sx={{
                        mb: 3,
                        justifyContent: "space-between",
                        alignItems: { xs: "flex-start", sm: "center" },
                    }}
                >
                    <Box>
                        <Button
                            startIcon={<ArrowLeft size={16} />}
                            onClick={() => navigate(-1)}
                            sx={{
                                textTransform: "none",
                                color: "#00695c",
                                fontWeight: 600,
                                p: 0,
                                mb: 0.5,
                                "&:hover": { bgcolor: "transparent", textDecoration: "underline" },
                            }}
                        >
                            Quay lại chi tiết homestay
                        </Button>
                        <Typography sx={{ fontSize: 26, fontWeight: 800, color: "#0F172A" }}>
                            Chọn phòng lưu trú
                        </Typography>
                    </Box>

                    <Chip
                        icon={<ShieldCheck size={16} color="#00695c" />}
                        label="Đặt phòng trực tiếp • Không phí ẩn"
                        sx={{
                            bgcolor: "#E6F4F1",
                            color: "#00695c",
                            fontWeight: 700,
                            px: 1,
                            borderRadius: 2,
                        }}
                    />
                </Stack>

                {/* THANH TÌM KIẾM */}
                <Paper
                    elevation={0}
                    sx={{
                        p: 1.5,
                        mb: 3.5,
                        borderRadius: 3,
                        border: "1.5px solid #CBD5E1",
                        bgcolor: "#FFFFFF",
                        boxShadow: "0 4px 20px -2px rgba(15, 23, 42, 0.05)",
                    }}
                >
                    <Stack direction={{ xs: "column", md: "row" }} spacing={1.5} sx={{ alignItems: "stretch" }}>
                        <TextField
                            label="Ngày nhận phòng"
                            type="date"
                            size="small"
                            fullWidth
                            value={checkIn}
                            onChange={(e) => setCheckIn(e.target.value)}
                            slotProps={{
                                inputLabel: { shrink: true },
                                input: {
                                    startAdornment: (
                                        <InputAdornment position="start">
                                            <Calendar size={17} color="#0d9488" />
                                        </InputAdornment>
                                    ),
                                },
                            }}
                        />

                        <TextField
                            label="Ngày trả phòng"
                            type="date"
                            size="small"
                            fullWidth
                            value={checkOut}
                            onChange={(e) => setCheckOut(e.target.value)}
                            slotProps={{
                                inputLabel: { shrink: true },
                                input: {
                                    startAdornment: (
                                        <InputAdornment position="start">
                                            <Calendar size={17} color="#0d9488" />
                                        </InputAdornment>
                                    ),
                                },
                            }}
                        />

                        <TextField
                            label="Người lớn"
                            type="number"
                            size="small"
                            sx={{ minWidth: { md: 150 } }}
                            value={nguoiLon}
                            onChange={(e) => setNguoiLon(Math.max(1, Number(e.target.value)))}
                            slotProps={{
                                htmlInput: { min: 1 },
                                input: {
                                    startAdornment: (
                                        <InputAdornment position="start">
                                            <Users size={17} color="#0d9488" />
                                        </InputAdornment>
                                    ),
                                },
                            }}
                        />

                        <TextField
                            label="Trẻ em"
                            type="number"
                            size="small"
                            sx={{ minWidth: { md: 140 } }}
                            value={treEm}
                            onChange={(e) => setTreEm(Math.max(0, Number(e.target.value)))}
                            slotProps={{ htmlInput: { min: 0 } }}
                        />

                        <Button
                            variant="contained"
                            startIcon={<Search size={18} />}
                            onClick={handleThayDoiTimKiem}
                            sx={{
                                px: 3.5,
                                borderRadius: 2,
                                fontWeight: 700,
                                textTransform: "none",
                                whiteSpace: "nowrap",
                                bgcolor: "#00695c",
                                "&:hover": { bgcolor: "#004d40" },
                            }}
                        >
                            Cập nhật
                        </Button>
                    </Stack>
                </Paper>

                {/* NỘI DUNG CHÍNH */}
                {loading ? (
                    <Box sx={{ display: "flex", justifyContent: "center", py: 10 }}>
                        <CircularProgress sx={{ color: "#00695c" }} />
                    </Box>
                ) : (
                    <Box
                        sx={{
                            display: "grid",
                            gridTemplateColumns: { xs: "1fr", lg: "1fr 330px" },
                            gap: 3,
                            alignItems: "start",
                        }}
                    >
                        {/* CỘT TRÁI: BẢNG PHÒNG */}
                        <Paper
                            elevation={0}
                            sx={{
                                borderRadius: 3,
                                border: "1px solid #E2E8F0",
                                overflow: "hidden",
                                bgcolor: "#FFFFFF",
                            }}
                        >
                            <Box
                                sx={{
                                    display: { xs: "none", md: "grid" },
                                    gridTemplateColumns: "2.4fr 1.6fr 1fr",
                                    bgcolor: "#0a1526",
                                    color: "#FFFFFF",
                                    px: 2.5,
                                    py: 1.8,
                                    fontWeight: 700,
                                    fontSize: 13.5,
                                }}
                            >
                                <Box>Thông tin phòng & Tiện nghi</Box>
                                <Box>Chính sách lưu trú</Box>
                                <Box sx={{ textAlign: "center" }}>Chọn phòng</Box>
                            </Box>

                            {danhSachPhong.length === 0 ? (
                                <Box sx={{ py: 7, px: 3, textAlign: "center" }}>
                                    <Typography sx={{ fontWeight: 600, color: "#334155", mb: 0.5 }}>
                                        Chưa có phòng nào khả dụng
                                    </Typography>
                                    <Typography sx={{ fontSize: 13, color: "text.secondary" }}>
                                        {!maHomeStay
                                            ? "Thiếu mã homestay trên đường dẫn (maHomeStay)."
                                            : "Homestay này hiện chưa đăng thông tin phòng."}
                                    </Typography>
                                </Box>
                            ) : (
                                danhSachPhong.map((phong, idx) => {
                                    const soNguoiLonPhong = laySoNguoi(phong, "NGUOI_LON");
                                    const soTreEmPhong = laySoNguoi(phong, "TRE_EM");
                                    const daChon = phongDaChonIds.includes(phong.id);

                                    return (
                                        <Box
                                            key={phong.id}
                                            sx={{
                                                borderTop: idx > 0 ? "1px solid #E2E8F0" : "none",
                                                display: "grid",
                                                gridTemplateColumns: {
                                                    xs: "1fr",
                                                    md: "2.4fr 1.6fr 1fr",
                                                },
                                                bgcolor: daChon ? "#F0FDF4" : "transparent",
                                                transition: "0.2s",
                                            }}
                                        >
                                            {/* CỘT 1: CHI TIẾT PHÒNG */}
                                            <Box
                                                sx={{
                                                    p: 2.5,
                                                    borderRight: { md: "1px solid #E2E8F0" },
                                                }}
                                            >
                                                <Stack
                                                    direction="row"
                                                    spacing={1}
                                                    sx={{ mb: 1, alignItems: "center", flexWrap: "wrap" }}
                                                >
                                                    <Chip
                                                        label={layNhanLoaiPhong(phong.loaiPhong)}
                                                        size="small"
                                                        sx={{
                                                            bgcolor: "#E6F4F1",
                                                            color: "#00695c",
                                                            fontWeight: 700,
                                                            fontSize: 11.5,
                                                        }}
                                                    />
                                                    <Chip
                                                        icon={<Maximize2 size={12} />}
                                                        label={`${phong.dienTich} m²`}
                                                        size="small"
                                                        variant="outlined"
                                                        sx={{ fontSize: 11.5 }}
                                                    />
                                                </Stack>

                                                <Typography
                                                    sx={{
                                                        fontSize: 17.5,
                                                        fontWeight: 700,
                                                        color: "#00695c",
                                                        mb: 0.6,
                                                    }}
                                                >
                                                    {phong.tenPhong}
                                                </Typography>

                                                {phong.moTa && (
                                                    <Typography
                                                        sx={{
                                                            fontSize: 13,
                                                            color: "text.secondary",
                                                            mb: 1.5,
                                                            lineHeight: 1.5,
                                                        }}
                                                    >
                                                        {phong.moTa}
                                                    </Typography>
                                                )}

                                                <Stack spacing={0.8} sx={{ mb: 2 }}>
                                                    <Stack direction="row" spacing={1} sx={{ alignItems: "center" }}>
                                                        <Users size={15} color="#475569" />
                                                        <Typography sx={{ fontSize: 13, color: "#334155" }}>
                                                            Sức chứa:{" "}
                                                            <b>{soNguoiLonPhong} người lớn</b>
                                                            {soTreEmPhong > 0 &&
                                                                ` • ${soTreEmPhong} trẻ em`}
                                                        </Typography>
                                                    </Stack>

                                                    <Stack direction="row" spacing={1} sx={{ alignItems: "center" }}>
                                                        <BedDouble size={15} color="#475569" />
                                                        <Typography sx={{ fontSize: 13, color: "#334155" }}>
                                                            {phong.danhSachGiuong?.length
                                                                ? phong.danhSachGiuong
                                                                    .map(
                                                                        (g) =>
                                                                            `${g.soLuong} × ${g.tenGiuong}`
                                                                    )
                                                                    .join(", ")
                                                                : "Chưa cập nhật giường"}
                                                        </Typography>
                                                    </Stack>
                                                </Stack>

                                                {/* TIỆN NGHI */}
                                                {phong.danhSachTienIch &&
                                                    phong.danhSachTienIch.length > 0 && (
                                                        <Stack
                                                            direction="row"
                                                            spacing={0.8}
                                                            useFlexGap
                                                            sx={{ flexWrap: "wrap" }}
                                                        >
                                                            {phong.danhSachTienIch.map((ti) => (
                                                                <Chip
                                                                    key={ti.id}
                                                                    label={ti.tenTienIch}
                                                                    size="small"
                                                                    sx={{
                                                                        fontSize: 11.5,
                                                                        borderRadius: 1.5,
                                                                        bgcolor: "#F1F5F9",
                                                                        color: "#334155",
                                                                    }}
                                                                />
                                                            ))}
                                                        </Stack>
                                                    )}
                                            </Box>

                                            {/* CỘT 2: CHÍNH SÁCH LƯU TRÚ */}
                                            <Box
                                                sx={{
                                                    p: 2.5,
                                                    borderRight: { md: "1px solid #E2E8F0" },
                                                    display: "flex",
                                                    flexDirection: "column",
                                                    justifyContent: "center",
                                                }}
                                            >
                                                <Stack spacing={1.2}>
                                                    <Stack direction="row" spacing={0.8} sx={{ alignItems: "center" }}>
                                                        <CheckCircle2 size={15} color="#16A34A" />
                                                        <Typography sx={{ fontSize: 13, color: "#15803D", fontWeight: 600 }}>
                                                            Xác nhận đặt phòng nhanh chóng
                                                        </Typography>
                                                    </Stack>
                                                    <Stack direction="row" spacing={0.8} sx={{ alignItems: "center" }}>
                                                        <Clock size={15} color="#475569" />
                                                        <Typography sx={{ fontSize: 12.5, color: "text.secondary" }}>
                                                            Nhận phòng: 14:00 • Trả phòng: 12:00
                                                        </Typography>
                                                    </Stack>
                                                    <Stack direction="row" spacing={0.8} sx={{ alignItems: "center" }}>
                                                        <Sparkles size={15} color="#0d9488" />
                                                        <Typography sx={{ fontSize: 12.5, color: "text.secondary" }}>
                                                            Hỗ trợ yêu cầu đặc biệt khi nhận phòng
                                                        </Typography>
                                                    </Stack>
                                                </Stack>
                                            </Box>

                                            {/* CỘT 3: NÚT CHỌN PHÒNG */}
                                            <Box
                                                sx={{
                                                    p: 2.5,
                                                    display: "flex",
                                                    alignItems: "center",
                                                    justifyContent: { xs: "flex-start", md: "center" },
                                                }}
                                            >
                                                <Button
                                                    variant={daChon ? "contained" : "outlined"}
                                                    startIcon={
                                                        daChon ? <Check size={16} /> : <Plus size={16} />
                                                    }
                                                    onClick={() => toggleChonPhong(phong.id)}
                                                    sx={{
                                                        borderRadius: 2,
                                                        px: 2.5,
                                                        py: 1,
                                                        fontWeight: 700,
                                                        textTransform: "none",
                                                        ...(daChon
                                                            ? {
                                                                bgcolor: "#16A34A",
                                                                "&:hover": { bgcolor: "#15803D" },
                                                            }
                                                            : {
                                                                borderColor: "#00695c",
                                                                color: "#00695c",
                                                                "&:hover": {
                                                                    borderColor: "#004d40",
                                                                    bgcolor: "#E6F4F1",
                                                                },
                                                            }),
                                                    }}
                                                >
                                                    {daChon ? "Đã chọn" : "Chọn phòng"}
                                                </Button>
                                            </Box>
                                        </Box>
                                    );
                                })
                            )}
                        </Paper>

                        {/* CỘT PHẢI: TÓM TẮT ĐẶT PHÒNG */}
                        <Paper
                            elevation={0}
                            sx={{
                                p: 2.5,
                                borderRadius: 3,
                                border: "1px solid #E2E8F0",
                                bgcolor: "#FFFFFF",
                                position: { lg: "sticky" },
                                top: 24,
                                boxShadow: "0 10px 25px -5px rgba(15, 23, 42, 0.06)",
                            }}
                        >
                            <Typography sx={{ fontWeight: 700, fontSize: 16, mb: 1.5, color: "#0F172A" }}>
                                Tóm tắt đặt phòng
                            </Typography>

                            <Box
                                sx={{
                                    p: 1.2,
                                    mb: 2,
                                    borderRadius: 2,
                                    bgcolor: "#F8FAFC",
                                    border: "1px solid #E2E8F0",
                                }}
                            >
                                <Typography sx={{ fontSize: 12.5, color: "text.secondary" }}>
                                    Thời gian lưu trú
                                </Typography>
                                <Typography sx={{ fontSize: 13, fontWeight: 700, color: "#0F172A" }}>
                                    {checkIn} → {checkOut}
                                </Typography>
                                <Typography sx={{ fontSize: 12.5, color: "#475569", mt: 0.3 }}>
                                    {nguoiLon} người lớn{treEm > 0 ? ` • ${treEm} trẻ em` : ""}
                                </Typography>
                            </Box>

                            {danhSachPhongDaChon.length === 0 ? (
                                <Typography sx={{ fontSize: 13, color: "text.secondary", mb: 2 }}>
                                    Bấm "Chọn phòng" ở bảng bên trái để tiếp tục đặt chỗ.
                                </Typography>
                            ) : (
                                <Stack spacing={1} sx={{ mb: 2 }}>
                                    {danhSachPhongDaChon.map((p) => (
                                        <Box
                                            key={p.id}
                                            sx={{
                                                p: 1.2,
                                                borderRadius: 2,
                                                bgcolor: "#F0FDF4",
                                                border: "1px solid #BBF7D0",
                                            }}
                                        >
                                            <Typography sx={{ fontSize: 13, fontWeight: 700, color: "#15803D" }}>
                                                {p.tenPhong}
                                            </Typography>
                                            <Typography sx={{ fontSize: 12, color: "#475569" }}>
                                                {layNhanLoaiPhong(p.loaiPhong)} • {p.dienTich} m²
                                            </Typography>
                                        </Box>
                                    ))}

                                    <Divider sx={{ my: 1 }} />

                                    <Stack
                                        direction="row"
                                        sx={{ justifyContent: "space-between", alignItems: "center" }}
                                    >
                                        <Typography sx={{ fontSize: 13.5, fontWeight: 600 }}>
                                            Số phòng đã chọn:
                                        </Typography>
                                        <Typography sx={{ fontSize: 16, fontWeight: 800, color: "#00695c" }}>
                                            {danhSachPhongDaChon.length} phòng
                                        </Typography>
                                    </Stack>
                                </Stack>
                            )}

                            <Button
                                fullWidth
                                variant="contained"
                                size="large"
                                onClick={handleMoXacNhan}
                                sx={{
                                    py: 1.4,
                                    borderRadius: 2.5,
                                    fontSize: 15,
                                    fontWeight: 700,
                                    textTransform: "none",
                                    background: "linear-gradient(135deg, #16A34A 0%, #15803D 100%)",
                                    boxShadow: "0 8px 20px -4px rgba(21, 128, 61, 0.35)",
                                    "&:hover": {
                                        background: "linear-gradient(135deg, #15803D 0%, #166534 100%)",
                                    },
                                }}
                            >
                                Đặt chỗ
                            </Button>

                            <Stack spacing={0.8} sx={{ mt: 2 }}>
                                <Typography sx={{ fontSize: 12.5, color: "text.secondary" }}>
                                    • Chỉ mất có 2 phút
                                </Typography>
                                <Typography sx={{ fontSize: 12.5, color: "text.secondary" }}>
                                    • Bạn sẽ không bị trừ tiền ngay
                                </Typography>
                            </Stack>
                        </Paper>
                    </Box>
                )}
            </Container>

            {/* MODAL XÁC NHẬN ĐẶT PHÒNG */}
            <Dialog
                open={openXacNhan}
                onClose={submitting ? undefined : () => setOpenXacNhan(false)}
                fullWidth
                maxWidth="sm"
                slotProps={{ paper: { sx: { borderRadius: 3 } } }}
            >
                <DialogTitle sx={{ bgcolor: "#EAF7EE", px: 3, py: 2 }}>
                    <Stack direction="row" sx={{ justifyContent: "space-between", alignItems: "center" }}>
                        <Typography sx={{ fontSize: 18, fontWeight: 700, color: "#185C35" }}>
                            Xác nhận thông tin đặt phòng
                        </Typography>
                        <IconButton onClick={() => setOpenXacNhan(false)} disabled={submitting}>
                            <X size={20} />
                        </IconButton>
                    </Stack>
                </DialogTitle>

                <DialogContent sx={{ px: 3, py: 2.5 }}>
                    <Stack spacing={2.5} sx={{ mt: 0.5 }}>
                        <Box sx={{ p: 1.5, borderRadius: 2, bgcolor: "#F8FAFC", border: "1px solid #E2E8F0" }}>
                            <Typography sx={{ fontSize: 13, color: "text.secondary" }}>
                                Thời gian nhận – trả phòng
                            </Typography>
                            <Typography sx={{ fontSize: 14, fontWeight: 700 }}>
                                14:00 ngày {checkIn} → 12:00 ngày {checkOut}
                            </Typography>
                            <Typography sx={{ fontSize: 13, color: "#475569", mt: 0.5 }}>
                                Số khách: <b>{nguoiLon} người lớn</b>
                                {treEm > 0 ? `, ${treEm} trẻ em` : ""}
                            </Typography>
                        </Box>

                        <Box>
                            <Typography sx={{ fontSize: 14, fontWeight: 600, mb: 1 }}>
                                Phòng đã chọn ({danhSachPhongDaChon.length} phòng):
                            </Typography>
                            <Stack spacing={1}>
                                {danhSachPhongDaChon.map((p) => (
                                    <Chip
                                        key={p.id}
                                        label={`${p.tenPhong} (${layNhanLoaiPhong(p.loaiPhong)})`}
                                        sx={{
                                            justifyContent: "flex-start",
                                            bgcolor: "#EAF7EE",
                                            color: "#185C35",
                                            fontWeight: 600,
                                        }}
                                    />
                                ))}
                            </Stack>
                        </Box>

                        <Box>
                            <Typography sx={{ fontSize: 14, fontWeight: 600, mb: 1 }}>
                                Ghi chú cho chủ homestay (tùy chọn)
                            </Typography>
                            <TextField
                                fullWidth
                                multiline
                                rows={3}
                                placeholder="Ví dụ: Nhận phòng muộn lúc 18:00, cần thêm gối..."
                                value={ghiChu}
                                onChange={(e) => setGhiChu(e.target.value)}
                            />
                        </Box>
                    </Stack>
                </DialogContent>

                <Divider />

                <DialogActions sx={{ px: 3, py: 2 }}>
                    <Button
                        variant="outlined"
                        onClick={() => setOpenXacNhan(false)}
                        disabled={submitting}
                        sx={{ textTransform: "none", borderRadius: 2 }}
                    >
                        Quay lại
                    </Button>
                    <Button
                        variant="contained"
                        onClick={handleGuiDatPhong}
                        disabled={submitting}
                        sx={{
                            textTransform: "none",
                            borderRadius: 2,
                            px: 3,
                            fontWeight: 700,
                            bgcolor: "#16A34A",
                            "&:hover": { bgcolor: "#15803D" },
                        }}
                    >
                        {submitting ? "Đang xử lý..." : "Xác nhận đặt phòng"}
                    </Button>
                </DialogActions>
            </Dialog>
        </Box>
    );
}