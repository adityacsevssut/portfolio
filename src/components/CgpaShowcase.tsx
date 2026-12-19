"use client";

import { motion } from "framer-motion";
import { Award, GraduationCap, Calendar, Sparkles } from "lucide-react";

const CGPA = 8.67;
const MAX_CGPA = 10;
const RATIO = CGPA / MAX_CGPA;
const RADIUS = 50;
const CIRCUMFERENCE = 2 * Math.PI * RADIUS;

export function CgpaShowcase() {
  return (
    <section
      id="cgpa"
      className="scroll-mt-20 py-20 border-t border-[#262626] relative overflow-hidden"
    >
      {/* Ambient Radial Highlight */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[520px] h-[320px] rounded-full bg-[#EF4444]/10 blur-[120px]"
      />

      <div className="container mx-auto px-4 sm:px-6 relative z-10">
        {/* Section Header */}
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-5xl font-bold font-mono text-white flex items-center justify-center gap-3">
            <span className="text-[#EF4444]">Academic</span>
            <span>.cgpa()</span>
          </h2>
          <p className="text-[var(--color-text-secondary)] mt-3 font-mono text-sm md:text-base">
            {"// B.Tech Academic Performance • VSSUT, Burla"}
          </p>
        </div>

        {/* Classic Academic Centerpiece Card */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.55, ease: "easeOut" }}
          className="max-w-4xl mx-auto rounded-2xl bg-gradient-to-br from-[#121215] via-[#09090B] to-[#14070A] border border-white/10 hover:border-[#EF4444]/40 transition-all duration-300 shadow-[0_24px_64px_rgba(0,0,0,0.85)] overflow-hidden relative"
        >
          {/* Top Accent Shimmer */}
          <div className="h-[2px] w-full bg-gradient-to-r from-transparent via-[#EF4444] to-transparent opacity-80" />

          <div className="p-6 sm:p-8 md:p-10 flex flex-col-reverse md:flex-row items-center justify-between gap-8 md:gap-12">
            {/* Left: Academic Details & Progress */}
            <div className="flex-1 w-full text-center md:text-left">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#EF4444]/10 border border-[#EF4444]/30 text-[#FCA5A5] font-mono text-xs mb-4">
                <Sparkles size={13} className="text-[#EF4444]" />
                <span>B.Tech • Computer Science &amp; Engineering</span>
              </div>

              <h3 className="text-2xl sm:text-3xl font-bold text-white tracking-tight">
                Cumulative Grade Point Average
              </h3>

              <p className="text-sm sm:text-base text-[var(--color-text-secondary)] mt-2.5 leading-relaxed max-w-xl mx-auto md:mx-0">
                Maintaining strong academic performance at{" "}
                <span className="text-white font-medium">VSSUT, Burla</span> alongside full-stack
                engineering and DSA problem solving.
              </p>

              {/* Metadata Pills */}
              <div className="mt-5 flex flex-wrap items-center justify-center md:justify-start gap-3">
                <div className="flex items-center gap-2 px-3.5 py-2 rounded-xl bg-white/[0.03] border border-white/[0.08] text-xs sm:text-sm font-mono text-[#E5E7EB]">
                  <GraduationCap size={15} className="text-[#EF4444]" />
                  <span>VSSUT, Burla</span>
                </div>
                <div className="flex items-center gap-2 px-3.5 py-2 rounded-xl bg-white/[0.03] border border-white/[0.08] text-xs sm:text-sm font-mono text-[#E5E7EB]">
                  <Calendar size={15} className="text-[#F59E0B]" />
                  <span>Batch of 2028</span>
                </div>
              </div>

              {/* Scale Bar */}
              <div className="mt-6 pt-5 border-t border-white/[0.08]">
                <div className="flex items-center justify-between text-xs font-mono mb-2">
                  <span className="text-[#9CA3AF]">10-Point Grading Scale</span>
                  <span className="text-white font-semibold">
                    {CGPA.toFixed(2)} <span className="text-[#737373]">/ {MAX_CGPA}.00</span>
                  </span>
                </div>
                <div className="w-full h-2.5 rounded-full bg-[#1C1C20] border border-white/[0.06] overflow-hidden p-[1px]">
                  <motion.div
                    initial={{ width: 0 }}
                    whileInView={{ width: `${RATIO * 100}%` }}
                    viewport={{ once: true }}
                    transition={{ duration: 1.1, ease: "easeOut" }}
                    className="h-full rounded-full bg-gradient-to-r from-[#EF4444] via-[#F97316] to-[#F59E0B] shadow-[0_0_12px_rgba(239,68,68,0.5)]"
                  />
                </div>
              </div>
            </div>

            {/* Right: Circular Gauge Crest */}
            <div className="relative flex flex-col items-center justify-center shrink-0">
              <div className="relative w-44 h-44 sm:w-48 sm:h-48 flex items-center justify-center">
                {/* Soft Glow Behind Ring */}
                <div
                  aria-hidden="true"
                  className="absolute inset-4 rounded-full bg-[#EF4444]/10 blur-xl"
                />

                <svg
                  className="w-full h-full transform -rotate-90 drop-shadow-[0_0_14px_rgba(239,68,68,0.28)]"
                  viewBox="0 0 120 120"
                >
                  <defs>
                    <linearGradient id="cgpaRingGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                      <stop offset="0%" stopColor="#EF4444" />
                      <stop offset="55%" stopColor="#F97316" />
                      <stop offset="100%" stopColor="#F59E0B" />
                    </linearGradient>
                  </defs>

                  <circle
                    cx="60"
                    cy="60"
                    r={RADIUS}
                    fill="transparent"
                    stroke="#1F2024"
                    strokeWidth="8"
                  />

                  <motion.circle
                    cx="60"
                    cy="60"
                    r={RADIUS}
                    fill="transparent"
                    stroke="url(#cgpaRingGrad)"
                    strokeWidth="8"
                    strokeLinecap="round"
                    strokeDasharray={CIRCUMFERENCE}
                    initial={{ strokeDashoffset: CIRCUMFERENCE }}
                    whileInView={{ strokeDashoffset: CIRCUMFERENCE * (1 - RATIO) }}
                    viewport={{ once: true }}
                    transition={{ duration: 1.2, ease: "easeOut" }}
                  />
                </svg>

                {/* Center Score */}
                <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
                  <div className="flex items-baseline gap-1 font-mono">
                    <span className="text-4xl sm:text-[42px] font-bold text-white leading-none tracking-tight">
                      {CGPA.toFixed(2)}
                    </span>
                    <span className="text-xs sm:text-sm text-[#9CA3AF]">/{MAX_CGPA}</span>
                  </div>
                  <span className="mt-2 inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-[#EF4444]/15 border border-[#EF4444]/35 text-[10px] font-mono tracking-wider uppercase text-[#FCA5A5]">
                    <Award size={11} className="text-[#F59E0B]" />
                    CGPA
                  </span>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
