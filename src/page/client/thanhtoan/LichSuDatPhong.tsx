import React, { useState } from 'react';
import {
  Box,
  Container,
  Stack,
  Typography,
  Tabs,
  Tab,
  Card,
  CardContent,
  Grid,
  Chip,
  Divider,
  Button,
  TextField,
  InputAdornment,
  Paper,
} from '@mui/material';
import {
  Search,
  CalendarMonth,
  Payment,
  StarRate,
  CancelOutlined,
  Replay,
  VisibilityOutlined,
  NotesOutlined,
  PeopleOutlineOutlined,
} from '@mui/icons-material';

type TabStatus =
  | 'ALL'
  | 'CHO_XAC_NHAN'
  | 'DA_XAC_NHAN'
  | 'DANG_O'
  | 'DA_TRA_PHONG'
  | 'DA_HUY';

const LichSuDatPhong: React.FC = () => {
  const [currentTab, setCurrentTab] = useState<TabStatus>('ALL');
  const [keyword, setKeyword] = useState<string>('');

  const handleTabChange = (
    _event: React.SyntheticEvent,
    newValue: TabStatus
  ): void => {
    setCurrentTab(newValue);
  };

  return (
    <Container maxWidth="lg" sx={{ py: 4 }}>
      <Stack spacing={3}>
        {/* Tiêu đề trang */}
        <Box>
          <Typography variant="h5" sx={{ fontWeight: 700 }} color="text.primary">
            Lịch sử đặt phòng của tôi
          </Typography>
          <Typography variant="body2" color="text.secondary">
            Theo dõi trạng thái đơn đặt phòng, thông tin thanh toán và đánh giá lưu trú.
          </Typography>
        </Box>

        {/* Thanh Tabs lọc nhanh theo TrangThaiDatPhong & Ô tìm kiếm */}
        <Paper
          elevation={0}
          sx={{
            borderRadius: 3,
            border: '1px solid',
            borderColor: 'divider',
            overflow: 'hidden',
          }}
        >
          <Tabs
            value={currentTab}
            onChange={handleTabChange}
            variant="scrollable"
            scrollButtons="auto"
            sx={{
              px: 2,
              borderBottom: '1px solid',
              borderColor: 'divider',
              bgcolor: '#f8fafc',
            }}
          >
            <Tab label="Tất cả" value="ALL" sx={{ textTransform: 'none', fontWeight: 600 }} />
            <Tab label="Chờ xác nhận" value="CHO_XAC_NHAN" sx={{ textTransform: 'none', fontWeight: 600 }} />
            <Tab label="Đã xác nhận" value="DA_XAC_NHAN" sx={{ textTransform: 'none', fontWeight: 600 }} />
            <Tab label="Đang lưu trú" value="DANG_O" sx={{ textTransform: 'none', fontWeight: 600 }} />
            <Tab label="Đã trả phòng" value="DA_TRA_PHONG" sx={{ textTransform: 'none', fontWeight: 600 }} />
            <Tab label="Đã hủy" value="DA_HUY" sx={{ textTransform: 'none', fontWeight: 600 }} />
          </Tabs>

          <Box sx={{ p: 2 }}>
            <TextField
              fullWidth
              size="small"
              value={keyword}
              onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
                setKeyword(e.target.value)
              }
              placeholder="Tìm kiếm theo mã đặt phòng (#maDatPhong) hoặc tên phòng..."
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
          </Box>
        </Paper>

        {/* Danh sách các thẻ Lịch sử đặt phòng */}
        <Stack spacing={2.5}>
          {/* Thẻ mẫu 1: Đơn sắp tới / Chờ xác nhận (Có nút Hủy phòng) */}
          <Card
            elevation={0}
            sx={{
              borderRadius: 3,
              border: '1px solid',
              borderColor: 'divider',
            }}
          >
            <CardContent sx={{ p: 2.5 }}>
              {/* Dòng trên cùng: Mã đơn, Ngày đặt & Trạng thái */}
              <Stack
                direction={{ xs: 'column', sm: 'row' }}
                spacing={1}
                sx={{
                  justifyContent: 'space-between',
                  alignItems: { xs: 'flex-start', sm: 'center' },
                }}
              >
                <Stack direction="row" spacing={1.5} sx={{ alignItems: 'center' }}>
                  <Typography variant="subtitle1" color="primary" sx={{ fontWeight: 700 }}>
                    #maDatPhong
                  </Typography>
                  <Typography variant="caption" color="text.secondary">
                    Ngày đặt: ngayDat
                  </Typography>
                </Stack>

                <Chip
                  size="small"
                  label="trangThaiDatPhong (Chờ xác nhận)"
                  color="warning"
                  sx={{ fontWeight: 600 }}
                />
              </Stack>

              <Divider sx={{ my: 2 }} />

              {/* Phần nội dung chính: Ảnh phòng + Thông tin entity */}
              <Grid container spacing={2.5} sx={{ alignItems: 'center' }}>
                {/* Khung ảnh phòng đại diện */}
                <Grid size={{ xs: 12, sm: 3 }}>
                  <Box
                    sx={{
                      height: 120,
                      borderRadius: 2.5,
                      bgcolor: '#e2e8f0',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      color: 'text.secondary',
                      fontSize: 13,
                      fontWeight: 500,
                    }}
                  >
                    Ảnh phòng (phong)
                  </Box>
                </Grid>

                {/* Thông tin chi tiết đặt phòng */}
                <Grid size={{ xs: 12, sm: 6 }}>
                  <Typography variant="subtitle1" sx={{ fontWeight: 700 }}>
                    phong.tenPhong
                  </Typography>

                  <Stack spacing={0.75} sx={{ mt: 1 }}>
                    <Stack direction="row" spacing={1} sx={{ alignItems: 'center' }}>
                      <CalendarMonth fontSize="small" color="action" />
                      <Typography variant="body2" color="text.secondary">
                        Nhận: <strong>ngayNhanPhong</strong> — Trả:{' '}
                        <strong>ngayTraPhong</strong>
                      </Typography>
                    </Stack>

                    <Stack direction="row" spacing={1} sx={{ alignItems: 'center' }}>
                      <PeopleOutlineOutlined fontSize="small" color="action" />
                      <Typography variant="body2" color="text.secondary">
                        Số khách: <strong>soNguoiDats</strong> • Đối tượng:{' '}
                        <strong>theLoaiNguoi</strong>
                      </Typography>
                    </Stack>

                    <Stack direction="row" spacing={1} sx={{ alignItems: 'center' }}>
                      <NotesOutlined fontSize="small" color="action" />
                      <Typography variant="body2" color="text.secondary" noWrap>
                        Ghi chú: ghiChu
                      </Typography>
                    </Stack>
                  </Stack>
                </Grid>

                {/* Cột Tổng tiền & Thanh toán */}
                <Grid
                  size={{ xs: 12, sm: 3 }}
                  sx={{
                    textAlign: { xs: 'left', sm: 'right' },
                  }}
                >
                  <Typography variant="caption" color="text.secondary" sx={{ display: 'block' }}>
                    Tổng thanh toán (tongTien)
                  </Typography>
                  <Typography variant="h6" sx={{ fontWeight: 700 }} color="success.main">
                    — đ
                  </Typography>
                  <Chip
                    size="small"
                    icon={<Payment fontSize="small" />}
                    label="thanhToans"
                    variant="outlined"
                    color="success"
                    sx={{ mt: 0.75 }}
                  />
                </Grid>
              </Grid>

              <Divider sx={{ my: 2 }} />

              {/* Hàng nút thao tác phía dưới thẻ */}
              <Box
                sx={{
                  display: 'flex',
                  flexDirection: { xs: 'column', sm: 'row' },
                  justifyContent: 'space-between',
                  alignItems: { xs: 'stretch', sm: 'center' },
                  gap: 1.5,
                }}
              >
                <Typography variant="caption" color="text.disabled">
                  Cập nhật lần cuối: ngayCapNhat
                </Typography>

                <Box sx={{ display: 'flex', gap: 1.5, justifyContent: 'flex-end' }}>
                  <Button
                    size="small"
                    variant="outlined"
                    color="error"
                    startIcon={<CancelOutlined />}
                    sx={{ textTransform: 'none', borderRadius: 2 }}
                  >
                    Hủy đặt phòng
                  </Button>
                  <Button
                    size="small"
                    variant="outlined"
                    startIcon={<VisibilityOutlined />}
                    sx={{ textTransform: 'none', borderRadius: 2 }}
                  >
                    Xem chi tiết
                  </Button>
                </Box>
              </Box>
            </CardContent>
          </Card>

          {/* Thẻ mẫu 2: Đơn đã hoàn thành (Có nút Đánh giá & Đặt lại) */}
          <Card
            elevation={0}
            sx={{
              borderRadius: 3,
              border: '1px solid',
              borderColor: 'divider',
            }}
          >
            <CardContent sx={{ p: 2.5 }}>
              <Stack
                direction={{ xs: 'column', sm: 'row' }}
                spacing={1}
                sx={{
                  justifyContent: 'space-between',
                  alignItems: { xs: 'flex-start', sm: 'center' },
                }}
              >
                <Stack direction="row" spacing={1.5} sx={{ alignItems: 'center' }}>
                  <Typography variant="caption" color="text.secondary">
                    Ngày đặt: ngayDat
                  </Typography>
                </Stack>

                <Chip
                  size="small"
                  label="trangThaiDatPhong (Đã trả phòng)"
                  color="default"
                  sx={{ fontWeight: 600 }}
                />
              </Stack>

              <Divider sx={{ my: 2 }} />

              <Grid container spacing={2.5} sx={{ alignItems: 'center' }}>
                <Grid size={{ xs: 12, sm: 3 }}>
                  <Box
                    sx={{
                      height: 120,
                      borderRadius: 2.5,
                      bgcolor: '#e2e8f0',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      color: 'text.secondary',
                      fontSize: 13,
                      fontWeight: 500,
                    }}
                  >
                    Ảnh phòng (phong)
                  </Box>
                </Grid>

                <Grid size={{ xs: 12, sm: 6 }}>
                  <Typography variant="subtitle1" sx={{ fontWeight: 700 }}>
                    phong.tenPhong
                  </Typography>

                  <Stack spacing={0.75} sx={{ mt: 1 }}>
                    <Stack direction="row" spacing={1} sx={{ alignItems: 'center' }}>
                      <CalendarMonth fontSize="small" color="action" />
                      <Typography variant="body2" color="text.secondary">
                        Nhận: <strong>ngayNhanPhong</strong> — Trả:{' '}
                        <strong>ngayTraPhong</strong>
                      </Typography>
                    </Stack>

                    <Stack direction="row" spacing={1} sx={{ alignItems: 'center' }}>
                      <PeopleOutlineOutlined fontSize="small" color="action" />
                      <Typography variant="body2" color="text.secondary">
                        Số khách: <strong>soNguoiDats</strong> • Đối tượng:{' '}
                        <strong>theLoaiNguoi</strong>
                      </Typography>
                    </Stack>

                    <Stack direction="row" spacing={1} sx={{ alignItems: 'center' }}>
                      <StarRate fontSize="small" color="warning" />
                      <Typography variant="body2" color="text.secondary">
                        Đánh giá của bạn: <strong>danhGias</strong>
                      </Typography>
                    </Stack>
                  </Stack>
                </Grid>

                <Grid
                  size={{ xs: 12, sm: 3 }}
                  sx={{
                    textAlign: { xs: 'left', sm: 'right' },
                  }}
                >
                  <Typography variant="caption" color="text.secondary" sx={{ display: 'block' }}>
                    Tổng thanh toán (tongTien)
                  </Typography>
                  <Typography variant="h6" sx={{ fontWeight: 700 }}>
                    — đ
                  </Typography>
                  <Chip
                    size="small"
                    icon={<Payment fontSize="small" />}
                    label="thanhToans"
                    variant="outlined"
                    sx={{ mt: 0.75 }}
                  />
                </Grid>
              </Grid>

              <Divider sx={{ my: 2 }} />

              <Stack
                direction={{ xs: 'column', sm: 'row' }}
                spacing={1.5}
                sx={{
                  justifyContent: 'space-between',
                  alignItems: { xs: 'stretch', sm: 'center' },
                }}
              >
                <Typography variant="caption" color="text.disabled">
                  Cập nhật lần cuối: ngayCapNhat
                </Typography>

                <Stack direction="row" spacing={1.5} sx={{ justifyContent: 'flex-end' }}>
                  <Button
                    size="small"
                    variant="outlined"
                    color="warning"
                    startIcon={<StarRate />}
                    sx={{ textTransform: 'none', borderRadius: 2 }}
                  >
                    Viết đánh giá
                  </Button>
                  <Button
                    size="small"
                    variant="contained"
                    color="success"
                    disableElevation
                    startIcon={<Replay />}
                    sx={{ textTransform: 'none', borderRadius: 2 }}
                  >
                    Đặt lại phòng
                  </Button>
                  <Button
                    size="small"
                    variant="outlined"
                    startIcon={<VisibilityOutlined />}
                    sx={{ textTransform: 'none', borderRadius: 2 }}
                  >
                    Xem chi tiết
                  </Button>
                </Stack>
              </Stack>
            </CardContent>
          </Card>
        </Stack>
      </Stack>
    </Container>
  );
};

export default LichSuDatPhong;