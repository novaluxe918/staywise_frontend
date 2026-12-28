export interface BieuDoThangDTO {
  thang: number;
  soUser: number;
  soOwner: number;
}

export interface PhanBoKhuVucDTO {
  tinhThanh: string;
  soLuong: number;
}

export interface HomeStayChoDuyetDTO {
  id: number;
  tenHomeStay: string;
  tenChuNha: string;
  tinhThanh: string;
  phuongXa: string;
  ngayDangKy: string;
}

export interface ThongKeAdminDTO {
  tongNguoiDung: number;
  tongChuNha: number;
  homestayHoatDong: number;
  homestayChoDuyet: number;
  tangTruongNguoiDung: BieuDoThangDTO[];
  phanBoHomestay: PhanBoKhuVucDTO[];
  danhSachChoDuyet: HomeStayChoDuyetDTO[];
}