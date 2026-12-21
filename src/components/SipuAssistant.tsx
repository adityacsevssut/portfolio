"use client";

import { useState, useRef, useEffect, type FormEvent } from "react";
import { motion } from "framer-motion";
import {
  Bot,
  Send,
  Square,
  RotateCcw,
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";

interface ChatMessage {
  id: string;
  role: "user" | "model";
  text: string;
}

const WELCOME_MESSAGE: ChatMessage = {
  id: "sipu-welcome",
  role: "model",
  text: "Hi! I'm **SIPU**, Aditya's Personal Assistant. Ask me anything about his projects, tech stack, education, or how to reach him.",
};

const QUICK_PROMPTS = [
  { label: "Who is Aditya?", query: "Who is Aditya?" },
  {
    label: "Wanna know about his skills?",
    query: "Wanna know about his skills?",
  },
  { label: "Best Project", query: "Which is Aditya's best project and why?" },
  { label: "Why hire Aditya?", query: "Why should we hire Aditya?" },
  { label: "How to contact him?", query: "How can I contact him?" },
];

function formatInlineSegments(text: string) {
  const tokenRegex = /(\[[^\]]+\]\(https?:\/\/[^)\s]+\)|https?:\/\/[^\s)]+|\*\*[^*]+\*\*)/g;
  const parts = text.split(tokenRegex);

  return parts.map((part, idx) => {
    if (!part) return null;

    const mdLinkMatch = part.match(/^\[([^\]]+)\]\((https?:\/\/[^)\s]+)\)$/);
    if (mdLinkMatch) {
      return (
        <a
          key={idx}
          href={mdLinkMatch[2]}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-0.5 text-[#FCA5A5] underline decoration-[#EF4444]/60 hover:text-white transition-colors"
        >
          <span>{mdLinkMatch[1]}</span>
          <ArrowUpRight size={12} className="inline shrink-0" />
        </a>
      );
    }

    if (part.startsWith("http://") || part.startsWith("https://")) {
      return (
        <a
          key={idx}
          href={part}
          target="_blank"
          rel="noopener noreferrer"
          className="text-[#FCA5A5] underline decoration-[#EF4444]/60 hover:text-white break-all transition-colors"
        >
          {part}
        </a>
      );
    }

    if (part.startsWith("**") && part.endsWith("**") && part.length > 4) {
      return (
        <strong key={idx} className="font-bold text-white">
          {part.slice(2, -2)}
        </strong>
      );
    }

    return <span key={idx}>{part}</span>;
  });
}

function FormattedReply({ text }: { text: string }) {
  const lines = text.split(/\r?\n/);

  return (
    <div className="space-y-1.5 text-sm sm:text-[15px] leading-relaxed text-[#E5E7EB]">
      {lines.map((line, i) => {
        const trimmed = line.trim();
        if (!trimmed) return <div key={i} className="h-1" />;

        if (trimmed.startsWith("- ") || trimmed.startsWith("* ")) {
          return (
            <div key={i} className="flex items-start gap-2 pl-1">
              <span className="text-[#EF4444] mt-[1px] shrink-0">&bull;</span>
              <span>{formatInlineSegments(trimmed.slice(2))}</span>
            </div>
          );
        }

        return <p key={i}>{formatInlineSegments(trimmed)}</p>;
      })}
    </div>
  );
}

