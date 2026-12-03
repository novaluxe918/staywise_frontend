
import {
    Box,
    MenuItem,
    Paper,
    Select,
    Stack,
    Typography,
} from "@mui/material";

import { SlidersHorizontal } from "lucide-react";

interface ThanhSapXepProps {
    soLuong: number;
    tinhThanh: string;
    sapXep: string;
    onChangeSapXep: (value: string) => void;
}

const ThanhSapXep = ({
    soLuong,
    tinhThanh,
    sapXep,
    onChangeSapXep,
}: ThanhSapXepProps) => {

    return (
        <Paper
            elevation={0}
            sx={{
                border: "1px solid #e5e7eb",
                borderRadius: 3,
                p: 2,
                mb: 2.5,
            }}
        >
            <Stack
                direction={{ xs: "column", sm: "row" }}
                spacing={2}
                sx={{
                    alignItems: { xs: "stretch", sm: "center" },
                    justifyContent: "space-between",
                }}
            >
                <Box>
                    <Typography sx={{ fontWeight: 800 }}>
                        {soLuong} chỗ nghỉ được tìm thấy
                    </Typography>

                    <Typography variant="body2" color="text.secondary">
                        Tại {tinhThanh}
                    </Typography>
                </Box>

                <Stack
                    direction="row"
                    spacing={1}
                    sx={{ alignItems: "center" }}
                >
                    <SlidersHorizontal size={17} />

                    <Typography variant="body2" sx={{ whiteSpace: "nowrap" }}>
                        Sắp xếp:
                    </Typography>

                    <Select
                        size="small"
                        value={sapXep}
                        onChange={(e) => onChangeSapXep(e.target.value)}
                        sx={{ minWidth: 180 }}
                    >
                        <MenuItem value="mac-dinh">
                            Mặc định
                        </MenuItem>

                        <MenuItem value="gia-tang-dan">
                            Giá thấp đến cao
                        </MenuItem>

                        <MenuItem value="gia-giam-dan">
                            Giá cao đến thấp
                        </MenuItem>
                    </Select>
                </Stack>
            </Stack>
        </Paper>
    );
};

export default ThanhSapXep;
