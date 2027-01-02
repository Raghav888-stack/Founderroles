"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  AnimatePresence,
  motion,
  useMotionValueEvent,
  useScroll,
} from "framer-motion";
import { ArrowUpRight, Moon, Sun } from "lucide-react";
import { DossierBrandMark } from "./DossierBrandMark";
import { useTheme } from "@/components/ThemeProvider";

interface DossierNavbarProps {
  onJoinCommunity: () => void;
}

const GLOBAL_NAV_LINKS = [
  { label: "Opportunities", href: "/opportunities", matchPrefix: "/opportunities" },
  { label: "Mentors", href: "/mentorship", matchPrefix: "/mentorship" },
  { label: "Competitions", href: "/competitions", matchPrefix: "/competitions" },
  { label: "Careers", href: "/careers", matchPrefix: "/careers" },
  { label: "Resources", href: "/resources", matchPrefix: "/resources" },
  { label: "About", href: "/about", matchPrefix: "/about" },
];

export function DossierNavbar({ onJoinCommunity }: DossierNavbarProps) {
  const pathname = usePathname();
  const { theme, toggleTheme, mounted } = useTheme();
  const { scrollY } = useScroll();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useMotionValueEvent(scrollY, "change", (latest) => {
    const next = latest > 16;
    setScrolled((prev) => (prev === next ? prev : next));
  });

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!mobileOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMobileOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [mobileOpen]);

  const isLinkActive = (matchPrefix: string | null) => {
    if (!matchPrefix || !pathname) return false;
    return pathname === matchPrefix || pathname.startsWith(`${matchPrefix}/`);
  };

  return (
    <>
      <header className="sticky top-3 z-50 mx-auto max-w-6xl px-3 sm:px-6 pointer-events-none">
        <div
          className={`pointer-events-auto flex h-[60px] items-center justify-between gap-3 rounded-full pl-3 pr-2.5 sm:pl-4 sm:pr-2.5 backdrop-blur-2xl ring-1 transition-[background-color,box-shadow,border-color] duration-300 ease-[cubic-bezier(0.32,0.72,0,1)] ${
            scrolled
              ? "bg-[#FFFFFF]/88 ring-[#0A0A0A]/12 dark:bg-[#141416]/88 dark:ring-white/14 island-elevated"
              : "bg-[#FFFFFF]/76 ring-[#0A0A0A]/8 dark:bg-[#141416]/74 dark:ring-white/10"
          }`}
        >
          {/* Left: Brand */}
          <Link
            href="/"
            className="shrink-0 rounded-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C25934]"
          >
            <DossierBrandMark size="sm" />
          </Link>

          {/* Center Nav */}
          <nav
            aria-label="Primary navigation"
            className="hidden lg:flex items-center gap-0.5"
          >
            {GLOBAL_NAV_LINKS.map((link) => {
              const active = isLinkActive(link.matchPrefix);
              return (
                <Link
                  key={link.label}
                  href={link.href}
                  className={`relative rounded-full px-3.5 py-2 text-[13px] font-medium transition-colors duration-150 whitespace-nowrap ${
                    active
                      ? "text-[#0A0A0A] font-semibold dark:text-[#F8F9FA]"
                      : "text-[#52525B] hover:text-[#0A0A0A] dark:text-[#A1A1AA] dark:hover:text-[#F8F9FA]"
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="island-nav-pill"
                      transition={{
                        type: "spring",
                        stiffness: 420,
                        damping: 34,
                      }}
                      className="absolute inset-0 rounded-full bg-[#0A0A0A]/[0.07] dark:bg-white/[0.11]"
                      aria-hidden="true"
                    />
                  )}
                  <span className="relative z-10">{link.label}</span>
                </Link>
              );
            })}
          </nav>

          {/* Right Controls */}
          <div className="flex items-center gap-1.5 shrink-0">
            <button
              type="button"
              onClick={toggleTheme}
              aria-label={
                mounted && theme === "dark"
                  ? "Switch to light mode"
                  : "Switch to dark mode"
              }
              title={
                mounted && theme === "dark"
                  ? "Switch to light mode"
                  : "Switch to dark mode"
              }
              className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-[#F8F9FA] text-[#0A0A0A] ring-1 ring-[#E4E4E7] hover:ring-[#0A0A0A] dark:bg-[#0A0A0A] dark:text-[#F8F9FA] dark:ring-[#27272A] dark:hover:ring-[#F8F9FA] active:scale-[0.94] transition-[color,box-shadow,transform] duration-150 cursor-pointer"
            >
              {mounted && theme === "dark" ? (
                <Sun className="h-4 w-4" />
              ) : (
                <Moon className="h-4 w-4" />
              )}
            </button>

            <button
              type="button"
              onClick={onJoinCommunity}
              className="hidden sm:inline-flex items-center gap-2 rounded-full bg-[#0A0A0A] pl-4 pr-1.5 py-1.5 text-[12.5px] font-semibold text-[#FFFFFF] hover:bg-[#1C1C1F] dark:bg-[#F8F9FA] dark:text-[#0A0A0A] dark:hover:bg-[#E4E4E7] active:scale-[0.97] transition-[background-color,transform] duration-150 cursor-pointer whitespace-nowrap"
            >
              <span>Join Community</span>
              <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[#C25934] text-[#FFFFFF]">
                <ArrowUpRight className="h-3.5 w-3.5" />
              </span>
            </button>

            {/* Morphing 2-line Hamburger to X */}
            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label="Toggle navigation menu"
              aria-expanded={mobileOpen}
              className="relative inline-flex lg:hidden h-9 w-9 items-center justify-center rounded-full bg-[#F8F9FA] text-[#0A0A0A] ring-1 ring-[#E4E4E7] hover:ring-[#0A0A0A] dark:bg-[#0A0A0A] dark:text-[#F8F9FA] dark:ring-[#27272A] dark:hover:ring-[#F8F9FA] active:scale-[0.94] transition-[box-shadow,transform] duration-150 cursor-pointer"
            >
              <span className="relative h-3 w-4" aria-hidden="true">
                <span
                  className={`absolute left-0 right-0 top-0 h-[1.75px] rounded-full bg-current transition-transform duration-300 ease-[cubic-bezier(0.32,0.72,0,1)] ${
                    mobileOpen ? "translate-y-[5px] rotate-45" : ""
                  }`}
                />
                <span
                  className={`absolute left-0 right-0 bottom-0 h-[1.75px] rounded-full bg-current transition-transform duration-300 ease-[cubic-bezier(0.32,0.72,0,1)] ${
                    mobileOpen ? "-translate-y-[5px] -rotate-45" : ""
                  }`}
                />
              </span>
            </button>
          </div>
        </div>
      </header>

      {/* Full-Screen Frosted Glass Mobile Overlay */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            key="mobile-fullscreen-overlay"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25, ease: [0.32, 0.72, 0, 1] }}
            className="lg:hidden fixed inset-0 z-40 flex flex-col justify-between bg-[#F8F9FA]/95 dark:bg-[#0A0A0A]/95 backdrop-blur-3xl pt-24 px-6 pb-10 overflow-y-auto"
          >
            <nav aria-label="Mobile navigation" className="space-y-1">
              {GLOBAL_NAV_LINKS.map((link, idx) => {
                const active = isLinkActive(link.matchPrefix);
                return (
                  <div key={link.label} className="overflow-hidden">
                    <motion.div
                      initial={{ y: 28, opacity: 0 }}
                      animate={{ y: 0, opacity: 1 }}
                      exit={{ y: 16, opacity: 0 }}
                      transition={{
                        duration: 0.35,
                        delay: idx * 0.055,
                        ease: [0.23, 1, 0.32, 1],
                      }}
                    >
                      <Link
                        href={link.href}
                        onClick={() => setMobileOpen(false)}
                        className={`flex items-center justify-between py-4 border-b border-[#E4E4E7] dark:border-[#27272A] font-display text-3xl font-bold tracking-[-0.03em] transition-colors duration-150 ${
                          active
                            ? "text-[#C25934]"
                            : "text-[#0A0A0A] hover:text-[#C25934] dark:text-[#F8F9FA] dark:hover:text-[#C25934]"
                        }`}
                      >
                        <span>{link.label}</span>
                        <ArrowUpRight className="h-6 w-6 opacity-50" />
                      </Link>
                    </motion.div>
                  </div>
                );
              })}
            </nav>

            <motion.div
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: 12, opacity: 0 }}
              transition={{
                duration: 0.35,
                delay: 0.32,
                ease: [0.23, 1, 0.32, 1],
              }}
              className="pt-8 space-y-4"
            >
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  onJoinCommunity();
                }}
                className="flex w-full items-center justify-between rounded-full bg-[#0A0A0A] pl-6 pr-2 py-2 text-sm font-semibold text-[#FFFFFF] dark:bg-[#F8F9FA] dark:text-[#0A0A0A] active:scale-[0.98] transition-transform duration-150 cursor-pointer whitespace-nowrap"
              >
                <span>Join Community</span>
                <span className="flex h-10 w-10 items-center justify-center rounded-full bg-[#C25934] text-[#FFFFFF]">
                  <ArrowUpRight className="h-4 w-4" />
                </span>
              </button>
              <p className="text-center font-mono text-[11px] uppercase tracking-[0.1em] text-[#52525B] dark:text-[#A1A1AA]">
                Discover. Learn. Become.
              </p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
