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
       phanHoi: string | null;
    ngayPhanHoi: string | null;
}

export interface DanhGiaTongQuan {
    diemTrungBinh: number;
    tongDanhGia: number;
}

export interface DanhGiaThongKe {
    tongDanhGia: number;
    diemTrungBinh: number;

    soDanhGia5Sao: number;
    soDanhGia4Sao: number;
    soDanhGia3Sao: number;
    soDanhGia2Sao: number;
    soDanhGia1Sao: number;

    daPhanHoi: number;
    chuaPhanHoi: number;
}