import { useEffect, useState } from "react";
import {
  Box,
  Button,
  Divider,
  IconButton,
  MenuItem,
  Paper,
  Popover,
  Stack,
  TextField,
  Typography,
} from "@mui/material";
import {
  Search,
  MapPin,
  CalendarDays,
  Users,
  Plus,
  Minus,
} from "lucide-react";
import { useNavigate } from "react-router-dom";

import { GREEN } from "../../constants/homeConstants";
import type { TinhThanh } from "../../types/diaChi";
import { layDanhSachTinhThanh } from "../../services/diaChiService";
import { toast } from "../../utils/toast";
import { getAllTheLoaiHomeStay } from "../../services/homestayService";
import type { FormTimKiem, TheLoaiHomeStayResponse } from "../../types/homestay";

const fieldStyle = {
  "& .MuiOutlinedInput-root": {
    borderRadius: "14px",
    bgcolor: "#F8FAFC",
    "& fieldset": { borderColor: "#E2E8F0" },
    "&:hover fieldset": { borderColor: GREEN },
    "&.Mui-focused fieldset": { borderColor: GREEN },
  },
  "& .MuiInputBase-input": {
    fontSize: 13.5,
    fontWeight: 500,
  },
};

function SearchBox() {
  const navigate = useNavigate();

  const [danhSachTheLoai, setDanhSachTheLoai] = useState<TheLoaiHomeStayResponse[]>([]);
  const [danhSachTinhThanh, setDanhSachTinhThanh] = useState<TinhThanh[]>([]);
  const [dangTai, setDangTai] = useState(false);
  const [anchorKhach, setAnchorKhach] = useState<HTMLElement | null>(null);

  const [form, setForm] = useState<FormTimKiem>({
    loaiHomeStay: "",
    maTinhThanh: "",
    ngayNhanPhong: "",
    ngayTraPhong: "",
    soNguoiLon: 2,
    soTreEm: 0,
  });

  const homNay = new Date().toLocaleDateString("en-CA");

  const ngayTraToiThieu = form.ngayNhanPhong
    ? (() => {
      const d = new Date(`${form.ngayNhanPhong}T00:00:00`);
      d.setDate(d.getDate() + 1);
      return d.toLocaleDateString("en-CA");
    })()
    : homNay;

  const capNhatForm = <K extends keyof FormTimKiem>(field: K, value: FormTimKiem[K]) => {
    setForm((prev) => ({ ...prev, [field]: value }));
  };

  useEffect(() => {
    const taiDuLieu = async () => {
      try {
        setDangTai(true);
        const [theLoai, tinhThanh] = await Promise.all([
          getAllTheLoaiHomeStay(),
          layDanhSachTinhThanh(),
        ]);
        setDanhSachTheLoai(theLoai);
        setDanhSachTinhThanh(tinhThanh);
      } catch (error) {
        console.error("Lỗi tải dữ liệu tìm kiếm:", error);
        toast.error("Không thể tải dữ liệu tìm kiếm!");
      } finally {
        setDangTai(false);
      }
    };

    taiDuLieu();
  }, []);

  const xuLyTimKiem = () => {
    if (!form.maTinhThanh)
      return toast.error("Vui lòng chọn tỉnh/thành phố!");

    if (!form.ngayNhanPhong || !form.ngayTraPhong)
      return toast.error("Vui lòng chọn ngày nhận và trả phòng!");

    if (form.ngayNhanPhong < homNay)
      return toast.error("Ngày nhận phòng không hợp lệ!");

    if (form.ngayTraPhong <= form.ngayNhanPhong)
      return toast.error("Ngày trả phòng phải sau ngày nhận phòng!");

    const tinhDuocChon = danhSachTinhThanh.find(
      (tinh) => Number(tinh.code) === Number(form.maTinhThanh)
    );

    if (!tinhDuocChon)
      return toast.error("Không tìm thấy tỉnh/thành phố đã chọn!");

    const soNguoi = form.soNguoiLon + form.soTreEm;

    const params = new URLSearchParams();

    params.set("tinhThanh", tinhDuocChon.name);
    params.set("ngayNhanPhong", form.ngayNhanPhong);
    params.set("ngayTraPhong", form.ngayTraPhong);
    params.set("soNguoi", String(soNguoi));

    if (form.loaiHomeStay) {
      params.set("loaiHomeStay", form.loaiHomeStay);
    }

    navigate(`/homestay?${params.toString()}`);
  };

  const tatCaTabTheLoai = [
    { value: "", label: "Tất cả chỗ nghỉ" },
    ...danhSachTheLoai,
  ];

  const chuoiHienThiKhach = `${form.soNguoiLon} người lớn${form.soTreEm > 0 ? `, ${form.soTreEm} trẻ em` : ""
    }`;

  return (
    <Paper
      elevation={0}
      sx={{
        width: "100%",
        maxWidth: 1060,
        mx: "auto",
        borderRadius: "24px",
        p: { xs: 2, md: 3 },
        bgcolor: "#FFFFFF",
        border: "1px solid #E2E8F0",
        boxShadow:
          "0 20px 50px -12px rgba(15, 23, 42, 0.16), 0 8px 20px -6px rgba(21, 128, 61, 0.1)",
      }}
    >
      {/* Thanh thể loại 1 hàng ngang duy nhất, tự cuộn ngang nếu tràn trên mobile */}
      <Stack
        direction="row"
        spacing={1}
        sx={{
          mb: 2.5,
          overflowX: "auto",
          flexWrap: "nowrap",
          pb: 0.5,
          "&::-webkit-scrollbar": { display: "none" },
          scrollbarWidth: "none",
        }}
      >
        {tatCaTabTheLoai.map((item) => {
          const isSelected = form.loaiHomeStay === item.value;
          return (
            <Button
              key={item.value}
              size="small"
              onClick={() => capNhatForm("loaiHomeStay", item.value)}
              sx={{
                px: 2.2,
                py: 0.75,
                borderRadius: "999px",
                fontSize: 12.5,
                fontWeight: 700,
                textTransform: "none",
                whiteSpace: "nowrap",
                flexShrink: 0,
                bgcolor: isSelected ? GREEN : "#F1F5F9",
                color: isSelected ? "#FFFFFF" : "#475569",
                "&:hover": {
                  bgcolor: isSelected ? "#166534" : "#E2E8F0",
                },
              }}
            >
              {item.label}
            </Button>
          );
        })}
      </Stack>

      {/* Hàng nhập liệu */}
      <Box
        sx={{
          display: "grid",
          gridTemplateColumns: {
            xs: "1fr",
            sm: "repeat(2, 1fr)",
            md: "1.3fr 1fr 1fr 1.2fr auto",
          },
          gap: 1.5,
          alignItems: "end",
        }}
      >
        {/* 1. Địa điểm */}
        <Box>
          <LabelField icon={<MapPin size={15} color={GREEN} />} text="Địa điểm" />
          <TextField
            select
            fullWidth
            size="small"
            value={form.maTinhThanh}
            disabled={dangTai}
            slotProps={{ select: { displayEmpty: true } }}
            onChange={(e) =>
              capNhatForm(
                "maTinhThanh",
                e.target.value === "" ? "" : Number(e.target.value)
              )
            }
            sx={fieldStyle}
          >
            <MenuItem value="">
              <span style={{ color: "#94A3B8" }}>Bạn muốn đi đâu?</span>
            </MenuItem>
            {danhSachTinhThanh.map((tinh) => (
              <MenuItem key={tinh.code} value={tinh.code}>
                {tinh.name}
              </MenuItem>
            ))}
          </TextField>
        </Box>

        {/* 2. Ngày nhận phòng */}
        <Box>
          <LabelField icon={<CalendarDays size={15} color={GREEN} />} text="Nhận phòng" />
          <TextField
            type="date"
            fullWidth
            size="small"
            value={form.ngayNhanPhong}
            slotProps={{ htmlInput: { min: homNay } }}
            onChange={(e) => {
              const value = e.target.value;
              setForm((prev) => ({
                ...prev,
                ngayNhanPhong: value,
                ngayTraPhong: prev.ngayTraPhong <= value ? "" : prev.ngayTraPhong,
              }));
            }}
            sx={fieldStyle}
          />
        </Box>

        {/* 3. Ngày trả phòng */}
        <Box>
          <LabelField icon={<CalendarDays size={15} color={GREEN} />} text="Trả phòng" />
          <TextField
            type="date"
            fullWidth
            size="small"
            value={form.ngayTraPhong}
            slotProps={{ htmlInput: { min: ngayTraToiThieu } }}
            disabled={!form.ngayNhanPhong}
            onChange={(e) => capNhatForm("ngayTraPhong", e.target.value)}
            sx={fieldStyle}
          />
        </Box>

        {/* 4. Số khách */}
        <Box>
          <LabelField icon={<Users size={15} color={GREEN} />} text="Số khách" />
          <Box
            onClick={(e) => setAnchorKhach(e.currentTarget)}
            sx={{
              height: 40,
              px: 1.75,
              borderRadius: "14px",
              bgcolor: "#F8FAFC",
              border: "1px solid #E2E8F0",
              display: "flex",
              alignItems: "center",
              cursor: "pointer",
              userSelect: "none",
              transition: "border-color 0.2s",
              "&:hover": { borderColor: GREEN },
            }}
          >
            <Typography noWrap sx={{ fontSize: 13.5, fontWeight: 500, color: "#1E293B" }}>
              {chuoiHienThiKhach}
            </Typography>
          </Box>

          <Popover
            open={Boolean(anchorKhach)}
            anchorEl={anchorKhach}
            onClose={() => setAnchorKhach(null)}
            anchorOrigin={{ vertical: "bottom", horizontal: "left" }}
            transformOrigin={{ vertical: "top", horizontal: "left" }}
            slotProps={{
              paper: {
                sx: {
                  mt: 1,
                  p: 2.5,
                  width: 280,
                  borderRadius: "18px",
                  boxShadow: "0 15px 40px rgba(15, 23, 42, 0.14)",
                  border: "1px solid #E2E8F0",
                },
              },
            }}
          >
            <Stack spacing={2}>
              <GuestCounterRow
                title="Người lớn"
                subtitle="Từ 13 tuổi trở lên"
                value={form.soNguoiLon}
                min={1}
                max={20}
                onChange={(val) => capNhatForm("soNguoiLon", val)}
              />
              <Divider />
              <GuestCounterRow
                title="Trẻ em"
                subtitle="Từ 2 – 12 tuổi"
                value={form.soTreEm}
                min={0}
                max={15}
                onChange={(val) => capNhatForm("soTreEm", val)}
              />
            </Stack>
          </Popover>
        </Box>

        {/* 5. Nút Tìm kiếm */}
        <Button
          variant="contained"
          startIcon={<Search size={18} />}
          onClick={xuLyTimKiem}
          sx={{
            height: 40,
            px: 3,
            borderRadius: "14px",
            bgcolor: GREEN,
            fontWeight: 700,
            fontSize: 14,
            textTransform: "none",
            whiteSpace: "nowrap",
            boxShadow: "none",
            "&:hover": {
              bgcolor: "#166534",
              boxShadow: "0 8px 20px rgba(21, 128, 61, 0.25)",
            },
          }}
        >
          Tìm kiếm
        </Button>
      </Box>
    </Paper>
  );
}

