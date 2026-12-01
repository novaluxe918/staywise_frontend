import React, { useCallback, useEffect, useMemo, useState } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import {
    Box,
    Container,
    Typography,
    Paper,
    Stack,
    Button,
    Chip,
    Divider,
    CircularProgress,
} from "@mui/material";
import {
    Users,
    BedDouble,
    Maximize2,
    CheckCircle2,
    ShieldCheck,
    Clock,
    Sparkles,
    Check,
    Plus,
    X,
    Eye,
} from "lucide-react";
import { danhSachLoaiPhong, type Phong, type ThongTinTimKiemPhong } from "../../../types/phong";
import { timKiemPhongTheoNgay } from "../../../services/phongService";
import { toast } from "../../../utils/toast";
import ThanhTimKiemPhong from "./ThanhTimKiemPhong";
import ModalChiTietPhong from "./ModalChiTietPhong";


const layNhanLoaiPhong = (loaiPhong: Phong["loaiPhong"]) =>
    danhSachLoaiPhong.find((item) => item.value === loaiPhong)?.label ?? loaiPhong;

const laySoNguoi = (phong: Phong, loai: "NGUOI_LON" | "TRE_EM") =>
    phong.danhSachSoNguoi?.find((item) => item.theLoaiNguoi === loai)?.soLuong ?? 0;

