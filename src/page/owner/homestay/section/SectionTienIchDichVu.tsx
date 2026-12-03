import {
    Box,
    Chip,
    Divider,
    Paper,
    Stack,
    Switch,
    Typography,
} from "@mui/material";
import { Sparkles, ConciergeBell, Check } from "lucide-react";
import { useEffect, useMemo, useState, type ReactNode } from "react";
import { useTienIch } from "../../../../context/TienIchContext";
import { useDichVu } from "../../../../context/DichVuContext";
import type { TheLoaiTienIch } from "../../../../types/theLoaiTienIch";
import { getAllTheLoai } from "../../../../services/theLoaiTienIchService";

function SectionHeading({
    number,
    icon,
    title,
    description,
}: {
    number: string;
    icon: ReactNode;
    title: string;
    description: string;
}) {
    return (
        <Box
            sx={{
                display: "flex",
                alignItems: "center",
                gap: 1.5,
                px: { xs: 2, md: 2.5 },
                py: 1.8,
                borderBottom: "1px solid #edf1ee",
                background: "linear-gradient(110deg, #fbfdfc 0%, #f5faf7 100%)",
            }}
        >
            <Box
                sx={{
                    width: 42,
                    height: 42,
                    flexShrink: 0,
                    display: "grid",
                    placeItems: "center",
                    borderRadius: "12px",
                    bgcolor: "#e5f5ed",
                    color: "#087653",
                }}
            >
                {icon}
            </Box>
            <Box sx={{ minWidth: 0 }}>
                <Typography sx={{ fontSize: 15, fontWeight: 750, color: "#172b24" }}>
                    <Box component="span" sx={{ color: "#07845f", mr: 0.7 }}>
                        {number}.
                    </Box>
                    {title}
                </Typography>
                <Typography sx={{ mt: 0.25, fontSize: 12, color: "#718078" }}>
                    {description}
                </Typography>
            </Box>
        </Box>
    );
}

