import { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";

import {
    Box,
    CircularProgress,
    Container,
    Typography,
} from "@mui/material";
import { timKiemHomeStay } from "../../../services/homestayService";
import type { HomeStay } from "../../../types/homestay";



const DanhSachHomeStay = () => {
    const [searchParams] = useSearchParams();

    const [danhSachHomeStay, setDanhSachHomeStay] = useState<HomeStay[]>([]);
    const [dangTai, setDangTai] = useState(false);
    const [loi, setLoi] = useState("");

    useEffect(() => {
        const layDanhSachHomeStay = async () => {
            const tinhThanh = searchParams.get("tinhThanh");

            if (!tinhThanh) {
                setDanhSachHomeStay([]);
                setLoi("Vui lòng chọn tỉnh/thành phố để tìm kiếm.");
                return;
            }

            try {
                setDangTai(true);
                setLoi("");

                const duLieu = await timKiemHomeStay({
                    tinhThanh,
                    loaiHomeStay:
                        searchParams.get("loaiHomeStay") || undefined,
                    trang: 0,
                    kichThuoc: 8,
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

        layDanhSachHomeStay();
    }, [searchParams]);

    return (
        <Container maxWidth="lg" sx={{ py: 4 }}>
            <Typography variant="h5" sx={{ fontWeight: 700, mb: 1 }}>
                Homestay tại {searchParams.get("tinhThanh")}
            </Typography>

            <Typography color="text.secondary" sx={{ mb: 3 }}>
                Tìm thấy {danhSachHomeStay.length} homestay
            </Typography>

            {dangTai ? (
                <Box
                    sx={{
                        display: "flex",
                        justifyContent: "center",
                        alignItems: "center",
                        py: 8,
                    }}
                >
                    <CircularProgress />
                </Box>
            ) : loi ? (
                <Typography
                    color="error"
                    sx={{ textAlign: "center", py: 5 }}
                >
                    {loi}
                </Typography>
            ) : danhSachHomeStay.length === 0 ? (
                <Typography
                    color="text.secondary"
                    sx={{ textAlign: "center", py: 5 }}
                >
                    Không tìm thấy homestay phù hợp.
                </Typography>
            ) : (
                <Box
                    sx={{
                        display: "grid",
                        gridTemplateColumns: {
                            xs: "1fr",
                            sm: "repeat(2, 1fr)",
                            md: "repeat(3, 1fr)",
                        },
                        gap: 3,
                    }}
                >
                    {danhSachHomeStay.map((homeStay) => (
                        <Box
                            key={homeStay.id}
                            sx={{
                                border: "1px solid #e5e7eb",
                                borderRadius: 3,
                                overflow: "hidden",
                                bgcolor: "#fff",
                            }}
                        >
                            <Typography sx={{ fontWeight: 700, p: 2 }}>
                                {homeStay.tenHomeStay}
                            </Typography>

                            <Typography
                                color="text.secondary"
                                sx={{ px: 2, pb: 1 }}
                            >
                                {homeStay.diaChi}, {homeStay.phuongXa},{" "}
                                {homeStay.tinhThanh}
                            </Typography>

                            <Typography
                                color="success.main"
                                sx={{ fontWeight: 700, px: 2, pb: 2 }}
                            >
                                {homeStay.giaThapNhat != null
                                    ? `${Number(homeStay.giaThapNhat).toLocaleString("vi-VN")} đ / đêm`
                                    : "Chưa có giá phòng"}
                            </Typography>
                        </Box>
                    ))}
                </Box>
            )}
        </Container>
    );
};

export default DanhSachHomeStay;