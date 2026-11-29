
import {
    Dialog,
    DialogTitle,
    DialogContent,
    DialogActions,
    Box,
    Stack,
    Typography,
    IconButton,
    Button,
    Grid,
    Paper,
    Chip,
    Divider,
} from "@mui/material";

import {
    Close,
    HomeOutlined,
    PersonOutlined,
    LocationOnOutlined,
    PhoneOutlined,
    EmailOutlined,
    ImageOutlined,
    WifiOutlined,
    MiscellaneousServicesOutlined,
} from "@mui/icons-material";

import type { ReactNode } from "react";
import type { HomeStay } from "../../../types/homestay";

interface Props {
    open: boolean;
    onClose: () => void;
    homeStay: HomeStay | null;
}


function ThongTin({
    icon,
    label,
    value,
}: {
    icon: ReactNode;
    label: string;
    value?: string | number | null;
}) {
    return (
        <Stack
            direction="row"
            spacing={1.5}
            sx={{ alignItems: "flex-start" }}
        >
            <Box sx={{ color: "#64748b", mt: 0.3 }}>
                {icon}
            </Box>

            <Box sx={{ minWidth: 0 }}>
                <Typography
                    variant="caption"
                    color="text.secondary"
                >
                    {label}
                </Typography>

                <Typography
                    variant="body2"
                    sx={{
                        overflowWrap: "anywhere",
                        fontWeight: 600,
                        color: "#1e293b",
                    }}
                >
                    {value || "Chưa cập nhật"}
                </Typography>
            </Box>
        </Stack>
    );
}

function TieuDe({
    icon,
    children,
}: {
    icon: ReactNode;
    children: ReactNode;
}) {
    return (
        <Stack
            direction="row"
            spacing={1}
            sx={{
                alignItems: "center",
                mb: 2,
            }}
        >
            <Box
                sx={{
                    color: "#2563eb",
                    display: "flex",
                }}
            >
                {icon}
            </Box>

            <Typography
                sx={{
                    fontWeight: 700,
                    color: "#1e293b",
                }}
            >
                {children}
            </Typography>
        </Stack>
    );
}

// Khung từng khu vực
function KhuVuc({
    children,
}: {
    children: ReactNode;
}) {
    return (
        <Paper
            elevation={0}
            sx={{
                p: { xs: 2, sm: 2.5 },
                border: "1px solid #e2e8f0",
                borderRadius: 2.5,
                bgcolor: "#fff",
            }}
        >
            {children}
        </Paper>
    );
}

