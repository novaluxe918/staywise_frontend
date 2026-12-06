import { NavLink } from "react-router-dom";
import {
  LayoutDashboard,
  Users,
  UserCheck,
  Building2,
  HandPlatter,
  Layers,
  Sparkles,
  Star,
  MessageSquarePlus,
  ShieldCheck,
  ChevronRight,
  BedSingle,
  Tag,
} from "lucide-react";
import { Box, Typography, Chip, Stack, patch } from "@mui/material";

import logo from "../../assets/logo.png";

export const DRAWER_WIDTH = 288;

const ADMIN_MENUS = [
  {
    title: "Điều hành hệ thống",
    items: [
      { text: "Tổng quan", path: "/admin/tong-quan", icon: LayoutDashboard },
      { text: "Quản lý tài khoản User", path: "/admin/users", icon: Users },
      { text: "Quản lý Chủ HomeStay", path: "/admin/chu-homestay", icon: UserCheck },
      { text: "Quản lý HomeStay", path: "/admin/homestays", icon: Building2 },
      { text: "Quản lý Giường", path:"/admin/giuong", icon: BedSingle},
      { text: "Quản lý Khuyến Mãi", path:"/admin/khuyen-mai", icon: Tag}
    ],
  },
  {
    title: "Danh mục & Tiện ích",
    items: [
      { text: "Quản lý Dịch vụ", path: "/admin/dich-vu", icon: HandPlatter },
      { text: "Thể loại tiện ích", path: "/admin/tien-ich", icon: Layers },
      { text: "Quản lý Tiện ích", path: "/admin/tien-ichcs", icon: Sparkles },
    ],
  },
  {
    title: "Chất lượng & Phản hồi",
    items: [
      { text: "Quản lý Đánh giá", path: "/admin/danh-gia", icon: Star },
      { text: "Quản lý Đề xuất", path: "/admin/de-xuat", icon: MessageSquarePlus },
    ],
  },
];

export default function SidebarAdmin() {
  return (
    <Box
      component="aside"
      sx={{
        position: "fixed",
        left: 0,
        top: 0,
        zIndex: 1200,
        width: DRAWER_WIDTH,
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
      {/* Brand Header */}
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
            boxShadow: "0 4px 12px rgba(0, 105, 92, 0.12)",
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
              <Box component="span" sx={{ color: "#00695c" }}>
                WISE
              </Box>
            </Typography>

            <Chip
              label="ADMIN"
              size="small"
              sx={{
                height: 18,
                borderRadius: "6px",
                background: "linear-gradient(135deg, #00695c 0%, #0d9488 100%)",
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
            Trung tâm điều hành nền tảng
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
        {ADMIN_MENUS.map((group) => (
          <Box key={group.title} sx={{ mb: 2.75 }}>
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
              {group.title}
            </Typography>

            <Stack spacing={0.6}>
              {group.items.map((item) => {
                const Icon = item.icon;

                return (
                  <Box
                    key={item.path}
                    component={NavLink}
                    to={item.path}
                    end={item.path === "/admin/tong-quan"}
                    sx={{
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "space-between",
                      px: 1.35,
                      py: 1.1,
                      borderRadius: "14px",
                      textDecoration: "none",
                      color: "#475569",
                      transition: "all 0.2s cubic-bezier(0.4, 0, 0.2, 1)",

                      "&:hover": {
                        bgcolor: "#f0fdf4",
                        color: "#00695c",
                        "& .menu-icon-wrap": {
                          bgcolor: "#ffffff",
                          color: "#00695c",
                          boxShadow: "0 2px 6px rgba(0, 105, 92, 0.1)",
                        },
                      },

                      "&.active": {
                        background:
                          "linear-gradient(135deg, #00695c 0%, #0d9488 100%)",
                        color: "#ffffff",
                        boxShadow: "0 8px 20px -4px rgba(0, 105, 92, 0.35)",

                        "& .menu-icon-wrap": {
                          bgcolor: "rgba(255, 255, 255, 0.18)",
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
                        {item.text}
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

      {/* Thẻ trạng thái quyền quản trị ở đáy */}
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
              "linear-gradient(135deg, rgba(236, 253, 245, 0.9) 0%, rgba(240, 253, 250, 0.9) 100%)",
            border: "1px solid #99f6e4",
          }}
        >
          <div className="relative flex h-3 w-3 shrink-0 items-center justify-center">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-teal-400 opacity-75" />
            <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-teal-600" />
          </div>

          <Box sx={{ flex: 1, minWidth: 0 }}>
            <Box sx={{ display: "flex", alignItems: "center", gap: 0.6 }}>
              <Typography
                sx={{
                  fontSize: 12.5,
                  fontWeight: 700,
                  color: "#004d40",
                }}
              >
                Phiên quản trị viên
              </Typography>
              <ShieldCheck size={14} color="#00695c" />
            </Box>

            <Typography
              sx={{
                mt: 0.2,
                fontSize: 11,
                color: "#00695c",
                opacity: 0.85,
              }}
            >
              Toàn quyền kiểm duyệt hệ thống
            </Typography>
          </Box>
        </Box>
      </Box>
    </Box>
  );
}