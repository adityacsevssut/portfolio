import type { Metadata } from "next";
import { SipuAssistant } from "@/components/SipuAssistant";
import { Contact } from "@/components/Contact";

export const metadata: Metadata = {
  title: "Sipu",
  description:
    "Sipu — Aditya's Personal Assistant model (coming shortly) and contact section.",
};

export default function SipuPage() {
  return (
    <>
      <SipuAssistant />
      <Contact />
    </>
  );
}
