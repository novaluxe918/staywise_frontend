import { useState } from "react";
import {
    Box,
    Typography,
    Paper,
    Rating,
    Avatar,
    Stack,
    Divider,
    Button,
    TextField,
} from "@mui/material";
import Swal from "sweetalert2";
import type { DanhGiaResponse } from "../../../types/danhgia";
import { phanHoiDanhGia } from "../../../services/danhGiaService";
import { toast } from "../../../utils/toast";

interface DanhGiaItemProps {
    danhGia: DanhGiaResponse;
    onCapNhatThanhCong: (danhGiaMoi: DanhGiaResponse) => void;
}

const dinhDangNgayGio = (ngay: string) => new Date(ngay).toLocaleString("vi-VN");

export default function DanhGiaItem({ danhGia, onCapNhatThanhCong }: DanhGiaItemProps) {
    const [noiDung, setNoiDung] = useState("");
    const [dangGui, setDangGui] = useState(false);

    const handleGuiPhanHoi = async () => {
        const text = noiDung.trim();
        if (!text) return toast.warning("Vui lòng nhập nội dung phản hồi.");

        try {
            setDangGui(true);
            const data = await phanHoiDanhGia(danhGia.id, text);
            onCapNhatThanhCong(data);
            setNoiDung("");
            toast.success("Phản hồi đánh giá thành công");
        } catch (error) {
            console.error("Lỗi phản hồi đánh giá:", error);
            Swal.fire({
                icon: "error",
                title: "Thất bại",
                text: "Không thể gửi phản hồi. Vui lòng thử lại.",
            });
        } finally {
            setDangGui(false);
        }
    };

    return (
        <Paper
            elevation={0}
            sx={{ p: 3, mb: 2, border: "1px solid #e5e7eb", borderRadius: 2 }}
        >
            <Stack direction="row" spacing={2}>
                <Avatar src={danhGia.anhDaiDien || undefined}>
                    {danhGia.tenNguoiDung?.charAt(0)}
                </Avatar>

                <Box sx={{ flex: 1 }}>
                    <Typography sx={{ fontWeight: 600 }}>{danhGia.tenNguoiDung}</Typography>
                    <Rating value={danhGia.soSao} readOnly />
                    <Typography variant="body2" color="text.secondary" sx={{ mb: 1 }}>
                        {dinhDangNgayGio(danhGia.ngayDanhGia)}
                    </Typography>
                    <Typography>{danhGia.noiDung}</Typography>

                    <Divider sx={{ my: 2 }} />

                    <Typography sx={{ fontWeight: 600, mb: 1 }}>
                        Phản hồi của chủ HomeStay
                    </Typography>

                    {danhGia.phanHoi ? (
                        <Box sx={{ p: 2, mb: 2, bgcolor: "#f0fdf4", borderRadius: 2 }}>
                            <Typography>{danhGia.phanHoi}</Typography>
                            {danhGia.ngayPhanHoi && (
                                <Typography variant="caption" color="text.secondary">
                                    Phản hồi lúc: {dinhDangNgayGio(danhGia.ngayPhanHoi)}
                                </Typography>
                            )}
                            <Typography
                                variant="caption"
                                color="success.main"
                                sx={{ display: "block", mt: 1 }}
                            >
                                Bạn có thể cập nhật phản hồi bên dưới.
                            </Typography>
                        </Box>
                    ) : (
                        <Typography color="text.secondary" sx={{ mb: 2 }}>
                            Bạn chưa phản hồi đánh giá này.
                        </Typography>
                    )}

                    <TextField
                        fullWidth
                        multiline
                        minRows={2}
                        maxRows={5}
                        placeholder="Nhập nội dung phản hồi khách hàng..."
                        value={noiDung}
                        onChange={(e) => setNoiDung(e.target.value)}
                        slotProps={{ htmlInput: { maxLength: 2000 } }}
                        helperText={`${noiDung.length}/2000 ký tự`}
                        sx={{ mb: 1 }}
                    />

                    <Box sx={{ display: "flex", justifyContent: "flex-end" }}>
                        <Button
                            variant="contained"
                            onClick={handleGuiPhanHoi}
                            disabled={dangGui || !noiDung.trim()}
                            sx={{ bgcolor: "#15803D", "&:hover": { bgcolor: "#14532D" } }}
                        >
                            {dangGui
                                ? "Đang gửi..."
                                : danhGia.phanHoi
                                  ? "Cập nhật phản hồi"
                                  : "Gửi phản hồi"}
                        </Button>
                    </Box>
                </Box>
            </Stack>
        </Paper>
    );
}