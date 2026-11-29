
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
} from "@mui/material";

import {
    Close,
    DeleteOutlined,
    WarningAmberOutlined,
    HomeOutlined,
} from "@mui/icons-material";

import type { HomeStay } from "../../../types/homestay";
import { xoaHomeStay } from "../../../services/homestayService";
import { toast } from "../../../utils/toast";

interface Props {
    open: boolean;
    onClose: () => void;
    homeStay: HomeStay | null;
    onSuccess: () => void;
}

function ModalXoaHomeStay({
    open,
    onClose,
    homeStay,
    onSuccess,
}: Props) {
    const [dangXuLy, setDangXuLy] = useState(false);

    const handleXoa = async () => {
        if (!homeStay) return;

        try {
            setDangXuLy(true);

            await xoaHomeStay(homeStay.id);

            toast.success("Đã xóa HomeStay thành công!");

            onSuccess();
            onClose();
        } catch (error: any) {
            console.error("Lỗi xóa HomeStay:", error);

            const message =
                error?.response?.data ||
                "Không thể xóa HomeStay. Vui lòng thử lại!";

            toast.error(
                typeof message === "string"
                    ? message
                    : "Không thể xóa HomeStay!"
            );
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
                <Stack
                    direction="row"
                    spacing={0}
                    sx={{
                        alignItems: "center",
                        justifyContent: "space-between",
                    }}
                >
                    <Stack
                        direction="row"
                        spacing={1.5}
                        sx={{ alignItems: "center" }}
                    >
                        <Box
                            sx={{
                                width: 42,
                                height: 42,
                                borderRadius: "12px",
                                bgcolor: "#fef2f2",
                                display: "flex",
                                alignItems: "center",
                                justifyContent: "center",
                                color: "#dc2626",
                            }}
                        >
                            <DeleteOutlined />
                        </Box>

                        <Box>
                            <Typography
                                sx={{
                                    fontWeight: 800,
                                    fontSize: 18,
                                    color: "#172554",
                                }}
                            >
                                Xóa HomeStay
                            </Typography>

                            <Typography sx={{ fontSize: 12, color: "#94a3b8" }}>
                                Xác nhận xóa cơ sở lưu trú
                            </Typography>
                        </Box>
                    </Stack>

                    <IconButton
                        onClick={onClose}
                        disabled={dangXuLy}
                        size="small"
                    >
                        <Close />
                    </IconButton>
                </Stack>
            </DialogTitle>

            {/* Content */}
            <DialogContent sx={{ p: 3 }}>
                <Stack spacing={2.5}>
                    <Box
                        sx={{
                            p: 2,
                            borderRadius: "12px",
                            bgcolor: "#fef2f2",
                            border: "1px solid #fecaca",
                        }}
                    >
                        <Stack direction="row" spacing={1.5}>
                            <WarningAmberOutlined
                                sx={{
                                    color: "#dc2626",
                                    mt: 0.2,
                                }}
                            />

                            <Box>
                                <Typography
                                    sx={{
                                        fontWeight: 700,
                                        fontSize: 14,
                                        color: "#991b1b",
                                    }}
                                >
                                    Bạn có chắc chắn muốn xóa?
                                </Typography>

                                <Typography
                                    sx={{
                                        fontSize: 13,
                                        color: "#b91c1c",
                                        mt: 0.5,
                                        lineHeight: 1.7,
                                    }}
                                >
                                    Hãy kiểm tra kỹ thông tin trước khi
                                    thực hiện. Thao tác này có thể ảnh
                                    hưởng đến dữ liệu liên quan đến
                                    HomeStay.
                                </Typography>
                            </Box>
                        </Stack>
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
                        <Stack
                            direction="row"
                            spacing={2}
                            sx={{ alignItems: "center" }}
                        >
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

                                <Typography
                                    sx={{
                                        fontSize: 12,
                                        color: "#64748b",
                                        mt: 0.5,
                                    }}
                                >
                                    Mã HomeStay: {homeStay.id}
                                </Typography>
                            </Box>
                        </Stack>
                    </Paper>

                    <Typography
                        sx={{
                            fontSize: 13,
                            color: "#64748b",
                            lineHeight: 1.7,
                        }}
                    >
                        Nếu bạn chưa chắc chắn, hãy chọn Hủy để giữ
                        nguyên dữ liệu HomeStay.
                    </Typography>
                </Stack>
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
                    onClick={handleXoa}
                    disabled={dangXuLy}
                    variant="contained"
                    startIcon={<DeleteOutlined />}
                    sx={{
                        borderRadius: "10px",
                        textTransform: "none",
                        fontWeight: 700,
                        bgcolor: "#dc2626",
                        boxShadow: "none",
                        "&:hover": {
                            bgcolor: "#b91c1c",
                            boxShadow: "none",
                        },
                    }}
                >
                    {dangXuLy ? "Đang xóa..." : "Xác nhận xóa"}
                </Button>
            </DialogActions>
        </Dialog>
    );
}

export default ModalXoaHomeStay;
