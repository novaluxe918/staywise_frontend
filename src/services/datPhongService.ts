import type { DatPhongRequest, DatPhongResponse, TrangThaiDatPhong } from "../types/datPhong"
import api from "./api";

export const taoDatPhong = async (payload: DatPhongRequest): Promise<DatPhongResponse> => {
    const response = await api.post<DatPhongResponse>("/dat-phong/save", payload);
    return response.data;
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
