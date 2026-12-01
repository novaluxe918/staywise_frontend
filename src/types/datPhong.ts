import type { Phong, SoNguoiRequest, ThongTinTimKiemPhong } from "./phong";

export interface DatPhongRequest {
    danhSachMaPhong: number[];
    ngayNhanPhong: string; 
    ngayTraPhong: string;  
    tongTien: number;
    ghiChu?: string;
    danhSachSoNguoi: SoNguoiRequest[];
}

export interface DuLieuDatPhong {
    maHomeStay: number;
    timKiem: ThongTinTimKiemPhong;
    danhSachPhong: Phong[];
}