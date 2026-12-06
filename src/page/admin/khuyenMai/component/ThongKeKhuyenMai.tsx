
import {
    Box,
    Paper,
    Typography,
} from "@mui/material";

import {
    Tags,
    CheckCircle,
    Clock,
    Lock,
} from "lucide-react";

import type { KhuyenMaiPhong } from "../../../../types/khuyenMai";

interface Props {
    danhSach: KhuyenMaiPhong[];
}

export default function ThongKeKhuyenMai({ danhSach }: Props) {
    const tongSo = danhSach.length;

    const dangHoatDong = danhSach.filter(
        (km) => km.trangThaiKhuyenMai === "DANG_HOAT_DONG"
    ).length;

    const hetHan = danhSach.filter(
        (km) => km.trangThaiKhuyenMai === "HET_HAN"
    ).length;

    const biKhoa = danhSach.filter(
        (km) => km.trangThaiKhuyenMai === "BI_KHOA"
    ).length;

    const danhSachThongKe = [
        {
            label: "Tổng khuyến mãi",
            value: tongSo,
            icon: Tags,
            color: "#15803D",
            bg: "#DCFCE7",
        },
        {
            label: "Đang hoạt động",
            value: dangHoatDong,
            icon: CheckCircle,
            color: "#16A34A",
            bg: "#DCFCE7",
        },
        {
            label: "Đã hết hạn",
            value: hetHan,
            icon: Clock,
            color: "#D97706",
            bg: "#FEF3C7",
        },
        {
            label: "Bị khóa",
            value: biKhoa,
            icon: Lock,
            color: "#DC2626",
            bg: "#FEE2E2",
        },
    ];

    return (
        <Box
            sx={{
                display: "grid",
                gridTemplateColumns: {
                    xs: "1fr",
                    sm: "repeat(2, 1fr)",
                    lg: "repeat(4, 1fr)",
                },
                gap: 2,
                mb: 3,
            }}
        >
            {danhSachThongKe.map((item) => {
                const Icon = item.icon;

                return (
                    <Paper
                        key={item.label}
                        elevation={0}
                        sx={{
                            p: 2.5,
                            border: "1px solid #E5E7EB",
                            borderRadius: 2,
                        }}
                    >
                        <Box
                            sx={{
                                display: "flex",
                                justifyContent: "space-between",
                                alignItems: "center",
                            }}
                        >
                            <Box>
                                <Typography
                                    variant="body2"
                                    color="text.secondary"
                                >
                                    {item.label}
                                </Typography>

                                <Typography
                                    variant="h4"
                                    sx={{ fontWeight: 700, mt: 1 }}
                                >
                                    {item.value}
                                </Typography>
                            </Box>

                            <Box
                                sx={{
                                    width: 46,
                                    height: 46,
                                    borderRadius: 2,
                                    bgcolor: item.bg,
                                    color: item.color,
                                    display: "flex",
                                    alignItems: "center",
                                    justifyContent: "center",
                                }}
                            >
                                <Icon size={23} />
                            </Box>
                        </Box>
                    </Paper>
                );
            })}
        </Box>
    );
}
