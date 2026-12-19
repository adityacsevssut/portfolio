"use client";

import { motion } from "framer-motion";
import { GraduationCap } from "lucide-react";

const CGPA = 8.67;
const MAX_CGPA = 10;
const PERCENT = (CGPA / MAX_CGPA) * 100;

export function CgpaShowcase() {
  return (
    <section
      id="cgpa"
      className="scroll-mt-20 py-20 border-t border-[#262626] relative overflow-hidden"
    >
      <div className="container mx-auto px-4 sm:px-6 relative z-10">
        {/* Section Header */}
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-5xl font-bold font-mono text-white flex items-center justify-center gap-2">
            <span className="text-[#EF4444]">Academic</span>
            <span>.cgpa()</span>
          </h2>
          <p className="text-[var(--color-text-secondary)] mt-3 font-mono text-sm md:text-base">
            {"// B.Tech Academic Performance"}
          </p>
        </div>

        {/* Classic Simple Card */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.45, ease: "easeOut" }}
          className="max-w-2xl mx-auto bg-[#121212] border border-[#262626] hover:border-[#333] rounded-xl shadow-xl overflow-hidden transition-colors"
        >
          {/* Classic Editor Header Bar */}
          <div className="bg-[#0D0D0D] border-b border-[#262626] px-5 py-3 flex items-center justify-between font-mono text-xs">
            <div className="flex items-center gap-2 text-[#9CA3AF]">
              <GraduationCap size={15} className="text-[#EF4444]" />
              <span>academic.record</span>
            </div>
            <span className="text-[#737373]">10-Point Scale</span>
          </div>

          {/* Card Body */}
          <div className="p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
            {/* Score + Progress */}
            <div className="flex-1">
              <span className="text-xs font-mono uppercase tracking-wider text-[#9CA3AF]">
                Cumulative GPA
              </span>
              <div className="flex items-baseline gap-2 mt-2 font-mono">
                <span className="text-5xl sm:text-6xl font-bold text-white leading-none tracking-tight">
                  {CGPA.toFixed(2)}
                </span>
                <span className="text-lg text-[#737373]">/ {MAX_CGPA}</span>
              </div>

              <div className="w-full max-w-xs bg-[#262626] h-1.5 rounded-full overflow-hidden mt-5">
                <motion.div
                  initial={{ width: 0 }}
                  whileInView={{ width: `${PERCENT}%` }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.9, ease: "easeOut" }}
                  className="h-full bg-[#EF4444] rounded-full"
                />
              </div>
            </div>

            {/* Clean Key-Value Details */}
            <div className="bg-[#050505] border border-[#262626] rounded-lg px-5 py-4 font-mono text-xs sm:text-sm space-y-2.5 min-w-[210px]">
              <div className="flex items-center justify-between gap-6">
                <span className="text-[#737373]">College</span>
                <span className="text-[#E5E7EB] font-medium">VSSUT, Burla</span>
              </div>
              <div className="flex items-center justify-between gap-6">
                <span className="text-[#737373]">Branch</span>
                <span className="text-[#E5E7EB] font-medium">CSE</span>
              </div>
              <div className="flex items-center justify-between gap-6">
                <span className="text-[#737373]">Passout</span>
                <span className="text-[#E5E7EB] font-medium">2028</span>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
