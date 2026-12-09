import type { Metadata } from "next";
import { LeetcodeDashboard } from "@/components/LeetcodeDashboard";

export const metadata: Metadata = {
  title: "LeetCode",
  description: "LeetCode DSA statistics, solved breakdown, contest rating, streak, and badges of Aditya Nahak.",
};

export default function LeetcodePage() {
  return <LeetcodeDashboard />;
}
