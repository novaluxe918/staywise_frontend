import { useEffect, useState } from "react";
import {
    Box,
    Container,
    Typography,
    Button,
    Tabs,
    Tab,
    Skeleton,
} from "@mui/material";
import {
    ArrowRight,
    Home,
    Trees,
    Waves,
    Building2,
    Tent,
    Sparkles,
} from "lucide-react";
import { useNavigate } from "react-router-dom";

import type { HomeStay, TheLoaiHomeStayResponse } from "../../types/homestay";
import {
    getAllTheLoaiHomeStay,
    layHomeStayTheoTheLoai,
} from "../../services/homestayService";
import HomeStayCard from "../../page/client/card/HomeStayCard";

interface Props {
    visible?: boolean;
}

// Map icon tương ứng với từng value thể loại (không cần ảnh từ DB)
const getCategoryIcon = (value: string) => {
    const key = value.toLowerCase();
    if (key.includes("villa") || key.includes("biet_thu")) return <Building2 size={18} />;
    if (key.includes("bien") || key.includes("beach")) return <Waves size={18} />;
    if (key.includes("rung") || key.includes("nui") || key.includes("farm")) return <Trees size={18} />;
    if (key.includes("camp") || key.includes("glamping")) return <Tent size={18} />;
    return <Home size={18} />;
};

