import type { KhuyenMaiPhong, KhuyenMaiPhongRequest } from "../types/khuyenMai";
import api from "./api";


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
    maHomeStay: number
): Promise<KhuyenMaiPhong[]> => {
    const response = await api.get<KhuyenMaiPhong[]>(
        `/khuyen-mai/homestay/${maHomeStay}`
    );

    return response.data;
};