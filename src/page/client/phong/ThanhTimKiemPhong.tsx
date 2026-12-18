import React, { useEffect, useState } from "react";
import { Paper, Stack, TextField, Button, InputAdornment } from "@mui/material";
import { Calendar, Users, Search } from "lucide-react";
import type { ThongTinTimKiemPhong } from "../../../types/phong";

const layNgayHomNay = () => new Date().toISOString().split("T")[0];

const congThemMotNgay = (ngay: string) => {
    const d = new Date(`${ngay}T00:00:00`);
    d.setDate(d.getDate() + 1);
    return d.toISOString().split("T")[0];
};

interface ThanhTimKiemPhongProps {
    giaTriBanDau: ThongTinTimKiemPhong;
    onTimKiem: (giaTriMoi: ThongTinTimKiemPhong) => void;
    loading?: boolean;
}

export default function ThanhTimKiemPhong({
    giaTriBanDau,
    onTimKiem,
    loading = false,
}: ThanhTimKiemPhongProps) {
    const homNay = layNgayHomNay();

    const [checkIn, setCheckIn] = useState(giaTriBanDau.checkIn || homNay);
    const [checkOut, setCheckOut] = useState(
        giaTriBanDau.checkOut || congThemMotNgay(homNay)
    );
    const [nguoiLon, setNguoiLon] = useState(giaTriBanDau.nguoiLon);
    const [treEm, setTreEm] = useState(giaTriBanDau.treEm);

    useEffect(() => {
        setCheckIn(giaTriBanDau.checkIn);
        setCheckOut(giaTriBanDau.checkOut);
        setNguoiLon(giaTriBanDau.nguoiLon);
        setTreEm(giaTriBanDau.treEm);
    }, [
        giaTriBanDau.checkIn,
        giaTriBanDau.checkOut,
        giaTriBanDau.nguoiLon,
        giaTriBanDau.treEm,
    ]);

    const handleChangeCheckIn = (ngayNhanMoi: string) => {
        setCheckIn(ngayNhanMoi);
        if (ngayNhanMoi && checkOut <= ngayNhanMoi) {
            setCheckOut(congThemMotNgay(ngayNhanMoi));
        }
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        onTimKiem({ checkIn, checkOut, nguoiLon, treEm });
    };

    return (
        <Paper
            component="form"
            onSubmit={handleSubmit}
            elevation={0}
            sx={{
                p: 1.5,
                mb: 3.5,
                borderRadius: 3,
                border: "1.5px solid #CBD5E1",
                bgcolor: "#FFFFFF",
                boxShadow: "0 4px 20px -2px rgba(15, 23, 42, 0.05)",
            }}
        >
            <Stack
                direction={{ xs: "column", md: "row" }}
                spacing={1.5}
                sx={{ alignItems: "stretch" }}
            >
                <TextField
                    label="Ngày nhận phòng"
                    type="date"
                    size="small"
                    fullWidth
                    value={checkIn}
                    onChange={(e) => handleChangeCheckIn(e.target.value)}
                    slotProps={{
                        htmlInput: { min: homNay },
                        inputLabel: { shrink: true },
                        input: {
                            startAdornment: (
                                <InputAdornment position="start">
                                    <Calendar size={17} color="#0d9488" />
                                </InputAdornment>
                            ),
                        },
                    }}
                />

                <TextField
                    label="Ngày trả phòng"
                    type="date"
                    size="small"
                    fullWidth
                    value={checkOut}
                    onChange={(e) => setCheckOut(e.target.value)}
                    slotProps={{
                        htmlInput: {
                            min: checkIn
                                ? congThemMotNgay(checkIn)
                                : congThemMotNgay(homNay),
                        },
                        inputLabel: { shrink: true },
                        input: {
                            startAdornment: (
                                <InputAdornment position="start">
                                    <Calendar size={17} color="#0d9488" />
                                </InputAdornment>
                            ),
                        },
                    }}
                />

                <TextField
                    label="Người lớn"
                    type="number"
                    size="small"
                    sx={{ minWidth: { md: 150 } }}
                    value={nguoiLon}
                    onChange={(e) => setNguoiLon(Math.max(1, Number(e.target.value)))}
                    slotProps={{
                        htmlInput: { min: 1 },
                        input: {
                            startAdornment: (
                                <InputAdornment position="start">
                                    <Users size={17} color="#0d9488" />
                                </InputAdornment>
                            ),
                        },
                    }}
                />

                <TextField
                    label="Trẻ em"
                    type="number"
                    size="small"
                    sx={{ minWidth: { md: 140 } }}
                    value={treEm}
                    onChange={(e) => setTreEm(Math.max(0, Number(e.target.value)))}
                    slotProps={{ htmlInput: { min: 0 } }}
                />

                <Button
                    type="submit"
                    variant="contained"
                    disabled={loading}
                    startIcon={<Search size={18} />}
                    sx={{
                        px: 3.5,
                        borderRadius: 2,
                        fontWeight: 700,
                        textTransform: "none",
                        whiteSpace: "nowrap",
                        bgcolor: "#00695c",
                        "&:hover": { bgcolor: "#004d40" },
                    }}
                >
                    Tìm kiếm
                </Button>
            </Stack>
        </Paper>
    );
}
