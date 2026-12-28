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
import VisibilityOutlinedIcon from "@mui/icons-material/VisibilityOutlined";
import KingBedOutlinedIcon from "@mui/icons-material/KingBedOutlined";
import PeopleOutlinedIcon from "@mui/icons-material/PeopleOutlined";

import type { Phong } from "../../../types/phong";
import Pagination from "../../../components/common/Pagination";

interface Props {
    danhSachPhong: Phong[];
    loading: boolean;
    trang: number;
    kichThuoc: number;
    tongSoBanGhi: number;
    onChangePage: (trangMoi: number) => void;
    onChangeRowsPerPage: (kichThuocMoi: number) => void;
    onEdit: (phong: Phong) => void;
    onDelete: (phong: Phong) => void;
    onView: (phong: Phong) => void;
}

const TEN_LOAI_PHONG: Record<string, string> = {
    PHONG_DON: "Phòng đơn",
    PHONG_DOI: "Phòng đôi",
    PHONG_GIA_DINH: "Phòng gia đình",
    PHONG_DORM: "Phòng Dorm",
    PHONG_VIP: "Phòng VIP",
    PHONG_STUDIO: "Phòng Studio",
    PHONG_BUNGALOW: "Bungalow",
};

const COLUMNS = [
    "STT",
    "Tên phòng",
    "Loại phòng",
    "Mô tả",
    "Diện tích",
    "Sức chứa",
    "Giường",
    "Tiện nghi",
    "Thao tác",
];

// Helper lấy danh sách tên tiện nghi từ dữ liệu phòng trả về
const layDanhSachTenTienIch = (phong: any): string[] => {
    const list = phong.danhSachTienIch ?? phong.tienIches ?? [];
    return list
        .map((item: any) => (typeof item === "string" ? item : item.tenTienIch))
        .filter(Boolean);
};

