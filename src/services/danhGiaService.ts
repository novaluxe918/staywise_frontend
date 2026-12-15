import type { DanhGiaRequest, DanhGiaResponse, DanhGiaThongKe, DanhGiaTongQuan } from "../types/danhgia";
import api from "./api";



export const themDanhGia = async (
    maHomeStay: number,
    data: DanhGiaRequest
): Promise<DanhGiaResponse> => {

    const response = await api.post(
        `/danh-gia/${maHomeStay}`,
        data
    );

    return response.data;
};


export const layDanhSachDanhGia = async (
    maHomeStay: number
): Promise<DanhGiaResponse[]> => {

    const response = await api.get(
        `/danh-gia/homestay/${maHomeStay}`
    );

    return response.data;
};

export const layTongQuanDanhGia = async (
    maHomeStay: number
): Promise<DanhGiaTongQuan> => {

    const response = await api.get(
        `/danh-gia/homestay/${maHomeStay}/tong-quan`
    );

    return response.data;
};


export const layDanhGiaTheoHomeStay = async (
    maHomeStay: number
): Promise<DanhGiaResponse[]> => {
    const response = await api.get(
        `/danh-gia/chu-home-stay/homestay/${maHomeStay}`
    );

    return response.data;
};


export const phanHoiDanhGia = async (
    maDanhGia: number,
    phanHoi: string
): Promise<DanhGiaResponse> => {
    const response = await api.post(
        `/danh-gia/phan-hoi/${maDanhGia}`,
        { phanHoi }
    );

    return response.data;
};


export const thongKeDanhGia = async (
    maHomeStay: number
): Promise<DanhGiaThongKe> => {
    const response = await api.get(
        `/danh-gia/chu-home-stay/homestay/thong-ke/${maHomeStay}`
    );

    return response.data;
};