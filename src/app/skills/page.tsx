import type { Metadata } from "next";
import { Skills } from "@/components/Skills";
import { SkillProgress } from "@/components/SkillProgress";
import { LeetcodeDashboard } from "@/components/LeetcodeDashboard";
import { CgpaShowcase } from "@/components/CgpaShowcase";

export const metadata: Metadata = {
  description:
    "Technical skills tree, stack proficiency, LeetCode DSA progress, and academic CGPA of Aditya Kumar Nahak.",
};

export default function SkillsPage() {
  return (
    <>
      <Skills />
      <SkillProgress />
      <LeetcodeDashboard />
      <CgpaShowcase />
    </>
  );
}
