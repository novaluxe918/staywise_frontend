
import React from "react";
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
    Chip,
    IconButton,
    Tooltip,
    Stack,
    CircularProgress,
} from "@mui/material";

import EditOutlinedIcon from "@mui/icons-material/EditOutlined";
import DeleteOutlineOutlinedIcon from "@mui/icons-material/DeleteOutlineOutlined";

import type {
    KhuyenMaiPhong,
    TrangThaiKhuyenMai,
} from "../../../types/khuyenMai";

import Pagination from "../../../components/common/Pagination";

interface Props {
    danhSachKhuyenMai: KhuyenMaiPhong[];
    loading: boolean;
    trang: number;
    kichThuoc: number;
    tongSoBanGhi: number;
    onChangePage: (trangMoi: number) => void;
    onChangeRowsPerPage: (kichThuocMoi: number) => void;
    onEdit: (khuyenMai: KhuyenMaiPhong) => void;
    onDelete: (khuyenMai: KhuyenMaiPhong) => void;
}

const COLUMNS = [
    "STT",
    "Tên chương trình",
    "Phòng áp dụng",
    "Mức giảm",
    "Thời gian áp dụng",
    "Trạng thái",
    "Thao tác",
];

const TRANG_THAI: Record<
    Exclude<TrangThaiKhuyenMai, "DA_XOA">,
    {
        label: string;
        color: "success" | "default" | "warning" | "error";
    }
> = {
    DANG_HOAT_DONG: {
        label: "Đang hoạt động",
        color: "success",
    },
    KHONG_HOAT_DONG: {
        label: "Không hoạt động",
        color: "default",
    },
    HET_HAN: {
        label: "Hết hạn",
        color: "warning",
    },
    BI_KHOA: {
        label: "Bị khóa",
        color: "error",
    },
};

const dinhDangNgay = (ngay: string) => {
    if (!ngay) return "—";

    return new Date(ngay).toLocaleString("vi-VN", {
        day: "2-digit",
        month: "2-digit",
        year: "numeric",
        hour: "2-digit",
        minute: "2-digit",
    });
};

const dinhDangGiamGia = (km: KhuyenMaiPhong) => {
    if (km.loaiGiam === "PHAN_TRAM") {
        return `${km.giaTriGiam}%`;
    }

    return `${Number(km.giaTriGiam).toLocaleString("vi-VN")} ₫`;
};

export default function TableKhuyenMai({
    danhSachKhuyenMai,
    loading,
    trang,
    kichThuoc,
    tongSoBanGhi,
    onChangePage,
    onChangeRowsPerPage,
    onEdit,
    onDelete,
}: Props) {
    return (
        <Box>
            <TableContainer
                component={Paper}
                elevation={0}
                sx={{
                    border: "1px solid #e5e7eb",
                    borderRadius: 2,
                }}
            >
                <Table sx={{ minWidth: 1100 }}>
                    <TableHead>
                        <TableRow sx={{ backgroundColor: "#f8fafc" }}>
                            {COLUMNS.map((title) => (
                                <TableCell
                                    key={title}
                                    sx={{
                                        fontWeight: 700,
                                        color: "#475569",
                                        whiteSpace: "nowrap",
                                    }}
                                >
                                    {title}
                                </TableCell>
                            ))}
                        </TableRow>
                    </TableHead>

                    <TableBody>
                        {loading ? (
                            <TableRow>
                                <TableCell
                                    colSpan={COLUMNS.length}
                                    align="center"
                                    sx={{ py: 4 }}
                                >
                                    <CircularProgress size={28} />
                                </TableCell>
                            </TableRow>
                        ) : danhSachKhuyenMai.length === 0 ? (
                            <TableRow>
                                <TableCell
                                    colSpan={COLUMNS.length}
                                    align="center"
                                >
                                    <Typography
                                        color="text.secondary"
                                        sx={{ py: 3 }}
                                    >
                                        Chưa có chương trình khuyến mãi nào
                                    </Typography>
                                </TableCell>
                            </TableRow>
                        ) : (
                            danhSachKhuyenMai.map((km, index) => {
                                const trangThai =
                                    km.trangThaiKhuyenMai === "DA_XOA"
                                        ? undefined
                                        : TRANG_THAI[km.trangThaiKhuyenMai];

                                return (
                                    <TableRow key={km.id} hover>
                                        <TableCell>
                                            {trang * kichThuoc + index + 1}
                                        </TableCell>

                                        <TableCell>
                                            <Typography sx={{ fontWeight: 600 }}>
                                                {km.tenKhuyenMai}
                                            </Typography>
                                        </TableCell>

                                        <TableCell>
                                            <Typography sx={{ fontWeight: 500 }}>
                                                {km.tenPhong}
                                            </Typography>
                                            <Typography
                                                color="text.secondary"
                                                sx={{ fontSize: 12 }}
                                            >
                                                Mã phòng: {km.maPhong}
                                            </Typography>
                                        </TableCell>

                                        <TableCell>
                                            <Chip
                                                label={dinhDangGiamGia(km)}
                                                size="small"
                                                sx={{
                                                    bgcolor: "#EAF7EE",
                                                    color: "#218348",
                                                    fontWeight: 600,
                                                }}
                                            />
                                        </TableCell>

                                        <TableCell>
                                            <Stack spacing={0.5}>
                                                <Typography sx={{ fontSize: 13 }}>
                                                    Từ: {dinhDangNgay(km.ngayBatDau)}
                                                </Typography>

                                                <Typography
                                                    sx={{ fontSize: 13 }}
                                                    color="text.secondary"
                                                >
                                                    Đến: {dinhDangNgay(km.ngayKetThuc)}
                                                </Typography>
                                            </Stack>
                                        </TableCell>

                                        <TableCell>
                                            {trangThai && (
                                                <Chip
                                                    label={trangThai.label}
                                                    color={trangThai.color}
                                                    size="small"
                                                    variant="outlined"
                                                />
                                            )}
                                        </TableCell>

                                        <TableCell>
                                            {km.trangThaiKhuyenMai === "BI_KHOA" ? (
                                                <Typography
                                                    variant="caption"
                                                    color="error"
                                                    sx={{ fontWeight: 600 }}
                                                >
                                                    Đã bị khóa
                                                </Typography>
                                            ) : (
                                                <Stack direction="row" spacing={0.5}>
                                                    <Tooltip title="Chỉnh sửa">
                                                        <IconButton
                                                            size="small"
                                                            color="primary"
                                                            onClick={() => onEdit(km)}
                                                        >
                                                            <EditOutlinedIcon fontSize="small" />
                                                        </IconButton>
                                                    </Tooltip>

                                                    <Tooltip title="Xóa khuyến mãi">
                                                        <IconButton
                                                            size="small"
                                                            color="error"
                                                            onClick={() => onDelete(km)}
                                                        >
                                                            <DeleteOutlineOutlinedIcon fontSize="small" />
                                                        </IconButton>
                                                    </Tooltip>
                                                </Stack>
                                            )}
                                        </TableCell>
                                    </TableRow>
                                );
                            })
                        )}
                    </TableBody>
                </Table>
            </TableContainer>

            <Box sx={{ mt: 2 }}>
                <Pagination
                    trang={trang}
                    kichThuoc={kichThuoc}
                    tongSoBanGhi={tongSoBanGhi}
                    onChangePage={onChangePage}
                    onChangeRowsPerPage={onChangeRowsPerPage}
                    tenBanGhi="khuyến mãi"
                />
            </Box>
        </Box>
    );
}
