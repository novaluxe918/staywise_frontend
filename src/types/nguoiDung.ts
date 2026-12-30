import type { PageParams } from "../services/api";

export interface NguoiDungResponse {
    id: number;
    hoTen: string;
    email: string;
    soDienThoai: string | null;
    anhDaiDien: string | null;

    anhCCCDMatTruoc: string | null;
    anhCCCDMatSau: string | null;
    anhGiayPhepKinhDoanh: string | null;
   trangThaiXacMinh: string | null;
    lyDoTuChoiXacMinh: string | null;

    vaiTro: string;
    trangThaiUser: string;
    ngayTao: string | null;

}

export type VaiTro = 'USER' | 'OWNER' | 'ADMIN' | 'SUPER_ADMIN';

export interface NguoiDungRequest {
    hoTen: string;
    soDienThoai: string;
    anhDaiDien?: File | null;
    anhCCCDMatTruoc?: File | null;
    anhCCCDMatSau?: File | null;
    anhGiayPhepKinhDoanh?: File | null;
}

export interface OwnerRow extends NguoiDungResponse {
    id: number;
}

export interface NguoiDungSearchParams extends PageParams {
    vaiTro?: string;
    trangThai?: string;
}

export interface CapNhatTrangThaiXacMinhRequest {
    trangThaiXacMinh: "CHUA_XAC_MINH" | "CHO_XAC_MINH" | "DA_XAC_MINH" | "TU_CHOI";
    lyDoTuChoiXacMinh?: string | null;
}


export interface CapNhatTrangThaiUserRequest {
    trangThaiUser: "DANG_HOAT_DONG" | "BI_KHOA" | "KHONG_HOAT_DONG" | "DA_XOA";
}


export const TRANG_THAI_CONFIG: Record<string, { label: string; color: string }> = {
    CHUA_XAC_MINH: { label: 'Chưa xác minh', color: '#64748B' },
    CHO_XAC_MINH: { label: 'Chờ xác minh', color: '#D97706' },
    DA_XAC_MINH: { label: 'Đã xác minh', color: '#059669' },
    TU_CHOI: { label: 'Từ chối', color: '#DC2626' },
};