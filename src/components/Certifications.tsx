"use client";

import { useState } from "react";
import Image, { type StaticImageData } from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronRight, ChevronDown } from "lucide-react";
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

export function Certifications() {
  const [activeCertId, setActiveCertId] = useState<string | null>(
    certificatesData[0].id
  );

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

          {/* Right Side: Clickable Certificate Image Only */}
          <div className="w-full lg:w-2/3">
            <AnimatePresence mode="wait">
              {activeCert && (
                <motion.div
                  key={activeCert.id}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                  className="group"
                >
                  <a
                    href={credentialHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Open ${activeCert.nodeName} certificate`}
                    title={`Open ${activeCert.nodeName}`}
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
                  </a>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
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
