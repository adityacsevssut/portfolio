"use client";

import { useEffect, useSyncExternalStore } from "react";
import { createPortal } from "react-dom";
import Image from "next/image";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import {
  X,
  User,
  GraduationCap,
  Calendar,
  Code2,
  Briefcase,
  MapPin,
  ArrowUpRight,
} from "lucide-react";

interface AboutAdityaModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const profileFields = [
  {
    label: "College",
    value: "VSSUT, Burla",
    icon: GraduationCap,
  },
  {
    label: "Passout Year",
    value: "2028",
    icon: Calendar,
  },
  {
    label: "Branch",
    value: "Computer Science & Engineering",
    icon: Code2,
  },
  {
    label: "Role",
    value: "Full-Stack Developer",
    icon: Briefcase,
  },
  {
    label: "Age",
    value: "22",
    icon: User,
  },
  {
    label: "Address",
    value: "Talcher, Angul, Odisha, India",
    icon: MapPin,
  },
];

const emptySubscribe = () => () => {};

export function AboutAdityaModal({ isOpen, onClose }: AboutAdityaModalProps) {
  const isClient = useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false
  );

  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isClient) return null;

  return createPortal(
    <AnimatePresence>
      {isOpen && (
        <motion.div
          key="about-aditya-backdrop"
          role="dialog"
          aria-modal="true"
          aria-labelledby="about-aditya-title"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          onClick={onClose}
          className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6 bg-black/80 backdrop-blur-md"
        >
          <motion.div
            key="about-aditya-card"
            initial={{ opacity: 0, scale: 0.94, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 12 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-xl max-h-[90vh] overflow-y-auto rounded-2xl bg-[#080808]/95 border border-white/15 shadow-[0_25px_80px_rgba(0,0,0,0.9),0_0_40px_rgba(255,0,51,0.14)]"
          >
            {/* Subtle top crimson accent line */}
            <div className="absolute top-0 inset-x-8 h-px bg-gradient-to-r from-transparent via-[#EF4444]/80 to-transparent pointer-events-none" />

            {/* Classic Top Bar */}
            <div className="flex items-center justify-between px-5 py-4 sm:px-6 border-b border-white/[0.08] bg-[#0B0B0B]/90">
              <div className="flex items-center gap-2.5 font-mono text-xs text-[#9CA3AF]">
                <span className="w-2 h-2 rounded-full bg-[#EF4444] animate-pulse" />
                <span className="uppercase tracking-[0.18em] text-[#E5E7EB]">
                  Profile Summary
                </span>
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label="Close About Aditya popup"
                className="w-8 h-8 rounded-lg bg-white/[0.04] border border-white/10 flex items-center justify-center text-[#9CA3AF] hover:text-white hover:border-[#EF4444]/60 hover:bg-[#EF4444]/15 transition-all cursor-pointer"
              >
                <X size={16} />
              </button>
            </div>

            {/* Identity Header */}
            <div className="p-5 sm:p-6">
              <div className="flex flex-col sm:flex-row items-center sm:items-center gap-4 sm:gap-5 pb-5 border-b border-white/[0.08] text-center sm:text-left">
                <div className="relative w-24 h-24 sm:w-28 sm:h-28 rounded-2xl overflow-hidden bg-[#040404] border border-[#EF4444]/40 shadow-[0_0_25px_rgba(255,0,51,0.18)] shrink-0">
                  <Image
                    src="/hero-aditya.jpeg"
                    alt="Aditya Kumar Nahak"
                    fill
                    sizes="112px"
                    className="object-cover object-top"
                  />
                </div>

                <div className="min-w-0">
                  <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#EF4444] mb-1">
                    Developer Identity
                  </p>
                  <h2
                    id="about-aditya-title"
                    className="text-xl sm:text-2xl font-bold text-white tracking-tight"
                  >
                    Aditya Kumar Nahak
                  </h2>
                  <p className="text-sm text-[#9CA3AF] mt-1">
                    Full-Stack Developer &amp; CSE Undergraduate
                  </p>
                </div>
              </div>

              {/* Classic Profile Details Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mt-5">
                {profileFields.map((field) => {
                  const Icon = field.icon;
                  return (
                    <div
                      key={field.label}
                      className="flex items-start gap-3 rounded-xl bg-[#0D0D0D]/90 border border-white/[0.08] px-4 py-3"
                    >
                      <span className="w-8 h-8 rounded-lg bg-[#EF4444]/10 border border-[#EF4444]/25 flex items-center justify-center text-[#EF4444] shrink-0 mt-0.5">
                        <Icon size={15} />
                      </span>
                      <div className="min-w-0">
                        <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#6B7280]">
                          {field.label}
                        </p>
                        <p className="text-sm font-medium text-[#F3F4F6] mt-0.5 leading-snug">
                          {field.value}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Footer Actions */}
              <div className="mt-5 pt-4 border-t border-white/[0.08] flex items-center justify-between gap-3">
                <Link
                  href="/about"
                  onClick={onClose}
                  className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-mono text-[#EF4444] hover:text-white transition-colors"
                >
                  <span>Explore full About page</span>
                  <ArrowUpRight size={14} />
                </Link>

                <button
                  type="button"
                  onClick={onClose}
                  className="px-4 py-2 rounded-lg bg-white/[0.06] border border-white/15 text-xs sm:text-sm font-medium text-white hover:bg-[#EF4444] hover:border-[#EF4444] transition-all cursor-pointer"
                >
                  Close
                </button>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body
  );
}
