import {
  Bell,
  ChevronDown,
  Building2,
  UserRound,
  LogOut,
  Home,
  ShieldCheck,
  MessageCircle,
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
  Menu,
  MenuItem,
  Select,
  Stack,
  Toolbar,
  Tooltip,
  Typography,
  type SelectChangeEvent,
} from "@mui/material";
import { useCallback, useEffect, useState, type MouseEvent } from "react";
import { useNavigate } from "react-router-dom";

import { useAuth } from "../../context/AuthContext";
import { useHomeStay } from "../../context/HomeStayContext";
import { getThongTinHoSo, layThongTinNguoiDung } from "../../services/nguoiDungService";
import thongBaoService from "../../services/thongBaoService";
import type { NguoiDungResponse } from "../../types/nguoiDung";
import type { ThongBao } from "../../types/thongBaoTypes";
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

const MENU_ORIGIN = {
  anchorOrigin: { vertical: "bottom" as const, horizontal: "right" as const },
  transformOrigin: { vertical: "top" as const, horizontal: "right" as const },
};

const ICON_BTN_SX = {
  width: 44,
  height: 44,
  borderRadius: "14px",
  border: "1px solid #e2e8f0",
  bgcolor: "rgba(248, 250, 252, 0.9)",
  color: "#475569",
  transition: "all 0.2s",
  "&:hover": { bgcolor: "#ecfdf5", borderColor: "#6ee7b7", color: "#059669" },
};

