import { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";
import {
    Box,
    Button,
    Chip,
    CircularProgress,
    Container,
    Grid,
    Stack,
    Typography,
} from "@mui/material";
import KeyboardArrowDownIcon from "@mui/icons-material/KeyboardArrowDown";
import KeyboardArrowUpIcon from "@mui/icons-material/KeyboardArrowUp";

import { layDanhSachHomeStayKhamPha } from "../../../services/homestayService";
import type { HomeStay } from "../../../types/homestay";
import type { PageResponse } from "../../../services/api";
import HomeStayCard from "../card/HomeStayCard";
import SearchBox from "../../../components/client/SearchBox";
import Footer from "../../../components/client/Footer";

const SO_LUONG_MOI_LAN = 8;

const THE_LOAI_LABEL: Record<string, string> = {
    NGHI_DUONG: "Nghỉ dưỡng",
    GIA_DINH: "HomeStay gia đình",
    GAN_BIEN: "HomeStay gần biển",
    VUNG_NUI: "HomeStay vùng núi",
    TRUNG_TAM_THANH_PHO: "HomeStay trung tâm thành phố",
    NHA_VUON: "Nhà vườn",
    CAN_HO: "Căn hộ",
    NHA_GO: "Nhà gỗ",
};

const KhamPhaHomeStay = () => {
    const [searchParams, setSearchParams] = useSearchParams();
    const tinhThanh = searchParams.get("tinhThanh") || "";
    const loaiHinh = searchParams.get("loaiHinh") || "";
    const tenLoaiHinh = THE_LOAI_LABEL[loaiHinh] || loaiHinh;

    const [danhSachHomeStay, setDanhSachHomeStay] = useState<HomeStay[]>([]);
    const [trangHienTai, setTrangHienTai] = useState(0);
    const [tongSoTrang, setTongSoTrang] = useState(0);
    const [dangTai, setDangTai] = useState(false);
    const [dangTaiThem, setDangTaiThem] = useState(false);
    const [loi, setLoi] = useState("");

    const layDanhSach = async (trang: number, laTaiThem = false) => {
        try {
            laTaiThem ? setDangTaiThem(true) : setDangTai(true);
            setLoi("");

            const duLieu: PageResponse<HomeStay> =
                await layDanhSachHomeStayKhamPha(
                    trang,
                    SO_LUONG_MOI_LAN,
                    tinhThanh || undefined,
                    loaiHinh || undefined
                );

            const danhSachMoi = duLieu.content ?? [];
            setDanhSachHomeStay((prev) =>
                laTaiThem ? [...prev, ...danhSachMoi] : danhSachMoi
            );

            if (duLieu.page) {
                setTrangHienTai(duLieu.page.number);
                setTongSoTrang(duLieu.page.totalPages);
            }
        } catch (error) {
            console.error("Lỗi lấy danh sách HomeStay:", error);
            setLoi("Không thể tải danh sách HomeStay. Vui lòng thử lại.");
        } finally {
            setDangTai(false);
            setDangTaiThem(false);
        }
    };

    useEffect(() => {
        window.scrollTo({ top: 0, behavior: "smooth" });
        layDanhSach(0, false);
    }, [tinhThanh, loaiHinh]);

    const conTrangTiepTheo = trangHienTai + 1 < tongSoTrang;

    const xuLyThuGon = () => {
        setDanhSachHomeStay((prev) => prev.slice(0, SO_LUONG_MOI_LAN));
        setTrangHienTai(0);
        window.scrollTo({ top: 300, behavior: "smooth" });
    };

    const xoaBoLoc = (key: "tinhThanh" | "loaiHinh") => {
        const next = new URLSearchParams(searchParams);
        next.delete(key);
        setSearchParams(next);
    };

    const tieuDe = tinhThanh
        ? `HomeStay tại ${tinhThanh}`
        : loaiHinh
          ? tenLoaiHinh
          : "Khám phá HomeStay";

    return (
        <Box sx={{ display: "flex", flexDirection: "column", minHeight: "100vh" }}>
            {/* flex: 1 + pb: 8 giúp đẩy Footer xuống đáy và không đè lên nút */}
            <Container maxWidth="xl" sx={{ py: 4, pb: 8, flex: 1 }}>
                <Box sx={{ mb: 4 }}>
                    <SearchBox />
                </Box>

                {/* Tiêu đề & bộ lọc */}
                <Box sx={{ mb: 3 }}>
                    <Typography variant="h4" sx={{ fontWeight: 800, color: "#172B24", mb: 1 }}>
                        {tieuDe}
                    </Typography>
                    <Typography color="text.secondary">
                        Tìm kiếm và khám phá những nơi lưu trú tuyệt vời.
                    </Typography>

                    {(tinhThanh || loaiHinh) && (
                        <Stack direction="row" spacing={1} sx={{ mt: 2 }}>
                            {tinhThanh && (
                                <Chip
                                    label={`Điểm đến: ${tinhThanh}`}
                                    onDelete={() => xoaBoLoc("tinhThanh")}
                                    sx={{ bgcolor: "#DCFCE7", color: "#15803D", fontWeight: 600 }}
                                />
                            )}
                            {loaiHinh && (
                                <Chip
                                    label={`Loại hình: ${tenLoaiHinh}`}
                                    onDelete={() => xoaBoLoc("loaiHinh")}
                                    sx={{ bgcolor: "#DCFCE7", color: "#15803D", fontWeight: 600 }}
                                />
                            )}
                        </Stack>
                    )}
                </Box>

                {/* Nội dung chính */}
                {dangTai ? (
                    <Box sx={{ display: "flex", justifyContent: "center", py: 8 }}>
                        <CircularProgress sx={{ color: "#15803D" }} />
                    </Box>
                ) : loi ? (
                    <Typography color="error" sx={{ py: 5, textAlign: "center" }}>
                        {loi}
                    </Typography>
                ) : danhSachHomeStay.length === 0 ? (
                    <Typography align="center" color="text.secondary" sx={{ py: 5 }}>
                        Hiện chưa có HomeStay nào phù hợp.
                    </Typography>
                ) : (
                    <>
                        <Grid container spacing={3}>
                            {danhSachHomeStay.map((homeStay) => (
                                <Grid key={homeStay.id} size={{ xs: 12, sm: 6, md: 4, lg: 3 }}>
                                    <HomeStayCard homeStay={homeStay} />
                                </Grid>
                            ))}
                        </Grid>

                        {/* Nút Hiển thị thêm / Thu gọn */}
                        {(conTrangTiepTheo || danhSachHomeStay.length > SO_LUONG_MOI_LAN) && (
                            <Stack
                                direction="row"
                                spacing={2}
                                sx={{
                                    mt: 5,
                                    mb: 2,
                                    position: "relative",
                                    zIndex: 1,
                                    justifyContent: "center",
                                }}
                            >
                                {conTrangTiepTheo && (
                                    <Button
                                        variant="outlined"
                                        onClick={() => layDanhSach(trangHienTai + 1, true)}
                                        disabled={dangTaiThem}
                                        endIcon={
                                            dangTaiThem ? (
                                                <CircularProgress size={18} color="inherit" />
                                            ) : (
                                                <KeyboardArrowDownIcon />
                                            )
                                        }
                                        sx={{
                                            borderColor: "#15803D",
                                            color: "#15803D",
                                            fontWeight: 600,
                                            px: 3,
                                            py: 1,
                                            borderRadius: 2,
                                            textTransform: "none",
                                            "&:hover": {
                                                borderColor: "#166534",
                                                bgcolor: "rgba(21, 128, 61, 0.08)",
                                            },
                                        }}
                                    >
                                        {dangTaiThem ? "Đang tải..." : "Hiển thị thêm"}
                                    </Button>
                                )}

                                {danhSachHomeStay.length > SO_LUONG_MOI_LAN && (
                                    <Button
                                        variant="text"
                                        onClick={xuLyThuGon}
                                        endIcon={<KeyboardArrowUpIcon />}
                                        sx={{
                                            color: "text.secondary",
                                            fontWeight: 600,
                                            px: 3,
                                            py: 1,
                                            borderRadius: 2,
                                            textTransform: "none",
                                        }}
                                    >
                                        Thu gọn
                                    </Button>
                                )}
                            </Stack>
                        )}
                    </>
                )}
            </Container>

            <Footer />
        </Box>
    );
};

export default KhamPhaHomeStay;
