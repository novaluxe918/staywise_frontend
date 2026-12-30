import { Box, Stack, Typography } from '@mui/material';
import { useCallback, useEffect, useState } from 'react';
import Swal from 'sweetalert2';

import { useAuth } from '../../../context/AuthContext';
import type { PageResponse } from '../../../services/api';
import {
    capNhatTrangThaiUser,
    capNhatTrangThaiXacMinh,
    doiVaiTroNguoiDung,
    getThongTinNguoiDung,
} from '../../../services/nguoiDungService';
import type {
    CapNhatTrangThaiXacMinhRequest,
    NguoiDungResponse,
    VaiTro,
} from '../../../types/nguoiDung';
import { toast } from '../../../utils/toast';

import ModalXemChiTiet from './ModalXemChiTiet';
import ModalXacNhanTrangThai from './ModalXacNhanTrangThai';
import TableUser from './TableUser';
import ModalXemGiayTo from './ModalXemGiayTo';
import ModalThamDinh from './ModalThamDinh';

function QuanLyUser() {
    const { isSuperAdmin } = useAuth();

    const [openDetail, setOpenDetail] = useState(false);
    const [openConfirm, setOpenConfirm] = useState(false);
    const [openGiayTo, setOpenGiayTo] = useState(false);
    const [openThamDinh, setOpenThamDinh] = useState(false);
    const [loadingStatus, setLoadingStatus] = useState(false);

    const [selectedUser, setSelectedUser] =
        useState<NguoiDungResponse | null>(null);
    const [nguoiDungs, setNguoiDungs] = useState<NguoiDungResponse[]>([]);
    const [loading, setLoading] = useState(false);

    const [tuKhoa, setTuKhoa] = useState('');
    const [vaiTro, setVaiTro] = useState('');
    const [trangThai, setTrangThai] = useState('');
    const [tuKhoaDebounce, setTuKhoaDebounce] = useState('');

    const [page, setPage] = useState(0);
    const [rowsPerPage, setRowsPerPage] = useState(5);
    const [totalElements, setTotalElements] = useState(0);

    useEffect(() => {
        const timer = setTimeout(() => {
            setTuKhoaDebounce(tuKhoa);
        }, 400);

        return () => clearTimeout(timer);
    }, [tuKhoa]);

    const fetchNguoiDung = useCallback(async () => {
        try {
            setLoading(true);

            const data: PageResponse<NguoiDungResponse> =
                await getThongTinNguoiDung({
                    tuKhoa: tuKhoaDebounce,
                    vaiTro,
                    trangThai,
                    trang: page,
                    kichThuoc: rowsPerPage,
                });

            setNguoiDungs(data.content);
            setTotalElements(data.page.totalElements);
        } catch (error) {
            console.error('Lỗi lấy danh sách người dùng:', error);
            toast.error('Không thể tải danh sách người dùng');
        } finally {
            setLoading(false);
        }
    }, [tuKhoaDebounce, vaiTro, trangThai, page, rowsPerPage]);

    useEffect(() => {
        fetchNguoiDung();
    }, [fetchNguoiDung]);

    const handleSearchChange = (value: string) => {
        setTuKhoa(value);
        setPage(0);
    };

    const handleVaiTroChange = (value: string) => {
        setVaiTro(value);
        setPage(0);
    };

    const handleTrangThaiChange = (value: string) => {
        setTrangThai(value);
        setPage(0);
    };

    const handleChangePage = (newPage: number) => {
        setPage(newPage);
    };

    const handleChangeRowsPerPage = (value: number) => {
        setRowsPerPage(value);
        setPage(0);
    };

    const handleXemChiTiet = (user: NguoiDungResponse) => {
        setSelectedUser(user);
        setOpenDetail(true);
    };

    const handleOpenConfirm = (user: NguoiDungResponse) => {
        setSelectedUser(user);
        setOpenConfirm(true);
    };

    const handleXemGiayTo = (user: NguoiDungResponse) => {
        setSelectedUser(user);
        setOpenGiayTo(true);
    };

    const handleCapNhatTrangThai = (user: NguoiDungResponse) => {
        setSelectedUser(user);
        setOpenThamDinh(true);
    };

    const handleConfirmStatus = async () => {
        if (!selectedUser) return;

        const isLocked = selectedUser.trangThaiUser === 'BI_KHOA';
        const trangThaiMoi = isLocked ? 'DANG_HOAT_DONG' : 'BI_KHOA';

        try {
            setLoadingStatus(true);

            await capNhatTrangThaiUser(selectedUser.id, {
                trangThaiUser: trangThaiMoi,
            });

            setOpenConfirm(false);
            setSelectedUser(null);

            toast.success(
                isLocked
                    ? 'Mở khóa tài khoản thành công'
                    : 'Khóa tài khoản thành công'
            );

            await fetchNguoiDung();
        } catch (error) {
            console.error('Lỗi cập nhật trạng thái:', error);
            toast.error('Cập nhật trạng thái tài khoản thất bại');
        } finally {
            setLoadingStatus(false);
        }
    };

    const handleSubmitThamDinh = async (
        id: number,
        data: CapNhatTrangThaiXacMinhRequest
    ) => {
        try {
            await capNhatTrangThaiXacMinh(id, data);

            toast.success(
                data.trangThaiXacMinh === 'DA_XAC_MINH'
                    ? 'Duyệt hồ sơ chủ homestay thành công'
                    : 'Đã từ chối hồ sơ chủ homestay'
            );

            setOpenThamDinh(false);
            setSelectedUser(null);
            await fetchNguoiDung();
        } catch (error: any) {
            console.error('Lỗi thẩm định hồ sơ:', error);
            toast.error(
                error?.response?.data?.message || 'Thẩm định hồ sơ thất bại'
            );
        }
    };

    const handleDoiVaiTro = async (
        targetUser: NguoiDungResponse,
        vaiTroMoi: string
    ) => {
        if (targetUser.vaiTro === vaiTroMoi) return;

        const tenQuyen: Record<string, string> = {
            USER: 'Khách hàng',
            OWNER: 'Chủ Homestay',
            ADMIN: 'Quản trị viên (Admin)',
        };

        const confirm = await Swal.fire({
            title: 'Xác nhận phân quyền?',
            text: `Đổi vai trò của "${targetUser.hoTen}" thành ${tenQuyen[vaiTroMoi]}?`,
            icon: 'question',
            showCancelButton: true,
            confirmButtonColor: '#0D9488',
            cancelButtonColor: '#64748B',
            confirmButtonText: 'Đồng ý',
            cancelButtonText: 'Hủy',
        });

        if (!confirm.isConfirmed) return;

        try {
            await doiVaiTroNguoiDung(targetUser.id, vaiTroMoi as VaiTro);
            toast.success('Cập nhật quyền người dùng thành công');
            await fetchNguoiDung();
        } catch (error: any) {
            console.error('Lỗi cập nhật vai trò:', error);
            toast.error(
                error?.response?.data?.message || 'Không thể cập nhật vai trò'
            );
        }
    };

    return (
        <div className="p-6 bg-slate-50/50 min-h-screen">
            <Stack
                direction="row"
                sx={{
                    mb: 3,
                    justifyContent: 'space-between',
                    alignItems: 'center',
                }}
            >
                <Box>
                    <Typography
                        sx={{
                            fontSize: 20,
                            fontWeight: 800,
                            color: '#172554',
                            mb: 0.5,
                        }}
                    >
                        Quản lý thông tin User
                    </Typography>

                    <Typography
                        sx={{
                            fontSize: 13,
                            color: '#94a3b8',
                        }}
                    >
                        Quản lý và xem xét các thông tin
                    </Typography>
                </Box>
            </Stack>

            <TableUser
                nguoiDungs={nguoiDungs}
                loading={loading}
                tuKhoa={tuKhoa}
                vaiTro={vaiTro}
                trangThai={trangThai}
                page={page}
                rowsPerPage={rowsPerPage}
                totalElements={totalElements}
                isSuperAdmin={isSuperAdmin}
                onSearchChange={handleSearchChange}
                onVaiTroChange={handleVaiTroChange}
                onTrangThaiChange={handleTrangThaiChange}
                onPageChange={handleChangePage}
                onRowsPerPageChange={handleChangeRowsPerPage}
                handleXemChiTiet={handleXemChiTiet}
                handleOpenConfirm={handleOpenConfirm}
                handleDoiVaiTro={handleDoiVaiTro}
                handleXemGiayTo={handleXemGiayTo}
                handleCapNhatTrangThai={handleCapNhatTrangThai}
            />

            <ModalXemChiTiet
                user={selectedUser}
                open={openDetail}
                onClose={() => setOpenDetail(false)}
            />

            <ModalXacNhanTrangThai
                open={openConfirm}
                onClose={() => setOpenConfirm(false)}
                onConfirm={handleConfirmStatus}
                isLocked={selectedUser?.trangThaiUser === 'BI_KHOA'}
                userName={selectedUser?.hoTen ?? ''}
                loading={loadingStatus}
            />

            <ModalXemGiayTo
                open={openGiayTo}
                owner={selectedUser}
                onClose={() => setOpenGiayTo(false)}
            />

            <ModalThamDinh
                open={openThamDinh}
                owner={selectedUser}
                onClose={() => setOpenThamDinh(false)}
                onSubmit={handleSubmitThamDinh}
            />
        </div>
    );
}

export default QuanLyUser;
