import type { DanhGiaRequest, DanhGiaResponse, DanhGiaTongQuan } from "../types/danhgia";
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