import { Box, Button, Chip, Stack, Typography } from "@mui/material";
import { MapPin, ArrowRight } from "lucide-react";
import { useNavigate } from "react-router-dom";
import type { HomeStay } from "../../../types/homestay";

interface Props {
    homeStay: HomeStay;
    giaThapNhat?: number;
    giaGoc?: number;
    phanTramTietKiem?: number;
    variant?: "vertical" | "horizontal";
}

const formatGia = (gia: number) =>
    `${new Intl.NumberFormat("vi-VN").format(gia)}đ`;

function HomeStayCard({
    homeStay,
    giaThapNhat,
    giaGoc,
    phanTramTietKiem,
    variant = "vertical",
}: Props) {
    const navigate = useNavigate();

    const anhDaiDien =
        homeStay.danhSachHinhAnh?.find((anh) => anh.laAnhDaiDien)?.duongDan ||
        homeStay.danhSachHinhAnh?.[0]?.duongDan ||
        "/images/no-image.jpg";

    const giaHienThi = giaThapNhat ?? homeStay.giaThapNhat;
    const giaGocHienThi = giaGoc ?? homeStay.giaGoc;
    const phanTramHienThi = phanTramTietKiem ?? homeStay.phanTramTietKiem;

    const coGiamGia =
        giaGocHienThi != null &&
        giaHienThi != null &&
        giaHienThi < giaGocHienThi;

    const isHorizontal = variant === "horizontal";

    return (
        <Box
            onClick={() => navigate(`/homestay/${homeStay.id}`)}
            sx={{
                display: "flex",
                flexDirection: isHorizontal ? { xs: "column", sm: "row" } : "column",
                height: isHorizontal ? { sm: 210 } : "100%",
                overflow: "hidden",
                borderRadius: 3,
                border: "1px solid #E2E8F0",
                bgcolor: "#fff",
                cursor: "pointer",
                position: "relative",
                transition: "all 0.2s ease",
                "&:hover": {
                    borderColor: "#15803D",
                    transform: isHorizontal ? "none" : "translateY(-4px)",
                    boxShadow: "0 8px 24px rgba(15, 23, 42, 0.08)",
                },
            }}
        >
            {/* Badge % giảm giá ở góc trên ảnh */}
            {coGiamGia && phanTramHienThi != null && phanTramHienThi > 0 && (
                <Chip
                    label={`-${Math.round(phanTramHienThi)}%`}
                    size="small"
                    sx={{
                        position: "absolute",
                        top: 12,
                        left: 12,
                        zIndex: 2,
                        bgcolor: "#DC2626",
                        color: "#fff",
                        fontWeight: 800,
                        fontSize: 12,
                        boxShadow: "0 2px 8px rgba(220,38,38,0.3)",
                    }}
                />
            )}

            {/* Ảnh đại diện */}
            <Box
                component="img"
                src={anhDaiDien}
                alt={homeStay.tenHomeStay}
                sx={{
                    width: isHorizontal ? { xs: "100%", sm: 260 } : "100%",
                    height: isHorizontal ? { xs: 190, sm: "100%" } : 190,
                    objectFit: "cover",
                    flexShrink: 0,
                }}
            />

            {/* Nội dung giữa */}
            <Stack
                sx={{ flex: 1, p: 2, minWidth: 0, justifyContent: "space-between" }}
            >
                <Box>
                    {homeStay.tenTheLoaiHomeStay && (
                        <Chip
                            label={homeStay.tenTheLoaiHomeStay}
                            size="small"
                            sx={{
                                mb: 0.8,
                                height: 22,
                                fontSize: 11,
                                fontWeight: 700,
                                bgcolor: "#ECFDF5",
                                color: "#15803D",
                            }}
                        />
                    )}

                    <Typography
                        sx={{
                            fontSize: 16,
                            fontWeight: 750,
                            color: "#172B24",
                            mb: 0.5,
                            overflow: "hidden",
                            textOverflow: "ellipsis",
                            whiteSpace: "nowrap",
                        }}
                    >
                        {homeStay.tenHomeStay}
                    </Typography>

                    <Box
                        sx={{
                            display: "flex",
                            alignItems: "center",
                            gap: 0.5,
                            color: "#64748B",
                            minWidth: 0,
                        }}
                    >
                        <MapPin size={14} style={{ flexShrink: 0 }} />
                        <Typography
                            sx={{
                                fontSize: 13,
                                overflow: "hidden",
                                textOverflow: "ellipsis",
                                whiteSpace: "nowrap",
                            }}
                        >
                            {homeStay.phuongXa},{homeStay.tinhThanh}
                        </Typography>
                    </Box>
                </Box>

                {/* Tiện ích (chỉ hiện ở dạng ngang) */}
                {isHorizontal && (homeStay.tienIchHienThi?.length ?? 0) > 0 && (
                    <Stack direction="row" sx={{ mt: 1, gap: 0.8, flexWrap: "wrap" }}>
                        {homeStay.tienIchHienThi!.slice(0, 4).map((ti) => (
                            <Chip
                                key={ti}
                                label={ti}
                                size="small"
                                variant="outlined"
                                sx={{ fontSize: 11, borderColor: "#E2E8F0", color: "#475569" }}
                            />
                        ))}
                    </Stack>
                )}

                {/* Giá (khi ở dạng card dọc) */}
                {!isHorizontal && (
                    <Stack
                        direction="row"
                        sx={{
                            alignItems: "flex-end",
                            justifyContent: "space-between",
                            pt: 1.5,
                            mt: 1.5,
                            borderTop: "1px solid #F1F5F9",
                        }}
                    >
                        <Typography sx={{ fontSize: 12.5, color: "#64748B", fontWeight: 500 }}>
                            Giá chỉ từ
                        </Typography>

                        <Box sx={{ textAlign: "right" }}>
                            {coGiamGia && (
                                <Typography
                                    sx={{
                                        fontSize: 12.5,
                                        color: "#DC2626",
                                        textDecoration: "line-through",
                                        fontWeight: 600,
                                        lineHeight: 1.1,
                                    }}
                                >
                                    {formatGia(giaGocHienThi!)}
                                </Typography>
                            )}

                            <Typography
                                sx={{
                                    fontSize: 17,
                                    fontWeight: 800,
                                    color: "#15803D",
                                    lineHeight: 1.2,
                                }}
                            >
                                {giaHienThi != null ? (
                                    <>
                                        {formatGia(giaHienThi)}
                                        <Box
                                            component="span"
                                            sx={{
                                                fontSize: 12,
                                                fontWeight: 500,
                                                color: "#64748B",
                                                ml: 0.4,
                                            }}
                                        >
                                            / đêm
                                        </Box>
                                    </>
                                ) : (
                                    "Liên hệ"
                                )}
                            </Typography>
                        </Box>
                    </Stack>
                )}
            </Stack>

            {/* Cột giá bên phải (chỉ hiện ở dạng ngang) */}
            {isHorizontal && (
                <Stack
                    sx={{
                        justifyContent: "space-between",
                        alignItems: { xs: "flex-start", sm: "flex-end" },
                        p: 2,
                        minWidth: { sm: 185 },
                        borderTop: { xs: "1px solid #F1F5F9", sm: "none" },
                        borderLeft: { sm: "1px solid #F1F5F9" },
                        bgcolor: "#FAFDFB",
                    }}
                >
                    <Box sx={{ textAlign: { xs: "left", sm: "right" } }}>
                        <Typography sx={{ fontSize: 12, color: "#64748B" }}>
                            Giá chỉ từ
                        </Typography>

                        {coGiamGia && (
                            <Typography
                                sx={{
                                    fontSize: 13,
                                    color: "#DC2626",
                                    textDecoration: "line-through",
                                    fontWeight: 600,
                                }}
                            >
                                {formatGia(giaGocHienThi!)}
                            </Typography>
                        )}

                        <Typography sx={{ fontSize: 18, fontWeight: 800, color: "#15803D" }}>
                            {giaHienThi != null ? formatGia(giaHienThi) : "Liên hệ"}
                        </Typography>
                        {giaHienThi != null && (
                            <Typography sx={{ fontSize: 11.5, color: "#64748B" }}>
                                / đêm
                            </Typography>
                        )}
                    </Box>

                    <Button
                        variant="contained"
                        size="small"
                        endIcon={<ArrowRight size={15} />}
                        sx={{
                            mt: { xs: 1.5, sm: 0 },
                            bgcolor: "#15803D",
                            textTransform: "none",
                            fontWeight: 600,
                            borderRadius: 2,
                            boxShadow: "none",
                            "&:hover": { bgcolor: "#166534", boxShadow: "none" },
                        }}
                    >
                        Xem phòng
                    </Button>
                </Stack>
            )}
        </Box>
    );
}

export default HomeStayCard;