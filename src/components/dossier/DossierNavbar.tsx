"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowUpRight, Menu, Moon, Sun, X } from "lucide-react";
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
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const isLinkActive = (matchPrefix: string | null) => {
    if (!matchPrefix || !pathname) return false;
    return pathname === matchPrefix || pathname.startsWith(`${matchPrefix}/`);
  };

  return (
    <header
      className={`sticky top-0 z-50 border-b border-[#E4E4E7] dark:border-[#27272A] transition-colors duration-200 ${
        scrolled
          ? "bg-[#FFFFFF]/92 dark:bg-[#09090B]/92 backdrop-blur-md"
          : "bg-[#F8F9FA]/90 dark:bg-[#09090B]/88 backdrop-blur-md"
      }`}
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-[68px] items-center justify-between gap-4">
          {/* Left: Circular FR Logo + FounderRoles.in */}
          <Link
            href="/"
            className="shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0A0A0A] dark:focus-visible:ring-[#F4F4F5] rounded-full"
          >
            <DossierBrandMark size="md" />
          </Link>

          {/* Center Links */}
          <nav
            aria-label="Primary navigation"
            className="hidden lg:flex items-center gap-1"
          >
            {GLOBAL_NAV_LINKS.map((link) => {
              const active = isLinkActive(link.matchPrefix);
              return (
                <Link
                  key={link.label}
                  href={link.href}
                  className={`rounded-md px-3.5 py-2 text-[13.5px] font-medium transition-colors whitespace-nowrap ${
                    active
                      ? "bg-[#0A0A0A]/[0.07] text-[#0A0A0A] font-semibold dark:bg-white/[0.1] dark:text-white"
                      : "text-[#52525B] hover:bg-[#0A0A0A]/[0.04] hover:text-[#0A0A0A] dark:text-[#A1A1AA] dark:hover:bg-white/[0.06] dark:hover:text-[#F4F4F5]"
                  }`}
                >
                  {link.label}
                </Link>
              );
            })}
          </nav>

          {/* Right: Persistent Dark Mode Toggle + Join Community CTA */}
          <div className="flex items-center gap-2 shrink-0">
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
              className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[#E4E4E7] bg-white text-[#0A0A0A] hover:border-[#0A0A0A] dark:border-[#27272A] dark:bg-[#121215] dark:text-[#F4F4F5] dark:hover:border-[#F4F4F5] transition-colors cursor-pointer"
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
              className="hidden sm:inline-flex items-center gap-1.5 rounded-lg bg-[#0A0A0A] px-4 py-2.5 text-[13px] font-semibold text-white hover:bg-[#27272A] dark:bg-[#F4F4F5] dark:text-[#09090B] dark:hover:bg-white active:scale-[0.98] transition-all cursor-pointer whitespace-nowrap"
            >
              <span>Join Community</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </button>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label="Toggle navigation menu"
              aria-expanded={mobileOpen}
              className="inline-flex lg:hidden h-9 w-9 items-center justify-center rounded-lg border border-[#E4E4E7] bg-white text-[#0A0A0A] hover:border-[#0A0A0A] dark:border-[#27272A] dark:bg-[#121215] dark:text-[#F4F4F5] dark:hover:border-[#F4F4F5] cursor-pointer transition-colors"
            >
              {mobileOpen ? (
                <X className="h-4 w-4" />
              ) : (
                <Menu className="h-4 w-4" />
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="lg:hidden border-t border-[#E4E4E7] bg-white dark:border-[#27272A] dark:bg-[#09090B]">
          <div className="mx-auto max-w-7xl px-4 py-4 space-y-1">
            {GLOBAL_NAV_LINKS.map((link) => {
              const active = isLinkActive(link.matchPrefix);
              return (
                <Link
                  key={link.label}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className={`block rounded-lg px-3.5 py-2.5 text-sm font-medium transition-colors ${
                    active
                      ? "bg-[#0A0A0A]/[0.07] text-[#0A0A0A] font-semibold dark:bg-white/[0.1] dark:text-white"
                      : "text-[#0A0A0A] hover:bg-[#F8F9FA] dark:text-[#F4F4F5] dark:hover:bg-[#121215]"
                  }`}
                >
                  {link.label}
                </Link>
              );
            })}
            <div className="pt-3 mt-2 border-t border-[#E4E4E7] dark:border-[#27272A]">
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  onJoinCommunity();
                }}
                className="w-full inline-flex items-center justify-center gap-1.5 rounded-lg bg-[#0A0A0A] px-4 py-3 text-sm font-semibold text-white hover:bg-[#27272A] dark:bg-[#F4F4F5] dark:text-[#09090B] dark:hover:bg-white transition-colors cursor-pointer"
              >
                <span>Join Community</span>
                <ArrowUpRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
