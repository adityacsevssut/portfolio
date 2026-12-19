"use client";

import { motion } from "framer-motion";
import { Bot, ArrowDown, Cpu } from "lucide-react";

export function SipuAssistant() {
  return (
    <section
      id="sipu"
      className="scroll-mt-20 pt-10 md:pt-14 pb-16 relative overflow-hidden"
    >
      <div className="container mx-auto px-4 sm:px-6 relative z-10">
        {/* Header */}
        <div className="text-center mb-10 md:mb-12">
          <h1 className="text-3xl md:text-5xl font-bold font-mono text-white flex items-center justify-center gap-3">
            <span className="text-[#EF4444]">Sipu</span>
            <span>.ai()</span>
          </h1>
          <p className="text-[var(--color-text-secondary)] mt-3 font-mono text-sm md:text-base">
            {"// Aditya's Personal Assistant Model"}
          </p>
        </div>

        {/* Classic Model Preview Card */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: "easeOut" }}
          className="max-w-2xl mx-auto bg-[#121212] border border-[#262626] rounded-xl shadow-xl overflow-hidden"
        >
          {/* Editor Header Bar */}
          <div className="bg-[#0D0D0D] border-b border-[#262626] px-5 py-3 flex items-center justify-between font-mono text-xs">
            <div className="flex items-center gap-2 text-[#9CA3AF]">
              <Cpu size={14} className="text-[#EF4444]" />
              <span>sipu.assistant</span>
            </div>
            <div className="inline-flex items-center gap-2 text-[#E5E7EB]">
              <span className="w-2 h-2 rounded-full bg-[#EF4444] animate-pulse" />
              <span>Coming Shortly</span>
            </div>
          </div>

          {/* Body */}
          <div className="p-7 sm:p-10 text-center flex flex-col items-center">
            <div className="w-16 h-16 rounded-2xl bg-[#19191E] border border-[#EF4444]/35 flex items-center justify-center text-[#EF4444] mb-5 shadow-[0_0_24px_rgba(239,68,68,0.15)]">
              <Bot size={32} />
            </div>

            <h2 className="text-xl sm:text-2xl font-bold text-white tracking-tight">
              Sipu — Aditya&apos;s Personal Assistant
            </h2>

            <p className="mt-3 text-sm sm:text-base text-[var(--color-text-secondary)] max-w-md leading-relaxed">
              Sipu, Aditya&apos;s Personal Assistant, will be available very shortly.
            </p>

            <div className="mt-6 pt-5 border-t border-[#262626] w-full flex flex-wrap items-center justify-center gap-3 font-mono text-xs">
              <span className="px-3.5 py-2 rounded-lg bg-[#050505] border border-[#262626] text-[#9CA3AF]">
                status: <span className="text-[#E5E7EB]">initializing_model</span>
              </span>
              <a
                href="#contact"
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-[#EF4444]/10 border border-[#EF4444]/35 text-[#FCA5A5] hover:bg-[#EF4444]/20 transition-colors"
              >
                <span>Direct Contact</span>
                <ArrowDown size={13} />
              </a>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
