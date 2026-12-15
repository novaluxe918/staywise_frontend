import { danhSachLoaiPhong, type Phong } from "../types/phong";

export const dinhDangTien = (gia: number) => `${gia.toLocaleString("vi-VN")}đ`;

export const layNhanLoaiPhong = (loaiPhong: Phong["loaiPhong"]) =>
    danhSachLoaiPhong.find((item) => item.value === loaiPhong)?.label ?? loaiPhong;

export const laySoNguoi = (phong: Phong, loai: "NGUOI_LON" | "TRE_EM") =>
    phong.danhSachSoNguoi?.find((item) => item.theLoaiNguoi === loai)?.soLuong ?? 0;