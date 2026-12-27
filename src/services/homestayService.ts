
import type { DiemDenNoiBat, HomeStay, HomeStayOption, ThamSoTimKiemHomeStay, TheLoaiHomeStayResponse } from "../types/homestay";
import api, { type PageResponse } from "./api";



export const dangKyHomeStay = (formData: FormData) => {

    return api.post("/homestay/save", formData);


}

export const getAllTheLoaiHomeStay = async (): Promise<TheLoaiHomeStayResponse[]> => {
    const response = await api.get<TheLoaiHomeStayResponse[]>(
        "/homestay/theloai"
    );

    return response.data;
};

export const getDanhSachHomeStay = async (tuKhoa: string,
    trang: number,
    kichThuoc: number): Promise<PageResponse<HomeStay>> => {
    const response = await api.get<PageResponse<HomeStay>>(
        "homestay/timKiem",
        {
            params: {
                tuKhoa,
                trang,
                kichThuoc
            }
        }
    );
    return response.data;
};

export const duyetHomeStay = async (id: number) => {
    return await api.put(`/admin/duyet/${id}`);
}

export const tuChoiHomeStay = async (id: number,
    lyDoTuChoi: string) => {
    return await api.put(
        `/admin/tuChoi/${id}`,
        { lyDoTuChoi }
    );
}

export const layDanhSachHomeStayDaDuyet =
    async (): Promise<HomeStayOption[]> => {

        const response = await api.get<HomeStayOption[]>(
            "/homestay/da-duyet"
        );

        return response.data;
    };

export const layThongTinHomeStay = async (id: number): Promise<HomeStay> => {

    const response = await api.get<HomeStay>(`homestay/${id}`);

    return response.data;
}

export const layHomeStayTheoTheLoai = async (
    theLoai: string
): Promise<HomeStay[]> => {
    const response = await api.get<HomeStay[]>(
        "/homestay/the-loai",
        {
            params: { theLoai },
        }
    );

    return response.data;
}

export const ngungKinhDoanhHomeStay = (id: number) => {
    return api.patch(`/homestay/ngung-kinh-doanh/${id}`);
};

export const xoaHomeStay = (id: number) => {
    return api.delete(`/homestay/xoa/${id}`);
};

export const timKiemHomeStay = async (
    params: ThamSoTimKiemHomeStay
) => {
    const response = await api.get("/homestay/tim-kiem", {
        params,
    });

    return response.data;
};

export const layDanhSachHomeStayKhamPha = async (
    trang: number = 0,
    kichThuoc: number = 8,
    tinhThanh?: string,
    loaiHinh?: string
): Promise<PageResponse<HomeStay>> => {
    const params: Record<string, string | number> = { trang, kichThuoc };

    if (tinhThanh) params.tinhThanh = tinhThanh;
    if (loaiHinh) params.loaiHinh = loaiHinh;

    const response = await api.get<PageResponse<HomeStay>>(
        "/homestay/kham-pha",
        { params }
    );

    return response.data;
};


export const getDiemDenNoiBat = async (limit = 4): Promise<DiemDenNoiBat[]> => {
  const res = await api.get<DiemDenNoiBat[]>("/homestay/diem-den-noi-bat", {
    params: { limit },
  });
  return res.data;
}