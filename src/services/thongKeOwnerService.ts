import type { ThongKeOwnerDTO } from "../types/thongKeOwner";
import api from "./api";

export const getThongKeOwner = async (
  homeStayId: number,
  nam?: number
): Promise<ThongKeOwnerDTO> => {
  const res = await api.get<ThongKeOwnerDTO>("/owner/thong-ke/doanh-thu", {
    params: { homeStayId, nam },
  });
  return res.data;
}

export const getAiPhanTichOwner = async (
  homeStayId: number,
  nam?: number
): Promise<{ noiDung: string }> => {
  const res = await api.get<{ noiDung: string }>("/owner/thong-ke/ai-phan-tich", {
    params: { homeStayId, nam },
  });
  return res.data;
};
