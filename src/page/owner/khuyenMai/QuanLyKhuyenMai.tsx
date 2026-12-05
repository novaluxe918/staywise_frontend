
import React, { useCallback, useEffect, useState } from "react";
import {
    Box,
    Button,
    Paper,
    Stack,
    Typography,
} from "@mui/material";

import { CirclePlus } from "lucide-react";
import { Tags } from "lucide-react";

import { useHomeStay } from "../../../context/HomeStayContext";
import ModalThemKhuyenMai from "./ModalThemKhuyenMai";
import type { KhuyenMaiPhong } from "../../../types/khuyenMai";
import { getKhuyenMaiByHomeStay, xoaKhuyenMai } from "../../../services/khuyenMaiPhongService";
import TableKhuyenMai from "./TableKhuyenMai";
import Swal from "sweetalert2";
import { toast } from "../../../utils/toast";

export default function QuanLyKhuyenMai() {
    const {
        homeStayDangChon,
        danhSachHomeStay,
        dangTaiHomeStay,
    } = useHomeStay();

    const [open, setOpen] = useState(false);
    const [danhSachKhuyenMai, setDanhSachKhuyenMai] = useState<KhuyenMaiPhong[]>([]);
    const [loading, setLoading] = useState(false);
const [duLieuUpdate, setDuLieuUpdate] = useState<KhuyenMaiPhong | null>();

    const [trang, setTrang] = useState(0);
    const [kichThuoc, setKichThuoc] = useState(5);
    const [tongSoBanGhi, setTongSoBanGhi] = useState(0);

    const fetchKhuyenMai = useCallback(async () => {
        if (typeof homeStayDangChon !== "number") {
            setDanhSachKhuyenMai([]);
            setTongSoBanGhi(0);
            return;
        }

        try {
            setLoading(true);

            const response = await getKhuyenMaiByHomeStay(
                homeStayDangChon,
                trang,
                kichThuoc
            );

            setDanhSachKhuyenMai(response.content);
            setTongSoBanGhi(response.content.length);

        } catch (error) {
            console.error("Lỗi lấy danh sách khuyến mãi:", error);
            setDanhSachKhuyenMai([]);
            setTongSoBanGhi(0);

        } finally {
            setLoading(false);
        }
    }, [homeStayDangChon, trang, kichThuoc]);

    useEffect(() => {
        fetchKhuyenMai();
    }, [fetchKhuyenMai]);

    const handleChangePage = (trangMoi: number) => {
        setTrang(trangMoi);
    };

 
    const handleChangeRowsPerPage = (kichThuocMoi: number) => {
        setKichThuoc(kichThuocMoi);
        setTrang(0);
    };


    const handleClickOpen = () => {
        setDuLieuUpdate(null);
        setOpen(true);
    };

    const handleEdit = (km: KhuyenMaiPhong) => {
        setDuLieuUpdate(km);
        setOpen(true);
    }

    const handleClose = () => {
        setOpen(false);
        setDuLieuUpdate(null);
    };

    const handleSuccess = () => {
        setOpen(false);
        setDuLieuUpdate(null)
        fetchKhuyenMai();
    };
    
    const handleDelete = async (id: number) => {
    const result = await Swal.fire({
        title: "Xác nhận xóa?",
        text: "Bạn có chắc chắn muốn xóa chương trình khuyến mãi này không?",
        icon: "warning",
        showCancelButton: true,
        confirmButtonText: "Xóa",
        cancelButtonText: "Hủy",
        confirmButtonColor: "#d33",
        cancelButtonColor: "#6c757d",
    });

    if (!result.isConfirmed) return;

    try {
        await xoaKhuyenMai(id);

        toast.success("Xóa khuyến mãi thành công!");

        fetchKhuyenMai();
    } catch (error: any) {
        console.error("Lỗi xóa khuyến mãi:", error.response?.data || error);

        toast.error(
            error.response?.data || "Xóa khuyến mãi thất bại!"
        );
    }
};
    return (
        <Box sx={{ p: 3, bgcolor: "#F8FAFC", minHeight: "100vh" }}>

            {/* HEADER */}
            <Stack
                direction="row"
                sx={{
                    mb: 3,
                    justifyContent: "space-between",
                    alignItems: "center",
                }}
            >
                <Box sx={{ display: "flex", alignItems: "center", gap: 1.5 }}>
                    <Tags size={28} color="#15803D" />

                    <Box>
                        <Typography
                            variant="h5"
                            sx={{ fontWeight: 700, color: "#0f172a" }}
                        >
                            Quản lý khuyến mãi
                        </Typography>

                        <Typography
                            color="text.secondary"
                            sx={{ fontSize: 14 }}
                        >
                            Tạo và quản lý các chương trình giảm giá phòng
                        </Typography>
                    </Box>
                </Box>

                <Button
                    variant="contained"
                    startIcon={<CirclePlus size={20} />}
                    onClick={handleClickOpen}
                    disabled={
                        dangTaiHomeStay ||
                        typeof homeStayDangChon !== "number"
                    }
                    sx={{
                        textTransform: "none",
                        bgcolor: "#00695c",
                        fontWeight: 600,
                        borderRadius: "10px",
                        px: 2.5,
                        py: 1,
                        boxShadow: "0 4px 12px rgba(0, 105, 92, 0.25)",
                        "&:hover": {
                            bgcolor: "#004d40",
                        },
                    }}
                >
                    Thêm mới
                </Button>
            </Stack>

            {dangTaiHomeStay ? (
                <Typography color="text.secondary">
                    Đang tải HomeStay...
                </Typography>
            ) : typeof homeStayDangChon !== "number" ? (
                <Box
                    sx={{
                        bgcolor: "#fff",
                        borderRadius: 2,
                        border: "1px solid #e5e7eb",
                        p: 4,
                        textAlign: "center",
                    }}
                >
                    <Typography color="text.secondary">
                        Vui lòng chọn HomeStay để quản lý khuyến mãi.
                    </Typography>
                </Box>
            ) : (
                <TableKhuyenMai
                    danhSachKhuyenMai={danhSachKhuyenMai}
                    loading={loading}
                    trang={trang}
                    kichThuoc={kichThuoc}
                    tongSoBanGhi={tongSoBanGhi}
                    onChangePage={handleChangePage}
                    onChangeRowsPerPage={handleChangeRowsPerPage}
                    onEdit={handleEdit}
                    onDelete={(khuyenMai) => handleDelete(khuyenMai.id)}
                />
            )}

            {typeof homeStayDangChon === "number" && (
                <ModalThemKhuyenMai
                    open={open}
                    onClose={handleClose}
                    maHomeStay={homeStayDangChon}
                    onSuccess={handleSuccess}
                    duLieuUpdate={duLieuUpdate}
                />
            )}
        </Box>
    );
}
