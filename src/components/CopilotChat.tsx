import React, { useState, useEffect, useRef } from "react";
import { Message } from "../types";
import { Bot, Send, X, ArrowUpRight, Sparkles, User, RefreshCw } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

interface CopilotChatProps {
  isOpen: boolean;
  onClose: () => void;
}

const INITIAL_PROMPTS = [
  "Tell me about AgroVision",
  "What are your core programming languages?",
  "Where are you studying?",
  "How can I contact Sanjay?"
];

export default function CopilotChat({ isOpen, onClose }: CopilotChatProps) {
  const [messages, setMessages] = useState<Message[]>([
    {
      role: "assistant",
      content: "Hello! I am Sanjay's digital copilot. Ask me anything about Sanjay's programming expertise, his college admissions matching engine, his AgroVision project, or how we can collaborate!",
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    }
  ]);
  const [inputMessage, setInputMessage] = useState<string>("");
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const threadEndRef = useRef<HTMLDivElement | null>(null);

  // Auto Scroll threads
  useEffect(() => {
    threadEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isLoading]);

  const handleSendMessage = async (userText: string) => {
    if (!userText.trim()) return;

    const timeStr = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    const userMsg: Message = { role: "user", content: userText, timestamp: timeStr };

    setMessages(prev => [...prev, userMsg]);
    setInputMessage("");
    setIsLoading(true);

    try {
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          messages: [...messages, userMsg].map(m => ({ role: m.role, content: m.content }))
        })
      });

      if (!response.ok) throw new Error("Could not execute digital core chat.");
      const replyData = await response.json();

      setMessages(prev => [...prev, {
        role: "assistant",
        content: replyData.text,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      }]);
    } catch (err) {
      console.error("Chat error:", err);
      // Fallback response inside safety margins
      setMessages(prev => [...prev, {
        role: "assistant",
        content: "I apologies, but my connection node hit a temporary congestion safety limit. I can verify that Sanjay specialized extensively in Python Programming, SQL, and Web developing, and is ready for roles at ravisanjay996@gmail.com!",
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      }]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop Blur */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.5 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black z-40 backdrop-blur-sm"
          />

          {/* Drawer Sidebar */}
          <motion.div
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", damping: 25, stiffness: 220 }}
            className="fixed top-0 right-0 h-full w-full sm:w-[480px] bg-zinc-950 border-l border-zinc-900 shadow-[0_0_50px_rgba(0,0,0,0.8)] z-50 flex flex-col justify-between overflow-hidden"
          >
            {/* Drawer Header */}
            <div className="p-5 border-b border-zinc-900 bg-zinc-900/10 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-zinc-900 border border-zinc-800 flex items-center justify-center text-emerald-400 relative">
                  <span className="absolute top-1 right-1 flex h-2 w-2">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
                  </span>
                  <Bot className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-sm font-sans font-semibold text-white tracking-tight flex items-center gap-1.5">
                    Sanjay's Digital Copilot
                    <span className="text-[9px] font-mono font-medium text-emerald-400 bg-emerald-500/10 px-1 py-0.5 rounded border border-emerald-500/20 uppercase tracking-widest leading-none">
                      v1.2 Live
                    </span>
                  </h4>
                  <p className="text-[10px] text-zinc-500 font-sans">
                    Powered by Gemini 3.5 & Agent Context
                  </p>
                </div>
              </div>

              <button
                onClick={onClose}
                className="p-1.5 rounded-lg bg-zinc-900 border border-zinc-800 hover:bg-zinc-800 text-zinc-400 hover:text-white transition cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Messages Thread Container */}
            <div className="flex-1 overflow-y-auto p-5 space-y-5 scrollbar-thin scrollbar-thumb-zinc-800 scrollbar-track-transparent">
              {messages.map((msg, mIdx) => {
                const isAssistant = msg.role === "assistant";
                return (
                  <div
                    key={mIdx}
                    className={`flex gap-3 max-w-[85%] ${
                      isAssistant ? "mr-auto" : "ml-auto flex-row-reverse"
                    }`}
                  >
                    {/* Role Icon representation */}
                    <div className={`w-8 h-8 rounded-full border flex items-center justify-center flex-shrink-0 text-xs ${
                      isAssistant 
                        ? "bg-zinc-900 border-zinc-800 text-emerald-400" 
                        : "bg-indigo-950 border-indigo-900 text-indigo-300"
                    }`}>
                      {isAssistant ? <Bot className="w-4 h-4" /> : <User className="w-4 h-4" />}
                    </div>

                    {/* Styled Text Balloon */}
                    <div className="space-y-1">
                      <div className={`p-3.5 rounded-2xl text-xs font-sans leading-relaxed text-zinc-300 ${
                        isAssistant
                          ? "bg-zinc-900/50 border border-zinc-900/60 rounded-tl-none text-left"
                          : "bg-indigo-600/15 border border-indigo-500/20 rounded-tr-none text-left"
                      }`}>
                        {msg.content}
                      </div>
                      <p className="text-[9px] font-mono text-zinc-600 text-right">
                        {msg.timestamp}
                      </p>
                    </div>
                  </div>
                );
              })}

              {isLoading && (
                <div className="flex gap-3 max-w-[85%] mr-auto">
                  <div className="w-8 h-8 rounded-full border bg-zinc-900 border-zinc-800 text-emerald-400 flex items-center justify-center flex-shrink-0">
                    <RefreshCw className="w-4 h-4 animate-spin" />
                  </div>
                  <div className="bg-zinc-900/30 border border-zinc-900 rounded-2xl rounded-tl-none p-3.5 flex items-center gap-2">
                    <span className="w-1.5 h-1.5 bg-emerald-400 rounded-full animate-bounce" style={{ animationDelay: '0ms' }} />
                    <span className="w-1.5 h-1.5 bg-emerald-400 rounded-full animate-bounce" style={{ animationDelay: '150ms' }} />
                    <span className="w-1.5 h-1.5 bg-emerald-400 rounded-full animate-bounce" style={{ animationDelay: '300ms' }} />
                  </div>
                </div>
              )}
              <div ref={threadEndRef} />
            </div>

            {/* Quick Helper prompts and keyboard input */}
            <div className="p-5 border-t border-zinc-900 bg-zinc-900/5 space-y-4">
              {/* Preset prompt buttons */}
              {messages.length === 1 && (
                <div className="space-y-1.5">
                  <p className="text-[10px] font-mono text-zinc-500 uppercase tracking-widest pl-0.5">
                    Select Quick Query
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {INITIAL_PROMPTS.map((promptText, pIdx) => (
                      <button
                        key={pIdx}
                        onClick={() => handleSendMessage(promptText)}
                        className="text-[10px] font-sans font-medium text-zinc-400 hover:text-white px-2.5 py-1.5 bg-zinc-900 border border-zinc-800 rounded-lg hover:border-zinc-700 transition active:scale-[0.98] cursor-pointer"
                      >
                        {promptText}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Text Input Row */}
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  handleSendMessage(inputMessage);
                }}
                className="flex gap-2"
              >
                <input
                  type="text"
                  value={inputMessage}
                  onChange={(e) => setInputMessage(e.target.value)}
                  placeholder="Ask about Sanjay's stack or studies..."
                  disabled={isLoading}
                  className="flex-1 px-3 py-2.5 bg-zinc-900 border border-zinc-800 rounded-lg text-xs text-zinc-300 focus:ring-1 focus:ring-emerald-500 focus:outline-none disabled:opacity-50"
                />
                <button
                  type="submit"
                  disabled={isLoading || !inputMessage.trim()}
                  className="px-3 py-2.5 bg-emerald-500 text-zinc-950 rounded-lg hover:bg-emerald-400 font-bold transition flex items-center justify-center disabled:opacity-40 cursor-pointer"
                >
                  <Send className="w-3.5 h-3.5" />
                </button>
              </form>

              <div className="text-[10px] text-zinc-600 font-mono text-center flex items-center justify-center gap-1 mr-1">
                <span>Direct response via ravisanjay996@gmail.com</span>
                <ArrowUpRight className="w-3 h-3" />
              </div>
            </div>

          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