export default function HeaderOwner() {
  const navigate = useNavigate();
  const { nguoiDung, dangXuat } = useAuth();
  const { danhSachHomeStay, homeStayDangChon, setHomeStayDangChon, dangTaiHomeStay } = useHomeStay();

  const [hoSoXacMinh, setHoSoXacMinh] = useState<NguoiDungResponse | null>(null);
  const [anchorUser, setAnchorUser] = useState<HTMLElement | null>(null);
  const [anchorNotif, setAnchorNotif] = useState<HTMLElement | null>(null);
  const [danhSachThongBao, setDanhSachThongBao] = useState<ThongBao[]>([]);
  const [soThongBaoChuaDoc, setSoThongBaoChuaDoc] = useState(0);
  const [dangTaiThongBao, setDangTaiThongBao] = useState(false);

  const daXacMinh = hoSoXacMinh?.trangThaiXacMinh === "DA_XAC_MINH";
  const hoTen = nguoiDung?.hoTen?.replace(/\+/g, " ") || "Chủ HomeStay";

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

  // Gộp polling hồ sơ xác minh & thông báo mỗi 30s
  useEffect(() => {
    if (!nguoiDung?.id) {
      setHoSoXacMinh(null);
      setDanhSachThongBao([]);
      setSoThongBaoChuaDoc(0);
      return;
    }

    let active = true;
    const fetchAll = async () => {
      try {
        const data = await layThongTinNguoiDung();
        if (active) setHoSoXacMinh(data);
      } catch {
        if (active) setHoSoXacMinh(null);
      }
      await taiThongBao();
    };

    void fetchAll();
    const timer = setInterval(fetchAll, 30000);
    return () => {
      active = false;
      clearInterval(timer);
    };
  }, [nguoiDung?.id, taiThongBao]);

  const handleOpenNotif = async (e: MouseEvent<HTMLElement>) => {
    setAnchorNotif(e.currentTarget);
    setDangTaiThongBao(true);
    try {
      await taiThongBao();
    } finally {
      setDangTaiThongBao(false);
    }
  };

  const handleLogout = async () => {
    setAnchorUser(null);
    await dangXuat();
    window.location.href = "/";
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

  const handleClickThongBao = async (item: ThongBao) => {
    try {
      if (!item.daDoc) {
        await thongBaoService.danhDauDaDoc(item.id);
        setDanhSachThongBao((prev) =>
          prev.map((tb) => (tb.id === item.id ? { ...tb, daDoc: true } : tb))
        );
        setSoThongBaoChuaDoc((prev) => Math.max(0, prev - 1));
      }
      setAnchorNotif(null);
      if (item.duongDan) navigate(item.duongDan);
    } catch (error) {
      console.error("Lỗi đánh dấu thông báo:", error);
      toast.error("Không thể cập nhật thông báo. Vui lòng thử lại!");
    }
  };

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
        {/* BÊN TRÁI: Chọn cơ sở */}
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
                displayEmpty
                value={homeStayDangChon}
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
        </Stack>

        {/* BÊN PHẢI: Hỗ trợ, thông báo & tài khoản */}
        <Stack direction="row" spacing={1.5} sx={{ alignItems: "center" }}>
          <Tooltip title="Hỗ trợ trực tuyến">
            <IconButton onClick={() => navigate("/chat")} sx={ICON_BTN_SX}>
              <MessageCircle size={19} strokeWidth={2.1} />
            </IconButton>
          </Tooltip>

          <Tooltip title="Thông báo">
            <IconButton
              onClick={handleOpenNotif}
              sx={{
                ...ICON_BTN_SX,
                ...(anchorNotif && { bgcolor: "#ecfdf5", borderColor: "#6ee7b7", color: "#059669" }),
              }}
            >
              <Badge
                badgeContent={soThongBaoChuaDoc}
                color="error"
                invisible={soThongBaoChuaDoc === 0}
                max={99}
                sx={{ "& .MuiBadge-badge": { fontSize: 10, fontWeight: 700, minWidth: 18, height: 18, border: "2px solid #fff" } }}
              >
                <Bell size={19} strokeWidth={2.1} />
              </Badge>
            </IconButton>
          </Tooltip>

          {/* Menu thông báo */}
          <Menu
            anchorEl={anchorNotif}
            open={Boolean(anchorNotif)}
            onClose={() => setAnchorNotif(null)}
            {...MENU_ORIGIN}
            slotProps={{
              paper: { sx: { ...MENU_PAPER_SX, width: 380, maxWidth: "calc(100vw - 32px)", maxHeight: 450, overflowY: "auto" } },
            }}
          >
            <Box sx={{ px: 2.5, py: 1.8, display: "flex", alignItems: "center", justifyContent: "space-between", bgcolor: "#f0fdf4" }}>
              <Typography sx={{ fontWeight: 700, fontSize: 15 }}>Thông báo hệ thống</Typography>
              {soThongBaoChuaDoc > 0 && (
                <Chip
                  label={`${soThongBaoChuaDoc} chưa đọc`}
                  size="small"
                  sx={{ height: 22, fontSize: 11, fontWeight: 700, bgcolor: "#fee2e2", color: "#dc2626" }}
                />
              )}
            </Box>
            <Divider />

            {dangTaiThongBao ? (
              <Box sx={{ py: 4, textAlign: "center" }}>
                <Typography color="text.secondary" sx={{ fontSize: 13 }}>Đang tải thông báo...</Typography>
              </Box>
            ) : danhSachThongBao.length === 0 ? (
              <Box sx={{ py: 4, textAlign: "center" }}>
                <Bell size={28} color="#94a3b8" />
                <Typography sx={{ mt: 1, fontSize: 13, color: "#64748b" }}>Bạn chưa có thông báo nào</Typography>
              </Box>
            ) : (
              danhSachThongBao.map((item) => (
                <MenuItem
                  key={item.id}
                  onClick={() => void handleClickThongBao(item)}
                  sx={{
                    whiteSpace: "normal",
                    py: 1.8,
                    px: 2,
                    alignItems: "flex-start",
                    bgcolor: item.daDoc ? "#fff" : "#f0fdf4",
                    "&:hover": { bgcolor: "#ecfdf5" },
                  }}
                >
                  <Stack direction="row" spacing={1.5} sx={{ width: "100%", alignItems: "flex-start" }}>
                    <Box
                      sx={{
                        p: 1,
                        borderRadius: "12px",
                        bgcolor: item.daDoc ? "#f1f5f9" : "#dcfce7",
                        color: item.daDoc ? "#64748b" : "#15803d",
                        display: "flex",
                        height: "fit-content",
                      }}
                    >
                      <Bell size={18} />
                    </Box>
                    <Box sx={{ flex: 1, minWidth: 0 }}>
                      <Typography sx={{ fontSize: 13, fontWeight: item.daDoc ? 500 : 700, color: "#0f172a", lineHeight: 1.5 }}>
                        {item.noiDung}
                      </Typography>
                      <Typography sx={{ mt: 0.6, fontSize: 11, color: "#94a3b8" }}>
                        {new Date(item.ngayTao).toLocaleString("vi-VN")}
                      </Typography>
                    </Box>
                    {!item.daDoc && (
                      <Box sx={{ width: 8, height: 8, borderRadius: "50%", bgcolor: "#16a34a", mt: 0.7, flexShrink: 0 }} />
                    )}
                  </Stack>
                </MenuItem>
              ))
            )}
          </Menu>

          <Divider orientation="vertical" flexItem sx={{ my: 2.2, borderColor: "#e2e8f0" }} />

          {/* Nút hồ sơ tài khoản */}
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
                <Typography noWrap sx={{ fontSize: 13.5, fontWeight: 700, lineHeight: 1.3 }}>{hoTen}</Typography>
                {daXacMinh && <ShieldCheck size={14} color="#10b981" className="shrink-0" />}
              </div>
              <Typography sx={{ fontSize: 11.5, color: "#64748b", fontWeight: 500 }}>Chủ HomeStay</Typography>
            </div>
          </Button>

          {/* Menu tài khoản */}
          <Menu
            anchorEl={anchorUser}
            open={Boolean(anchorUser)}
            onClose={() => setAnchorUser(null)}
            {...MENU_ORIGIN}
            slotProps={{ paper: { sx: { ...MENU_PAPER_SX, width: 255, p: 1 } } }}
          >
            <div className="mb-1.5 rounded-xl bg-slate-50 px-3.5 py-2.5">
              <Typography noWrap sx={{ fontWeight: 700, fontSize: 14 }}>{hoTen}</Typography>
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

            <MenuItem
              onClick={() => void handleDangKyHomeStay()}
              sx={{ ...MENU_ITEM_SX, fontWeight: 600, "&:hover": { bgcolor: "#ecfdf5", color: "#047857" } }}
            >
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
            <MenuItem
              onClick={() => void handleLogout()}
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
