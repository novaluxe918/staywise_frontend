import React, { useEffect, useState } from "react";
import {
    Card,
    Avatar,
    Typography,
    Box,
    Chip,
    Divider,
    List,
    ListItemButton,
    IconButton,
    Button,
    Stack,
} from "@mui/material";
import {
    Camera,
    ShieldCheck,
    UserRound,
    FileBadge,
    Lock,
    Landmark,
    BellRing,
    ChevronRight,
    X,
    Check,
} from "lucide-react";

import { useUploadAnh } from "../../../hooks/useUploadAnh";
import { useAuth } from "../../../context/AuthContext";
import { toast } from "../../../utils/toast";
import {
    capNhatAnhDaiDien,
    layThongTinNguoiDung,
} from "../../../services/nguoiDungService";

interface ProfileSidebarProps {
    activeTab: string;
    onTabChange: (tabKey: string) => void;
}

const MENU_ITEMS = [
    { key: "personal", label: "Thông tin cá nhân & Liên hệ", icon: UserRound },
    { key: "legal", label: "Giấy tờ pháp lý & Kinh doanh", icon: FileBadge },
    { key: "security", label: "Bảo mật & Đăng nhập", icon: Lock },
    { key: "bank", label: "Tài khoản ngân hàng nhận tiền", icon: Landmark },
    { key: "notifications", label: "Cài đặt thông báo vận hành", icon: BellRing },
];

