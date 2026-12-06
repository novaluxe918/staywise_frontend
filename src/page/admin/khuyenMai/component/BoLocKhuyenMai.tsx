
import {
    Box,
    TextField,
    MenuItem,
    InputAdornment,
} from "@mui/material";

import { Search } from "lucide-react";

interface Props {
    tuKhoa: string;
    setTuKhoa: (value: string) => void;
    trangThai: string;
    setTrangThai: (value: string) => void;
}

export default function BoLocKhuyenMai({
    tuKhoa,
    setTuKhoa,
    trangThai,
    setTrangThai,
}: Props) {
    return (
        <Box
            sx={{
                display: "flex",
                gap: 2,
                mb: 3,
                flexDirection: {
                    xs: "column",
                    sm: "row",
                },
            }}
        >
            <TextField
                fullWidth
                size="small"
                placeholder="Tìm tên khuyến mãi hoặc tên phòng..."
                value={tuKhoa}
                onChange={(e) => setTuKhoa(e.target.value)}
                slotProps={{
                    input: {
                        startAdornment: (
                            <InputAdornment position="start">
                                <Search size={18} />
                            </InputAdornment>
                        ),
                    },
                }}
            />

            <TextField
                select
                size="small"
                label="Trạng thái"
                value={trangThai}
                onChange={(e) => setTrangThai(e.target.value)}
                sx={{ minWidth: 200 }}
            >
                <MenuItem value="">Tất cả trạng thái</MenuItem>
                <MenuItem value="DANG_HOAT_DONG">
                    Đang hoạt động
                </MenuItem>
                <MenuItem value="KHONG_HOAT_DONG">
                    Không hoạt động
                </MenuItem>
                <MenuItem value="HET_HAN">
                    Hết hạn
                </MenuItem>
                <MenuItem value="BI_KHOA">
                    Bị khóa
                </MenuItem>
            </TextField>
        </Box>
    );
}
