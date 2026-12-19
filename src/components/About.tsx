"use client";

import { motion } from "framer-motion";

const resumeDetails = [
  { label: "Focus", value: "Full-Stack Web Development, DSA & UI Design" },
  { label: "Stack", value: "React, Node.js, Express.js, MongoDB, Tailwind CSS" },
  { label: "Languages", value: "C++, C, JavaScript, Python" },
  { label: "Databases", value: "MongoDB, PostgreSQL, MySQL" },
];

export function About() {
  return (
    <section
      id="about"
      className="scroll-mt-20 pt-10 md:pt-14 pb-16 px-4 sm:px-6 relative flex flex-col items-center justify-center"
    >
      {/* Classic Editorial Heading */}
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.4 }}
        className="text-center mb-8"
      >
        <h1 className="text-2xl sm:text-4xl md:text-5xl font-bold text-white flex flex-wrap items-center justify-center gap-x-2.5 tracking-tight">
          <span className="text-[#EF4444]">const</span>
          <span>About</span>
          <span className="text-[#EF4444]">=</span>
          <span>
            Profile(<span className="text-emerald-400">&quot;Aditya&quot;</span>);
          </span>
        </h1>
        <p className="mt-2 text-sm sm:text-base italic text-[#9CA3AF]">
          A brief look at who I am, what I work with, and my background.
        </p>
      </motion.div>

      {/* Clean Classic Resume Sheet */}
      <motion.article
        initial={{ opacity: 0, y: 14 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{ duration: 0.45, ease: "easeOut" }}
        className="w-full max-w-3xl bg-[#0B0B0D]/95 border border-[#242429] rounded-xl px-7 py-8 sm:px-12 sm:py-10 shadow-[0_18px_50px_rgba(0,0,0,0.65)] z-10 text-[#E5E7EB]"
      >
        {/* Letterhead */}
        <header className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-2 pb-5">
          <div>
            <h2 className="text-2xl sm:text-3xl font-bold text-white tracking-wide">
              Aditya Kumar Nahak
            </h2>
            <p className="text-sm sm:text-base text-[#A3A3A3] mt-1">
              Computer Science &amp; Engineering Student &bull; Full-Stack Developer
            </p>
          </div>
          <div className="text-xs sm:text-sm text-[#9CA3AF] sm:text-right">
            <p>VSSUT, Burla &bull; Odisha, India</p>
            <p className="italic text-[#D1D5DB] mt-0.5">Open to Internships &amp; Collaborations</p>
          </div>
        </header>

        <div className="h-px w-full bg-gradient-to-r from-[#EF4444]/65 via-[#2A2A30] to-transparent mb-7" />

        {/* Human Narrative Intro */}
        <div className="space-y-4 text-base sm:text-[17px] leading-relaxed text-[#D1D5DB] pb-7 border-b border-[#1E1E24]">
          <p>
            I&apos;m a Computer Science student at{" "}
            <span className="text-white font-semibold">VSSUT, Burla</span> (Class of 2028) who enjoys
            turning ideas into fast, practical web applications and working through challenging
            algorithmic problems.
          </p>
          <p className="text-[#B3B3B8]">
            Most of my time goes into building full-stack projects with React, Node.js, Express, and
            MongoDB alongside solving Data Structures and Algorithms problems in C++. I care about
            clean code, thoughtful layout, and software that feels effortless to use.
          </p>
        </div>

        {/* Classic Education Row */}
        <div className="py-6 border-b border-[#1E1E24]">
          <h3 className="text-sm uppercase tracking-[0.14em] text-[#EF4444] font-bold mb-3">
            Education
          </h3>
          <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1">
            <p className="text-base sm:text-[17px] font-bold text-white">
              B.Tech in Computer Science &amp; Engineering
              <span className="font-normal text-[#A3A3A3]"> &mdash; VSSUT, Burla</span>
            </p>
            <span className="text-sm italic text-[#9CA3AF]">Class of 2028</span>
          </div>
          <p className="text-sm sm:text-base text-[#A3A3A3] mt-1">
            Current CGPA: <span className="text-white font-semibold">8.67 / 10</span>
          </p>
        </div>

        {/* Technical Summary Rows */}
        <div className="py-6 border-b border-[#1E1E24]">
          <h3 className="text-sm uppercase tracking-[0.14em] text-[#EF4444] font-bold mb-3">
            Core Skills
          </h3>
          <div className="space-y-2 text-sm sm:text-base">
            {resumeDetails.map((row) => (
              <p key={row.label} className="leading-relaxed">
                <span className="font-bold text-white inline-block min-w-[96px]">
                  {row.label}:
                </span>{" "}
                <span className="text-[#B3B3B8]">{row.value}</span>
              </p>
            ))}
          </div>
        </div>

        {/* Personal Interests */}
        <div className="pt-6">
          <h3 className="text-sm uppercase tracking-[0.14em] text-[#EF4444] font-bold mb-2">
            Interests
          </h3>
          <p className="text-sm sm:text-base text-[#B3B3B8]">
            Coding, Video Games, Video Editing, and Exploring New Ideas.
          </p>
        </div>
      </motion.article>
    </section>
  );
}
