import type { Phong, PhongRequest, ThongTinTimKiemPhong } from "../types/phong";
import api, { type PageResponse } from "./api";


export const savePhong = async (data: PhongRequest) => {
    const formData = new FormData();

    if (data.id) {
        formData.append("id", String(data.id));
    }

    formData.append("maHomeStay", String(data.maHomeStay));
    formData.append("tenPhong", data.tenPhong);
    formData.append("moTa", data.moTa);
    formData.append("dienTich", String(data.dienTich));
    formData.append("loaiPhong", data.loaiPhong);

    data.danhSachGiuong?.forEach((item, index) => {
        formData.append(
            `danhSachGiuong[${index}].maLoaiGiuong`,
            String(item.maLoaiGiuong)
        );

        formData.append(
            `danhSachGiuong[${index}].soLuong`,
            String(item.soLuong)
        );
    });


    data.danhSachSoNguoi?.forEach((item, index) => {
        formData.append(
            `danhSachSoNguoi[${index}].theLoaiNguoi`,
            item.theLoaiNguoi
        );

        formData.append(
            `danhSachSoNguoi[${index}].soLuong`,
            String(item.soLuong)
        );
    });


    data.danhSachMaTienIch?.forEach((id, index) => {
        formData.append(
            `danhSachMaTienIch[${index}]`,
            String(id)
        );
    });

    const response = await api.post("/phong/save", formData);

    return response.data;
};

export const showAllPhong = async (
    trang: number,
    kichThuoc: number,
    maHomeStay?: number,
    tuKhoa?: string
): Promise<PageResponse<Phong>> => {
    const response = await api.get("/phong/timKiem", {
        params: {
            trang,
            kichThuoc,
            maHomeStay,
            tuKhoa: tuKhoa?.trim() || undefined,
        },
    });

    return response.data;
};

export const xoaPhong = async (id: number) => {
    const response = await api.delete(`/phong/xoa/${id}`);
    return response.data;
};

export const timKiemPhongTheoNgay = async (
    maHomeStay: number,
    thongTin: ThongTinTimKiemPhong,
    trang: number = 0,
    kichThuoc: number = 50
) => {
    const response = await api.get("/phong/timKiemTheoNgay", {
        params: {
            maHomeStay,
            ngayNhanPhong: thongTin.checkIn,
            ngayTraPhong: thongTin.checkOut,
            nguoiLon: thongTin.nguoiLon,
            treEm: thongTin.treEm,
            trang,
            kichThuoc,
        },
    });

    return response.data;
};


export const locPhongTheoHomeStay = async (
    maHomeStay: number,
    trang = 0,
    kichThuoc = 50
) => {
    const res = await api.get(`/phong/search/${maHomeStay}`, {
        params: { trang, kichThuoc },
    });
    return res.data;
};

export const timPhongCoGia = async (
    maHomeStay: number,
    checkIn: string,
    checkOut: string,
    nguoiLon = 1,
    treEm = 0,
    trang = 0,
    kichThuoc = 50
) => {
    const res = await api.get(`/phong/search-gia/${maHomeStay}`, {
        params: { checkIn, checkOut, nguoiLon, treEm, trang, kichThuoc },
    });
    return res.data;
};


