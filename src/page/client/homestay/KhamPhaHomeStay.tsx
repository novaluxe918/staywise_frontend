import { useEffect, useState } from "react";
import {
    Box,
    Button,
    CircularProgress,
    Container,
    Grid,
    Typography,
} from "@mui/material";
import KeyboardArrowDownIcon from "@mui/icons-material/KeyboardArrowDown";
import KeyboardArrowUpIcon from "@mui/icons-material/KeyboardArrowUp";

import {
    layDanhSachHomeStayKhamPha,
} from "../../../services/homestayService";

import type { HomeStay } from "../../../types/homestay";

import HomeStayCard from "../card/HomeStayCard";
import SearchBox from "../../../components/client/SearchBox";
import type { PageResponse } from "../../../services/api";

const SO_LUONG_MOI_LAN = 8;

const KhamPhaHomeStay = () => {
    const [danhSachHomeStay, setDanhSachHomeStay] = useState<HomeStay[]>([]);
    const [trangHienTai, setTrangHienTai] = useState(0);
    const [tongSoTrang, setTongSoTrang] = useState(0);

    const [dangTai, setDangTai] = useState(false);
    const [dangTaiThem, setDangTaiThem] = useState(false);
    const [loi, setLoi] = useState("");

    const layDanhSach = async (trang: number, laTaiThem = false) => {
        try {
            if (laTaiThem) {
                setDangTaiThem(true);
            } else {
                setDangTai(true);
            }
            setLoi("");

            // Ép kiểu hoặc nhận kiểu PageResponse<HomeStay> từ service
            const duLieu: PageResponse<HomeStay> =
                await layDanhSachHomeStayKhamPha(trang, SO_LUONG_MOI_LAN);

            const danhSachMoi = duLieu.content ?? [];

            if (laTaiThem) {
                setDanhSachHomeStay((prev) => [...prev, ...danhSachMoi]);
            } else {
                setDanhSachHomeStay(danhSachMoi);
            }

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
        layDanhSach(0, false);
    }, []);

    // Kiểm tra còn trang tiếp theo không (trang hiện tại bắt đầu từ 0)
    const conTrangTiepTheo = trangHienTai + 1 < tongSoTrang;

    // Xử lý bấm "Hiển thị thêm"
    const xuLyHienThem = () => {
        if (conTrangTiepTheo) {
            layDanhSach(trangHienTai + 1, true);
        }
    };

    // Xử lý bấm "Thu gọn"
    const xuLyThuGon = () => {
        setDanhSachHomeStay((prev) => prev.slice(0, SO_LUONG_MOI_LAN));
        setTrangHienTai(0);
        window.scrollTo({ top: 300, behavior: "smooth" });
    };

    return (
        <Container maxWidth="xl" sx={{ py: 4 }}>
            {/* Thanh tìm kiếm */}
            <Box sx={{ mb: 4 }}>
                <SearchBox />
            </Box>

            {/* Tiêu đề */}
            <Box sx={{ mb: 3 }}>
                <Typography
                    variant="h4"
                    sx={{
                        fontWeight: 800,
                        color: "#172B24",
                        mb: 1,
                    }}
                >
                    Khám phá HomeStay
                </Typography>

                <Typography color="text.secondary">
                    Tìm kiếm và khám phá những nơi lưu trú tuyệt vời.
                </Typography>
            </Box>

            {/* Danh sách HomeStay */}
            {dangTai ? (
                <Box
                    sx={{
                        display: "flex",
                        justifyContent: "center",
                        py: 8,
                    }}
                >
                    <CircularProgress sx={{ color: "#15803D" }} />
                </Box>
            ) : loi ? (
                <Typography
                    color="error"
                    sx={{ py: 5, textAlign: "center" }}
                >
                    {loi}
                </Typography>
            ) : danhSachHomeStay.length === 0 ? (
                <Typography
                    align="center"
                    color="text.secondary"
                    sx={{ py: 5 }}
                >
                    Hiện chưa có HomeStay nào.
                </Typography>
            ) : (
                <>
                    <Grid container spacing={3}>
                        {danhSachHomeStay.map((homeStay) => (
                            <Grid
                                key={homeStay.id}
                                size={{ xs: 12, sm: 6, md: 4, lg: 3 }}
                            >
                                <HomeStayCard homeStay={homeStay} />
                            </Grid>
                        ))}
                    </Grid>

                    {/* Khu vực nút Hiển thị thêm / Thu gọn */}
                    <Box
                        sx={{
                            display: "flex",
                            justifyContent: "center",
                            gap: 2,
                            mt: 5,
                        }}
                    >
                        {conTrangTiepTheo && (
                            <Button
                                variant="outlined"
                                onClick={xuLyHienThem}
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
                                        backgroundColor: "rgba(21, 128, 61, 0.08)",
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
                                    "&:hover": {
                                        backgroundColor: "rgba(0, 0, 0, 0.05)",
                                    },
                                }}
                            >
                                Thu gọn
                            </Button>
                        )}
                    </Box>
                </>
            )}
        </Container>
    );
};

export default KhamPhaHomeStay;