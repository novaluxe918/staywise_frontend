
import React, { useEffect, useState } from "react";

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
    TextField,
    Chip,
    Divider,
} from "@mui/material";

import {
    Close,
    CheckCircleOutlined,
    CancelOutlined,
    FactCheckOutlined,
} from "@mui/icons-material";

import type { HomeStay } from "../../../types/homestay";
import { toast } from "../../../utils/toast";
import {
    duyetHomeStay,
    tuChoiHomeStay,
} from "../../../services/homestayService";

interface Props {
    open: boolean;
    onClose: () => void;
    homeStay: HomeStay | null;
    onSuccess: () => void;
}

function ModalXetDuyet({
    open,
    onClose,
    homeStay,
    onSuccess,
}: Props) {
    const [lyDoTuChoi, setLyDoTuChoi] = useState("");
    const [dangXuLy, setDangXuLy] = useState(false);


    useEffect(() => {
        if (open) {
            setLyDoTuChoi("");
        }
    }, [open, homeStay?.id]);

    const handleDong = () => {
        if (dangXuLy) return;

        setLyDoTuChoi("");
        onClose();
    };

    const handleTuChoi = async () => {
        if (!homeStay) return;

        if (!lyDoTuChoi.trim()) {
            toast.warning("Vui lòng nhập lý do từ chối");
            return;
        }

        if (dangXuLy) return;

        try {
            setDangXuLy(true);

            await tuChoiHomeStay(
                homeStay.id,
                lyDoTuChoi.trim()
            );

            toast.success("Từ chối HomeStay thành công");

            setLyDoTuChoi("");
            onClose();
            onSuccess();

        } catch (error: any) {
            console.error(error);

            toast.error(
                error.response?.data?.message ||
                error.response?.data ||
                "Từ chối HomeStay thất bại"
            );
        } finally {
            setDangXuLy(false);
        }
    };


    const handleDuyet = async () => {
        if (!homeStay || dangXuLy) return;

        try {
            setDangXuLy(true);

            await duyetHomeStay(homeStay.id);

            toast.success("Duyệt HomeStay thành công");

            onClose();
            onSuccess();

        } catch (error: any) {
            console.error(error);

            toast.error(
                error.response?.data?.message ||
                error.response?.data ||
                "Duyệt HomeStay thất bại"
            );
        } finally {
            setDangXuLy(false);
        }
    };

    if (!homeStay) return null;

    return (
        <Dialog
            open={open}
            onClose={dangXuLy ? undefined : handleDong}
            fullWidth
            maxWidth="sm"
            slotProps={{
                paper: {
                    sx: {
                        borderRadius: 3,
                    },
                },
            }}
        >
            {/* HEADER */}
            <DialogTitle
                sx={{
                    px: 3,
                    py: 2,
                    bgcolor: "#f8fafc",
                    borderBottom: "1px solid #e2e8f0",
                }}
            >
                <Stack
                    component="div"
                    direction="row"
                    sx={{ justifyContent: "space-between", alignItems: "center" }}
                >
                    <Box>
                        <Typography
                            variant="h6"
                            sx={{
                                fontWeight: 800,
                                color: "#172554",
                            }}
                        >
                            Xét duyệt HomeStay
                        </Typography>

                        <Typography
                            variant="caption"
                            color="text.secondary"
                        >
                            Quyết định phê duyệt đăng ký cơ sở lưu trú
                        </Typography>
                    </Box>

                    <IconButton
                        onClick={handleDong}
                        size="small"
                        disabled={dangXuLy}
                    >
                        <Close />
                    </IconButton>
                </Stack>
            </DialogTitle>

            {/* CONTENT */}
            <DialogContent
                sx={{
                    p: 3,
                    bgcolor: "#f8fafc",
                }}
            >
                <Stack spacing={2.5}>

                    {/* THÔNG TIN HOMESTAY */}
                    <Paper
                        elevation={0}
                        sx={{
                            p: 2.5,
                            border: "1px solid #e2e8f0",
                            borderRadius: 2.5,
                        }}
                    >
                        <Stack spacing={2}>
                            <Stack
                                direction="row"
                                spacing={1.5}
                                sx={{ alignItems: "center" }}
                            >
                                <Box
                                    sx={{
                                        width: 48,
                                        height: 48,
                                        borderRadius: 2,
                                        bgcolor: "#eff6ff",
                                        color: "#2563eb",
                                        display: "flex",
                                        alignItems: "center",
                                        justifyContent: "center",
                                        flexShrink: 0,
                                    }}
                                >
                                    <FactCheckOutlined fontSize="large" />
                                </Box>

                                <Box sx={{ flex: 1, minWidth: 0 }}>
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

                                <Chip
                                    label="Chờ duyệt"
                                    color="warning"
                                    size="small"
                                />
                            </Stack>

                            <Divider />

                            <Typography
                                variant="body2"
                                color="text.secondary"
                                sx={{ lineHeight: 1.8 }}
                            >
                                Bạn đang xét duyệt đăng ký HomeStay này.
                                Hãy kiểm tra thông tin trước khi đưa ra
                                quyết định.
                            </Typography>
                        </Stack>
                    </Paper>

                    {/* LÝ DO TỪ CHỐI */}
                    <Paper
                        elevation={0}
                        sx={{
                            p: 2.5,
                            border: "1px solid #e2e8f0",
                            borderRadius: 2.5,
                        }}
                    >
                        <Stack spacing={1.5}>
                            <Stack
                                direction="row"
                                spacing={1}
                                sx={{ alignItems: "center" }}
                            >
                                <CancelOutlined
                                    sx={{ color: "#dc2626" }}
                                />

                                <Typography
                                    sx={{
                                        fontWeight: 700,
                                        color: "#1e293b",
                                    }}
                                >
                                    Lý do từ chối
                                </Typography>
                            </Stack>

                            <Typography
                                variant="body2"
                                color="text.secondary"
                            >
                                Nếu từ chối, hãy ghi rõ lý do để chủ
                                HomeStay biết và khắc phục.
                            </Typography>

                            <TextField
                                fullWidth
                                multiline
                                minRows={3}
                                maxRows={6}
                                size="small"
                                value={lyDoTuChoi}
                                onChange={(e) =>
                                    setLyDoTuChoi(e.target.value)
                                }
                                placeholder="Nhập lý do từ chối..."
                                disabled={dangXuLy}
                            />
                        </Stack>
                    </Paper>
                </Stack>
            </DialogContent>

            {/* FOOTER */}
            <DialogActions
                sx={{
                    p: 2.5,
                    borderTop: "1px solid #e2e8f0",
                    bgcolor: "#fff",
                    gap: 1,
                }}
            >
                <Button
                    variant="outlined"
                    color="inherit"
                    onClick={handleDong}
                    disabled={dangXuLy}
                    sx={{ textTransform: "none" }}
                >
                    Đóng
                </Button>

                <Button
                    variant="outlined"
                    color="error"
                    startIcon={<CancelOutlined />}
                    onClick={handleTuChoi}
                    disabled={
                        dangXuLy ||
                        !lyDoTuChoi.trim()
                    }
                    sx={{ textTransform: "none" }}
                >
                    Từ chối
                </Button>

                <Button
                    variant="contained"
                    color="success"
                    startIcon={<CheckCircleOutlined />}
                    onClick={handleDuyet}
                    disabled={dangXuLy}
                    sx={{ textTransform: "none" }}
                >
                    {dangXuLy ? "Đang xử lý..." : "Duyệt"}
                </Button>
            </DialogActions>
        </Dialog>
    );
}

export default ModalXetDuyet;
