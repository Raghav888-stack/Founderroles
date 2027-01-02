"use client";

import React from "react";
import Link from "next/link";
import { ArrowUpRight, Mail } from "lucide-react";
import { DossierBrandMark } from "./DossierBrandMark";

interface DossierFooterProps {
  onJoinWhatsApp: () => void;
}

const FOOTER_LINKS = [
  { label: "Opportunities", href: "/opportunities" },
  { label: "Career Tracks", href: "/career-paths" },
  { label: "Mentors", href: "/mentorship" },
  { label: "Competitions", href: "/competitions" },
  { label: "Careers", href: "/careers" },
  { label: "Resources", href: "/resources" },
  { label: "About", href: "/about" },
];

export function DossierFooter({ onJoinWhatsApp }: DossierFooterProps) {
  return (
    <footer className="border-t border-[#E4E4E7] bg-[#FFFFFF] text-[#0A0A0A] dark:border-[#27272A] dark:bg-[#0A0A0A] dark:text-[#F8F9FA] transition-colors duration-200">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-14 sm:py-16">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 lg:gap-8">
          {/* Brand column */}
          <div className="md:col-span-4 space-y-4">
            <Link href="/" className="inline-block">
              <DossierBrandMark size="lg" tagline="Discover. Learn. Become." />
            </Link>
            <p className="text-sm leading-relaxed text-[#52525B] dark:text-[#A1A1AA] max-w-xs">
              Curated early-career startup mandates and operator community for
              ambitious students, freshers, and builders across India.
            </p>
          </div>

          {/* Navigation column */}
          <div className="md:col-span-3">
            <h3 className="font-mono text-[11px] font-semibold uppercase tracking-[0.12em] text-[#52525B] dark:text-[#A1A1AA]">
              Explore
            </h3>
            <ul className="mt-4 grid grid-cols-2 md:grid-cols-1 gap-2.5 text-sm font-medium text-[#0A0A0A] dark:text-[#F8F9FA]">
              {FOOTER_LINKS.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="hover:text-[#C25934] transition-colors duration-150"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Connect column */}
          <div className="md:col-span-5">
            <h3 className="font-mono text-[11px] font-semibold uppercase tracking-[0.12em] text-[#52525B] dark:text-[#A1A1AA]">
              Connect
            </h3>
            <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              <a
                href="https://www.linkedin.com"
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center justify-between rounded-xl border border-[#E4E4E7] bg-[#F8F9FA] px-4 py-3 text-xs font-semibold text-[#0A0A0A] hover:border-[#0A0A0A] hover:bg-[#FFFFFF] dark:border-[#27272A] dark:bg-[#141416] dark:text-[#F8F9FA] dark:hover:border-[#F8F9FA] active:scale-[0.98] transition-[background-color,border-color,transform] duration-150 whitespace-nowrap"
              >
                <span>LinkedIn</span>
                <ArrowUpRight className="h-3.5 w-3.5 text-[#52525B] group-hover:text-[#0A0A0A] dark:text-[#A1A1AA] dark:group-hover:text-[#F8F9FA] transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>

              <button
                type="button"
                onClick={onJoinWhatsApp}
                className="group flex items-center justify-between rounded-xl border border-[#E4E4E7] bg-[#F8F9FA] px-4 py-3 text-xs font-semibold text-[#0A0A0A] hover:border-[#0A0A0A] hover:bg-[#FFFFFF] dark:border-[#27272A] dark:bg-[#141416] dark:text-[#F8F9FA] dark:hover:border-[#F8F9FA] active:scale-[0.98] transition-[background-color,border-color,transform] duration-150 cursor-pointer whitespace-nowrap"
              >
                <span>Join Community</span>
                <ArrowUpRight className="h-3.5 w-3.5 text-[#C25934] transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </button>

              <a
                href="https://www.instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center justify-between rounded-xl border border-[#E4E4E7] bg-[#F8F9FA] px-4 py-3 text-xs font-semibold text-[#0A0A0A] hover:border-[#0A0A0A] hover:bg-[#FFFFFF] dark:border-[#27272A] dark:bg-[#141416] dark:text-[#F8F9FA] dark:hover:border-[#F8F9FA] active:scale-[0.98] transition-[background-color,border-color,transform] duration-150 whitespace-nowrap"
              >
                <span>Instagram</span>
                <ArrowUpRight className="h-3.5 w-3.5 text-[#52525B] group-hover:text-[#0A0A0A] dark:text-[#A1A1AA] dark:group-hover:text-[#F8F9FA] transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>

              <a
                href="https://x.com"
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center justify-between rounded-xl border border-[#E4E4E7] bg-[#F8F9FA] px-4 py-3 text-xs font-semibold text-[#0A0A0A] hover:border-[#0A0A0A] hover:bg-[#FFFFFF] dark:border-[#27272A] dark:bg-[#141416] dark:text-[#F8F9FA] dark:hover:border-[#F8F9FA] active:scale-[0.98] transition-[background-color,border-color,transform] duration-150 whitespace-nowrap"
              >
                <span>X (Twitter)</span>
                <ArrowUpRight className="h-3.5 w-3.5 text-[#52525B] group-hover:text-[#0A0A0A] dark:text-[#A1A1AA] dark:group-hover:text-[#F8F9FA] transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>

              <a
                href="mailto:hello@founderroles.in"
                className="sm:col-span-2 group flex items-center justify-between rounded-xl border border-[#E4E4E7] bg-[#FFFFFF] px-4 py-3 text-xs font-semibold text-[#0A0A0A] hover:border-[#0A0A0A] dark:border-[#27272A] dark:bg-[#141416] dark:text-[#F8F9FA] dark:hover:border-[#F8F9FA] active:scale-[0.99] transition-[border-color,transform] duration-150 whitespace-nowrap"
              >
                <span className="inline-flex items-center gap-2">
                  <Mail className="h-3.5 w-3.5 text-[#52525B] dark:text-[#A1A1AA]" />
                  <span>hello@founderroles.in</span>
                </span>
                <ArrowUpRight className="h-3.5 w-3.5 text-[#52525B] group-hover:text-[#0A0A0A] dark:text-[#A1A1AA] dark:group-hover:text-[#F8F9FA] transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-12 pt-6 border-t border-[#E4E4E7] dark:border-[#27272A] flex flex-col sm:flex-row items-center justify-between gap-2 font-mono text-[11px] uppercase tracking-[0.08em] text-[#52525B] dark:text-[#A1A1AA]">
          <p>© {new Date().getFullYear()} FounderRoles.in. Discover. Learn. Become.</p>
          <p>Built for India&apos;s early-career operators</p>
        </div>
      </div>
    </footer>
  );
}
