import React, { useState } from "react";
import {
    Box,
    Button,
    Card,
    CardContent,
    IconButton,
    InputAdornment,
    Stack,
    TextField,
    Typography,
} from "@mui/material";
import { Lock, Eye, EyeOff, KeyRound, ShieldCheck } from "lucide-react";
import { toast } from "../../../utils/toast";

const CARD_SX = {
    borderRadius: "24px",
    bgcolor: "rgba(255, 255, 255, 0.92)",
    backdropFilter: "blur(16px)",
    border: "1px solid rgba(226, 232, 240, 0.9)",
    boxShadow: "0 12px 32px -8px rgba(15, 23, 42, 0.05)",
    overflow: "hidden",
};

const FIELD_SX = {
    "& .MuiOutlinedInput-root": {
        borderRadius: "14px",
        bgcolor: "#f8fafc",
        fontSize: 14,
        transition: "all 0.2s ease",
        "& fieldset": { borderColor: "#e2e8f0" },
        "&:hover": { bgcolor: "#ffffff", "& fieldset": { borderColor: "#94a3b8" } },
        "&.Mui-focused": {
            bgcolor: "#ffffff",
            boxShadow: "0 6px 20px -4px rgba(16, 185, 129, 0.14)",
            "& fieldset": { borderColor: "#10b981", borderWidth: "1.5px" },
        },
    },
    "& .MuiInputLabel-root": {
        fontSize: 14,
        fontWeight: 500,
        "&.Mui-focused": { color: "#059669", fontWeight: 600 },
    },
};

