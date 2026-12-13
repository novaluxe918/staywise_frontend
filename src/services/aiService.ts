import type { ChatAIResponse, HomeStayDeXuatAI, YeuCauTimKiemAI } from "../types/ai";
import api from "./api";

export const chatAI = async (
    prompt: string
): Promise<ChatAIResponse> => {
    const response = await api.post("/api/ai/chat", { prompt });
    return response.data;
};


export const phanTichYeuCauAI = async (
    prompt: string
): Promise<YeuCauTimKiemAI> => {
    const response = await api.post("/api/ai/phan-tich", prompt, {
        headers: {
            "Content-Type": "text/plain"
        }
    });
    return response.data;
};


export const timKiemHomeStayAI = async (
    prompt: string
): Promise<HomeStayDeXuatAI[]> => {
    const response = await api.post("/api/ai/tim-kiem", { prompt });
    return response.data;
};