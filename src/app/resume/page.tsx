import type { Metadata } from "next";
import { Resume } from "@/components/Resume";

export const metadata: Metadata = {
  description:
    "Interactive resume of Aditya Kumar Nahak covering education, experience, projects, technical skills, and core excellence.",
};

export default function ResumePage() {
  return <Resume />;
}
