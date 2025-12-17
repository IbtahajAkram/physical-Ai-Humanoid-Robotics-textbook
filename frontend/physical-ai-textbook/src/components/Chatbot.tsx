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
    <div className={`chatbot-container ${isLoading ? 'loading' : ''}`}>
      <div className="chatbot-header">
        <div className="chatbot-title">
          <div className="bot-avatar">
            <Bot size={18} />
            <div className="pulse-ring"></div>
          </div>
          <div className="title-content">
            <span className="bot-name">Physical AI Assistant</span>
            <span className="bot-status">Online</span>
          </div>
        </div>
        <div className="header-controls">
          <select 
            value={modelChoice} 
            onChange={(e) => onModelChange?.(e.target.value)} 
            className="model-selector"
          >
            <option value="gpt-4-turbo">GPT-4 Turbo</option>
            <option value="claude-3-opus">Claude 3 Opus</option>
            <option value="gemini-1.5-pro">Gemini 1.5 Pro</option>
          </select>
          <div className="minimize-btn">−</div>
        </div>
      </div>

      <div className="chatbot-messages">
        {messages.length === 0 && (
          <div className="welcome-message">
            <div className="welcome-avatar">
              <Bot size={24} />
            </div>
            <h4>Welcome to Physical AI! </h4>
            <p>Ask me anything about the chapters, concepts, or get help with your learning journey.</p>
            <div className="suggestion-chips">
              <button className="chip">What is Physical AI?</button>
              <button className="chip">Explain ROS2</button>
              <button className="chip">Digital Twins?</button>
            </div>
          </div>
        )}
        
        {messages.map((m) => (
          <div key={m.id} className={`message-container ${m.sender}`}>
            <div className="message-avatar">
              {m.sender === "bot" ? <Bot size={16} /> : <User size={16} />}
            </div>
            <div className={`message-bubble ${m.sender}`}>
              <div className="message-content">{m.content}</div>
              <div className="message-meta">
                <span className="message-time">
                  {m.timestamp.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}
                </span>
              </div>
            </div>
          </div>
        ))}
        
        {isLoading && (
          <div className="message-container bot">
            <div className="message-avatar">
              <Bot size={16} />
            </div>
            <div className="message-bubble bot">
              <div className="typing-indicator">
                <div className="typing-dots">
                  <span></span>
                  <span></span>
                  <span></span>
                </div>
                <span className="typing-text">AI is thinking...</span>
              </div>
            </div>
          </div>
        )}
        <div ref={messagesEndRef}></div>
      </div>

      <div className="chatbot-input">
        <div className="input-wrapper">
          <input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleKey}
            placeholder="Ask about Physical AI..."
            disabled={isLoading}
            className="message-input"
          />
          <button 
            onClick={sendMessage} 
            disabled={isLoading || !input.trim()}
            className="send-button"
          >
            {isLoading ? <Loader2 className="spin" size={18} /> : <Send size={18} />}
          </button>
        </div>
        <div className="input-footer">
          <span className="hint">Press Enter to send</span>
        </div>
      </div>


     <style>
{`
.chatbot-container {
  position: fixed;
  bottom: 30px;
  right: 30px;
  width: 420px;
  height: 580px;
  display: flex;
  flex-direction: column;
  background: #ffffff;
  border-radius: 12px;
  overflow: hidden;
  box-shadow: 0 8px 20px rgba(0,0,0,0.1);
  color: #111827;
  font-family: "Inter", "Segoe UI", Roboto, sans-serif;
  z-index: 1000;
  border: 1px solid #e5e7eb;
}

.chatbot-header {
  background: #f9fafb;
  padding: 16px 20px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  border-bottom: 1px solid #e5e7eb;
}

.chatbot-title {
  display: flex;
  align-items: center;
  gap: 12px;
}

.bot-avatar {
  position: relative;
  width: 32px;
  height: 32px;
  border-radius: 50%;
  background: #10b981;
  display: flex;
  align-items: center;
  justify-content: center;
  color: #ffffff;
  font-weight: 600;
}

.pulse-ring {
  position: absolute;
  inset: -2px;
  border-radius: 50%;
  border: 2px solid rgba(16,185,129,0.3);
  animation: pulse 2s infinite;
}

.title-content {
  display: flex;
  flex-direction: column;
  gap: 2px;
}

.bot-name {
  font-weight: 600;
  font-size: 14px;
  color: #111827;
}

.bot-status {
  font-size: 11px;
  color: #10b981;
  font-weight: 500;
}

.header-controls {
  display: flex;
  align-items: center;
  gap: 8px;
}

.model-selector {
  background: #f3f4f6;
  border: 1px solid #d1d5db;
  color: #111827;
  border-radius: 8px;
  padding: 6px 8px;
  font-size: 12px;
  cursor: pointer;
}

.model-selector:hover {
  background: #e5e7eb;
}

.minimize-btn {
  width: 24px;
  height: 24px;
  border-radius: 50%;
  background: #f3f4f6;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  font-size: 12px;
}

.minimize-btn:hover {
  background: #e5e7eb;
}

.chatbot-messages {
  flex: 1;
  padding: 20px;
  overflow-y: auto;
  display: flex;
  flex-direction: column;
  gap: 16px;
  scrollbar-width: thin;
  scrollbar-color: rgba(107,114,128,0.3) transparent;
}

.chatbot-messages::-webkit-scrollbar {
  width: 4px;
}

.chatbot-messages::-webkit-scrollbar-track {
  background: transparent;
}

.chatbot-messages::-webkit-scrollbar-thumb {
  background: rgba(107,114,128,0.3);
  border-radius: 2px;
}

.welcome-message {
  text-align: center;
  padding: 40px 20px;
  background: #f9fafb;
  border-radius: 12px;
  margin-bottom: 20px;
  color: #111827;
}

.welcome-avatar {
  width: 48px;
  height: 48px;
  border-radius: 50%;
  background: #10b981;
  display: flex;
  align-items: center;
  justify-content: center;
  margin: 0 auto 16px;
  color: #fff;
}

.welcome-message h4 {
  margin: 0 0 8px 0;
  font-size: 16px;
  font-weight: 600;
}

.welcome-message p {
  margin: 0 0 20px 0;
  font-size: 14px;
  line-height: 1.5;
  opacity: 0.8;
}

.suggestion-chips {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  justify-content: center;
}

.chip {
  padding: 8px 12px;
  background: #d1fae5;
  border: 1px solid #10b981;
  border-radius: 16px;
  color: #065f46;
  font-size: 12px;
  cursor: pointer;
  transition: all 0.2s ease;
}

.chip:hover {
  background: #a7f3d0;
  transform: translateY(-1px);
}

.message-container {
  display: flex;
  align-items: flex-start;
  gap: 8px;
}

.message-container.user {
  flex-direction: row-reverse;
}

.message-avatar {
  width: 28px;
  height: 28px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
}

.message-container.bot .message-avatar {
  background: #10b981;
  color: #ffffff;
}

.message-container.user .message-avatar {
  background: #3b82f6;
  color: #ffffff;
}

.message-bubble {
  max-width: 75%;
  padding: 12px 16px;
  border-radius: 12px;
  position: relative;
  word-wrap: break-word;
  line-height: 1.4;
}

.message-bubble.bot {
  background: #f3f4f6;
  color: #111827;
}

.message-bubble.user {
  background: #3b82f6;
  color: #ffffff;
}

.message-content {
  font-size: 14px;
  margin-bottom: 4px;
}

.message-meta {
  display: flex;
  justify-content: flex-end;
}

.message-time {
  font-size: 11px;
  opacity: 0.6;
}

.typing-indicator {
  display: flex;
  align-items: center;
  gap: 8px;
}

.typing-dots {
  display: flex;
  gap: 3px;
}

.typing-dots span {
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: #6b7280;
  animation: typing 1.4s infinite ease-in-out;
}

.typing-dots span:nth-child(2) { animation-delay: 0.2s; }
.typing-dots span:nth-child(3) { animation-delay: 0.4s; }

.typing-text {
  font-size: 12px;
  opacity: 0.7;
  font-style: italic;
}

.chatbot-input {
  padding: 16px 20px;
  background: #f9fafb;
  border-top: 1px solid #e5e7eb;
}

.input-wrapper {
  display: flex;
  align-items: center;
  gap: 12px;
  background: #ffffff;
  border-radius: 12px;
  padding: 4px;
  border: 1px solid #e5e7eb;
}

.message-input {
  flex: 1;
  padding: 12px 16px;
  border: none;
  outline: none;
  font-size: 14px;
  background: transparent;
  color: #111827;
}

.message-input::placeholder {
  color: #9ca3af;
}

.send-button {
  width: 36px;
  height: 36px;
  border: none;
  border-radius: 50%;
  background: #10b981;
  color: white;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  transition: all 0.3s ease;
}

.send-button:hover:not(:disabled) {
  transform: scale(1.05);
  box-shadow: 0 4px 12px rgba(16,185,129,0.4);
}

.send-button:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}

.input-footer {
  text-align: center;
  margin-top: 8px;
}

.hint {
  font-size: 11px;
  opacity: 0.5;
}

@keyframes pulse {
  0% { transform: scale(1); opacity: 1; }
  100% { transform: scale(1.5); opacity: 0; }
}

@keyframes typing {
  0%, 60%, 100% { transform: translateY(0); opacity: 0.6; }
  30% { transform: translateY(-6px); opacity: 1; }
}
`}
</style>

    </div>
  );
}
