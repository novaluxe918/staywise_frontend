import React, { useCallback, useEffect, useState } from "react";
import {
  AppBar,
  Toolbar,
  Box,
  IconButton,
  Badge,
  Avatar,
  Typography,
  Chip,
  Tooltip,
  MenuItem,
  Divider,
  Menu,
  Stack,
  TextField,
  InputAdornment,
  Button,
  CircularProgress,
} from "@mui/material";
import {
  Search,
  Bell,
  SlidersHorizontal,
  Sparkles,
  ChevronDown,
  LogOut,
  UserRound,
  ShieldCheck,
  MessageCircle,
} from "lucide-react";
import { useNavigate } from "react-router-dom";

import { DRAWER_WIDTH } from "./SidebarAdmin";
import { useAuth } from "../../context/AuthContext";
import { dangXuat } from "../../services/authService";
import type { ThongBao } from "../../types/thongBaoTypes";
import thongBaoService from "../../services/thongBaoService";

const MENU_PAPER_SX = {
  mt: 1.5,
  borderRadius: "18px",
  border: "1px solid rgba(226, 232, 240, 0.9)",
  boxShadow: "0 20px 44px -10px rgba(15, 23, 42, 0.14)",
};

const MENU_ITEM_SX = {
  py: 1.2,
  px: 1.5,
  borderRadius: "12px",
  gap: 1.5,
  fontSize: 13.5,
  fontWeight: 500,
};

const ICON_BTN_SX = {
  width: 44,
  height: 44,
  borderRadius: "14px",
  bgcolor: "rgba(248, 250, 252, 0.9)",
  border: "1px solid #e2e8f0",
  color: "#475569",
  transition: "all 0.2s",
  "&:hover": {
    bgcolor: "#f0fdf4",
    borderColor: "#99f6e4",
    color: "#00695c",
    transform: "translateY(-1px)",
  },
};

const MENU_ORIGIN = {
  anchorOrigin: { vertical: "bottom" as const, horizontal: "right" as const },
  transformOrigin: { vertical: "top" as const, horizontal: "right" as const },
};

