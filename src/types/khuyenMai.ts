export type LoaiGiam = "PHAN_TRAM" | "SO_TIEN";

export type TrangThaiKhuyenMai =
    | "DANG_HOAT_DONG"
    | "KHONG_HOAT_DONG"
    | "HET_HAN"
    | "DA_XOA";




export interface KhuyenMaiPhongRequest {
      id?: number;
    maPhong: number;
    tenKhuyenMai: string;
    loaiGiam: LoaiGiam;
    giaTriGiam: number;
    ngayBatDau: string;
    ngayKetThuc: string;
}


export interface KhuyenMaiPhong {
    id: number;
    maPhong: number;
    tenPhong: string;
    tenKhuyenMai: string;
    loaiGiam: LoaiGiam;
    giaTriGiam: number;
    ngayBatDau: string;
    ngayKetThuc: string;
    trangThaiKhuyenMai: TrangThaiKhuyenMai;
}