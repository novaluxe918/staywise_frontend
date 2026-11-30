import type { DatPhongRequest } from "../types/datPhong";
import api from "./api";

export const saveDatPhong = async (data: DatPhongRequest) => {
    const response = await api.post("/dat-phong/save", data);
    return response.data;
};