import React, { useEffect, useState } from 'react';
import {
    Box, Table, TableBody, TableCell, TableContainer, TableHead, TableRow,
    Paper, Avatar, Typography, Stack, TextField, InputAdornment,
    IconButton, MenuItem, Select, FormControl, alpha,
} from '@mui/material';
import {
    VisibilityOutlined, VerifiedOutlined, EditOutlined, PhoneOutlined,
    InboxOutlined, SearchOutlined, CloseRounded, FilterListRounded,
} from '@mui/icons-material';

import { TRANG_THAI_CONFIG, type OwnerRow } from '../../../types/nguoiDung';
import Pagination from '../../../components/common/Pagination';


const COLUMNS = [
    { label: 'STT', width: 65, sx: { pl: 3 } },
    { label: 'Chủ Homestay', width: 230 },
    { label: 'Số điện thoại', width: 160 },
    { label: 'Email', width: 260 },
    { label: 'Trạng thái', width: 180 },
    { label: 'Thao tác', width: 120, align: 'center' as const },
];

const inputStyle = {
    borderRadius: 2,
    bgcolor: '#F8FAFC',
    fontSize: '0.875rem',
    '& fieldset': { borderColor: '#E2E8F0' },
    '&:hover fieldset': { borderColor: '#CBD5E1' },
    '&.Mui-focused fieldset': { borderColor: '#0D9488' },
};

interface Props {
    owners?: OwnerRow[];
    totalElements?: number;
    onSearchChange: (keyword: string) => void;
    onPageChange: (page: number, rowsPerPage: number) => void;
    handleXemGiayTo: (row: OwnerRow) => void;
    handleCapNhatTrangThai?: (row: OwnerRow) => void;
}

