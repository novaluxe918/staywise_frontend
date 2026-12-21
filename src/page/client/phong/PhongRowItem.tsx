import { Box, Typography, Stack, Button, Chip } from "@mui/material";
import {
    Users,
    BedDouble,
    Maximize2,
    CheckCircle2,
    Clock,
    Sparkles,
    Check,
    Plus,
    Eye,
} from "lucide-react";
import { type Phong } from "../../../types/phong";
import { dinhDangTien, layNhanLoaiPhong, laySoNguoi } from "../../../utils/phongHelper";

const CHINH_SACH_LUU_TRU = [
    {
        icon: CheckCircle2,
        color: "#16A34A",
        text: "Xác nhận đặt phòng nhanh chóng",
        bold: true,
        textColor: "#15803D",
    },
    {
        icon: Clock,
        color: "#475569",
        text: "Nhận phòng: 14:00 • Trả phòng: 12:00",
    },
    {
        icon: Sparkles,
        color: "#0d9488",
        text: "Hỗ trợ yêu cầu đặc biệt khi nhận phòng",
    },
];

interface GiaPhongDisplayProps {
    phong: Phong;
    soDem: number;
}

function GiaPhongDisplay({ phong, soDem }: GiaPhongDisplayProps) {
    if (phong.giaTrungBinhMoiDem == null) {
        return (
            <Typography
                sx={{
                    fontSize: 12.5,
                    color: "#64748B",
                    textAlign: { md: "center" },
                    fontStyle: "italic",
                }}
            >
                Chưa có giá
            </Typography>
        );
    }

    if (phong.tongTien == null || soDem <= 0) {
        return (
            <Box sx={{ width: "100%", textAlign: { md: "center" } }}>
                <Typography sx={{ fontSize: 12, color: "text.secondary" }}>
                    Giá chỉ từ / đêm
                </Typography>
                <Typography sx={{ fontSize: 17, fontWeight: 800, color: "#15803D", lineHeight: 1.2 }}>
                    {dinhDangTien(phong.giaTrungBinhMoiDem)}
                </Typography>
                <Typography sx={{ fontSize: 11.5, color: "#64748B", mt: 0.4, fontStyle: "italic" }}>
                    Chọn ngày để đặt
                </Typography>
            </Box>
        );
    }

  const coGiamGia =
        phong.giaGocTrungBinhMoiDem != null &&
        phong.giaTrungBinhMoiDem < phong.giaGocTrungBinhMoiDem;

    return (
        <Box sx={{ width: "100%", textAlign: { md: "center" } }}>
            <Typography sx={{ fontSize: 12, color: "text.secondary" }}>
                Giá trung bình / đêm
            </Typography>
            {coGiamGia && (
                <Typography
                    sx={{
                        fontSize: 13.5,
                        color: "#DC2626",
                        textDecoration: "line-through",
                        fontWeight: 600,
                        lineHeight: 1.2,
                        mt: 0.2,
                    }}
                >
                    {dinhDangTien(phong.giaGocTrungBinhMoiDem!)}
                </Typography>
            )}
            <Typography sx={{ fontSize: 17, fontWeight: 800, color: "#15803D", lineHeight: 1.2 }}>
                {dinhDangTien(phong.giaTrungBinhMoiDem)}
            </Typography>
            <Typography sx={{ fontSize: 12, color: "#475569", mt: 0.5 }}>
                Tổng {soDem} đêm:{" "}
                {coGiamGia && phong.tongTienGoc != null && (
                    <Box
                        component="span"
                        sx={{
                            color: "#DC2626",
                            textDecoration: "line-through",
                            fontWeight: 500,
                            mr: 0.5,
                        }}
                    >
                        {dinhDangTien(phong.tongTienGoc)}
                    </Box>
                )}
                <b>{dinhDangTien(phong.tongTien)}</b>
            </Typography>
        </Box>
    );
}
export interface PhongRowItemProps {
    phong: Phong;
    soDem: number;
    daChon: boolean;
    coBorderTop: boolean;
    onToggleChon: (id: number) => void;
    onXemChiTiet: (phong: Phong) => void;
}

