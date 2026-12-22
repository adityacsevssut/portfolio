import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";
import { Navbar } from "@/components/Navbar";
import { ScrollToTop } from "@/components/ScrollToTop";

const dancingScript = localFont({
  src: "./fonts/DancingScript-Variable.woff2",
  variable: "--font-cursive",
  weight: "400 700",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Aditya Kumar Nahak",
  description: "Developer portfolio of Aditya Kumar Nahak.",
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
