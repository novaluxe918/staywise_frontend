import React, { useState } from 'react';
import {
  Paper,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  TablePagination,
  Chip,
  Stack,
  Typography,
  IconButton,
  Tooltip,
  Button,
  Box,
} from '@mui/material';
import {
  Visibility,
  CheckCircleOutlined,
  HighlightOff,
  Login,
  Logout,
  Notes,
  PeopleOutlineOutlined,
  StarOutlineOutlined,
} from '@mui/icons-material';

export interface TableDatPhongProps {
  onViewDetail?: (id: number) => void;
  onConfirm?: (id: number) => void;
  onCancel?: (id: number) => void;
  onCheckIn?: (id: number) => void;
  onCheckOut?: (id: number) => void;
}

const TableDatPhong: React.FC<TableDatPhongProps> = ({
  onViewDetail,
  onConfirm,
  onCancel,
  onCheckIn,
  onCheckOut,
}) => {
  const [page, setPage] = useState<number>(0);
  const [rowsPerPage, setRowsPerPage] = useState<number>(10);

  const handleChangePage = (_event: unknown, newPage: number): void => {
    setPage(newPage);
  };

  const handleChangeRowsPerPage = (
    event: React.ChangeEvent<HTMLInputElement>
  ): void => {
    setRowsPerPage(parseInt(event.target.value, 10));
    setPage(0);
  };

  return (
    <Paper
      elevation={0}
      sx={{
        borderRadius: 3,
        border: '1px solid',
        borderColor: 'divider',
        overflow: 'hidden',
      }}
    >
      <TableContainer>
        <Table sx={{ minWidth: 1100 }}>
          <TableHead sx={{ bgcolor: '#f8fafc' }}>
            <TableRow>
              <TableCell sx={{ fontWeight: 600 }}>Mã / Ngày đặt</TableCell>
              <TableCell sx={{ fontWeight: 600 }}>Khách hàng & Đối tượng</TableCell>
              <TableCell sx={{ fontWeight: 600 }}>Phòng</TableCell>
              <TableCell sx={{ fontWeight: 600 }}>Nhận / Trả phòng</TableCell>
              <TableCell sx={{ fontWeight: 600 }}>Tổng tiền & Thanh toán</TableCell>
              <TableCell sx={{ fontWeight: 600 }}>Ghi chú</TableCell>
              <TableCell sx={{ fontWeight: 600 }}>Trạng thái & Đánh giá</TableCell>
              <TableCell align="right" sx={{ fontWeight: 600 }}>
                Thao tác
              </TableCell>
            </TableRow>
          </TableHead>

          <TableBody>
            {/* Dòng mẫu 1: Chờ xác nhận */}
            <TableRow hover>
              <TableCell>
                <Typography variant="subtitle2" sx={{ fontWeight: 700 }} color="primary">
                  #maDatPhong
                </Typography>
                <Typography variant="caption" color="text.secondary" sx={{ display: 'block' }}>
                  Đặt: ngayDat
                </Typography>
                <Typography variant="caption" color="text.disabled" sx={{ display: 'block' }}>
                  CN: ngayCapNhat
                </Typography>
              </TableCell>

              <TableCell>
                <Typography variant="body2" sx={{ fontWeight: 600 }}>
                  nguoiDung
                </Typography>
                <Stack direction="row" spacing={0.75} sx={{ mt: 0.5 }}>
                  <Chip
                    size="small"
                    icon={<PeopleOutlineOutlined fontSize="small" />}
                    label="soNguoiDats"
                    variant="outlined"
                  />
                  <Chip
                    size="small"
                    label="theLoaiNguoi"
                    color="info"
                    variant="outlined"
                  />
                </Stack>
              </TableCell>

              <TableCell>
                <Chip size="small" label="phong" sx={{ fontWeight: 600 }} />
              </TableCell>

              <TableCell>
                <Typography variant="caption" sx={{ display: 'block' }}>
                  <strong>Nhận:</strong> ngayNhanPhong
                </Typography>
                <Typography variant="caption" sx={{ display: 'block', mt: 0.25 }}>
                  <strong>Trả:</strong> ngayTraPhong
                </Typography>
              </TableCell>

              <TableCell>
                <Typography variant="body2" sx={{ fontWeight: 700 }}>
                  tongTien
                </Typography>
                <Chip
                  size="small"
                  label="thanhToans"
                  color="success"
                  variant="outlined"
                  sx={{ mt: 0.5 }}
                />
              </TableCell>

              <TableCell sx={{ maxWidth: 180 }}>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
                  <Notes fontSize="small" color="action" />
                  <Typography variant="caption" color="text.secondary" noWrap>
                    ghiChu
                  </Typography>
                </Box>
              </TableCell>

              <TableCell>
                <Chip size="small" label="trangThaiDatPhong" color="warning" />
                <Box
                  sx={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: 0.5,
                    mt: 0.5,
                  }}
                >
                  <StarOutlineOutlined fontSize="small" color="action" />
                  <Typography variant="caption" color="text.secondary">
                    danhGias
                  </Typography>
                </Box>
              </TableCell>

              <TableCell align="right">
                <Stack
                  direction="row"
                  spacing={0.5}
                  sx={{ justifyContent: 'flex-end' }}
                >
                  <Tooltip title="Xem chi tiết">
                    <IconButton size="small" onClick={() => onViewDetail?.(1)}>
                      <Visibility fontSize="small" />
                    </IconButton>
                  </Tooltip>
                  <Tooltip title="Xác nhận đơn">
                    <IconButton
                      size="small"
                      color="success"
                      onClick={() => onConfirm?.(1)}
                    >
                      <CheckCircleOutlined fontSize="small" />
                    </IconButton>
                  </Tooltip>
                  <Tooltip title="Hủy đơn">
                    <IconButton
                      size="small"
                      color="error"
                      onClick={() => onCancel?.(1)}
                    >
                      <HighlightOff fontSize="small" />
                    </IconButton>
                  </Tooltip>
                </Stack>
              </TableCell>
            </TableRow>

            {/* Dòng mẫu 2: Check-in / Check-out */}
            <TableRow hover>
              <TableCell>
                <Typography variant="subtitle2" sx={{ fontWeight: 700 }} color="primary">
                  #maDatPhong
                </Typography>
                <Typography variant="caption" color="text.secondary" sx={{ display: "block" }}>
                  Đặt: ngayDat
                </Typography>
                <Typography variant="caption" color="text.disabled" sx={{ display: "block" }}>
                  CN: ngayCapNhat
                </Typography>
              </TableCell>

              <TableCell>
                <Typography variant="body2" sx={{ fontWeight: 600 }}>
                  nguoiDung
                </Typography>
                <Stack direction="row" spacing={0.75} sx={{ mt: 0.5 }}>
                  <Chip
                    size="small"
                    icon={<PeopleOutlineOutlined fontSize="small" />}
                    label="soNguoiDats"
                    variant="outlined"
                  />
                  <Chip
                    size="small"
                    label="theLoaiNguoi"
                    color="info"
                    variant="outlined"
                  />
                </Stack>
              </TableCell>

              <TableCell>
                <Chip size="small" label="phong" sx={{ fontWeight: 600 }} />
              </TableCell>

              <TableCell>
                <Typography variant="caption" sx={{ display: "block" }}>
                  <strong>Nhận:</strong> ngayNhanPhong
                </Typography>
                <Typography variant="caption" sx={{ display: "block", mt: 0.25 }}>
                  <strong>Trả:</strong> ngayTraPhong
                </Typography>
              </TableCell>

              <TableCell>
                <Typography variant="body2" sx={{ fontWeight: 700 }}>
                  tongTien
                </Typography>
                <Chip
                  size="small"
                  label="thanhToans"
                  variant="outlined"
                  sx={{ mt: 0.5 }}
                />
              </TableCell>

              <TableCell sx={{ maxWidth: 180 }}>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
                  <Notes fontSize="small" color="action" />
                  <Typography variant="caption" color="text.secondary" noWrap>
                    ghiChu
                  </Typography>
                </Box>
              </TableCell>

              <TableCell>
                <Chip size="small" label="trangThaiDatPhong" color="success" />
                <Box
                  sx={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: 0.5,
                    mt: 0.5,
                  }}
                >
                  <StarOutlineOutlined fontSize="small" color="action" />
                  <Typography variant="caption" color="text.secondary">
                    danhGias
                  </Typography>
                </Box>
              </TableCell>

              <TableCell align="right">
                <Stack
                  direction="row"
                  spacing={1}
                  sx={{ justifyContent: 'flex-end' }}
                >
                  <Tooltip title="Xem chi tiết">
                    <IconButton size="small" onClick={() => onViewDetail?.(2)}>
                      <Visibility fontSize="small" />
                    </IconButton>
                  </Tooltip>
                  <Button
                    size="small"
                    variant="outlined"
                    startIcon={<Login />}
                    onClick={() => onCheckIn?.(2)}
                    sx={{ textTransform: 'none' }}
                  >
                    Check-in
                  </Button>
                  <Button
                    size="small"
                    variant="contained"
                    color="success"
                    disableElevation
                    startIcon={<Logout />}
                    onClick={() => onCheckOut?.(2)}
                    sx={{ textTransform: 'none' }}
                  >
                    Check-out
                  </Button>
                </Stack>
              </TableCell>
            </TableRow>
          </TableBody>
        </Table>
      </TableContainer>

      <TablePagination
        component="div"
        count={0}
        page={page}
        rowsPerPage={rowsPerPage}
        onPageChange={handleChangePage}
        onRowsPerPageChange={handleChangeRowsPerPage}
        labelRowsPerPage="Số dòng mỗi trang:"
      />
    </Paper>
  );
};

export default TableDatPhong;