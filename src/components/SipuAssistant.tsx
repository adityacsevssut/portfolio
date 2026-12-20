"use client";

import { motion } from "framer-motion";
import { Bot } from "lucide-react";

export function SipuAssistant() {
  return (
    <section
      id="sipu"
      aria-label="SIPU Personal Assistant"
      className="scroll-mt-20 py-12 md:py-16 px-4 sm:px-6 border-t border-white/[0.06] relative overflow-hidden"
    >
      <div className="container mx-auto relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.45, ease: "easeOut" }}
          className="max-w-lg mx-auto bg-black/90 backdrop-blur-xl border border-white/[0.12] rounded-2xl px-6 py-8 sm:px-10 sm:py-9 text-center shadow-[0_14px_40px_rgba(0,0,0,0.85),0_0_24px_rgba(239,68,68,0.12)] relative overflow-hidden"
        >
          <div className="pointer-events-none absolute -top-px inset-x-10 h-[1.5px] bg-gradient-to-r from-transparent via-[#EF4444]/80 to-transparent" />

          <div className="w-12 h-12 rounded-full bg-[#EF4444]/12 border border-[#EF4444]/40 flex items-center justify-center text-[#EF4444] mx-auto mb-4 shadow-[0_0_18px_rgba(239,68,68,0.2)]">
            <Bot size={24} />
          </div>

          <h2 className="text-2xl sm:text-3xl font-bold tracking-[0.14em] text-white">
            SIPU
          </h2>

          <p className="mt-1.5 text-sm sm:text-base text-[#A3A3A3]">
            Aditya&apos;s Personal Assistant
          </p>

          <p className="mt-2 text-xs sm:text-sm italic text-[#EF4444]">
            It will be available very shortly.
          </p>
        </motion.div>
      </div>
    </section>
  );
}
