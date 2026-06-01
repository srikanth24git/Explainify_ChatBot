import React, { useState, useEffect, useRef } from "react";
import { MessageCircle, X, Minus, Send, Sparkles, Loader2 } from "lucide-react";

const ExplainifyChatBot = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([]);
  const [inputValue, setInputValue] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const [isDarkMode, setIsDarkMode] = useState(false);
  const messagesEndRef = useRef(null);
  const textareaRef = useRef(null);

  // Auto-scroll to bottom when new messages arrive
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isTyping]);

  // Auto-resize textarea
  useEffect(() => {
    if (textareaRef.current) {
      textareaRef.current.style.height = "auto";
      textareaRef.current.style.height =
        Math.min(textareaRef.current.scrollHeight, 120) + "px";
    }
  }, [inputValue]);

  // Initial welcome message
  useEffect(() => {
    if (isOpen && messages.length === 0) {
      setMessages([
        {
          id: 1,
          text: "👋 Welcome to Explainify! I'm here to help you understand this webpage. Ask me anything!",
          sender: "bot",
          timestamp: Date.now(),
        },
      ]);
    }
  }, [isOpen]);

  const getPageContext = () => {
    return {
      title: document.title || "Current Page",
      url: window.location.href,
      description:
        document.querySelector('meta[name="description"]')?.content ||
        "No description",
      headings: Array.from(document.querySelectorAll("h1, h2, h3"))
        .slice(0, 10)
        .map((h) => h.textContent.trim())
        .filter(Boolean),
    };
  };

  const generateResponse = (question, context) => {
    const lowerQ = question.toLowerCase();

    if (lowerQ.includes("summarize") || lowerQ.includes("summary")) {
      return `📄 This page is about "${
        context.title
      }". The main topics include: ${context.headings
        .slice(0, 3)
        .join(", ")}. ${context.description}`;
    }

    if (lowerQ.includes("what") && lowerQ.includes("about")) {
      return `🎯 This webpage titled "${context.title}" focuses on ${
        context.headings[0] || "various topics"
      }. The main sections cover: ${context.headings.slice(0, 3).join(", ")}.`;
    }

    if (lowerQ.includes("explain")) {
      return `💡 Based on this page about "${
        context.title
      }", I can explain that the content covers ${context.headings
        .slice(0, 2)
        .join(
          " and "
        )}. Which specific part would you like me to explain in detail?`;
    }

    if (lowerQ.includes("help")) {
      return `🤝 I can help you with:\n• Summarizing the page\n• Explaining concepts\n• Answering questions about the content\n• Highlighting key points\n\nJust ask me anything!`;
    }

    return `✨ Great question! Regarding "${context.title}", ${
      context.description || `this page discusses ${context.headings[0]}`
    }. Would you like me to dive deeper into any specific section?`;
  };

  const handleSend = async () => {
    if (!inputValue.trim()) return;

    const userMessage = {
      id: Date.now(),
      text: inputValue,
      sender: "user",
      timestamp: Date.now(),
    };

    setMessages((prev) => [...prev, userMessage]);
    setInputValue("");
    setIsTyping(true);

    const context = getPageContext();

    // Simulate API delay
    setTimeout(() => {
      const botResponse = {
        id: Date.now() + 1,
        text: generateResponse(inputValue, context),
        sender: "bot",
        timestamp: Date.now(),
      };

      setMessages((prev) => [...prev, botResponse]);
      setIsTyping(false);
    }, 1200);
  };

  const handleKeyPress = (e) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  const quickActions = [
    { label: "📄 Summarize", action: "Can you summarize this page?" },
    { label: "💡 Key Points", action: "What are the key points?" },
    { label: "🎯 Main Topic", action: "What is this page about?" },
  ];

  const handleQuickAction = (action) => {
    setInputValue(action);
    setTimeout(() => handleSend(), 100);
  };

  if (!isOpen) {
    return (
      <button
        onClick={() => setIsOpen(true)}
        className="fixed bottom-6 right-6 bg-gradient-to-r from-purple-600 to-blue-600 text-white p-4 rounded-full shadow-2xl hover:scale-110 transform transition-all duration-300 z-[99999] hover:shadow-purple-500/50 group"
        aria-label="Open Explainify Chat"
      >
        <MessageCircle className="w-6 h-6 group-hover:rotate-12 transition-transform" />
        <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs w-5 h-5 rounded-full flex items-center justify-center animate-pulse">
          AI
        </span>
      </button>
    );
  }

  return (
    <div
      className={`fixed bottom-6 right-6 w-[420px] h-[650px] flex flex-col rounded-2xl shadow-2xl z-[99999] transition-all duration-300 ${
        isDarkMode ? "bg-gray-900" : "bg-white"
      }`}
    >
      {/* Header */}
      <div className="bg-gradient-to-r from-purple-600 via-purple-700 to-blue-600 text-white p-4 rounded-t-2xl flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="bg-white/20 p-2 rounded-lg backdrop-blur-sm">
            <Sparkles className="w-5 h-5" />
          </div>
          <div>
            <h3 className="font-bold text-lg">Explainify</h3>
            <p className="text-xs text-purple-100">AI Webpage Assistant</p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={() => setIsDarkMode(!isDarkMode)}
            className="hover:bg-white/20 p-2 rounded-lg transition-colors"
            title="Toggle Dark Mode"
          >
            {isDarkMode ? "🌙" : "☀️"}
          </button>
          <button
            onClick={() => setIsOpen(false)}
            className="hover:bg-white/20 p-2 rounded-lg transition-colors"
            title="Minimize"
          >
            <Minus className="w-5 h-5" />
          </button>
          <button
            onClick={() => setIsOpen(false)}
            className="hover:bg-white/20 p-2 rounded-lg transition-colors"
            title="Close"
          >
            <X className="w-5 h-5" />
          </button>
        </div>
      </div>

      {/* Messages Container */}
      <div
        className={`flex-1 overflow-y-auto p-4 space-y-4 ${
          isDarkMode
            ? "bg-gray-800"
            : "bg-gradient-to-b from-purple-50 to-blue-50"
        }`}
      >
        {messages.length === 0 ? (
          <div
            className={`${
              isDarkMode ? "bg-gray-700 text-white" : "bg-white"
            } rounded-xl p-6 shadow-lg`}
          >
            <h4 className="font-bold text-lg mb-3 flex items-center gap-2">
              <Sparkles className="w-5 h-5 text-purple-600" />
              Welcome to Explainify!
            </h4>
            <p
              className={`text-sm mb-4 ${
                isDarkMode ? "text-gray-300" : "text-gray-600"
              }`}
            >
              I can help you understand this webpage. Try asking:
            </p>
            <ul
              className={`space-y-2 text-sm ${
                isDarkMode ? "text-gray-400" : "text-gray-600"
              }`}
            >
              <li>• "Summarize this page"</li>
              <li>• "What are the key points?"</li>
              <li>• "Explain this concept to me"</li>
              <li>• "What is this article about?"</li>
            </ul>
          </div>
        ) : (
          messages.map((message) => (
            <div
              key={message.id}
              className={`flex ${
                message.sender === "user" ? "justify-end" : "justify-start"
              } animate-fadeIn`}
            >
              <div
                className={`max-w-[85%] rounded-2xl px-4 py-3 shadow-md ${
                  message.sender === "user"
                    ? "bg-gradient-to-r from-purple-600 to-blue-600 text-white rounded-br-none"
                    : isDarkMode
                    ? "bg-gray-700 text-white rounded-bl-none"
                    : "bg-white text-gray-800 rounded-bl-none"
                }`}
              >
                <p className="text-sm whitespace-pre-line break-words leading-relaxed">
                  {message.text}
                </p>
              </div>
            </div>
          ))
        )}

        {isTyping && (
          <div className="flex justify-start animate-fadeIn">
            <div
              className={`${
                isDarkMode ? "bg-gray-700" : "bg-white"
              } rounded-2xl rounded-bl-none px-5 py-3 shadow-md flex items-center gap-2`}
            >
              <Loader2 className="w-4 h-4 animate-spin text-purple-600" />
              <div className="flex gap-1">
                <span
                  className="w-2 h-2 bg-purple-600 rounded-full animate-bounce"
                  style={{ animationDelay: "0s" }}
                ></span>
                <span
                  className="w-2 h-2 bg-purple-600 rounded-full animate-bounce"
                  style={{ animationDelay: "0.2s" }}
                ></span>
                <span
                  className="w-2 h-2 bg-purple-600 rounded-full animate-bounce"
                  style={{ animationDelay: "0.4s" }}
                ></span>
              </div>
            </div>
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>

      {/* Quick Actions */}
      {messages.length <= 1 && (
        <div
          className={`px-4 py-2 ${
            isDarkMode
              ? "bg-gray-800"
              : "bg-gradient-to-b from-purple-50 to-blue-50"
          }`}
        >
          <div className="flex gap-2 flex-wrap">
            {quickActions.map((qa, idx) => (
              <button
                key={idx}
                onClick={() => handleQuickAction(qa.action)}
                className={`text-xs px-3 py-1.5 rounded-full transition-all hover:scale-105 ${
                  isDarkMode
                    ? "bg-gray-700 text-gray-300 hover:bg-gray-600"
                    : "bg-white text-gray-700 hover:bg-purple-100"
                } shadow-sm`}
              >
                {qa.label}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Input Container */}
      <div
        className={`p-4 border-t ${
          isDarkMode
            ? "bg-gray-900 border-gray-700"
            : "bg-white border-gray-200"
        }`}
      >
        <div className="flex items-end gap-2">
          <textarea
            ref={textareaRef}
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            onKeyPress={handleKeyPress}
            placeholder="Ask me anything..."
            rows={1}
            className={`flex-1 resize-none rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-purple-500 transition-all ${
              isDarkMode
                ? "bg-gray-800 text-white placeholder-gray-500 border-gray-700"
                : "bg-gray-50 text-gray-800 placeholder-gray-400 border-gray-200"
            } border`}
            style={{ maxHeight: "120px" }}
          />
          <button
            onClick={handleSend}
            disabled={!inputValue.trim() || isTyping}
            className="bg-gradient-to-r from-purple-600 to-blue-600 text-white p-3 rounded-xl hover:scale-105 active:scale-95 transition-all disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100 shadow-lg hover:shadow-purple-500/50"
          >
            <Send className="w-5 h-5" />
          </button>
        </div>
        <p
          className={`text-xs mt-2 ${
            isDarkMode ? "text-gray-500" : "text-gray-400"
          } text-center`}
        >
          Press Enter to send • Shift+Enter for new line
        </p>
      </div>

      <style jsx>{`
        @keyframes fadeIn {
          from {
            opacity: 0;
            transform: translateY(10px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        .animate-fadeIn {
          animation: fadeIn 0.3s ease-out;
        }
      `}</style>
    </div>
  );
};

export default ExplainifyChatBot;