export default function HeaderAdmin() {
  const navigate = useNavigate();
  const { nguoiDung, dangXuat: xoaPhienDangNhap } = useAuth();

  const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);
  const [anchorThongBao, setAnchorThongBao] = useState<null | HTMLElement>(null);
  const [danhSachThongBao, setDanhSachThongBao] = useState<ThongBao[]>([]);
  const [soThongBaoChuaDoc, setSoThongBaoChuaDoc] = useState(0);
  const [dangTaiThongBao, setDangTaiThongBao] = useState(false);

  const moDropDown = Boolean(anchorEl);
  const hoTen = nguoiDung?.hoTen?.replace(/\+/g, " ") || "Quản trị viên";

  const taiThongBao = useCallback(async () => {
    try {
      const [danhSach, soLuong] = await Promise.all([
        thongBaoService.layDanhSachThongBao(),
        thongBaoService.demThongBaoChuaDoc(),
      ]);
      setDanhSachThongBao(danhSach);
      setSoThongBaoChuaDoc(soLuong);
    } catch (error) {
      console.error("Lỗi tải thông báo:", error);
    }
  }, []);

  useEffect(() => {
    taiThongBao();
    const interval = setInterval(taiThongBao, 30000);
    return () => clearInterval(interval);
  }, [taiThongBao]);

  const handleLogout = async () => {
    setAnchorEl(null);
    try {
      await dangXuat();
    } catch (err) {
      console.error("Lỗi đăng xuất", err);
    } finally {
      await xoaPhienDangNhap();
      window.location.href = "/";
    }
  };

  const handleMoThongBao = async (event: React.MouseEvent<HTMLElement>) => {
    setAnchorThongBao(event.currentTarget);
    setDangTaiThongBao(true);
    try {
      await taiThongBao();
    } finally {
      setDangTaiThongBao(false);
    }
  };

  const handleClickThongBao = async (item: ThongBao) => {
    try {
      if (!item.daDoc) {
        await thongBaoService.danhDauDaDoc(item.id);
        setDanhSachThongBao((prev) =>
          prev.map((tb) => (tb.id === item.id ? { ...tb, daDoc: true } : tb))
        );
        setSoThongBaoChuaDoc((prev) => Math.max(0, prev - 1));
      }
      setAnchorThongBao(null);
      if (item.duongDan) navigate(item.duongDan);
    } catch (error) {
      console.error("Lỗi xử lý thông báo:", error);
    }
  };

  return (
    <AppBar
      position="fixed"
      elevation={0}
      sx={{
        zIndex: 1000,
        left: { xs: 0, md: `${DRAWER_WIDTH}px` },
        width: { xs: "100%", md: `calc(100% - ${DRAWER_WIDTH}px)` },
        bgcolor: "rgba(255, 255, 255, 0.78)",
        backdropFilter: "blur(20px)",
        WebkitBackdropFilter: "blur(20px)",
        borderBottom: "1px solid rgba(226, 232, 240, 0.75)",
        boxShadow: "0 4px 24px -6px rgba(15, 23, 42, 0.04)",
        color: "#0f172a",
      }}
    >
      <Toolbar sx={{ justifyContent: "space-between", height: 74, px: { xs: 2, md: 3.5 }, gap: 2 }}>
        {/* Thanh tìm kiếm */}
        <TextField
          placeholder="Tìm kiếm homestay, người dùng, đánh giá..."
          size="small"
          fullWidth
          sx={{
            maxWidth: { xs: 260, md: 420 },
            "& .MuiOutlinedInput-root": {
              height: 44,
              borderRadius: "14px",
              bgcolor: "rgba(241, 245, 249, 0.75)",
              fontSize: 13.5,
              transition: "all 0.2s ease",
              "& fieldset": { borderColor: "transparent" },
              "&:hover": { bgcolor: "rgba(241, 245, 249, 1)" },
              "&.Mui-focused": {
                bgcolor: "#ffffff",
                boxShadow: "0 8px 24px -4px rgba(0, 105, 92, 0.14)",
                "& fieldset": { borderColor: "#0d9488", borderWidth: "1.5px" },
              },
            },
          }}
          slotProps={{
            input: {
              startAdornment: (
                <InputAdornment position="start">
                  <Search size={17} color="#64748b" />
                </InputAdornment>
              ),
              endAdornment: (
                <InputAdornment position="end">
                  <kbd className="hidden sm:inline-block rounded-md border border-slate-200 bg-white px-2 py-0.5 text-[11px] font-semibold text-slate-400">
                    ⌘K
                  </kbd>
                </InputAdornment>
              ),
            },
          }}
        />

        {/* Cụm công cụ & Tài khoản */}
        <Stack direction="row" spacing={1.5} sx={{ alignItems: "center" }}>
          <Chip
            icon={<Sparkles size={14} color="#00695c" />}
            label="Live System"
            sx={{
              bgcolor: "#ecfdf5",
              color: "#00695c",
              fontWeight: 700,
              fontSize: 12,
              height: 34,
              borderRadius: "12px",
              border: "1px solid #99f6e4",
              display: { xs: "none", sm: "inline-flex" },
              "& .MuiChip-icon": { ml: 1 },
            }}
          />

          <Tooltip title="Hộp thư hỗ trợ Owner">
            <IconButton onClick={() => navigate("/admin/chat")} sx={ICON_BTN_SX}>
              <MessageCircle size={19} strokeWidth={2.1} />
            </IconButton>
          </Tooltip>

          <IconButton onClick={handleMoThongBao} sx={{ color: "text.primary" }}>
            <Badge badgeContent={soThongBaoChuaDoc} color="error" max={99}>
              <Bell size={19} strokeWidth={2.1} />
            </Badge>
          </IconButton>

          <Menu
            anchorEl={anchorThongBao}
            open={Boolean(anchorThongBao)}
            onClose={() => setAnchorThongBao(null)}
            slotProps={{ paper: { sx: { width: 360, maxHeight: 450, borderRadius: 2, mt: 1 } } }}
          >
            <Box sx={{ px: 2, py: 1.5 }}>
              <Typography sx={{ fontWeight: 700 }}>Thông báo</Typography>
              <Typography variant="caption" color="text.secondary">
                Bạn có {soThongBaoChuaDoc} thông báo chưa đọc
              </Typography>
            </Box>
            <Divider />

            {dangTaiThongBao ? (
              <Box sx={{ display: "flex", justifyContent: "center", p: 3 }}>
                <CircularProgress size={24} />
              </Box>
            ) : danhSachThongBao.length === 0 ? (
              <Box sx={{ p: 3, textAlign: "center" }}>
                <Typography color="text.secondary">Bạn chưa có thông báo nào.</Typography>
              </Box>
            ) : (
              danhSachThongBao.map((item) => (
                <MenuItem
                  key={item.id}
                  onClick={() => handleClickThongBao(item)}
                  sx={{
                    whiteSpace: "normal",
                    alignItems: "flex-start",
                    py: 1.5,
                    bgcolor: item.daDoc ? "transparent" : "rgba(21, 128, 61, 0.08)",
                  }}
                >
                  <Box sx={{ width: "100%" }}>
                    <Typography variant="body2" sx={{ fontWeight: item.daDoc ? 400 : 700 }}>
                      {item.noiDung}
                    </Typography>
                    <Typography variant="caption" color="text.secondary">
                      {new Date(item.ngayTao).toLocaleString("vi-VN")}
                    </Typography>
                  </Box>
                </MenuItem>
              ))
            )}
          </Menu>

          <Tooltip title="Cấu hình nhanh">
            <IconButton sx={ICON_BTN_SX}>
              <SlidersHorizontal size={18} strokeWidth={2.1} />
            </IconButton>
          </Tooltip>

          <Divider orientation="vertical" flexItem sx={{ my: 2.2, borderColor: "#e2e8f0" }} />

          {/* Nút Hồ sơ Quản trị viên */}
          <Button
            onClick={(e) => setAnchorEl(e.currentTarget)}
            disableRipple
            endIcon={
              <ChevronDown
                size={16}
                style={{
                  color: "#64748b",
                  transform: moDropDown ? "rotate(180deg)" : "none",
                  transition: "transform 0.2s",
                }}
              />
            }
            sx={{
              gap: 1.25,
              pl: 0.8,
              pr: 1.4,
              py: 0.65,
              borderRadius: "16px",
              border: "1px solid",
              borderColor: moDropDown ? "#99f6e4" : "transparent",
              bgcolor: moDropDown ? "#f0fdf4" : "transparent",
              color: "#0f172a",
              textTransform: "none",
              "&:hover": { bgcolor: "#f8fafc", borderColor: "#e2e8f0" },
            }}
          >
            <div className="rounded-full bg-gradient-to-tr from-[#00695c] to-teal-500 p-[2px]">
              <Avatar
                alt={hoTen}
                src={nguoiDung?.anhDaiDien || undefined}
                sx={{
                  width: 36,
                  height: 36,
                  bgcolor: "#ecfdf5",
                  color: "#00695c",
                  fontWeight: 700,
                  fontSize: 14,
                  border: "2px solid #ffffff",
                }}
              >
                {hoTen.charAt(0).toUpperCase()}
              </Avatar>
            </div>

            <Box sx={{ display: { xs: "none", md: "block" }, textAlign: "left", minWidth: 90, maxWidth: 155 }}>
              <Stack direction="row" spacing={0.5} sx={{ alignItems: "center" }}>
                <Typography noWrap sx={{ fontSize: 13.5, fontWeight: 700, color: "#0f172a", lineHeight: 1.3 }}>
                  {hoTen}
                </Typography>
                <ShieldCheck size={14} color="#00695c" style={{ flexShrink: 0 }} />
              </Stack>
              <Typography sx={{ fontSize: 11.5, color: "#00695c", fontWeight: 600 }}>Super Admin</Typography>
            </Box>
          </Button>

          {/* Dropdown tài khoản */}
          <Menu
            anchorEl={anchorEl}
            open={moDropDown}
            onClose={() => setAnchorEl(null)}
            {...MENU_ORIGIN}
            slotProps={{ paper: { sx: { ...MENU_PAPER_SX, width: 255, p: 1 } } }}
          >
            <div className="mb-1.5 rounded-xl bg-slate-50 px-3.5 py-2.5">
              <Typography noWrap sx={{ fontWeight: 700, fontSize: 14 }}>{hoTen}</Typography>
              {nguoiDung?.email && (
                <Typography noWrap sx={{ color: "#64748b", fontSize: 12, mt: 0.2 }}>
                  {nguoiDung.email}
                </Typography>
              )}
              <Chip
                size="small"
                label="Quản trị viên cấp cao"
                sx={{ mt: 0.8, height: 22, fontSize: 11, fontWeight: 600, bgcolor: "#dcfce7", color: "#00695c" }}
              />
            </div>

            <MenuItem
              onClick={() => {
                setAnchorEl(null);
                navigate("/cap-nhat-thong-tin");
              }}
              sx={{ ...MENU_ITEM_SX, color: "#334155", "&:hover": { bgcolor: "#f0fdf4", color: "#00695c" } }}
            >
              <UserRound size={18} />
              Cập nhật thông tin
            </MenuItem>

            <Divider sx={{ my: 0.75, borderColor: "#f1f5f9" }} />

            <MenuItem
              onClick={handleLogout}
              sx={{ ...MENU_ITEM_SX, fontWeight: 600, color: "#dc2626", "&:hover": { bgcolor: "#fef2f2" } }}
            >
              <LogOut size={18} />
              Đăng xuất
            </MenuItem>
          </Menu>
        </Stack>
      </Toolbar>
    </AppBar>
  );
}
