
import React, { useState } from "react";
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
    Paper,
    Divider,
} from "@mui/material";

import {
    Close,
    PauseCircleOutlineOutlined,
    WarningAmberOutlined,
    HomeOutlined,
} from "@mui/icons-material";

import type { HomeStay } from "../../../types/homestay";
import { ngungKinhDoanhHomeStay } from "../../../services/homestayService";
import { toast } from "../../../utils/toast";

interface Props {
    open: boolean;
    onClose: () => void;
    homeStay: HomeStay | null;
    onSuccess: () => void;
}

function ModalNgungKinhDoanh({
    open,
    onClose,
    homeStay,
    onSuccess,
}: Props) {
    const [dangXuLy, setDangXuLy] = useState(false);

    const handleNgungKinhDoanh = async () => {
        if (!homeStay) return;

        try {
            setDangXuLy(true);

            await ngungKinhDoanhHomeStay(homeStay.id);

            toast.success("Đã tạm ngưng kinh doanh HomeStay!");

            onSuccess();
            onClose();
        } catch (error) {
            console.error(error);
            toast.error("Tạm ngưng kinh doanh thất bại!");
        } finally {
            setDangXuLy(false);
        }
    };

    if (!homeStay) return null;

    return (
        <Dialog
            open={open}
            onClose={dangXuLy ? undefined : onClose}
            fullWidth
            maxWidth="sm"
            slotProps={{
                paper: {
                    sx: {
                        borderRadius: "20px",
                        overflow: "hidden",
                    },
                },
            }}
        >
            {/* Header */}
            <DialogTitle
                sx={{
                    px: 3,
                    py: 2.5,
                    borderBottom: "1px solid #f1f5f9",
                }}
            >
                <Box
                    sx={{
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "space-between",
                    }}
                >
                    <Box sx={{ display: "flex", alignItems: "center", gap: 1.5 }}>
                        <Box
                            sx={{
                                width: 42,
                                height: 42,
                                borderRadius: "12px",
                                bgcolor: "#fffbeb",
                                display: "flex",
                                alignItems: "center",
                                justifyContent: "center",
                                color: "#d97706",
                            }}
                        >
                            <PauseCircleOutlineOutlined />
                        </Box>

                        <Box>
                            <Typography
                                sx={{
                                    fontWeight: 800,
                                    fontSize: 18,
                                    color: "#172554",
                                }}
                            >
                                Tạm ngưng kinh doanh
                            </Typography>

                            <Typography sx={{ fontSize: 12, color: "#94a3b8" }}>
                                Xác nhận thay đổi trạng thái HomeStay
                            </Typography>
                        </Box>
                    </Box>

                    <IconButton
                        onClick={onClose}
                        disabled={dangXuLy}
                        size="small"
                    >
                        <Close />
                    </IconButton>
                </Box>
            </DialogTitle>

            {/* Content */}
            <DialogContent sx={{ p: 3 }}>
                <Box sx={{ display: "flex", flexDirection: "column", gap: 2.5 }}>
                    <Box
                        sx={{
                            p: 2,
                            borderRadius: "12px",
                            bgcolor: "#fffbeb",
                            border: "1px solid #fde68a",
                        }}
                    >
                        <Box sx={{ display: "flex", gap: 1.5 }}>
                            <WarningAmberOutlined
                                sx={{
                                    color: "#d97706",
                                    mt: 0.2,
                                }}
                            />

                            <Box>
                                <Typography
                                    sx={{
                                        fontWeight: 700,
                                        fontSize: 14,
                                        color: "#92400e",
                                    }}
                                >
                                    Bạn có chắc chắn muốn tạm ngưng?
                                </Typography>

                                <Typography
                                    sx={{
                                        fontSize: 13,
                                        color: "#a16207",
                                        mt: 0.5,
                                        lineHeight: 1.7,
                                    }}
                                >
                                    HomeStay sẽ chuyển sang trạng thái
                                    tạm ngưng kinh doanh. Cơ sở lưu trú
                                    sẽ không còn được hoạt động bình thường
                                    trên hệ thống cho đến khi được xử lý
                                    hoặc mở lại.
                                </Typography>
                            </Box>
                        </Box>
                    </Box>

                    {/* HomeStay được chọn */}
                    <Paper
                        variant="outlined"
                        sx={{
                            p: 2,
                            borderRadius: "14px",
                            borderColor: "#e2e8f0",
                        }}
                    >
                        <Box sx={{ display: "flex", alignItems: "center", gap: 2 }}>
                            <Box
                                sx={{
                                    width: 46,
                                    height: 46,
                                    borderRadius: "12px",
                                    bgcolor: "#f1f5f9",
                                    display: "flex",
                                    alignItems: "center",
                                    justifyContent: "center",
                                    color: "#64748b",
                                }}
                            >
                                <HomeOutlined />
                            </Box>

                            <Box sx={{ flex: 1, minWidth: 0 }}>
                                <Typography
                                    sx={{
                                        fontWeight: 700,
                                        fontSize: 15,
                                        color: "#1e293b",
                                    }}
                                >
                                    {homeStay.tenHomeStay}
                                </Typography>
                            </Box>
                        </Box>
                    </Paper>

                    <Divider />

                    <Typography
                        sx={{
                            fontSize: 13,
                            color: "#64748b",
                            lineHeight: 1.7,
                        }}
                    >
                        Thao tác này sẽ cập nhật trạng thái của cơ sở
                        lưu trú. Bạn có thể kiểm tra lại trạng thái sau
                        khi xác nhận.
                    </Typography>
                </Box>
            </DialogContent>

            {/* Footer */}
            <DialogActions
                sx={{
                    px: 3,
                    py: 2.5,
                    borderTop: "1px solid #f1f5f9",
                    gap: 1,
                }}
            >
                <Button
                    onClick={onClose}
                    disabled={dangXuLy}
                    variant="outlined"
                    sx={{
                        borderRadius: "10px",
                        textTransform: "none",
                        fontWeight: 600,
                        borderColor: "#e2e8f0",
                        color: "#64748b",
                    }}
                >
                    Hủy
                </Button>

                <Button
                    onClick={handleNgungKinhDoanh}
                    disabled={dangXuLy}
                    variant="contained"
                    startIcon={<PauseCircleOutlineOutlined />}
                    sx={{
                        borderRadius: "10px",
                        textTransform: "none",
                        fontWeight: 700,
                        bgcolor: "#d97706",
                        boxShadow: "none",
                        "&:hover": {
                            bgcolor: "#b45309",
                            boxShadow: "none",
                        },
                    }}
                >
                    {dangXuLy
                        ? "Đang xử lý..."
                        : "Xác nhận tạm ngưng"}
                </Button>
            </DialogActions>
        </Dialog>
    );
}

export default ModalNgungKinhDoanh;
