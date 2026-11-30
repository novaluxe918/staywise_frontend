import React, { useEffect, useMemo, useState } from "react";
import {
    Box,
    Typography,
    Checkbox,
    Paper,
    Tabs,
    Tab,
    TextField,
    InputAdornment,
    Chip,
    CircularProgress,
    Avatar,
} from "@mui/material";
import WifiOutlinedIcon from "@mui/icons-material/WifiOutlined";
import SearchIcon from "@mui/icons-material/Search";
import { getAllTheLoai } from "../../../services/theLoaiTienIchService";
import { getAllTienIch } from "../../../services/tienIchService";
import type { TheLoaiTienIch } from "../../../types/theLoaiTienIch";
import type { TienIch } from "../../../types/tienIch";
import { toast } from "../../../utils/toast";

interface Props {
    open: boolean;
    selectedIds: number[];
    onChange: (newIds: number[]) => void;
    onLoadingChange?: (loading: boolean) => void;
}

const layIdTheLoai = (ti: TienIch): number | undefined => {
    return ti.matheloai ?? ti.theLoaiTienIch?.id;
};

export default function ModalChonTienIch({
    open,
    selectedIds,
    onChange,
    onLoadingChange,
}: Props) {
    const [danhSachTheLoai, setDanhSachTheLoai] = useState<TheLoaiTienIch[]>([]);
    const [danhSachTienIch, setDanhSachTienIch] = useState<TienIch[]>([]);
    const [loading, setLoading] = useState(false);
    const [tabIndex, setTabIndex] = useState(0);
    const [tuKhoa, setTuKhoa] = useState("");

    useEffect(() => {
        if (!open) return;

        const fetchData = async () => {
            try {
                setLoading(true);
                onLoadingChange?.(true);

                // Dùng luôn hàm getAllTheLoai có sẵn của bạn
                const [dsTheLoai, resTienIch] = await Promise.all([
                    getAllTheLoai(),
                    getAllTienIch("", 0, 200),
                ]);

                const activeTheLoai = (dsTheLoai ?? []).filter(
                    (tl) => tl.trangThai === "DANG_HOAT_DONG"
                );

                setDanhSachTheLoai(activeTheLoai);
                setDanhSachTienIch(resTienIch.content ?? []);
                setTabIndex(0);
                setTuKhoa("");
            } catch (error) {
                console.error("Lỗi tải dữ liệu tiện nghi:", error);
                toast.error("Không thể tải danh sách tiện nghi phòng!");
            } finally {
                setLoading(false);
                onLoadingChange?.(false);
            }
        };

        fetchData();
    }, [open]);

    const handleToggle = (id: number) => {
        const nextIds = selectedIds.includes(id)
            ? selectedIds.filter((item) => item !== id)
            : [...selectedIds, id];
        onChange(nextIds);
    };

    const tienIchHienThi = useMemo(() => {
        if (tuKhoa.trim()) {
            const keyword = tuKhoa.toLowerCase().trim();
            return danhSachTienIch.filter((ti) =>
                ti.tenTienIch.toLowerCase().includes(keyword)
            );
        }

        const theLoaiHienTai = danhSachTheLoai[tabIndex];
        if (!theLoaiHienTai) return [];

        return danhSachTienIch.filter(
            (ti) => layIdTheLoai(ti) === theLoaiHienTai.id
        );
    }, [tuKhoa, danhSachTheLoai, danhSachTienIch, tabIndex]);

    return (
        <Box>
            <Box sx={{ display: "flex", alignItems: "center", gap: 1, mb: 1.5 }}>
                <WifiOutlinedIcon sx={{ color: "#299653" }} />
                <Typography sx={{ fontWeight: 600, fontSize: 14 }}>
                    Tiện nghi phòng
                </Typography>
                <Box sx={{ flex: 1 }} />
                <Chip
                    label={`Đã chọn: ${selectedIds.length}`}
                    size="small"
                    sx={{
                        bgcolor: "#EAF7EE",
                        color: "#218348",
                        fontWeight: 600,
                        fontSize: 12,
                    }}
                />
            </Box>

            {loading ? (
                <Box sx={{ display: "flex", alignItems: "center", gap: 1, py: 2 }}>
                    <CircularProgress size={18} sx={{ color: "#299653" }} />
                    <Typography sx={{ fontSize: 13 }} color="text.secondary">
                        Đang tải danh sách tiện nghi...
                    </Typography>
                </Box>
            ) : danhSachTheLoai.length === 0 ? (
                <Typography sx={{ fontSize: 13 }} color="text.secondary">
                    Chưa có thể loại tiện nghi nào.
                </Typography>
            ) : (
                <Paper
                    variant="outlined"
                    sx={{
                        borderRadius: 2.5,
                        borderColor: "#E0E8E2",
                        overflow: "hidden",
                    }}
                >
                    {/* Ô tìm kiếm nhanh */}
                    <Box
                        sx={{
                            p: 1.5,
                            bgcolor: "#FAFCFA",
                            borderBottom: "1px solid #E0E8E2",
                        }}
                    >
                        <TextField
                            fullWidth
                            size="small"
                            placeholder="Tìm nhanh tiện nghi (VD: Wifi, Điều hòa, Bồn tắm...)"
                            value={tuKhoa}
                            onChange={(e) => setTuKhoa(e.target.value)}
                            slotProps={{
                                input: {
                                    startAdornment: (
                                        <InputAdornment position="start">
                                            <SearchIcon
                                                fontSize="small"
                                                sx={{ color: "#668573" }}
                                            />
                                        </InputAdornment>
                                    ),
                                },
                            }}
                        />
                    </Box>

                    {/* Tabs Thể Loại Tiện Ích */}
                    {!tuKhoa.trim() && (
                        <Tabs
                            value={tabIndex}
                            onChange={(_, val) => setTabIndex(val)}
                            variant="scrollable"
                            scrollButtons="auto"
                            sx={{
                                borderBottom: "1px solid #E0E8E2",
                                bgcolor: "#F5FBF6",
                                minHeight: 44,
                                "& .MuiTab-root": {
                                    textTransform: "none",
                                    fontSize: 13,
                                    fontWeight: 600,
                                    minHeight: 44,
                                    color: "#52705C",
                                },
                                "& .Mui-selected": {
                                    color: "#218348 !important",
                                },
                                "& .MuiTabs-indicator": {
                                    bgcolor: "#299653",
                                },
                            }}
                        >
                            {danhSachTheLoai.map((tl) => {
                                const soDaChon = danhSachTienIch.filter(
                                    (ti) =>
                                        layIdTheLoai(ti) === tl.id &&
                                        selectedIds.includes(ti.id)
                                ).length;

                                return (
                                    <Tab
                                        key={tl.id}
                                        icon={
                                            tl.hinhAnh ? (
                                                <Avatar
                                                    src={tl.hinhAnh}
                                                    alt={tl.tenTheLoai}
                                                    sx={{ width: 20, height: 20 }}
                                                />
                                            ) : undefined
                                        }
                                        iconPosition="start"
                                        label={
                                            soDaChon > 0
                                                ? `${tl.tenTheLoai} (${soDaChon})`
                                                : tl.tenTheLoai
                                        }
                                    />
                                );
                            })}
                        </Tabs>
                    )}

                    {/* Danh sách tiện ích thuộc thể loại đang chọn */}
                    <Box
                        sx={{
                            p: 1.5,
                            maxHeight: 240,
                            overflowY: "auto",
                            display: "grid",
                            gridTemplateColumns: {
                                xs: "1fr",
                                sm: "repeat(2, 1fr)",
                            },
                            gap: 1,
                        }}
                    >
                        {tienIchHienThi.length === 0 ? (
                            <Typography
                                color="text.secondary"
                                sx={{
                                    gridColumn: "1 / -1",
                                    fontSize: 13,
                                    py: 2,
                                    textAlign: "center",
                                }}
                            >
                                Không có tiện nghi nào trong mục này.
                            </Typography>
                        ) : (
                            tienIchHienThi.map((item) => {
                                const selected = selectedIds.includes(item.id);
                                return (
                                    <Paper
                                        key={item.id}
                                        variant="outlined"
                                        onClick={() => handleToggle(item.id)}
                                        sx={{
                                            p: 1,
                                            cursor: "pointer",
                                            borderRadius: 2,
                                            borderColor: selected
                                                ? "#299653"
                                                : "#E0E8E2",
                                            bgcolor: selected
                                                ? "#F3FAF5"
                                                : "#fff",
                                            display: "flex",
                                            alignItems: "center",
                                            gap: 0.5,
                                            transition: "0.15s",
                                            "&:hover": {
                                                borderColor: "#299653",
                                            },
                                        }}
                                    >
                                        <Checkbox
                                            size="small"
                                            checked={selected}
                                            sx={{
                                                p: 0.5,
                                                color: "#A5B8AA",
                                                "&.Mui-checked": {
                                                    color: "#299653",
                                                },
                                            }}
                                        />
                                        <Box sx={{ flex: 1, minWidth: 0 }}>
                                            <Typography
                                                sx={{
                                                    fontWeight: 600,
                                                    fontSize: 13,
                                                }}
                                                noWrap
                                            >
                                                {item.tenTienIch}
                                            </Typography>
                                            {item.moTa && (
                                                <Typography
                                                    sx={{
                                                        fontSize: 11,
                                                        color: "text.secondary",
                                                    }}
                                                    noWrap
                                                >
                                                    {item.moTa}
                                                </Typography>
                                            )}
                                        </Box>
                                    </Paper>
                                );
                            })
                        )}
                    </Box>
                </Paper>
            )}
        </Box>
    );
}