
import {
    Box,
    Button,
    Checkbox,
    Divider,
    FormControlLabel,
    FormGroup,
    Paper,
    Stack,
    Typography,
} from "@mui/material";

import { Filter, RotateCcw } from "lucide-react";

interface BoLocHomeStayProps {
    danhSachKhuVuc: string[];
    danhSachTienIch: string[];
    danhSachLoai: {
        value: string;
        label: string;
    }[];

    khuVucDaChon: string[];
    tienIchDaChon: string[];
    loaiDaChon: string[];

    onToggleKhuVuc: (value: string) => void;
    onToggleTienIch: (value: string) => void;
    onToggleLoai: (value: string) => void;
    onXoaBoLoc: () => void;
}

const BoLocHomeStay = ({
    danhSachKhuVuc,
    danhSachTienIch,
    danhSachLoai,
    khuVucDaChon,
    tienIchDaChon,
    loaiDaChon,
    onToggleKhuVuc,
    onToggleTienIch,
    onToggleLoai,
    onXoaBoLoc,
}: BoLocHomeStayProps) => {

    const coBoLoc =
        khuVucDaChon.length > 0 ||
        tienIchDaChon.length > 0 ||
        loaiDaChon.length > 0;

    return (
        <Paper
            elevation={0}
            sx={{
                border: "1px solid #e5e7eb",
                borderRadius: 3,
                p: 2.5,
                position: { md: "sticky" },
                top: 20,
                height: "fit-content",
                maxHeight: "none",
                overflow: "visible",
            }}
        >
            {/* TIÊU ĐỀ */}
            <Stack
                sx={{
                    flexDirection: "row",
                    alignItems: "center",
                    justifyContent: "space-between",
                    mb: 2,
                }}
            >
                <Box
                    sx={{
                        display: "flex",
                        alignItems: "center",
                        gap: 1,
                    }}
                >
                    <Filter size={20} color="#15803D" />

                    <Typography sx={{ fontWeight: 800 }}>
                        Bộ lọc tìm kiếm
                    </Typography>
                </Box>

                <Button
                    size="small"
                    color="success"
                    startIcon={<RotateCcw size={14} />}
                    onClick={onXoaBoLoc}
                    disabled={!coBoLoc}
                >
                    Xóa
                </Button>
            </Stack>

            <Divider sx={{ mb: 2 }} />

            {/* KHU VỰC */}
            <Box sx={{ mb: 2.5 }}>
                <Typography sx={{ fontWeight: 700, mb: 1 }}>
                    Khu vực
                </Typography>

                {danhSachKhuVuc.length === 0 ? (
                    <Typography variant="body2" color="text.secondary">
                        Chưa có dữ liệu khu vực
                    </Typography>
                ) : (
                    <FormGroup>
                        {danhSachKhuVuc.map((khuVuc) => (
                            <FormControlLabel
                                key={khuVuc}
                                control={
                                    <Checkbox
                                        size="small"
                                        color="success"
                                        checked={khuVucDaChon.includes(khuVuc)}
                                        onChange={() => onToggleKhuVuc(khuVuc)}
                                    />
                                }
                                label={
                                    <Typography variant="body2">
                                        {khuVuc}
                                    </Typography>
                                }
                            />
                        ))}
                    </FormGroup>
                )}
            </Box>

            <Divider sx={{ mb: 2 }} />

            {/* TIỆN ÍCH */}
            <Box sx={{ mb: 2.5 }}>
                <Typography sx={{ fontWeight: 700, mb: 1 }}>
                    Tiện ích
                </Typography>

                {danhSachTienIch.length === 0 ? (
                    <Typography variant="body2" color="text.secondary">
                        Chưa có dữ liệu tiện ích
                    </Typography>
                ) : (
                    <FormGroup>
                        {danhSachTienIch.map((tienIch) => (
                            <FormControlLabel
                                key={tienIch}
                                control={
                                    <Checkbox
                                        size="small"
                                        color="success"
                                        checked={tienIchDaChon.includes(tienIch)}
                                        onChange={() => onToggleTienIch(tienIch)}
                                    />
                                }
                                label={
                                    <Typography variant="body2">
                                        {tienIch}
                                    </Typography>
                                }
                            />
                        ))}
                    </FormGroup>
                )}
            </Box>

            <Divider sx={{ mb: 2 }} />

            {/* LOẠI HOMESTAY */}
            <Box>
                <Typography sx={{ fontWeight: 700, mb: 1 }}>
                    Loại homestay
                </Typography>

               <FormGroup sx={{ overflow: "visible" }}>
                    {danhSachLoai.map((loai) => (
                        <FormControlLabel
                            key={loai.value}
                            control={
                                <Checkbox
                                    size="small"
                                    color="success"
                                    checked={loaiDaChon.includes(loai.value)}
                                    onChange={() => onToggleLoai(loai.value)}
                                />
                            }
                            label={
                                <Typography variant="body2">
                                    {loai.label}
                                </Typography>
                            }
                        />
                    ))}
                </FormGroup>
            </Box>
        </Paper>
    );
};

export default BoLocHomeStay;
