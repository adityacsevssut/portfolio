"use client";

import { useState, useEffect, useSyncExternalStore } from "react";
import { createPortal } from "react-dom";
import Image, { type StaticImageData } from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import {
  ChevronRight,
  ChevronDown,
  ExternalLink,
  FileText,
  X,
} from "lucide-react";
import { cn } from "@/lib/utils";
import internshipCertImg from "../../public/internship-cert.jpeg";
import wheeltrixInternshipCertImg from "../../public/Internship Completion Certificate_page-0001.jpg";
import algoniveInternshipCertImg from "../../public/algonive-internship-cert.png";
import courseCertImg from "../../public/course-cert.jpeg";
import dsaCertImg from "../../public/Dsa-Cert.png";
import pyCertImg from "../../public/Py-Cert.jpg";
import wheeltrixCourseCertImg from "../../public/wheeltrix-course-cert.png";

interface CertificateItem {
  id: string;
  type: string;
  tag: string;
  title: string;
  image: StaticImageData;
  publicUrl: string;
  link: string;
  tags: string[];
  footerText: string;
  nodeName: string;
}

interface TrieLeaf extends CertificateItem {
  name: string;
  details: string;
}

interface TrieBranch {
  name: string;
  color?: string;
  children: TrieNodeData[];
}

type TrieNodeData = TrieBranch | TrieLeaf;

const certificatesData: CertificateItem[] = [
  {
    id: "internship-1",
    type: "Internship",
    tag: "Completion Of Internship",
    title:
      "Thrilled to share that I've successfully completed my Internship in Artificial Intelligence and Machine Learning from Skill Ladders in collaboration with Kshitij, IIT Kharagpur.",
    image: internshipCertImg,
    publicUrl: "/internship-cert.jpeg",
    link: "#",
    tags: ["AI & ML", "Skill Ladders"],
    footerText: "IIT Kharagpur × Kshitij 2026",
    nodeName: "Skill Ladders AI/ML",
  },
  {
    id: "course-1",
    type: "Course Completion",
    tag: "Completion Of Course AIML",
    title:
      "Excited to share that I've successfully completed the Training in Artificial Intelligence and Machine Learning offered by Skill Ladders.",
    image: courseCertImg,
    publicUrl: "/course-cert.jpeg",
    link: "#",
    tags: ["AI & ML", "Skill Ladders"],
    footerText: "IIT Kharagpur × Kshitij 2026",
    nodeName: "Skill Ladders AIML",
  },
  {
    id: "course-2",
    type: "Course Completion",
    tag: "Completion Of Course DSA",
    title:
      "Excited to share that I've successfully completed the Program in Data Structures and Algorithms offered by Apna College.",
    image: dsaCertImg,
    publicUrl: "/Dsa-Cert.png",
    link: "#",
    tags: ["DSA", "Apna College"],
    footerText: "Apna College x DSA 2025",
    nodeName: "Apna College DSA",
  },
  {
    id: "internship-2",
    type: "Internship",
    tag: "Web Development Internship",
    title:
      "Successfully completed my Web Development Internship at Wheeltrix (25 June 2026 – 25 August 2026), building and delivering responsive web applications under MSME-certified training.",
    image: wheeltrixInternshipCertImg,
    publicUrl: "/Internship%20Completion%20Certificate_page-0001.jpg",
    link: "#",
    tags: ["Web Development", "Wheeltrix", "Internship"],
    footerText: "Wheeltrix • Jun – Aug 2026",
    nodeName: "Wheeltrix Web Dev Intern",
  },
  {
    id: "internship-3",
    type: "Internship",
    tag: "Web Development Intern • AN2/T24/06001",
    title:
      "Successfully completed a two-month Web Development Internship at Algonive from 24 June 2026 to 24 August 2026 (Intern ID: AN2/T24/06001), working on real-time projects and modern web technologies.",
    image: algoniveInternshipCertImg,
    publicUrl: "/Aditya%20Kumar%20Nahak%20%EF%BC%881%EF%BC%89.pdf",
    link: "#",
    tags: ["Web Development", "Algonive", "Internship"],
    footerText: "Algonive • Jun – Aug 2026",
    nodeName: "Algonive Web Dev Intern",
  },
  {
    id: "course-3",
    type: "Course Completion",
    tag: "Completion Of Course Python",
    title:
      "Excited to share that I've successfully completed the Program in Python offered by Great Learning.",
    image: pyCertImg,
    publicUrl: "/Py-Cert.jpg",
    link: "#",
    tags: ["Python", "Great Learning"],
    footerText: "Great Learning x Python 2025",
    nodeName: "Great Learning Python",
  },
  {
    id: "course-4",
    type: "Course Completion",
    tag: "Web Development Course",
    title:
      "Successfully completed the Web Development Course conducted from 25 June 2026 to 25 August 2026 at Wheeltrix (MSME Registered).",
    image: wheeltrixCourseCertImg,
    publicUrl: "/Course%20Completion%20Certificate.pdf",
    link: "#",
    tags: ["Web Development", "Wheeltrix", "MSME"],
    footerText: "Wheeltrix • Jun – Aug 2026",
    nodeName: "Wheeltrix Web Dev Course",
  },
];

