import type { Metadata } from "next";
import { Dancing_Script } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/Navbar";
import { ScrollToTop } from "@/components/ScrollToTop";

const dancingScript = Dancing_Script({
  variable: "--font-cursive",
  subsets: ["latin"],
  weight: ["500", "600", "700"],
});

export const metadata: Metadata = {
  title: {
    default: "Aditya.Dev | Developer Portfolio",
    template: "%s | Aditya.Dev",
  },
  description: "A futuristic algorithm visualization operating system.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${dancingScript.variable} h-full antialiased dark`}
    >
      <body className="min-h-screen flex flex-col text-[var(--foreground)] selection:bg-[#EF4444] selection:text-white">
        <Navbar />
        <main className="flex-1 flex flex-col pb-28 md:pb-8">
          {children}
        </main>
        <ScrollToTop />
      </body>
    </html>
  );
}
