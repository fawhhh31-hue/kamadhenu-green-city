"use client";

import React, { useState, useRef, useEffect } from "react";
import Link from "next/link";
import { Sparkles, X, Send, ArrowUpRight } from "lucide-react";

interface ChatMessage {
  id: string;
  role: "user" | "assistant";
  text: string;
  links?: { label: string; href: string }[];
}

const QUICK_PROMPTS = [
  "Residences under $6.5M",
  "Homes surrounded by nature",
  "Investment yields",
  "Book a private tour",
];

export function AiChatWidget() {
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState("");
  const [sending, setSending] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: "welcome",
      role: "assistant",
      text: "Welcome to Kamadhenu Green City. Ask me about our architectural residences, pricing, sustainability specs, or private viewings.",
    },
  ]);

  const scrollRef = useRef<HTMLDivElement>(null);
  const nextIdRef = useRef(1);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, open]);

  const sendMessage = async (textToSend: string) => {
    const trimmed = textToSend.trim();
    if (!trimmed || sending) return;

    const userMsg: ChatMessage = {
      id: `u-${nextIdRef.current++}`,
      role: "user",
      text: trimmed,
    };

    setMessages((prev) => [...prev, userMsg]);
    setInput("");
    setSending(true);

    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: trimmed }),
      });
      const data = await res.json();

      setMessages((prev) => [
        ...prev,
        {
          id: `a-${nextIdRef.current++}`,
          role: "assistant",
          text: data.reply || "How else may I assist you?",
          links: data.links,
        },
      ]);
    } catch {
      setMessages((prev) => [
        ...prev,
        {
          id: `err-${nextIdRef.current++}`,
          role: "assistant",
          text: "I could not reach the concierge service right now. Please try again.",
        },
      ]);
    } finally {
      setSending(false);
    }
  };

  return (
    <>
      {/* Floating AI Concierge Trigger (Bottom-Left) */}
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-label="Open Kamadhenu AI Concierge"
        className="fixed bottom-6 left-6 z-40 flex items-center gap-2.5 rounded-full bg-[#292720] text-[#F4F0E6] border border-[#B69A68]/55 px-4 py-3 shadow-[0_14px_34px_-10px_rgba(41,39,32,0.5)] transition-all duration-300 hover:bg-[#34483B] hover:scale-105 cursor-pointer"
      >
        <Sparkles className="w-4 h-4 text-[#B69A68]" />
        <span className="text-xs font-sans font-medium tracking-wide">
          {open ? "Close AI" : "AI Concierge"}
        </span>
      </button>

      {/* AI Chat Panel */}
      {open && (
        <div
          role="dialog"
          aria-label="Kamadhenu AI Architectural Concierge"
          className="fixed bottom-20 left-5 right-5 sm:right-auto sm:w-96 z-50 rounded-2xl bg-[#F4F0E6] border border-[#D8C7AC] shadow-2xl overflow-hidden flex flex-col max-h-[72vh]"
        >
          {/* Header */}
          <div className="bg-[#34483B] text-[#F4F0E6] px-5 py-4 flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <span className="h-8 w-8 rounded-full bg-[#495744] border border-[#B69A68]/50 flex items-center justify-center">
                <Sparkles className="w-4 h-4 text-[#B69A68]" />
              </span>
              <div>
                <p className="font-display text-base leading-none">
                  Kamadhenu AI Concierge
                </p>
                <p className="text-[11px] text-[#D8C7AC] mt-1">
                  Architectural &amp; Estate Advisory
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Close AI chat"
              className="h-8 w-8 rounded-full flex items-center justify-center text-[#F4F0E6]/80 hover:bg-[#495744] cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* Messages */}
          <div
            ref={scrollRef}
            className="flex-1 overflow-y-auto p-4 space-y-3 bg-[#F4F0E6]"
          >
            {messages.map((m) => (
              <div
                key={m.id}
                className={`flex flex-col ${
                  m.role === "user" ? "items-end" : "items-start"
                }`}
              >
                <div
                  className={`max-w-[85%] rounded-2xl px-4 py-2.5 text-sm leading-relaxed whitespace-pre-line ${
                    m.role === "user"
                      ? "bg-[#34483B] text-[#F4F0E6] rounded-br-sm"
                      : "bg-[#E6DCCB]/80 text-[#292720] border border-[#D8C7AC] rounded-bl-sm"
                  }`}
                >
                  {m.text}
                </div>
                {m.links && m.links.length > 0 && (
                  <div className="mt-2 flex flex-wrap gap-1.5">
                    {m.links.map((lnk) => (
                      <Link
                        key={lnk.href + lnk.label}
                        href={lnk.href}
                        onClick={() => setOpen(false)}
                        className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-[#FAF7F0] border border-[#D8C7AC] text-xs font-medium text-[#34483B] hover:border-[#34483B] transition-colors"
                      >
                        {lnk.label}
                        <ArrowUpRight className="w-3 h-3" />
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            ))}
            {sending && (
              <p className="text-xs text-[#495744] italic">Thinking...</p>
            )}
          </div>

          {/* Quick Prompts */}
          <div className="px-4 py-2 border-t border-[#D8C7AC]/60 bg-[#FAF7F0] flex gap-1.5 overflow-x-auto">
            {QUICK_PROMPTS.map((qp) => (
              <button
                key={qp}
                type="button"
                onClick={() => sendMessage(qp)}
                className="px-2.5 py-1 rounded-full bg-[#E6DCCB]/70 hover:bg-[#D8C7AC] text-[11px] font-medium text-[#292720] whitespace-nowrap cursor-pointer transition-colors"
              >
                {qp}
              </button>
            ))}
          </div>

          {/* Input */}
          <form
            onSubmit={(e) => {
              e.preventDefault();
              sendMessage(input);
            }}
            className="p-3 bg-[#FAF7F0] border-t border-[#D8C7AC] flex items-center gap-2"
          >
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask about villas, prices, or tours..."
              aria-label="Ask AI Concierge"
              className="flex-1 h-10 rounded-full bg-[#F4F0E6] border border-[#D8C7AC] px-4 text-sm text-[#292720] placeholder:text-[#292720]/45 focus:border-[#34483B] focus:outline-none"
            />
            <button
              type="submit"
              disabled={sending || !input.trim()}
              aria-label="Send message"
              className="h-10 w-10 rounded-full bg-[#B87559] hover:bg-[#a36348] text-[#F4F0E6] flex items-center justify-center transition-colors disabled:opacity-50 cursor-pointer shrink-0"
            >
              <Send className="w-4 h-4" />
            </button>
          </form>
        </div>
      )}
    </>
  );
}
