import type { KhuyenMaiPhong, KhuyenMaiPhongRequest } from "../types/khuyenMai";
import api, { type PageResponse } from "./api";


export const saveKhuyenMai = async (
    data: KhuyenMaiPhongRequest,
    maHomeStay: number
): Promise<string> => {
    const response = await api.post<string>(
        "/khuyen-mai/save",
        data,
        {
            params: { maHomeStay },
        }
    );

    return response.data;
};


export const getKhuyenMaiByHomeStay = async (
    maHomeStay: number,
    trang: number,
    kichThuoc: number
): Promise<PageResponse<KhuyenMaiPhong>> => {
    const response = await api.get<PageResponse<KhuyenMaiPhong>>(
        `/khuyen-mai/homestay/${maHomeStay}`,
        {
            params: {
                trang,
                kichThuoc,
            },
        }
    );

    return response.data;
};

export const xoaKhuyenMai = async (id: number): Promise<string> => {
    const response = await api.delete<string>(
        `/khuyen-mai/xoa/${id}`
    );

    return response.data;
};