import type { Metadata } from "next";
import { Projects } from "@/components/Projects";

export const metadata: Metadata = {
  description: "Full-stack, frontend, Gen AI, games, and academic projects built by Aditya Kumar Nahak.",
};

export default function ProjectsPage() {
  return <Projects />;
}
