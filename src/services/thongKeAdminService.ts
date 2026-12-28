import type { ThongKeAdminDTO } from "../types/thongKeAdmin";
import api from "./api";

export const getThongKeAdmin = async (nam?: number): Promise<ThongKeAdminDTO> => {
  const response = await api.get<ThongKeAdminDTO>("/admin/thong-ke", {
    params: nam ? { nam } : undefined,
  });
  return response.data;
};

export const getAiPhanTichAdmin = async (nam?: number): Promise<{ noiDung: string }> => {
  const response = await api.get<{ noiDung: string }>("/admin/ai-phan-tich", {
    params: nam ? { nam } : undefined,
  });
  return response.data;
};
