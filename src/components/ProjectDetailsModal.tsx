"use client";

import { useEffect, useSyncExternalStore } from "react";
import { createPortal } from "react-dom";
import Image, { type StaticImageData } from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import {
  X,
  BookOpen,
  Target,
  Cpu,
  Sparkles,
  Layers,
  FlaskConical,
  BarChart3,
  GraduationCap,
  Rocket,
  CheckCircle2,
} from "lucide-react";
import { FaGithub } from "react-icons/fa";

export interface ProjectMetricRow {
  metric: string;
  randomForest: string;
  baseline: string;
}

export interface ProjectDetails {
  subtitle: string;
  domains: string[];
  overviewPoints: string[];
  objectivePoints: string[];
  howItWorksSteps: string[];
  keyFeatures: string[];
  technologies: string[];
  examplePoints: string[];
  metricsPoints: string[];
  metricsTable?: ProjectMetricRow[];
  learningOutcomes: string[];
  futureEnhancements: string[];
}

interface ProjectDetailsModalProps {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  image: StaticImageData | string;
  github: string;
  details: ProjectDetails;
}

const emptySubscribe = () => () => {};

function SectionBlock({
  title,
  icon: Icon,
  children,
}: {
  title: string;
  icon: typeof BookOpen;
  children: React.ReactNode;
}) {
  return (
    <div className="rounded-xl bg-[#0C0C0C]/90 border border-white/[0.08] p-4 sm:p-5">
      <div className="flex items-center gap-2.5 mb-3">
        <span className="w-7 h-7 rounded-lg bg-[#EF4444]/10 border border-[#EF4444]/30 flex items-center justify-center text-[#EF4444] shrink-0">
          <Icon size={14} />
        </span>
        <h3 className="text-sm sm:text-base font-bold text-white tracking-tight">
          {title}
        </h3>
      </div>
      {children}
    </div>
  );
}

function BulletList({ items }: { items: string[] }) {
  return (
    <ul className="space-y-2.5">
      {items.map((item, idx) => (
        <li
          key={idx}
          className="flex items-start gap-2.5 text-xs sm:text-sm text-[#D1D5DB] leading-relaxed"
        >
          <span className="w-7 flex items-center justify-center shrink-0 mt-[3px]">
            <CheckCircle2
              size={14}
              className="text-[#EF4444] opacity-90"
            />
          </span>
          <span className="flex-1">{item}</span>
        </li>
      ))}
    </ul>
  );
}

