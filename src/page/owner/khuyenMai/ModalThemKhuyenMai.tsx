
import React, { useEffect, useState } from "react";
import {
    Dialog,
    DialogTitle,
    DialogContent,
    DialogActions,
    Box,
    Button,
    TextField,
    Typography,
    IconButton,
    Divider,
    Stack,
    MenuItem,
    InputAdornment,
    CircularProgress,
} from "@mui/material";

import CloseIcon from "@mui/icons-material/Close";
import LocalOfferOutlinedIcon from "@mui/icons-material/LocalOfferOutlined";
import MeetingRoomOutlinedIcon from "@mui/icons-material/MeetingRoomOutlined";
import PercentOutlinedIcon from "@mui/icons-material/PercentOutlined";

import { Controller, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";

import type { Phong } from "../../../types/phong";


import { showAllPhong } from "../../../services/phongService";
import { saveKhuyenMai } from "../../../services/khuyenMaiPhongService";
import { toast } from "../../../utils/toast";
import type { KhuyenMaiPhong, KhuyenMaiPhongRequest } from "../../../types/khuyenMai";

interface Props {
    open: boolean;
    onClose: () => void;
    maHomeStay: number;
    onSuccess?: () => void;
    duLieuUpdate?: KhuyenMaiPhong | null
}

const khuyenMaiSchema = z.object({
    maPhong: z.string().min(1, "Vui lòng chọn phòng"),
    tenKhuyenMai: z
        .string()
        .trim()
        .min(1, "Tên chương trình không được để trống")
        .max(150, "Tên chương trình không được vượt quá 150 ký tự"),
    loaiGiam: z.enum(["PHAN_TRAM", "SO_TIEN"]),
    giaTriGiam: z
        .string()
        .min(1, "Vui lòng nhập giá trị giảm")
        .refine(
            (value) => Number.isFinite(Number(value)) && Number(value) > 0,
            "Giá trị giảm phải lớn hơn 0"
        ),
    ngayBatDau: z.string().min(1, "Vui lòng chọn ngày bắt đầu"),
    ngayKetThuc: z.string().min(1, "Vui lòng chọn ngày kết thúc"),
}).superRefine((data, ctx) => {
    if (data.loaiGiam === "PHAN_TRAM" && Number(data.giaTriGiam) > 100) {
        ctx.addIssue({
            code: "custom",
            path: ["giaTriGiam"],
            message: "Mức giảm phần trăm không được vượt quá 100%",
        });
    }

    if (
        data.ngayBatDau &&
        data.ngayKetThuc &&
        data.ngayKetThuc <= data.ngayBatDau
    ) {
        ctx.addIssue({
            code: "custom",
            path: ["ngayKetThuc"],
            message: "Ngày kết thúc phải sau ngày bắt đầu",
        });
    }
});

type KhuyenMaiFormData = z.infer<typeof khuyenMaiSchema>;

const giaTriMacDinh: KhuyenMaiFormData = {
    maPhong: "",
    tenKhuyenMai: "",
    loaiGiam: "PHAN_TRAM",
    giaTriGiam: "",
    ngayBatDau: "",
    ngayKetThuc: "",
};

export default function ModalThemKhuyenMai({
    open,
    onClose,
    maHomeStay,
    onSuccess,
    duLieuUpdate
}: Props) {
    const [danhSachPhong, setDanhSachPhong] = useState<Phong[]>([]);
    const [loadingPhong, setLoadingPhong] = useState(false);
    const [loading, setLoading] = useState(false);

    const {
        register,
        handleSubmit,
        control,
        watch,
        reset,
        formState: { errors },
    } = useForm<KhuyenMaiFormData>({
        resolver: zodResolver(khuyenMaiSchema),
        defaultValues: giaTriMacDinh,
    });

    const loaiGiam = watch("loaiGiam");

    useEffect(() => {
        if (!open || !maHomeStay) return;

        let isMounted = true;

        const layDanhSachPhong = async () => {
            try {
                setLoadingPhong(true);

                const response = await showAllPhong(0, 100, maHomeStay);

                if (isMounted) {
                    setDanhSachPhong(
                        response.content.filter(
                            (phong) =>
                                phong.trangThaiPhong === "HOAT_DONG" ||
                                phong.id === duLieuUpdate?.maPhong
                        )
                    );
                }
            } catch (error) {
                console.error("Lỗi lấy danh sách phòng:", error);

                if (isMounted) {
                    setDanhSachPhong([]);
                    toast.error("Không thể tải danh sách phòng!");
                }
            } finally {
                if (isMounted) {
                    setLoadingPhong(false);
                }
            }
        };

        layDanhSachPhong();

        return () => {
            isMounted = false;
        };
    }, [open, maHomeStay, duLieuUpdate?.maPhong]);

    useEffect(() => {
        if (!open) return;

        if (duLieuUpdate) {
            reset({
                maPhong: String(duLieuUpdate.maPhong),
                tenKhuyenMai: duLieuUpdate.tenKhuyenMai,
                loaiGiam: duLieuUpdate.loaiGiam,
                giaTriGiam: String(duLieuUpdate.giaTriGiam),
                ngayBatDau: duLieuUpdate.ngayBatDau.slice(0, 16),
                ngayKetThuc: duLieuUpdate.ngayKetThuc.slice(0, 16),
            });
        } else {
            reset(giaTriMacDinh);
        }
    }, [open, duLieuUpdate, reset]);

    const onSubmit = async (data: KhuyenMaiFormData) => {
        try {
            setLoading(true);

            const duLieu: KhuyenMaiPhongRequest = {
                ...(duLieuUpdate ? { id: duLieuUpdate.id } : {}),
                maPhong: Number(data.maPhong),
                tenKhuyenMai: data.tenKhuyenMai.trim(),
                loaiGiam: data.loaiGiam,
                giaTriGiam: Number(data.giaTriGiam),
                ngayBatDau: data.ngayBatDau,
                ngayKetThuc: data.ngayKetThuc,
            };

            await saveKhuyenMai(duLieu, maHomeStay);

            toast.success(
                duLieuUpdate
                    ? "Cập nhật khuyến mãi thành công!"
                    : "Tạo chương trình khuyến mãi thành công!"
            );

            reset(giaTriMacDinh);
            onClose();
            onSuccess?.();

        } catch (error: any) {
            console.error(
                "Lỗi lưu khuyến mãi:",
                error.response?.data || error
            );

            toast.error(
                error.response?.data || "Lưu khuyến mãi thất bại!"
            );
        } finally {
            setLoading(false);
        }
    };

    return (
        <Dialog
            open={open}
            onClose={loading ? undefined : onClose}
            fullWidth
            maxWidth="sm"
            slotProps={{
                paper: {
                    sx: {
                        borderRadius: 4,
                        overflow: "hidden",
                    },
                },
            }}
        >
            {/* HEADER */}
            <DialogTitle sx={{ bgcolor: "#EAF7EE", px: 3, py: 2.5 }}>
                <Box sx={{ display: "flex", alignItems: "center", gap: 2 }}>
                    <Box
                        sx={{
                            width: 48,
                            height: 48,
                            borderRadius: 2.5,
                            bgcolor: "#D0EED9",
                            color: "#218348",
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center",
                        }}
                    >
                        <LocalOfferOutlinedIcon fontSize="large" />
                    </Box>

                    <Box sx={{ flex: 1 }}>
                        <Typography
                            sx={{
                                fontSize: 20,
                                fontWeight: 700,
                                color: "#185C35",
                            }}
                        >
                            {duLieuUpdate ? "Cập nhật khuyến mãi" : "Tạo khuyến mãi mới"}
                        </Typography>

                        <Typography sx={{ fontSize: 13, color: "#668573" }}>
                            Thiết lập chương trình giảm giá cho phòng
                        </Typography>
                    </Box>

                    <IconButton
                        onClick={onClose}
                        disabled={loading}
                        sx={{ color: "#64816D" }}
                    >
                        <CloseIcon />
                    </IconButton>
                </Box>
            </DialogTitle>

            {/* CONTENT */}
            <DialogContent sx={{ px: 3, py: 3 }}>
                <Stack spacing={3}>
                    {/* CHỌN PHÒNG */}
                    <Box>
                        <Stack
                            direction="row"
                            spacing={1}
                            sx={{ alignItems: "center", mb: 1 }}
                        >
                            <MeetingRoomOutlinedIcon sx={{ color: "#299653" }} />
                            <Typography sx={{ fontWeight: 600, fontSize: 14 }}>
                                Phòng áp dụng
                                <Box
                                    component="span"
                                    sx={{ color: "error.main" }}
                                >
                                    {" "}*
                                </Box>
                            </Typography>
                        </Stack>

                        <Controller
                            name="maPhong"
                            control={control}
                            render={({ field }) => (
                                <TextField
                                    {...field}
                                    select
                                    fullWidth
                                    size="small"
                                    disabled={loadingPhong || danhSachPhong.length === 0}
                                    error={!!errors.maPhong}
                                    helperText={
                                        errors.maPhong?.message ||
                                        (loadingPhong
                                            ? "Đang tải danh sách phòng..."
                                            : danhSachPhong.length === 0
                                                ? "HomeStay chưa có phòng đang hoạt động"
                                                : "Chọn phòng muốn áp dụng khuyến mãi")
                                    }
                                >
                                    {danhSachPhong.map((phong) => (
                                        <MenuItem
                                            key={phong.id}
                                            value={String(phong.id)}
                                        >
                                            {phong.tenPhong}
                                        </MenuItem>
                                    ))}
                                </TextField>
                            )}
                        />
                    </Box>

                    {/* TÊN KHUYẾN MÃI */}
                    <Box>
                        <Typography sx={{ fontWeight: 600, mb: 1, fontSize: 14 }}>
                            Tên chương trình
                            <Box component="span" sx={{ color: "error.main" }}>
                                {" "}*
                            </Box>
                        </Typography>

                        <TextField
                            {...register("tenKhuyenMai")}
                            fullWidth
                            size="small"
                            placeholder="Ví dụ: Ưu đãi cuối tuần"
                            error={!!errors.tenKhuyenMai}
                            helperText={errors.tenKhuyenMai?.message}
                        />
                    </Box>

                    {/* LOẠI GIẢM */}
                    <Box>
                        <Typography sx={{ fontWeight: 600, mb: 1, fontSize: 14 }}>
                            Loại giảm giá
                            <Box component="span" sx={{ color: "error.main" }}>
                                {" "}*
                            </Box>
                        </Typography>

                        <Controller
                            name="loaiGiam"
                            control={control}
                            render={({ field }) => (
                                <TextField
                                    {...field}
                                    select
                                    fullWidth
                                    size="small"
                                >
                                    <MenuItem value="PHAN_TRAM">
                                        Giảm theo phần trăm (%)
                                    </MenuItem>

                                    <MenuItem value="SO_TIEN">
                                        Giảm theo số tiền (VNĐ)
                                    </MenuItem>
                                </TextField>
                            )}
                        />
                    </Box>

                    {/* GIÁ TRỊ GIẢM */}
                    <Box>
                        <Typography sx={{ fontWeight: 600, mb: 1, fontSize: 14 }}>
                            Giá trị giảm
                            <Box component="span" sx={{ color: "error.main" }}>
                                {" "}*
                            </Box>
                        </Typography>

                        <TextField
                            {...register("giaTriGiam")}
                            fullWidth
                            size="small"
                            type="number"
                            placeholder={
                                loaiGiam === "PHAN_TRAM"
                                    ? "Ví dụ: 20"
                                    : "Ví dụ: 100000"
                            }
                            error={!!errors.giaTriGiam}
                            helperText={
                                errors.giaTriGiam?.message ||
                                (loaiGiam === "PHAN_TRAM"
                                    ? "Nhập mức giảm từ 0 đến 100%"
                                    : "Nhập số tiền muốn giảm")
                            }
                            slotProps={{
                                input: {
                                    endAdornment: (
                                        <InputAdornment position="end">
                                            {loaiGiam === "PHAN_TRAM" ? "%" : "VNĐ"}
                                        </InputAdornment>
                                    ),
                                },
                                htmlInput: {
                                    min: 0.01,
                                    step: "any",
                                    ...(loaiGiam === "PHAN_TRAM"
                                        ? { max: 100 }
                                        : {}),
                                },
                            }}
                        />
                    </Box>

                    {/* NGÀY BẮT ĐẦU */}
                    <Box>
                        <Typography sx={{ fontWeight: 600, mb: 1, fontSize: 14 }}>
                            Ngày bắt đầu
                            <Box component="span" sx={{ color: "error.main" }}>
                                {" "}*
                            </Box>
                        </Typography>

                        <TextField
                            {...register("ngayBatDau")}
                            fullWidth
                            size="small"
                            type="datetime-local"
                            error={!!errors.ngayBatDau}
                            helperText={errors.ngayBatDau?.message}
                            slotProps={{
                                inputLabel: { shrink: true },
                            }}
                        />
                    </Box>

                    {/* NGÀY KẾT THÚC */}
                    <Box>
                        <Typography sx={{ fontWeight: 600, mb: 1, fontSize: 14 }}>
                            Ngày kết thúc
                            <Box component="span" sx={{ color: "error.main" }}>
                                {" "}*
                            </Box>
                        </Typography>

                        <TextField
                            {...register("ngayKetThuc")}
                            fullWidth
                            size="small"
                            type="datetime-local"
                            error={!!errors.ngayKetThuc}
                            helperText={errors.ngayKetThuc?.message}
                            slotProps={{
                                inputLabel: { shrink: true },
                            }}
                        />
                    </Box>

                    {/* GHI CHÚ */}
                    <Box
                        sx={{
                            display: "flex",
                            gap: 1.5,
                            p: 2,
                            borderRadius: 2,
                            bgcolor: "#F0FAF3",
                            border: "1px solid #D5EBDD",
                        }}
                    >
                        <PercentOutlinedIcon sx={{ color: "#299653" }} />

                        <Typography sx={{ fontSize: 12.5, color: "#52705C" }}>
                            Khuyến mãi chỉ áp dụng cho phòng đã chọn trong
                            khoảng thời gian thiết lập. Mỗi phòng không được
                            có hai chương trình khuyến mãi trùng thời gian.
                        </Typography>
                    </Box>
                </Stack>
            </DialogContent>

            <Divider />

            {/* FOOTER */}
            <DialogActions sx={{ px: 3, py: 2, bgcolor: "#FAFCFA" }}>
                <Button
                    onClick={onClose}
                    disabled={loading}
                    variant="outlined"
                    sx={{
                        color: "#52705C",
                        borderColor: "#D5E2D8",
                        borderRadius: 2,
                        px: 3,
                        textTransform: "none",
                    }}
                >
                    Hủy
                </Button>

                <Button
                    variant="contained"
                    onClick={handleSubmit(onSubmit)}
                    disabled={
                        loading ||
                        loadingPhong ||
                        danhSachPhong.length === 0
                    }
                    sx={{
                        borderRadius: 2,
                        px: 3,
                        textTransform: "none",
                        bgcolor: "#299653",
                        "&:hover": { bgcolor: "#218348" },
                    }}
                >
                    {loading ? (
                        <CircularProgress size={20} color="inherit" />
                    ) : (
                        duLieuUpdate ? "Lưu thay đổi" : "Tạo khuyến mãi"
                    )}
                </Button>
            </DialogActions>
        </Dialog>
    );
}
