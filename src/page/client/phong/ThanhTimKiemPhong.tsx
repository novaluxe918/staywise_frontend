import React, { useEffect, useState } from "react";
import { Paper, Stack, TextField, Button, InputAdornment } from "@mui/material";
import { Calendar, Users, Search } from "lucide-react";
import type { ThongTinTimKiemPhong } from "../../../types/phong";

const dinhDangLocalDate = (d: Date) => {
    const nam = d.getFullYear();
    const thang = String(d.getMonth() + 1).padStart(2, "0");
    const ngay = String(d.getDate()).padStart(2, "0");
    return `${nam}-${thang}-${ngay}`;
};

const layNgayHomNay = () => dinhDangLocalDate(new Date());

const congThemMotNgay = (ngay: string) => {
    const d = new Date(`${ngay}T00:00:00`);
    d.setDate(d.getDate() + 1);
    return dinhDangLocalDate(d);
};

interface LoiNgay {
    checkIn?: string;
    checkOut?: string;
}

interface ThanhTimKiemPhongProps {
    giaTriBanDau: ThongTinTimKiemPhong;
    onTimKiem: (giaTriMoi: ThongTinTimKiemPhong) => void;
    onChangeNgay?: (checkIn: string, checkOut: string) => void;
    loading?: boolean;
    triggerValidate?: number;
}

export default function ThanhTimKiemPhong({
    giaTriBanDau,
    onTimKiem,
    onChangeNgay,
    loading = false,
    triggerValidate = 0,
}: ThanhTimKiemPhongProps) {
    const homNay = layNgayHomNay();

    const [checkIn, setCheckIn] = useState(giaTriBanDau.checkIn || "");
    const [checkOut, setCheckOut] = useState(giaTriBanDau.checkOut || "");
    const [nguoiLon, setNguoiLon] = useState(giaTriBanDau.nguoiLon);
    const [treEm, setTreEm] = useState(giaTriBanDau.treEm);
    const [loi, setLoi] = useState<LoiNgay>({});

    useEffect(() => {
        setCheckIn(giaTriBanDau.checkIn || "");
        setCheckOut(giaTriBanDau.checkOut || "");
        setNguoiLon(giaTriBanDau.nguoiLon);
        setTreEm(giaTriBanDau.treEm);
        setLoi({});
    }, [
        giaTriBanDau.checkIn,
        giaTriBanDau.checkOut,
        giaTriBanDau.nguoiLon,
        giaTriBanDau.treEm,
    ]);

    const validateNgay = (ngayNhan: string, ngayTra: string): LoiNgay => {
        const errors: LoiNgay = {};

        if (!ngayNhan) {
            errors.checkIn = "Vui lòng chọn ngày nhận phòng";
        } else if (ngayNhan < homNay) {
            errors.checkIn = "Không được chọn ngày trong quá khứ";
        }

        if (!ngayTra) {
            errors.checkOut = "Vui lòng chọn ngày trả phòng";
        } else if (ngayNhan && ngayTra <= ngayNhan) {
            errors.checkOut = "Ngày trả phải sau ngày nhận ít nhất 1 đêm";
        }

        return errors;
    };

    useEffect(() => {
        if (triggerValidate > 0) {
            setLoi(validateNgay(checkIn, checkOut));
        }
    }, [triggerValidate]); // eslint-disable-line react-hooks/exhaustive-deps

    const handleChangeCheckIn = (ngayNhanMoi: string) => {
        setCheckIn(ngayNhanMoi);

        let ngayTraMoi = checkOut;
        if (ngayNhanMoi && checkOut && checkOut <= ngayNhanMoi) {
            ngayTraMoi = congThemMotNgay(ngayNhanMoi);
            setCheckOut(ngayTraMoi);
        }

        setLoi((prev) => ({
            ...prev,
            checkIn: !ngayNhanMoi
                ? undefined
                : ngayNhanMoi < homNay
                    ? "Không được chọn ngày trong quá khứ"
                    : undefined,
            checkOut:
                ngayTraMoi && ngayNhanMoi && ngayTraMoi <= ngayNhanMoi
                    ? "Ngày trả phải sau ngày nhận ít nhất 1 đêm"
                    : undefined,
        }));

        onChangeNgay?.(ngayNhanMoi, ngayTraMoi);
    };

    const handleChangeCheckOut = (ngayTraMoi: string) => {
        setCheckOut(ngayTraMoi);
        setLoi((prev) => ({
            ...prev,
            checkOut:
                ngayTraMoi && checkIn && ngayTraMoi <= checkIn
                    ? "Ngày trả phải sau ngày nhận ít nhất 1 đêm"
                    : undefined,
        }));

        onChangeNgay?.(checkIn, ngayTraMoi);
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();

        const errors = validateNgay(checkIn, checkOut);
        setLoi(errors);

        if (Object.keys(errors).length > 0) {
            return;
        }

        onTimKiem({ checkIn, checkOut, nguoiLon, treEm });
    };

    return (
        <Paper
            component="form"
            noValidate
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
                sx={{ alignItems: { xs: "stretch", md: "flex-start" } }}
            >
                <TextField
                    label="Ngày nhận phòng"
                    type="date"
                    size="small"
                    fullWidth
                    value={checkIn}
                    onChange={(e) => handleChangeCheckIn(e.target.value)}
                    error={Boolean(loi.checkIn)}
                    helperText={loi.checkIn}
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
                    onChange={(e) => handleChangeCheckOut(e.target.value)}
                    error={Boolean(loi.checkOut)}
                    helperText={loi.checkOut}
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
                        height: 40,
                        borderRadius: 2,
                        fontWeight: 700,
                        textTransform: "none",
                        whiteSpace: "nowrap",
                        bgcolor: "#00695c",
                        "&:hover": { bgcolor: "#004d40" },
                    }}
                >
                </Button>
            </Stack>
        </Paper>
    );
}
