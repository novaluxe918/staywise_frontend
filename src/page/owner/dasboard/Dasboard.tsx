import { useEffect, useState } from "react";
import {
    Box,
    Button,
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
} from "@mui/material";
import {
    BarChart,
    Bar,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
    ResponsiveContainer,
    PieChart,
    Pie,
    Cell,
    Legend,
} from "recharts";
import { useHomeStay } from "../../../context/HomeStayContext";
import type { ThongKeOwnerDTO } from "../../../types/thongKeOwner";
import { getAiPhanTichOwner, getThongKeOwner } from "../../../services/thongKeOwnerService";
import { AutoAwesomeMosaicOutlined } from "@mui/icons-material";


const COLORS = ["#059669", "#f59e0b", "#ef4444", "#3b82f6", "#64748b"];

const formatVND = (val: number) =>
    new Intl.NumberFormat("vi-VN", { style: "currency", currency: "VND" }).format(val || 0);

const LABEL_TRANG_THAI: Record<string, string> = {
    CHO_XAC_NHAN: "Chờ xác nhận",
    DA_XAC_NHAN: "Đã xác nhận",
    DA_HUY: "Đã hủy",
    HOAN_THANH: "Hoàn thành",
};

export default function Dasboard() {
    const { homeStayDangChon } = useHomeStay();
    const currentYear = new Date().getFullYear();

    const [nam, setNam] = useState<number>(currentYear);
    const [data, setData] = useState<ThongKeOwnerDTO | null>(null);
    const [loading, setLoading] = useState<boolean>(false);
    const [aiAnalysis, setAiAnalysis] = useState<string>("");
    const [aiLoading, setAiLoading] = useState<boolean>(false);

    useEffect(() => {
        if (!homeStayDangChon) return;

        const fetchData = async () => {
            setLoading(true);
            try {
                const res = await getThongKeOwner(Number(homeStayDangChon), nam);
                setData(res);
            } catch (error) {
                console.error("Lỗi tải thống kê owner:", error);
                setData(null);
            } finally {
                setLoading(false);
            }
        };
        void fetchData();
    }, [homeStayDangChon, nam]);

    if (!homeStayDangChon) {
        return (
            <Box sx={{ p: 3 }}>
                <Typography color="text.secondary">
                    Vui lòng chọn một HomeStay ở thanh trên cùng để xem thống kê doanh thu.
                </Typography>
            </Box>
        );
    }

    if (loading) {
        return (
            <Box sx={{ display: "flex", justifyContent: "center", alignItems: "center", minHeight: "50vh" }}>
                <CircularProgress color="success" />
            </Box>
        );
    }

    if (!data) {
        return (
            <Box sx={{ p: 3 }}>
                <Typography color="error">Không thể tải dữ liệu thống kê doanh thu.</Typography>
            </Box>
        );
    }

    const handlePhanTichAI = async () => {
        if (!homeStayDangChon) return;
        setAiLoading(true);
        try {
            const res = await getAiPhanTichOwner(Number(homeStayDangChon), nam);
            setAiAnalysis(res.noiDung);
        } catch (error) {
            console.error("Lỗi gọi AI phân tích doanh thu:", error);
            setAiAnalysis("Không thể tải phân tích từ AI lúc này. Vui lòng thử lại sau.");
        } finally {
            setAiLoading(false);
        }
    };


    const kpiCards = [
        { label: "Doanh thu thực nhận", value: formatVND(data.doanhThuThucNhan), color: "#059669" },
        { label: "Tổng số đơn đặt phòng", value: data.tongSoDon, color: "#0284c7" },
        { label: "Tiền đã hoàn cho khách", value: formatVND(data.tienDaHoan), color: "#f59e0b" },
        { label: "Tỷ lệ hủy đơn", value: `${data.tyLeHuy}%`, color: "#dc2626" },
    ];

    const pieData = data.coCauTrangThaiDon.map((item) => ({
        name: LABEL_TRANG_THAI[item.trangThai] || item.trangThai,
        value: item.soLuong,
    }));

    return (
        <Box sx={{ p: 3 }}>
            <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "center", mb: 3 }}>
                <Typography variant="h5" sx={{ fontWeight: 700 }}>
                    Thống kê doanh thu
                </Typography>
                <Select size="small" value={nam} onChange={(e) => setNam(Number(e.target.value))}>
                    {[currentYear - 1, currentYear, currentYear + 1].map((y) => (
                        <MenuItem key={y} value={y}>
                            Năm {y}
                        </MenuItem>
                    ))}
                </Select>
            </Box>

            {/* Khung AI Phân tích doanh thu */}
            <Paper
                sx={{
                    p: 2,
                    mb: 3,
                    bgcolor: "#f0fdf9",
                    border: "1px solid #b2dfdb",
                }}
            >
                <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "center", mb: aiAnalysis ? 1 : 0 }}>
                    <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
                        <AutoAwesomeMosaicOutlined sx={{ color: "#00695c" }} />
                        <Typography variant="subtitle1" sx={{ fontWeight: 600 }} color="#00695c">
                            Trợ lý AI phân tích doanh thu (Năm {nam})
                        </Typography>
                    </Box>

                    <Button
                        variant="contained"
                        size="small"
                        onClick={handlePhanTichAI}
                        disabled={aiLoading}
                        startIcon={aiLoading ? <CircularProgress size={16} color="inherit" /> : <AutoAwesomeMosaicOutlined />}
                        sx={{ bgcolor: "#00695c", "&:hover": { bgcolor: "#004d40" } }}
                    >
                        {aiLoading ? "Đang phân tích..." : aiAnalysis ? "Phân tích lại" : "Phân tích bằng AI"}
                    </Button>
                </Box>

                {aiAnalysis && (
                    <Box component="ul" sx={{ m: 0, pl: 2.5, mt: 1 }}>
                        {aiAnalysis
                            .split("\n")
                            .map((line) => line.replace(/^[*\-•]\s*/, "").replace(/\*\*/g, "").trim())
                            .filter((line) => line.length > 0)
                            .map((line, index) => (
                                <Typography
                                    component="li"
                                    key={index}
                                    variant="body2"
                                    sx={{ mb: 0.75, lineHeight: 1.6, color: "text.primary" }}
                                >
                                    {line}
                                </Typography>
                            ))}
                    </Box>
                )}
            </Paper>


            {/* Hàng 1: 4 KPI */}
            <Grid container spacing={2} sx={{ mb: 3 }}>
                {kpiCards.map((card) => (
                    <Grid key={card.label} size={{ xs: 12, sm: 6, md: 3 }}>
                        <Card sx={{ borderLeft: `4px solid ${card.color}` }}>
                            <CardContent>
                                <Typography variant="body2" color="text.secondary">
                                    {card.label}
                                </Typography>
                                <Typography variant="h5" sx={{ fontWeight: 700, color: card.color, mt: 1 }}>
                                    {card.value}
                                </Typography>
                            </CardContent>
                        </Card>
                    </Grid>
                ))}
            </Grid>

            {/* Hàng 2: Biểu đồ */}
            <Grid container spacing={2} sx={{ mb: 3 }}>
                <Grid size={{ xs: 12, md: 7 }}>
                    <Paper sx={{ p: 2, height: 360 }}>
                        <Typography variant="subtitle1" sx={{ fontWeight: 600, mb: 2 }}>
                            Doanh thu theo tháng (Năm {nam})
                        </Typography>
                        <ResponsiveContainer width="100%" height="85%">
                            <BarChart data={data.doanhThuTheoThang}>
                                <CartesianGrid strokeDasharray="3 3" />
                                <XAxis dataKey="thang" tickFormatter={(t) => `T${t}`} />
                                <YAxis tickFormatter={(v) => `${(v / 1_000_000).toFixed(0)}tr`} />
                                <Tooltip
                                    labelFormatter={(t) => `Tháng ${t}`}
                                    formatter={(v) => [formatVND(Number(v ?? 0)), "Doanh thu"]}
                                />
                                <Bar dataKey="doanhThu" fill="#059669" radius={[6, 6, 0, 0]} />
                            </BarChart>
                        </ResponsiveContainer>
                    </Paper>
                </Grid>

                <Grid size={{ xs: 12, md: 5 }}>
                    <Paper sx={{ p: 2, height: 360 }}>
                        <Typography variant="subtitle1" sx={{ fontWeight: 600, mb: 2 }}>
                            Cơ cấu trạng thái đơn
                        </Typography>
                        <ResponsiveContainer width="100%" height="85%">
                            <PieChart>
                                <Pie data={pieData} dataKey="value" nameKey="name" cx="50%" cy="50%" outerRadius={90} label>
                                    {pieData.map((_, idx) => (
                                        <Cell key={idx} fill={COLORS[idx % COLORS.length]} />
                                    ))}
                                </Pie>
                                <Tooltip />
                                <Legend />
                            </PieChart>
                        </ResponsiveContainer>
                    </Paper>
                </Grid>
            </Grid>

            {/* Hàng 3: Top phòng */}
            <Paper sx={{ p: 2 }}>
                <Typography variant="subtitle1" sx={{ fontWeight: 600, mb: 2 }}>
                    Top phòng doanh thu cao nhất
                </Typography>
                <TableContainer>
                    <Table size="small">
                        <TableHead>
                            <TableRow>
                                <TableCell>Tên phòng</TableCell>
                                <TableCell align="right">Số lượt đặt</TableCell>
                                <TableCell align="right">Doanh thu</TableCell>
                            </TableRow>
                        </TableHead>
                        <TableBody>
                            {data.topPhongDoanhThu.length === 0 ? (
                                <TableRow>
                                    <TableCell colSpan={3} align="center">
                                        Chưa có dữ liệu thanh toán trong năm {nam}.
                                    </TableCell>
                                </TableRow>
                            ) : (
                                data.topPhongDoanhThu.map((p) => (
                                    <TableRow key={p.phongId} hover>
                                        <TableCell>{p.tenPhong}</TableCell>
                                        <TableCell align="right">{p.soLuotDat}</TableCell>
                                        <TableCell align="right" sx={{ fontWeight: 600, color: "#059669" }}>
                                            {formatVND(p.doanhThu)}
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
