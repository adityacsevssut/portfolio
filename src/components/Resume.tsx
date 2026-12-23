"use client";

import type { ReactNode } from "react";
import { motion } from "framer-motion";
import { Download } from "lucide-react";

interface ExperienceEntry {
  company: string;
  role: string;
  period: string;
  location: string;
  bullets: string[];
}

interface ProjectEntry {
  title: string;
  stack: string;
  date: string;
  bullets: string[];
}

const CONTACT_LINKS = [
  { label: "LinkedIn", href: "https://www.linkedin.com/in/aditya-nahak-813236373" },
  { label: "Portfolio", href: "https://adityanahak-kappa.vercel.app/" },
  { label: "GitHub", href: "https://github.com/adityacsevssut" },
];

const COURSEWORK = [
  "Data Structures",
  "Frontend Development",
  "Data Analytics",
  "Analysis of Algorithms",
  "Backend Development",
  "DevOps",
];

const EXPERIENCES: ExperienceEntry[] = [
  {
    company: "Wheeltrix Technology",
    role: "Backend Developer",
    period: "June 2026 – August 2026",
    location: "Remote",
    bullets: [
      "Engineered scalable RESTful APIs within an Agile workflow, utilizing Docker for containerization and optimizing server response times by 35%.",
      "Architected database schemas using advanced indexing and query optimization, reducing data retrieval latency by 25%.",
      "Integrated CI/CD pipelines and robust unit testing using Git, achieving 90%+ code coverage and minimizing post-deployment defects.",
    ],
  },
  {
    company: "Algonive PVT Limited",
    role: "Frontend Intern (Part-Time)",
    period: "June 2026 – August 2026",
    location: "Remote",
    bullets: [
      "Developed responsive, user-friendly web interfaces using modern frontend frameworks, improving overall mobile performance by 40% and reducing page load times by 1.5 seconds.",
      "Collaborated with design teams via Agile sprints to translate UI/UX wireframes into functional, cross-browser compatible components.",
    ],
  },
  {
    company: "Skill Ladder",
    role: "ML Intern",
    period: "December 2025 – February 2026",
    location: "Remote",
    bullets: [
      "Developed and evaluated machine learning models to analyze diverse datasets, optimizing prediction accuracy through strategic feature engineering.",
      "Contributed to data processing pipelines, ensuring scalable and efficient deployment of predictive algorithms, accelerating data processing speed by 30% for over 50,000 daily records.",
    ],
  },
];

const PROJECTS: ProjectEntry[] = [
  {
    title: "FYVORA (Student Freelancing Platform.)",
    stack: "React, Tailwind, Express, Node, PostgreSQL, Razorpay, JWT",
    date: "June 2026",
    bullets: [
      "Engineered a responsive campus marketplace featuring a dynamic live-search modal, cascading category/specialty filters, interactive carousels, a single-unit shopping bag, and instant ZIP file downloads for student templates and resources.",
      "Built role-based Student and Freelancer accounts with profile photo resizing, cascading domain/specialty selectors, live availability status controls, and structured access rules preventing freelancer-to-freelancer messaging.",
      "Designed an end-to-end project milestone workspace supporting request acceptance, multi-phase tracking, optional advance-payment deduction checkout, Telegram/LinkedIn handoff, and locked ZIP delivery gated for Razorpay verification and PostgreSQL persistence.",
    ],
  },
  {
    title: "CourseCraft (Learning Management System)",
    stack: "React, Tailwind, Express, Node, MongoDB, Stripe, Clerk Auth, Redux",
    date: "September 2025",
    bullets: [
      "Developed a scalable Learning Management System, integrating Clerk Auth for robust, role-based user authentication and secure access control.",
      "Designed an intuitive, responsive UI using Tailwind CSS and implemented Redux state management to track student enrollment and course progress in real-time.",
    ],
  },
];

const TECHNICAL_SKILLS = [
  {
    category: "Frontend",
    items: "HTML, CSS, JavaScript, Bootstrap, React.js, Redux, Tailwind CSS",
  },
  {
    category: "Backend",
    items: "Node.js, Express.js, MongoDB, PostgreSQL, EJS, Axios, RESTful APIs",
  },
  {
    category: "DevOps",
    items: "Basics Of Docker, Kubernetes, CI&CD, GitOps",
  },
  {
    category: "Data Analytics",
    items: "Python, Pandas, Power BI, Excel",
  },
];

