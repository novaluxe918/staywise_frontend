import type { Phong, SoNguoiRequest, ThongTinTimKiemPhong } from "./phong";

export type TrangThaiDatPhong =
  | "CHO_XAC_NHAN"
  | "DA_XAC_NHAN"
  | "DA_HUY"
  | "HOAN_TAT"
  | "TU_CHOI";

export interface SoNguoiDatDTO {
  theLoaiNguoi: "NGUOI_LON" | "TRE_EM";
  soLuong: number;

}

export interface DatPhongRequest {
  maNguoiDung: number;
  maPhong: number;
  ngayNhanPhong: string;
  ngayTraPhong: string;
  tongTien: number;
  ghiChu: string;
  theLoaiNguoi: "NGUOI_LON" | "TRE_EM";
  soNguoiDats: SoNguoiDatDTO[];
}

export interface DatPhongResponse {
  maDatPhong: number;
  maNguoiDung: number;
  maPhong: number;
  ngayNhanPhong: string;
  ngayTraPhong: string;
  ngayDat: string;
  tongTien: number;
  ghiChu: string;
  trangThaiDatPhong: TrangThaiDatPhong;
  message?: string;
  tenPhong?: string;
  tenHomeStay?: string;
}

export interface DuLieuDatPhong {
  maHomeStay: number;
  timKiem: ThongTinTimKiemPhong;
  danhSachPhong: Phong[];
}

