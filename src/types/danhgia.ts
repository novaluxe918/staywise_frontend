export interface DanhGiaRequest {
    soSao: number;
    noiDung: string;
}

export interface DanhGiaResponse {
    id: number;
    maNguoiDung: number;
    tenNguoiDung: string;
    anhDaiDien: string | null;
    maHomeStay: number;
    soSao: number;
    noiDung: string;
    ngayDanhGia: string;
}

export interface DanhGiaTongQuan {
    diemTrungBinh: number;
    tongDanhGia: number;
}