const CORE_EXCELLENCE = [
  {
    label: "Data Structures & Algorithms",
    text: "Demonstrated strong algorithmic problem-solving skills by successfully resolving 450+ complex coding challenges on competitive programming platforms including LeetCode and GeeksforGeeks.",
  },
  {
    label: "Academic Excellence",
    text: "Consistently maintaining a high academic standing with a current cumulative GPA of 8.57 in Computer Science and Engineering.",
  },
];

const BODY_TEXT_CLASS =
  "text-[15px] sm:text-[13.5px] leading-[1.55] sm:leading-[1.45] text-[#D1D5DB]";
const ORG_TITLE_CLASS =
  "text-[15.5px] sm:text-[14px] font-bold text-white";
const ROLE_TITLE_CLASS =
  "text-[14.5px] sm:text-[13.5px] italic text-[#F87171]";
const META_DATE_CLASS =
  "text-[14px] sm:text-[13.5px] text-[#E5E7EB] sm:text-right shrink-0";
const META_LOCATION_CLASS =
  "text-[14px] sm:text-[13.5px] text-[#9CA3AF] sm:text-right shrink-0";

function ResumeSection({
  title,
  children,
}: {
  title: string;
  children: ReactNode;
}) {
  return (
    <section className="mt-5 sm:mt-4">
      <h2 className="text-[17px] sm:text-[16px] font-bold text-white border-b border-[#EF4444]/75 pb-0.5 mb-2.5 sm:mb-2 tracking-wide">
        {title}
      </h2>
      {children}
    </section>
  );
}

