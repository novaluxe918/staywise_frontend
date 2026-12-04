import { NavLink } from "react-router-dom";
import {
  LayoutDashboard,
  BedDouble,
  CalendarCheck,
  Star,
  Building2,
  CalendarDays,
  ShieldCheck,
  ChevronRight,
  MessageCircleHeart,
  BedSingle,
  Tags,
} from "lucide-react";
import { Box, Typography, Chip, Stack } from "@mui/material";

import logo from "../../assets/logo.png";

const MENUS = [
  {
    title: "Nghiệp vụ vận hành",
    items: [
      { name: "Tổng quan", path: "/tong-quan", icon: LayoutDashboard },
      { name: "Quản lý Phòng", path: "/quan-ly-phong", icon: BedDouble },
      { name: "Bảng giá & Mùa vụ", path: "/gia-phong", icon: CalendarDays },
      { name: "Quản lý Đặt phòng", path: "/quan-ly-dat-phong", icon: CalendarCheck },
       { name: "Quản lý khuyến mãi", path: "/khuyen-mai", icon: Tags },
    ],
  },
  {
    title: "Khách hàng & Cơ sở",
    items: [
      { name: "Đánh giá từ khách", path: "/admin/danh-gia-tu-khach", icon: Star },
      { name: "Hồ sơ Homestay", path: "/ho-so", icon: Building2 },
      {
        name: "Đề xuất tiện ích / dịch vụ",
        path: "/de-xuat",
        icon: MessageCircleHeart,
      },
    ],
  },
];

