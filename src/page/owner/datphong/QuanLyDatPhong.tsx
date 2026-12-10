import React, { useState } from 'react';
import {
  Box,
  Stack,
  Typography,
  Paper,
  TextField,
  InputAdornment,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  Button,
} from '@mui/material';
import type { SelectChangeEvent } from '@mui/material';
import { Search, FilterAltOff, FileDownload } from '@mui/icons-material';
import TableDatPhong from './TableDatPhong';

const QuanLyDatPhong: React.FC = () => {
  const [keyword, setKeyword] = useState<string>('');
  const [trangThai, setTrangThai] = useState<string>('ALL');
  const [theLoaiNguoi, setTheLoaiNguoi] = useState<string>('ALL');

  const handleResetFilter = (): void => {
    setKeyword('');
    setTrangThai('ALL');
    setTheLoaiNguoi('ALL');
  };

  return (
    <Box sx={{ width: '100%' }}>
      <Stack spacing={3}>
        {/* Header */}
        <Stack
          direction={{ xs: 'column', sm: 'row' }}
          spacing={2}
          sx={{
            justifyContent: 'space-between',
            alignItems: { xs: 'flex-start', sm: 'center' },
          }}
        >
          <Box>
            <Typography variant="h5" sx={{ fontWeight: 700 }} color="text.primary">
              Quản lý Đặt phòng
            </Typography>
            <Typography variant="body2" color="text.secondary">
              Quản lý danh sách đặt phòng, lịch nhận/trả phòng và trạng thái thanh toán.
            </Typography>
          </Box>

          <Button
            variant="outlined"
            startIcon={<FileDownload />}
            sx={{ textTransform: 'none', borderRadius: 2 }}
          >
            Xuất danh sách
          </Button>
        </Stack>

        {/* Thanh tìm kiếm & bộ lọc */}
        <Paper
          elevation={0}
          sx={{
            p: 2,
            borderRadius: 3,
            border: '1px solid',
            borderColor: 'divider',
          }}
        >
          <Stack
            direction={{ xs: 'column', md: 'row' }}
            spacing={2}
            sx={{ alignItems: 'center' }}
          >
            <TextField
              fullWidth
              size="small"
              value={keyword}
              onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
                setKeyword(e.target.value)
              }
              placeholder="Tìm theo mã đặt phòng, người dùng, phòng..."
              slotProps={{
                input: {
                  startAdornment: (
                    <InputAdornment position="start">
                      <Search fontSize="small" color="action" />
                    </InputAdornment>
                  ),
                },
              }}
            />

            <FormControl size="small" sx={{ minWidth: { xs: '100%', md: 200 } }}>
              <InputLabel>Trạng thái đặt phòng</InputLabel>
              <Select
                label="Trạng thái đặt phòng"
                value={trangThai}
                onChange={(e: SelectChangeEvent<string>) =>
                  setTrangThai(e.target.value)
                }
              >
                <MenuItem value="ALL">Tất cả trạng thái</MenuItem>
                <MenuItem value="CHO_XAC_NHAN">Chờ xác nhận</MenuItem>
                <MenuItem value="DA_XAC_NHAN">Đã xác nhận</MenuItem>
                <MenuItem value="DANG_O">Đang ở</MenuItem>
                <MenuItem value="DA_TRA_PHONG">Đã trả phòng</MenuItem>
                <MenuItem value="DA_HUY">Đã hủy</MenuItem>
              </Select>
            </FormControl>

            <FormControl size="small" sx={{ minWidth: { xs: '100%', md: 190 } }}>
              <InputLabel>Thể loại người</InputLabel>
              <Select
                label="Thể loại người"
                value={theLoaiNguoi}
                onChange={(e: SelectChangeEvent<string>) =>
                  setTheLoaiNguoi(e.target.value)
                }
              >
                <MenuItem value="ALL">Tất cả thể loại</MenuItem>
                <MenuItem value="CA_NHAN">Cá nhân</MenuItem>
                <MenuItem value="GIA_DINH">Gia đình</MenuItem>
                <MenuItem value="NHOM_BAN">Nhóm bạn</MenuItem>
                <MenuItem value="CONG_TAC">Công tác</MenuItem>
              </Select>
            </FormControl>

            <Button
              variant="outlined"
              color="inherit"
              startIcon={<FilterAltOff />}
              onClick={handleResetFilter}
              sx={{
                minWidth: { xs: '100%', md: 115 },
                textTransform: 'none',
                borderColor: 'divider',
              }}
            >
              Đặt lại
            </Button>
          </Stack>
        </Paper>

        {/* Bảng đặt phòng */}
        <TableDatPhong />
      </Stack>
    </Box>
  );
};

export default QuanLyDatPhong;