
import {
    Avatar,
    Box,
    Button,
    Card,
    CardContent,
    Divider,
    InputAdornment,
    Stack,
    TextField,
    Typography,
} from "@mui/material";

import {
    UserRound,
    Mail,
    Phone,
    Save,
    RotateCcw,
} from "lucide-react";

interface Props {
    hoTen: string;
    email: string;
    soDienThoai: string;
    dangLuu: boolean;

    onChangeHoTen: (value: string) => void;
    onChangeSoDienThoai: (value: string) => void;
    onDatLai: () => void;
    onLuu: () => void;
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
    "& .MuiInputLabel-root.Mui-focused": {
        color: GREEN,
    },
};

export default function FormThongTinCaNhan({
    hoTen,
    email,
    soDienThoai,
    dangLuu,
    onChangeHoTen,
    onChangeSoDienThoai,
    onLuu,
}: Props) {
    const hoTenKhongHopLe =
        !hoTen.trim() || hoTen.trim().length > 100;

    const soDienThoaiKhongHopLe =
        soDienThoai.trim() !== "" &&
        !/^0[0-9]{9}$/.test(soDienThoai);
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
                        <UserRound size={23} />
                    </Avatar>

                    <Box>
                        <Typography
                            sx={{
                                fontWeight: 700,
                                color: "#173b32",
                                fontSize: 21,
                            }}
                        >
                            Thông tin cá nhân
                        </Typography>

                        <Typography
                            sx={{
                                color: "text.secondary",
                                fontSize: 13,
                            }}
                        >
                            Cập nhật thông tin tài khoản của bạn.
                        </Typography>
                    </Box>
                </Stack>

                <Divider sx={{ mb: 3 }} />

                <Stack spacing={2.5}>
                    {/* Họ tên */}
                    <Box>
                        <Typography
                            sx={{
                                fontWeight: 600,
                                mb: 1,
                                fontSize: 14,
                            }}
                        >
                            Họ và tên *
                        </Typography>

                        <TextField
                            fullWidth
                            value={hoTen}
                            onChange={(e) => onChangeHoTen(e.target.value)}
                            placeholder="Nhập họ và tên"
                            error={hoTenKhongHopLe}
                            helperText={
                                hoTenKhongHopLe
                                    ? "Họ tên không được để trống và tối đa 100 ký tự"
                                    : ""
                            }
                            sx={inputStyle}
                            slotProps={{
                                input: {
                                    startAdornment: (
                                        <InputAdornment position="start">
                                            <UserRound size={18} color="#64748b" />
                                        </InputAdornment>
                                    ),
                                },
                            }}
                        />
                    </Box>

                    {/* Email */}
                    <Box>
                        <Typography
                            sx={{ fontWeight: 600, mb: 1, fontSize: 14 }}
                        >
                            Email
                        </Typography>

                        <TextField
                            fullWidth
                            value={email}
                            disabled
                            sx={inputStyle}
                            slotProps={{
                                input: {
                                    startAdornment: (
                                        <InputAdornment position="start">
                                            <Mail
                                                size={18}
                                                color="#64748b"
                                            />
                                        </InputAdornment>
                                    ),
                                },
                            }}
                        />

                        <Typography
                            sx={{
                                fontSize: 12,
                                color: "text.secondary",
                                mt: 0.8,
                            }}
                        >
                            Email được sử dụng để đăng nhập và không thể thay đổi tại đây.
                        </Typography>
                    </Box>

                    {/* Số điện thoại */}
                    <Box>
                        <Typography
                            sx={{
                                fontWeight: 600,
                                mb: 1,
                                fontSize: 14,
                            }}
                        >
                            Số điện thoại
                        </Typography>

                        <TextField
                            fullWidth
                            value={soDienThoai}
                            onChange={(e) => onChangeSoDienThoai(e.target.value)}
                            placeholder="Nhập số điện thoại"
                            error={soDienThoaiKhongHopLe}
                            helperText={
                                soDienThoaiKhongHopLe
                                    ? "Số điện thoại phải có 10 chữ số và bắt đầu bằng 0"
                                    : "Có thể để trống nếu bạn chưa có số điện thoại"
                            }
                            sx={inputStyle}
                            slotProps={{
                                input: {
                                    startAdornment: (
                                        <InputAdornment position="start">
                                            <Phone size={18} color="#64748b" />
                                        </InputAdornment>
                                    ),
                                },
                            }}
                        />
                    </Box>

                </Stack>

                <Divider sx={{ my: 3 }} />

                {/* Buttons */}
                <Stack
                    direction="row"
                    spacing={1.5}
                    sx={{ justifyContent: "flex-end" }}
                >
                    <Button
                        variant="contained"
                        startIcon={<Save size={17} />}
                        onClick={onLuu}
                        disabled={dangLuu || hoTenKhongHopLe || soDienThoaiKhongHopLe}
                        sx={{
                            bgcolor: GREEN,
                            borderRadius: 2,
                            px: 3,
                            textTransform: "none",
                            fontWeight: 700,
                            boxShadow: "none",
                            "&:hover": {
                                bgcolor: "#056b4c",
                                boxShadow: "none",
                            },
                        }}
                    >
                        {dangLuu ? "Đang lưu..." : "Lưu thay đổi"}
                    </Button>

                </Stack>
            </CardContent>
        </Card>
    );
}
