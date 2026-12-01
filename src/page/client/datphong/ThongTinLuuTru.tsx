import { Box, Chip, Paper, Stack, Typography } from "@mui/material";
import { Baby, CalendarDays, Clock, Moon, User } from "lucide-react";
import type { ThongTinTimKiemPhong } from "../../../types/phong";

interface Props {
    timKiem: ThongTinTimKiemPhong;
}

const dinhDangNgay = (ngay: string) => {
    const [nam, thang, ngayTrongThang] = ngay.split("-");
    return `${ngayTrongThang}/${thang}/${nam}`;
};

const tinhSoDem = (checkIn: string, checkOut: string) => {
    const batDau = new Date(`${checkIn}T00:00:00`);
    const ketThuc = new Date(`${checkOut}T00:00:00`);

    return Math.max(
        0,
        Math.round(
            (ketThuc.getTime() - batDau.getTime()) / 86400000
        )
    );
};

function ThongTinLuuTru({ timKiem }: Props) {
    const soDem = tinhSoDem(timKiem.checkIn, timKiem.checkOut);

    return (
        <Paper
            elevation={0}
            sx={{
                borderRadius: 4,
                border: "1px solid #e2e8f0",
                bgcolor: "#ffffff",
                overflow: "hidden",
                boxShadow: "0 4px 20px -2px rgba(15, 23, 42, 0.04)",
                transition: "box-shadow 0.2s ease",
                "&:hover": {
                    boxShadow: "0 10px 25px -5px rgba(15, 23, 42, 0.08)",
                },
            }}
        >
            {/* Header */}
            <Box
                sx={{
                    px: 3,
                    py: 2.25,
                    background: "linear-gradient(135deg, #f0fdf4 0%, #ffffff 100%)",
                    borderBottom: "1px solid #f1f5f9",
                }}
            >
                <Box
                    sx={{
                        display: "flex",
                        flexDirection: "row",
                        alignItems: "center",
                        gap: 1.5,
                    }}
                >
                    <Box
                        sx={{
                            width: 40,
                            height: 40,
                            borderRadius: 2.5,
                            bgcolor: "#dcfce7",
                            color: "#15803d",
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center",
                            flexShrink: 0,
                        }}
                    >
                        <CalendarDays size={20} strokeWidth={2.2} />
                    </Box>
                    <Box>
                        <Typography
                            sx={{
                                fontWeight: 800,
                                fontSize: 17,
                                color: "#0f172a",
                                lineHeight: 1.2,
                            }}
                        >
                            Thông tin lưu trú
                        </Typography>
                        <Typography sx={{ fontSize: 12.5, color: "#64748b", mt: 0.3 }}>
                            Chi tiết thời gian nhận, trả phòng & số lượng khách
                        </Typography>
                    </Box>
                </Box>
            </Box>

            {/* Body: Check-in / Số đêm / Check-out */}
            <Box sx={{ p: 3 }}>
                <Box
                    sx={{
                        display: "grid",
                        gridTemplateColumns: { xs: "1fr", sm: "1fr auto 1fr" },
                        alignItems: "center",
                        gap: { xs: 2, sm: 1.5 },
                    }}
                >
                    {/* Nhận phòng */}
                    <Box
                        sx={{
                            p: 2,
                            borderRadius: 3,
                            bgcolor: "#f8fafc",
                            border: "1px solid #f1f5f9",
                            transition: "all 0.2s ease",
                            "&:hover": {
                                borderColor: "#bbf7d0",
                                bgcolor: "#f0fdf4",
                            },
                        }}
                    >
                        <Typography
                            sx={{
                                fontSize: 11,
                                fontWeight: 700,
                                letterSpacing: "0.08em",
                                color: "#15803d",
                                textTransform: "uppercase",
                            }}
                        >
                            Nhận phòng
                        </Typography>
                        <Typography
                            sx={{
                                fontSize: 19,
                                fontWeight: 800,
                                color: "#0f172a",
                                mt: 0.75,
                                letterSpacing: "-0.02em",
                            }}
                        >
                            {dinhDangNgay(timKiem.checkIn)}
                        </Typography>
                        <Stack
                            direction="row"
                            spacing={0.6}
                            sx={{ mt: 0.75, color: "#64748b", alignItems: "center" }}
                        >
                            <Clock size={14} />
                            <Typography sx={{ fontSize: 13, fontWeight: 500 }}>
                                Từ 14:00
                            </Typography>
                        </Stack>
                    </Box>

                    {/* Badge số đêm ở giữa */}
                    <Stack
                        direction={{ xs: "row", sm: "column" }}
                        spacing={0.5}
                        sx={{
                            px: 1,
                            alignItems: "center",
                            justifyContent: "center",
                        }}
                    >
                        <Box
                            sx={{
                                display: { xs: "none", sm: "block" },
                                width: "100%",
                                borderTop: "1.5px dashed #cbd5e1",
                                mb: 0.5,
                            }}
                        />
                        <Chip
                            icon={<Moon size={14} color="#15803d" />}
                            label={`${soDem} đêm`}
                            size="small"
                            sx={{
                                bgcolor: "#dcfce7",
                                color: "#166534",
                                fontWeight: 800,
                                fontSize: 12.5,
                                px: 0.5,
                                border: "1px solid #bbf7d0",
                                "& .MuiChip-icon": {
                                    ml: 0.8,
                                },
                            }}
                        />
                        <Box
                            sx={{
                                display: { xs: "none", sm: "block" },
                                width: "100%",
                                borderTop: "1.5px dashed #cbd5e1",
                                mt: 0.5,
                            }}
                        />
                    </Stack>

                    {/* Trả phòng */}
                    <Box
                        sx={{
                            p: 2,
                            borderRadius: 3,
                            bgcolor: "#f8fafc",
                            border: "1px solid #f1f5f9",
                            textAlign: { xs: "left", sm: "right" },
                            transition: "all 0.2s ease",
                            "&:hover": {
                                borderColor: "#bbf7d0",
                                bgcolor: "#f0fdf4",
                            },
                        }}
                    >
                        <Typography
                            sx={{
                                fontSize: 11,
                                fontWeight: 700,
                                letterSpacing: "0.08em",
                                color: "#64748b",
                                textTransform: "uppercase",
                            }}
                        >
                            Trả phòng
                        </Typography>
                        <Typography
                            sx={{
                                fontSize: 19,
                                fontWeight: 800,
                                color: "#0f172a",
                                mt: 0.75,
                                letterSpacing: "-0.02em",
                            }}
                        >
                            {dinhDangNgay(timKiem.checkOut)}
                        </Typography>
                        <Stack
                            direction="row"
                            spacing={0.6}
                            sx={{
                                mt: 0.75,
                                color: "#64748b",
                                alignItems: "center",
                                justifyContent: { xs: "flex-start", sm: "flex-end" },
                            }}
                        >
                            <Clock size={14} />
                            <Typography sx={{ fontSize: 13, fontWeight: 500 }}>
                                Trước 12:00
                            </Typography>
                        </Stack>
                    </Box>
                </Box>
            </Box>

            {/* Đường cắt kiểu vé (Ticket Divider) */}
            <Box sx={{ position: "relative", display: "flex", alignItems: "center" }}>
                <Box
                    sx={{
                        width: 16,
                        height: 16,
                        borderRadius: "50%",
                        bgcolor: "#f8fafc",
                        border: "1px solid #e2e8f0",
                        ml: -1,
                    }}
                />
                <Box
                    sx={{
                        flex: 1,
                        borderTop: "1.5px dashed #e2e8f0",
                    }}
                />
                <Box
                    sx={{
                        width: 16,
                        height: 16,
                        borderRadius: "50%",
                        bgcolor: "#f8fafc",
                        border: "1px solid #e2e8f0",
                        mr: -1,
                    }}
                />
            </Box>

            {/* Footer: Số lượng khách */}
            <Box
                sx={{
                    px: 3,
                    py: 2,
                    bgcolor: "#fafafa",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    flexWrap: "wrap",
                    gap: 1.5,
                }}
            >
                <Typography
                    sx={{
                        fontSize: 12.5,
                        fontWeight: 600,
                        color: "#64748b",
                    }}
                >
                    Số lượng khách
                </Typography>

                <Stack direction="row" spacing={1.25} sx={{ flexWrap: "wrap" }}>
                    <Box
                        sx={{
                            display: "flex",
                            alignItems: "center",
                            gap: 0.75,
                            px: 1.5,
                            py: 0.6,
                            borderRadius: 2,
                            bgcolor: "#ffffff",
                            border: "1px solid #e2e8f0",
                        }}
                    >
                        <User size={15} color="#15803d" />
                        <Typography sx={{ fontSize: 13.5, fontWeight: 600, color: "#1e293b" }}>
                            {timKiem.nguoiLon} người lớn
                        </Typography>
                    </Box>

                    <Box
                        sx={{
                            display: "flex",
                            alignItems: "center",
                            gap: 0.75,
                            px: 1.5,
                            py: 0.6,
                            borderRadius: 2,
                            bgcolor: "#ffffff",
                            border: "1px solid #e2e8f0",
                        }}
                    >
                        <Baby size={15} color="#15803d" />
                        <Typography sx={{ fontSize: 13.5, fontWeight: 600, color: "#1e293b" }}>
                            {timKiem.treEm} trẻ em
                        </Typography>
                    </Box>
                </Stack>
            </Box>
        </Paper>
    );
}

export default ThongTinLuuTru;