export default function PhongRowItem({
    phong,
    soDem,
    daChon,
    coBorderTop,
    onToggleChon,
    onXemChiTiet,
}: PhongRowItemProps) {
    const soNguoiLon = laySoNguoi(phong, "NGUOI_LON");
    const soTreEm = laySoNguoi(phong, "TRE_EM");
    const hetPhong = phong.conPhong === false;
    const khongTheChon =
        hetPhong || phong.tongTien == null || phong.giaTrungBinhMoiDem == null || soDem <= 0;
    return (
        <Box
            sx={{
                borderTop: coBorderTop ? "1px solid #E2E8F0" : "none",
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
                    {soDem > 0 && (
                        <Chip
                            label={hetPhong ? "Hết phòng" : "Còn phòng"}
                            size="small"
                            sx={{
                                bgcolor: hetPhong ? "#FEE2E2" : "#DCFCE7",
                                color: hetPhong ? "#B91C1C" : "#15803D",
                                fontWeight: 700,
                                fontSize: 11.5,
                            }}
                        />
                    )}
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
                            Sức chứa: <b>{soNguoiLon} người lớn</b>
                            {soTreEm > 0 && ` • ${soTreEm} trẻ em`}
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
                    <Stack direction="row" spacing={0.8} useFlexGap sx={{ flexWrap: "wrap", mb: 1.5 }}>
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
                    onClick={() => onXemChiTiet(phong)}
                    sx={{
                        minWidth: 42,
                        width: 42,
                        height: 42,
                        borderRadius: 2,
                        borderColor: "#00695c",
                        color: "#00695c",
                        "&:hover": { bgcolor: "#E6F4F1", borderColor: "#004d40" },
                    }}
                >
                    <Eye size={19} />
                </Button>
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
                    {CHINH_SACH_LUU_TRU.map(({ icon: Icon, color, text, bold, textColor }) => (
                        <Stack key={text} direction="row" spacing={0.8} sx={{ alignItems: "center" }}>
                            <Icon size={15} color={color} />
                            <Typography
                                sx={{
                                    fontSize: bold ? 13 : 12.5,
                                    fontWeight: bold ? 600 : 400,
                                    color: textColor ?? "text.secondary",
                                }}
                            >
                                {text}
                            </Typography>
                        </Stack>
                    ))}
                </Stack>
            </Box>

            {/* CỘT 3: GIÁ PHÒNG VÀ NÚT CHỌN */}
            {/* 2. Sửa lại phần CỘT 3 bên trong PhongRowItem */}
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
                <GiaPhongDisplay phong={phong} soDem={soDem} />

                {soDem <= 0 ? (
                    <Button
                        variant="outlined"
                        startIcon={<Eye size={16} />}
                        onClick={() => onXemChiTiet(phong)}
                        sx={{
                            borderRadius: 2,
                            px: 2.5,
                            py: 1,
                            fontWeight: 700,
                            textTransform: "none",
                            borderColor: "#00695c",
                            color: "#00695c",
                            "&:hover": { borderColor: "#004d40", bgcolor: "#E6F4F1" },
                        }}
                    >
                        Xem chi tiết
                    </Button>
                ) : (
                    <Button
                        variant={hetPhong ? "outlined" : daChon ? "contained" : "outlined"}
                        disabled={khongTheChon}
                        startIcon={hetPhong ? undefined : daChon ? <Check size={16} /> : <Plus size={16} />}
                        onClick={() => onToggleChon(phong.id)}
                        sx={{
                            borderRadius: 2,
                            px: 2.5,
                            py: 1,
                            fontWeight: 700,
                            textTransform: "none",
                            ...(hetPhong
                                ? {
                                    borderColor: "#FECACA",
                                    bgcolor: "#FEF2F2",
                                    color: "#B91C1C",
                                    "&.Mui-disabled": {
                                        borderColor: "#FECACA",
                                        bgcolor: "#FEF2F2",
                                        color: "#B91C1C",
                                    },
                                }
                                : daChon
                                    ? { bgcolor: "#16A34A", "&:hover": { bgcolor: "#15803D" } }
                                    : {
                                        borderColor: "#00695c",
                                        color: "#00695c",
                                        "&:hover": { borderColor: "#004d40", bgcolor: "#E6F4F1" },
                                    }),
                        }}
                    >
                        {hetPhong ? "Hết phòng" : daChon ? "Đã chọn" : "Chọn phòng"}
                    </Button>
                )}
            </Box>
        </Box>
    );
}