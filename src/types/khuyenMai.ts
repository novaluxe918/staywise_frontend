export type LoaiGiam = "PHAN_TRAM" | "SO_TIEN";

export type TrangThaiKhuyenMai =
    | "DANG_HOAT_DONG"
    | "KHONG_HOAT_DONG"
    | "HET_HAN"
    | "DA_XOA"
    | "BI_KHOA";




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
    lyDoKiemDuyet?: string;
    ngayKiemDuyet?: string;
    maNguoiKiemDuyet?: number;
    tenNguoiKiemDuyet?: string;
}


export interface UuDaiClient {
    id: number;
    tenKhuyenMai: string;

    maPhong: number;
    tenPhong: string;

    maHomeStay: number;
    tenHomeStay: string;
    anhDaiDienHomeStay: string | null;

    giaGoc: number;
    giaSauGiam: number;

    loaiGiam: LoaiGiam;
    giaTriGiam: number;

    ngayBatDau: string;
    ngayKetThuc: string;
}


export interface HomeStayUuDai {
    id: number;
    tenHomeStay: string;
    diaChi: string;
    anhDaiDien: string | null;
    phuongXa: string;
    tinhThanh: string;
    maPhong: number;
    tenPhong: string;
    giaGocUuDai: number;
    giaSauGiamUuDai: number;
    phanTramTietKiem: number;
}