export default function OwnerSidebar() {
  return (
    <Box
      component="aside"
      sx={{
        position: "fixed",
        left: 0,
        top: 0,
        zIndex: 1200,
        width: 288,
        height: "100vh",
        display: "flex",
        flexDirection: "column",
        bgcolor: "rgba(255, 255, 255, 0.86)",
        backdropFilter: "blur(20px)",
        WebkitBackdropFilter: "blur(20px)",
        borderRight: "1px solid rgba(226, 232, 240, 0.85)",
        boxShadow: "4px 0 28px -6px rgba(15, 23, 42, 0.04)",
      }}
    >
      {/* Brand Header (Cao 74px đồng bộ đường kẻ ngang với HeaderOwner) */}
      <Box
        sx={{
          display: "flex",
          alignItems: "center",
          gap: 1.5,
          px: 2.75,
          height: 74,
          flexShrink: 0,
          borderBottom: "1px solid rgba(226, 232, 240, 0.75)",
        }}
      >
        <Box
          sx={{
            width: 44,
            height: 44,
            flexShrink: 0,
            borderRadius: "13px",
            p: 0.6,
            bgcolor: "#ecfdf5",
            border: "1px solid #a7f3d0",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            boxShadow: "0 4px 12px rgba(16, 185, 129, 0.12)",
          }}
        >
          <Box
            component="img"
            src={logo}
            alt="StayWise Logo"
            sx={{
              width: "100%",
              height: "100%",
              objectFit: "contain",
              display: "block",
            }}
          />
        </Box>

        <Box sx={{ minWidth: 0 }}>
          <Box
            sx={{
              display: "flex",
              flexDirection: "row",
              alignItems: "center",
              gap: 0.8,
            }}
          >
            <Typography
              sx={{
                fontSize: 18.5,
                fontWeight: 900,
                letterSpacing: "-0.5px",
                color: "#0f172a",
                lineHeight: 1.1,
              }}
            >
              STAY
              <Box component="span" sx={{ color: "#059669" }}>
                WISE
              </Box>
            </Typography>

            <Chip
              label="HOST"
              size="small"
              sx={{
                height: 18,
                borderRadius: "6px",
                background: "linear-gradient(135deg, #10b981 0%, #0d9488 100%)",
                color: "#ffffff",
                fontSize: 9.5,
                fontWeight: 800,
                letterSpacing: 0.4,
                "& .MuiChip-label": { px: 0.8 },
              }}
            />
          </Box>

          <Typography
            sx={{
              mt: 0.35,
              fontSize: 11,
              fontWeight: 500,
              color: "#64748b",
              whiteSpace: "nowrap",
            }}
          >
            Quản trị cơ sở lưu trú
          </Typography>
        </Box>
      </Box>

      {/* Navigation Menu */}
      <Box
        component="nav"
        sx={{
          flex: 1,
          overflowY: "auto",
          px: 2,
          py: 2.5,
          "&::-webkit-scrollbar": { width: 4 },
          "&::-webkit-scrollbar-thumb": {
            bgcolor: "#cbd5e1",
            borderRadius: 10,
          },
        }}
      >
        {MENUS.map((menu) => (
          <Box key={menu.title} sx={{ mb: 3 }}>
            <Typography
              sx={{
                px: 1.5,
                mb: 1,
                fontSize: 10.5,
                fontWeight: 700,
                color: "#94a3b8",
                letterSpacing: "0.9px",
                textTransform: "uppercase",
              }}
            >
              {menu.title}
            </Typography>

            <Stack spacing={0.65}>
              {menu.items.map((item) => {
                const Icon = item.icon;

                return (
                  <Box
                    key={item.path}
                    component={NavLink}
                    to={item.path}
                    end={item.path === "/tong-quan"}
                    sx={{
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "space-between",
                      px: 1.35,
                      py: 1.15,
                      borderRadius: "14px",
                      textDecoration: "none",
                      color: "#475569",
                      transition: "all 0.2s cubic-bezier(0.4, 0, 0.2, 1)",

                      "&:hover": {
                        bgcolor: "#f1f5f9",
                        color: "#0f172a",
                        "& .menu-icon-wrap": {
                          bgcolor: "#ffffff",
                          color: "#059669",
                          boxShadow: "0 2px 6px rgba(15, 23, 42, 0.06)",
                        },
                      },

                      "&.active": {
                        background:
                          "linear-gradient(135deg, #10b981 0%, #0d9488 100%)",
                        color: "#ffffff",
                        boxShadow: "0 8px 20px -4px rgba(16, 185, 129, 0.35)",

                        "& .menu-icon-wrap": {
                          bgcolor: "rgba(255, 255, 255, 0.2)",
                          color: "#ffffff",
                          boxShadow: "none",
                        },

                        "& .menu-arrow": {
                          color: "#ffffff",
                          opacity: 0.9,
                          transform: "translateX(2px)",
                        },
                      },
                    }}
                  >
                    <Box
                      sx={{
                        display: "flex",
                        flexDirection: "row",
                        alignItems: "center",
                        gap: 1.5,
                      }}
                    >
                      <Box
                        className="menu-icon-wrap"
                        sx={{
                          width: 34,
                          height: 34,
                          borderRadius: "10px",
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          bgcolor: "#f8fafc",
                          color: "#64748b",
                          transition: "all 0.2s ease",
                          flexShrink: 0,
                        }}
                      >
                        <Icon size={18} strokeWidth={2.1} />
                      </Box>

                      <Typography
                        sx={{
                          fontSize: 13.5,
                          fontWeight: 600,
                          lineHeight: 1.3,
                        }}
                      >
                        {item.name}
                      </Typography>
                    </Box>

                    <Box
                      className="menu-arrow"
                      sx={{
                        display: "flex",
                        color: "#cbd5e1",
                        opacity: 0,
                        transition: "all 0.2s ease",
                      }}
                    >
                      <ChevronRight size={16} />
                    </Box>
                  </Box>
                );
              })}
            </Stack>
          </Box>
        ))}
      </Box>

      {/* Thẻ trạng thái hệ thống ở đáy */}
      <Box
        sx={{
          p: 2,
          borderTop: "1px solid rgba(226, 232, 240, 0.75)",
        }}
      >
        <Box
          sx={{
            display: "flex",
            alignItems: "center",
            gap: 1.5,
            p: 1.5,
            borderRadius: "16px",
            background:
              "linear-gradient(135deg, rgba(236, 253, 245, 0.85) 0%, rgba(240, 253, 250, 0.85) 100%)",
            border: "1px solid #a7f3d0",
          }}
        >
          {/* Đèn báo trạng thái có hiệu ứng ping */}
          <div className="relative flex h-3 w-3 shrink-0 items-center justify-center">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
            <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-emerald-500" />
          </div>

          <Box sx={{ flex: 1, minWidth: 0 }}>
            <Box sx={{ display: "flex", alignItems: "center", gap: 0.6 }}>
              <Typography
                sx={{
                  fontSize: 12.5,
                  fontWeight: 700,
                  color: "#065f46",
                }}
              >
                Hệ thống sẵn sàng
              </Typography>
              <ShieldCheck size={14} color="#059669" />
            </Box>

            <Typography
              sx={{
                mt: 0.2,
                fontSize: 11,
                color: "#047857",
                opacity: 0.85,
              }}
            >
              Kết nối & đồng bộ ổn định
            </Typography>
          </Box>
        </Box>
      </Box>
    </Box>
  );
}