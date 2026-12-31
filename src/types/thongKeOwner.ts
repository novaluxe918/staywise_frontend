export interface DoanhThuThangDTO {
  thang: number;
  doanhThu: number;
}

export interface CoCauDonDTO {
  trangThai: string;
  soLuong: number;
}

export interface TopPhongDTO {
  phongId: number;
  tenPhong: string;
  soLuotDat: number;
  doanhThu: number;
}

export interface ThongKeOwnerDTO {
  doanhThuThucNhan: number;
  tongSoDon: number;
  tienDaHoan: number;
  tyLeHuy: number;
  doanhThuTheoThang: DoanhThuThangDTO[];
  coCauTrangThaiDon: CoCauDonDTO[];
  topPhongDoanhThu: TopPhongDTO[];
}