export function ProjectDetailsModal({
  isOpen,
  onClose,
  title,
  image,
  github,
  details,
}: ProjectDetailsModalProps) {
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
          key="project-details-backdrop"
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-details-title"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          onClick={onClose}
          className="fixed inset-0 z-[100] flex items-center justify-center p-3 sm:p-6 bg-black/85 backdrop-blur-md"
        >
          <motion.div
            key="project-details-card"
            initial={{ opacity: 0, scale: 0.95, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 10 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-3xl max-h-[90vh] overflow-y-auto rounded-2xl bg-[#070707]/95 border border-white/15 shadow-[0_25px_90px_rgba(0,0,0,0.95),0_0_45px_rgba(255,0,51,0.14)]"
          >
            {/* Top crimson accent hairline */}
            <div className="sticky top-0 z-30 flex items-center justify-between gap-3 px-4 py-3.5 sm:px-6 border-b border-white/[0.08] bg-[#090909]/95 backdrop-blur-xl">
              <div className="flex items-center gap-2.5 min-w-0">
                <span className="w-2 h-2 rounded-full bg-[#EF4444] animate-pulse shrink-0" />
                <span className="font-mono text-xs uppercase tracking-[0.16em] text-[#E5E7EB] truncate">
                  Academic Project // Detailed Explanation
                </span>
              </div>

              <div className="flex items-center gap-2 shrink-0">
                <a
                  href={github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#121212] border border-white/15 text-xs font-mono text-white hover:border-[#EF4444]/60 hover:bg-[#EF4444]/15 transition-colors"
                >
                  <FaGithub size={14} />
                  <span className="hidden sm:inline">GitHub</span>
                </a>
                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close project explanation"
                  className="w-8 h-8 rounded-lg bg-white/[0.05] border border-white/10 flex items-center justify-center text-[#9CA3AF] hover:text-white hover:border-[#EF4444]/60 hover:bg-[#EF4444]/15 transition-all cursor-pointer"
                >
                  <X size={16} />
                </button>
              </div>
            </div>

            <div className="p-4 sm:p-6 space-y-5">
              {/* Hero Preview + Title + Domain Badges */}
              <div className="rounded-xl overflow-hidden border border-white/10 bg-[#050505]">
                <div className="relative w-full aspect-[16/9] bg-[#0B0B0B]">
                  <Image
                    src={image}
                    alt={title}
                    fill
                    sizes="(max-width: 768px) 100vw, 768px"
                    className="object-cover object-top"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#050505] via-transparent to-transparent pointer-events-none" />
                </div>
                <div className="p-4 sm:p-5">
                  <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#EF4444] mb-1">
                    {details.subtitle}
                  </p>
                  <h2
                    id="project-details-title"
                    className="text-xl sm:text-2xl font-bold text-white tracking-tight"
                  >
                    {title}
                  </h2>
                  <div className="flex flex-wrap gap-1.5 mt-3">
                    {details.domains.map((domain) => (
                      <span
                        key={domain}
                        className="px-2.5 py-0.5 rounded-full bg-white/[0.04] border border-white/10 font-mono text-[11px] text-[#D1D5DB]"
                      >
                        {domain}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Project Overview */}
              <SectionBlock title="Project Overview" icon={BookOpen}>
                <BulletList items={details.overviewPoints} />
              </SectionBlock>

              {/* Main Objective */}
              <SectionBlock title="Main Objective" icon={Target}>
                <BulletList items={details.objectivePoints} />
              </SectionBlock>

              {/* How It Works (Numbered Step-by-Step Points) */}
              <SectionBlock title="How It Works" icon={Cpu}>
                <ol className="space-y-2.5">
                  {details.howItWorksSteps.map((step, idx) => (
                    <li
                      key={idx}
                      className="flex items-start gap-2.5 text-xs sm:text-sm text-[#D1D5DB] leading-relaxed"
                    >
                      <span className="w-7 flex items-center justify-center shrink-0 mt-0.5">
                        <span className="w-5 h-5 rounded-md bg-[#EF4444]/15 border border-[#EF4444]/35 text-[#EF4444] font-mono text-[11px] font-bold flex items-center justify-center">
                          {idx + 1}
                        </span>
                      </span>
                      <span className="flex-1">{step}</span>
                    </li>
                  ))}
                </ol>
              </SectionBlock>

              {/* Key Features */}
              <SectionBlock title="Key Features" icon={Sparkles}>
                <BulletList items={details.keyFeatures} />
              </SectionBlock>

              {/* Technologies & Concepts */}
              <SectionBlock title="Technologies & Concepts Used" icon={Layers}>
                <BulletList items={details.technologies} />
              </SectionBlock>

              {/* Example Demonstration */}
              <SectionBlock title="Example Demonstration" icon={FlaskConical}>
                <BulletList items={details.examplePoints} />
              </SectionBlock>

              {/* Complexity / Model Performance */}
              <SectionBlock
                title={
                  details.metricsTable
                    ? "Model Performance & Evaluation"
                    : "Algorithm Complexity"
                }
                icon={BarChart3}
              >
                {details.metricsTable && (
                  <div className="overflow-x-auto mb-3 rounded-lg border border-white/10">
                    <table className="w-full text-left font-mono text-xs">
                      <thead className="bg-[#141414] text-[#9CA3AF]">
                        <tr>
                          <th className="px-3 py-2 border-b border-white/10">
                            Evaluation Metric
                          </th>
                          <th className="px-3 py-2 border-b border-white/10 text-[#34D399]">
                            Random Forest
                          </th>
                          <th className="px-3 py-2 border-b border-white/10">
                            Baseline Model
                          </th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-white/[0.06] text-[#E5E7EB]">
                        {details.metricsTable.map((row) => (
                          <tr key={row.metric}>
                            <td className="px-3 py-2">{row.metric}</td>
                            <td className="px-3 py-2 font-bold text-[#34D399]">
                              {row.randomForest}
                            </td>
                            <td className="px-3 py-2 text-[#9CA3AF]">
                              {row.baseline}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}
                <BulletList items={details.metricsPoints} />
              </SectionBlock>

              {/* Learning Outcomes */}
              <SectionBlock title="Learning Outcomes" icon={GraduationCap}>
                <BulletList items={details.learningOutcomes} />
              </SectionBlock>

              {/* Future Enhancements */}
              <SectionBlock title="Future Enhancements" icon={Rocket}>
                <BulletList items={details.futureEnhancements} />
              </SectionBlock>

              {/* Bottom Modal Bar */}
              <div className="pt-2 flex flex-wrap items-center justify-between gap-3">
                <a
                  href={github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-[#EF4444]/15 border border-[#EF4444]/40 text-xs sm:text-sm font-mono text-white hover:bg-[#EF4444] hover:border-[#EF4444] transition-all"
                >
                  <FaGithub size={15} />
                  <span>View Repository on GitHub</span>
                </a>
                <button
                  type="button"
                  onClick={onClose}
                  className="px-4 py-2 rounded-lg bg-white/[0.06] border border-white/15 text-xs sm:text-sm font-medium text-white hover:bg-white/[0.12] transition-all cursor-pointer"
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