/* Sub-components giúp code gọn và dễ đọc */
function LabelField({ icon, text }: { icon: React.ReactNode; text: string }) {
  return (
    <Stack direction="row" spacing={0.8} sx={{ mb: 0.8, alignItems: "center" }}>
      {icon}
      <Typography sx={{ fontSize: 12, fontWeight: 700, color: "#334155" }}>
        {text}
      </Typography>
    </Stack>
  );
}

function GuestCounterRow({
  title,
  subtitle,
  value,
  min,
  max,
  onChange,
}: {
  title: string;
  subtitle: string;
  value: number;
  min: number;
  max: number;
  onChange: (val: number) => void;
}) {
  return (
    <Stack direction="row" sx={{ alignItems: "center", justifyContent: "space-between" }}>
      <Box>
        <Typography sx={{ fontSize: 14, fontWeight: 700, color: "#1E293B" }}>
          {title}
        </Typography>
        <Typography sx={{ fontSize: 12, color: "#64748B" }}>{subtitle}</Typography>
      </Box>

      <Stack direction="row" spacing={1.2} sx={{ alignItems: "center" }}>
        <IconButton
          size="small"
          disabled={value <= min}
          onClick={() => onChange(Math.max(min, value - 1))}
          sx={{ border: "1px solid #CBD5E1" }}
        >
          <Minus size={14} />
        </IconButton>

        <Typography sx={{ minWidth: 20, textAlign: "center", fontWeight: 700, fontSize: 14 }}>
          {value}
        </Typography>

        <IconButton
          size="small"
          disabled={value >= max}
          onClick={() => onChange(Math.min(max, value + 1))}
          sx={{ border: "1px solid #CBD5E1" }}
        >
          <Plus size={14} />
        </IconButton>
      </Stack>
    </Stack>
  );
}

export default SearchBox;