const trieData: { name: string; children: TrieBranch[] } = {
  name: "Certifications",
  children: [
    {
      name: "Internship",
      color: "var(--color-primary-neon)",
      children: certificatesData
        .filter((c) => c.type === "Internship")
        .map((c) => ({
          ...c,
          name: c.nodeName,
          details: c.tag,
        })),
    },
    {
      name: "Course Completion",
      color: "var(--color-accent-cyan)",
      children: certificatesData
        .filter((c) => c.type === "Course Completion")
        .map((c) => ({
          ...c,
          name: c.nodeName,
          details: c.tag,
        })),
    },
  ],
};

const emptySubscribe = () => () => {};

function CertificateDetailsModal({
  cert,
  isOpen,
  onClose,
}: {
  cert: CertificateItem | null;
  isOpen: boolean;
  onClose: () => void;
}) {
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
      {isOpen && cert && (
        <motion.div
          key="cert-details-backdrop"
          role="dialog"
          aria-modal="true"
          aria-labelledby="cert-details-title"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          onClick={onClose}
          className="fixed inset-0 z-[100] flex items-center justify-center p-3 sm:p-6 bg-black/85 backdrop-blur-md"
        >
          <motion.div
            key="cert-details-card"
            initial={{ opacity: 0, scale: 0.95, y: 14 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 10 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-2xl bg-[#070707]/95 border border-white/15 shadow-[0_25px_90px_rgba(0,0,0,0.95),0_0_45px_rgba(255,0,51,0.14)]"
          >
            {/* Header Bar */}
            <div className="sticky top-0 z-30 flex items-center justify-between gap-3 px-4 py-3.5 sm:px-6 border-b border-white/[0.08] bg-[#090909]/95 backdrop-blur-xl">
              <div className="flex items-center gap-2.5 min-w-0">
                <span className="w-2 h-2 rounded-full bg-[#EF4444] animate-pulse shrink-0" />
                <span className="font-mono text-xs uppercase tracking-[0.16em] text-[#E5E7EB] truncate">
                  {cert.type} {"//"} Details
                </span>
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label="Close certificate details"
                className="w-8 h-8 rounded-lg bg-white/[0.05] border border-white/10 flex items-center justify-center text-[#9CA3AF] hover:text-white hover:border-[#EF4444]/60 hover:bg-[#EF4444]/15 transition-all cursor-pointer"
              >
                <X size={16} />
              </button>
            </div>

            <div className="p-4 sm:p-6 space-y-5">
              {/* Uncropped Certificate Image */}
              <div className="relative w-full aspect-[7/5] rounded-xl overflow-hidden bg-[#0A0A0A] border border-white/10">
                <Image
                  src={cert.image}
                  alt={cert.nodeName}
                  fill
                  sizes="(max-width: 768px) 100vw, 672px"
                  className="object-contain p-2"
                />
              </div>

              {/* Paragraph Details */}
              <div className="rounded-xl bg-[#0C0C0C]/90 border border-white/[0.08] p-4 sm:p-5 space-y-4">
                <div>
                  <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#EF4444] mb-1">
                    {cert.footerText}
                  </p>
                  <h3
                    id="cert-details-title"
                    className="text-lg sm:text-xl font-bold text-white"
                  >
                    {cert.nodeName}
                  </h3>
                </div>

                <p className="text-sm sm:text-base text-[#D1D5DB] leading-relaxed">
                  &ldquo;{cert.title}&rdquo;
                </p>

                <div className="flex flex-wrap gap-2 pt-1">
                  {cert.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-2.5 py-0.5 rounded-full bg-white/[0.04] border border-white/10 font-mono text-xs text-[#D1D5DB]"
                    >
                      #{tag}
                    </span>
                  ))}
                </div>
              </div>

              {/* Actions */}
              <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                <a
                  href={cert.link !== "#" ? cert.link : cert.publicUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-[#EF4444]/15 border border-[#EF4444]/40 text-xs sm:text-sm font-mono text-white hover:bg-[#EF4444] hover:border-[#EF4444] transition-all"
                >
                  <span>View Credential</span>
                  <ExternalLink size={14} />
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

export function Certifications() {
  const [activeCertId, setActiveCertId] = useState<string | null>(
    certificatesData[0].id
  );
  const [isDetailsOpen, setIsDetailsOpen] = useState(false);

  const activeCert = activeCertId
    ? certificatesData.find((c) => c.id === activeCertId) ?? null
    : null;

  const credentialHref = activeCert
    ? activeCert.link !== "#"
      ? activeCert.link
      : activeCert.publicUrl
    : "#";

  return (
    <section
      id="certifications"
      className="scroll-mt-20 py-20 bg-[#0A0A0A]/30 border-t border-[#262626]"
    >
      <div className="container mx-auto px-4 sm:px-6">
        <div className="text-center mb-16">
          <h2 className="text-[1.3rem] xs:text-2xl sm:text-3xl md:text-5xl font-bold font-mono text-[var(--color-text-primary)] break-all sm:break-normal">
            <span className="text-[#F43F5E]">Trie</span>
            <span className="text-[var(--color-text-secondary)]">.insert(</span>
            Certifications
            <span className="text-[var(--color-text-secondary)]">)</span>
          </h2>
        </div>

        <div className="max-w-6xl mx-auto flex flex-col lg:flex-row gap-8 items-start">
          {/* Left Side: Trie Browser */}
          <div className="w-full lg:w-1/3 bg-[var(--color-card-bg)] backdrop-blur-sm border border-[#262626] p-6 sm:p-8 rounded-xl h-fit overflow-x-auto">
            <TrieNode
              node={trieData}
              isRoot={true}
              activeId={activeCertId}
              onSelect={setActiveCertId}
            />
          </div>

          {/* Right Side: Clean Project-Style Certificate Showcase Card */}
          <div className="w-full lg:w-2/3">
            <AnimatePresence mode="wait">
              {activeCert && (
                <motion.div
                  key={activeCert.id}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                  className="group flex flex-col"
                >
                  {/* Clean Image Preview Only */}
                  <button
                    type="button"
                    onClick={() => setIsDetailsOpen(true)}
                    aria-label={`View details for ${activeCert.nodeName}`}
                    className="relative block w-full aspect-[7/5] rounded-2xl overflow-hidden bg-[#080808] border border-white/[0.09] group-hover:border-[#EF4444]/55 shadow-[0_12px_32px_rgba(0,0,0,0.75)] group-hover:shadow-[0_16px_40px_rgba(255,0,51,0.16)] transition-all duration-300 cursor-pointer"
                  >
                    <span className="absolute top-0 inset-x-6 h-px z-20 bg-gradient-to-r from-transparent via-[#EF4444]/75 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />
                    <Image
                      src={activeCert.image}
                      alt={activeCert.nodeName}
                      fill
                      sizes="(max-width: 1024px) 100vw, 66vw"
                      className="object-contain p-2 transition-transform duration-500 ease-out group-hover:scale-[1.02]"
                    />
                  </button>

                  {/* Title + 2 Action Buttons (Credentials & Details) */}
                  <div className="mt-3.5 px-1 flex items-center justify-between gap-3">
                    <button
                      type="button"
                      onClick={() => setIsDetailsOpen(true)}
                      className="text-left text-lg sm:text-xl font-bold tracking-tight text-white group-hover:text-[#EF4444] transition-colors duration-200 leading-snug cursor-pointer"
                    >
                      {activeCert.nodeName}
                    </button>

                    <div className="flex items-center gap-2 shrink-0">
                      <a
                        href={credentialHref}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`Open ${activeCert.nodeName} credential`}
                        title="Credentials"
                        className="h-8 px-2.5 rounded-lg bg-[#0B0B0B] border border-white/[0.1] flex items-center gap-1.5 text-xs font-mono font-medium text-[#D1D5DB] hover:text-white hover:border-white/35 hover:bg-white/[0.06] transition-all duration-200"
                      >
                        <ExternalLink size={13} />
                        <span>Credentials</span>
                      </a>
                      <button
                        type="button"
                        onClick={() => setIsDetailsOpen(true)}
                        aria-label={`View ${activeCert.nodeName} details`}
                        title="Details"
                        className="h-8 px-2.5 rounded-lg bg-[#EF4444]/10 border border-[#EF4444]/30 flex items-center gap-1.5 text-xs font-mono font-medium text-[#EF4444] hover:bg-[#EF4444] hover:text-white hover:border-[#EF4444] transition-all duration-200 cursor-pointer"
                      >
                        <FileText size={12} />
                        <span>Details</span>
                      </button>
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>

      <CertificateDetailsModal
        cert={activeCert}
        isOpen={isDetailsOpen}
        onClose={() => setIsDetailsOpen(false)}
      />
    </section>
  );
}

function hasBranchChildren(node: TrieNodeData): node is TrieBranch {
  return "children" in node && Array.isArray(node.children) && node.children.length > 0;
}

function isTrieLeaf(node: TrieNodeData): node is TrieLeaf {
  return "id" in node && typeof node.id === "string";
}

function TrieNode({
  node,
  isRoot = false,
  activeId,
  onSelect,
}: {
  node: TrieNodeData;
  isRoot?: boolean;
  activeId: string | null;
  onSelect: (id: string | null) => void;
}) {
  const [isOpen, setIsOpen] = useState(true);

  const hasChildren = hasBranchChildren(node);
  const isSelectable = !hasChildren && isTrieLeaf(node);
  const isActive = isSelectable && activeId === node.id;
  const nodeColor = "color" in node ? node.color : undefined;
  const nodeDetails = "details" in node ? node.details : undefined;

  return (
    <div className={cn("flex flex-col", !isRoot && "ml-4 sm:ml-6 mt-3")}>
      <div
        className={cn(
          "flex items-center gap-2 group relative py-1",
          hasChildren || isSelectable ? "cursor-pointer" : "cursor-default"
        )}
        onClick={() => {
          if (hasChildren) {
            setIsOpen(!isOpen);
            if (isOpen) onSelect(null);
          } else if (isSelectable) {
            onSelect(node.id);
          }
        }}
      >
        {!isRoot && (
          <div className="absolute w-4 sm:w-6 h-px bg-[#333] -ml-4 sm:-ml-6 mt-0 group-hover:bg-[var(--color-text-secondary)] transition-colors" />
        )}
        {!isRoot && (
          <div
            className="absolute w-px h-full bg-[#333] -ml-4 sm:-ml-6 -mt-3 group-hover:bg-[var(--color-text-secondary)] transition-colors"
            style={{ height: "calc(100% + 0.75rem)" }}
          />
        )}

        {hasChildren ? (
          isOpen ? (
            <ChevronDown
              size={16}
              className="text-[var(--color-text-secondary)] min-w-[16px]"
            />
          ) : (
            <ChevronRight
              size={16}
              className="text-[var(--color-text-secondary)] min-w-[16px]"
            />
          )
        ) : (
          <span
            className={cn(
              "w-4 flex items-center justify-center font-mono text-xs min-w-[16px]",
              isActive
                ? "text-[var(--color-primary-neon)] font-bold"
                : "text-[var(--color-accent-cyan)]"
            )}
          >
            {isActive ? ">" : "·"}
          </span>
        )}

        <div
          className={cn(
            "font-mono text-sm sm:text-base transition-colors relative flex flex-col sm:flex-row sm:items-baseline gap-1 sm:gap-3 w-full",
            isRoot
              ? "text-xl sm:text-2xl font-bold text-white mb-2"
              : "text-[var(--color-text-primary)]",
            hasChildren && !isRoot
              ? "hover:text-[var(--color-accent-purple)] font-semibold"
              : "",
            isActive
              ? "text-white bg-[#262626] px-2 py-0.5 rounded -ml-2"
              : isSelectable
                ? "hover:text-white"
                : ""
          )}
          style={nodeColor && !isActive ? { color: nodeColor } : {}}
        >
          <span className="whitespace-nowrap truncate max-w-[200px] sm:max-w-none">
            {node.name}
          </span>
          {nodeDetails && (
            <span
              className={cn(
                "text-xs font-sans truncate",
                isActive ? "text-[#A3A3A3]" : "text-[var(--color-text-secondary)]"
              )}
            >
              {"//"} {nodeDetails}
            </span>
          )}
        </div>
      </div>

      <AnimatePresence>
        {hasChildren && isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="overflow-hidden relative pl-1 sm:pl-2"
          >
            {node.children.map((child, i) => (
              <TrieNode
                key={child.name + i}
                node={child}
                activeId={activeId}
                onSelect={onSelect}
              />
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
