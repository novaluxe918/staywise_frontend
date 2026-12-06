
import { useEffect, useState } from "react";
import {
    Dialog,
    DialogTitle,
    DialogContent,
    DialogActions,
    Typography,
    TextField,
    Button,
    Alert,
} from "@mui/material";

import type { KhuyenMaiPhong } from "../../../../types/khuyenMai";

interface Props {
    open: boolean;
    khuyenMai: KhuyenMaiPhong | null;
    dangXuLy: boolean;
    onClose: () => void;
    onConfirm: (id: number, lyDo: string) => void;
}

export default function ModalKhoaKhuyenMai({
    open,
    khuyenMai,
    dangXuLy,
    onClose,
    onConfirm,
}: Props) {
    const [lyDo, setLyDo] = useState("");

    // Xóa lý do cũ mỗi khi mở modal
    useEffect(() => {
        if (open) {
            setLyDo("");
        }
    }, [open, khuyenMai?.id]);

    const handleXacNhan = () => {
        const lyDoHopLe = lyDo.trim();

        if (!khuyenMai || !lyDoHopLe) {
            return;
        }

        onConfirm(khuyenMai.id, lyDoHopLe);
    };

    return (
        <Dialog
            open={open}
            onClose={dangXuLy ? undefined : onClose}
            fullWidth
            maxWidth="sm"
        >
            <DialogTitle sx={{ fontWeight: 700 }}>
                Khóa chương trình khuyến mãi
            </DialogTitle>

            <DialogContent>
                {khuyenMai && (
                    <>
                        <Typography sx={{ mb: 1 }}>
                            Bạn đang thực hiện khóa chương trình:
                        </Typography>

                        <Typography
                            sx={{
                                fontWeight: 700,
                                color: "#15803D",
                                mb: 2,
                            }}
                        >
                            {khuyenMai.tenKhuyenMai}
                        </Typography>
                    </>
                )}

                <Alert severity="warning" sx={{ mb: 2 }}>
                    Chương trình sau khi bị khóa sẽ không tiếp tục được áp dụng.
                </Alert>

                <TextField
                    fullWidth
                    multiline
                    minRows={3}
                    label="Lý do khóa"
                    placeholder="Nhập lý do khóa chương trình khuyến mãi..."
                    value={lyDo}
                    onChange={(e) => setLyDo(e.target.value)}
                    error={lyDo.trim().length === 0}
                    helperText={
                        lyDo.trim().length === 0
                            ? "Vui lòng nhập lý do khóa."
                            : `${lyDo.trim().length}/500 ký tự`
                    }
                    slotProps={{ htmlInput: { maxLength: 500 } }}
                />
            </DialogContent>

            <DialogActions sx={{ px: 3, pb: 2 }}>
                <Button
                    onClick={onClose}
                    color="inherit"
                    disabled={dangXuLy}
                >
                    Hủy
                </Button>

                <Button
                    variant="contained"
                    color="error"
                    onClick={handleXacNhan}
                    disabled={!lyDo.trim() || !khuyenMai || dangXuLy}
                >
                    {dangXuLy ? "Đang xử lý..." : "Xác nhận khóa"}
                </Button>
            </DialogActions>
        </Dialog>
    );
}
