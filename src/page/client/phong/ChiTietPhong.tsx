import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import { Box, Container, Typography, Paper, Chip, CircularProgress, Stack } from "@mui/material";
import { ShieldCheck } from "lucide-react";
import Swal from "sweetalert2";

import { type Phong, type ThongTinTimKiemPhong } from "../../../types/phong";
import { locPhongTheoHomeStay, timPhongCoGia } from "../../../services/phongService";
import { toast } from "../../../utils/toast";
import { useAuth } from "../../../context/AuthContext";
import ThanhTimKiemPhong from "./ThanhTimKiemPhong";
import ModalChiTietPhong from "./ModalChiTietPhong";
import PhongRowItem from "./PhongRowItem";
import TomTatDat from "./TomTatDat";

export default function ChiTietPhong() {
    const navigate = useNavigate();
    const { nguoiDung } = useAuth();
    const [searchParams, setSearchParams] = useSearchParams();
    const maHomeStay = Number(searchParams.get("maHomeStay")) || undefined;

    const [timKiem, setTimKiem] = useState<ThongTinTimKiemPhong>(() => ({
        checkIn: searchParams.get("checkIn") || "",
        checkOut: searchParams.get("checkOut") || "",
        nguoiLon: Number(searchParams.get("nguoiLon")) || 1,
        treEm: Number(searchParams.get("treEm")) || 0,
    }));

    const [danhSachPhong, setDanhSachPhong] = useState<Phong[]>([]);
    const [loading, setLoading] = useState(false);
    const [phongDaChonIds, setPhongDaChonIds] = useState<Set<number>>(new Set());
    const [phongDangXem, setPhongDangXem] = useState<Phong | null>(null);

    const [triggerValidate, setTriggerValidate] = useState(0);
    const searchBarRef = useRef<HTMLDivElement | null>(null);

    const taiDanhSachPhong = useCallback(async () => {
        if (!maHomeStay) return;
        try {
            setLoading(true);

            if (timKiem.checkIn && timKiem.checkOut && timKiem.checkOut > timKiem.checkIn) {
                const res = await timPhongCoGia(
                    maHomeStay,
                    timKiem.checkIn,
                    timKiem.checkOut,
                    timKiem.nguoiLon,
                    timKiem.treEm,
                    0,
                    50
                );
                setDanhSachPhong(res.content ?? []);
            } else {
                const res = await locPhongTheoHomeStay(maHomeStay, 0, 50);
                const danhSach: Phong[] = res.content ?? [];
                setDanhSachPhong(danhSach.filter((p) => p.giaTrungBinhMoiDem != null));
            }
        } catch (error: any) {
            console.error("Lỗi lấy danh sách phòng:", error);
            const msg = error?.response?.data;
            toast.error(typeof msg === "string" ? msg : "Không thể lấy danh sách phòng!");
            setDanhSachPhong([]);
        } finally {
            setLoading(false);
        }
    }, [maHomeStay, timKiem.checkIn, timKiem.checkOut, timKiem.nguoiLon, timKiem.treEm]);

    useEffect(() => {
        taiDanhSachPhong();
    }, [taiDanhSachPhong]);

    const danhSachPhongDaChon = useMemo(
        () => danhSachPhong.filter((p) => phongDaChonIds.has(p.id)),
        [danhSachPhong, phongDaChonIds]
    );

    const soDem = useMemo(() => {
        if (!timKiem.checkIn || !timKiem.checkOut) return 0;
        const ms =
            new Date(`${timKiem.checkOut}T00:00:00`).getTime() -
            new Date(`${timKiem.checkIn}T00:00:00`).getTime();
        return Math.max(0, Math.round(ms / 86400000));
    }, [timKiem.checkIn, timKiem.checkOut]);

    const handleMoXacNhan = async () => {
        if (phongDaChonIds.size === 0) return toast.warning("Vui lòng chọn ít nhất 1 phòng!");
        if (!timKiem.checkIn || !timKiem.checkOut || timKiem.checkOut <= timKiem.checkIn) {
            setTriggerValidate((prev) => prev + 1);
            searchBarRef.current?.scrollIntoView({ behavior: "smooth", block: "center" });
            return;
        }

        const bookingData = { maHomeStay, timKiem, danhSachPhong: danhSachPhongDaChon };

        if (!nguoiDung) {
            const { isConfirmed } = await Swal.fire({
                icon: "warning",
                title: "Bạn chưa đăng nhập!",
                text: "Vui lòng đăng nhập để tiếp tục đặt phòng.",
                showCancelButton: true,
                confirmButtonText: "Đăng nhập ngay",
                cancelButtonText: "Để sau",
                confirmButtonColor: "#15803D",
                cancelButtonColor: "#64748B",
            });
            if (isConfirmed) navigate("/dang-nhap", { state: { from: "/chi-tiet-dat", bookingData } });
            return;
        }

        navigate("/chi-tiet-dat", { state: bookingData });
    };

    const handleThayDoiTimKiem = (giaTriMoi: ThongTinTimKiemPhong) => {
        if (!giaTriMoi.checkIn || !giaTriMoi.checkOut) {
            toast.warning("Vui lòng chọn đầy đủ ngày nhận phòng và ngày trả phòng!");
            return;
        }
        if (giaTriMoi.checkOut <= giaTriMoi.checkIn) {
            toast.warning("Ngày trả phòng phải sau ngày nhận phòng ít nhất 1 đêm!");
            return;
        }

        setTimKiem(giaTriMoi);
        setPhongDaChonIds(new Set());
        setSearchParams({
            ...(maHomeStay ? { maHomeStay: String(maHomeStay) } : {}),
            checkIn: giaTriMoi.checkIn,
            checkOut: giaTriMoi.checkOut,
            nguoiLon: String(giaTriMoi.nguoiLon),
            treEm: String(giaTriMoi.treEm),
        });
    };

    const toggleChonPhong = (id: number) => {
        if (!timKiem.checkIn || !timKiem.checkOut || soDem <= 0) {
            setTriggerValidate((prev) => prev + 1);
            searchBarRef.current?.scrollIntoView({ behavior: "smooth", block: "center" });
            return;
        }

        const phong = danhSachPhong.find((p) => p.id === id);
        if (phong?.conPhong === false) {
            toast.warning("Phòng này đã được đặt trong khoảng ngày bạn chọn!");
            return;
        }

        setPhongDaChonIds((prev) => {
            const next = new Set(prev);
            next.has(id) ? next.delete(id) : next.add(id);
            return next;
        });
    };

    return (
        <Box sx={{ bgcolor: "#F8FAFC", minHeight: "100vh", py: 4 }}>
            <Container maxWidth="xl">
                <Stack direction={{ xs: "column", sm: "row" }} spacing={1} sx={{ mb: 3, justifyContent: "space-between", alignItems: { xs: "flex-start", sm: "center" } }}>
                    <Typography sx={{ fontSize: 26, fontWeight: 800, color: "#0F172A" }}>Chọn phòng lưu trú</Typography>
                    <Chip
                        icon={<ShieldCheck size={16} color="#00695c" />}
                        label="Đặt phòng trực tiếp • Không phí ẩn"
                        sx={{ bgcolor: "#E6F4F1", color: "#00695c", fontWeight: 700, px: 1, borderRadius: 2 }}
                    />
                </Stack>

                <Box ref={searchBarRef}>
                    <ThanhTimKiemPhong
                        giaTriBanDau={timKiem}
                        onTimKiem={handleThayDoiTimKiem}
                        onChangeNgay={(checkIn, checkOut) => {
                            setTimKiem((prev) => ({ ...prev, checkIn, checkOut }));
                            setPhongDaChonIds(new Set());
                        }}
                        loading={loading}
                        triggerValidate={triggerValidate}
                    />
                </Box>

                {loading ? (
                    <Box sx={{ display: "flex", justifyContent: "center", py: 10 }}>
                        <CircularProgress sx={{ color: "#00695c" }} />
                    </Box>
                ) : (
                    <Box sx={{ display: "grid", gridTemplateColumns: { xs: "1fr", lg: "1fr 330px" }, gap: 3, alignItems: "start" }}>
                        <Paper elevation={0} sx={{ borderRadius: 3, border: "1px solid #E2E8F0", overflow: "hidden", bgcolor: "#FFFFFF" }}>
                            <Box sx={{ display: { xs: "none", md: "grid" }, gridTemplateColumns: "2.4fr 1.6fr 1fr", bgcolor: "#0a1526", color: "#FFFFFF", px: 2.5, py: 1.8, fontWeight: 700, fontSize: 13.5 }}>
                                <Box>Thông tin phòng & Tiện nghi</Box>
                                <Box>Chính sách lưu trú</Box>
                                <Box sx={{ textAlign: "center" }}>Chọn phòng</Box>
                            </Box>

                            {danhSachPhong.length === 0 ? (
                                <Box sx={{ py: 7, px: 3, textAlign: "center" }}>
                                    <Typography sx={{ fontWeight: 600, color: "#334155", mb: 0.5 }}>Chưa có phòng nào khả dụng</Typography>
                                    <Typography sx={{ fontSize: 13, color: "text.secondary" }}>
                                        {!maHomeStay
                                            ? "Thiếu mã homestay trên đường dẫn (maHomeStay)."
                                            : timKiem.checkIn && timKiem.checkOut
                                                ? "Không có phòng phù hợp với ngày và số lượng khách đã chọn."
                                                : "Homestay này hiện chưa có phòng nào đã cập nhật giá."}
                                    </Typography>
                                </Box>
                            ) : (
                                danhSachPhong.map((phong, idx) => (
                                    <PhongRowItem
                                        key={phong.id}
                                        phong={phong}
                                        soDem={soDem}
                                        daChon={phongDaChonIds.has(phong.id)}
                                        coBorderTop={idx > 0}
                                        onToggleChon={toggleChonPhong}
                                        onXemChiTiet={setPhongDangXem}
                                    />
                                ))
                            )}
                        </Paper>

                        <TomTatDat
                            timKiem={timKiem}
                            danhSachPhongDaChon={danhSachPhongDaChon}
                            onDatCho={handleMoXacNhan}
                        />
                    </Box>
                )}

                <ModalChiTietPhong open={Boolean(phongDangXem)} phong={phongDangXem} soDem={soDem} onClose={() => setPhongDangXem(null)} />
            </Container>
        </Box>
    );
}