function DiscoverSection({ visible = true }: Props) {
    const navigate = useNavigate();

    const [danhSachTheLoai, setDanhSachTheLoai] = useState<TheLoaiHomeStayResponse[]>([]);
    const [selectedTab, setSelectedTab] = useState<string>("");
    
    // Cache lại dữ liệu đã fetch để khi bấm qua lại giữa các tab không phải gọi lại API
    const [cacheHomeStay, setCacheHomeStay] = useState<Record<string, HomeStay[]>>({});
    const [loadingCategory, setLoadingCategory] = useState(true);
    const [loadingList, setLoadingList] = useState(false);

    // 1. Chỉ lấy danh sách thể loại trước
    useEffect(() => {
        let isMounted = true;
        const fetchCategories = async () => {
            try {
                const theLoai = await getAllTheLoaiHomeStay();
                if (!isMounted) return;
                setDanhSachTheLoai(theLoai);
                if (theLoai.length > 0) {
                    setSelectedTab(theLoai[0].value);
                }
            } catch (error) {
                console.error("Lỗi lấy danh sách thể loại:", error);
            } finally {
                if (isMounted) setLoadingCategory(false);
            }
        };
        fetchCategories();
        return () => { isMounted = false; };
    }, []);

    // 2. Chỉ gọi API lấy HomeStay của tab đang được chọn (nếu chưa có trong cache)
    useEffect(() => {
        if (!selectedTab || cacheHomeStay[selectedTab]) return;

        let isMounted = true;
        const fetchByTab = async () => {
            try {
                setLoadingList(true);
                const data = await layHomeStayTheoTheLoai(selectedTab);
                if (!isMounted) return;
                setCacheHomeStay((prev) => ({
                    ...prev,
                    [selectedTab]: data,
                }));
            } catch (error) {
                console.error(`Lỗi lấy HomeStay loại ${selectedTab}:`, error);
                if (isMounted) {
                    setCacheHomeStay((prev) => ({ ...prev, [selectedTab]: [] }));
                }
            } finally {
                if (isMounted) setLoadingList(false);
            }
        };

        fetchByTab();
        return () => { isMounted = false; };
    }, [selectedTab, cacheHomeStay]);

    const currentList = cacheHomeStay[selectedTab] || [];
    const currentCategoryObj = danhSachTheLoai.find((c) => c.value === selectedTab);

    return (
        <Box
            sx={{
                py: { xs: 7, md: 11 },
                bgcolor: "#fff",
                opacity: visible ? 1 : 0,
                transform: visible ? "translateY(0)" : "translateY(35px)",
                transition: "all 0.8s ease",
            }}
        >
            <Container maxWidth="lg">
                {/* Header + Nút xem tất cả */}
                <Box
                    sx={{
                        display: "flex",
                        flexDirection: { xs: "column", md: "row" },
                        justifyContent: "space-between",
                        alignItems: { xs: "flex-start", md: "flex-end" },
                        mb: 4,
                        gap: 2,
                    }}
                >
                    <Box>
                        <Typography
                            sx={{
                                color: "#15803D",
                                fontSize: 13,
                                fontWeight: 700,
                                letterSpacing: 1.5,
                                mb: 1,
                                textTransform: "uppercase",
                                display: "flex",
                                alignItems: "center",
                                gap: 0.8,
                            }}
                        >
                            <Sparkles size={15} /> Khám phá StayWise
                        </Typography>

                        <Typography
                            variant="h4"
                            sx={{
                                fontWeight: 800,
                                color: "#172B24",
                                fontSize: { xs: 25, md: 34 },
                            }}
                        >
                            Tìm chỗ nghỉ theo phong cách của bạn
                        </Typography>
                    </Box>

                    {selectedTab && (
                        <Button
                            onClick={() =>
                                navigate(`/kham-pha?loaiHinh=${encodeURIComponent(selectedTab)}`)
                            }
                            endIcon={<ArrowRight size={16} />}
                            sx={{
                                color: "#15803D",
                                fontWeight: 700,
                                textTransform: "none",
                                px: 2,
                                py: 1,
                                borderRadius: 2,
                                bgcolor: "#F0FDF4",
                                "&:hover": { bgcolor: "#DCFCE7" },
                            }}
                        >
                            Xem tất cả {currentCategoryObj?.label}
                        </Button>
                    )}
                </Box>

                {/* Thanh Tab chọn thể loại (Thay thế cho ảnh đại diện danh mục) */}
                {!loadingCategory && danhSachTheLoai.length > 0 && (
                    <Box sx={{ borderBottom: 1, borderColor: "divider", mb: 4 }}>
                        <Tabs
                            value={selectedTab}
                            onChange={(_, newValue) => setSelectedTab(newValue)}
                            variant="scrollable"
                            scrollButtons="auto"
                            sx={{
                                "& .MuiTabs-indicator": {
                                    backgroundColor: "#15803D",
                                    height: 3,
                                    borderRadius: "3px 3px 0 0",
                                },
                                "& .MuiTab-root": {
                                    textTransform: "none",
                                    fontWeight: 600,
                                    fontSize: 15,
                                    color: "#64748B",
                                    minHeight: 52,
                                    "&.Mui-selected": {
                                        color: "#15803D",
                                        fontWeight: 700,
                                    },
                                },
                            }}
                        >
                            {danhSachTheLoai.map((category) => (
                                <Tab
                                    key={category.value}
                                    value={category.value}
                                    icon={getCategoryIcon(category.value)}
                                    iconPosition="start"
                                    label={category.label}
                                />
                            ))}
                        </Tabs>
                    </Box>
                )}
                
                {loadingCategory || loadingList ? (
                    <Box
                        sx={{
                            display: "grid",
                            gridTemplateColumns: {
                                xs: "1fr",
                                sm: "repeat(2, minmax(0, 1fr))",
                                md: "repeat(4, minmax(0, 1fr))",
                            },
                            gap: 2.5,
                        }}
                    >
                        {[1, 2, 3, 4].map((item) => (
                            <Skeleton
                                key={item}
                                variant="rectangular"
                                height={290}
                                sx={{ borderRadius: 3 }}
                            />
                        ))}
                    </Box>
                ) : currentList.length > 0 ? (
                    <Box
                        sx={{
                            display: "grid",
                            gridTemplateColumns: {
                                xs: "1fr",
                                sm: "repeat(2, minmax(0, 1fr))",
                                md: "repeat(4, minmax(0, 1fr))",
                            },
                            gap: 2.5,
                        }}
                    >
                        {currentList.slice(0, 8).map((homeStay) => (
                            <HomeStayCard key={homeStay.id} homeStay={homeStay} />
                        ))}
                    </Box>
                ) : (
                    <Typography
                        color="text.secondary"
                        sx={{ py: 6, textAlign: "center", bgcolor: "#F8FAFC", borderRadius: 3 }}
                    >
                        Chưa có chỗ nghỉ nào thuộc loại hình này.
                    </Typography>
                )}
            </Container>
        </Box>
    );
}

export default DiscoverSection;