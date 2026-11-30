import type { SoNguoiRequest } from "./phong";

export interface DatPhongRequest {
    danhSachMaPhong: number[];
    ngayNhanPhong: string; 
    ngayTraPhong: string;  
    tongTien: number;
    ghiChu?: string;
    danhSachSoNguoi: SoNguoiRequest[];
}