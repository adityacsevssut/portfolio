"use client";

import { motion } from "framer-motion";
import { FaGithub, FaLinkedin, FaInstagram, FaTwitter } from "react-icons/fa";
import { SiLeetcode, SiGeeksforgeeks } from "react-icons/si";

const profileIcons = [
  {
    name: "LeetCode",
    href: "https://leetcode.com/u/adityacsevssut/",
    icon: SiLeetcode,
    tone: "red" as const,
  },
  {
    name: "GeeksforGeeks",
    href: "https://www.geeksforgeeks.org/profile/nahakadiojd4",
    icon: SiGeeksforgeeks,
    tone: "white" as const,
  },
  {
    name: "GitHub",
    href: "https://github.com/adityacsevssut",
    icon: FaGithub,
    tone: "red" as const,
  },
  {
    name: "LinkedIn",
    href: "https://www.linkedin.com/in/aditya-nahak-813236373",
    icon: FaLinkedin,
    tone: "white" as const,
  },
  {
    name: "Instagram",
    href: "https://www.instagram.com/aditya___kumar___nahak",
    icon: FaInstagram,
    tone: "red" as const,
  },
  {
    name: "Twitter",
    href: "https://x.com/NahakAdity52540?t=T9ETFIzFu9IEwL3jLvDoBA&s=09",
    icon: FaTwitter,
    tone: "white" as const,
  },
];

export function HomeSocialHub() {
  return (
    <section
      id="profiles"
      aria-label="Coding and social links"
      className="relative py-10 md:py-14 px-4 sm:px-6 border-t border-white/[0.06]"
    >
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-40px" }}
        transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
        className="w-full max-w-3xl mx-auto flex flex-col items-center"
      >
        <h2 className="font-mono text-xl sm:text-2xl font-bold text-[#E5E7EB] mb-7 tracking-tight text-center">
          <span className="text-[#EF4444]">{"<"}</span>
          Connect
          <span className="text-[#EF4444]">{"/>"}</span>
        </h2>

        <div className="flex flex-nowrap items-center justify-center gap-2 sm:gap-4 w-full">
          {profileIcons.map((item) => {
            const Icon = item.icon;
            const isRed = item.tone === "red";
            return (
              <motion.a
                key={item.name}
                href={item.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={item.name}
                title={item.name}
                whileHover={{ y: -4, scale: 1.06 }}
                whileTap={{ scale: 0.94 }}
                className={`group relative w-11 h-11 sm:w-16 sm:h-16 rounded-xl sm:rounded-2xl bg-[#090909]/90 backdrop-blur-xl border flex items-center justify-center overflow-hidden shadow-[inset_0_1px_0_rgba(255,255,255,0.1),0_10px_28px_rgba(0,0,0,0.65)] transition-all duration-300 shrink-0 ${
                  isRed
                    ? "border-[#EF4444]/35 hover:border-white/60 hover:shadow-[0_12px_30px_rgba(239,68,68,0.26)]"
                    : "border-white/20 hover:border-[#EF4444]/70 hover:shadow-[0_12px_30px_rgba(255,255,255,0.14)]"
                }`}
              >
                <span
                  className="absolute inset-0 pointer-events-none opacity-40 group-hover:opacity-100 transition-opacity duration-300"
                  style={{
                    background: isRed
                      ? "radial-gradient(circle at center, rgba(239, 68, 68, 0.24) 0%, rgba(255,255,255,0.04) 55%, transparent 75%)"
                      : "radial-gradient(circle at center, rgba(255, 255, 255, 0.14) 0%, rgba(239,68,68,0.12) 55%, transparent 75%)",
                  }}
                />
                <Icon
                  className={`relative z-10 w-5 h-5 sm:w-[26px] sm:h-[26px] transition-all duration-300 group-hover:scale-110 ${
                    isRed
                      ? "text-[#EF4444] group-hover:text-white"
                      : "text-[#F8FAFC] group-hover:text-[#EF4444]"
                  }`}
                />
              </motion.a>
            );
          })}
        </div>
      </motion.div>
    </section>
  );
}
