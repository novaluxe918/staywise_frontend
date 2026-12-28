import { useEffect, useState } from "react";
import {
    Box,
    Card,
    CardContent,
    CircularProgress,
    Grid,
    MenuItem,
    Paper,
    Select,
    Table,
    TableBody,
    TableCell,
    TableContainer,
    TableHead,
    TableRow,
    Typography,
    Button,
} from "@mui/material";
import {
    BarChart,
    Bar,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
    Legend,
    ResponsiveContainer,
    PieChart,
    Pie,
    Cell,
} from "recharts";
import { useNavigate } from "react-router-dom";
import { getAiPhanTichAdmin, getThongKeAdmin } from "../../../services/thongKeAdminService";
import type { ThongKeAdminDTO } from "../../../types/thongKeAdmin";
import { AutoAwesome, AutoAwesomeMosaicOutlined } from "@mui/icons-material";


const COLORS = ["#1976d2", "#2e7d32", "#ed6c02", "#9c27b0", "#d32f2f", "#0288d1"];

export default function AdminDasboard() {
    const navigate = useNavigate();
    const currentYear = new Date().getFullYear();

    const [nam, setNam] = useState<number>(currentYear);
    const [data, setData] = useState<ThongKeAdminDTO | null>(null);
    const [loading, setLoading] = useState<boolean>(true);
    const [aiAnalysis, setAiAnalysis] = useState<string>("");
    const [aiLoading, setAiLoading] = useState<boolean>(false);

    useEffect(() => {
        const fetchData = async () => {
            setLoading(true);
            try {
                const res = await getThongKeAdmin(nam);
                setData(res);
            } catch (error) {
                console.error("Lỗi tải thống kê admin:", error);
            } finally {
                setLoading(false);
            }
        };
        fetchData();
    }, [nam]);

    const handlePhanTichAI = async () => {
        setAiLoading(true);
        try {
            const res = await getAiPhanTichAdmin(nam);
            setAiAnalysis(res.noiDung);
        } catch (error) {
            console.error("Lỗi gọi AI phân tích:", error);
            setAiAnalysis("Không thể tải phân tích từ AI lúc này. Vui lòng thử lại sau.");
        } finally {
            setAiLoading(false);
        }
    };

    if (loading) {
        return (
            <Box
                sx={{
                    display: "flex",
                    justifyContent: "center",
                    alignItems: "center",
                    minHeight: "50vh",
                }}
            >
                <CircularProgress />
            </Box>
        );
    }

    if (!data) {
        return (
            <Typography color="error" sx={{ p: 3 }}>
                Không thể tải dữ liệu thống kê.
            </Typography>
        );
    }

    const kpiCards = [
        { label: "Tổng người dùng", value: data.tongNguoiDung, color: "#1976d2" },
        { label: "Tổng chủ nhà", value: data.tongChuNha, color: "#2e7d32" },
        { label: "Homestay hoạt động", value: data.homestayHoatDong, color: "#0288d1" },
        {
            label: "Homestay chờ duyệt",
            value: data.homestayChoDuyet,
            color: "#ed6c02",
            clickable: true,
        },
    ];

    return (
        <Box sx={{ p: 3 }}>
            {/* Header + Chọn năm */}
            <Box
                sx={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    mb: 3,
                }}
            >
                <Typography component="h2" variant="h5" sx={{ fontWeight: 600 }}>
                    Thống kê quản trị hệ thống
                </Typography>
                <Select
                    size="small"
                    value={nam}
                    onChange={(e) => setNam(Number(e.target.value))}
                >
                    {[currentYear - 1, currentYear, currentYear + 1].map((y) => (
                        <MenuItem key={y} value={y}>
                            Năm {y}
                        </MenuItem>
                    ))}
                </Select>
            </Box>

            {/* Hàng 1: 4 thẻ KPI */}
            <Grid container spacing={2} sx={{ mb: 3 }}>
                {kpiCards.map((card) => (
                    <Grid key={card.label} size={{ xs: 12, sm: 6, md: 3 }}>
                        <Card
                            onClick={card.clickable ? () => navigate("/admin/duyet-homestay") : undefined}
                            sx={{
                                cursor: card.clickable ? "pointer" : "default",
                                borderLeft: `4px solid ${card.color}`,
                                "&:hover": card.clickable ? { boxShadow: 4 } : undefined,
                            }}
                        >
                            <CardContent>
                                <Typography variant="body2" color="text.secondary">
                                    {card.label}
                                </Typography>
                                <Typography
                                    variant="h4"
                                    sx={{ fontWeight: 700, color: card.color, mt: 1 }}
                                >
                                    {card.value}
                                </Typography>
                            </CardContent>
                        </Card>
                    </Grid>
                ))}
            </Grid>

            {/* Khung AI Phân tích nhanh */}
            <Paper
                sx={{
                    p: 2,
                    mb: 3,
                    bgcolor: "#f0fdf9",
                    border: "1px solid #b2dfdb",
                }}
            >
                <Box
                    sx={{
                        display: "flex",
                        justifyContent: "space-between",
                        alignItems: "center",
                        mb: aiAnalysis ? 1.5 : 0,
                    }}
                >
                    <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
                        <AutoAwesomeMosaicOutlined sx={{ color: "#00695c" }} />
                        <Typography
                            variant="subtitle1"
                            sx={{ fontWeight: 600 }}
                            color="#00695c"
                        >
                            Trợ lý AI phân tích số liệu (Năm {nam})
                        </Typography>
                    </Box>

                    <Button
                        variant="contained"
                        size="small"
                        onClick={handlePhanTichAI}
                        disabled={aiLoading}
                        startIcon={aiLoading ? <CircularProgress size={16} color="inherit" /> : <AutoAwesome />}
                        sx={{ bgcolor: "#00695c", "&:hover": { bgcolor: "#004d40" } }}
                    >
                        {aiLoading ? "Đang phân tích..." : aiAnalysis ? "Phân tích lại" : "Phân tích bằng AI"}
                    </Button>
                </Box>

                {aiAnalysis && (
                    <Typography
                        variant="body2"
                        sx={{ whiteSpace: "pre-line", lineHeight: 1.7, color: "text.primary" }}
                    >
                        {aiAnalysis}
                    </Typography>
                )}
            </Paper>


            {/* Hàng 2: 2 Biểu đồ */}
            <Grid container spacing={2} sx={{ mb: 3 }}>
                <Grid size={{ xs: 12, md: 7 }}>
                    <Paper sx={{ p: 2, height: 360 }}>
                        <Typography variant="subtitle1" sx={{ fontWeight: 600, mb: 2 }}>
                            Tăng trưởng người dùng mới (Năm {nam})
                        </Typography>
                        <ResponsiveContainer width="100%" height="85%">
                            <BarChart data={data.tangTruongNguoiDung}>
                                <CartesianGrid strokeDasharray="3 3" />
                                <XAxis dataKey="thang" tickFormatter={(t) => `T${t}`} />
                                <YAxis allowDecimals={false} />
                                <Tooltip labelFormatter={(t) => `Tháng ${t}`} />
                                <Legend />
                                <Bar dataKey="soUser" name="Khách hàng" fill="#1976d2" />
                                <Bar dataKey="soOwner" name="Chủ nhà" fill="#2e7d32" />
                            </BarChart>
                        </ResponsiveContainer>
                    </Paper>
                </Grid>

                <Grid size={{ xs: 12, md: 5 }}>
                    <Paper sx={{ p: 2, height: 360 }}>
                        <Typography variant="subtitle1" sx={{ fontWeight: 600, mb: 2 }}>
                            Phân bổ Homestay theo khu vực
                        </Typography>
                        <ResponsiveContainer width="100%" height="85%">
                            <PieChart>
                                <Pie
                                    data={data.phanBoHomestay}
                                    dataKey="soLuong"
                                    nameKey="tinhThanh"
                                    cx="50%"
                                    cy="50%"
                                    outerRadius={95}
                                    label
                                >
                                    {data.phanBoHomestay.map((_, index) => (
                                        <Cell key={index} fill={COLORS[index % COLORS.length]} />
                                    ))}
                                </Pie>
                                <Tooltip />
                                <Legend />
                            </PieChart>
                        </ResponsiveContainer>
                    </Paper>
                </Grid>
            </Grid>

            {/* Hàng 3: Bảng Homestay chờ duyệt mới nhất */}
            <Paper sx={{ p: 2 }}>
                <Typography variant="subtitle1" sx={{ fontWeight: 600, mb: 2 }}>
                    Homestay chờ duyệt mới nhất
                </Typography>
                <TableContainer>
                    <Table size="small">
                        <TableHead>
                            <TableRow>
                                <TableCell>Tên Homestay</TableCell>
                                <TableCell>Chủ nhà</TableCell>
                                <TableCell>Khu vực</TableCell>
                                <TableCell>Ngày đăng ký</TableCell>
                                <TableCell align="right">Thao tác</TableCell>
                            </TableRow>
                        </TableHead>
                        <TableBody>
                            {data.danhSachChoDuyet.length === 0 ? (
                                <TableRow>
                                    <TableCell colSpan={5} align="center">
                                        Không có homestay nào đang chờ duyệt.
                                    </TableCell>
                                </TableRow>
                            ) : (
                                data.danhSachChoDuyet.map((hs) => (
                                    <TableRow key={hs.id} hover>
                                        <TableCell>{hs.tenHomeStay}</TableCell>
                                        <TableCell>{hs.tenChuNha}</TableCell>
                                        <TableCell>
                                            {hs.phuongXa}, {hs.tinhThanh}
                                        </TableCell>
                                        <TableCell>{hs.ngayDangKy}</TableCell>
                                        <TableCell align="right">
                                            <Button
                                                size="small"
                                                variant="outlined"
                                                onClick={() => navigate(`/admin/duyet-homestay`)}
                                            >
                                                Xem / Duyệt
                                            </Button>
                                        </TableCell>
                                    </TableRow>
                                ))
                            )}
                        </TableBody>
                    </Table>
                </TableContainer>
            </Paper>
        </Box>
    );
}
