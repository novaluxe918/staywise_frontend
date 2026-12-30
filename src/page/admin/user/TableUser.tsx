import {
    Avatar, Box, Button, Chip, CircularProgress, IconButton, InputAdornment,
    Paper, Stack, Table, TableBody, TableCell, TableContainer, TableHead,
    TableRow, TextField, Tooltip, Typography,
} from '@mui/material';
import {
    Search as SearchIcon,
    VisibilityOutlined as VisibilityOutlinedIcon,
    DescriptionOutlined as DescriptionOutlinedIcon,
    VerifiedOutlined as VerifiedOutlinedIcon,
    EditOutlined as EditOutlinedIcon,
    LockOpenOutlined as LockOpenOutlinedIcon,
    LockOutlined as LockOutlinedIcon,
} from '@mui/icons-material';
import { TRANG_THAI_CONFIG, type NguoiDungResponse } from '../../../types/nguoiDung';
import Pagination from '../../../components/common/Pagination';

interface Props {
    nguoiDungs: NguoiDungResponse[];
    loading: boolean;
    tuKhoa: string;
    vaiTro: string;
    trangThai: string;
    page: number;
    rowsPerPage?: number;
    totalElements: number;
    isSuperAdmin: boolean;
    onSearchChange: (value: string) => void;
    onVaiTroChange: (value: string) => void;
    onTrangThaiChange: (value: string) => void;
    onPageChange: (newPage: number) => void;
    onRowsPerPageChange: (value: number) => void;
    handleXemChiTiet: (user: NguoiDungResponse) => void;
    handleOpenConfirm: (user: NguoiDungResponse) => void;
    handleDoiVaiTro: (user: NguoiDungResponse, vaiTroMoi: string) => void;
    handleXemGiayTo: (user: NguoiDungResponse) => void;
    handleCapNhatTrangThai: (user: NguoiDungResponse) => void;
}

const ROLE_CONFIG: Record<string, { label: string; bg: string; color: string }> = {
    SUPER_ADMIN: { label: 'Admin chính', bg: '#FEF3C7', color: '#B45309' },
    ADMIN: { label: 'Quản trị viên', bg: '#F3E8FF', color: '#7E22CE' },
    OWNER: { label: 'Chủ Homestay', bg: '#CCFBF1', color: '#0F766E' },
    USER: { label: 'Khách hàng', bg: '#F1F5F9', color: '#475569' },
};