export default function TablePhong({
    danhSachPhong,
    loading,
    trang,
    kichThuoc,
    tongSoBanGhi,
    onChangePage,
    onChangeRowsPerPage,
    onEdit,
    onDelete,
    onView
}: Props) {
    const laySoNguoi = (phong: Phong, loaiNguoi: "NGUOI_LON" | "TRE_EM") =>
        phong.danhSachSoNguoi?.find((item) => item.theLoaiNguoi === loaiNguoi)?.soLuong ?? 0;

    const hienThiGiuong = (phong: Phong) => {
        if (!phong.danhSachGiuong?.length) return "Chưa có giường";
        return phong.danhSachGiuong
            .map((giuong) => `${giuong.soLuong} × ${giuong.tenGiuong}`)
            .join(", ");
    };

    return (
        <Box>
            <TableContainer
                component={Paper}
                elevation={0}
                sx={{ border: "1px solid #e5e7eb", borderRadius: 2 }}
            >
                <Table sx={{ minWidth: 1300 }}>
                    <TableHead>
                        <TableRow sx={{ backgroundColor: "#f8fafc" }}>
                            {COLUMNS.map((title) => (
                                <TableCell
                                    key={title}
                                    sx={{ fontWeight: 700, color: "#475569", whiteSpace: "nowrap" }}
                                >
                                    {title}
                                </TableCell>
                            ))}
                        </TableRow>
                    </TableHead>

                    <TableBody>
                        {loading ? (
                            <TableRow>
                                <TableCell colSpan={COLUMNS.length} align="center" sx={{ py: 4 }}>
                                    <CircularProgress size={28} />
                                </TableCell>
                            </TableRow>
                        ) : danhSachPhong.length === 0 ? (
                            <TableRow>
                                <TableCell colSpan={COLUMNS.length} align="center">
                                    <Typography color="text.secondary" sx={{ py: 3 }}>
                                        Chưa có phòng nào
                                    </Typography>
                                </TableCell>
                            </TableRow>
                        ) : (
                            danhSachPhong.map((phong, index) => {
                                const dsTienIch = layDanhSachTenTienIch(phong);
                                const tienIchHienThi = dsTienIch.slice(0, 2);
                                const soTienIchConLai = dsTienIch.length - tienIchHienThi.length;

                                return (
                                    <TableRow key={phong.id} hover>
                                        <TableCell>{trang * kichThuoc + index + 1}</TableCell>

                                        <TableCell>
                                            <Typography sx={{ fontWeight: 600 }}>
                                                {phong.tenPhong}
                                            </Typography>
                                        </TableCell>

                                        <TableCell>
                                            <Chip
                                                label={TEN_LOAI_PHONG[phong.loaiPhong] || phong.loaiPhong}
                                                size="small"
                                                variant="outlined"
                                            />
                                        </TableCell>

                                        <TableCell sx={{ maxWidth: 180 }}>
                                            <Tooltip title={phong.moTa || ""}>
                                                <Typography noWrap color="text.secondary" sx={{ fontSize: 13 }}>
                                                    {phong.moTa || "Chưa có mô tả"}
                                                </Typography>
                                            </Tooltip>
                                        </TableCell>

                                        <TableCell sx={{ whiteSpace: "nowrap" }}>
                                            {phong.dienTich} m²
                                        </TableCell>

                                        <TableCell sx={{ whiteSpace: "nowrap" }}>
                                            <Stack spacing={0.5}>
                                                <Stack direction="row" spacing={0.5} sx={{ alignItems: "center" }}>
                                                    <PeopleOutlinedIcon fontSize="small" color="action" />
                                                    <Typography sx={{ fontSize: 13 }}>
                                                        {laySoNguoi(phong, "NGUOI_LON")} người lớn
                                                    </Typography>
                                                </Stack>
                                                <Typography sx={{ fontSize: 13 }} color="text.secondary">
                                                    {laySoNguoi(phong, "TRE_EM")} trẻ em
                                                </Typography>
                                            </Stack>
                                        </TableCell>

                                        <TableCell sx={{ maxWidth: 190 }}>
                                            <Tooltip title={hienThiGiuong(phong)}>
                                                <Stack direction="row" spacing={0.5} sx={{ alignItems: "center" }}>
                                                    <KingBedOutlinedIcon fontSize="small" color="action" />
                                                    <Typography noWrap sx={{ fontSize: 13 }}>
                                                        {hienThiGiuong(phong)}
                                                    </Typography>
                                                </Stack>
                                            </Tooltip>
                                        </TableCell>

                                        {/* CỘT TIỆN NGHI */}
                                        <TableCell sx={{ maxWidth: 230 }}>
                                            {dsTienIch.length === 0 ? (
                                                <Typography sx={{ fontSize: 13 }} color="text.secondary">
                                                    Chưa có tiện nghi
                                                </Typography>
                                            ) : (
                                                <Tooltip title={dsTienIch.join(", ")}>
                                                    <Stack direction="row" spacing={0.5} useFlexGap sx={{ flexWrap: "wrap" }}>
                                                        {tienIchHienThi.map((ten, i) => (
                                                            <Chip
                                                                key={i}
                                                                label={ten}
                                                                size="small"
                                                                sx={{
                                                                    bgcolor: "#EAF7EE",
                                                                    color: "#218348",
                                                                    fontWeight: 500,
                                                                    fontSize: 12,
                                                                }}
                                                            />
                                                        ))}
                                                        {soTienIchConLai > 0 && (
                                                            <Chip
                                                                label={`+${soTienIchConLai}`}
                                                                size="small"
                                                                variant="outlined"
                                                                sx={{
                                                                    borderColor: "#299653",
                                                                    color: "#218348",
                                                                    fontWeight: 600,
                                                                    fontSize: 12,
                                                                }}
                                                            />
                                                        )}
                                                    </Stack>
                                                </Tooltip>
                                            )}
                                        </TableCell>

                                        <TableCell>
                                            <Stack direction="row" spacing={0.5}>
                                                <Tooltip title="Xem chi tiết">
                                                    <IconButton
                                                        size="small"
                                                        color="info"
                                                        onClick={() => onView(phong)}
                                                    >
                                                        <VisibilityOutlinedIcon fontSize="small" />
                                                    </IconButton>
                                                </Tooltip>
                                                <Tooltip title="Chỉnh sửa">
                                                    <IconButton
                                                        size="small"
                                                        color="primary"
                                                        onClick={() => onEdit(phong)}
                                                    >
                                                        <EditOutlinedIcon fontSize="small" />
                                                    </IconButton>
                                                </Tooltip>
                                                <Tooltip title="Xóa phòng">
                                                    <IconButton
                                                        size="small"
                                                        color="error"
                                                        onClick={() => onDelete(phong)}
                                                    >
                                                        <DeleteOutlineOutlinedIcon fontSize="small" />
                                                    </IconButton>
                                                </Tooltip>
                                            </Stack>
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
                    tenBanGhi="phòng"
                />
            </Box>
        </Box>
    );
}