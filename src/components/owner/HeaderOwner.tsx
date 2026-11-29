import {
  Search,
  Bell,
  ChevronDown,
  Building2,
  UserRound,
  LogOut,
  Home,
  CheckCircle2,
  AlertCircle,
  Clock,
  ShieldCheck,
} from "lucide-react";
import {
  AppBar,
  Avatar,
  Badge,
  Box,
  Button,
  Chip,
  Divider,
  IconButton,
  InputAdornment,
  Menu,
  MenuItem,
  Select,
  Stack,
  TextField,
  Toolbar,
  Typography,
  type SelectChangeEvent,
} from "@mui/material";
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

import { useAuth } from "../../context/AuthContext";
import { useHomeStay } from "../../context/HomeStayContext";
import { getThongTinHoSo, layThongTinNguoiDung } from "../../services/nguoiDungService";
import type { NguoiDungResponse } from "../../types/nguoiDung";
import { toast } from "../../utils/toast";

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

export default function HeaderOwner() {
  const navigate = useNavigate();
  const { nguoiDung, dangXuat } = useAuth();
  const { danhSachHomeStay, homeStayDangChon, setHomeStayDangChon, dangTaiHomeStay } = useHomeStay();

  const [hoSoXacMinh, setHoSoXacMinh] = useState<NguoiDungResponse | null>(null);
  const [anchorUser, setAnchorUser] = useState<HTMLElement | null>(null);
  const [anchorNotif, setAnchorNotif] = useState<HTMLElement | null>(null);

  const trangThai = hoSoXacMinh?.trangThaiXacMinh;
  const daXacMinh = trangThai === "DA_XAC_MINH";
  const coThongBaoMoi = trangThai === "DA_XAC_MINH" || trangThai === "TU_CHOI";

  const hoTen = nguoiDung?.hoTen?.replace(/\+/g, " ") || "Chủ HomeStay";

  useEffect(() => {
    setHoSoXacMinh(null);
    if (!nguoiDung?.id) return;

    let active = true;
    const fetchStatus = async () => {
      try {
        const data = await layThongTinNguoiDung();
        if (active) setHoSoXacMinh(data);
      } catch {
        if (active) setHoSoXacMinh(null);
      }
    };

    void fetchStatus();
    const timer = setInterval(fetchStatus, 30000);
    return () => {
      active = false;
      clearInterval(timer);
    };
  }, [nguoiDung?.id]);

  const handleLogout = async () => {
    setAnchorUser(null);
    await dangXuat();
    navigate("/", { replace: true });
  };

  const handleDangKyHomeStay = async () => {
    setAnchorUser(null);
    try {
      const hoSo = await getThongTinHoSo();
      const actions: Record<string, () => void> = {
        DA_XAC_MINH: () => navigate("/dang-ky-homestay"),
        CHUA_XAC_MINH: () => toast.warning("Bạn chưa có hồ sơ xác minh!"),
        CHO_XAC_MINH: () => toast.info("Hồ sơ của bạn đang chờ quản trị viên xét duyệt!"),
        TU_CHOI: () =>
          toast.error(
            hoSo.lyDoTuChoiXacMinh
              ? `Hồ sơ bị từ chối: ${hoSo.lyDoTuChoiXacMinh}`
              : "Hồ sơ của bạn đã bị từ chối!"
          ),
      };
      actions[hoSo.trangThaiXacMinh]?.();
    } catch {
      toast.error("Không thể kiểm tra hồ sơ. Vui lòng thử lại!");
    }
  };

  // Cấu hình nội dung thông báo gọn gàng
  const thongBaoHienTai =
    trangThai === "DA_XAC_MINH"
      ? {
          icon: <CheckCircle2 size={20} />,
          bg: "#dcfce7",
          color: "#15803d",
          hover: "#f0fdf4",
          title: "Tài khoản đã được xác minh",
          desc: "Hồ sơ chủ nhà đã hợp lệ. Bạn có thể đăng ký mới và vận hành HomeStay ngay bây giờ.",
        }
      : trangThai === "TU_CHOI"
      ? {
          icon: <AlertCircle size={20} />,
          bg: "#fee2e2",
          color: "#dc2626",
          hover: "#fef2f2",
          title: "Hồ sơ cần bổ sung thông tin",
          desc: hoSoXacMinh?.lyDoTuChoiXacMinh || "Vui lòng kiểm tra và cập nhật lại thông tin hồ sơ của bạn.",
        }
      : trangThai === "CHUA_XAC_MINH" || trangThai === "CHO_XAC_MINH"
      ? {
          icon: <Clock size={20} />,
          bg: "#fef3c7",
          color: "#d97706",
          hover: "#fffbeb",
          title: "Hồ sơ đang chờ duyệt",
          desc: "Quản trị viên đang kiểm tra thông tin xác minh chủ HomeStay của bạn.",
        }
      : null;

  return (
    <AppBar
      position="fixed"
      elevation={0}
      sx={{
        left: { xs: 0, md: "288px" },
        width: { xs: "100%", md: "calc(100% - 288px)" },
        bgcolor: "rgba(255, 255, 255, 0.78)",
        backdropFilter: "blur(20px)",
        borderBottom: "1px solid rgba(226, 232, 240, 0.75)",
        boxShadow: "0 4px 24px -6px rgba(15, 23, 42, 0.04)",
        color: "#0f172a",
        zIndex: 900,
      }}
    >
      <Toolbar sx={{ height: 74, px: { xs: 2, md: 3.5 }, justifyContent: "space-between", gap: 2 }}>
        {/* BÊN TRÁI: Chọn cơ sở & Tìm kiếm */}
        <Stack direction="row" spacing={2} sx={{ flex: 1, minWidth: 0, alignItems: "center" }}>
          <div className="hidden sm:flex items-center gap-3 pl-3 pr-4 py-1.5 rounded-2xl bg-slate-50/90 border border-slate-200/90 min-w-[250px] max-w-[310px] transition-all hover:bg-white hover:border-emerald-300 hover:shadow-md hover:shadow-emerald-500/10">
            <div className="relative flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-emerald-500 to-teal-600 text-white shadow-sm shadow-emerald-500/30">
              <Building2 size={18} strokeWidth={2.2} />
              {danhSachHomeStay.length > 0 && (
                <span className="absolute -bottom-0.5 -right-0.5 h-2.5 w-2.5 rounded-full bg-green-500 ring-2 ring-white" />
              )}
            </div>

            <Box sx={{ minWidth: 0, flex: 1 }}>
              <Typography sx={{ fontSize: 10, fontWeight: 700, color: "#059669", letterSpacing: 0.9, textTransform: "uppercase" }}>
                Cơ sở đang quản lý
              </Typography>
              <Select
                variant="standard"
                disableUnderline
                fullWidth
                value={homeStayDangChon}
                displayEmpty
                disabled={dangTaiHomeStay || danhSachHomeStay.length === 0}
                onChange={(e: SelectChangeEvent<number | "">) => setHomeStayDangChon(e.target.value as number | "")}
                IconComponent={(props) => <ChevronDown size={16} {...props} style={{ color: "#64748b", right: 0 }} />}
                MenuProps={{ slotProps: { paper: { sx: { ...MENU_PAPER_SX, p: 0.5 } } } }}
                sx={{
                  fontSize: 13.5,
                  fontWeight: 700,
                  color: "#0f172a",
                  "& .MuiSelect-select": { py: 0, pr: "24px !important", overflow: "hidden", textOverflow: "ellipsis" },
                }}
              >
                {danhSachHomeStay.length === 0 && (
                  <MenuItem value="" disabled sx={{ fontSize: 13 }}>
                    {dangTaiHomeStay ? "Đang tải danh sách..." : "Chưa có HomeStay hoạt động"}
                  </MenuItem>
                )}
                {danhSachHomeStay.map((item) => (
                  <MenuItem
                    key={item.id}
                    value={item.id}
                    sx={{
                      fontSize: 13.5,
                      fontWeight: 600,
                      borderRadius: "10px",
                      py: 1,
                      "&.Mui-selected": { bgcolor: "#ecfdf5", color: "#047857", "&:hover": { bgcolor: "#d1fae5" } },
                    }}
                  >
                    {item.tenHomeStay}
                  </MenuItem>
                ))}
              </Select>
            </Box>
          </div>

          <TextField
            placeholder="Tìm mã đặt phòng, tên khách..."
            size="small"
            fullWidth
            sx={{
              maxWidth: 380,
              display: { xs: "none", lg: "flex" },
              "& .MuiOutlinedInput-root": {
                height: 44,
                borderRadius: "14px",
                bgcolor: "rgba(241, 245, 249, 0.75)",
                fontSize: 13.5,
                "& fieldset": { borderColor: "transparent" },
                "&:hover": { bgcolor: "rgba(241, 245, 249, 1)" },
                "&.Mui-focused": {
                  bgcolor: "#ffffff",
                  boxShadow: "0 8px 24px -4px rgba(16, 185, 129, 0.14)",
                  "& fieldset": { borderColor: "#10b981", borderWidth: "1.5px" },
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
                    <kbd className="rounded-md border border-slate-200 bg-white px-2 py-0.5 text-[11px] font-semibold text-slate-400">
                      ⌘K
                    </kbd>
                  </InputAdornment>
                ),
              },
            }}
          />
        </Stack>

        {/* BÊN PHẢI: Thông báo & Tài khoản */}
        <Stack direction="row" spacing={1.5} sx={{ alignItems: "center" }}>
          <IconButton
            onClick={(e) => setAnchorNotif(e.currentTarget)}
            sx={{
              width: 44,
              height: 44,
              borderRadius: "14px",
              border: "1px solid",
              bgcolor: anchorNotif ? "#ecfdf5" : "rgba(248, 250, 252, 0.9)",
              borderColor: anchorNotif ? "#6ee7b7" : "#e2e8f0",
              color: anchorNotif ? "#059669" : "#475569",
              "&:hover": { bgcolor: "#ecfdf5", borderColor: "#6ee7b7", color: "#059669" },
            }}
          >
            <Badge
              variant="dot"
              color="error"
              invisible={!coThongBaoMoi}
              sx={{ "& .MuiBadge-badge": { width: 9, height: 9, border: "2px solid #fff", top: 2, right: 2 } }}
            >
              <Bell size={19} strokeWidth={2.1} />
            </Badge>
          </IconButton>

          {/* Menu Thông báo */}
          <Menu
            anchorEl={anchorNotif}
            open={Boolean(anchorNotif)}
            onClose={() => setAnchorNotif(null)}
            anchorOrigin={{ vertical: "bottom", horizontal: "right" }}
            transformOrigin={{ vertical: "top", horizontal: "right" }}
            slotProps={{ paper: { sx: { ...MENU_PAPER_SX, width: 360, maxWidth: "calc(100vw - 32px)", overflow: "hidden" } } }}
          >
            <div className="flex items-center justify-between bg-gradient-to-r from-slate-50 to-emerald-50/70 px-5 py-3.5">
              <Typography sx={{ fontWeight: 700, fontSize: 15 }}>Thông báo hệ thống</Typography>
              {coThongBaoMoi && (
                <Chip label="1 mới" size="small" sx={{ height: 22, fontSize: 11, fontWeight: 700, bgcolor: "#fee2e2", color: "#dc2626" }} />
              )}
            </div>
            <Divider />
            {thongBaoHienTai && (
              <MenuItem
                onClick={() => setAnchorNotif(null)}
                sx={{ whiteSpace: "normal", py: 2, px: 2.5, alignItems: "flex-start", "&:hover": { bgcolor: thongBaoHienTai.hover } }}
              >
                <Stack direction="row" spacing={1.5}>
                  <Box sx={{ p: 1, borderRadius: "12px", bgcolor: thongBaoHienTai.bg, color: thongBaoHienTai.color, display: "flex", height: "fit-content" }}>
                    {thongBaoHienTai.icon}
                  </Box>
                  <Box>
                    <Typography sx={{ fontWeight: 700, fontSize: 13.5 }}>{thongBaoHienTai.title}</Typography>
                    <Typography sx={{ fontSize: 12.5, color: "#475569", mt: 0.4, lineHeight: 1.5 }}>{thongBaoHienTai.desc}</Typography>
                  </Box>
                </Stack>
              </MenuItem>
            )}
          </Menu>

          <Divider orientation="vertical" flexItem sx={{ my: 2.2, borderColor: "#e2e8f0" }} />

          {/* Nút Hồ sơ */}
          <Button
            onClick={(e) => setAnchorUser(e.currentTarget)}
            disableRipple
            endIcon={
              <ChevronDown
                size={16}
                style={{ color: "#64748b", transform: anchorUser ? "rotate(180deg)" : "none", transition: "transform 0.2s" }}
              />
            }
            sx={{
              gap: 1.25,
              pl: 0.8,
              pr: 1.4,
              py: 0.65,
              borderRadius: "16px",
              border: "1px solid",
              borderColor: anchorUser ? "#6ee7b7" : "transparent",
              bgcolor: anchorUser ? "#ecfdf5" : "transparent",
              color: "#0f172a",
              textTransform: "none",
              "&:hover": { bgcolor: "#f8fafc", borderColor: "#e2e8f0" },
            }}
          >
            <div className={`rounded-full p-[2px] ${daXacMinh ? "bg-gradient-to-tr from-emerald-500 to-teal-500" : "bg-slate-300"}`}>
              <Avatar
                src={nguoiDung?.anhDaiDien || undefined}
                alt={hoTen}
                sx={{ width: 36, height: 36, bgcolor: "#ecfdf5", color: "#047857", fontWeight: 700, fontSize: 14, border: "2px solid #fff" }}
              >
                {hoTen.charAt(0).toUpperCase()}
              </Avatar>
            </div>

            <div className="hidden sm:block text-left min-w-[90px] max-w-[155px]">
              <div className="flex items-center gap-1">
                <Typography noWrap sx={{ fontSize: 13.5, fontWeight: 700, lineHeight: 1.3 }}>
                  {hoTen}
                </Typography>
                {daXacMinh && <ShieldCheck size={14} color="#10b981" className="shrink-0" />}
              </div>
              <Typography sx={{ fontSize: 11.5, color: "#64748b", fontWeight: 500 }}>Chủ HomeStay</Typography>
            </div>
          </Button>

          {/* Menu Tài khoản */}
          <Menu
            anchorEl={anchorUser}
            open={Boolean(anchorUser)}
            onClose={() => setAnchorUser(null)}
            anchorOrigin={{ vertical: "bottom", horizontal: "right" }}
            transformOrigin={{ vertical: "top", horizontal: "right" }}
            slotProps={{ paper: { sx: { ...MENU_PAPER_SX, width: 255, p: 1 } } }}
          >
            <div className="mb-1.5 rounded-xl bg-slate-50 px-3.5 py-2.5">
              <Typography noWrap sx={{ fontWeight: 700, fontSize: 14 }}>
                {hoTen}
              </Typography>
              <Chip
                size="small"
                label={daXacMinh ? "Đối tác đã xác minh" : "Tài khoản chủ nhà"}
                sx={{
                  mt: 0.75,
                  height: 22,
                  fontSize: 11,
                  fontWeight: 600,
                  bgcolor: daXacMinh ? "#dcfce7" : "#e2e8f0",
                  color: daXacMinh ? "#15803d" : "#475569",
                }}
              />
            </div>

            <MenuItem onClick={handleDangKyHomeStay} sx={{ ...MENU_ITEM_SX, fontWeight: 600, "&:hover": { bgcolor: "#ecfdf5", color: "#047857" } }}>
              <Home size={18} />
              Đăng ký HomeStay mới
            </MenuItem>

            <MenuItem
              onClick={() => {
                setAnchorUser(null);
                navigate("/cap-nhat-thong-tin");
              }}
              sx={{ ...MENU_ITEM_SX, color: "#334155", "&:hover": { bgcolor: "#f1f5f9" } }}
            >
              <UserRound size={18} />
              Cập nhật hồ sơ cá nhân
            </MenuItem>

            <Divider sx={{ my: 0.75, borderColor: "#f1f5f9" }} />

            <MenuItem onClick={handleLogout} sx={{ ...MENU_ITEM_SX, fontWeight: 600, color: "#dc2626", "&:hover": { bgcolor: "#fef2f2" } }}>
              <LogOut size={18} />
              Đăng xuất
            </MenuItem>
          </Menu>
        </Stack>
      </Toolbar>
    </AppBar>
  );
}