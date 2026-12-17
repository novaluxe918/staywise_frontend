import type { Timestamp } from "firebase/firestore";

export interface UserBrief {
  id: string;
  name: string;
  avatar?: string;
}

export interface ChatMessage {
  id: string;
  senderId: string;
  senderName?: string; 
  text: string;
  type: "TEXT" | "IMAGE";
  createdAt: Timestamp | null;
}

export interface Conversation {
  id: string;
  participants: string[];
  participantInfo: Record<string, { name: string; avatar?: string }>;
  lastMessage: string;
  lastSenderId: string;
  updatedAt: Timestamp | null;
}

export const SUPPORT_TEAM_ID = "SUPPORT_TEAM";