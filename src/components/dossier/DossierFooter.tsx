"use client";

import React from "react";
import Link from "next/link";
import { ArrowUpRight, Mail } from "lucide-react";
import { DossierBrandMark } from "./DossierBrandMark";

interface DossierFooterProps {
  onJoinWhatsApp: () => void;
}

const CENTER_LINKS = [
  { label: "Opportunities", href: "/opportunities" },
  { label: "Mentors", href: "/mentorship" },
  { label: "Competitions", href: "/competitions" },
  { label: "Resources", href: "/resources" },
  { label: "About", href: "/about" },
  { label: "Careers", href: "/#careers" },
];

export function DossierFooter({ onJoinWhatsApp }: DossierFooterProps) {
  return (
    <footer className="border-t border-[#E4E4E7] bg-white text-[#0A0A0A] dark:border-[#27272A] dark:bg-[#09090B] dark:text-[#F4F4F5] transition-colors duration-200">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 lg:gap-8">
          {/* Left: FR Logo + FounderRoles.in + Tagline */}
          <div className="md:col-span-4 space-y-4">
            <Link href="/" className="inline-block">
              <DossierBrandMark size="lg" tagline="Discover. Learn. Become." />
            </Link>
            <p className="text-sm leading-relaxed text-[#52525B] dark:text-[#A1A1AA] max-w-xs">
              India&apos;s curated startup career discovery &amp; operator
              community for ambitious students, freshers, and early-career
              builders (0–3 yrs).
            </p>
          </div>

          {/* Center Links */}
          <div className="md:col-span-3">
            <h3 className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[#52525B] dark:text-[#A1A1AA]">
              NAVIGATION
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm font-medium text-[#0A0A0A] dark:text-[#F4F4F5]">
              {CENTER_LINKS.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="hover:text-[#C25934] transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Right: Connect With Us */}
          <div className="md:col-span-5">
            <h3 className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[#52525B] dark:text-[#A1A1AA]">
              CONNECT WITH US
            </h3>
            <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              <a
                href="https://www.linkedin.com"
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center justify-between rounded-lg border border-[#E4E4E7] bg-[#F8F9FA] px-3.5 py-2.5 text-xs font-semibold text-[#0A0A0A] hover:border-[#0A0A0A] hover:bg-white dark:border-[#27272A] dark:bg-[#121215] dark:text-[#F4F4F5] dark:hover:border-[#F4F4F5] transition-all"
              >
                <span>LinkedIn Page</span>
                <ArrowUpRight className="h-3.5 w-3.5 text-[#52525B] group-hover:text-[#0A0A0A] dark:text-[#A1A1AA] dark:group-hover:text-white" />
              </a>

              <button
                type="button"
                onClick={onJoinWhatsApp}
                className="group flex items-center justify-between rounded-lg border border-[#E4E4E7] bg-[#F8F9FA] px-3.5 py-2.5 text-xs font-semibold text-[#0A0A0A] hover:border-[#0A0A0A] hover:bg-white dark:border-[#27272A] dark:bg-[#121215] dark:text-[#F4F4F5] dark:hover:border-[#F4F4F5] transition-all cursor-pointer"
              >
                <span>WhatsApp Community</span>
                <ArrowUpRight className="h-3.5 w-3.5 text-[#C25934]" />
              </button>

              <a
                href="https://www.instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center justify-between rounded-lg border border-[#E4E4E7] bg-[#F8F9FA] px-3.5 py-2.5 text-xs font-semibold text-[#0A0A0A] hover:border-[#0A0A0A] hover:bg-white dark:border-[#27272A] dark:bg-[#121215] dark:text-[#F4F4F5] dark:hover:border-[#F4F4F5] transition-all"
              >
                <span>Instagram</span>
                <ArrowUpRight className="h-3.5 w-3.5 text-[#52525B] group-hover:text-[#0A0A0A] dark:text-[#A1A1AA] dark:group-hover:text-white" />
              </a>

              <a
                href="https://x.com"
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center justify-between rounded-lg border border-[#E4E4E7] bg-[#F8F9FA] px-3.5 py-2.5 text-xs font-semibold text-[#0A0A0A] hover:border-[#0A0A0A] hover:bg-white dark:border-[#27272A] dark:bg-[#121215] dark:text-[#F4F4F5] dark:hover:border-[#F4F4F5] transition-all"
              >
                <span>X (Twitter)</span>
                <ArrowUpRight className="h-3.5 w-3.5 text-[#52525B] group-hover:text-[#0A0A0A] dark:text-[#A1A1AA] dark:group-hover:text-white" />
              </a>

              <a
                href="mailto:hello@founderroles.in"
                className="sm:col-span-2 group flex items-center justify-between rounded-lg border border-[#E4E4E7] bg-white px-3.5 py-2.5 text-xs font-semibold text-[#0A0A0A] hover:border-[#0A0A0A] dark:border-[#27272A] dark:bg-[#121215] dark:text-[#F4F4F5] dark:hover:border-[#F4F4F5] transition-all"
              >
                <span className="inline-flex items-center gap-2">
                  <Mail className="h-3.5 w-3.5 text-[#52525B] dark:text-[#A1A1AA]" />
                  <span>hello@founderroles.in</span>
                </span>
                <ArrowUpRight className="h-3.5 w-3.5 text-[#52525B] group-hover:text-[#0A0A0A] dark:text-[#A1A1AA] dark:group-hover:text-white" />
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Architectural Bar */}
        <div className="mt-14 pt-6 border-t border-[#E4E4E7] dark:border-[#27272A] flex flex-col sm:flex-row items-center justify-between gap-3 font-mono text-[11px] uppercase tracking-[0.08em] text-[#52525B] dark:text-[#A1A1AA]">
          <p>
            © {new Date().getFullYear()} FOUNDERROLES.IN · DISCOVER. LEARN.
            BECOME.
          </p>
          <p>BUILT FOR INDIA&apos;S EARLY-CAREER OPERATORS</p>
        </div>
      </div>
    </footer>
  );
}
