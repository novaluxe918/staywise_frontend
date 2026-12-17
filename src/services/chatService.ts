import {
  collection,
  doc,
  addDoc,
  setDoc,
  query,
  orderBy,
  onSnapshot,
  where,
  serverTimestamp,
} from "firebase/firestore";
import { db } from "../lib/firebase";
import type { ChatMessage, Conversation, UserBrief } from "../types/chat";


export const getConversationId = (userA: string, userB: string): string => {
  return [String(userA), String(userB)].sort().join("_");
};

export const sendMessage = async (
  sender: UserBrief,
  receiver: UserBrief,
  text: string,
  type: "TEXT" | "IMAGE" = "TEXT",
  realSenderName?: string
) => {
  const conversationId = getConversationId(sender.id, receiver.id);
  const convRef = doc(db, "conversations", conversationId);

  await setDoc(
    convRef,
    {
      participants: [String(sender.id), String(receiver.id)],
      participantInfo: {
        [String(sender.id)]: { name: sender.name, avatar: sender.avatar || "" },
        [String(receiver.id)]: { name: receiver.name, avatar: receiver.avatar || "" },
      },
      lastMessage: type === "IMAGE" ? "[Hình ảnh]" : text,
      lastSenderId: String(sender.id),
      updatedAt: serverTimestamp(),
    },
    { merge: true }
  );

  const messagesRef = collection(db, "conversations", conversationId, "messages");
  await addDoc(messagesRef, {
    senderId: String(sender.id),
    senderName: realSenderName || sender.name,
    text,
    type,
    createdAt: serverTimestamp(),
  });
};

export const subscribeMessages = (
  conversationId: string,
  callback: (messages: ChatMessage[]) => void
) => {
  const q = query(
    collection(db, "conversations", conversationId, "messages"),
    orderBy("createdAt", "asc")
  );

  return onSnapshot(q, (snapshot) => {
    const msgs = snapshot.docs.map((d) => ({
      id: d.id,
      ...d.data(),
    })) as ChatMessage[];
    callback(msgs);
  });
};

export const subscribeConversations = (
  currentUserId: string,
  callback: (conversations: Conversation[]) => void
) => {
  const q = query(
    collection(db, "conversations"),
    where("participants", "array-contains", String(currentUserId)),
    orderBy("updatedAt", "desc")
  );

  return onSnapshot(q, (snapshot) => {
    const list = snapshot.docs.map((d) => ({
      id: d.id,
      ...d.data(),
    })) as Conversation[];
    callback(list);
  });
};