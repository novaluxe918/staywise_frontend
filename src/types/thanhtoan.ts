export type TrangThaiThanhToan =
  | "CHO_THANH_TOAN"
  | "DA_THANH_TOAN"
  | "DA_HOAN_TIEN"
  | "DA_HUY"
  | "THAT_BAI";


export interface LichSuThanhToan {
  maThanhToan: number;
  maDatPhong: number;
  maGiaoDich: string | null;
  phuongThuc: string | null;
  soTien: number;
  ngayThanhToan: string | null;
  trangThaiThanhToan: TrangThaiThanhToan;
  maHomeStay: number;
  tenHomeStay: string;
  maPhong: number;
  tenPhong: string;
  tenKhachHang: string;
  ngayNhanPhong: string;
  ngayTraPhong: string;
  ngayDat: string;
}
