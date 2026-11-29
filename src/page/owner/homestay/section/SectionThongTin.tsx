
import {
  Box,
  Grid,
  MenuItem,
  Paper,
  Stack,
  TextField,
  Typography,
} from "@mui/material";
import { House, MapPin } from "lucide-react";

import type { ChangeEvent } from "react";
import type { HomeStayRequest, TheLoaiHomeStayResponse } from "../../../../types/homestay";
import type { PhuongXa, TinhThanh } from "../../../../types/diaChi";


interface Props {
  form: HomeStayRequest;
  xuLyThayDoi: (
    e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => void;

  chonTinhThanh: (value: string) => void;

  danhSachTinhThanh: TinhThanh[];
  danhSachPhuongXa: PhuongXa[];
  danhSachTheLoai: TheLoaiHomeStayResponse[];
  dangTaiTheLoai: boolean;
}

const fieldSx = {
  "& .MuiOutlinedInput-root": {
    borderRadius: "12px",
    backgroundColor: "#fff",
    fontSize: 14,

    "& fieldset": {
      borderColor: "#e2e8f0",
    },

    "&:hover fieldset": {
      borderColor: "#94a3b8",
    },

    "&.Mui-focused fieldset": {
      borderColor: "#15803d",
      borderWidth: 1.5,
    },
  },

  "& .MuiInputLabel-root": {
    fontSize: 13,
  },

  "& .MuiInputLabel-root.Mui-focused": {
    color: "#15803d",
  },
};

export default function SectionThongTin({
  form,
  xuLyThayDoi,
  chonTinhThanh,
  danhSachTinhThanh,
  danhSachPhuongXa,
  danhSachTheLoai,
  dangTaiTheLoai,
}: Props) {
  return (
    <Paper
      elevation={0}
      sx={{
        border: "1px solid #e5ebe7",
        borderRadius: "18px",
        overflow: "hidden",
        backgroundColor: "#fff",
        boxShadow: "0 4px 24px rgba(15, 23, 42, 0.04)",
      }}
    >
      {/* Header section */}
      <Box
        sx={{
          px: { xs: 2, md: 3 },
          py: 2,
          borderBottom: "1px solid #edf1ee",
        }}
      >
        <Box sx={{ display: "flex", alignItems: "center", gap: 1.5 }}>
          <Box
            sx={{
              width: 42,
              height: 42,
              borderRadius: "12px",
              bgcolor: "#e8f5ed",
              color: "#15803d",
              display: "grid",
              placeItems: "center",
            }}
          >
            <House size={20} />
          </Box>

          <Box>
            <Typography
              sx={{
                fontSize: 15,
                fontWeight: 750,
                color: "#172b24",
              }}
            >
              Thông tin cơ sở
            </Typography>

            <Typography
              sx={{
                fontSize: 12,
                color: "#718078",
                mt: 0.3,
              }}
            >
              Thông tin nhận diện và địa chỉ HomeStay
            </Typography>
          </Box>
        </Box>
      </Box>

      {/* Nội dung */}
      <Box sx={{ p: { xs: 2, md: 3 } }}>
        <Grid container spacing={2}>
          {/* Tên HomeStay */}
          <Grid size={{ xs: 12 }}>
            <TextField
              fullWidth
              required
              size="small"
              label="Tên cơ sở HomeStay"
              name="tenHomeStay"
              value={form.tenHomeStay}
              onChange={xuLyThayDoi}
              placeholder="Ví dụ: Pine Hill Serenity Villa"
              sx={fieldSx}
            />
          </Grid>

          {/* Mô tả */}
          <Grid size={{ xs: 12 }}>
            <TextField
              fullWidth
              required
              multiline
              rows={4}
              size="small"
              label="Mô tả giới thiệu HomeStay"
              name="moTa"
              value={form.moTa}
              onChange={xuLyThayDoi}
              placeholder="Giới thiệu không gian, kiến trúc, cảnh quan và trải nghiệm..."
              sx={fieldSx}
            />
          </Grid>

          {/* Thể loại */}
          <Grid size={{ xs: 12, md: 6 }}>
            <TextField
              select
              fullWidth
              required
              size="small"
              label="Thể loại cơ sở"
              name="theLoaiHomeStay"
              value={form.theLoaiHomeStay}
              onChange={xuLyThayDoi}
              disabled={dangTaiTheLoai}
              sx={fieldSx}
            >
              <MenuItem value="" disabled>
                {dangTaiTheLoai
                  ? "Đang tải thể loại..."
                  : "Chọn thể loại"}
              </MenuItem>

              {danhSachTheLoai.map((item) => (
                <MenuItem key={item.value} value={item.value}>
                  {item.label}
                </MenuItem>
              ))}
            </TextField>
          </Grid>

          {/* Số điện thoại */}
          <Grid size={{ xs: 12, md: 6 }}>
            <TextField
              fullWidth
              required
              size="small"
              type="tel"
              label="Số điện thoại"
              name="soDienThoai"
              value={form.soDienThoai}
              onChange={xuLyThayDoi}
              placeholder="09xxxxxxxx"
              sx={fieldSx}
            />
          </Grid>

          {/* Email */}
          <Grid size={{ xs: 12 }}>
            <TextField
              fullWidth
              required
              size="small"
              type="email"
              label="Email liên hệ"
              name="email"
              value={form.email}
              onChange={xuLyThayDoi}
              placeholder="homestay@example.com"
              sx={fieldSx}
            />
          </Grid>

          {/* Địa chỉ */}
          <Grid size={{ xs: 12 }}>
            <Box
              sx={{
                display: "flex",
                alignItems: "center",
                gap: 1,
                mb: 1,
              }}
            >
              <MapPin size={17} color="#15803d" />

              <Typography
                sx={{
                  fontSize: 13,
                  fontWeight: 700,
                  color: "#263b32",
                }}
              >
                Địa chỉ cơ sở
              </Typography>
            </Box>
          </Grid>

          {/* Tỉnh thành */}
          <Grid size={{ xs: 12, md: 4 }}>
            <TextField
              select
              fullWidth
              required
              size="small"
              label="Tỉnh / Thành phố"
              name="tinhThanh"
              value={form.tinhThanh}
              onChange={(e) => chonTinhThanh(e.target.value)}
              sx={fieldSx}
            >
              <MenuItem value="" disabled>
                Chọn tỉnh/thành phố
              </MenuItem>

              {danhSachTinhThanh.map((tinh) => (
                <MenuItem key={tinh.code} value={tinh.name}>
                  {tinh.name}
                </MenuItem>
              ))}
            </TextField>
          </Grid>

          {/* Phường xã */}
          <Grid size={{ xs: 12, md: 4 }}>
            <TextField
              select
              fullWidth
              required
              size="small"
              label="Phường / Xã"
              name="phuongXa"
              value={form.phuongXa}
              onChange={xuLyThayDoi}
              disabled={!form.tinhThanh}
              sx={fieldSx}
            >
              <MenuItem value="" disabled>
                Chọn phường/xã
              </MenuItem>

              {danhSachPhuongXa.map((phuong) => (
                <MenuItem key={phuong.code} value={phuong.name}>
                  {phuong.name}
                </MenuItem>
              ))}
            </TextField>
          </Grid>

          {/* Địa chỉ chi tiết */}
          <Grid size={{ xs: 12, md: 4 }}>
            <TextField
              fullWidth
              required
              size="small"
              label="Địa chỉ chi tiết"
              name="diaChi"
              value={form.diaChi}
              onChange={xuLyThayDoi}
              placeholder="Số nhà, tên đường..."
              sx={fieldSx}
            />
          </Grid>
        </Grid>
      </Box>
    </Paper>
  );
}
