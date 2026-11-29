import {
    Box,
    Button,
    Chip,
    IconButton,
    Paper,
    Stack,
    Tooltip,
    Typography,
} from "@mui/material";

import {
    ImagePlus,
    Upload,
    Trash2,
    Star,
} from "lucide-react";

import type { AnhUpload } from "../../../../hooks/useUploadAnh";

interface Props {
    anhList: AnhUpload[];
    anhBia: string | null;
    handleChonAnh: (
        e: React.ChangeEvent<HTMLInputElement>
    ) => void;
    xoaAnh: (id: string) => void;
    xoaTatCaAnh: () => void;
    chonAnhBia: (id: string) => void;
}

function SectionHinhAnh({
    anhList,
    anhBia,
    handleChonAnh,
    xoaAnh,
    xoaTatCaAnh,
    chonAnhBia,
}: Props) {
    return (
        <Paper
            elevation={0}
            sx={{
                p: 3,
                borderRadius: 3,
                border: "1px solid #e5e7eb",
            }}
        >
            {/* Tiêu đề */}
            <Box
                sx={{
                    display: "flex",
                    flexDirection: "row",
                    alignItems: "center",
                    justifyContent: "space-between",
                    mb: 2,
                }}
            >
                <Box
                    sx={{
                        display: "flex",
                        flexDirection: "row",
                        alignItems: "center",
                        gap: 1,
                    }}
                >
                    <ImagePlus color="#07845f" />

                    <Typography sx={{ fontWeight: 700 }}>
                        Hình ảnh HomeStay
                    </Typography>
                </Box>

                <Chip
                    label={`${anhList.length}/20 ảnh`}
                    color="success"
                    variant="outlined"
                />
            </Box>

            <Typography color="text.secondary" sx={{ mb: 2 }}>
                Vui lòng tải lên ít nhất 5 hình ảnh. Chọn một hình ảnh làm ảnh bìa
                để hiển thị đại diện cho HomeStay.
            </Typography>

            {/* Nút chọn ảnh */}
            <Stack
                direction={{ xs: "column", sm: "row" }}
                spacing={1}
                sx={{ mb: 3 }}
            >
                <Button
                    component="label"
                    variant="contained"
                    startIcon={<Upload size={18} />}
                    sx={{
                        bgcolor: "#07845f",
                        "&:hover": {
                            bgcolor: "#066b4e",
                        },
                    }}
                >
                    Chọn hình ảnh

                    <input
                        hidden
                        type="file"
                        accept="image/jpeg,image/png,image/webp"
                        multiple
                        onChange={handleChonAnh}
                    />
                </Button>

                {anhList.length > 0 && (
                    <Button
                        color="error"
                        variant="outlined"
                        startIcon={<Trash2 size={18} />}
                        onClick={xoaTatCaAnh}
                    >
                        Xóa tất cả
                    </Button>
                )}
            </Stack>

            {/* Danh sách ảnh */}
            {anhList.length > 0 ? (
                <Box
                    sx={{
                        display: "grid",
                        gridTemplateColumns: {
                            xs: "repeat(2, 1fr)",
                            sm: "repeat(3, 1fr)",
                            md: "repeat(4, 1fr)",
                        },
                        gap: 2,
                    }}
                >
                    {anhList.map((anh) => (
                        <Box
                            key={anh.id}
                            sx={{
                                position: "relative",
                                borderRadius: 2,
                                overflow: "hidden",
                                border:
                                    anhBia === anh.id
                                        ? "3px solid #07845f"
                                        : "1px solid #e5e7eb",
                            }}
                        >
                            <Box
                                component="img"
                                src={anh.url}
                                alt="Ảnh HomeStay"
                                sx={{
                                    width: "100%",
                                    height: 140,
                                    objectFit: "cover",
                                    display: "block",
                                }}
                            />

                            {anhBia === anh.id && (
                                <Chip
                                    icon={<Star size={14} />}
                                    label="Ảnh bìa"
                                    size="small"
                                    color="success"
                                    sx={{
                                        position: "absolute",
                                        top: 8,
                                        left: 8,
                                    }}
                                />
                            )}

                            <Stack
                                direction="row"
                                spacing={0.5}
                                sx={{
                                    position: "absolute",
                                    bottom: 8,
                                    right: 8,
                                }}
                            >
                                <Tooltip title="Chọn làm ảnh bìa">
                                    <IconButton
                                        size="small"
                                        onClick={() => chonAnhBia(anh.id)}
                                        sx={{
                                            bgcolor: "white",
                                            "&:hover": {
                                                bgcolor: "#dcfce7",
                                            },
                                        }}
                                    >
                                        <Star
                                            size={17}
                                            color={
                                                anhBia === anh.id
                                                    ? "#07845f"
                                                    : "#64748b"
                                            }
                                        />
                                    </IconButton>
                                </Tooltip>

                                <Tooltip title="Xóa ảnh">
                                    <IconButton
                                        size="small"
                                        onClick={() => xoaAnh(anh.id)}
                                        sx={{
                                            bgcolor: "white",
                                            "&:hover": {
                                                bgcolor: "#fee2e2",
                                            },
                                        }}
                                    >
                                        <Trash2 size={17} color="#dc2626" />
                                    </IconButton>
                                </Tooltip>
                            </Stack>
                        </Box>
                    ))}
                </Box>
            ) : (
                <Box
                    sx={{
                        border: "2px dashed #cbd5e1",
                        borderRadius: 3,
                        py: 5,
                        textAlign: "center",
                    }}
                >
                    <ImagePlus
                        size={40}
                        color="#94a3b8"
                    />

                    <Typography sx={{ mt: 1 }} color="text.secondary">
                        Chưa có hình ảnh nào được tải lên
                    </Typography>
                </Box>
            )}
        </Paper>
    );
}

export default SectionHinhAnh;