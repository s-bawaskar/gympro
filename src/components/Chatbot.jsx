// chatbot.jsx — Full-featured AI Gym Chatbot
import { useState, useRef, useEffect } from "react";
import { sendMessage, QUICK_PROMPTS } from "../services/chatService";
import "./chatbot.css";

const WELCOME_MESSAGE = {
  id: 1,
  role: "bot",
  content:
    "Hey! 👋 I'm **GymBot**, your personal fitness AI.\n\nI can help you with:\n🥗 **Diet Plans** — Custom nutrition advice\n💪 **Workouts** — Exercise details & form\n📅 **Planning** — Weekly training programs\n🔥 **Motivation** — When you need a push\n😴 **Recovery** — Rest & injury prevention\n\nWhat's your fitness goal today?",
  timestamp: new Date(),
};

function formatMessage(text) {
  text = text.replace(/\*\*(.*?)\*\*/g, "<strong>$1</strong>");
  text = text.replace(/\*(.*?)\*/g, "<em>$1</em>");
  text = text.replace(/\n/g, "<br/>");
  text = text.replace(/(\d+\.\s)/g, '<span class="list-num">$1</span>');
  return text;
}

export default function Chatbot() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([WELCOME_MESSAGE]);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);
  const [showQuickPrompts, setShowQuickPrompts] = useState(true);
  const messagesEndRef = useRef(null);
  const inputRef = useRef(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  useEffect(() => {
    if (isOpen) inputRef.current?.focus();
  }, [isOpen]);

  const handleSend = async (text) => {
    const messageText = text || input.trim();
    if (!messageText || isLoading) return;

    setShowQuickPrompts(false);
    setError(null);
    setInput("");

    const userMsg = {
      id: Date.now(),
      role: "user",
      content: messageText,
      timestamp: new Date(),
    };

    setMessages((prev) => [...prev, userMsg]);
    setIsLoading(true);

    try {
      const botReply = await sendMessage(messageText, messages);
      setMessages((prev) => [
        ...prev,
        {
          id: Date.now() + 1,
          role: "bot",
          content: botReply,
          timestamp: new Date(),
        },
      ]);
    } catch (err) {
      setError(err.message);
    } finally {
      setIsLoading(false);
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  const clearHistory = () => {
    setMessages([WELCOME_MESSAGE]);
    setShowQuickPrompts(true);
    setError(null);
  };

  const formatTime = (date) =>
    date.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });

  return (
    <>
      {/* Floating Button */}
      <button
        className={`chatbot-fab ${isOpen ? "fab-open" : ""}`}
        onClick={() => setIsOpen(!isOpen)}
        aria-label="Open GymBot"
      >
        {isOpen ? (
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M18 6L6 18M6 6l12 12"/></svg>
        ) : (
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.41 0-8-3.59-8-8s3.59-8 8-8 8 3.59 8 8-3.59 8-8 8zm-1-13h2v6h-2zm0 8h2v2h-2z"/></svg>
        )}
        {!isOpen && <span className="fab-badge">AI</span>}
      </button>

      {/* Chat Window */}
      {isOpen && (
        <div className="chatbot-window">
          {/* Header */}
          <div className="chatbot-header">
            <div className="chatbot-header-left">
              <div className="bot-avatar">
                <span>🤖</span>
                <span className="online-dot" />
              </div>
              <div>
                <h3>GymBot</h3>
                <span className="bot-status">
                  {isLoading ? "Thinking..." : "Your AI Fitness Coach"}
                </span>
              </div>
            </div>
            <div className="chatbot-header-right">
              <button className="icon-btn" onClick={clearHistory} title="Clear chat">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M3 6h18M8 6V4h8v2M19 6l-1 14H6L5 6"/></svg>
              </button>
              <button className="icon-btn" onClick={() => setIsOpen(false)} title="Close">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M18 6L6 18M6 6l12 12"/></svg>
              </button>
            </div>
          </div>

          {/* Messages */}
          <div className="chatbot-messages">
            {messages.map((msg) => (
              <div key={msg.id} className={`message-row ${msg.role}`}>
                {msg.role === "bot" && <div className="msg-avatar">🤖</div>}
                <div className="message-bubble">
                  <div
                    className="message-text"
                    dangerouslySetInnerHTML={{ __html: formatMessage(msg.content) }}
                  />
                  <span className="message-time">{formatTime(msg.timestamp)}</span>
                </div>
              </div>
            ))}

            {isLoading && (
              <div className="message-row bot">
                <div className="msg-avatar">🤖</div>
                <div className="message-bubble typing-bubble">
                  <span className="dot" />
                  <span className="dot" />
                  <span className="dot" />
                </div>
              </div>
            )}

            {error && (
              <div className="error-banner">
                ⚠️ {error}
                <br />
                <small>Make sure Ollama is running in background</small>
              </div>
            )}

            <div ref={messagesEndRef} />
          </div>

          {/* Quick Prompts */}
          {showQuickPrompts && (
            <div className="quick-prompts">
              <p className="quick-label">Quick Start</p>
              <div className="quick-grid">
                {QUICK_PROMPTS.map((p) => (
                  <button key={p.label} className="quick-chip" onClick={() => handleSend(p.text)}>
                    {p.label}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Input */}
          <div className="chatbot-input-area">
            <textarea
              ref={inputRef}
              className="chatbot-input"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={handleKeyDown}
              placeholder="Ask about workouts, diet, motivation..."
              rows={1}
              disabled={isLoading}
            />
            <button
              className={`send-btn ${input.trim() ? "active" : ""}`}
              onClick={() => handleSend()}
              disabled={!input.trim() || isLoading}
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M2.01 21L23 12 2.01 3 2 10l15 2-15 2z"/></svg>
            </button>
          </div>
          <p className="powered-by">Powered by DeepSeek · Ollama · Local AI</p>
        </div>
      )}
    </>
  );
}     