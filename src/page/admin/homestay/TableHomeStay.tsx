import React, { useEffect, useState } from "react";
import {
    Box,
    Paper,
    Table,
    TableBody,
    TableCell,
    TableContainer,
    TableHead,
    TableRow,
    Typography,
    Stack,
    IconButton,
    Tooltip,
    Chip,
    CircularProgress,
    TextField,
    InputAdornment,
} from "@mui/material";
import {
    CheckCircleOutlineOutlined,
    CloseRounded,
    DeleteOutlineOutlined,
    LocationOnOutlined,
    PauseCircleOutlineOutlined,
    PersonOutlineOutlined,
    PlayCircleOutlineOutlined,
    SearchRounded,
    VisibilityOutlined as VisibilityOutlinedIcon,
} from "@mui/icons-material";

import type { PageResponse } from "../../../services/api";
import type { HomeStay } from "../../../types/homestay";
import { getDanhSachHomeStay } from "../../../services/homestayService";
import Pagination from "../../../components/common/Pagination";

const TRANG_THAI_MAP: Record<string, { label: string; color: string; bg: string; border: string; dot: string }> = {
    CHO_DUYET: { label: "Chờ duyệt", color: "#d97706", bg: "#fef3c7", border: "#fde68a", dot: "#f59e0b" },
    DA_DUYET: { label: "Đã duyệt", color: "#059669", bg: "#d1fae5", border: "#a7f3d0", dot: "#10b981" },
    TU_CHOI: { label: "Từ chối", color: "#dc2626", bg: "#fee2e2", border: "#fecaca", dot: "#ef4444" },
    TAM_NGUNG: { label: "Tạm ngưng", color: "#d97706", bg: "#ffedd5", border: "#fed7aa", dot: "#f97316" },
    DONG_CUA: { label: "Đóng cửa", color: "#475569", bg: "#f1f5f9", border: "#e2e8f0", dot: "#64748b" },
    DA_XOA: { label: "Đã xóa", color: "#dc2626", bg: "#fee2e2", border: "#fecaca", dot: "#ef4444" },
};

const getTrangThaiHomeStayInfo = (trangThai?: string) =>
    TRANG_THAI_MAP[trangThai ?? ""] ?? {
        label: "Không xác định",
        color: "#64748b",
        bg: "#f1f5f9",
        border: "#e2e8f0",
        dot: "#94a3b8",
    };

const ACTION_BTN_SX = {
    borderRadius: "8px",
    border: "1px solid",
    transition: "all 0.2s",
    "&:hover": { transform: "scale(1.05)" },
};

const DanhSachTooltip = ({ danhSach, tieuDe }: { danhSach: string[]; tieuDe: string }) => {
    if (!danhSach || danhSach.length === 0) {
        return (
            <Typography sx={{ fontSize: 12, fontStyle: "italic" }} color="text.disabled">
                Chưa có
            </Typography>
        );
    }

    return (
        <Tooltip
            arrow
            placement="top"
            slotProps={{
                tooltip: { sx: { bgcolor: "#1e293b", borderRadius: 2, p: 1.5, boxShadow: "0 10px 15px -3px rgba(0, 0, 0, 0.1)" } },
                arrow: { sx: { color: "#1e293b" } },
            }}
            title={
                <Box>
                    <Typography sx={{ fontWeight: 700, fontSize: 12, mb: 1, color: "#f8fafc" }}>
                        Danh sách {tieuDe.toLowerCase()} ({danhSach.length})
                    </Typography>
                    <Box sx={{ display: "flex", flexWrap: "wrap", gap: 0.6, maxWidth: 260 }}>
                        {danhSach.map((item, index) => (
                            <Chip
                                key={`${item}-${index}`}
                                label={item}
                                size="small"
                                sx={{
                                    bgcolor: "rgba(59, 130, 246, 0.2)",
                                    color: "#93c5fd",
                                    border: "1px solid rgba(59, 130, 246, 0.3)",
                                    fontSize: 11,
                                    height: 22,
                                }}
                            />
                        ))}
                    </Box>
                </Box>
            }
        >
            <Chip
                label={`${danhSach.length} ${tieuDe.toLowerCase()}`}
                size="small"
                sx={{
                    cursor: "pointer",
                    bgcolor: "#eff6ff",
                    color: "#2563eb",
                    border: "1px solid #dbeafe",
                    fontWeight: 600,
                    fontSize: 11.5,
                    transition: "all 0.2s",
                    "&:hover": { bgcolor: "#dbeafe", transform: "translateY(-1px)" },
                }}
            />
        </Tooltip>
    );
};

interface Props {
    reloadTrigger: number;
    handleXetDuyet: (item: HomeStay) => void;
    handleXemChiTiet: (item: HomeStay) => void;
    handleTamNgung: (item: HomeStay) => void;
    handleMoModalXoa: (item: HomeStay) => void;
}

