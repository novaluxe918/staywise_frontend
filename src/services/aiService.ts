import type { ChatResponse } from "../types/ai";
import api from "./api";

export const sendChatMessage = async (message: string): Promise<string> => {
  const response = await api.post<ChatResponse>("/api/ai/tu-van", {
    message: message,
  });
  return response.data.reply;
};