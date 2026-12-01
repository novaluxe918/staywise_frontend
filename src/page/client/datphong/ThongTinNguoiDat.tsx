
import {
    Avatar,
    Box,
    Paper,
    Stack,
    TextField,
    Typography,
} from "@mui/material";

import { UserRound } from "lucide-react";
import type { NguoiDungResponse } from "../../../types/nguoiDung";


interface Props {
    nguoiDung: NguoiDungResponse | null;
}

function ThongTinNguoiDat({ nguoiDung }: Props) {
    return (
        <Paper elevation={0} sx={{ p: 3, borderRadius: 3, border: "1px solid #e2e8f0" }}>
            <Stack direction="row" spacing={1.5} sx={{ mb: 3, alignItems: "center" }}>
                <UserRound color="#15803D" size={22} />
                <Box>
                    <Typography sx={{ fontWeight: 800, fontSize: 18 }}>
                        Thông tin người đặt
                    </Typography>
                    <Typography sx={{ fontSize: 13 }} color="text.secondary">
                        Thông tin liên hệ của bạn
                    </Typography>
                </Box>
            </Stack>

            <Stack direction="row" spacing={2} sx={{ mb: 3, alignItems: "center" }}>
                <Avatar
                    src={nguoiDung?.anhDaiDien || undefined}
                    sx={{ width: 52, height: 52 }}
                >
                    {nguoiDung?.hoTen?.charAt(0)}
                </Avatar>

                <Typography sx={{ fontWeight: 700 }}>
                    {nguoiDung?.hoTen}
                </Typography>
            </Stack>

            <Stack spacing={2}>
                <TextField
                    label="Họ và tên"
                    value={nguoiDung?.hoTen || ""}
                    fullWidth
                    size="small"
                    slotProps={{ input: { readOnly: true } }}
                />

                <TextField
                    label="Email"
                    value={nguoiDung?.email || ""}
                    fullWidth
                    size="small"
                    slotProps={{ input: { readOnly: true } }}
                />

                <TextField
                    label="Số điện thoại"
                    value={nguoiDung?.soDienThoai || ""}
                    placeholder="Chưa cập nhật số điện thoại"
                    fullWidth
                    size="small"
                    slotProps={{ input: { readOnly: true } }}
                />
            </Stack>
        </Paper>
    );
}

export default ThongTinNguoiDat;
