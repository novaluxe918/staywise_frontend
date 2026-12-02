
import { useState } from "react";

import {
    Avatar,
    Box,
    Button,
    Card,
    CardContent,
    Divider,
    IconButton,
    InputAdornment,
    Stack,
    TextField,
    Typography,
} from "@mui/material";

import {
    LockKeyhole,
    Eye,
    EyeOff,
    ShieldCheck,
} from "lucide-react";

interface Props {
    onDoiMatKhau: (
        matKhauCu: string,
        matKhauMoi: string,
        xacNhanMatKhau: string
    ) => void;
}

const GREEN = "#07845f";

const inputStyle = {
    "& .MuiOutlinedInput-root": {
        borderRadius: "10px",
        backgroundColor: "#fff",
        "&:hover fieldset": {
            borderColor: GREEN,
        },
        "&.Mui-focused fieldset": {
            borderColor: GREEN,
        },
    },
};

export default function FormDoiMatKhau({
    onDoiMatKhau,
}: Props) {
    const [matKhauCu, setMatKhauCu] = useState("");
    const [matKhauMoi, setMatKhauMoi] = useState("");
    const [xacNhanMatKhau, setXacNhanMatKhau] = useState("");

    const [showPassword, setShowPassword] = useState({
        cu: false,
        moi: false,
        xacNhan: false,
    });

    const xuLyHienMatKhau = (
        key: keyof typeof showPassword
    ) => {
        setShowPassword((prev) => ({
            ...prev,
            [key]: !prev[key],
        }));
    };

    const danhSachMatKhau = [
        {
            label: "Mật khẩu hiện tại",
            value: matKhauCu,
            setValue: setMatKhauCu,
            key: "cu" as const,
            placeholder: "Nhập mật khẩu hiện tại",
        },
        {
            label: "Mật khẩu mới",
            value: matKhauMoi,
            setValue: setMatKhauMoi,
            key: "moi" as const,
            placeholder: "Nhập mật khẩu mới",
        },
        {
            label: "Xác nhận mật khẩu mới",
            value: xacNhanMatKhau,
            setValue: setXacNhanMatKhau,
            key: "xacNhan" as const,
            placeholder: "Nhập lại mật khẩu mới",
        },
    ];

    return (
        <Card
            elevation={0}
            sx={{
                borderRadius: 3,
                border: "1px solid #e5ece8",
            }}
        >
            <CardContent sx={{ p: { xs: 2.5, md: 4 } }}>
                {/* Tiêu đề */}
                <Stack
                    direction="row"
                    spacing={2}
                    sx={{ alignItems: "center", mb: 3 }}
                >
                    <Avatar
                        sx={{
                            bgcolor: "#e6f5ef",
                            color: GREEN,
                            width: 48,
                            height: 48,
                        }}
                    >
                        <LockKeyhole size={23} />
                    </Avatar>

                    <Box>
                        <Typography
                            sx={{
                                fontWeight: 700,
                                color: "#173b32",
                                fontSize: 21,
                            }}
                        >
                            Đổi mật khẩu
                        </Typography>

                        <Typography
                            color="text.secondary"
                            sx={{ fontSize: 13 }}
                        >
                            Bảo vệ tài khoản bằng mật khẩu mạnh.
                        </Typography>
                    </Box>
                </Stack>

                <Divider sx={{ mb: 3 }} />

                {/* Các trường mật khẩu */}
                <Stack spacing={2.5}>
                    {danhSachMatKhau.map((item) => (
                        <Box key={item.key}>
                            <Typography
                                sx={{ fontWeight: 600, mb: 1, fontSize: 14 }}
                            >
                                {item.label} *
                            </Typography>

                            <TextField
                                fullWidth
                                type={
                                    showPassword[item.key]
                                        ? "text"
                                        : "password"
                                }
                                value={item.value}
                                onChange={(e) =>
                                    item.setValue(e.target.value)
                                }
                                placeholder={item.placeholder}
                                sx={inputStyle}
                                slotProps={{
                                    input: {
                                    startAdornment: (
                                        <InputAdornment position="start">
                                            <LockKeyhole
                                                size={18}
                                                color="#64748b"
                                            />
                                        </InputAdornment>
                                    ),
                                    endAdornment: (
                                        <InputAdornment position="end">
                                            <IconButton
                                                onClick={() =>
                                                    xuLyHienMatKhau(item.key)
                                                }
                                                edge="end"
                                            >
                                                {showPassword[item.key] ? (
                                                    <EyeOff size={18} />
                                                ) : (
                                                    <Eye size={18} />
                                                )}
                                            </IconButton>
                                        </InputAdornment>
                                    ),
                                    },
                                }}
                            />
                        </Box>
                    ))}
                </Stack>

                {/* Lưu ý */}
                <Box
                    sx={{
                        mt: 3,
                        p: 2,
                        bgcolor: "#f0fdf4",
                        borderRadius: 2,
                    }}
                >
                    <Typography
                        sx={{
                            fontWeight: 600,
                            color: "#166534",
                            fontSize: 13,
                        }}
                    >
                        Lưu ý khi đặt mật khẩu
                    </Typography>

                    <Typography
                        color="text.secondary"
                        sx={{ fontSize: 13, mt: 0.5 }}
                    >
                        Nên sử dụng ít nhất 8 ký tự, kết hợp chữ hoa,
                        chữ thường và số.
                    </Typography>
                </Box>

                <Divider sx={{ my: 3 }} />

                <Stack direction="row" sx={{ justifyContent: "flex-end" }}>
                    <Button
                        variant="contained"
                        startIcon={<ShieldCheck size={18} />}
                        onClick={() =>
                            onDoiMatKhau(
                                matKhauCu,
                                matKhauMoi,
                                xacNhanMatKhau
                            )
                        }
                        sx={{
                            bgcolor: GREEN,
                            borderRadius: 2,
                            px: 3,
                            py: 1.2,
                            textTransform: "none",
                            fontWeight: 700,
                            boxShadow: "none",
                            "&:hover": {
                                bgcolor: "#056b4c",
                                boxShadow: "none",
                            },
                        }}
                    >
                        Đổi mật khẩu
                    </Button>
                </Stack>
            </CardContent>
        </Card>
    );
}
