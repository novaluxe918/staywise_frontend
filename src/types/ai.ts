export interface ChatResponse {
  reply: string;
}

export interface Message {
    id: number;
    content: string;
    sender: "user" | "bot";
    time: string;
}
