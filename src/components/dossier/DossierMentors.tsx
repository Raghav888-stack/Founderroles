"use client";

import React from "react";
import Link from "next/link";
import { ArrowUpRight, Quote } from "lucide-react";

interface UnifiedMentorCard {
  id: string;
  targetRole: string;
  initials: string;
  name: string;
  role: string;
  expTag: string;
  quote: string;
}

const UNIFIED_MENTOR_CARDS: UnifiedMentorCard[] = [
  {
    id: "chief-of-staff",
    targetRole: "Chief of Staff",
    initials: "AK",
    name: "Aarav K.",
    role: "Chief of Staff @ Peak XV-backed Startup",
    expTag: "6 YRS · DEMO PROFILE",
    quote:
      "Great early-stage teams rarely hire off standard resumes. We look for proof of work, crisp memos, and clear first-principles thinking.",
  },
  {
    id: "growth-gtm",
    targetRole: "Growth & GTM",
    initials: "MR",
    name: "Meera R.",
    role: "Head of Growth @ Series A Fintech",
    expTag: "5 YRS · DEMO PROFILE",
    quote:
      "One sharp teardown of our onboarding funnel tells me more about a candidate's growth intuition than ten generic cover letters ever could.",
  },
  {
    id: "product",
    targetRole: "Product",
    initials: "KS",
    name: "Kabir S.",
    role: "Founding PMM @ AI DevTools Startup",
    expTag: "4 YRS · DEMO PROFILE",
    quote:
      "You don't need a fancy title to break into product marketing—rewrite a startup's positioning, talk to five users, and show your craft.",
  },
  {
    id: "strategy-ops",
    targetRole: "Strategy & Ops",
    initials: "AV",
    name: "Ananya V.",
    role: "Strategy & Ops Lead @ Scaling Commerce",
    expTag: "7 YRS · DEMO PROFILE",
    quote:
      "The steepest early-career growth happens when you sit close to real unit economics and own operational bottlenecks end-to-end.",
  },
];

export function DossierMentors() {
  return (
    <section
      id="mentors-preview"
      className="bg-white dark:bg-[#09090B] py-20 sm:py-28 border-b border-[#E4E4E7] dark:border-[#27272A] transition-colors duration-200"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div className="max-w-2xl">
            <p className="font-mono text-xs font-semibold uppercase tracking-[0.14em] text-[#C25934]">
              02 / MENTORSHIP
            </p>
            <h2 className="mt-3 font-display text-3xl sm:text-4xl lg:text-[44px] font-bold leading-[1.08] tracking-[-0.035em] text-[#0A0A0A] dark:text-white">
              Connect with operators who&apos;ve been there.
            </h2>
          </div>

          <Link
            href="/mentorship"
            className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold uppercase tracking-[0.08em] text-[#0A0A0A] dark:text-[#F4F4F5] hover:text-[#C25934] transition-colors"
          >
            <span>JOIN MENTOR WAITLIST</span>
            <ArrowUpRight className="h-3.5 w-3.5" />
          </Link>
        </div>

        {/* UNIFIED MENTOR PROFILE + TESTIMONIAL CARD GRID */}
        <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {UNIFIED_MENTOR_CARDS.map((mentor) => (
            <article
              key={mentor.id}
              className="group flex flex-col justify-between rounded-xl border border-[#E4E4E7] bg-[#F8F9FA] p-5 sm:p-6 hover:border-[#0A0A0A] hover:bg-white dark:border-[#27272A] dark:bg-[#121215] dark:hover:border-[#F4F4F5] transition-all duration-200"
            >
              <div>
                {/* 1. Header: Monochrome Initials Badge + Name + Role & Company */}
                <div className="flex items-start justify-between gap-2.5">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg border border-[#E4E4E7] bg-[#0A0A0A] font-display text-sm font-bold text-white dark:border-[#27272A] dark:bg-[#F4F4F5] dark:text-[#09090B]">
                    {mentor.initials}
                  </div>
                  <span className="font-mono text-[9.5px] font-medium uppercase tracking-[0.08em] text-[#52525B] dark:text-[#A1A1AA] rounded border border-[#E4E4E7] bg-white dark:border-[#27272A] dark:bg-[#09090B] px-2 py-0.5">
                    {mentor.expTag}
                  </span>
                </div>

                <div className="mt-4">
                  <h3 className="font-display text-lg font-bold text-[#0A0A0A] dark:text-white">
                    {mentor.name}
                  </h3>
                  <p className="mt-0.5 text-[13px] font-medium leading-snug text-[#52525B] dark:text-[#A1A1AA]">
                    {mentor.role}
                  </p>
                </div>

                {/* 2. Merged Testimonial Quote directly inside card */}
                <div className="mt-5 pt-4 border-t border-[#E4E4E7]/80 dark:border-[#27272A]">
                  <Quote className="h-3.5 w-3.5 text-[#C25934] mb-2" />
                  <p className="text-[13.5px] leading-[1.68] text-[#0A0A0A] dark:text-[#F4F4F5]">
                    &ldquo;{mentor.quote}&rdquo;
                  </p>
                </div>
              </div>

              {/* 3. Card Footer Action -> Directly connects to /mentorship with track preselected */}
              <div className="mt-6 pt-4 border-t border-[#E4E4E7] dark:border-[#27272A]">
                <Link
                  href={`/mentorship?role=${encodeURIComponent(
                    mentor.targetRole
                  )}`}
                  className="inline-flex w-full items-center justify-between font-mono text-[11px] font-semibold uppercase tracking-[0.08em] text-[#0A0A0A] dark:text-[#F4F4F5] group-hover:text-[#C25934] transition-colors"
                >
                  <span>CONNECT WITH MENTOR</span>
                  <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </Link>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
