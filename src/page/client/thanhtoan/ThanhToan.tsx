import { useEffect, useState } from "react";
import { useLocation, useNavigate, useParams } from "react-router-dom";
import {
    Alert,
    Box,
    Button,
    Divider,
    Paper,
    Stack,
    Typography,
} from "@mui/material";
import { ArrowLeft, CheckCircle2, Clock, CreditCard } from "lucide-react";
import Swal from "sweetalert2";
import api from "../../../services/api";

interface LocationState {
    hanThanhToan?: string;
    tongTien?: number;
    trangThaiThanhToan?: string;
    donDatPhong?: {
        trangThaiThanhToan?: string;
    };
    danhSachDon?: Array<{
        maDatPhong: number;
        tongTien?: number;
        hanThanhToan?: string | null;
        trangThaiThanhToan?: string;
    }>;
}

const dinhDangTien = (gia: number) => `${gia.toLocaleString("vi-VN")}đ`;

export default function ThanhToan() {
    const { maDatPhong } = useParams();
    const navigate = useNavigate();
    const location = useLocation();
    const state = (location.state as LocationState) || {};

    const hanThanhToan = state.hanThanhToan;
    const trangThaiThanhToan =
        state.trangThaiThanhToan ?? state.donDatPhong?.trangThaiThanhToan;
    const daThanhToan = trangThaiThanhToan === "DA_THANH_TOAN";

    const tongTien =
        state.danhSachDon?.reduce((sum, d) => sum + (d.tongTien ?? 0), 0) ??
        state.tongTien ??
        0;

    const tinhGiayConLai = () => {
        if (!hanThanhToan) return 0;
        const diff = Math.floor((new Date(hanThanhToan).getTime() - Date.now()) / 1000);
        return Math.max(0, diff);
    };

    const [giayConLai, setGiayConLai] = useState<number>(tinhGiayConLai);
    const [dangXuLy, setDangXuLy] = useState(false);

    useEffect(() => {
        if (!hanThanhToan || daThanhToan) return;
        const timer = setInterval(() => {
            const conLai = tinhGiayConLai();
            setGiayConLai(conLai);
            if (conLai === 0) clearInterval(timer);
        }, 1000);
        return () => clearInterval(timer);
    }, [hanThanhToan, daThanhToan]);

    const phut = String(Math.floor(giayConLai / 60)).padStart(2, "0");
    const giay = String(giayConLai % 60).padStart(2, "0");
    const daHetHan = !daThanhToan && (!hanThanhToan || giayConLai === 0);

    const handleXacNhanThanhToan = async () => {
        if (!maDatPhong) return;
        setDangXuLy(true);
        try {
            const danhSachMaDon = state.danhSachDon?.length
                ? state.danhSachDon.map((d) => d.maDatPhong)
                : [Number(maDatPhong)];

            await Promise.all(
                danhSachMaDon.map((id) =>
                    api.put(`/dat-phong/xac-nhan-thanh-toan/${id}`)
                )
            );

            await Swal.fire({
                icon: "success",
                title: "Thanh toán thành công!",
                text: "Đơn đặt phòng của bạn đã chuyển sang trạng thái đã thanh toán.",
                confirmButtonColor: "#15803d",
            });
            navigate("/lich-su");
        } catch (error: any) {
            const message =
                error?.response?.data?.message || "Vui lòng thử lại sau.";
            Swal.fire({
                icon: "error",
                title: "Thanh toán thất bại",
                text: message,
                confirmButtonColor: "#15803d",
            });
        } finally {
            setDangXuLy(false);
        }
    };

    return (
        <Box sx={{ maxWidth: 560, mx: "auto", py: 5, px: 2 }}>
            <Button
                startIcon={<ArrowLeft size={16} />}
                onClick={() => navigate("/")}
                sx={{ mb: 2, color: "#475569", textTransform: "none" }}
            >
                Về trang chủ
            </Button>

            <Paper
                elevation={0}
                sx={{
                    p: 3.5,
                    borderRadius: 4,
                    border: "1px solid #e2e8f0",
                    boxShadow: "0 4px 20px -2px rgba(15, 23, 42, 0.05)",
                }}
            >
                <Box sx={{ display: "flex", alignItems: "center", gap: 1.5, mb: 2.5 }}>
                    <Box
                        sx={{
                            width: 44,
                            height: 44,
                            borderRadius: 2.5,
                            bgcolor: "#dcfce7",
                            color: "#15803d",
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center",
                        }}
                    >
                        <CreditCard size={22} />
                    </Box>
                    <Box>
                        <Typography sx={{ fontWeight: 800, fontSize: 19, color: "#0f172a" }}>
                            Thanh toán đặt phòng
                        </Typography>
                        <Typography sx={{ fontSize: 13, color: "#64748b" }}>
                            Mã đơn: #{maDatPhong}
                        </Typography>
                    </Box>
                </Box>

                {/* Trạng thái thanh toán / Đồng hồ đếm ngược 5 phút */}
                {daThanhToan ? (
                    <Alert
                        severity="success"
                        icon={<CheckCircle2 size={18} />}
                        sx={{ mb: 2.5, borderRadius: 2.5, alignItems: "center", fontWeight: 600 }}
                    >
                        Đơn đặt phòng này đã được thanh toán thành công.
                    </Alert>
                ) : daHetHan ? (
                    <Alert severity="error" sx={{ mb: 2.5, borderRadius: 2.5 }}>
                        Đơn đặt phòng đã hết thời gian giữ chỗ 5 phút. Vui lòng đặt lại phòng mới.
                    </Alert>
                ) : (
                    <Alert
                        severity="warning"
                        icon={<Clock size={18} />}
                        sx={{ mb: 2.5, borderRadius: 2.5, alignItems: "center" }}
                    >
                        Phòng đang được tạm giữ. Vui lòng thanh toán trong{" "}
                        <Typography
                            component="span"
                            sx={{ fontWeight: 800, color: "#b91c1c", fontSize: 16 }}
                        >
                            {phut}:{giay}
                        </Typography>
                    </Alert>
                )}

                <Divider sx={{ my: 2 }} />

                <Stack spacing={1.25} sx={{ mb: 3 }}>
                    <Box sx={{ display: "flex", justifyContent: "space-between" }}>
                        <Typography sx={{ color: "#64748b", fontSize: 14 }}>
                            Số tiền {daThanhToan ? "đã thanh toán" : "cần thanh toán"}
                        </Typography>
                        <Typography sx={{ fontWeight: 800, fontSize: 18, color: "#15803d" }}>
                            {dinhDangTien(tongTien)}
                        </Typography>
                    </Box>
                    <Box sx={{ display: "flex", justifyContent: "space-between" }}>
                        <Typography sx={{ color: "#64748b", fontSize: 14 }}>
                            Nội dung chuyển khoản
                        </Typography>
                        <Typography sx={{ fontWeight: 700, fontSize: 14, color: "#0f172a" }}>
                            STAYWISE {maDatPhong}
                        </Typography>
                    </Box>
                </Stack>

                {!daThanhToan && (
                    <Button
                        fullWidth
                        variant="contained"
                        disableElevation
                        disabled={daHetHan || dangXuLy}
                        onClick={handleXacNhanThanhToan}
                        startIcon={!daHetHan ? <CheckCircle2 size={18} /> : undefined}
                        sx={{
                            py: 1.5,
                            borderRadius: 2.5,
                            bgcolor: "#15803d",
                            fontWeight: 800,
                            fontSize: 15,
                            textTransform: "none",
                            "&:hover": { bgcolor: "#166534" },
                        }}
                    >
                        {daHetHan
                            ? "Đã hết hạn giữ chỗ"
                            : dangXuLy
                            ? "Đang xác nhận..."
                            : "Tôi đã thanh toán"}
                    </Button>
                )}
            </Paper>
        </Box>
    );
}
