
import {
    Box,
    Chip,
    Divider,
    Paper,
    Stack,
    Switch,
    Typography,
} from "@mui/material";

import {
    Sparkles,
    ConciergeBell,
    Check,
} from "lucide-react";

import type { ReactNode } from "react";

interface TienIch {
    id: number;
    tenTienIch: string;
    trangThai: string;
}

interface DichVu {
    id: number;
    tenDichVu: string;
    trangThai: string;
}

interface Props {
    danhSachTienIch: TienIch[];
    danhSachTienIchHS: number[];
    dangTaiTienIch: boolean;
    toggleTienIch: (id: number) => void;

    danhSachDichVu: DichVu[];
    danhSachDichVuHS: number[];
    dangTaiDichVu: boolean;
    toggleDichVu: (id: number) => void;
}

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
                background:
                    "linear-gradient(110deg, #fbfdfc 0%, #f5faf7 100%)",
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
                <Typography
                    sx={{
                        fontSize: 15,
                        fontWeight: 750,
                        color: "#172b24",
                    }}
                >
                    <Box
                        component="span"
                        sx={{ color: "#07845f", mr: 0.7 }}
                    >
                        {number}.
                    </Box>
                    {title}
                </Typography>

                <Typography
                    sx={{
                        mt: 0.25,
                        fontSize: 12,
                        color: "#718078",
                    }}
                >
                    {description}
                </Typography>
            </Box>
        </Box>
    );
}

