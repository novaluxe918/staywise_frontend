import type { ThongBao } from "../types/thongBaoTypes";
import api from "./api";

const thongBaoService = {
    layDanhSachThongBao: async (): Promise<ThongBao[]> => {
        const response = await api.get("/thong-bao/danh-sach");
        return response.data;
    },

    demThongBaoChuaDoc: async (): Promise<number> => {
        const response = await api.get("/thong-bao/chua-doc");
        return response.data;
    },

    danhDauDaDoc: async (id: number): Promise<string> => {
        const response = await api.patch(`/thong-bao/da-doc/${id}`);
        return response.data;
    }
};

export default thongBaoService;