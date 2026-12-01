
import {
    Dialog,
    DialogTitle,
    DialogContent,
    DialogActions,
    IconButton,
    Typography,
    Stack,
    Chip,
    Divider,
    Button,
    Box,
} from "@mui/material";

import {
    X,
    BedDouble,
    Maximize2,
    Users,
} from "lucide-react";

import {
    danhSachLoaiPhong,
    type Phong,
} from "../../../types/phong";

interface Props {
    open: boolean;
    phong: Phong | null;
    soDem: number;
    onClose: () => void;
}


const layNhanLoaiPhong = (loaiPhong: Phong["loaiPhong"]) =>
    danhSachLoaiPhong.find(
        (item) => item.value === loaiPhong
    )?.label ?? loaiPhong;


const laySoNguoi = (
    phong: Phong,
    loai: "NGUOI_LON" | "TRE_EM"
) =>
    phong.danhSachSoNguoi?.find(
        (item) => item.theLoaiNguoi === loai
    )?.soLuong ?? 0;


const dinhDangTien = (gia: number) =>
    `${gia.toLocaleString("vi-VN")}đ`;

export default function ModalChiTietPhong({
    open,
    phong,
    soDem,
    onClose,
}: Props) {

    if (!phong) return null;

    const soNguoiLon = laySoNguoi(phong, "NGUOI_LON");
    const soTreEm = laySoNguoi(phong, "TRE_EM");

  
    return (
        <Dialog
            open={open}
            onClose={onClose}
            fullWidth
            maxWidth="md"
            slotProps={{
                paper: {
                    sx: {
                        borderRadius: 3,
                    },
                },
            }}
        >
            {/* TIÊU ĐỀ */}
            <DialogTitle
                sx={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    fontWeight: 800,
                }}
            >
                Chi tiết phòng

                <IconButton onClick={onClose}>
                    <X size={20} />
                </IconButton>
            </DialogTitle>

            <DialogContent dividers>

                {/* THÔNG TIN CHUNG */}
                <Typography
                    sx={{
                        fontSize: 23,
                        fontWeight: 800,
                        color: "#087653",
                        mb: 1,
                    }}
                >
                    {phong.tenPhong}
                </Typography>

                <Stack
                    direction="row"
                    spacing={1}
                    sx={{ mb: 2 }}
                >
                    <Chip
                        label={layNhanLoaiPhong(phong.loaiPhong)}
                        sx={{
                            bgcolor: "#E6F4F1",
                            color: "#087653",
                            fontWeight: 700,
                        }}
                    />

                    <Chip
                        icon={<Maximize2 size={14} />}
                        label={`${phong.dienTich} m²`}
                        variant="outlined"
                    />
                </Stack>

                {/* MÔ TẢ */}
                <Typography sx={{ mb: 1, fontWeight: 700 }}>
                    Mô tả phòng
                </Typography>

                <Typography
                    color="text.secondary"
                    sx={{ mb: 3, lineHeight: 1.7 }}
                >
                    {phong.moTa || "Chưa có mô tả phòng."}
                </Typography>

                <Divider sx={{ mb: 2 }} />

                {/* SỨC CHỨA */}
                <Typography sx={{ mb: 1, fontWeight: 700 }}>
                    Sức chứa
                </Typography>

                <Stack
                    direction="row"
                    spacing={1}
                    sx={{ mb: 2, alignItems: "center" }}
                >
                    <Users size={19} color="#087653" />

                    <Typography color="text.secondary">
                        {soNguoiLon} người lớn
                        {soTreEm > 0 && ` • ${soTreEm} trẻ em`}
                    </Typography>
                </Stack>

                <Divider sx={{ mb: 2 }} />

                {/* GIƯỜNG */}
                <Typography sx={{ mb: 1, fontWeight: 700 }}>
                    Giường ngủ
                </Typography>

                {phong.danhSachGiuong?.length ? (
                    <Stack spacing={1} sx={{ mb: 2 }}>
                        {phong.danhSachGiuong.map((giuong, index) => (
                            <Stack
                                key={index}
                                direction="row"
                                spacing={1}
                                sx={{ alignItems: "center" }}
                            >
                                <BedDouble
                                    size={19}
                                    color="#087653"
                                />

                                <Typography color="text.secondary">
                                    {giuong.soLuong} × {giuong.tenGiuong}
                                </Typography>
                            </Stack>
                        ))}
                    </Stack>
                ) : (
                    <Typography color="text.secondary" sx={{ mb: 2 }}>
                        Chưa cập nhật thông tin giường.
                    </Typography>
                )}

                <Divider sx={{ mb: 2 }} />

                {/* TIỆN ÍCH */}
                <Typography sx={{ mb: 1, fontWeight: 700 }}>
                    Tiện ích phòng
                </Typography>

                {phong.danhSachTienIch?.length ? (
                    <Stack
                        direction="row"
                        spacing={1}
                        useFlexGap
                        sx={{ mb: 2, flexWrap: "wrap" }}
                    >
                        {phong.danhSachTienIch.map((ti) => (
                            <Chip
                                key={ti.id}
                                label={ti.tenTienIch}
                                size="small"
                                sx={{
                                    bgcolor: "#F1F5F9",
                                    color: "#334155",
                                }}
                            />
                        ))}
                    </Stack>
                ) : (
                    <Typography color="text.secondary" sx={{ mb: 2 }}>
                        Chưa cập nhật tiện ích.
                    </Typography>
                )}

                <Divider sx={{ mb: 2 }} />

                {/* GIÁ PHÒNG */}
                <Box
                    sx={{
                        p: 2,
                        bgcolor: "#F0FDF4",
                        borderRadius: 2,
                    }}
                >
                    <Typography sx={{ mb: 1, fontWeight: 700 }}>
                        Giá phòng
                    </Typography>

                    {phong.giaTrungBinhMoiDem != null ? (
                        <Typography
                            sx={{
                                fontSize: 20,
                                fontWeight: 800,
                                color: "#15803D",
                            }}
                        >
                            {dinhDangTien(phong.giaTrungBinhMoiDem)}
                            <Typography
                                component="span"
                                sx={{
                                    fontSize: 13,
                                    fontWeight: 400,
                                    color: "text.secondary",
                                }}
                            >
                                {" "} / đêm
                            </Typography>
                        </Typography>
                    ) : (
                        <Typography color="error">
                            Chưa có giá
                        </Typography>
                    )}

                    <Typography
                        sx={{
                            fontSize: 13,
                            color: "#475569",
                            mt: 0.5,
                        }}
                    >
                        Tổng {soDem} đêm:{" "}
                        <b>
                            {phong.tongTien != null
                                ? dinhDangTien(phong.tongTien)
                                : "Chưa có giá"}
                        </b>
                    </Typography>
                </Box>

            </DialogContent>

            {/* NÚT CHỨC NĂNG */}
            <DialogActions sx={{ p: 2 }}>
                <Button
                    onClick={onClose}
                    sx={{
                        color: "#64748B",
                        textTransform: "none",
                    }}
                >
                    Đóng
                </Button>

            </DialogActions>

        </Dialog>
    );
}
