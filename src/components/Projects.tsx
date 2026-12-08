"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Code2, Palette, GraduationCap } from "lucide-react";
import { ProjectCard, type Project } from "./ProjectCard";
import spotifyImg from "../../public/spotify.png";
import portfolioPicImg from "../../public/portfolio pic.png";
import swiggyImg from "../../public/Swiggy.png";
import amazonImg from "../../public/amazon.png";
import simonSaysImg from "../../public/Screenshot 2026-12-08 194609.png";
import guessImg from "../../public/guess.jpg";
import janMitramImg from "../../public/Gemini_Generated_Image_6az4r76az4r76az4.png";
import myntraImg from "../../public/myntra.png";
import todoImg from "../../public/todo.png";
import calculatorImg from "../../public/calculator.png";
import courseCraftImg from "../../public/photo.png";

type ProjectCategory = "webdev" | "gd" | "academic";

interface CategorizedProject extends Project {
  categories: ProjectCategory[];
}

const categoryTabs: {
  id: ProjectCategory;
  label: string;
  icon: typeof Code2;
  emptyCommand: string;
  emptyMessage: string;
}[] = [
  {
    id: "webdev",
    label: "My WebDev Project",
    icon: Code2,
    emptyCommand: "~/projects/webdev $ ls",
    emptyMessage: "No WebDev projects added yet.",
  },
  {
    id: "gd",
    label: "GD Project",
    icon: Palette,
    emptyCommand: "~/projects/gd $ ls",
    emptyMessage: "Graphic Design projects showcase coming soon.",
  },
  {
    id: "academic",
    label: "Academic Project",
    icon: GraduationCap,
    emptyCommand: "~/projects/academic $ ls",
    emptyMessage: "Academic projects showcase coming soon.",
  },
];

const projects: CategorizedProject[] = [
  {
    id: 1,
    title: "Spotify Web Page",
    image: spotifyImg,
    description: "A clone of the Spotify web interface.",
    tech: ["HTML5", "CSS", "JS"],
    demo: "https://adorable-palmier-999ef2.netlify.app/",
    github: "https://github.com/adityacsevssut",
    color: "#1DB954",
    categories: ["webdev"],
  },
  {
    id: 2,
    title: "Animated Portfolio",
    image: portfolioPicImg,
    description: "Animated Portfolio Website Using Figma.",
    tech: ["HTML", "CSS", "AOS"],
    demo: "https://voluble-griffin-77d1a9.netlify.app/",
    github: "https://github.com/adityacsevssut",
    color: "#8b5cf6",
    categories: ["webdev"],
  },
  {
    id: 3,
    title: "Swiggy Landing Page",
    image: swiggyImg,
    description: "Food delivery landing page design.",
    tech: ["HTML5", "CSS"],
    demo: "https://verdant-concha-e07365.netlify.app/",
    github: "https://github.com/adityacsevssut",
    color: "#f97316",
    categories: ["webdev"],
  },
  {
    id: 4,
    title: "Amazon Clone",
    image: amazonImg,
    description: "E-commerce interface replica.",
    tech: ["HTML5", "CSS"],
    demo: "https://guileless-profiterole-fcff80.netlify.app/",
    github: "https://github.com/adityacsevssut",
    color: "#eab308",
    categories: ["webdev"],
  },
  {
    id: 5,
    title: "Simon Says Game",
    image: simonSaysImg,
    description: "Classic memory game logic.",
    tech: ["JavaScript", "DOM"],
    demo: "https://endearing-mousse-45c3dd.netlify.app/",
    github: "https://github.com/adityacsevssut",
    color: "#ef4444",
    categories: ["webdev"],
  },
  {
    id: 6,
    title: "Guess The Number",
    image: guessImg,
    description: "Logic based number guessing game.",
    tech: ["JS", "Logic"],
    demo: "https://amazing-bombolone-d15c64.netlify.app/",
    github: "https://github.com/adityacsevssut",
    color: "#06b6d4",
    categories: ["webdev"],
  },
  {
    id: 7,
    title: "Jan-Mitram",
    image: janMitramImg,
    description: "Public issue tracking system (SIH 2025).",
    tech: ["MERN", "React", "Node"],
    demo: "https://prm-ninja.vercel.app/",
    github: "https://github.com/adityacsevssut",
    color: "#10b981",
    categories: ["webdev"],
  },
  {
    id: 8,
    title: "Myntra Clone UI",
    image: myntraImg,
    description: "A clone Interface Of Myntra Web Application.",
    tech: ["HTML", "CSS", "JS"],
    demo: "https://myntra-ui-rose.vercel.app/",
    github: "https://github.com/adityacsevssut",
    color: "#d946ef",
    categories: ["webdev"],
  },
  {
    id: 9,
    title: "To-Do Manager",
    image: todoImg,
    description: "Organise Your Day With To Do Manager.",
    tech: ["React", "LocalStorage"],
    demo: "https://to-do-web-amber.vercel.app/",
    github: "https://github.com/adityacsevssut",
    color: "#3b82f6",
    categories: ["webdev"],
  },
  {
    id: 10,
    title: "Dynamic Calculator",
    image: calculatorImg,
    description: "A Simple calculator Using Css Java Script And Html.",
    tech: ["HTML", "CSS", "JavaScript"],
    demo: "https://calculator-three-chi-76.vercel.app/",
    github: "https://github.com/adityacsevssut",
    color: "#84cc16",
    categories: ["webdev"],
  },
  {
    id: 11,
    title: "CourseCraft",
    description: "A comprehensive full-stack LMS platform.",
    tech: ["MongoDB", "Express.js", "React", "Node.js", "Stripe", "Clerk"],
    image: courseCraftImg,
    demo: "https://coursecraft-fs.onrender.com/",
    github: "https://github.com/adityacsevssut",
    color: "#f43f5e",
    categories: ["webdev"],
  },
];

