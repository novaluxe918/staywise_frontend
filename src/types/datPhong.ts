import type { PageParams } from "../services/api";
import type { Phong, SoNguoiRequest, ThongTinTimKiemPhong } from "./phong";

export type TrangThaiDatPhong =
  | "CHO_XAC_NHAN"
  | "DA_XAC_NHAN"
  | "DA_HUY"
  | "HOAN_TAT"
  | "TU_CHOI";

export type TrangThaiThanhToan =
  | "CHO_THANH_TOAN"
  | "DA_THANH_TOAN"
  | "CHO_HOAN_TIEN"
  | "DA_HOAN_TIEN"
  | "DA_HUY"
  | "THAT_BAI";



export interface ThamSoShowAllDatPhong extends PageParams {
  maHomeStay?: number;
  trangThai?: TrangThaiDatPhong;
}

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
  tenNguoiDung?: string;
  tenHomeStay?: string;
  hanThanhToan?: string | null;
  trangThaiThanhToan?: TrangThaiThanhToan | null;
  hanXacNhan?: string | null;
  lyDoHuy?: string | null;
  sdtChuHomeStay?: string;
}

export interface DuLieuDatPhong {
  maHomeStay: number;
  timKiem: ThongTinTimKiemPhong;
  danhSachPhong: Phong[];
}

