import type { Metadata } from "next";
import { Skills } from "@/components/Skills";
import { SkillProgress } from "@/components/SkillProgress";

export const metadata: Metadata = {
  title: "Skills",
  description: "Technical skills tree and stack proficiency of Aditya Nahak.",
};

export default function SkillsPage() {
  return (
    <>
      <Skills />
      <SkillProgress />
    </>
  );
}
