"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion } from "framer-motion";
import { Home, User, Code2, FolderGit2, FileText } from "lucide-react";
import { cn } from "@/lib/utils";

const navItems = [
  { name: "Home", href: "/", icon: Home },
  { name: "About", href: "/about", icon: User },
  { name: "Skills", href: "/skills", icon: Code2 },
  { name: "Projects", href: "/projects", icon: FolderGit2 },
  { name: "Resume", href: "/resume", icon: FileText },
];

const FLOATING_DOCK_CLASS =
  "rounded-full bg-black/95 backdrop-blur-2xl border border-white/[0.12] shadow-[0_14px_40px_rgba(0,0,0,0.95),0_0_26px_rgba(239,68,68,0.18)]";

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
          "sticky top-3 z-50 px-3 md:top-0 md:px-0 transition-all duration-300",
          isScrolled
            ? "md:bg-[#050505]/85 md:backdrop-blur-md md:border-b md:border-white/[0.06] md:py-4"
            : "md:bg-transparent md:py-6"
        )}
      >
        <div
          className={cn(
            "relative mx-auto max-w-md px-2 py-1.5 flex justify-between items-center md:max-w-none md:container md:rounded-none md:bg-transparent md:backdrop-blur-none md:border-0 md:shadow-none md:px-6 md:py-0",
            FLOATING_DOCK_CLASS
          )}
        >
          <div className="md:hidden pointer-events-none absolute -top-px inset-x-8 h-[1.5px] bg-gradient-to-r from-transparent via-[#EF4444]/85 to-transparent shadow-[0_0_12px_rgba(239,68,68,0.65)]" />

          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
          >
            <Link
              href="/"
              className="px-3.5 py-1.5 rounded-full bg-[#050505] border border-white/[0.12] hover:border-[#EF4444]/55 text-[13px] sm:text-base font-bold tracking-wide text-white flex items-center shrink-0 whitespace-nowrap transition-colors md:p-0 md:rounded-none md:bg-transparent md:border-0 md:text-xl md:tracking-normal md:text-[#E5E7EB] md:hover:opacity-90"
            >
              <span className="text-[#EF4444] mr-0.5">{"<"}</span>
              Aditya.Dev
              <span className="text-[#EF4444] ml-0.5">{"/>"}</span>
            </Link>
          </motion.div>

          {/* Desktop Navigation */}
          <nav aria-label="Primary navigation" className="hidden md:flex flex-nowrap items-center space-x-0.5 lg:space-x-1 font-mono whitespace-nowrap">
            <span className="text-xs lg:text-sm text-[#9CA3AF] mr-1 lg:mr-1.5">const nav = [</span>
            {navItems.map((item, index) => {
              const isActive = isRouteActive(item.href);
              return (
                <div key={item.name} className="relative flex items-center shrink-0">
                  <Link
                    href={item.href}
                    aria-current={isActive ? "page" : undefined}
                    className={cn(
                      "relative px-1.5 lg:px-2.5 py-2 text-xs lg:text-sm transition-colors duration-300 whitespace-nowrap",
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
                    <span className="text-xs lg:text-sm text-[#9CA3AF]">,</span>
                  )}
                </div>
              );
            })}
            <span className="text-xs lg:text-sm text-[#9CA3AF] ml-1 lg:ml-1.5">];</span>
          </nav>

          {/* Mobile current-route indicator pill */}
          <div className="md:hidden shrink-0 inline-flex items-center gap-2 text-[13px] font-semibold tracking-wider text-white bg-[#EF4444]/18 border border-[#EF4444]/45 shadow-[0_0_16px_rgba(239,68,68,0.28)] px-3.5 py-1.5 rounded-full whitespace-nowrap">
            <span className="w-2 h-2 rounded-full bg-[#EF4444] animate-pulse" />
            <span className="leading-none">
              <span className="text-[#EF4444] font-bold mr-[3px]">./</span>
              <span>{pathname === "/" ? "home" : pathname.slice(1)}</span>
            </span>
          </div>
        </div>
      </header>

      {/* Floating Bottom Mobile Navigation Dock */}
      <nav
        aria-label="Mobile navigation"
        className="md:hidden fixed inset-x-3 bottom-[max(0.875rem,env(safe-area-inset-bottom))] z-50 pointer-events-none flex justify-center"
      >
        <div
          className={cn(
            "pointer-events-auto relative w-full max-w-md px-1.5 py-1.5",
            FLOATING_DOCK_CLASS
          )}
        >
          <div className="pointer-events-none absolute -top-px inset-x-8 h-[1.5px] bg-gradient-to-r from-transparent via-[#EF4444]/85 to-transparent shadow-[0_0_12px_rgba(239,68,68,0.65)]" />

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
                    "relative flex-1 min-w-0 flex flex-col items-center justify-center gap-1 py-1.5 px-1 sm:px-2 rounded-full transition-colors duration-200 select-none active:scale-95",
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
