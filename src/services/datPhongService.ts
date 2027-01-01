import type { DatPhongRequest, DatPhongResponse, ThamSoShowAllDatPhong, TrangThaiDatPhong } from "../types/datPhong"
import api, { type PageResponse } from "./api";

export const taoDatPhong = async (payload: DatPhongRequest): Promise<DatPhongResponse> => {
    const response = await api.post<DatPhongResponse>("/dat-phong/save", payload);
    return response.data;
};

export const showAllDatPhong = async (
  params: ThamSoShowAllDatPhong
): Promise<PageResponse<DatPhongResponse>> => {
  const res = await api.get<PageResponse<DatPhongResponse>>("/dat-phong/show-all", {
    params: {
      page: params.trang ?? 0,
      size: params.kichThuoc ?? 10,
      ...(params.maHomeStay ? { maHomeStay: params.maHomeStay } : {}),
      ...(params.trangThai ? { trangThai: params.trangThai } : {}),
      ...(params.tuKhoa?.trim() ? { tuKhoa: params.tuKhoa.trim() } : {}),
      ...(params.sortBy ? { sortBy: params.sortBy } : {}),
      ...(params.sortDir ? { sortDir: params.sortDir } : {}),
    },
  });
  return res.data;
};


export const layDanhSachDatPhongByHomeStay = async (
  maHomeStay: number,
  trangThai?: TrangThaiDatPhong
): Promise<DatPhongResponse[]> => {
  const response = await api.get<DatPhongResponse[]>(
    `/dat-phong/homestay/${maHomeStay}`,
    {
      params: trangThai ? { trangThai } : undefined,
    }
  );
  return response.data;
};


export const xacNhanDatPhong = async (
  maDatPhong: number
): Promise<DatPhongResponse> => {
  const response = await api.patch<DatPhongResponse>(
    `/dat-phong/xac-nhan/${maDatPhong}`
  );
  return response.data;
};


export const layLichSuDatPhong = async (
  maNguoiDung: number,
  trangThai?: TrangThaiDatPhong
): Promise<DatPhongResponse[]> => {
  const response = await api.get<DatPhongResponse[]>(
    `/dat-phong/nguoi-dung/${maNguoiDung}`,
    {
      params: trangThai ? { trangThai } : undefined,
    }
  );
  return response.data;
};

export const hoanTatDatPhong = async (maDatPhong: number) => {
  const res = await api.put(`/dat-phong/hoan-tat/${maDatPhong}`);
  return res.data;
};

export const huyDatPhong = async (maDatPhong: number, lyDoHuy?: string) => {
  const res = await api.put(`/dat-phong/huy/${maDatPhong}`, null, {
    params: { lyDoHuy },
  });
  return res.data;
};

export const xacNhanDaHoanTien = async (maDatPhong: number) => {
  const res = await api.put(`/dat-phong/xac-nhan-hoan-tien/${maDatPhong}`);
  return res.data;
};