const getInitials = (name: string) => {
    const parts = name?.trim().split(/\s+/) || [];
    if (!parts.length) return '?';
    return parts.length === 1 ? parts[0][0].toUpperCase() : (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
};

const formatDate = (date: string | null) => (date ? new Date(date).toLocaleDateString('vi-VN') : '---');

const roleBtnSx = { fontSize: '0.75rem', fontWeight: 600, textTransform: 'none', borderRadius: 2, px: 1.5, whiteSpace: 'nowrap' };

function TableUser({
    nguoiDungs, loading, tuKhoa, page, rowsPerPage = 5, totalElements, isSuperAdmin,
    onSearchChange, onPageChange, onRowsPerPageChange,
    handleXemChiTiet, handleOpenConfirm, handleDoiVaiTro, handleXemGiayTo, handleCapNhatTrangThai,
}: Props) {
    const totalCols = isSuperAdmin ? 8 : 7;

    return (
        <Paper elevation={0} sx={{ borderRadius: 3, border: '1px solid #E2E8F0', overflow: 'hidden', bgcolor: '#FFFFFF' }}>
            <Box sx={{ p: 2.5, display: 'flex', flexWrap: 'wrap', gap: 2, alignItems: 'center', justifyContent: 'space-between', borderBottom: '1px solid #F1F5F9' }}>
                <Box>
                    <Typography variant="h6" sx={{ fontWeight: 700, color: '#0F172A', fontSize: '1.05rem' }}>
                        Danh sách người dùng
                    </Typography>
                    <Typography variant="body2" sx={{ color: '#64748B', fontSize: '0.825rem' }}>
                        Quản lý tài khoản khách hàng, chủ homestay và phân quyền hệ thống
                    </Typography>
                </Box>

                <TextField
                    size="small"
                    placeholder="Tìm theo họ tên, email, SĐT..."
                    value={tuKhoa}
                    onChange={(e) => onSearchChange(e.target.value)}
                    sx={{
                        width: { xs: '100%', sm: 320 },
                        '& .MuiOutlinedInput-root': {
                            borderRadius: 2, bgcolor: '#F8FAFC', fontSize: '0.875rem',
                            '& fieldset': { borderColor: '#E2E8F0' },
                            '&:hover fieldset': { borderColor: '#CBD5E1' },
                            '&.Mui-focused fieldset': { borderColor: '#0D9488' },
                        },
                    }}
                    slotProps={{
                        input: {
                            startAdornment: (
                                <InputAdornment position="start">
                                    <SearchIcon sx={{ color: '#94A3B8', fontSize: 20 }} />
                                </InputAdornment>
                            ),
                        },
                    }}
                />
            </Box>

            <TableContainer sx={{ overflowX: 'auto' }}>
                <Table sx={{ minWidth: 1020 }}>
                    <TableHead sx={{ bgcolor: '#F8FAFC', '& th': { fontWeight: 700, fontSize: '0.75rem', color: '#475569', textTransform: 'uppercase', letterSpacing: '0.04em', whiteSpace: 'nowrap' } }}>
                        <TableRow>
                            <TableCell align="center" sx={{ width: 70 }}>STT</TableCell>
                            <TableCell>Ảnh đại diện & Họ tên</TableCell>
                            <TableCell>Email</TableCell>
                            <TableCell>Số điện thoại</TableCell>
                            <TableCell>Ngày tạo</TableCell>
                            <TableCell>Vai trò</TableCell>
                            {isSuperAdmin && <TableCell align="center">Cấp quyền</TableCell>}
                            <TableCell align="right" sx={{ pr: 3 }}>Thao tác</TableCell>
                        </TableRow>
                    </TableHead>

                    <TableBody>
                        {loading ? (
                            <TableRow>
                                <TableCell colSpan={totalCols} align="center" sx={{ py: 5 }}><CircularProgress size={28} /></TableCell>
                            </TableRow>
                        ) : nguoiDungs.length === 0 ? (
                            <TableRow>
                                <TableCell colSpan={totalCols} align="center" sx={{ py: 5, color: '#94A3B8' }}>
                                    Không tìm thấy người dùng phù hợp
                                </TableCell>
                            </TableRow>
                        ) : nguoiDungs.map((user, index) => {
                            const roleBadge = ROLE_CONFIG[user.vaiTro] || ROLE_CONFIG.USER;
                            const isLocked = user.trangThaiUser === 'BI_KHOA';
                            const isOwner = user.vaiTro === 'OWNER';
                            const isAdmin = user.vaiTro === 'ADMIN';
                            const isVerified = user.trangThaiXacMinh === 'DA_XAC_MINH';
                            const xacMinh = TRANG_THAI_CONFIG[user.trangThaiXacMinh || ''] || { label: 'Không xác định', color: '#64748B' };
                            const canLock = user.vaiTro !== 'SUPER_ADMIN' && (isSuperAdmin || !isAdmin);

                            return (
                                <TableRow
                                    key={user.id}
                                    hover
                                    sx={{
                                        bgcolor: isLocked ? '#FFF5F5' : 'inherit',
                                        '&:hover': { bgcolor: isLocked ? '#FEE2E2 !important' : '#F8FAFC !important' },
                                        '& td': { borderBottom: '1px solid #F1F5F9', py: 1.75, fontSize: '0.875rem' },
                                    }}
                                >
                                    <TableCell align="center" sx={{ fontWeight: 600, color: '#64748B' }}>
                                        {page * rowsPerPage + index + 1}
                                    </TableCell>

                                    <TableCell>
                                        <Stack direction="row" spacing={1.5} sx={{ alignItems: 'center' }}>
                                            <Avatar src={user.anhDaiDien || undefined} alt={user.hoTen} sx={{ width: 40, height: 40, bgcolor: '#E2E8F0', color: '#475569', fontSize: '0.85rem', fontWeight: 700 }}>
                                                {getInitials(user.hoTen)}
                                            </Avatar>
                                            <Box>
                                                <Typography sx={{ fontWeight: 600, color: '#0F172A', fontSize: '0.9rem' }}>{user.hoTen}</Typography>
                                                {isLocked && <Typography sx={{ fontSize: '0.75rem', color: '#DC2626', fontWeight: 500 }}>Tài khoản đang bị khóa</Typography>}
                                            </Box>
                                        </Stack>
                                    </TableCell>

                                    <TableCell sx={{ color: '#475569' }}>{user.email}</TableCell>
                                    <TableCell sx={{ fontWeight: 600, color: '#1E293B', whiteSpace: 'nowrap' }}>{user.soDienThoai || '---'}</TableCell>
                                    <TableCell sx={{ color: '#64748B', whiteSpace: 'nowrap' }}>{formatDate(user.ngayTao)}</TableCell>

                                    <TableCell>
                                        <Stack spacing={0.5} sx={{ alignItems: 'flex-start' }}>
                                            <Chip
                                                size="small"
                                                label={
                                                    <Stack direction="row" spacing={0.75} sx={{ alignItems: 'center' }}>
                                                        <Box sx={{ width: 6, height: 6, borderRadius: '50%', bgcolor: roleBadge.color }} />
                                                        <span>{roleBadge.label}</span>
                                                    </Stack>
                                                }
                                                sx={{ bgcolor: roleBadge.bg, color: roleBadge.color, fontWeight: 600, fontSize: '0.78rem', borderRadius: '8px', height: 26 }}
                                            />
                                            {isOwner && (
                                                <Stack direction="row" spacing={0.75} sx={{ alignItems: 'center', pl: 0.5 }}>
                                                    <Box sx={{ width: 6, height: 6, borderRadius: '50%', bgcolor: xacMinh.color, flexShrink: 0 }} />
                                                    <Typography sx={{ fontSize: '0.73rem', fontWeight: 600, color: xacMinh.color, whiteSpace: 'nowrap' }}>
                                                        {xacMinh.label}
                                                    </Typography>
                                                </Stack>
                                            )}
                                        </Stack>
                                    </TableCell>

                                    {isSuperAdmin && (
                                        <TableCell align="center">
                                            {user.vaiTro === 'USER' ? (
                                                <Button size="small" variant="outlined" disabled={isLocked} onClick={() => handleDoiVaiTro(user, 'ADMIN')} sx={{ ...roleBtnSx, borderColor: '#7E22CE', color: '#7E22CE', '&:hover': { borderColor: '#6B21A8', bgcolor: '#F3E8FF' } }}>
                                                    Cấp Admin
                                                </Button>
                                            ) : isAdmin ? (
                                                <Button size="small" variant="text" onClick={() => handleDoiVaiTro(user, 'USER')} sx={{ ...roleBtnSx, color: '#DC2626', '&:hover': { bgcolor: '#FEE2E2' } }}>
                                                    Gỡ Admin
                                                </Button>
                                            ) : (
                                                <Typography sx={{ fontSize: '0.8rem', color: '#94A3B8' }}>---</Typography>
                                            )}
                                        </TableCell>
                                    )}

                                    <TableCell align="right" sx={{ pr: 2.5, whiteSpace: 'nowrap' }}>
                                        <Stack direction="row" spacing={0.5} sx={{ justifyContent: 'flex-end', alignItems: 'center' }}>
                                            <Tooltip title="Xem chi tiết">
                                                <IconButton size="small" onClick={() => handleXemChiTiet(user)} sx={{ color: '#475569', '&:hover': { bgcolor: '#F1F5F9', color: '#0F172A' } }}>
                                                    <VisibilityOutlinedIcon fontSize="small" />
                                                </IconButton>
                                            </Tooltip>

                                            {isOwner && (
                                                <>
                                                    <Tooltip title="Xem giấy tờ">
                                                        <IconButton size="small" onClick={() => handleXemGiayTo(user)} sx={{ color: '#0284C7', bgcolor: '#F0F9FF', borderRadius: 2, '&:hover': { bgcolor: '#E0F2FE' } }}>
                                                            <DescriptionOutlinedIcon fontSize="small" />
                                                        </IconButton>
                                                    </Tooltip>
                                                    <Tooltip title={isVerified ? 'Đã xác minh' : 'Thẩm định hồ sơ'}>
                                                        <span>
                                                            <IconButton
                                                                size="small"
                                                                disabled={isVerified}
                                                                onClick={() => handleCapNhatTrangThai(user)}
                                                                sx={{
                                                                    color: isVerified ? '#059669' : '#0D9488',
                                                                    bgcolor: isVerified ? '#ECFDF5' : '#F0FDFA',
                                                                    borderRadius: 2,
                                                                    '&:hover': { bgcolor: isVerified ? '#ECFDF5' : '#CCFBF1' },
                                                                    '&.Mui-disabled': { color: '#059669', opacity: 1 },
                                                                }}
                                                            >
                                                                {isVerified ? <VerifiedOutlinedIcon fontSize="small" /> : <EditOutlinedIcon fontSize="small" />}
                                                            </IconButton>
                                                        </span>
                                                    </Tooltip>
                                                </>
                                            )}

                                            {canLock && (
                                                <Tooltip title={isLocked ? 'Mở khóa tài khoản' : 'Khóa tài khoản'}>
                                                    <IconButton size="small" onClick={() => handleOpenConfirm(user)} sx={{ color: isLocked ? '#DC2626' : '#0D9488', '&:hover': { bgcolor: isLocked ? '#FEE2E2' : '#CCFBF1' } }}>
                                                        {isLocked ? <LockOutlinedIcon fontSize="small" /> : <LockOpenOutlinedIcon fontSize="small" />}
                                                    </IconButton>
                                                </Tooltip>
                                            )}
                                        </Stack>
                                    </TableCell>
                                </TableRow>
                            );
                        })}
                    </TableBody>
                </Table>
            </TableContainer>

            <Box sx={{ borderTop: '1px solid #F1F5F9', bgcolor: '#FFFFFF' }}>
                <Pagination trang={page} kichThuoc={rowsPerPage} tongSoBanGhi={totalElements} onChangePage={onPageChange} onChangeRowsPerPage={onRowsPerPageChange} />
            </Box>
        </Paper>
    );
}

export default TableUser;
