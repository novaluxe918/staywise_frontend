import type { HomeStayUuDai, KhuyenMaiPhong, KhuyenMaiPhongRequest, UuDaiClient } from "../types/khuyenMai";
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

export const getAllKhuyenMai = async (
    page = 0,
    size = 10
): Promise<PageResponse<KhuyenMaiPhong>> => {
    const response = await api.get("/admin/danh-sach", {
        params: {
            page,
            size,
        },
    });

    return response.data;
};

export const khoaKhuyenMai = async (
    id: number,
    lyDo: string
) => {
    const response = await api.put(
        `/admin/khoa/${id}`,
        null,
        { params: { lyDo } }
    );

    return response.data;
};

export const moKhoaKhuyenMai = async (id: number) => {
    const response = await api.put(`/admin/mo-khoa/${id}`);

    return response.data;
};

export const getDanhSachUuDaiClient = async (
    trang: number = 0,
    kichThuoc: number = 12
): Promise<PageResponse<UuDaiClient>> => {
    const response = await api.get("/khuyen-mai/uu-dai", {
        params: {
            page: trang,
            size: kichThuoc,
        },
    });

    return response.data;
};


export const getDanhSachHomeStayUuDai = async (
    trang: number = 0,
    kichThuoc: number = 12
): Promise<PageResponse<HomeStayUuDai>> => {

    const response = await api.get<PageResponse<HomeStayUuDai>>(
        "/khuyen-mai/homestay-uu-dai",
        {
            params: {
                page: trang,
                size: kichThuoc
            }
        }
    );

    return response.data;
};