import type { Metadata } from "next";
import { About } from "@/components/About";
import { Experience } from "@/components/Experience";
import { Certifications } from "@/components/Certifications";
import { Hobbies } from "@/components/Hobbies";

export const metadata: Metadata = {
  title: "About",
  description:
    "Developer profile, background, experience, certifications, and hobbies of Aditya Nahak.",
};

export default function AboutPage() {
  return (
    <>
      <About />
      <Experience />
      <Certifications />
      <Hobbies />
    </>
  );
}
