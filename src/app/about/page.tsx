import type { Metadata } from "next";
import { ProfileSummary } from "@/components/ProfileSummary";
import { About } from "@/components/About";
import { Experience } from "@/components/Experience";
import { Certifications } from "@/components/Certifications";
import { Hobbies } from "@/components/Hobbies";
import { Contact } from "@/components/Contact";

export const metadata: Metadata = {
  title: "About",
  description:
    "Developer profile, background, experience, certifications, hobbies, and contact for Aditya Nahak.",
};

export default function AboutPage() {
  return (
    <>
      <ProfileSummary />
      <About />
      <Experience />
      <Certifications />
      <Hobbies />
      <Contact />
    </>
  );
}