function SectionTienIchDichVu({
    danhSachTienIch,
    danhSachTienIchHS,
    dangTaiTienIch,
    toggleTienIch,
    danhSachDichVu,
    danhSachDichVuHS,
    dangTaiDichVu,
    toggleDichVu,
}: Props) {
    const tienIchHoatDong = danhSachTienIch.filter(
        (item) => item.trangThai === "DANG_HOAT_DONG"
    );

    const dichVuHoatDong = danhSachDichVu.filter(
        (item) => item.trangThai === "DANG_HOAT_DONG"
    );

    return (
        <Paper
            elevation={0}
            sx={{
                border: "1px solid #e7ece9",
                borderRadius: "16px",
                overflow: "hidden",
                boxShadow: "0 5px 20px rgba(15, 23, 42, 0.035)",
                backgroundColor: "#fff",
            }}
        >
            <SectionHeading
                number="03"
                icon={<Sparkles size={20} />}
                title="Tiện ích & dịch vụ"
                description="Tạo trải nghiệm tốt hơn cho khách"
            />

            <Box sx={{ p: { xs: 2, md: 2.2 } }}>
                {/* Tiện ích */}
                <Box
                    sx={{
                        display: "grid",
                        gridTemplateColumns: "repeat(2, minmax(0, 1fr))",
                        gap: 0.9,
                    }}
                >
                    {dangTaiTienIch ? (
                        <Typography
                            sx={{
                                fontSize: 12,
                                color: "#64748b",
                                py: 2,
                                gridColumn: "1 / -1",
                            }}
                        >
                            Đang tải danh sách tiện ích...
                        </Typography>
                    ) : tienIchHoatDong.length === 0 ? (
                        <Typography
                            sx={{
                                fontSize: 12,
                                color: "#64748b",
                                py: 2,
                                gridColumn: "1 / -1",
                            }}
                        >
                            Chưa có tiện ích nào.
                        </Typography>
                    ) : (
                        tienIchHoatDong.map((item) => {
                            const daChon = danhSachTienIchHS.includes(
                                item.id
                            );

                            return (
                                <Box
                                    key={item.id}
                                    onClick={() => toggleTienIch(item.id)}
                                    role="button"
                                    tabIndex={0}
                                    onKeyDown={(e) => {
                                        if (
                                            e.key === "Enter" ||
                                            e.key === " "
                                        ) {
                                            e.preventDefault();
                                            toggleTienIch(item.id);
                                        }
                                    }}
                                    sx={{
                                        minHeight: 48,
                                        cursor: "pointer",
                                        display: "flex",
                                        alignItems: "center",
                                        gap: 0.8,
                                        px: 1,
                                        py: 0.8,
                                        border: "1px solid",
                                        borderColor: daChon
                                            ? "#75b99a"
                                            : "#e7ece9",
                                        borderRadius: "9px",
                                        bgcolor: daChon
                                            ? "#eff9f3"
                                            : "#fff",
                                        color: daChon
                                            ? "#176447"
                                            : "#5f6e65",
                                        "&:hover": {
                                            borderColor: "#75b99a",
                                        },
                                    }}
                                >
                                    <Box
                                        sx={{
                                            width: 17,
                                            height: 17,
                                            flexShrink: 0,
                                            display: "grid",
                                            placeItems: "center",
                                            border: "1px solid",
                                            borderColor: daChon
                                                ? "#07845f"
                                                : "#cbd5ce",
                                            borderRadius: "5px",
                                            bgcolor: daChon
                                                ? "#07845f"
                                                : "#fff",
                                            color: "#fff",
                                        }}
                                    >
                                        {daChon && (
                                            <Check
                                                size={12}
                                                strokeWidth={3}
                                            />
                                        )}
                                    </Box>

                                    <Typography
                                        sx={{
                                            fontSize: 11.2,
                                            lineHeight: 1.3,
                                            fontWeight: daChon
                                                ? 700
                                                : 500,
                                        }}
                                    >
                                        {item.tenTienIch}
                                    </Typography>
                                </Box>
                            );
                        })
                    )}
                </Box>

                <Divider
                    sx={{
                        my: 2.2,
                        borderColor: "#edf1ee",
                    }}
                />

                {/* Dịch vụ */}
                <Box
                    sx={{
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "space-between",
                        mb: 1.2,
                    }}
                >
                    <Box
                        sx={{
                            display: "flex",
                            alignItems: "center",
                            gap: 0.8,
                        }}
                    >
                        <ConciergeBell
                            size={17}
                            color="#087653"
                        />

                        <Typography
                            sx={{
                                fontSize: 13,
                                fontWeight: 750,
                                color: "#263b32",
                            }}
                        >
                            Dịch vụ bổ sung
                        </Typography>
                    </Box>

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
                </Box>

                {dangTaiDichVu ? (
                    <Typography
                        sx={{
                            fontSize: 12,
                            color: "#64748b",
                            py: 2,
                        }}
                    >
                        Đang tải danh sách dịch vụ...
                    </Typography>
                ) : dichVuHoatDong.length === 0 ? (
                    <Typography
                        sx={{
                            fontSize: 12,
                            color: "#64748b",
                            py: 2,
                        }}
                    >
                        Chưa có dịch vụ nào.
                    </Typography>
                ) : (
                    <Stack spacing={1}>
                        {dichVuHoatDong.map((dv) => {
                            const kichHoat =
                                danhSachDichVuHS.includes(dv.id);

                            return (
                                <Paper
                                    key={dv.id}
                                    elevation={0}
                                    sx={{
                                        p: 1.25,
                                        border: "1px solid",
                                        borderColor: kichHoat
                                            ? "#8bc5a6"
                                            : "#e7ece9",
                                        borderRadius: "10px",
                                        bgcolor: kichHoat
                                            ? "#f2faf5"
                                            : "#fff",
                                    }}
                                >
                                    <Stack
                                        direction="row"
                                        sx={{
                                            alignItems: "center",
                                            justifyContent:
                                                "space-between",
                                        }}
                                    >
                                        <Typography
                                            sx={{
                                                fontSize: 12.5,
                                                fontWeight: 700,
                                                color: "#263b32",
                                            }}
                                        >
                                            {dv.tenDichVu}
                                        </Typography>

                                        <Switch
                                            checked={kichHoat}
                                            onChange={() =>
                                                toggleDichVu(dv.id)
                                            }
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
