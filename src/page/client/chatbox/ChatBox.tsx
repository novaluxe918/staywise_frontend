import React, { useEffect, useRef, useState } from "react";
import {
    Avatar,
    Box,
    Chip,
    CircularProgress,
    Fab,
    IconButton,
    Link as MuiLink,
    Paper,
    Stack,
    TextField,
    Typography,
    Zoom,
} from "@mui/material";
import { Bot, MessageCircle, Send, Sparkles, User, X } from "lucide-react";
import ReactMarkdown from "react-markdown";
import { useNavigate } from "react-router-dom";
import { sendChatMessage } from "../../../services/aiService";
import type { Message } from "../../../types/ai";


const GRADIENT_BG = "linear-gradient(135deg, #10b981 0%, #15803d 100%)";

const SUGGESTIONS = [
    "Tìm homestay ở Đà Nẵng",
    "Tìm homestay tại trung tâm Huế giá rẻ",
    "Tìm homestay gần biển",
    "Tìm phòng cho gia đình",
];


const getCurrentTime = () =>
    new Date().toLocaleTimeString("vi-VN", { hour: "2-digit", minute: "2-digit" });

const BotAvatar = () => (
    <Avatar sx={{ width: 28, height: 28, bgcolor: "#dcfce7", color: "#15803d" }}>
        <Bot size={16} />
    </Avatar>
);

