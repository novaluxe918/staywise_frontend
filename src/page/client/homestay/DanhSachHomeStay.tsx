import { useEffect, useMemo, useState } from "react";
import { useSearchParams } from "react-router-dom";
import {
    Box,
    CircularProgress,
    Container,
    Grid,
    Stack,
    Typography,
} from "@mui/material";

import { timKiemHomeStay } from "../../../services/homestayService";
import type { HomeStay } from "../../../types/homestay";
import HomeStayCard from "../card/HomeStayCard";
import ThanhSapXep from "../../../components/client/ThanhSapXep";
import BoLocHomeStay from "../../../components/client/BoLocHomeStay";

const DanhSachHomeStay = () => {
    const [searchParams] = useSearchParams();

    const tinhThanh = searchParams.get("tinhThanh") || "";
    const loaiParam = searchParams.get("loaiHomeStay") || undefined;

    const ngayNhanPhong = searchParams.get("ngayNhanPhong") || "";
    const ngayTraPhong = searchParams.get("ngayTraPhong") || "";
    const soNguoi = Number(searchParams.get("soNguoi"));

    const [danhSachHomeStay, setDanhSachHomeStay] = useState<HomeStay[]>([]);
    const [dangTai, setDangTai] = useState(false);
    const [loi, setLoi] = useState("");

    const [khuVucDaChon, setKhuVucDaChon] = useState<string[]>([]);
    const [tienIchDaChon, setTienIchDaChon] = useState<string[]>([]);
    const [loaiDaChon, setLoaiDaChon] = useState<string[]>([]);
    const [sapXep, setSapXep] = useState("giaTangDan");

    useEffect(() => {
        if (!tinhThanh) {
            setDanhSachHomeStay([]);
            setLoi("Vui lòng chọn tỉnh/thành phố để tìm kiếm.");
            return;
        }

        if (!ngayNhanPhong || !ngayTraPhong || !Number.isInteger(soNguoi) || soNguoi <= 0) {
            setDanhSachHomeStay([]);
            setLoi("Vui lòng chọn ngày nhận phòng, ngày trả phòng và số người.");
            return;
        }

        if (ngayTraPhong <= ngayNhanPhong) {
            setDanhSachHomeStay([]);
            setLoi("Ngày trả phòng phải sau ngày nhận phòng.");
            return;
        }

        const layDanhSach = async () => {
            try {
                setDangTai(true);
                setLoi("");

                const duLieu = await timKiemHomeStay({
                    tinhThanh,
                    loaiHomeStay: loaiParam,
                    ngayNhanPhong,
                    ngayTraPhong,
                    soNguoi,
                    trang: 0,
                    kichThuoc: 50,
                });

                setDanhSachHomeStay(duLieu.content ?? []);

            } catch (error) {
                console.error("Lỗi lấy danh sách HomeStay:", error);
                setDanhSachHomeStay([]);
                setLoi("Không thể tải danh sách HomeStay. Vui lòng thử lại.");
            } finally {
                setDangTai(false);
            }
        };

        layDanhSach();

    }, [
        tinhThanh,
        loaiParam,
        ngayNhanPhong,
        ngayTraPhong,
        soNguoi
    ]);

    const { danhSachKhuVuc, danhSachTienIch, danhSachLoai } = useMemo(() => {
        const khuVucSet = new Set<string>();
        const tienIchSet = new Set<string>();
        const loaiMap = new Map<string, string>();

        danhSachHomeStay.forEach((item) => {
            if (item.phuongXa?.trim()) khuVucSet.add(item.phuongXa.trim());
            item.tienIchHienThi?.forEach((ti) => tienIchSet.add(ti));
            if (item.theLoaiHomeStay) {
                loaiMap.set(
                    item.theLoaiHomeStay,
                    item.tenTheLoaiHomeStay || item.theLoaiHomeStay
                );
            }
        });

        return {
            danhSachKhuVuc: Array.from(khuVucSet).sort(),
            danhSachTienIch: Array.from(tienIchSet).sort(),
            danhSachLoai: Array.from(loaiMap, ([value, label]) => ({ value, label })),
        };
    }, [danhSachHomeStay]);

    const toggleGiaTri = (
        giaTri: string,
        setter: React.Dispatch<React.SetStateAction<string[]>>
    ) => {
        setter((prev) =>
            prev.includes(giaTri)
                ? prev.filter((item) => item !== giaTri)
                : [...prev, giaTri]
        );
    };

    const danhSachDaLoc = useMemo(() => {
        return danhSachHomeStay
            .filter((item) => {
                if (khuVucDaChon.length && !khuVucDaChon.includes(item.phuongXa)) {
                    return false;
                }
                if (
                    tienIchDaChon.length &&
                    !tienIchDaChon.every((ti) => item.tienIchHienThi?.includes(ti))
                ) {
                    return false;
                }
                if (loaiDaChon.length && !loaiDaChon.includes(item.theLoaiHomeStay)) {
                    return false;
                }
                return true;
            })
            .sort((a, b) => {
                const giaA = a.giaThapNhat ?? 0;
                const giaB = b.giaThapNhat ?? 0;
                if (sapXep === "giaTangDan") return giaA - giaB;
                if (sapXep === "giaGiamDan") return giaB - giaA;
                return 0;
            });
    }, [danhSachHomeStay, khuVucDaChon, tienIchDaChon, loaiDaChon, sapXep]);

    const xoaBoLoc = () => {
        setKhuVucDaChon([]);
        setTienIchDaChon([]);
        setLoaiDaChon([]);
        setSapXep("giaTangDan");
    };

    return (
        <Container maxWidth="xl" sx={{ py: 4 }}>
            <Box sx={{ mb: 3 }}>
                <Typography variant="h5" color="#172B24" sx={{ fontWeight: 800 }}>
                    HomeStay tại {tinhThanh}
                </Typography>
                <Typography color="text.secondary" sx={{ mt: 0.5 }}>
                    Khám phá và lựa chọn nơi lưu trú phù hợp với bạn
                </Typography>
            </Box>

            {dangTai ? (
                <Box sx={{ display: "flex", justifyContent: "center", py: 8 }}>
                    <CircularProgress sx={{ color: "#15803D" }} />
                </Box>
            ) : loi ? (
                <Typography color="error" sx={{ textAlign: "center", py: 5 }}>
                    {loi}
                </Typography>
            ) : (
                <Grid container spacing={3}>
                    <Grid size={{ xs: 12, md: 3 }}>
                        <BoLocHomeStay
                            danhSachKhuVuc={danhSachKhuVuc}
                            danhSachTienIch={danhSachTienIch}
                            danhSachLoai={danhSachLoai}
                            khuVucDaChon={khuVucDaChon}
                            tienIchDaChon={tienIchDaChon}
                            loaiDaChon={loaiDaChon}
                            onToggleKhuVuc={(v) => toggleGiaTri(v, setKhuVucDaChon)}
                            onToggleTienIch={(v) => toggleGiaTri(v, setTienIchDaChon)}
                            onToggleLoai={(v) => toggleGiaTri(v, setLoaiDaChon)}
                            onXoaBoLoc={xoaBoLoc}
                        />
                    </Grid>

                    <Grid size={{ xs: 12, md: 9 }}>
                        <Stack spacing={2.5}>
                            <ThanhSapXep
                                soLuong={danhSachDaLoc.length}
                                tinhThanh={tinhThanh}
                                sapXep={sapXep}
                                onChangeSapXep={setSapXep}
                            />

                            {danhSachDaLoc.length === 0 ? (
                                <Box
                                    sx={{
                                        textAlign: "center",
                                        py: 8,
                                        bgcolor: "#F8FAFC",
                                        borderRadius: 3,
                                    }}
                                >
                                    <Typography sx={{ fontWeight: 700, fontSize: 18 }}>
                                        Không tìm thấy HomeStay phù hợp
                                    </Typography>
                                    <Typography color="text.secondary" sx={{ mt: 1 }}>
                                        Hãy thử thay đổi các điều kiện lọc.
                                    </Typography>
                                </Box>
                            ) : (
                                danhSachDaLoc.map((homeStay) => (
                                    <HomeStayCard
                                        key={homeStay.id}
                                        homeStay={homeStay}
                                        variant="horizontal"
                                    />
                                ))
                            )}
                        </Stack>
                    </Grid>
                </Grid>
            )}
        </Container>
    );
};

export default DanhSachHomeStay;