export default function ChiTietPhong() {
    const navigate = useNavigate();
    const [searchParams, setSearchParams] = useSearchParams();
    const maHomeStay = Number(searchParams.get("maHomeStay")) || undefined;

    const [timKiem, setTimKiem] = useState<ThongTinTimKiemPhong>(() => ({
        checkIn: searchParams.get("checkIn") || new Date().toISOString().split("T")[0],
        checkOut: searchParams.get("checkOut") || new Date(Date.now() + 86400000).toISOString().split("T")[0],
        nguoiLon: Number(searchParams.get("nguoiLon")) || 2,
        treEm: Number(searchParams.get("treEm")) || 0,
    }));

    const [danhSachPhong, setDanhSachPhong] = useState<Phong[]>([]);
    const [loading, setLoading] = useState(false);
    const [phongDaChonIds, setPhongDaChonIds] = useState<number[]>([])
    const [phongDangXem, setPhongDangXem] = useState<Phong | null>(null);
    const taiDanhSachPhong = useCallback(async (
        thongTinTimKiem: ThongTinTimKiemPhong
    ) => {
        if (!maHomeStay) return;

        try {
            setLoading(true);

            const res = await timKiemPhongTheoNgay(
                maHomeStay,
                thongTinTimKiem,
                0,
                50
            );

            setDanhSachPhong(res.content ?? []);
        } catch (error) {
            console.error("Lỗi tìm kiếm phòng:", error);
            toast.error("Không thể tìm kiếm phòng!");
        } finally {
            setLoading(false);
        }
    }, [maHomeStay]);

    useEffect(() => {
        taiDanhSachPhong(timKiem);
    }, [taiDanhSachPhong, timKiem]);

    const handleMoXacNhan = () => {
        if (phongDaChonIds.length === 0) {
            return toast.warning("Vui lòng chọn ít nhất 1 phòng!");
        }

        if (
            !timKiem.checkIn ||
            !timKiem.checkOut ||
            timKiem.checkOut <= timKiem.checkIn
        ) {
            return toast.warning("Ngày trả phòng phải sau ngày nhận phòng!");
        }

        navigate("/chi-tiet-dat", {
            state: {
                maHomeStay,
                timKiem,
                danhSachPhong: danhSachPhongDaChon,
            },
        });
    };
    const handleThayDoiTimKiem = (
        giaTriMoi: ThongTinTimKiemPhong
    ) => {
        setTimKiem(giaTriMoi);

        setPhongDaChonIds([]);

        setSearchParams({
            ...(maHomeStay ? { maHomeStay: String(maHomeStay) } : {}),
            checkIn: giaTriMoi.checkIn,
            checkOut: giaTriMoi.checkOut,
            nguoiLon: String(giaTriMoi.nguoiLon),
            treEm: String(giaTriMoi.treEm),
        });

    };
    const toggleChonPhong = (phongId: number) => {
        setPhongDaChonIds((prev) =>
            prev.includes(phongId) ? prev.filter((id) => id !== phongId) : [...prev, phongId]
        );
    };

    const danhSachPhongDaChon = useMemo(
        () => danhSachPhong.filter((p) => phongDaChonIds.includes(p.id)),
        [danhSachPhong, phongDaChonIds]
    );

    const soDem = useMemo(() => {
        const ngayNhan = new Date(`${timKiem.checkIn}T00:00:00`);
        const ngayTra = new Date(`${timKiem.checkOut}T00:00:00`);

        return Math.max(
            0,
            Math.round(
                (ngayTra.getTime() - ngayNhan.getTime()) / (1000 * 60 * 60 * 24)
            )
        );
    }, [timKiem.checkIn, timKiem.checkOut]);


    const dinhDangTien = (gia: number) =>
        `${gia.toLocaleString("vi-VN")}đ`;

    const { checkIn, checkOut, nguoiLon, treEm } = timKiem;

    return (
        <Box sx={{ bgcolor: "#F8FAFC", minHeight: "100vh", py: 4 }}>
            <Container maxWidth="xl">
                <Stack
                    direction={{ xs: "column", sm: "row" }}
                    spacing={1}
                    sx={{ mb: 3, justifyContent: "space-between", alignItems: { xs: "flex-start", sm: "center" } }}
                >
                    <Typography sx={{ fontSize: 26, fontWeight: 800, color: "#0F172A" }}>
                        Chọn phòng lưu trú
                    </Typography>
                    <Chip
                        icon={<ShieldCheck size={16} color="#00695c" />}
                        label="Đặt phòng trực tiếp • Không phí ẩn"
                        sx={{ bgcolor: "#E6F4F1", color: "#00695c", fontWeight: 700, px: 1, borderRadius: 2 }}
                    />
                </Stack>

                <ThanhTimKiemPhong
                    giaTriBanDau={timKiem}
                    onTimKiem={handleThayDoiTimKiem}
                    loading={loading}
                />

                {loading ? (
                    <Box sx={{ display: "flex", justifyContent: "center", py: 10 }}>
                        <CircularProgress sx={{ color: "#00695c" }} />
                    </Box>
                ) : (
                    <Box sx={{ display: "grid", gridTemplateColumns: { xs: "1fr", lg: "1fr 330px" }, gap: 3, alignItems: "start" }}>
                        {/* CỘT TRÁI: BẢNG PHÒNG */}
                        <Paper elevation={0} sx={{ borderRadius: 3, border: "1px solid #E2E8F0", overflow: "hidden", bgcolor: "#FFFFFF" }}>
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
                                                gridTemplateColumns: { xs: "1fr", md: "2.4fr 1.6fr 1fr" },
                                                bgcolor: daChon ? "#F0FDF4" : "transparent",
                                                transition: "0.2s",
                                            }}
                                        >
                                            {/* CỘT 1: CHI TIẾT PHÒNG */}
                                            <Box sx={{ p: 2.5, borderRight: { md: "1px solid #E2E8F0" } }}>
                                                <Stack direction="row" spacing={1} sx={{ mb: 1, alignItems: "center", flexWrap: "wrap" }}>
                                                    <Chip
                                                        label={layNhanLoaiPhong(phong.loaiPhong)}
                                                        size="small"
                                                        sx={{ bgcolor: "#E6F4F1", color: "#00695c", fontWeight: 700, fontSize: 11.5 }}
                                                    />
                                                    <Chip
                                                        icon={<Maximize2 size={12} />}
                                                        label={`${phong.dienTich} m²`}
                                                        size="small"
                                                        variant="outlined"
                                                        sx={{ fontSize: 11.5 }}
                                                    />
                                                </Stack>

                                                <Typography sx={{ fontSize: 17.5, fontWeight: 700, color: "#00695c", mb: 0.6 }}>
                                                    {phong.tenPhong}
                                                </Typography>

                                                {phong.moTa && (
                                                    <Typography sx={{ fontSize: 13, color: "text.secondary", mb: 1.5, lineHeight: 1.5 }}>
                                                        {phong.moTa}
                                                    </Typography>
                                                )}

                                                <Stack spacing={0.8} sx={{ mb: 2 }}>
                                                    <Stack direction="row" spacing={1} sx={{ alignItems: "center" }}>
                                                        <Users size={15} color="#475569" />
                                                        <Typography sx={{ fontSize: 13, color: "#334155" }}>
                                                            Sức chứa: <b>{soNguoiLonPhong} người lớn</b>
                                                            {soTreEmPhong > 0 && ` • ${soTreEmPhong} trẻ em`}
                                                        </Typography>
                                                    </Stack>

                                                    <Stack direction="row" spacing={1} sx={{ alignItems: "center" }}>
                                                        <BedDouble size={15} color="#475569" />
                                                        <Typography sx={{ fontSize: 13, color: "#334155" }}>
                                                            {phong.danhSachGiuong?.length
                                                                ? phong.danhSachGiuong.map((g) => `${g.soLuong} × ${g.tenGiuong}`).join(", ")
                                                                : "Chưa cập nhật giường"}
                                                        </Typography>
                                                    </Stack>
                                                </Stack>

                                                {!!phong.danhSachTienIch?.length && (
                                                    <Stack direction="row" spacing={0.8} useFlexGap sx={{ flexWrap: "wrap" }}>
                                                        {phong.danhSachTienIch.map((ti) => (
                                                            <Chip
                                                                key={ti.id}
                                                                label={ti.tenTienIch}
                                                                size="small"
                                                                sx={{ fontSize: 11.5, borderRadius: 1.5, bgcolor: "#F1F5F9", color: "#334155" }}
                                                            />
                                                        ))}
                                                    </Stack>
                                                )}

                                                 <Button
                                                    variant="outlined"
                                                    onClick={() => setPhongDangXem(phong)}
                                                    sx={{
                                                        minWidth: 42,
                                                        width: 42,
                                                        height: 42,
                                                        borderRadius: 2,
                                                        borderColor: "#00695c",
                                                        color: "#00695c",
                                                        "&:hover": {
                                                            bgcolor: "#E6F4F1",
                                                            borderColor: "#004d40",
                                                        },
                                                    }}
                                                >
                                                    <Eye size={19} />
                                                </Button>
                                            </Box>

                                            {/* CỘT 2: CHÍNH SÁCH LƯU TRÚ */}
                                            <Box sx={{ p: 2.5, borderRight: { md: "1px solid #E2E8F0" }, display: "flex", flexDirection: "column", justifyContent: "center" }}>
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

                                            {/* CỘT 3: GIÁ PHÒNG VÀ NÚT CHỌN */}
                                            <Box
                                                sx={{
                                                    p: 2.5,
                                                    display: "flex",
                                                    flexDirection: "column",
                                                    alignItems: { xs: "flex-start", md: "center" },
                                                    justifyContent: "center",
                                                    gap: 1.5,
                                                }}
                                            >
                                                {phong.tongTien != null &&
                                                    phong.giaTrungBinhMoiDem != null ? (
                                                    <Box sx={{ width: "100%", textAlign: { md: "center" } }}>
                                                        <Typography sx={{ fontSize: 12, color: "text.secondary" }}>
                                                            Giá trung bình / đêm
                                                        </Typography>

                                                        <Typography
                                                            sx={{
                                                                fontSize: 17,
                                                                fontWeight: 800,
                                                                color: "#15803D",
                                                            }}
                                                        >
                                                            {dinhDangTien(phong.giaTrungBinhMoiDem)}
                                                        </Typography>

                                                        <Typography sx={{ fontSize: 12, color: "#475569", mt: 0.5 }}>
                                                            Tổng {soDem} đêm:{" "}
                                                            <b>{dinhDangTien(phong.tongTien)}</b>
                                                        </Typography>
                                                    </Box>
                                                ) : (
                                                    <Typography
                                                        sx={{
                                                            fontSize: 12,
                                                            color: "#DC2626",
                                                            textAlign: { md: "center" },
                                                        }}
                                                    >
                                                        Chưa có giá cho toàn bộ thời gian lưu trú
                                                    </Typography>
                                                )}

                                                <Button
                                                    variant={daChon ? "contained" : "outlined"}
                                                    disabled={
                                                        phong.tongTien == null ||
                                                        phong.giaTrungBinhMoiDem == null ||
                                                        soDem <= 0
                                                    }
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

                            <Box sx={{ p: 1.2, mb: 2, borderRadius: 2, bgcolor: "#F8FAFC", border: "1px solid #E2E8F0" }}>
                                <Typography sx={{ fontSize: 12.5, color: "text.secondary" }}>Thời gian lưu trú</Typography>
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
                                        <Box key={p.id} sx={{ p: 1.2, borderRadius: 2, bgcolor: "#F0FDF4", border: "1px solid #BBF7D0" }}>
                                            <Typography sx={{ fontSize: 13, fontWeight: 700, color: "#15803D" }}>{p.tenPhong}</Typography>
                                            <Typography sx={{ fontSize: 12, color: "#475569" }}>
                                                {layNhanLoaiPhong(p.loaiPhong)} • {p.dienTich} m²
                                            </Typography>
                                        </Box>
                                    ))}
                                    <Divider sx={{ my: 1 }} />
                                    <Stack direction="row" sx={{ justifyContent: "space-between", alignItems: "center" }}>
                                        <Typography sx={{ fontSize: 13.5, fontWeight: 600 }}>Số phòng đã chọn:</Typography>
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
                                    "&:hover": { background: "linear-gradient(135deg, #15803D 0%, #166534 100%)" },
                                }}
                            >
                                Đặt chỗ
                            </Button>

                            <Stack spacing={0.8} sx={{ mt: 2 }}>
                                <Typography sx={{ fontSize: 12.5, color: "text.secondary" }}>- Chỉ mất có 2 phút</Typography>
                                <Typography sx={{ fontSize: 12.5, color: "text.secondary" }}>- Bạn sẽ không bị trừ tiền ngay</Typography>
                            </Stack>
                        </Paper>
                    </Box>
                )}

                <ModalChiTietPhong
                    open={Boolean(phongDangXem)}
                    phong={phongDangXem}
                    soDem={soDem}
                    onClose={() => setPhongDangXem(null)}
                />
            </Container>

        </Box>
    );
}