export const ProfileSidebar: React.FC<ProfileSidebarProps> = ({
    activeTab,
    onTabChange,
}) => {
    const { nguoiDung, capNhatNguoiDung } = useAuth();
    const { fileAnh, previewAnh, handleChonAnh, xoaAnh } = useUploadAnh();
    const [dangLuuAnh, setDangLuuAnh] = useState(false);

    const hoTen =
        nguoiDung?.hoTen?.replace(/\+/g, " ").trim() || "Chủ HomeStay";

    useEffect(() => {
        let active = true;
        const layThongTin = async () => {
            try {
                const data = await layThongTinNguoiDung();
                if (active) {
                    capNhatNguoiDung({ anhDaiDien: data.anhDaiDien });
                }
            } catch (error) {
                console.error("Lỗi lấy thông tin người dùng:", error);
            }
        };

        void layThongTin();
        return () => {
            active = false;
        };
    }, []);

    const handleLuuAnh = async () => {
        if (!fileAnh || dangLuuAnh) return;

        setDangLuuAnh(true);
        try {
            await capNhatAnhDaiDien(fileAnh);
            const data = await layThongTinNguoiDung();
            capNhatNguoiDung({ anhDaiDien: data.anhDaiDien });
            toast.success("Cập nhật ảnh đại diện thành công!");
            xoaAnh();
        } catch (error) {
            console.error(error);
            toast.error("Cập nhật ảnh đại diện thất bại!");
        } finally {
            setDangLuuAnh(false);
        }
    };

    return (
        <Card
            elevation={0}
            sx={{
                borderRadius: "24px",
                bgcolor: "rgba(255, 255, 255, 0.9)",
                backdropFilter: "blur(16px)",
                border: "1px solid rgba(226, 232, 240, 0.9)",
                boxShadow: "0 12px 32px -8px rgba(15, 23, 42, 0.06)",
                overflow: "hidden",
            }}
        >
            {/* Dải Banner Gradient trang trí phía trên */}
            <Box
                sx={{
                    height: 92,
                    background:
                        "linear-gradient(135deg, #059669 0%, #0d9488 55%, #14b8a6 100%)",
                    position: "relative",
                    overflow: "hidden",
                }}
            >
                <div className="pointer-events-none absolute -right-6 -top-8 h-32 w-32 rounded-full bg-white/15 blur-xl" />
                <div className="pointer-events-none absolute -bottom-10 left-4 h-28 w-28 rounded-full bg-emerald-200/20 blur-lg" />
            </Box>

            {/* Khu vực Avatar & Thông tin */}
            <Box sx={{ px: 3, pb: 3, textAlign: "center", mt: "-48px" }}>
                <Box sx={{ position: "relative", display: "inline-block", mb: 1.5 }}>
                    <Box
                        sx={{
                            p: "3px",
                            borderRadius: "50%",
                            bgcolor: "#ffffff",
                            boxShadow: "0 8px 20px -4px rgba(15, 23, 42, 0.14)",
                        }}
                    >
                        <Avatar
                            src={previewAnh || nguoiDung?.anhDaiDien || ""}
                            alt={hoTen}
                            sx={{
                                width: 92,
                                height: 92,
                                bgcolor: "#ecfdf5",
                                color: "#047857",
                                fontSize: 32,
                                fontWeight: 700,
                            }}
                        >
                            {hoTen.charAt(0).toUpperCase()}
                        </Avatar>
                    </Box>

                    {/* Nút chọn ảnh */}
                    <IconButton
                        component="label"
                        size="small"
                        aria-label="Đổi ảnh đại diện"
                        sx={{
                            position: "absolute",
                            bottom: 2,
                            right: 2,
                            width: 32,
                            height: 32,
                            bgcolor: "#10b981",
                            color: "#ffffff",
                            border: "2.5px solid #ffffff",
                            boxShadow: "0 4px 10px rgba(16, 185, 129, 0.35)",
                            transition: "all 0.2s",
                            "&:hover": {
                                bgcolor: "#059669",
                                transform: "scale(1.06)",
                            },
                        }}
                    >
                        <Camera size={15} strokeWidth={2.3} />
                        <input
                            hidden
                            type="file"
                            accept="image/*"
                            onChange={handleChonAnh}
                        />
                    </IconButton>
                </Box>

                {/* Thanh hành động khi có ảnh mới được chọn */}
                {fileAnh && (
                    <Box
                        sx={{
                            display: "flex",
                            flexDirection: "row",
                            justifyContent: "center",
                            gap: 1,
                            mb: 2,
                        }}
                    >
                        <Button
                            variant="contained"
                            size="small"
                            disabled={dangLuuAnh}
                            onClick={handleLuuAnh}
                            startIcon={<Check size={15} />}
                            sx={{
                                borderRadius: "10px",
                                textTransform: "none",
                                fontWeight: 600,
                                fontSize: 12.5,
                                px: 1.75,
                                bgcolor: "#10b981",
                                boxShadow: "0 4px 12px rgba(16, 185, 129, 0.25)",
                                "&:hover": { bgcolor: "#059669" },
                            }}
                        >
                            {dangLuuAnh ? "Đang lưu..." : "Lưu ảnh"}
                        </Button>
                        <Button
                            variant="outlined"
                            size="small"
                            disabled={dangLuuAnh}
                            onClick={() => xoaAnh()}
                            startIcon={<X size={15} />}
                            sx={{
                                borderRadius: "10px",
                                textTransform: "none",
                                fontWeight: 600,
                                fontSize: 12.5,
                                px: 1.5,
                                color: "#64748b",
                                borderColor: "#cbd5e1",
                                "&:hover": { bgcolor: "#f8fafc", borderColor: "#94a3b8" },
                            }}
                        >
                            Hủy
                        </Button>
                    </Box>
                )}

                {/* Tên & Huy hiệu xác minh */}
                <Box
                    sx={{
                        display: "flex",
                        flexDirection: "row",
                        alignItems: "center",
                        justifyContent: "center",
                        columnGap: 0.75,
                        mb: 0.5,
                    }}
                >
                    <Typography
                        sx={{
                            fontSize: 17,
                            fontWeight: 700,
                            color: "#0f172a",
                            lineHeight: 1.3,
                        }}
                    >
                        {hoTen}
                    </Typography>
                    <ShieldCheck size={18} color="#10b981" strokeWidth={2.3} />
                </Box>

                <Typography sx={{ fontSize: 13, color: "#64748b", mb: 1.5 }}>
                    Chủ cơ sở vận hành homestay
                </Typography>

                <Chip
                    label="Đối tác StayWise"
                    size="small"
                    sx={{
                        height: 24,
                        fontSize: 11.5,
                        fontWeight: 600,
                        bgcolor: "#ecfdf5",
                        color: "#047857",
                        border: "1px solid #a7f3d0",
                    }}
                />
            </Box>

            <Divider sx={{ borderColor: "#f1f5f9" }} />

            {/* Danh sách Tab điều hướng */}
            <List sx={{ p: 1.5 }}>
                {MENU_ITEMS.map((item) => {
                    const IconComponent = item.icon;
                    const isSelected = activeTab === item.key;

                    return (
                        <ListItemButton
                            key={item.key}
                            selected={isSelected}
                            onClick={() => onTabChange(item.key)}
                            sx={{
                                position: "relative",
                                borderRadius: "14px",
                                mb: 0.5,
                                py: 1.2,
                                px: 1.5,
                                gap: 1.5,
                                transition: "all 0.2s ease",
                                color: isSelected ? "#047857" : "#475569",
                                "&:hover": {
                                    bgcolor: isSelected ? "#ecfdf5" : "#f8fafc",
                                    color: isSelected ? "#047857" : "#0f172a",
                                },
                                "&.Mui-selected": {
                                    bgcolor: "#ecfdf5",
                                    "&:hover": { bgcolor: "#d1fae5" },
                                },
                            }}
                        >
                            {/* Vạch chỉ báo bên trái khi active */}
                            {isSelected && (
                                <Box
                                    sx={{
                                        position: "absolute",
                                        left: 0,
                                        top: "22%",
                                        bottom: "22%",
                                        width: 3.5,
                                        borderRadius: "0 4px 4px 0",
                                        bgcolor: "#10b981",
                                    }}
                                />
                            )}

                            {/* Ô Icon */}
                            <Box
                                sx={{
                                    width: 34,
                                    height: 34,
                                    borderRadius: "10px",
                                    display: "flex",
                                    alignItems: "center",
                                    justifyContent: "center",
                                    flexShrink: 0,
                                    transition: "all 0.2s",
                                    bgcolor: isSelected ? "#10b981" : "#f1f5f9",
                                    color: isSelected ? "#ffffff" : "#64748b",
                                    boxShadow: isSelected
                                        ? "0 4px 10px rgba(16, 185, 129, 0.25)"
                                        : "none",
                                }}
                            >
                                <IconComponent size={17} strokeWidth={2.1} />
                            </Box>

                            {/* Tiêu đề Tab */}
                            <Typography
                                sx={{
                                    flex: 1,
                                    fontSize: 13.5,
                                    fontWeight: isSelected ? 700 : 500,
                                    lineHeight: 1.35,
                                }}
                            >
                                {item.label}
                            </Typography>

                            <ChevronRight
                                size={16}
                                style={{
                                    color: isSelected ? "#10b981" : "#cbd5e1",
                                    transform: isSelected ? "translateX(2px)" : "none",
                                    transition: "transform 0.2s",
                                }}
                            />
                        </ListItemButton>
                    );
                })}
            </List>
        </Card>
    );
};