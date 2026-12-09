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
import dfaLockImg from "../../public/Academic/LockSystemUsingPDA/Screenshot 2026-12-09 170833.png";
import wasteWiseImg from "../../public/Academic/wasteWise/Screenshot 2026-12-09 170556.png";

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
  {
    id: 12,
    title: "Smart Password Strength Checker Using DFA",
    image: dfaLockImg,
    description:
      "16-state Deterministic Finite Automaton (DFA) password validator using 4-bit bitwise state transitions.",
    tech: ["C++", "React.js", "DFA", "Theory of Computation"],
    github: "https://github.com/adityacsevssut/prototype",
    color: "#EF4444",
    categories: ["academic"],
    details: {
      subtitle: "TOC PDA • Theory of Computation & Cybersecurity",
      domains: [
        "Theory of Computation",
        "Cybersecurity",
        "Automata Theory",
        "Software Development",
      ],
      overviewPoints: [
        "Password validation system demonstrating practical Theory of Computation concepts in real-world cybersecurity.",
        "Checks five predefined security conditions: >= 1 uppercase letter, >= 1 lowercase letter, >= 1 numeric digit, >= 1 special character, and minimum length of 8.",
        "Built around a 16-state Deterministic Finite Automaton (2^4) tracked through a 4-bit mask as characters are scanned one by one.",
        "Accepts a password only when all four character categories are identified and the minimum length requirement is met.",
      ],
      objectivePoints: [
        "Apply a formal Deterministic Finite Automaton (DFA) model to solve a practical password validation problem.",
        "Demonstrate how finite automata, state transitions, and bitwise operations create a systematic and efficient validation mechanism.",
      ],
      howItWorksSteps: [
        "Processes the entered password left-to-right, classifying each character into Uppercase (A–Z), Lowercase (a–z), Digit (0–9), or Special character (@, #, $, !, etc.).",
        "Represents the 4 character rules as bits (U, L, D, S) in a 4-bit mask and updates the mask via bitwise OR on every character.",
        "Starts at state q0 (0000) with zero categories met and moves deterministically across 16 possible states up to q15 (1111).",
        "Reaches accepting state q15 (1111) only after all four categories (U, L, D, S) have appeared.",
        "Maintains a separate length counter enforcing >= 8 characters; final acceptance requires state === q15 and length >= 8.",
      ],
      keyFeatures: [
        "DFA-Based Validation: 16-state deterministic finite automaton validating password complexity.",
        "Four-Bit State Representation: Binary mask tracking uppercase, lowercase, digits, and special symbols.",
        "Character Classification: Single-pass classification for every character in the input string.",
        "Minimum Length Validation: Enforces at least 8 characters alongside category checks.",
        "State Transition Mechanism: Deterministic state progression updated per character encountered.",
        "Clear Acceptance & Rejection: Outputs exact verdict based on final state and length criteria.",
        "Linear-Time Processing: Evaluates each character once for optimal O(n) runtime.",
      ],
      technologies: [
        "C++ — Core DFA validation engine, character classification, state transitions, and length check.",
        "React.js — Interactive frontend interface for password testing and live validation display.",
        "Deterministic Finite Automata (DFA) — Mathematical model governing state transitions.",
        "Bitwise Operations — Bitwise OR operator updating the 4-bit requirement mask.",
        "Theory of Computation — Practical use of formal languages and finite-state machines.",
      ],
      examplePoints: [
        "Input Password: Aditya@123",
        "Uppercase (U): A",
        "Lowercase (L): d, i, t, y, a",
        "Special Character (S): @",
        "Digits (D): 1, 2, 3",
        "Total Length: 10 characters (>= 8 satisfied)",
        "Result: Transitions to accepting state q15 (1111) -> Accepted",
      ],
      metricsPoints: [
        "Time Complexity: O(n) — each character in the password is processed exactly once.",
        "Auxiliary Space Complexity: O(1) — uses a fixed-size 4-bit mask and capped length counter independent of input length.",
      ],
      learningOutcomes: [
        "Gained practical mastery of Deterministic Finite Automata and state transition design.",
        "Learned compact multi-condition state tracking using binary bitmasks.",
        "Applied bitwise operations in a real-world input validation system.",
        "Connected theoretical computation models to practical software development.",
        "Improved algorithmic problem-solving and state-machine engineering skills.",
      ],
      futureEnhancements: [
        "Add common-password detection and dictionary-based weakness checks.",
        "Integrate verification against known breached password datasets.",
        "Provide granular strength scoring and real-time remediation hints.",
      ],
    },
  },
  {
    id: 13,
    title: "WasteWise — AI Food Waste Prediction System",
    image: wasteWiseImg,
    description:
      "Random Forest Regression ML pipeline predicting kitchen food waste, waste percentage, and prep insights.",
    tech: ["Python", "Scikit-learn", "Pandas", "Random Forest", "Joblib"],
    github: "https://github.com/adityacsevssut/wasteWiseAI",
    color: "#10B981",
    categories: ["academic"],
    details: {
      subtitle: "AI-Based Food Waste Prediction & Management System",
      domains: [
        "Artificial Intelligence",
        "Machine Learning",
        "Predictive Analytics",
        "Sustainability",
        "Food Waste Management",
      ],
      overviewPoints: [
        "Machine Learning solution designed to predict and reduce food wastage across restaurants, hotels, college canteens, hostels, catering services, and corporate cafeterias.",
        "Estimates food waste (in kg) using organization type, expected customers, prepared food quantity, previous average waste, event type, meal type, food category, and day of the week.",
        "Implements Random Forest Regression to analyze historical trends, compute expected waste percentage and remaining food, and suggest optimal prep decisions.",
      ],
      objectivePoints: [
        "Predict expected food waste from historical records using supervised Machine Learning.",
        "Analyze the relationship between expected customer demand and food preparation volume.",
        "Identify wastage patterns across different organizations, meal periods, and events.",
        "Compute expected waste percentage and remaining food quantity accurately.",
        "Deliver actionable recommendations to optimize planning, lower costs, and promote sustainable food usage.",
      ],
      howItWorksSteps: [
        "Dataset Collection: Gathers historical food prep and actual waste logs in food_waste.csv (organization, guests, prepared kg, previous avg waste, event, meal, category, day).",
        "Preprocessing & Encoding: Processes records with Pandas and Scikit-learn, converting categorical features into numerical vectors using OneHotEncoder.",
        "Feature Engineering: Creates derived features such as Food Prepared Per Customer and Previous Waste Rate to capture demand-to-prep ratios.",
        "Random Forest Training: Trains an ensemble of Decision Trees (averaging tree predictions, e.g., 40, 45, 42, 44, 39 kg -> 42 kg) and exports food_waste_model.pkl via Joblib.",
        "Prediction & Guidance: Loads the saved model for new inputs, retrieves prior organization average waste, predicts waste (kg), calculates waste % and remaining food, and generates planning advice.",
      ],
      keyFeatures: [
        "AI-Based Waste Prediction: Estimates expected food wastage in kilograms.",
        "Random Forest Regression: Combines multiple Decision Trees for reliable numerical predictions.",
        "Multi-Organization Support: Built for restaurants, hotels, colleges, hostels, catering, and corporate cafeterias.",
        "Historical Data Analysis & Auto Lookup: Automatically retrieves prior average food waste per organization.",
        "Feature Engineering: Computes food prepared per customer and previous waste rate.",
        "Waste % & Remaining Food Estimation: Reports expected waste share and net leftover quantity.",
        "Recommendation Engine: Outputs actionable suggestions to cut over-preparation.",
        "Baseline Benchmarking: Evaluates Random Forest against a DummyRegressor mean baseline using MAE and R² Score.",
      ],
      technologies: [
        "Python — Core language powering data preprocessing, ML training, and prediction.",
        "Pandas & NumPy — CSV dataset loading, cleaning, feature engineering, and numerical math.",
        "Scikit-learn — OneHotEncoder, RandomForestRegressor, DummyRegressor baseline, and MAE / R² metrics.",
        "Joblib — Persists and loads the trained food_waste_model.pkl model.",
        "CSV Dataset (food_waste.csv) — Historical preparation and actual waste training records.",
      ],
      examplePoints: [
        "Organization Type: Catering | Event Type: Wedding | Day: Saturday",
        "Expected Guests: 800 | Food Prepared: 300 kg | Previous Avg Waste: 35 kg",
        "Meal Type: Dinner | Food Category: Indian",
        "Output: Predicts expected food waste (kg), computes waste percentage and remaining food, and provides food prep planning recommendations.",
      ],
      metricsTable: [
        {
          metric: "Mean Absolute Error (MAE)",
          randomForest: "3.56 kg",
          baseline: "10.78 kg",
        },
        {
          metric: "R² Score",
          randomForest: "0.837",
          baseline: "-0.097",
        },
      ],
      metricsPoints: [
        "Random Forest achieved a lower MAE of 3.56 kg compared to 10.78 kg for the DummyRegressor mean baseline.",
        "R² score of 0.837 indicates ~83.7% variance explained on the evaluated illustrative dataset (initial experimental benchmark, not a real-world guarantee).",
      ],
      learningOutcomes: [
        "Built end-to-end supervised Machine Learning regression pipelines in Python.",
        "Understood ensemble learning and Decision Tree averaging in Random Forest Regression.",
        "Applied OneHotEncoder categorical encoding and engineered domain-specific ratio features.",
        "Trained, serialized (Joblib), evaluated (MAE, R²), and compared ML models against baselines.",
        "Applied AI and predictive analytics to solve a practical sustainability problem.",
      ],
      futureEnhancements: [
        "Collect larger real-world datasets across diverse food-service organizations.",
        "Integrate real-time demand forecasting and smart digital weighing scales.",
        "Explore advanced ML architectures and deeper visual analytics dashboards for waste trends.",
      ],
    },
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
