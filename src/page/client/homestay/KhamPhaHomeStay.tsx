
import { useEffect, useState } from "react";
import {
    Box,
    CircularProgress,
    Container,
    Grid,
    Typography,
} from "@mui/material";

import {
    layDanhSachHomeStayKhamPha,
} from "../../../services/homestayService";

import type { HomeStay } from "../../../types/homestay";

import HomeStayCard from "../card/HomeStayCard";
import SearchBox from "../../../components/client/SearchBox";

const KhamPhaHomeStay = () => {
    const [danhSachHomeStay, setDanhSachHomeStay] =
        useState<HomeStay[]>([]);

    const [dangTai, setDangTai] = useState(false);
    const [loi, setLoi] = useState("");

    useEffect(() => {
        const layDanhSach = async () => {
            try {
                setDangTai(true);
                setLoi("");

                const duLieu = await layDanhSachHomeStayKhamPha(
                    0,
                    8
                );

                setDanhSachHomeStay(duLieu.content ?? []);
            } catch (error) {
                console.error("Lỗi lấy danh sách HomeStay:", error);

                setLoi(
                    "Không thể tải danh sách HomeStay. Vui lòng thử lại."
                );
            } finally {
                setDangTai(false);
            }
        };

        layDanhSach();
    }, []);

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
            )}
        </Container>
    );
};

export default KhamPhaHomeStay;
