"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion } from "framer-motion";
import { Home, User, Code2, FolderGit2 } from "lucide-react";
import { cn } from "@/lib/utils";

const navItems = [
  { name: "Home", href: "/", icon: Home },
  { name: "About", href: "/about", icon: User },
  { name: "Skills", href: "/skills", icon: Code2 },
  { name: "Projects", href: "/projects", icon: FolderGit2 },
];

export function Navbar() {
  const pathname = usePathname();
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 24);
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const isRouteActive = (href: string) => {
    if (href === "/") return pathname === "/";
    return pathname === href || pathname.startsWith(`${href}/`);
  };

  return (
    <>
      <header
        className={cn(
          "sticky top-0 z-50 transition-all duration-300",
          isScrolled
            ? "bg-[#050505]/85 backdrop-blur-md border-b border-white/[0.06] py-3.5 md:py-4"
            : "bg-[#050505]/40 backdrop-blur-sm md:bg-transparent md:backdrop-blur-none py-4 md:py-6"
        )}
      >
        <div className="container mx-auto px-5 md:px-6 flex justify-between items-center">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
          >
            <Link
              href="/"
              className="text-lg sm:text-xl font-mono font-bold text-[#E5E7EB] flex items-center shrink-0 whitespace-nowrap hover:opacity-90 transition-opacity"
            >
              <span className="text-[#EF4444]">{"<"}</span>
              Aditya.Dev
              <span className="text-[#EF4444]">{"/>"}</span>
            </Link>
          </motion.div>

          {/* Desktop Navigation */}
          <nav aria-label="Primary navigation" className="hidden md:flex flex-nowrap items-center space-x-0.5 lg:space-x-1 font-mono whitespace-nowrap">
            <span className="hidden xl:inline text-[#9CA3AF] mr-1.5">const nav = [</span>
            {navItems.map((item, index) => {
              const isActive = isRouteActive(item.href);
              return (
                <div key={item.name} className="relative flex items-center shrink-0">
                  <Link
                    href={item.href}
                    aria-current={isActive ? "page" : undefined}
                    className={cn(
                      "relative px-2 lg:px-2.5 py-2 text-xs lg:text-sm transition-colors duration-300 whitespace-nowrap",
                      isActive ? "text-[#E5E7EB]" : "text-[#9CA3AF] hover:text-[#06B6D4]"
                    )}
                  >
                    <span className="text-[10px] text-[#EF4444] absolute top-0 left-1">
                      {index}
                    </span>
                    <span className="ml-2">{item.name}</span>

                    {isActive && (
                      <motion.div
                        layoutId="activeTab"
                        className="absolute bottom-0 left-0 right-0 h-0.5 bg-[#EF4444]"
                        style={{
                          boxShadow: "0px -2px 10px rgba(239, 68, 68, 0.8)",
                        }}
                        initial={false}
                        transition={{
                          type: "spring",
                          stiffness: 500,
                          damping: 30,
                        }}
                      />
                    )}
                  </Link>
                  {index < navItems.length - 1 && (
                    <span className="hidden xl:inline text-[#9CA3AF]">,</span>
                  )}
                </div>
              );
            })}
            <span className="hidden xl:inline text-[#9CA3AF] ml-1.5">];</span>
          </nav>

          {/* Mobile current-route indicator pill */}
          <div className="md:hidden shrink-0 flex items-center gap-2 font-mono text-xs text-[#9CA3AF] bg-[#0D0D0D]/90 border border-[#262626] px-3 py-1 rounded-full whitespace-nowrap">
            <span className="w-1.5 h-1.5 rounded-full bg-[#EF4444] animate-pulse" />
            <span>{pathname === "/" ? "~/home" : `~${pathname}`}</span>
          </div>
        </div>
      </header>

      {/* Floating Bottom Mobile Navigation Dock */}
      <nav
        aria-label="Mobile navigation"
        className="md:hidden fixed inset-x-4 bottom-[max(0.875rem,env(safe-area-inset-bottom))] z-50 pointer-events-none flex justify-center"
      >
        <div className="pointer-events-auto relative w-full max-w-sm rounded-full bg-[#09090B]/85 backdrop-blur-2xl border border-white/[0.12] shadow-[0_14px_40px_rgba(0,0,0,0.88),0_0_24px_rgba(239,68,68,0.14)] px-2 py-1.5">
          <div className="pointer-events-none absolute -top-px inset-x-8 h-px bg-gradient-to-r from-transparent via-[#EF4444]/60 to-transparent" />

          <div className="flex flex-nowrap items-center justify-between gap-1">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = isRouteActive(item.href);

              return (
                <Link
                  key={item.name}
                  href={item.href}
                  aria-current={isActive ? "page" : undefined}
                  className={cn(
                    "relative flex-1 min-w-0 flex flex-col items-center justify-center gap-1 py-1.5 px-2 rounded-full transition-colors duration-200 select-none active:scale-95",
                    isActive
                      ? "text-white"
                      : "text-[#9CA3AF] hover:text-[#E5E7EB]"
                  )}
                >
                  {isActive && (
                    <motion.span
                      layoutId="mobileFloatingPill"
                      className="absolute inset-0 rounded-full bg-[#EF4444]/18 border border-[#EF4444]/40 shadow-[0_0_16px_rgba(239,68,68,0.28)]"
                      initial={false}
                      transition={{
                        type: "spring",
                        stiffness: 460,
                        damping: 32,
                      }}
                    />
                  )}

                  <Icon
                    className={cn(
                      "relative z-10 w-[18px] h-[18px] transition-colors duration-200",
                      isActive ? "text-[#EF4444]" : "text-current"
                    )}
                    strokeWidth={isActive ? 2.25 : 1.75}
                  />

                  <span
                    className={cn(
                      "relative z-10 text-[10px] leading-none font-medium tracking-tight truncate max-w-full",
                      isActive ? "text-white font-semibold" : "text-[#9CA3AF]"
                    )}
                  >
                    {item.name}
                  </span>
                </Link>
              );
            })}
          </div>
        </div>
      </nav>
    </>
  );
}