function ModalChiTietHomeStay({
    open,
    onClose,
    homeStay,
}: Props) {
    if (!homeStay) return null;

    return (
        <Dialog
            open={open}
            onClose={onClose}
            fullWidth
            maxWidth="md"
            scroll="paper"
            slotProps={{
                paper: {
                    sx: {
                        borderRadius: 3,
                        maxHeight: "92vh",
                    },
                },
            }}
        >
            {/* HEADER */}
            <DialogTitle
                sx={{
                    px: 3,
                    py: 2,
                    borderBottom: "1px solid #e2e8f0",
                    bgcolor: "#f8fafc",
                }}
            >
                <Stack
                    direction="row"
                    sx={{
                        justifyContent: "space-between",
                        alignItems: "center",
                    }}
                >
                    <Box>
                        <Typography
                            variant="h6"
                            sx={{ fontWeight: 800 }}
                        >
                            Chi tiết HomeStay
                        </Typography>

                        <Typography
                            variant="caption"
                            color="text.secondary"
                        >
                            Thông tin chi tiết cơ sở lưu trú
                        </Typography>
                    </Box>

                    <IconButton
                        onClick={onClose}
                        size="small"
                    >
                        <Close />
                    </IconButton>
                </Stack>
            </DialogTitle>

            {/* CONTENT */}
            <DialogContent
                sx={{
                    p: { xs: 2, sm: 3 },
                    bgcolor: "#f8fafc",
                }}
            >
                <Stack spacing={2.5}>

                    {/* 01. THÔNG TIN CHUNG */}
                    <KhuVuc>
                        <Stack
                            direction="row"
                            sx={{
                                alignItems: "center",
                                justifyContent: "space-between",
                                gap: 1,
                            }}
                        >
                            <Stack
                                direction="row"
                                spacing={1.5}
                                sx={{ alignItems: "center", minWidth: 0 }}
                            >
                                <Box
                                    sx={{
                                        width: 46,
                                        height: 46,
                                        flexShrink: 0,
                                        bgcolor: "#eff6ff",
                                        color: "#2563eb",
                                        borderRadius: 2,
                                        display: "flex",
                                        alignItems: "center",
                                        justifyContent: "center",
                                    }}
                                >
                                    <HomeOutlined fontSize="large" />
                                </Box>

                                <Box sx={{ minWidth: 0 }}>
                                    <Typography
                                        sx={{
                                            fontWeight: 800,
                                            color: "#1e293b",
                                        }}
                                    >
                                        {homeStay.tenHomeStay}
                                    </Typography>

                                    <Typography
                                        variant="caption"
                                        color="text.secondary"
                                    >
                                        Mã HomeStay: {homeStay.id}
                                    </Typography>
                                </Box>
                            </Stack>

                            <Chip
                                label="Thông tin HomeStay"
                                color="primary"
                                size="small"
                                variant="outlined"
                            />
                        </Stack>

                        <Divider sx={{ my: 2 }} />

                        <TieuDe icon={<HomeOutlined />}>
                            Thông tin cơ sở lưu trú
                        </TieuDe>

                        <Grid container spacing={2.5}>
                            <Grid size={{ xs: 12 }}>
                                <ThongTin
                                    icon={<HomeOutlined fontSize="small" />}
                                    label="Tên HomeStay"
                                    value={homeStay.tenHomeStay}
                                />
                            </Grid>

                            <Grid size={{ xs: 12 }}>
                                <Typography
                                    variant="caption"
                                    color="text.secondary"
                                >
                                    Mô tả
                                </Typography>

                                <Typography
                                    variant="body2"
                                    sx={{
                                        mt: 0.5,
                                        lineHeight: 1.8,
                                        whiteSpace: "pre-line",
                                        color: "#334155",
                                    }}
                                >
                                    {homeStay.moTa || "Chưa có mô tả"}
                                </Typography>
                            </Grid>
                        </Grid>
                    </KhuVuc>

                    {/* 02. CHỦ HOMESTAY */}
                    <KhuVuc>
                        <TieuDe icon={<PersonOutlined />}>
                            Thông tin chủ HomeStay
                        </TieuDe>

                        <Grid container spacing={2.5}>
                            <Grid size={{ xs: 12, sm: 6 }}>
                                <ThongTin
                                    icon={<PersonOutlined fontSize="small" />}
                                    label="Họ và tên"
                                    value={homeStay.tenChuHomeStay}
                                />
                            </Grid>

                            <Grid size={{ xs: 12, sm: 6 }}>
                                <ThongTin
                                    icon={<PhoneOutlined fontSize="small" />}
                                    label="Số điện thoại"
                                    value={homeStay.soDienThoai}
                                />
                            </Grid>

                            <Grid size={{ xs: 12 }}>
                                <ThongTin
                                    icon={<EmailOutlined fontSize="small" />}
                                    label="Email"
                                    value={homeStay.email}
                                />
                            </Grid>
                        </Grid>
                    </KhuVuc>

                    {/* 03. ĐỊA CHỈ */}
                    <KhuVuc>
                        <TieuDe icon={<LocationOnOutlined />}>
                            Địa chỉ HomeStay
                        </TieuDe>

                        <Grid container spacing={2.5}>
                            <Grid size={{ xs: 12 }}>
                                <ThongTin
                                    icon={<LocationOnOutlined />}
                                    label="Địa chỉ cụ thể"
                                    value={homeStay.diaChi}
                                />
                            </Grid>

                            <Grid size={{ xs: 12, sm: 6 }}>
                                <ThongTin
                                    icon={<LocationOnOutlined />}
                                    label="Phường / Xã"
                                    value={homeStay.phuongXa}
                                />
                            </Grid>

                            <Grid size={{ xs: 12, sm: 6 }}>
                                <ThongTin
                                    icon={<LocationOnOutlined />}
                                    label="Tỉnh / Thành"
                                    value={homeStay.tinhThanh}
                                />
                            </Grid>
                        </Grid>
                    </KhuVuc>

                    {/* 04. HÌNH ẢNH */}
                    <KhuVuc>
                        <Stack
                            direction="row"
                            sx={{
                                alignItems: "center",
                                justifyContent: "space-between",
                                mb: 2,
                            }}
                        >
                            <TieuDe icon={<ImageOutlined />}>
                                Hình ảnh HomeStay
                            </TieuDe>

                            <Chip
                                size="small"
                                label={`${homeStay.danhSachHinhAnh?.length ?? 0} ảnh`}
                                variant="outlined"
                                color="primary"
                            />
                        </Stack>

                        {homeStay.danhSachHinhAnh?.length > 0 ? (
                            <Grid container spacing={2}>
                                {homeStay.danhSachHinhAnh.map((anh) => (
                                    <Grid
                                        key={anh.id}
                                        size={{ xs: 6, sm: 4, md: 3 }}
                                    >
                                        <Box
                                            sx={{
                                                position: "relative",
                                                height: 140,
                                                borderRadius: 2,
                                                overflow: "hidden",
                                                border: "1px solid #e2e8f0",
                                            }}
                                        >
                                            <Box
                                                component="img"
                                                src={anh.duongDan}
                                                alt="Ảnh HomeStay"
                                                sx={{
                                                    width: "100%",
                                                    height: "100%",
                                                    objectFit: "cover",
                                                    display: "block",
                                                }}
                                            />

                                            {anh.laAnhDaiDien && (
                                                <Chip
                                                    label="Ảnh đại diện"
                                                    size="small"
                                                    color="primary"
                                                    sx={{
                                                        position: "absolute",
                                                        top: 8,
                                                        left: 8,
                                                        fontSize: 10,
                                                    }}
                                                />
                                            )}
                                        </Box>
                                    </Grid>
                                ))}
                            </Grid>
                        ) : (
                            <Box
                                sx={{
                                    border: "1px dashed #cbd5e1",
                                    borderRadius: 2,
                                    p: 3,
                                    textAlign: "center",
                                    bgcolor: "#f8fafc",
                                }}
                            >
                                <ImageOutlined
                                    sx={{
                                        fontSize: 36,
                                        color: "#94a3b8",
                                    }}
                                />

                                <Typography
                                    variant="body2"
                                    color="text.secondary"
                                    sx={{ mt: 1 }}
                                >
                                    HomeStay chưa có hình ảnh
                                </Typography>
                            </Box>
                        )}
                    </KhuVuc>

                    {/* 05. TIỆN ÍCH */}
                    <KhuVuc>
                        <TieuDe icon={<WifiOutlined />}>
                            Tiện ích
                        </TieuDe>

                        <Stack
                            direction="row"
                            sx={{
                                flexWrap: "wrap",
                                gap: 1,
                            }}
                        >
                            {homeStay.tienIchHienThi?.length ? (
                                homeStay.tienIchHienThi.map((item, index) => (
                                    <Chip
                                        key={index}
                                        label={item}
                                        color="primary"
                                        variant="outlined"
                                        size="small"
                                    />
                                ))
                            ) : (
                                <Typography
                                    variant="body2"
                                    color="text.secondary"
                                >
                                    Chưa có tiện ích
                                </Typography>
                            )}
                        </Stack>
                    </KhuVuc>

                    {/* 06. DỊCH VỤ */}
                    <KhuVuc>
                        <TieuDe
                            icon={<MiscellaneousServicesOutlined />}
                        >
                            Dịch vụ bổ sung
                        </TieuDe>

                        <Stack
                            direction="row"
                            sx={{
                                flexWrap: "wrap",
                                gap: 1,
                            }}
                        >
                            {homeStay.dichVuHienThi?.length ? (
                                homeStay.dichVuHienThi.map((item, index) => (
                                    <Chip
                                        key={index}
                                        label={item}
                                        color="success"
                                        variant="outlined"
                                        size="small"
                                    />
                                ))
                            ) : (
                                <Typography
                                    variant="body2"
                                    color="text.secondary"
                                >
                                    Chưa có dịch vụ
                                </Typography>
                            )}
                        </Stack>
                    </KhuVuc>
                </Stack>
            </DialogContent>

            {/* FOOTER */}
            <DialogActions
                sx={{
                    p: 2.5,
                    borderTop: "1px solid #e2e8f0",
                    bgcolor: "#fff",
                }}
            >
                <Button
                    variant="contained"
                    onClick={onClose}
                    sx={{
                        textTransform: "none",
                        px: 3,
                    }}
                >
                    Đóng
                </Button>
            </DialogActions>
        </Dialog>
    );
}

export default ModalChiTietHomeStay;