const ChatBox = () => {
    const [isOpen, setIsOpen] = useState(false);
    const [input, setInput] = useState("");
    const [loading, setLoading] = useState(false);
    const [messages, setMessages] = useState<Message[]>([
        {
            id: 1,
            content: "Xin chào! 👋 Chào mừng bạn đến với StayWise. Mình có thể giúp gì cho chuyến đi của bạn?",
            sender: "bot",
            time: "Bây giờ",
        },
    ]);

    const messagesEndRef = useRef<HTMLDivElement>(null);
    const navigate = useNavigate();

    useEffect(() => {
        messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    }, [messages, loading, isOpen]);

    const handleSend = async (text = input) => {
        const noiDung = text.trim();
        if (!noiDung || loading) return;

        setMessages((prev) => [
            ...prev,
            { id: Date.now(), content: noiDung, sender: "user", time: getCurrentTime() },
        ]);
        setInput("");
        setLoading(true);

        try {
            const reply = await sendChatMessage(noiDung);
            setMessages((prev) => [
                ...prev,
                {
                    id: Date.now() + 1,
                    content: reply,
                    sender: "bot",
                    time: getCurrentTime(),
                },
            ]);
        } catch (error) {
            console.error("Lỗi gọi API AI:", error);
            setMessages((prev) => [
                ...prev,
                {
                    id: Date.now() + 1,
                    content: "Đã xảy ra lỗi khi kết nối trợ lý AI. Vui lòng thử lại sau nhé!",
                    sender: "bot",
                    time: getCurrentTime(),
                },
            ]);
        } finally {
            setLoading(false);
        }
    };

    const canSend = Boolean(input.trim()) && !loading;

    return (
        <Box sx={{ position: "fixed", bottom: 24, right: 24, zIndex: 1500 }}>
            <Zoom in={isOpen} unmountOnExit>
                <Paper
                    elevation={12}
                    sx={{
                        width: { xs: "calc(100vw - 32px)", sm: 385 },
                        height: 550,
                        maxHeight: "calc(100dvh - 100px)",
                        borderRadius: 4,
                        overflow: "hidden",
                        display: "flex",
                        flexDirection: "column",
                        boxShadow: "0 20px 40px -15px rgba(21,128,61,0.25)",
                    }}
                >
                    {/* Header */}
                    <Box
                        sx={{
                            display: "flex",
                            flexDirection: "row",
                            alignItems: "center",
                            justifyContent: "space-between",
                            background: GRADIENT_BG,
                            color: "white",
                            px: 2.5,
                            py: 2,
                        }}
                    >
                        <Box sx={{ display: "flex", flexDirection: "row", gap: 1.5, alignItems: "center" }}>
                            <Avatar sx={{ bgcolor: "rgba(255,255,255,0.2)" }}>
                                <Bot size={22} />
                            </Avatar>
                            <Box>
                                <Typography sx={{ fontWeight: 700, fontSize: 15 }}>StayWise AI</Typography>
                                <Typography sx={{ fontSize: 11.5, color: "#dcfce7" }}>● Sẵn sàng hỗ trợ</Typography>
                            </Box>
                        </Box>
                        <IconButton size="small" onClick={() => setIsOpen(false)} sx={{ color: "white" }}>
                            <X size={18} />
                        </IconButton>
                    </Box>

                    {/* Nội dung tin nhắn */}
                    <Box
                        sx={{
                            flex: 1,
                            overflowY: "auto",
                            p: 2,
                            background: "linear-gradient(180deg, #f0fdf4 0%, #f8fafc 35%)",
                        }}
                    >
                        <Typography sx={{ textAlign: "center", fontSize: 11, color: "#64748b", mb: 2 }}>
                            Hôm nay
                        </Typography>

                        {messages.map((msg) => {
                            const isUser = msg.sender === "user";
                            return (
                                <Box
                                    key={msg.id}
                                    sx={{
                                        display: "flex",
                                        flexDirection: "row",
                                        justifyContent: isUser ? "flex-end" : "flex-start",
                                        alignItems: "flex-end",
                                        gap: 1,
                                        mb: 2,
                                    }}
                                >
                                    {!isUser && <BotAvatar />}

                                    <Box sx={{ maxWidth: "85%", minWidth: 0 }}>
                                        <Box
                                            sx={{
                                                px: 1.8,
                                                py: 1.2,
                                                borderRadius: isUser ? "16px 16px 4px 16px" : "16px 16px 16px 4px",
                                                background: isUser ? GRADIENT_BG : "white",
                                                color: isUser ? "white" : "#1e293b",
                                                boxShadow: "0 2px 8px rgba(0,0,0,0.04)",
                                                border: isUser ? "none" : "1px solid #f1f5f9",
                                                fontSize: 13.5,
                                                lineHeight: 1.5,
                                                overflowWrap: "anywhere",
                                                // Tùy chỉnh khoảng cách các thẻ Markdown của AI
                                                "& p": { m: 0, mb: 0.8, "&:last-child": { mb: 0 } },
                                                "& ul, & ol": { pl: 2.2, my: 0.5 },
                                                "& li": { mb: 0.5 },
                                            }}
                                        >
                                            {isUser ? (
                                                <Typography sx={{ fontSize: 13.5, lineHeight: 1.45, whiteSpace: "pre-wrap" }}>
                                                    {msg.content}
                                                </Typography>
                                            ) : (
                                                <ReactMarkdown
                                                    components={{
                                                        a: ({ href, children }) => {
                                                            const handleLinkClick = (e: React.MouseEvent) => {
                                                                if (!href) return;
                                                                // Chuyển trang nội bộ bằng React Router nếu là link của StayWise
                                                                if (href.startsWith(window.location.origin)) {
                                                                    e.preventDefault();
                                                                    const path = href.replace(window.location.origin, "");
                                                                    navigate(path);
                                                                } else if (href.startsWith("/")) {
                                                                    e.preventDefault();
                                                                    navigate(href);
                                                                }
                                                            };

                                                            return (
                                                                <MuiLink
                                                                    href={href}
                                                                    onClick={handleLinkClick}
                                                                    sx={{
                                                                        color: "#15803d",
                                                                        fontWeight: 700,
                                                                        textDecoration: "underline",
                                                                        cursor: "pointer",
                                                                        "&:hover": { color: "#10b981" },
                                                                    }}
                                                                >
                                                                    {children}
                                                                </MuiLink>
                                                            );
                                                        },
                                                    }}
                                                >
                                                    {msg.content}
                                                </ReactMarkdown>
                                            )}
                                        </Box>

                                        <Typography
                                            component="span"
                                            sx={{
                                                display: "block",
                                                fontSize: 10,
                                                color: "#94a3b8",
                                                textAlign: isUser ? "right" : "left",
                                                mt: 0.5,
                                                px: 0.5,
                                            }}
                                        >
                                            {msg.time}
                                        </Typography>
                                    </Box>

                                    {isUser && (
                                        <Avatar sx={{ width: 28, height: 28, bgcolor: "#e2e8f0", color: "#475569" }}>
                                            <User size={15} />
                                        </Avatar>
                                    )}
                                </Box>
                            );
                        })}

                        {loading && (
                            <Stack direction="row" spacing={1} sx={{ alignItems: "center", mb: 2 }}>
                                <BotAvatar />
                                <Paper
                                    elevation={0}
                                    sx={{ px: 2, py: 1.2, borderRadius: 2, display: "flex", alignItems: "center", gap: 1 }}
                                >
                                    <CircularProgress size={14} color="success" />
                                    <Typography sx={{ fontSize: 12, color: "text.secondary" }}>
                                        StayWise đang suy nghĩ...
                                    </Typography>
                                </Paper>
                            </Stack>
                        )}

                        {messages.length === 1 && !loading && (
                            <Box sx={{ mt: 2 }}>
                                <Stack direction="row" spacing={0.5} sx={{ alignItems: "center", mb: 1 }}>
                                    <Sparkles size={13} color="#15803d" />
                                    <Typography sx={{ fontSize: 11.5, fontWeight: 600 }}>Gợi ý nhanh cho bạn:</Typography>
                                </Stack>

                                <Box sx={{ display: "flex", flexWrap: "wrap", gap: 0.8 }}>
                                    {SUGGESTIONS.map((item) => (
                                        <Chip
                                            key={item}
                                            label={item}
                                            size="small"
                                            onClick={() => handleSend(item)}
                                            sx={{
                                                color: "#15803d",
                                                bgcolor: "white",
                                                border: "1px solid #bbf7d0",
                                                fontSize: 12,
                                                "&:hover": { background: GRADIENT_BG, color: "white", borderColor: "transparent" },
                                            }}
                                        />
                                    ))}
                                </Box>
                            </Box>
                        )}

                        <div ref={messagesEndRef} />
                    </Box>

                    {/* Khung nhập tin nhắn */}
                    <Box sx={{ p: 1.5, bgcolor: "white", borderTop: "1px solid #f1f5f9" }}>
                        <Box sx={{ display: "flex", flexDirection: "row", alignItems: "center", gap: 1 }}>
                            <TextField
                                fullWidth
                                size="small"
                                placeholder="Nhập yêu cầu tìm HomeStay..."
                                value={input}
                                onChange={(e) => setInput(e.target.value)}
                                onKeyDown={(e) => {
                                    if (e.key === "Enter" && !e.shiftKey) {
                                        e.preventDefault();
                                        handleSend();
                                    }
                                }}
                                sx={{
                                    "& .MuiOutlinedInput-root": {
                                        borderRadius: 6,
                                        fontSize: 13.5,
                                        bgcolor: "#f8fafc",
                                    },
                                }}
                            />
                            <IconButton
                                onClick={() => handleSend()}
                                disabled={!canSend}
                                sx={{
                                    width: 40,
                                    height: 40,
                                    background: canSend ? GRADIENT_BG : "#e2e8f0",
                                    color: "white",
                                    "&:hover": { opacity: 0.9 },
                                }}
                            >
                                <Send size={17} />
                            </IconButton>
                        </Box>

                        <Typography sx={{ textAlign: "center", fontSize: 10, color: "#94a3b8", mt: 1 }}>
                            StayWise • Đồng hành cùng chuyến đi của bạn
                        </Typography>
                    </Box>
                </Paper>
            </Zoom>

            {!isOpen && (
                <Fab
                    onClick={() => setIsOpen(true)}
                    sx={{
                        width: 58,
                        height: 58,
                        background: GRADIENT_BG,
                        color: "white",
                        boxShadow: "0 8px 24px rgba(21,128,61,0.38)",
                        "&:hover": { transform: "scale(1.06)" },
                    }}
                >
                    <MessageCircle size={26} />
                </Fab>
            )}
        </Box>
    );
};

export default ChatBox;
