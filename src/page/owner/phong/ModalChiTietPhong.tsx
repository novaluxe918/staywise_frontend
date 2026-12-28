import React from "react";
import {
    Dialog,
    DialogTitle,
    DialogContent,
    DialogActions,
    Button,
    Typography,
    Stack,
    Chip,
    Divider,
    Box,
    IconButton,
    Grid,
} from "@mui/material";
import CloseIcon from "@mui/icons-material/Close";
import KingBedOutlinedIcon from "@mui/icons-material/KingBedOutlined";
import PeopleOutlinedIcon from "@mui/icons-material/PeopleOutlined";
import SquareFootOutlinedIcon from "@mui/icons-material/SquareFootOutlined";
import type { Phong } from "../../../types/phong";

const TEN_LOAI_PHONG: Record<string, string> = {
    PHONG_DON: "Phòng đơn",
    PHONG_DOI: "Phòng đôi",
    PHONG_GIA_DINH: "Phòng gia đình",
    PHONG_DORM: "Phòng Dorm",
    PHONG_VIP: "Phòng VIP",
    PHONG_STUDIO: "Phòng Studio",
    PHONG_BUNGALOW: "Bungalow",
};

interface Props {
    open: boolean;
    onClose: () => void;
    phong: Phong | null;
}

export default function ModalChiTietPhong({ open, onClose, phong }: Props) {
    if (!phong) return null;

    const nguoiLon =
        phong.danhSachSoNguoi?.find((x) => x.theLoaiNguoi === "NGUOI_LON")?.soLuong ?? 0;
    const treEm =
        phong.danhSachSoNguoi?.find((x) => x.theLoaiNguoi === "TRE_EM")?.soLuong ?? 0;

    const listTienIch: any[] =
        (phong as any).danhSachTienIch ?? (phong as any).tienIches ?? [];
    const tenTienIch = listTienIch
        .map((item) => (typeof item === "string" ? item : item.tenTienIch))
        .filter(Boolean);

    return (
        <Dialog open={open} onClose={onClose} maxWidth="sm" fullWidth>
            <DialogTitle sx={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <Box>
                    <Typography variant="h6" sx={{ fontWeight: 700 }}>
                        {phong.tenPhong}
                    </Typography>
                    <Chip
                        label={TEN_LOAI_PHONG[phong.loaiPhong] || phong.loaiPhong}
                        size="small"
                        color="primary"
                        variant="outlined"
                        sx={{ mt: 0.5 }}
                    />
                </Box>
                <IconButton onClick={onClose} size="small">
                    <CloseIcon />
                </IconButton>
            </DialogTitle>

            <DialogContent dividers>
                <Stack spacing={2.5}>
                    <Grid container spacing={2}>
                        <Grid size={{ xs: 6 }}>
                            <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
                                <SquareFootOutlinedIcon color="action" />
                                <Box>
                                    <Typography variant="caption" color="text.secondary">
                                        Diện tích
                                    </Typography>
                                    <Typography sx={{ fontWeight: 600 }}>
                                        {phong.dienTich} m²
                                    </Typography>
                                </Box>
                            </Box>
                        </Grid>

                        <Grid size={{ xs: 6 }}>
                            <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
                                <PeopleOutlinedIcon color="action" />
                                <Box>
                                    <Typography variant="caption" color="text.secondary">
                                        Sức chứa
                                    </Typography>
                                    <Typography sx={{ fontWeight: 600 }}>
                                        {nguoiLon} người lớn, {treEm} trẻ em
                                    </Typography>
                                </Box>
                            </Box>
                        </Grid>
                    </Grid>

                    <Divider />

                    <Box>
                        <Box sx={{ display: "flex", alignItems: "center", gap: 1, mb: 1 }}>
                            <KingBedOutlinedIcon fontSize="small" color="action" />
                            <Typography variant="subtitle2" sx={{ fontWeight: 700 }}>
                                Loại giường
                            </Typography>
                        </Box>
                        {phong.danhSachGiuong?.length ? (
                            <Stack spacing={0.5}>
                                {phong.danhSachGiuong.map((g, idx) => (
                                    <Typography key={idx} variant="body2">
                                        • {g.soLuong} × {g.tenGiuong}
                                    </Typography>
                                ))}
                            </Stack>
                        ) : (
                            <Typography variant="body2" color="text.secondary">
                                Chưa có thông tin giường
                            </Typography>
                        )}
                    </Box>

                    <Box>
                        <Typography variant="subtitle2" sx={{ fontWeight: 700, mb: 1 }}>
                            Tiện nghi
                        </Typography>
                        {tenTienIch.length > 0 ? (
                            <Stack direction="row" spacing={0.75} useFlexGap sx={{ flexWrap: "wrap" }}>
                                {tenTienIch.map((ten, idx) => (
                                    <Chip
                                        key={idx}
                                        label={ten}
                                        size="small"
                                        sx={{
                                            bgcolor: "#EAF7EE",
                                            color: "#218348",
                                            fontWeight: 500,
                                        }}
                                    />
                                ))}
                            </Stack>
                        ) : (
                            <Typography variant="body2" color="text.secondary">
                                Chưa có tiện nghi
                            </Typography>
                        )}
                    </Box>

                    <Box>
                        <Typography variant="subtitle2" sx={{ fontWeight: 700, mb: 0.5 }}>
                            Mô tả
                        </Typography>
                        <Typography variant="body2" color="text.secondary" sx={{ whiteSpace: "pre-line" }}>
                            {phong.moTa || "Chưa có mô tả"}
                        </Typography>
                    </Box>
                </Stack>
            </DialogContent>

            <DialogActions sx={{ px: 3, py: 2 }}>
                <Button onClick={onClose} variant="contained" sx={{ bgcolor: "#00695c", textTransform: "none" }}>
                    Đóng
                </Button>
            </DialogActions>
        </Dialog>
    );
}