export function Projects() {
  const [activeCategory, setActiveCategory] = useState<ProjectCategory>("webdev");

  const activeTab = categoryTabs.find((t) => t.id === activeCategory) ?? categoryTabs[0];
  const filteredProjects = projects.filter((project) =>
    project.categories.includes(activeCategory)
  );
  const EmptyIcon = activeTab.icon;

  return (
    <section
      id="projects"
      className="relative min-h-[calc(100vh-12rem)] pt-10 md:pt-14 pb-16 md:pb-20"
    >
      <div className="container mx-auto px-4 sm:px-6 relative z-10 h-full flex flex-col">
        <div className="text-center mb-8 md:mb-10">
          <h2 className="text-3xl md:text-5xl font-bold font-mono text-white flex flex-wrap justify-center items-center gap-x-3 md:gap-x-4">
            <span className="text-[var(--color-accent-cyan)] opacity-70">{"</>"}</span>
            <span>
              <span className="text-[var(--color-accent-purple)]">const</span> myProjects
            </span>
            <span>
              <span className="text-[var(--color-primary-neon)]">=</span>{" "}
              <span className="text-[var(--color-text-secondary)]">[]</span>
            </span>
          </h2>
          <p className="text-[var(--color-text-secondary)] mt-4 font-mono max-w-2xl mx-auto">
            {"// Selected web builds, UI clones & full-stack apps"}
          </p>
        </div>

        {/* Category Section Toolbar */}
        <div className="flex justify-center mb-10 md:mb-12">
          <div
            role="tablist"
            aria-label="Project categories"
            className="inline-flex flex-wrap justify-center items-center gap-1.5 p-1.5 rounded-2xl bg-[#080808]/90 backdrop-blur-xl border border-white/[0.09] shadow-[0_10px_30px_rgba(0,0,0,0.65)]"
          >
            {categoryTabs.map((tab) => {
              const Icon = tab.icon;
              const isActive = activeCategory === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveCategory(tab.id)}
                  className={`relative flex items-center gap-2 px-3.5 py-2 sm:px-5 sm:py-2.5 rounded-xl font-mono text-xs sm:text-sm font-medium transition-colors duration-200 cursor-pointer ${
                    isActive ? "text-white" : "text-[#9CA3AF] hover:text-white"
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="projectCategoryPill"
                      className="absolute inset-0 rounded-xl bg-[#EF4444]/15 border border-[#EF4444]/55 shadow-[0_0_20px_rgba(239,68,68,0.22)]"
                      transition={{ type: "spring", stiffness: 450, damping: 32 }}
                    />
                  )}
                  <Icon
                    size={15}
                    className={`relative z-10 shrink-0 ${
                      isActive ? "text-[#EF4444]" : "text-current"
                    }`}
                  />
                  <span className="relative z-10 whitespace-nowrap">{tab.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Category Content */}
        <AnimatePresence mode="wait">
          {filteredProjects.length > 0 ? (
            <motion.div
              key={activeCategory}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.25 }}
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-7 gap-y-10 w-full max-w-7xl mx-auto"
            >
              {filteredProjects.map((project) => (
                <ProjectCard key={project.id} project={project} />
              ))}
            </motion.div>
          ) : (
            <motion.div
              key={`empty-${activeCategory}`}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.25 }}
              className="w-full max-w-lg mx-auto rounded-2xl bg-[#070707]/90 backdrop-blur-xl border border-white/[0.09] p-8 sm:p-10 text-center shadow-[0_12px_40px_rgba(0,0,0,0.65)]"
            >
              <div className="w-12 h-12 rounded-xl bg-[#EF4444]/10 border border-[#EF4444]/30 flex items-center justify-center text-[#EF4444] mx-auto mb-4">
                <EmptyIcon size={22} />
              </div>
              <p className="font-mono text-xs text-[#9CA3AF] mb-2">
                {activeTab.emptyCommand}
              </p>
              <h3 className="text-lg font-bold text-white mb-1">{activeTab.label}</h3>
              <p className="text-sm text-[#9CA3AF]">{activeTab.emptyMessage}</p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