function TableHomeStay({
    handleXetDuyet,
    reloadTrigger,
    handleXemChiTiet,
    handleTamNgung,
    handleMoModalXoa,
}: Props) {
    const [dataPage, setDataPage] = useState<PageResponse<HomeStay> | null>(null);
    const [loading, setLoading] = useState(false);
    const [tuKhoa, setTuKhoa] = useState("");
    const [page, setPage] = useState(0);
    const [rowsPerPage, setRowsPerPage] = useState(5);

    useEffect(() => {
        const fetchHomeStay = async () => {
            try {
                setLoading(true);
                const data = await getDanhSachHomeStay(tuKhoa, page, rowsPerPage);
                setDataPage(data);
            } catch (error) {
                console.error("Lỗi lấy danh sách HomeStay:", error);
            } finally {
                setLoading(false);
            }
        };
        fetchHomeStay();
    }, [tuKhoa, page, rowsPerPage, reloadTrigger]);

    const handleChangeRowsPerPage = (kichThuocMoi: number) => {
        setRowsPerPage(kichThuocMoi);
        setPage(0);
    };

    return (
        <Box sx={{ width: "100%" }}>
            {/* Thanh công cụ Tìm kiếm */}
            <Paper
                elevation={0}
                sx={{
                    p: 2,
                    mb: 2.5,
                    borderRadius: 3,
                    border: "1px solid #e2e8f0",
                    bgcolor: "#ffffff",
                    boxShadow: "0 1px 3px 0 rgba(0, 0, 0, 0.03)",
                    display: "flex",
                    flexWrap: "wrap",
                    alignItems: "center",
                    justifyContent: "space-between",
                    gap: 2,
                }}
            >
                <TextField
                    size="small"
                    placeholder="Tìm kiếm theo tên HomeStay..."
                    value={tuKhoa}
                    onChange={(e) => {
                        setTuKhoa(e.target.value);
                        setPage(0);
                    }}
                    sx={{
                        width: { xs: "100%", sm: 380 },
                        "& .MuiOutlinedInput-root": {
                            borderRadius: 2.5,
                            bgcolor: "#f8fafc",
                            fontSize: 13.5,
                            transition: "all 0.2s",
                            "& fieldset": { borderColor: "#e2e8f0" },
                            "&:hover fieldset": { borderColor: "#cbd5e1" },
                            "&.Mui-focused": { bgcolor: "#ffffff", boxShadow: "0 0 0 3px rgba(59, 130, 246, 0.1)" },
                        },
                    }}
                    slotProps={{
                        input: {
                            startAdornment: (
                                <InputAdornment position="start">
                                    <SearchRounded sx={{ fontSize: 20, color: "#94a3b8" }} />
                                </InputAdornment>
                            ),
                            endAdornment: tuKhoa ? (
                                <InputAdornment position="end">
                                    <Tooltip title="Xóa tìm kiếm">
                                        <IconButton
                                            size="small"
                                            onClick={() => {
                                                setTuKhoa("");
                                                setPage(0);
                                            }}
                                            sx={{ color: "#94a3b8", "&:hover": { color: "#475569" } }}
                                        >
                                            <CloseRounded sx={{ fontSize: 18 }} />
                                        </IconButton>
                                    </Tooltip>
                                </InputAdornment>
                            ) : null,
                        },
                    }}
                />

                <Typography sx={{ fontSize: 13, color: "#64748b", fontWeight: 500 }}>
                    Tổng cộng:{" "}
                    <Box component="span" sx={{ fontWeight: 700, color: "#0f172a" }}>
                        {dataPage?.page?.totalElements ?? 0}
                    </Box>{" "}
                    HomeStay
                </Typography>
            </Paper>

            {/* Bảng dữ liệu */}
            <TableContainer
                component={Paper}
                elevation={0}
                sx={{
                    border: "1px solid #e2e8f0",
                    borderRadius: 3,
                    bgcolor: "#ffffff",
                    boxShadow: "0 4px 6px -1px rgba(0, 0, 0, 0.03), 0 2px 4px -2px rgba(0, 0, 0, 0.03)",
                    overflow: "hidden",
                }}
            >
                <Box sx={{ overflowX: "auto" }}>
                    <Table sx={{ minWidth: 1150 }}>
                        <TableHead>
                            <TableRow
                                sx={{
                                    backgroundColor: "#f8fafc",
                                    "& th": {
                                        fontSize: 11.5,
                                        fontWeight: 700,
                                        letterSpacing: "0.04em",
                                        color: "#475569",
                                        py: 1.8,
                                        whiteSpace: "nowrap",
                                        borderBottom: "1px solid #e2e8f0",
                                    },
                                }}
                            >
                                <TableCell align="center" sx={{ width: 60 }}>STT</TableCell>
                                <TableCell sx={{ minWidth: 220 }}>HOMESTAY</TableCell>
                                <TableCell sx={{ minWidth: 160 }}>CHỦ HOMESTAY</TableCell>
                                <TableCell sx={{ minWidth: 220 }}>MÔ TẢ</TableCell>
                                <TableCell sx={{ minWidth: 190 }}>ĐỊA CHỈ</TableCell>
                                <TableCell align="center">TIỆN ÍCH</TableCell>
                                <TableCell align="center">DỊCH VỤ</TableCell>
                                <TableCell align="center">TRẠNG THÁI</TableCell>
                                <TableCell align="right" sx={{ pr: 3 }}>THAO TÁC</TableCell>
                            </TableRow>
                        </TableHead>

                        <TableBody
                            sx={{
                                "& tr": {
                                    transition: "background-color 0.15s ease",
                                    "&:hover": { backgroundColor: "#f8fafc" },
                                    "& td": { borderBottom: "1px solid #f1f5f9", py: 1.75, fontSize: 13.5, color: "#334155" },
                                },
                            }}
                        >
                            {loading ? (
                                <TableRow>
                                    <TableCell colSpan={9} align="center" sx={{ py: 8 }}>
                                        <Stack spacing={1.5} sx={{ alignItems: "center" }}>
                                            <CircularProgress size={32} thickness={4} sx={{ color: "#3b82f6" }} />
                                            <Typography sx={{ fontSize: 13, color: "#64748b" }}>
                                                Đang tải dữ liệu HomeStay...
                                            </Typography>
                                        </Stack>
                                    </TableCell>
                                </TableRow>
                            ) : dataPage?.content && dataPage.content.length > 0 ? (
                                dataPage.content.map((item, index) => {
                                    const trangThai = getTrangThaiHomeStayInfo(item.trangThaiHomeStay);

                                    return (
                                        <TableRow key={item.id}>
                                            <TableCell align="center">
                                                <Typography sx={{ fontWeight: 600, fontSize: 13, color: "#64748b" }}>
                                                    {page * rowsPerPage + index + 1}
                                                </Typography>
                                            </TableCell>

                                            <TableCell>
                                                <Typography sx={{ fontWeight: 700, fontSize: 13.5, color: "#0f172a", lineHeight: 1.4 }}>
                                                    {item.tenHomeStay}
                                                </Typography>
                                            </TableCell>

                                            <TableCell>
                                                <Stack direction="row" spacing={0.8} sx={{ alignItems: "center" }}>
                                                    <PersonOutlineOutlined sx={{ fontSize: 16, color: "#94a3b8" }} />
                                                    <Typography sx={{ fontSize: 13, fontWeight: 500, color: item.tenChuHomeStay ? "#334155" : "#94a3b8" }}>
                                                        {item.tenChuHomeStay || "Chưa cập nhật"}
                                                    </Typography>
                                                </Stack>
                                            </TableCell>

                                            <TableCell>
                                                <Tooltip title={item.moTa || ""} arrow placement="top">
                                                    <Typography
                                                        sx={{
                                                            maxWidth: 220,
                                                            overflow: "hidden",
                                                            textOverflow: "ellipsis",
                                                            display: "-webkit-box",
                                                            WebkitLineClamp: 2,
                                                            WebkitBoxOrient: "vertical",
                                                            fontSize: 12.5,
                                                            lineHeight: 1.5,
                                                            color: item.moTa ? "#475569" : "#94a3b8",
                                                            cursor: item.moTa ? "pointer" : "default",
                                                        }}
                                                    >
                                                        {item.moTa || "Chưa có mô tả"}
                                                    </Typography>
                                                </Tooltip>
                                            </TableCell>

                                            <TableCell>
                                                <Stack direction="row" spacing={0.8} sx={{ alignItems: "flex-start" }}>
                                                    <LocationOnOutlined sx={{ fontSize: 16, color: "#ef4444", mt: 0.2 }} />
                                                    <Box>
                                                        <Typography sx={{ fontSize: 13, fontWeight: 600, color: "#1e293b" }}>{item.tinhThanh}</Typography>
                                                        <Typography sx={{ fontSize: 12, color: "#64748b" }}>{item.phuongXa}</Typography>
                                                    </Box>
                                                </Stack>
                                            </TableCell>

                                            <TableCell align="center">
                                                <DanhSachTooltip danhSach={item.tienIchHienThi} tieuDe="Tiện ích" />
                                            </TableCell>

                                            <TableCell align="center">
                                                <DanhSachTooltip danhSach={item.dichVuHienThi} tieuDe="Dịch vụ" />
                                            </TableCell>

                                            <TableCell align="center">
                                                <Chip
                                                    size="small"
                                                    label={
                                                        <Box sx={{ display: "flex", alignItems: "center", gap: 0.8 }}>
                                                            <Box sx={{ width: 6, height: 6, borderRadius: "50%", bgcolor: trangThai.dot }} />
                                                            <span>{trangThai.label}</span>
                                                        </Box>
                                                    }
                                                    sx={{
                                                        color: trangThai.color,
                                                        backgroundColor: trangThai.bg,
                                                        border: `1px solid ${trangThai.border}`,
                                                        fontWeight: 600,
                                                        fontSize: 12,
                                                        borderRadius: "8px",
                                                        height: 26,
                                                    }}
                                                />
                                            </TableCell>

                                            <TableCell align="right" sx={{ pr: 2.5 }}>
                                                <Stack direction="row" spacing={0.8} sx={{ justifyContent: "flex-end" }}>
                                                    <Tooltip title="Xem chi tiết HomeStay">
                                                        <IconButton
                                                            color="primary"
                                                            size="small"
                                                            onClick={() => handleXemChiTiet(item)}
                                                            sx={{ bgcolor: "#eff6ff", "&:hover": { bgcolor: "#dbeafe" } }}
                                                        >
                                                            <VisibilityOutlinedIcon fontSize="small" />
                                                        </IconButton>
                                                    </Tooltip>

                                                    {item.trangThaiHomeStay === "CHO_DUYET" && (
                                                        <Tooltip title="Xét duyệt HomeStay" arrow>
                                                            <IconButton
                                                                size="small"
                                                                onClick={() => handleXetDuyet(item)}
                                                                sx={{ ...ACTION_BTN_SX, color: "#059669", bgcolor: "#ecfdf5", borderColor: "#d1fae5", "&:hover": { bgcolor: "#d1fae5", transform: "scale(1.05)" } }}
                                                            >
                                                                <CheckCircleOutlineOutlined fontSize="small" />
                                                            </IconButton>
                                                        </Tooltip>
                                                    )}

                                                    {item.trangThaiHomeStay === "DA_DUYET" && (
                                                        <Tooltip title="Tạm ngưng kinh doanh" arrow>
                                                            <IconButton
                                                                size="small"
                                                                onClick={() => handleTamNgung(item)}
                                                                sx={{ ...ACTION_BTN_SX, color: "#d97706", bgcolor: "#fffbeb", borderColor: "#fef3c7", "&:hover": { bgcolor: "#fef3c7", transform: "scale(1.05)" } }}
                                                            >
                                                                <PauseCircleOutlineOutlined fontSize="small" />
                                                            </IconButton>
                                                        </Tooltip>
                                                    )}

                                                    {item.trangThaiHomeStay === "TAM_NGUNG" && (
                                                        <Tooltip title="Mở lại kinh doanh" arrow>
                                                            <IconButton
                                                                size="small"
                                                                // onClick={() => handleMoLai(item)}
                                                                sx={{ ...ACTION_BTN_SX, color: "#059669", bgcolor: "#ecfdf5", borderColor: "#d1fae5", "&:hover": { bgcolor: "#d1fae5", transform: "scale(1.05)" } }}
                                                            >
                                                                <PlayCircleOutlineOutlined fontSize="small" />
                                                            </IconButton>
                                                        </Tooltip>
                                                    )}

                                                    <Tooltip title="Xóa HomeStay" arrow>
                                                        <IconButton
                                                            size="small"
                                                            onClick={() => handleMoModalXoa(item)}
                                                            sx={{ ...ACTION_BTN_SX, color: "#dc2626", bgcolor: "#fef2f2", borderColor: "#fee2e2", "&:hover": { bgcolor: "#fee2e2", transform: "scale(1.05)" } }}
                                                        >
                                                            <DeleteOutlineOutlined fontSize="small" />
                                                        </IconButton>
                                                    </Tooltip>
                                                </Stack>
                                            </TableCell>
                                        </TableRow>
                                    );
                                })
                            ) : (
                                <TableRow>
                                    <TableCell colSpan={9} align="center" sx={{ py: 6 }}>
                                        <Typography sx={{ fontSize: 13.5, color: "#64748b" }}>
                                            Không có dữ liệu HomeStay nào
                                        </Typography>
                                    </TableCell>
                                </TableRow>
                            )}
                        </TableBody>
                    </Table>
                </Box>

                {dataPage?.page && dataPage.page.totalElements > 0 && (
                    <Pagination
                        trang={page}
                        kichThuoc={rowsPerPage}
                        tongSoBanGhi={dataPage.page.totalElements}
                        onChangePage={setPage}
                        onChangeRowsPerPage={handleChangeRowsPerPage}
                        tenBanGhi="HomeStay"
                    />
                )}
            </TableContainer>
        </Box>
    );
}

export default TableHomeStay;