function SectionTienIchDichVu() {
    const {
        danhSachTienIch,
        danhSachTienIchHS,
        dangTaiTienIch,
        toggleTienIch,
    } = useTienIch();

    const {
        danhSachDichVu,
        danhSachDichVuHS,
        dangTaiDichVu,
        toggleDichVu,
    } = useDichVu();

    const [danhSachTheLoai, setDanhSachTheLoai] = useState<TheLoaiTienIch[]>([]);
    const [theLoaiDangChon, setTheLoaiDangChon] = useState<number | string>("ALL");

    useEffect(() => {
        getAllTheLoai()
            .then((data) => {
                setDanhSachTheLoai(
                    data.filter((item) => item.trangThai === "DANG_HOAT_DONG")
                );
            })
            .catch((error) => console.error("Lỗi tải danh sách thể loại:", error));
    }, []);

const tienIchHienThi = useMemo(() => {
    return danhSachTienIch.filter((item) => {
        if (item.trangThai !== "DANG_HOAT_DONG") {
            return false;
        }

        if (theLoaiDangChon === "ALL") {
            return true;
        }

        const itemTheLoaiId =
            item.matheloai ?? item.theLoaiTienIch?.id;

        return Number(itemTheLoaiId) === Number(theLoaiDangChon);
    });
}, [danhSachTienIch, theLoaiDangChon]);

    const dichVuHoatDong = useMemo(
        () => danhSachDichVu.filter((item) => item.trangThai === "DANG_HOAT_DONG"),
        [danhSachDichVu]
    );

    const dsFilterTheLoai = [
        { id: "ALL", tenTheLoai: "Tất cả" },
        ...danhSachTheLoai,
    ];

    return (
        <Paper
            elevation={0}
            sx={{
                border: "1px solid #e7ece9",
                borderRadius: "16px",
                overflow: "hidden",
                boxShadow: "0 5px 20px rgba(15, 23, 42, 0.035)",
                bgcolor: "#fff",
            }}
        >
            <SectionHeading
                number="03"
                icon={<Sparkles size={20} />}
                title="Tiện ích & dịch vụ"
                description="Tạo trải nghiệm tốt hơn cho khách"
            />

            <Box sx={{ p: { xs: 2, md: 2.2 } }}>
                {/* Bộ lọc thể loại */}
                <Stack
                    direction="row"
                    spacing={1}
                    sx={{
                        overflowX: "auto",
                        pb: 1.5,
                        "&::-webkit-scrollbar": { height: 5 },
                        "&::-webkit-scrollbar-thumb": {
                            bgcolor: "#cbd5e1",
                            borderRadius: 10,
                        },
                    }}
                >
                    {dsFilterTheLoai.map((tl) => {
                        const isSelected = String(theLoaiDangChon) === String(tl.id);
                        return (
                            <Chip
                                key={tl.id}
                                label={tl.tenTheLoai}
                                clickable
                                color={isSelected ? "success" : "default"}
                                variant={isSelected ? "filled" : "outlined"}
                                onClick={() => setTheLoaiDangChon(tl.id)}
                            />
                        );
                    })}
                </Stack>

                {/* Danh sách tiện ích */}
                {dangTaiTienIch ? (
                    <Typography sx={{ fontSize: 12, color: "#64748b", py: 2 }}>
                        Đang tải danh sách tiện ích...
                    </Typography>
                ) : tienIchHienThi.length === 0 ? (
                    <Typography color="text.secondary" sx={{ textAlign: "center", py: 2 }}>
                        Không có tiện ích trong thể loại này.
                    </Typography>
                ) : (
                    <Box
                        sx={{
                            display: "grid",
                            gridTemplateColumns: { xs: "1fr", sm: "repeat(2, 1fr)" },
                            gap: 1.5,
                        }}
                    >
                        {tienIchHienThi.map((item) => {
                            const daChon = danhSachTienIchHS.includes(item.id);
                            return (
                                <Paper
                                    key={item.id}
                                    elevation={0}
                                    onClick={() => toggleTienIch(item.id)}
                                    sx={{
                                        p: 1.5,
                                        cursor: "pointer",
                                        border: "1px solid",
                                        borderColor: daChon ? "#07845f" : "#e5e7eb",
                                        bgcolor: daChon ? "#f0fdf4" : "#fff",
                                        borderRadius: 2,
                                        transition: "0.2s",
                                        "&:hover": { borderColor: "#07845f" },
                                    }}
                                >
                                    <Stack
                                        direction="row"
                                        sx={{
                                            alignItems: "center",
                                            justifyContent: "space-between",
                                        }}
                                    >
                                        <Typography sx={{ fontWeight: 500 }}>
                                            {item.tenTienIch}
                                        </Typography>
                                        {daChon && <Check size={18} color="#07845f" />}
                                    </Stack>
                                </Paper>
                            );
                        })}
                    </Box>
                )}

                <Divider sx={{ my: 2.2, borderColor: "#edf1ee" }} />

                {/* Dịch vụ bổ sung */}
                <Stack
                    direction="row"
                    sx={{
                        alignItems: "center",
                        justifyContent: "space-between",
                        mb: 1.2,
                    }}
                >
                    <Stack direction="row" sx={{ alignItems: "center" }} spacing={0.8}>
                        <ConciergeBell size={17} color="#087653" />
                        <Typography sx={{ fontSize: 13, fontWeight: 750, color: "#263b32" }}>
                            Dịch vụ bổ sung
                        </Typography>
                    </Stack>

                    <Chip
                        size="small"
                        label={`${danhSachDichVuHS.length} đang bật`}
                        sx={{
                            height: 23,
                            bgcolor: "#e7f6ee",
                            color: "#087653",
                            fontWeight: 750,
                            fontSize: 10.5,
                        }}
                    />
                </Stack>

                {dangTaiDichVu ? (
                    <Typography sx={{ fontSize: 12, color: "#64748b", py: 2 }}>
                        Đang tải danh sách dịch vụ...
                    </Typography>
                ) : dichVuHoatDong.length === 0 ? (
                    <Typography sx={{ fontSize: 12, color: "#64748b", py: 2 }}>
                        Chưa có dịch vụ nào.
                    </Typography>
                ) : (
                    <Stack spacing={1}>
                        {dichVuHoatDong.map((dv) => {
                            const kichHoat = danhSachDichVuHS.includes(dv.id);
                            return (
                                <Paper
                                    key={dv.id}
                                    elevation={0}
                                    sx={{
                                        p: 1.25,
                                        border: "1px solid",
                                        borderColor: kichHoat ? "#8bc5a6" : "#e7ece9",
                                        borderRadius: "10px",
                                        bgcolor: kichHoat ? "#f2faf5" : "#fff",
                                    }}
                                >
                                    <Stack
                                        direction="row"
                                        sx={{
                                            alignItems: "center",
                                            justifyContent: "space-between",
                                        }}
                                    >
                                        <Typography
                                            sx={{ fontSize: 12.5, fontWeight: 700, color: "#263b32" }}
                                        >
                                            {dv.tenDichVu}
                                        </Typography>
                                        <Switch
                                            checked={kichHoat}
                                            onChange={() => toggleDichVu(dv.id)}
                                            size="small"
                                        />
                                    </Stack>
                                </Paper>
                            );
                        })}
                    </Stack>
                )}
            </Box>
        </Paper>
    );
}

export default SectionTienIchDichVu;