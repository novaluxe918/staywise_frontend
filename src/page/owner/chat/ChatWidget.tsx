import React, { useState, useRef, useEffect } from 'react';

interface Message {
  id: number;
  sender: 'system' | 'user' | 'admin';
  text: string;
  time: string;
}

const ChatWidget: React.FC = () => {
  const [isOpen, setIsOpen] = useState<boolean>(false);
  const [inputValue, setInputValue] = useState<string>('');
  const [messages, setMessages] = useState<Message[]>([
    {
      id: 1,
      sender: 'system',
      text: 'Xin chào Admin! Hệ thống hỗ trợ trực tuyến đã sẵn sàng.',
      time: '09:00',
    },
    {
      id: 2,
      sender: 'user',
      text: 'Chào admin, cho mình hỏi về đơn hàng #1024 ạ.',
      time: '09:05',
    },
  ]);

  const messagesEndRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isOpen]);

  const handleSendMessage = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!inputValue.trim()) return;

    const newMsg: Message = {
      id: Date.now(),
      sender: 'admin',
      text: inputValue.trim(),
      time: new Date().toLocaleTimeString([], {
        hour: '2-digit',
        minute: '2-digit',
      }),
    };

    setMessages((prev) => [...prev, newMsg]);
    setInputValue('');
  };

  return (
    <div
      style={{ position: 'fixed', bottom: '24px', right: '24px', zIndex: 9999 }}
      className="flex flex-col items-end"
    >
      {/* Khung cửa sổ Chat */}
      {isOpen && (
        <div className="mb-4 flex h-[460px] w-80 sm:w-96 flex-col overflow-hidden rounded-2xl border border-emerald-200 bg-white shadow-2xl">
          {/* Header khung chat */}
          <div className="flex items-center justify-between bg-emerald-600 px-4 py-3.5 text-white">
            <div className="flex items-center gap-2.5">
              <span className="h-2.5 w-2.5 rounded-full bg-emerald-300 animate-pulse" />
              <div>
                <h3 className="text-sm font-semibold">Hỗ trợ trực tuyến</h3>
                <p className="text-[11px] text-emerald-100">Đang hoạt động</p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setIsOpen(false)}
              className="rounded-lg p-1 text-emerald-100 hover:bg-white/20 hover:text-white"
              title="Đóng"
            >
              {/* Icon dấu gạch ngang thu nhỏ */}
              <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
              </svg>
            </button>
          </div>

          {/* Danh sách tin nhắn */}
          <div className="flex-1 space-y-3 overflow-y-auto p-4 bg-slate-50">
            {messages.map((msg) => {
              const isAdmin = msg.sender === 'admin';
              return (
                <div
                  key={msg.id}
                  className={`flex flex-col ${isAdmin ? 'items-end' : 'items-start'}`}
                >
                  <div
                    className={`max-w-[80%] rounded-2xl px-3.5 py-2 text-sm shadow-sm ${
                      isAdmin
                        ? 'bg-emerald-600 text-white rounded-br-none'
                        : 'bg-white border border-slate-200 text-slate-700 rounded-bl-none'
                    }`}
                  >
                    {msg.text}
                  </div>
                  <span className="mt-1 px-1 text-[10px] text-slate-400">
                    {msg.time}
                  </span>
                </div>
              );
            })}
            <div ref={messagesEndRef} />
          </div>

          {/* Form nhập tin nhắn */}
          <form
            onSubmit={handleSendMessage}
            className="flex items-center gap-2 border-t border-slate-200 bg-white p-3"
          >
            <input
              type="text"
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              placeholder="Nhập tin nhắn..."
              className="flex-1 rounded-xl border border-slate-300 bg-slate-50 px-3.5 py-2 text-sm text-slate-700 outline-none focus:border-emerald-500 focus:bg-white"
            />
            <button
              type="submit"
              disabled={!inputValue.trim()}
              className="flex h-9 w-9 items-center justify-center rounded-xl bg-emerald-600 text-white hover:bg-emerald-700 disabled:opacity-50"
            >
              {/* Icon Gửi */}
              <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M22 2L11 13M22 2l-7 20-4-9-9-4 20-7z" />
              </svg>
            </button>
          </form>
        </div>
      )}

      {/* Nút tròn mở/đóng Chat */}
      <button
        type="button"
        onClick={() => setIsOpen((prev) => !prev)}
        style={{ backgroundColor: '#059669' }}
        className="relative flex h-14 w-14 items-center justify-center rounded-full text-white shadow-xl hover:scale-105 active:scale-95 transition-transform"
      >
        {isOpen ? (
          /* Icon X đóng */
          <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth={2.5} viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
          </svg>
        ) : (
          /* Icon Bong bóng Chat */
          <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M8 10h.01M12 10h.01M16 10h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z"
            />
          </svg>
        )}

        {!isOpen && (
          <span className="absolute -top-1 -right-1 flex h-5 w-5 items-center justify-center rounded-full bg-rose-500 text-[11px] font-bold text-white ring-2 ring-white">
            1
          </span>
        )}
      </button>
    </div>
  );
};

export default ChatWidget;