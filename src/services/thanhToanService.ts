import type { LichSuThanhToan, TrangThaiThanhToan } from "../types/thanhtoan";
import api from "./api";

export const getLichSuThanhToanByHomeStay = async (
  homeStayId: number,
  trangThai?: TrangThaiThanhToan | ""
): Promise<LichSuThanhToan[]> => {
  const params: Record<string, string> = {};
  if (trangThai) {
    params.trangThai = trangThai;
  }

  const response = await api.get<LichSuThanhToan[]>(
    `/thanh-toan/owner/homestay/${homeStayId}/lich-su`,
    { params }
  );
  return response.data;
}