import { useEffect, useRef, useState } from "react";
import {
  Avatar,
  Box,
  Divider,
  IconButton,
  List,
  ListItemAvatar,
  ListItemButton,
  ListItemText,
  Paper,
  TextField,
  Typography,
} from "@mui/material";
import { Send } from "lucide-react";
import type { ChatMessage, Conversation, UserBrief } from "../../types/chat";
import { getConversationId, sendMessage, subscribeConversations, subscribeMessages } from "../../services/chatService";

interface ChatPageProps {
  currentUser: UserBrief;
  realUserName?: string;
  initialReceiver?: UserBrief;
  isAdmin?: boolean;
}

export default function ChatPage({
  currentUser,
  realUserName,
  initialReceiver,
  isAdmin = false,
}: ChatPageProps) {
  const [conversations, setConversations] = useState<Conversation[]>([]);
  const [activeUser, setActiveUser] = useState<UserBrief | null>(
    initialReceiver || null
  );
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [input, setInput] = useState("");
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!currentUser?.id) return;
    const unsub = subscribeConversations(currentUser.id, setConversations);
    return () => unsub();
  }, [currentUser?.id]);

  useEffect(() => {
    if (!currentUser?.id || !activeUser?.id) {
      setMessages([]);
      return;
    }
    const convId = getConversationId(currentUser.id, activeUser.id);
    const unsub = subscribeMessages(convId, setMessages);
    return () => unsub();
  }, [currentUser?.id, activeUser?.id]);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const handleSend = async () => {
    if (!input.trim() || !activeUser) return;
    const text = input.trim();
    setInput("");
    await sendMessage(currentUser, activeUser, text, "TEXT", realUserName);
  };

  return (
    <Paper
      elevation={2}
      sx={{
        display: "flex",
        height: "calc(100vh - 120px)",
        minHeight: 500,
        overflow: "hidden",
        borderRadius: 3,
      }}
    >
      {/* Cột trái: Danh sách hội thoại */}
      <Box
        sx={{
          width: 300,
          borderRight: "1px solid",
          borderColor: "divider",
          display: "flex",
          flexDirection: "column",
        }}
      >
        <Box sx={{ p: 2 }}>
          <Typography variant="h6" sx={{ fontWeight: 700 }}>
            {isAdmin ? "Hộp thư hỗ trợ Owner" : "Tin nhắn"}
          </Typography>
        </Box>
        <Divider />

        <List sx={{ flex: 1, overflowY: "auto", p: 0 }}>
          {conversations.length === 0 ? (
            <Typography
              variant="body2"
              color="text.secondary"
              sx={{ p: 2, textAlign: "center" }}
            >
              Chưa có cuộc trò chuyện nào
            </Typography>
          ) : (
            conversations.map((conv) => {
              const otherId = conv.participants.find(
                (id) => id !== String(currentUser.id)
              )!;
              const otherInfo = conv.participantInfo?.[otherId] || {
                name: `Owner ${otherId}`,
              };
              const isSelected = activeUser?.id === otherId;

              return (
                <ListItemButton
                  key={conv.id}
                  selected={isSelected}
                  onClick={() =>
                    setActiveUser({
                      id: otherId,
                      name: otherInfo.name,
                      avatar: otherInfo.avatar,
                    })
                  }
                >
                  <ListItemAvatar>
                    <Avatar src={otherInfo.avatar}>
                      {otherInfo.name?.[0]?.toUpperCase()}
                    </Avatar>
                  </ListItemAvatar>
                  <ListItemText
                    primary={otherInfo.name}
                    secondary={conv.lastMessage}
                    slotProps={{
                      primary: { sx: { fontWeight: isSelected ? 700 : 500 } },
                      secondary: { noWrap: true },
                    }}
                  />
                </ListItemButton>
              );
            })
          )}
        </List>
      </Box>

      {/* Cột phải: Khung chat */}
      <Box sx={{ flex: 1, display: "flex", flexDirection: "column" }}>
        {!activeUser ? (
          <Box sx={{ m: "auto", textAlign: "center", color: "text.secondary" }}>
            <Typography>Chọn một cuộc trò chuyện để bắt đầu</Typography>
          </Box>
        ) : (
          <>
            <Box
              sx={{
                p: 2,
                display: "flex",
                alignItems: "center",
                gap: 1.5,
                borderBottom: "1px solid",
                borderColor: "divider",
              }}
            >
              <Avatar src={activeUser.avatar}>
                {activeUser.name?.[0]?.toUpperCase()}
              </Avatar>
              <Typography sx={{ fontWeight: 600 }}>{activeUser.name}</Typography>
            </Box>

            <Box
              sx={{
                flex: 1,
                overflowY: "auto",
                p: 2,
                display: "flex",
                flexDirection: "column",
                gap: 1.25,
                bgcolor: "#f5f7fb",
              }}
            >
              {messages.map((msg) => {
                const isMe = msg.senderId === String(currentUser.id);
                return (
                  <Box
                    key={msg.id}
                    sx={{
                      display: "flex",
                      flexDirection: "column",
                      alignItems: isMe ? "flex-end" : "flex-start",
                    }}
                  >
                    {/* Hiển thị tên người gửi thật khi là Admin hoặc tin nhắn từ hỗ trợ */}
                    {msg.senderName && (isAdmin || !isMe) && (
                      <Typography
                        variant="caption"
                        sx={{ color: "#64748b", mb: 0.25, px: 1 }}
                      >
                        {msg.senderName}
                      </Typography>
                    )}

                    <Box
                      sx={{
                        maxWidth: "65%",
                        px: 2,
                        py: 1,
                        borderRadius: 3,
                        bgcolor: isMe ? "#00695c" : "#e2e8f0",
                        color: isMe ? "#fff" : "#0f172a",
                        wordBreak: "break-word",
                      }}
                    >
                      <Typography variant="body2">{msg.text}</Typography>
                    </Box>
                  </Box>
                );
              })}
              <div ref={bottomRef} />
            </Box>

            <Box
              sx={{
                p: 1.5,
                borderTop: "1px solid",
                borderColor: "divider",
                display: "flex",
                alignItems: "center",
                gap: 1,
              }}
            >
              <TextField
                fullWidth
                size="small"
                placeholder="Nhập tin nhắn..."
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" && !e.shiftKey) {
                    e.preventDefault();
                    handleSend();
                  }
                }}
              />
              <IconButton
                color="primary"
                onClick={handleSend}
                disabled={!input.trim()}
              >
                <Send size={20} />
              </IconButton>
            </Box>
          </>
        )}
      </Box>
    </Paper>
  );
}
