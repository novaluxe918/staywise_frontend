
import { Paper, Stack, TextField, Typography } from "@mui/material";
import { FileText } from "lucide-react";

interface Props {
    ghiChu: string;
    setGhiChu: (value: string) => void;
}

function GhiChuDatPhong({ ghiChu, setGhiChu }: Props) {
    return (
        <Paper elevation={0} sx={{ p: 3, borderRadius: 3, border: "1px solid #e2e8f0" }}>
            <Stack direction="row" spacing={1.5} sx={{ alignItems: "center", mb: 2.5 }}>
                <FileText color="#15803D" size={22} />
                <Stack spacing={0.3}>
                    <Typography sx={{ fontWeight: 800, fontSize: 18 }}>
                        Yêu cầu đặc biệt
                    </Typography>
                    <Typography sx={{ fontSize: 13 }} color="text.secondary">
                        Không bắt buộc
                    </Typography>
                </Stack>
            </Stack>

            <TextField
                fullWidth
                multiline
                minRows={3}
                placeholder="Ví dụ: Muốn nhận phòng sớm, chuẩn bị thêm gối..."
                value={ghiChu}
                onChange={(e) => setGhiChu(e.target.value)}
            />
        </Paper>
    );
}

export default GhiChuDatPhong;