function TableOwner({
    owners = [],
    totalElements = owners.length,
    onSearchChange,
    onPageChange,
    handleXemGiayTo,
    handleCapNhatTrangThai,
}: Props) {
    const [search, setSearch] = useState('');
    const [statusFilter, setStatusFilter] = useState('all');
    const [page, setPage] = useState(0);
    const [rowsPerPage, setRowsPerPage] = useState(5);

    useEffect(() => {
        const timer = setTimeout(() => {
            setPage(0);
            onSearchChange(search.trim());
        }, 400);
        return () => clearTimeout(timer);
    }, [search]);

    const handleChangePage = (trangMoi: number) => {
        setPage(trangMoi);
        onPageChange(trangMoi, rowsPerPage);
    };

    const handleChangeRowsPerPage = (kichThuocMoi: number) => {
        setRowsPerPage(kichThuocMoi);
        setPage(0);
        onPageChange(0, kichThuocMoi);
    };

    return (
        <Paper
            elevation={0}
            sx={{
                borderRadius: 3,
                border: '1px solid #E2E8F0',
                bgcolor: '#FFFFFF',
                boxShadow: '0 4px 20px -2px rgba(15, 23, 42, 0.04)',
                overflow: 'hidden',
            }}
        >
            {/* Thanh tìm kiếm và bộ lọc */}
            <Box
                sx={{
                    p: 2.5,
                    display: 'flex',
                    flexWrap: 'wrap',
                    gap: 2,
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    borderBottom: '1px solid #F1F5F9',
                }}
            >
                <Stack direction={{ xs: 'column', sm: 'row' }} spacing={1.5} sx={{ width: { xs: '100%', md: 'auto' } }}>
                    <TextField
                        size="small"
                        placeholder="Tìm tên chủ HomeStay..."
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                        sx={{ width: { xs: '100%', sm: 320 }, '& .MuiOutlinedInput-root': inputStyle }}
                        slotProps={{
                            input: {
                                startAdornment: (
                                    <InputAdornment position="start">
                                        <SearchOutlined sx={{ fontSize: 19, color: '#64748B' }} />
                                    </InputAdornment>
                                ),
                                endAdornment: search && (
                                    <InputAdornment position="end">
                                        <IconButton size="small" onClick={() => setSearch('')}>
                                            <CloseRounded fontSize="small" />
                                        </IconButton>
                                    </InputAdornment>
                                ),
                            },
                        }}
                    />

                    <FormControl size="small">
                        <Select
                            value={statusFilter}
                            onChange={(e) => { setStatusFilter(e.target.value); setPage(0); }}
                            displayEmpty
                            startAdornment={<FilterListRounded sx={{ fontSize: 18, color: '#64748B', mr: 1 }} />}
                            sx={{ minWidth: 190, ...inputStyle }}
                        >
                            <MenuItem value="all">Tất cả trạng thái</MenuItem>
                            {Object.entries(TRANG_THAI_CONFIG).map(([key, { label }]) => (
                                <MenuItem key={key} value={key}>{label}</MenuItem>
                            ))}
                        </Select>
                    </FormControl>
                </Stack>

                <Typography variant="body2" sx={{ color: '#64748B', fontSize: '0.8rem' }}>
                    Tổng cộng: <strong>{totalElements}</strong> chủ HomeStay
                </Typography>
            </Box>

            {/* Bảng dữ liệu */}
            <TableContainer sx={{ overflowX: 'auto' }}>
                <Table sx={{ minWidth: 1000, tableLayout: 'fixed' }}>
                    <TableHead>
                        <TableRow
                            sx={{
                                bgcolor: '#F8FAFC',
                                '& th': {
                                    py: 2, fontWeight: 700, fontSize: '0.72rem',
                                    letterSpacing: '0.04em', color: '#64748B',
                                    borderBottom: '1px solid #E2E8F0', whiteSpace: 'nowrap',
                                },
                            }}
                        >
                            {COLUMNS.map((col) => (
                                <TableCell key={col.label} align={col.align} sx={{ width: col.width, ...col.sx }}>
                                    {col.label}
                                </TableCell>
                            ))}
                        </TableRow>
                    </TableHead>

                    <TableBody>
                        {owners.length === 0 ? (
                            <TableRow>
                                <TableCell colSpan={6} align="center" sx={{ py: 9, border: 0 }}>
                                    <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1.5, alignItems: 'center' }}>
                                        <Box
                                            sx={{
                                                width: 60, height: 60, borderRadius: '50%',
                                                bgcolor: '#F1F5F9', border: '1px dashed #CBD5E1',
                                                display: 'flex', alignItems: 'center', justifyContent: 'center',
                                            }}
                                        >
                                            <InboxOutlined sx={{ fontSize: 28, color: '#94A3B8' }} />
                                        </Box>
                                        <Typography variant="subtitle2" sx={{ fontWeight: 700, color: '#334155' }}>
                                            Không tìm thấy chủ Homestay
                                        </Typography>
                                        <Typography variant="caption" color="#94A3B8">
                                            Thử thay đổi từ khóa hoặc bộ lọc trạng thái
                                        </Typography>
                                    </Box>
                                </TableCell>
                            </TableRow>
                        ) : (
                            owners.map((row, index) => {
                                const trangThai = TRANG_THAI_CONFIG[row.trangThaiXacMinh || ''] || {
                                    label: 'Không xác định',
                                    color: '#64748B',
                                };
                                const isVerified = row.trangThaiXacMinh === 'DA_XAC_MINH';

                                return (
                                    <TableRow
                                        key={row.id}
                                        sx={{
                                            transition: 'background-color 0.2s',
                                            '&:hover': { bgcolor: alpha('#0D9488', 0.035) },
                                            '& td': { py: 2, borderBottom: '1px solid #F1F5F9' },
                                            '&:last-child td': { borderBottom: 0 },
                                        }}
                                    >
                                        <TableCell sx={{ pl: 3 }}>
                                            <Typography variant="body2" sx={{ fontWeight: 600 }} color="#64748B">
                                                {page * rowsPerPage + index + 1}
                                            </Typography>
                                        </TableCell>

                                        <TableCell>
                                            <Stack direction="row" spacing={1.5} sx={{ alignItems: 'center' }}>
                                                <Avatar
                                                    src={row.anhDaiDien || undefined}
                                                    alt={row.hoTen}
                                                    sx={{
                                                        width: 42, height: 42, bgcolor: '#CCFBF1',
                                                        color: '#0F766E', fontWeight: 700, fontSize: '0.95rem',
                                                        border: '1px solid #E2E8F0',
                                                    }}
                                                >
                                                    {row.hoTen?.charAt(0)?.toUpperCase()}
                                                </Avatar>
                                                <Box sx={{ minWidth: 0 }}>
                                                    <Typography variant="body2" noWrap sx={{ fontWeight: 700 }} color="#0F172A">
                                                        {row.hoTen}
                                                    </Typography>
                                                    <Typography variant="caption" color="#94A3B8" sx={{ fontFamily: 'monospace' }}>
                                                        #{row.id}
                                                    </Typography>
                                                </Box>
                                            </Stack>
                                        </TableCell>

                                        <TableCell>
                                            <Stack direction="row" spacing={1} sx={{ alignItems: 'center' }}>
                                                <PhoneOutlined sx={{ fontSize: 17, color: '#0D9488' }} />
                                                <Typography variant="body2" sx={{ fontWeight: 500 }} color="#334155">
                                                    {row.soDienThoai || 'Chưa cập nhật'}
                                                </Typography>
                                            </Stack>
                                        </TableCell>

                                        <TableCell>
                                            <Typography variant="body2" noWrap title={row.email} sx={{ fontWeight: 500 }} color="#334155">
                                                {row.email || 'Chưa cập nhật'}
                                            </Typography>
                                        </TableCell>

                                        <TableCell>
                                            <Stack direction="row" spacing={1} sx={{ alignItems: 'center' }}>
                                                <Box sx={{ width: 8, height: 8, borderRadius: '50%', bgcolor: trangThai.color, flexShrink: 0 }} />
                                                <Typography variant="body2" sx={{ fontWeight: 600, fontSize: '0.8rem' }} color={trangThai.color} noWrap>
                                                    {trangThai.label}
                                                </Typography>
                                            </Stack>
                                        </TableCell>

                                        <TableCell align="center">
                                            <Stack direction="row" spacing={1} sx={{ justifyContent: 'center' }}>
                                                <IconButton
                                                    size="small"
                                                    title="Xem giấy tờ"
                                                    onClick={() => handleXemGiayTo(row)}
                                                    sx={{ color: '#0284C7', bgcolor: '#F0F9FF', borderRadius: 2, '&:hover': { bgcolor: '#E0F2FE' } }}
                                                >
                                                    <VisibilityOutlined fontSize="small" />
                                                </IconButton>

                                                <IconButton
                                                    size="small"
                                                    title="Cập nhật trạng thái"
                                                    disabled={isVerified}
                                                    onClick={() => handleCapNhatTrangThai?.(row)}
                                                    sx={{
                                                        color: isVerified ? '#059669' : '#0D9488',
                                                        bgcolor: isVerified ? '#ECFDF5' : '#F0FDFA',
                                                        borderRadius: 2,
                                                        '&:hover': { bgcolor: isVerified ? '#ECFDF5' : '#CCFBF1' },
                                                        '&.Mui-disabled': { color: '#059669', opacity: 1 },
                                                    }}
                                                >
                                                    {isVerified ? <VerifiedOutlined fontSize="small" /> : <EditOutlined fontSize="small" />}
                                                </IconButton>
                                            </Stack>
                                        </TableCell>
                                    </TableRow>
                                );
                            })
                        )}
                    </TableBody>
                </Table>
            </TableContainer>

            <Pagination
                trang={page}
                kichThuoc={rowsPerPage}
                tongSoBanGhi={totalElements}
                onChangePage={handleChangePage}
                onChangeRowsPerPage={handleChangeRowsPerPage}
            />
        </Paper>
    );
}

export default TableOwner;