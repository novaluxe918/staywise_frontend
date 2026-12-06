
import {
    Box,
    Paper,
    Typography,
    Table,
    TableBody,
    TableCell,
    TableContainer,
    TableHead,
    TableRow,
    Chip,
    Button,
} from "@mui/material";

import { Lock, LockOpen } from "lucide-react";

import type { KhuyenMaiPhong } from "../../../../types/khuyenMai";

interface Props {
    danhSach: KhuyenMaiPhong[];
    onKhoa: (km: KhuyenMaiPhong) => void;
    onMoKhoa: (km: KhuyenMaiPhong) => void;
}

const TRANG_THAI: Record<
    string,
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

const dinhDangNgay = (ngay?: string) => {
    if (!ngay) return "—";
    return new Date(ngay).toLocaleDateString("vi-VN");
};

export default function BangKhuyenMai({
    danhSach,
    onKhoa,
    onMoKhoa,
}: Props) {
    return (
        <Paper sx={{ borderRadius: 2, overflow: "hidden" }}>
            <TableContainer sx={{ overflowX: "auto" }}>
                <Table sx={{ minWidth: 1100 }}>
                    <TableHead>
                        <TableRow sx={{ bgcolor: "#f5f7f6" }}>
                            <TableCell sx={{ fontWeight: 700 }}>STT</TableCell>
                            <TableCell sx={{ fontWeight: 700 }}>
                                Tên khuyến mãi
                            </TableCell>
                            <TableCell sx={{ fontWeight: 700 }}>Phòng</TableCell>
                            <TableCell sx={{ fontWeight: 700 }}>
                                Loại giảm
                            </TableCell>
                            <TableCell sx={{ fontWeight: 700 }}>
                                Giá trị giảm
                            </TableCell>
                            <TableCell sx={{ fontWeight: 700 }}>
                                Ngày bắt đầu
                            </TableCell>
                            <TableCell sx={{ fontWeight: 700 }}>
                                Ngày kết thúc
                            </TableCell>
                            <TableCell sx={{ fontWeight: 700 }}>
                                Trạng thái
                            </TableCell>
                            <TableCell align="center" sx={{ fontWeight: 700 }}>
                                Thao tác
                            </TableCell>
                        </TableRow>
                    </TableHead>

                    <TableBody>
                        {danhSach.length === 0 ? (
                            <TableRow>
                                <TableCell colSpan={9}>
                                    <Typography
                                        color="text.secondary"
                                        sx={{ textAlign: "center", py: 4 }}
                                    >
                                        Không tìm thấy khuyến mãi phù hợp.
                                    </Typography>
                                </TableCell>
                            </TableRow>
                        ) : (
                            danhSach.map((km, index) => {
                                const trangThai =
                                    TRANG_THAI[km.trangThaiKhuyenMai] ?? {
                                        label: km.trangThaiKhuyenMai,
                                        color: "default" as const,
                                    };

                                return (
                                    <TableRow key={km.id} hover>
                                        <TableCell>{index + 1}</TableCell>

                                        <TableCell>
                                            <Typography sx={{ fontWeight: 600 }}>
                                                {km.tenKhuyenMai}
                                            </Typography>
                                        </TableCell>

                                        <TableCell>
                                            {km.tenPhong || "—"}
                                        </TableCell>

                                        <TableCell>
                                            {km.loaiGiam === "PHAN_TRAM"
                                                ? "Phần trăm"
                                                : "Số tiền"}
                                        </TableCell>

                                        <TableCell>
                                            <Typography
                                                color="success.main"
                                                sx={{ fontWeight: 600 }}
                                            >
                                                {km.loaiGiam === "PHAN_TRAM"
                                                    ? `${km.giaTriGiam}%`
                                                    : `${Number(km.giaTriGiam).toLocaleString("vi-VN")} VNĐ`}
                                            </Typography>
                                        </TableCell>

                                        <TableCell>
                                            {dinhDangNgay(km.ngayBatDau)}
                                        </TableCell>

                                        <TableCell>
                                            {dinhDangNgay(km.ngayKetThuc)}
                                        </TableCell>

                                        <TableCell>
                                            <Chip
                                                label={trangThai.label}
                                                color={trangThai.color}
                                                size="small"
                                            />
                                        </TableCell>

                                        <TableCell align="center">
                                            {km.trangThaiKhuyenMai === "DANG_HOAT_DONG" && (
                                                <Button
                                                    size="small"
                                                    color="error"
                                                    variant="outlined"
                                                    startIcon={<Lock size={15} />}
                                                    onClick={() => onKhoa(km)}
                                                >
                                                    Khóa
                                                </Button>
                                            )}

                                            {km.trangThaiKhuyenMai === "BI_KHOA" && (
                                                <Button
                                                    size="small"
                                                    color="success"
                                                    variant="outlined"
                                                    startIcon={<LockOpen size={15} />}
                                                    onClick={() => onMoKhoa(km)}
                                                >
                                                    Mở khóa
                                                </Button>
                                            )}

                                            {(
                                                km.trangThaiKhuyenMai === "HET_HAN" ||
                                                km.trangThaiKhuyenMai === "KHONG_HOAT_DONG"
                                            ) && (
                                                <Typography
                                                    variant="body2"
                                                    color="text.secondary"
                                                >
                                                    Không có thao tác
                                                </Typography>
                                            )}
                                        </TableCell>
                                    </TableRow>
                                );
                            })
                        )}
                    </TableBody>
                </Table>
            </TableContainer>
        </Paper>
    );
}