export function SipuAssistant() {
  const [messages, setMessages] = useState<ChatMessage[]>([WELCOME_MESSAGE]);
  const [input, setInput] = useState("");
  const [isStreaming, setIsStreaming] = useState(false);
  const [errorText, setErrorText] = useState<string | null>(null);

  const abortRef = useRef<AbortController | null>(null);
  const scrollContainerRef = useRef<HTMLDivElement | null>(null);
  const promptSliderRef = useRef<HTMLDivElement | null>(null);
  const pendingQueueRef = useRef("");
  const streamDoneRef = useRef(false);
  const drainIntervalRef = useRef<number | null>(null);
  const nextIdRef = useRef(0);

  const clearDrainTimer = () => {
    if (drainIntervalRef.current !== null) {
      window.clearInterval(drainIntervalRef.current);
      drainIntervalRef.current = null;
    }
    pendingQueueRef.current = "";
    streamDoneRef.current = false;
  };

  const slidePrompts = (direction: "left" | "right") => {
    const el = promptSliderRef.current;
    if (!el) return;
    el.scrollBy({
      left: direction === "left" ? -180 : 180,
      behavior: "smooth",
    });
  };

  useEffect(() => {
    const el = scrollContainerRef.current;
    if (!el) return;
    el.scrollTop = el.scrollHeight;
  }, [messages, isStreaming]);

  useEffect(() => {
    return () => {
      abortRef.current?.abort();
      clearDrainTimer();
    };
  }, []);

  const stopGeneration = () => {
    abortRef.current?.abort();
    abortRef.current = null;
    clearDrainTimer();
    setIsStreaming(false);
  };

  const resetChat = () => {
    stopGeneration();
    setMessages([WELCOME_MESSAGE]);
    setErrorText(null);
  };

  const sendPrompt = async (rawPrompt: string) => {
    const trimmed = rawPrompt.trim();
    if (!trimmed || isStreaming) return;

    setErrorText(null);
    nextIdRef.current += 1;
    const userMsg: ChatMessage = {
      id: `u-${nextIdRef.current}`,
      role: "user",
      text: trimmed,
    };
    nextIdRef.current += 1;
    const assistantId = `m-${nextIdRef.current}`;
    const placeholderMsg: ChatMessage = {
      id: assistantId,
      role: "model",
      text: "",
    };

    const historyForApi = messages
      .filter((m) => m.id !== WELCOME_MESSAGE.id && m.text.trim().length > 0)
      .concat(userMsg)
      .slice(-12)
      .map((m) => ({ role: m.role, text: m.text }));

    setMessages((prev) => [...prev, userMsg, placeholderMsg]);
    setInput("");
    setIsStreaming(true);

    const controller = new AbortController();
    abortRef.current = controller;

    try {
      const response = await fetch("/api/sipu", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        signal: controller.signal,
        body: JSON.stringify({ messages: historyForApi }),
      });

      if (!response.ok || !response.body) {
        let errMessage = "Unable to reach SIPU right now. Please try again.";
        try {
          const errJson = (await response.json()) as { error?: string };
          if (errJson.error) errMessage = errJson.error;
        } catch {
          // Ignore non-JSON error body
        }
        throw new Error(errMessage);
      }

      const reader = response.body.getReader();
      const decoder = new TextDecoder();
      let sseBuffer = "";

      clearDrainTimer();
      drainIntervalRef.current = window.setInterval(() => {
        const queued = pendingQueueRef.current;
        if (queued.length > 0) {
          const step = queued.length > 120 ? 6 : queued.length > 40 ? 3 : 2;
          const chunk = queued.slice(0, step);
          pendingQueueRef.current = queued.slice(step);
          setMessages((prev) =>
            prev.map((m) =>
              m.id === assistantId ? { ...m, text: m.text + chunk } : m
            )
          );
          return;
        }
        if (streamDoneRef.current) {
          clearDrainTimer();
          setIsStreaming(false);
        }
      }, 16);

      while (true) {
        const { done, value } = await reader.read();
        if (done) break;

        sseBuffer += decoder.decode(value, { stream: true });
        const lines = sseBuffer.split(/\r?\n/);
        sseBuffer = lines.pop() ?? "";

        for (const rawLine of lines) {
          const line = rawLine.trim();
          if (!line.startsWith("data:")) continue;
          const payload = line.slice(5).trim();
          if (!payload) continue;

          try {
            const parsed = JSON.parse(payload) as {
              delta?: string;
              error?: string;
            };
            if (parsed.error) {
              throw new Error(parsed.error);
            }
            if (parsed.delta) {
              pendingQueueRef.current += parsed.delta;
            }
          } catch (innerErr) {
            if (innerErr instanceof SyntaxError) continue;
            throw innerErr;
          }
        }
      }

      streamDoneRef.current = true;
      if (pendingQueueRef.current.length === 0) {
        clearDrainTimer();
        setIsStreaming(false);
      }
    } catch (err) {
      clearDrainTimer();
      if (err instanceof DOMException && err.name === "AbortError") {
        setMessages((prev) =>
          prev.map((m) =>
            m.id === assistantId && !m.text.trim()
              ? { ...m, text: "Generation stopped." }
              : m
          )
        );
      } else {
        const msg =
          err instanceof Error
            ? err.message
            : "Something went wrong. Please try again.";
        setErrorText(msg);
        setMessages((prev) =>
          prev.filter((m) => m.id !== assistantId || m.text.trim().length > 0)
        );
      }
      setIsStreaming(false);
    } finally {
      abortRef.current = null;
    }
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    void sendPrompt(input);
  };

  return (
    <section
      id="sipu"
      aria-label="SIPU Personal Assistant"
      className="scroll-mt-20 py-14 md:py-20 px-4 sm:px-6 border-t border-white/[0.06] relative overflow-hidden"
    >
      <div className="container mx-auto relative z-10 max-w-3xl">
        {/* Section Heading Matching Portfolio Code Style */}
        <div className="text-center mb-8 md:mb-10">
          <h2 className="text-3xl md:text-5xl font-bold text-white flex flex-wrap justify-center items-center gap-x-2 tracking-tight">
            <span className="text-[#EF4444]">SIPU</span>
            <span>
              .ask(<span className="text-emerald-400">&quot;Aditya&quot;</span>);
            </span>
          </h2>
          <p className="text-[var(--color-text-secondary)] mt-3 text-sm md:text-base">
            {"// Ask Aditya's AI assistant about skills, projects & availability"}
          </p>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.45, ease: "easeOut" }}
          className="bg-black/95 backdrop-blur-2xl border border-white/[0.12] rounded-2xl shadow-[0_20px_56px_rgba(0,0,0,0.95),0_0_28px_rgba(239,68,68,0.12)] relative overflow-hidden"
        >
          {/* Centered Top Crimson Shimmer */}
          <div className="pointer-events-none absolute -top-px inset-x-10 h-[1.5px] bg-gradient-to-r from-transparent via-[#EF4444]/85 to-transparent shadow-[0_0_12px_rgba(239,68,68,0.65)]" />

          {/* Clean Compact Header */}
          <div className="px-4 sm:px-6 py-3.5 border-b border-white/[0.08] bg-[#060608] flex items-center justify-between gap-3">
            <div className="flex items-center gap-3 min-w-0">
              <div className="w-10 h-10 rounded-full bg-[#EF4444]/15 border border-[#EF4444]/45 flex items-center justify-center text-[#EF4444] shrink-0 shadow-[0_0_18px_rgba(239,68,68,0.22)]">
                <Bot size={20} />
              </div>
              <div className="min-w-0">
                <h3 className="text-base sm:text-lg font-bold tracking-[0.14em] text-white leading-tight">
                  SIPU
                </h3>
                <p className="text-xs text-[#A3A3A3] truncate">
                  Aditya&apos;s Personal Assistant
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2 shrink-0">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#0D0D12] border border-white/[0.1] text-xs text-[#E5E7EB]">
                <span
                  className={`w-2 h-2 rounded-full ${
                    isStreaming
                      ? "bg-[#EF4444] animate-ping"
                      : "bg-emerald-400 animate-pulse"
                  }`}
                />
                <span>{isStreaming ? "Thinking" : "Online"}</span>
              </span>

              {messages.length > 1 && (
                <button
                  type="button"
                  onClick={resetChat}
                  aria-label="Reset conversation"
                  title="New chat"
                  className="w-8 h-8 rounded-full bg-white/[0.04] border border-white/[0.1] flex items-center justify-center text-[#9CA3AF] hover:text-white hover:border-[#EF4444]/50 transition-colors cursor-pointer"
                >
                  <RotateCcw size={14} />
                </button>
              )}
            </div>
          </div>

          {/* Dynamic Scrollable Chat Thread */}
          <div
            ref={scrollContainerRef}
            className="min-h-[150px] max-h-[380px] overflow-y-auto px-4 sm:px-6 py-5 space-y-4 bg-gradient-to-b from-[#040406] to-[#08080B]"
          >
            {messages.map((msg) => {
              const isUser = msg.role === "user";
              return (
                <div
                  key={msg.id}
                  className={`flex items-start gap-2.5 ${
                    isUser ? "justify-end" : "justify-start"
                  }`}
                >
                  {!isUser && (
                    <div className="w-7 h-7 rounded-full bg-[#EF4444]/15 border border-[#EF4444]/40 flex items-center justify-center text-[#EF4444] shrink-0 mt-0.5">
                      <Bot size={14} />
                    </div>
                  )}

                  <div
                    className={`max-w-[85%] rounded-2xl px-4 py-2.5 ${
                      isUser
                        ? "bg-[#EF4444]/20 border border-[#EF4444]/45 text-white rounded-br-sm shadow-[0_4px_16px_rgba(239,68,68,0.12)]"
                        : "bg-[#0F0F14] border border-white/[0.1] text-[#E5E7EB] rounded-tl-sm"
                    }`}
                  >
                    {isUser ? (
                      <p className="text-sm sm:text-[15px] leading-relaxed whitespace-pre-wrap">
                        {msg.text}
                      </p>
                    ) : msg.text ? (
                      <FormattedReply text={msg.text} />
                    ) : (
                      <div className="flex items-center gap-1.5 py-1.5">
                        <span className="w-1.5 h-1.5 rounded-full bg-[#EF4444] animate-bounce [animation-delay:0ms]" />
                        <span className="w-1.5 h-1.5 rounded-full bg-[#EF4444] animate-bounce [animation-delay:150ms]" />
                        <span className="w-1.5 h-1.5 rounded-full bg-[#EF4444] animate-bounce [animation-delay:300ms]" />
                      </div>
                    )}
                  </div>
                </div>
              );
            })}

            {errorText && (
              <p className="text-xs sm:text-sm text-[#FCA5A5] text-center bg-[#EF4444]/10 border border-[#EF4444]/30 rounded-xl px-4 py-2.5">
                {errorText}
              </p>
            )}
          </div>

          {/* Clean Input Dock + Horizontal Slider */}
          <div className="border-t border-white/[0.08] bg-[#060608] px-3 sm:px-4 pt-2.5 pb-3.5 space-y-2.5">
            {/* Single-row horizontal prompt slider right above search bar */}
            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={() => slidePrompts("left")}
                aria-label="Scroll prompts left"
                className="hidden sm:flex w-6 h-6 rounded-full bg-white/[0.04] border border-white/[0.08] hover:border-[#EF4444]/50 items-center justify-center text-[#9CA3AF] hover:text-white shrink-0 transition-colors cursor-pointer"
              >
                <ChevronLeft size={13} />
              </button>

              <div
                ref={promptSliderRef}
                className="flex-1 flex flex-nowrap items-center gap-2 overflow-x-auto scroll-smooth whitespace-nowrap [scrollbar-width:none] [&::-webkit-scrollbar]:hidden py-0.5"
              >
                {QUICK_PROMPTS.map((item) => (
                  <button
                    key={item.label}
                    type="button"
                    disabled={isStreaming}
                    onClick={() => void sendPrompt(item.query)}
                    className="shrink-0 whitespace-nowrap px-3.5 py-1 rounded-full bg-[#101016] border border-white/[0.11] hover:border-[#EF4444]/65 hover:bg-[#EF4444]/12 text-xs text-[#D1D5DB] hover:text-white transition-all disabled:opacity-50 cursor-pointer"
                  >
                    {item.label}
                  </button>
                ))}
              </div>

              <button
                type="button"
                onClick={() => slidePrompts("right")}
                aria-label="Scroll prompts right"
                className="hidden sm:flex w-6 h-6 rounded-full bg-white/[0.04] border border-white/[0.08] hover:border-[#EF4444]/50 items-center justify-center text-[#9CA3AF] hover:text-white shrink-0 transition-colors cursor-pointer"
              >
                <ChevronRight size={13} />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="flex items-center gap-2.5">
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Ask SIPU anything about Aditya..."
                maxLength={1000}
                disabled={isStreaming}
                aria-label="Ask SIPU a question about Aditya"
                suppressHydrationWarning
                className="flex-1 min-w-0 bg-[#0D0D12] border border-white/[0.14] focus:border-[#EF4444]/65 rounded-full px-4 py-2.5 text-sm sm:text-base text-white placeholder:text-[#737373] outline-none transition-colors disabled:opacity-60"
              />

              {isStreaming ? (
                <button
                  type="button"
                  onClick={stopGeneration}
                  aria-label="Stop response"
                  title="Stop"
                  className="w-10 h-10 rounded-full bg-[#1A1A20] border border-[#EF4444]/60 text-[#EF4444] hover:bg-[#EF4444] hover:text-white flex items-center justify-center shrink-0 transition-colors cursor-pointer"
                >
                  <Square size={15} />
                </button>
              ) : (
                <button
                  type="submit"
                  disabled={!input.trim()}
                  aria-label="Send question to SIPU"
                  title="Send"
                  className="w-10 h-10 rounded-full bg-[#EF4444] hover:bg-[#DC2626] disabled:bg-[#22222A] disabled:text-[#737373] text-white flex items-center justify-center shrink-0 transition-colors shadow-[0_0_16px_rgba(239,68,68,0.3)] disabled:shadow-none cursor-pointer disabled:cursor-not-allowed"
                >
                  <Send size={16} />
                </button>
              )}
            </form>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