function ResumeBulletList({ items }: { items: ReactNode[] }) {
  return (
    <ul className="mt-1.5 sm:mt-1 space-y-1.5 sm:space-y-1 pl-2 sm:pl-3">
      {items.map((item, idx) => (
        <li key={idx} className={`flex items-start gap-2.5 ${BODY_TEXT_CLASS}`}>
          <span
            aria-hidden="true"
            className="text-[#EF4444] font-bold shrink-0 leading-[1.55] sm:leading-[1.45]"
          >
            &bull;
          </span>
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}

export function Resume() {
  return (
    <section
      id="resume"
      className="pt-8 md:pt-12 pb-20 px-3 sm:px-6 relative flex flex-col items-center"
    >
      {/* Subtle Top Action Header matching site editorial style */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.35 }}
        className="w-full max-w-[900px] flex flex-wrap items-center justify-between gap-3 mb-5"
      >
        <h1 className="text-[22px] sm:text-3xl font-bold text-white tracking-tight">
          <span className="text-[#EF4444]">const</span> Resume{" "}
          <span className="text-[#EF4444]">=</span> Document(
          <span className="text-emerald-400">&quot;Aditya&quot;</span>);
        </h1>

        <a
          href="/Aditya%20Kumar%20Nahak.pdf"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#0B0B0D]/95 border border-[#EF4444]/45 text-[13px] sm:text-sm font-semibold text-white hover:bg-[#EF4444]/15 hover:border-[#EF4444] shadow-[0_6px_20px_rgba(239,68,68,0.16)] transition-all"
        >
          <Download size={15} className="text-[#EF4444]" />
          <span>Download PDF</span>
        </a>
      </motion.div>

      {/* Same-to-Same Classic Desktop Resume Layout in Website Dark/Crimson Theme */}
      <motion.article
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
        className="relative w-full max-w-[900px] rounded-xl bg-[#0B0B0D]/95 border border-[#242429] px-5 py-7 sm:px-10 sm:py-9 shadow-[0_18px_50px_rgba(0,0,0,0.65)] text-[#E5E7EB]"
      >
        {/* Centered Letterhead */}
        <header className="text-center pb-2">
          <h2 className="text-[28px] sm:text-[32px] font-bold text-white leading-tight tracking-wide">
            Aditya Kumar Nahak
          </h2>
          <p className="text-[14.5px] sm:text-[13.5px] text-[#D1D5DB] mt-1">
            Talcher Town, Talcher, Angul, Odisha, India 759107
          </p>
          <p className="text-[14px] sm:text-[13.5px] text-[#D1D5DB] mt-1 sm:mt-0.5 flex flex-wrap items-center justify-center gap-x-1.5 gap-y-0.5">
            <a
              href="tel:7205702809"
              className="hover:text-white transition-colors"
            >
              7205702809
            </a>
            <span className="text-[#EF4444]/80">|</span>
            <a
              href="mailto:nahakaditya344@gmail.com"
              className="hover:text-white transition-colors"
            >
              nahakaditya344@gmail.com
            </a>
            {CONTACT_LINKS.map((link) => (
              <span key={link.label} className="inline-flex items-center gap-1.5">
                <span className="text-[#EF4444]/80">|</span>
                <a
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#EF4444] underline decoration-[#EF4444]/75 underline-offset-2 hover:text-white hover:decoration-white transition-colors"
                >
                  {link.label}
                </a>
              </span>
            ))}
          </p>
        </header>

        {/* Professional Summary */}
        <ResumeSection title="Professional Summary">
          <p className={BODY_TEXT_CLASS}>
            Results-driven Software Engineer and Computer Science student with
            expertise in MERN stack development and data analytics. Adept at
            building scalable web applications, optimizing backend
            architectures, and deploying cloud solutions using AWS and Docker
            within Agile environments. Passionate about leveraging machine
            learning and resolving complex algorithmic challenges to deliver
            high-impact, user-centric technological solutions.
          </p>
        </ResumeSection>

        {/* Education */}
        <ResumeSection title="Education">
          <div className="space-y-0.5">
            <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-x-4">
              <h3 className={ORG_TITLE_CLASS}>
                Veer Surendra Sai University Of Technology (VSSUT)
              </h3>
              <span className={META_DATE_CLASS}>
                Sep. 2024 &ndash; June 2028
              </span>
            </div>
            <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-x-4">
              <p className={ROLE_TITLE_CLASS}>
                Bachelor of Technology in Computer Science and Engineering
              </p>
              <span className={META_LOCATION_CLASS}>
                Burla, Odisha
              </span>
            </div>
          </div>
        </ResumeSection>

        {/* Relevant Coursework */}
        <ResumeSection title="Relevant Coursework">
          <div className={`grid grid-cols-1 sm:grid-cols-3 gap-x-6 gap-y-1 sm:gap-y-0.5 ${BODY_TEXT_CLASS}`}>
            {COURSEWORK.map((course) => (
              <div key={course}>{course}</div>
            ))}
          </div>
        </ResumeSection>

        {/* Experience */}
        <ResumeSection title="Experience">
          <div className="space-y-3.5 sm:space-y-3">
            {EXPERIENCES.map((exp) => (
              <div key={`${exp.company}-${exp.role}`}>
                <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-x-4">
                  <h3 className={ORG_TITLE_CLASS}>
                    {exp.company}
                  </h3>
                  <span className={META_DATE_CLASS}>
                    {exp.period}
                  </span>
                </div>
                <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-x-4">
                  <p className={ROLE_TITLE_CLASS}>
                    {exp.role}
                  </p>
                  <span className={META_LOCATION_CLASS}>
                    {exp.location}
                  </span>
                </div>
                <ResumeBulletList items={exp.bullets} />
              </div>
            ))}
          </div>
        </ResumeSection>

        {/* Projects */}
        <ResumeSection title="Projects">
          <div className="space-y-3.5 sm:space-y-3">
            {PROJECTS.map((project) => (
              <div key={project.title}>
                <div className="flex flex-col md:flex-row md:items-baseline md:justify-between gap-x-4">
                  <h3 className={BODY_TEXT_CLASS}>
                    <span className="font-bold text-white">{project.title}</span>{" "}
                    <span className="text-[#EF4444]/85">|</span>{" "}
                    <span>{project.stack}</span>
                  </h3>
                  <span className="text-[14px] sm:text-[13.5px] text-[#E5E7EB] md:text-right shrink-0">
                    {project.date}
                  </span>
                </div>
                <ResumeBulletList items={project.bullets} />
              </div>
            ))}
          </div>
        </ResumeSection>

        {/* Technical Skills */}
        <ResumeSection title="Technical Skills">
          <div className={`space-y-1 sm:space-y-0.5 ${BODY_TEXT_CLASS}`}>
            {TECHNICAL_SKILLS.map((group) => (
              <p key={group.category}>
                <span className="font-bold text-white">{group.category}:</span>{" "}
                <span>{group.items}</span>
              </p>
            ))}
          </div>
        </ResumeSection>

        {/* Certifications */}
        <ResumeSection title="Certifications">
          <ResumeBulletList
            items={[
              "DSA Completion by Apna College | Internship Certificates by Wheeltrix, Algonive And Nexvia Technology.",
            ]}
          />
        </ResumeSection>

        {/* Core Excellence */}
        <ResumeSection title="Core Excellence">
          <ResumeBulletList
            items={CORE_EXCELLENCE.map((item) => (
              <span key={item.label}>
                <strong className="text-white font-bold">{item.label}:</strong>{" "}
                {item.text}
              </span>
            ))}
          />
        </ResumeSection>
      </motion.article>
    </section>
  );
}
