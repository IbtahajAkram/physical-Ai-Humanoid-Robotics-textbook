import React, { useState, useRef, useEffect } from "react";
import { Send, Bot, User, Loader2 } from "lucide-react";

interface Message {
  id: string;
  content: string;
  sender: "user" | "bot";
  timestamp: Date;
}

interface ChatbotProps {
  currentChapter?: string;
  highlightedText?: string;
  modelChoice?: "gpt-4-turbo" | "claude-3-opus" | "gemini-1.5-pro";
  onModelChange?: (model: string) => void;
  authToken?: string | null;
}

export default function Chatbot({
  currentChapter,
  highlightedText,
  modelChoice = "gpt-4-turbo",
  onModelChange,
  authToken,
}: ChatbotProps) {
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  useEffect(scrollToBottom, [messages]);

  const sendMessage = async () => {
    if (!input.trim()) return;
    const userMessage: Message = {
      id: Date.now().toString(),
      content: input,
      sender: "user",
      timestamp: new Date(),
    };
    setMessages((prev) => [...prev, userMessage]);
    setInput("");
    setIsLoading(true);
    try {
      const headers: Record<string, string> = { "Content-Type": "application/json" };
      if (authToken) headers["Authorization"] = `Bearer ${authToken}`;

      const res = await fetch("/api/chat", {
        method: "POST",
        headers,
        body: JSON.stringify({
          message: input,
          chapter: currentChapter,
          highlightedText,
          model: modelChoice,
        }),
      });
      const data = await res.json();
      setMessages((p) => [
        ...p,
        { id: crypto.randomUUID(), content: data.response, sender: "bot", timestamp: new Date() },
      ]);
    } catch {
      setMessages((p) => [
        ...p,
        { id: crypto.randomUUID(), content: "⚠️ Something went wrong.", sender: "bot", timestamp: new Date() },
      ]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleKey = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      sendMessage();
    }
  };

  return (
    <div className="chatbot-container">
      <div className="chatbot-header">
        <div className="chatbot-title">
          <Bot size={20} /> <span>Physical AI Assistant</span>
        </div>
        <select value={modelChoice} onChange={(e) => onModelChange?.(e.target.value)} className="chatbot-model">
          <option value="gpt-4-turbo">GPT-4 Turbo</option>
          <option value="claude-3-opus">Claude 3 Opus</option>
          <option value="gemini-1.5-pro">Gemini 1.5 Pro</option>
        </select>
      </div>

      <div className="chatbot-messages">
        {messages.length === 0 && <p className="chatbot-placeholder">💬 Ask anything about this chapter</p>}
        {messages.map((m) => (
          <div key={m.id} className={`chat-bubble ${m.sender}`}>
            {m.sender === "bot" ? <Bot size={16} /> : <User size={16} />}
            <div className="bubble-text">{m.content}</div>
            <span className="bubble-time">{m.timestamp.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}</span>
          </div>
        ))}
        {isLoading && (
          <div className="chat-bubble bot typing">
            <Loader2 className="spin" size={16} />
            <div className="typing-dots">
              <span></span>
              <span></span>
              <span></span>
            </div>
          </div>
        )}
        <div ref={messagesEndRef}></div>
      </div>

      <div className="chatbot-input">
        <input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={handleKey}
          placeholder="Type a message..."
          disabled={isLoading}
        />
        <button onClick={sendMessage} disabled={isLoading || !input.trim()}>
          {isLoading ? <Loader2 className="spin" /> : <Send />}
        </button>
      </div>

      {/* --- Embedded CSS --- */}
      <style>
        {`
        .chatbot-container {
          position: fixed;
          margin-top: 90px;
          bottom: 100px;
          right: 25px;
          width: 420px;
          height: 520px;
          display: flex;
          flex-direction: column;
          background: radial-gradient(circle at 10% 20%, #0f172a 0%, #1e3a8a 100%);
          border-radius: 22px;
          overflow: hidden;
          box-shadow: 0 20px 50px rgba(0,0,0,0.4);
          color: #fff;
          backdrop-filter: blur(12px);
          animation: floatIn 0.5s ease-out;
          font-family: "Inter", sans-serif;
          z-index: 1000;
        }

        .chatbot-header {
          background: rgba(255,255,255,0.08);
          padding: 14px 18px;
          display: flex;
          justify-content: space-between;
          align-items: center;
          border-bottom: 1px solid rgba(255,255,255,0.1);
          box-shadow: inset 0 -1px 0 rgba(255,255,255,0.05);
        }
        .chatbot-title {
          display: flex;
          align-items: center;
          gap: 8px;
          font-weight: 600;
          letter-spacing: 0.5px;
        }
        .chatbot-model {
          background: transparent;
          border: 1px solid rgba(255,255,255,0.2);
          color: #fff;
          border-radius: 6px;
          padding: 4px 6px;
          font-size: 0.85rem;
        }

        .chatbot-messages {
          flex: 1;
          padding: 16px;
          overflow-y: auto;
          display: flex;
          flex-direction: column;
          gap: 10px;
          scrollbar-width: thin;
        }
        .chatbot-placeholder {
          text-align: center;
          opacity: 0.6;
          margin-top: 30%;
        }

        .chat-bubble {
          display: flex;
          align-items: flex-start;
          gap: 8px;
          max-width: 80%;
          padding: 10px 14px;
          border-radius: 14px;
          line-height: 1.4;
          font-size: 0.9rem;
          animation: pop 0.25s ease-out;
          position: relative;
          word-break: break-word;
        }
        .chat-bubble.user {
          align-self: flex-end;
          background: linear-gradient(90deg, #2563eb, #4f46e5);
          border-bottom-right-radius: 4px;
        }
        .chat-bubble.bot {
          align-self: flex-start;
          background: rgba(255,255,255,0.08);
          border-bottom-left-radius: 4px;
        }
        .bubble-text {
          flex: 1;
        }
        .bubble-time {
          font-size: 0.65rem;
          opacity: 0.6;
          position: absolute;
          bottom: 4px;
          right: 10px;
        }

        .chatbot-input {
          display: flex;
          gap: 8px;
          padding: 12px 14px;
          background: rgba(255,255,255,0.05);
          border-top: 1px solid rgba(255,255,255,0.1);
        }
        .chatbot-input input {
          flex: 1;
          padding: 10px 12px;
          border-radius: 8px;
          border: none;
          outline: none;
          font-size: 0.95rem;
          color: #111827;
        }
        .chatbot-input button {
          border: none;
          background: linear-gradient(90deg, #3b82f6, #9333ea);
          border-radius: 8px;
          color: white;
          display: flex;
          align-items: center;
          justify-content: center;
          width: 40px;
          cursor: pointer;
          transition: all 0.3s ease;
        }
        .chatbot-input button:hover {
          transform: scale(1.05);
          box-shadow: 0 0 12px rgba(147,51,234,0.5);
        }

        .typing-dots {
          display: flex;
          gap: 4px;
          margin-left: 4px;
        }
        .typing-dots span {
          width: 6px;
          height: 6px;
          border-radius: 50%;
          background: #a5b4fc;
          animation: typing 1.2s infinite ease-in-out;
        }
        .typing-dots span:nth-child(2) { animation-delay: 0.2s; }
        .typing-dots span:nth-child(3) { animation-delay: 0.4s; }

        .spin { animation: spin 1s linear infinite; }

        @keyframes typing { 0%,60%,100%{transform:translateY(0);}30%{transform:translateY(-6px);} }
        @keyframes spin { from{transform:rotate(0);} to{transform:rotate(360deg);} }
        @keyframes pop { from{opacity:0;transform:scale(0.9);} to{opacity:1;transform:scale(1);} }
        @keyframes floatIn { from{opacity:0;transform:translateY(20px) scale(0.95);} to{opacity:1;transform:translateY(0) scale(1);} }

        @media (max-width:600px){
          .chatbot-container{ width:90%; right:5%; bottom:60px; height:480px; }
        }
      `}
      </style>
    </div>
  );
}