export const ChangePasswordSection = () => {
    const [form, setForm] = useState({
        matKhauCu: "",
        matKhauMoi: "",
        xacNhanMatKhau: "",
    });
    const [showPass, setShowPass] = useState({
        cu: false,
        moi: false,
        xacNhan: false,
    });
    const [dangLuu, setDangLuu] = useState(false);

    const handleChange = (field: keyof typeof form, value: string) => {
        setForm((prev) => ({ ...prev, [field]: value }));
    };

    const toggleShow = (field: keyof typeof showPass) => {
        setShowPass((prev) => ({ ...prev, [field]: !prev[field] }));
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();

        if (!form.matKhauCu || !form.matKhauMoi || !form.xacNhanMatKhau) {
            toast.error("Vui lòng nhập đầy đủ các trường mật khẩu!");
            return;
        }
        if (form.matKhauMoi.length < 6) {
            toast.error("Mật khẩu mới phải có ít nhất 6 ký tự!");
            return;
        }
        if (form.matKhauMoi !== form.xacNhanMatKhau) {
            toast.error("Mật khẩu xác nhận không khớp!");
            return;
        }

        setDangLuu(true);
        try {
            // TODO: Gọi API đổi mật khẩu từ service của bạn tại đây
            // await doiMatKhau({ matKhauCu: form.matKhauCu, matKhauMoi: form.matKhauMoi });
            toast.success("Đổi mật khẩu thành công!");
            setForm({ matKhauCu: "", matKhauMoi: "", xacNhanMatKhau: "" });
        } catch (error) {
            console.error(error);
            toast.error("Đổi mật khẩu thất bại. Vui lòng kiểm tra lại mật khẩu cũ!");
        } finally {
            setDangLuu(false);
        }
    };

    return (
        <Card elevation={0} sx={CARD_SX}>
            <CardContent component="form" onSubmit={handleSubmit} sx={{ p: { xs: 2.5, sm: 3.5 } }}>
                <Stack direction="row" spacing={1.75} sx={{ alignItems: "center", mb: 3 }}>
                    <Box
                        sx={{
                            width: 38,
                            height: 38,
                            borderRadius: "12px",
                            background: "linear-gradient(135deg, #10b981 0%, #0d9488 100%)",
                            color: "#ffffff",
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center",
                            flexShrink: 0,
                            boxShadow: "0 4px 12px rgba(16, 185, 129, 0.25)",
                        }}
                    >
                        <KeyRound size={18} />
                    </Box>
                    <Box>
                        <Typography sx={{ fontSize: 16.5, fontWeight: 700, color: "#0f172a" }}>
                            Đổi mật khẩu
                        </Typography>
                        <Typography sx={{ fontSize: 13, color: "#64748b", mt: 0.3 }}>
                            Cập nhật mật khẩu định kỳ để bảo vệ tài khoản chủ homestay của bạn.
                        </Typography>
                    </Box>
                </Stack>

                <Box
                    sx={{
                        display: "flex",
                        alignItems: "center",
                        gap: 1.5,
                        p: 2,
                        mb: 3,
                        borderRadius: "14px",
                        bgcolor: "#ecfdf5",
                        border: "1px solid #a7f3d0",
                        color: "#065f46",
                    }}
                >
                    <ShieldCheck size={20} color="#059669" style={{ flexShrink: 0 }} />
                    <Typography sx={{ fontSize: 13, lineHeight: 1.5 }}>
                        Nên sử dụng mật khẩu mạnh tối thiểu 6 ký tự, kết hợp chữ hoa, chữ thường và số.
                    </Typography>
                </Box>

                <Stack spacing={2.5} sx={{ maxWidth: 520 }}>
                    <TextField
                        fullWidth
                        label="Mật khẩu hiện tại"
                        type={showPass.cu ? "text" : "password"}
                        value={form.matKhauCu}
                        onChange={(e) => handleChange("matKhauCu", e.target.value)}
                        sx={FIELD_SX}
                        slotProps={{
                            input: {
                                startAdornment: (
                                    <InputAdornment position="start">
                                        <Lock size={18} color="#64748b" />
                                    </InputAdornment>
                                ),
                                endAdornment: (
                                    <InputAdornment position="end">
                                        <IconButton size="small" onClick={() => toggleShow("cu")}>
                                            {showPass.cu ? <EyeOff size={18} /> : <Eye size={18} />}
                                        </IconButton>
                                    </InputAdornment>
                                ),
                            },
                        }}
                    />

                    <TextField
                        fullWidth
                        label="Mật khẩu mới"
                        type={showPass.moi ? "text" : "password"}
                        value={form.matKhauMoi}
                        onChange={(e) => handleChange("matKhauMoi", e.target.value)}
                        sx={FIELD_SX}
                        slotProps={{
                            input: {
                                startAdornment: (
                                    <InputAdornment position="start">
                                        <Lock size={18} color="#64748b" />
                                    </InputAdornment>
                                ),
                                endAdornment: (
                                    <InputAdornment position="end">
                                        <IconButton size="small" onClick={() => toggleShow("moi")}>
                                            {showPass.moi ? <EyeOff size={18} /> : <Eye size={18} />}
                                        </IconButton>
                                    </InputAdornment>
                                ),
                            },
                        }}
                    />

                    <TextField
                        fullWidth
                        label="Xác nhận mật khẩu mới"
                        type={showPass.xacNhan ? "text" : "password"}
                        value={form.xacNhanMatKhau}
                        onChange={(e) => handleChange("xacNhanMatKhau", e.target.value)}
                        sx={FIELD_SX}
                        slotProps={{
                            input: {
                                startAdornment: (
                                    <InputAdornment position="start">
                                        <Lock size={18} color="#64748b" />
                                    </InputAdornment>
                                ),
                                endAdornment: (
                                    <InputAdornment position="end">
                                        <IconButton size="small" onClick={() => toggleShow("xacNhan")}>
                                            {showPass.xacNhan ? <EyeOff size={18} /> : <Eye size={18} />}
                                        </IconButton>
                                    </InputAdornment>
                                ),
                            },
                        }}
                    />

                    <Box sx={{ pt: 1 }}>
                        <Button
                            type="submit"
                            variant="contained"
                            disabled={dangLuu}
                            sx={{
                                borderRadius: "14px",
                                px: 3.5,
                                py: 1.25,
                                fontSize: 14,
                                fontWeight: 700,
                                textTransform: "none",
                                background: "linear-gradient(135deg, #10b981 0%, #0d9488 100%)",
                                boxShadow: "0 8px 20px -4px rgba(16, 185, 129, 0.35)",
                                "&:hover": {
                                    background: "linear-gradient(135deg, #059669 0%, #0f766e 100%)",
                                },
                            }}
                        >
                            {dangLuu ? "Đang cập nhật..." : "Cập nhật mật khẩu"}
                        </Button>
                    </Box>
                </Stack>
            </CardContent>
        </Card>
    );
};
