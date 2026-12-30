"use client";

import React from "react";
import { ArrowUpRight } from "lucide-react";

interface DossierCareersProps {
  onCheckJobDescription: () => void;
  onApplyNow: () => void;
}

const ROLE_HIGHLIGHTS = [
  {
    tag: "ACCESS",
    text: "Direct line to founders, VCs & operator AMAs",
  },
  {
    tag: "LEADERSHIP",
    text: "Host teardown sprints & case rooms on your campus",
  },
  {
    tag: "PRIORITY",
    text: "First-look curated role drops & operator mentorship",
  },
];

export function DossierCareers({
  onCheckJobDescription,
  onApplyNow,
}: DossierCareersProps) {
  return (
    <section
      id="careers"
      className="bg-white dark:bg-[#09090B] py-20 sm:py-28 border-b border-[#E4E4E7] dark:border-[#27272A] transition-colors duration-200"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Label */}
        <p className="font-mono text-xs font-semibold uppercase tracking-[0.14em] text-[#C25934]">
          04 / CAREERS AT FOUNDERROLES.IN
        </p>

        {/* Single Clean, Wide Architectural Feature Card */}
        <div className="relative mt-5 overflow-hidden rounded-2xl border border-[#E4E4E7] bg-[#F8F9FA] dark:border-[#27272A] dark:bg-[#121215] bg-dossier-dots p-7 sm:p-10 lg:p-12">
          <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(135deg,rgba(255,255,255,0.92)_0%,rgba(248,249,250,0.88)_65%,rgba(248,249,250,0.75)_100%)] dark:bg-[linear-gradient(135deg,rgba(18,18,21,0.94)_0%,rgba(18,18,21,0.88)_65%,rgba(9,9,11,0.82)_100%)]" />

          <div className="relative grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            {/* Left Copy + CTAs */}
            <div className="lg:col-span-7">
              {/* Restrained Terracotta NOW HIRING Pill */}
              <span className="inline-flex items-center gap-2 rounded-full border border-[#E4E4E7] bg-white dark:border-[#27272A] dark:bg-[#09090B] px-3.5 py-1 font-mono text-[10.5px] font-semibold uppercase tracking-[0.14em] text-[#0A0A0A] dark:text-[#F4F4F5]">
                <span className="relative flex h-1.5 w-1.5">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#C25934] opacity-75" />
                  <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-[#C25934]" />
                </span>
                NOW HIRING
              </span>

              <h2 className="mt-5 font-display text-3xl sm:text-4xl lg:text-[44px] font-bold leading-[1.08] tracking-[-0.035em] text-[#0A0A0A] dark:text-white">
                Become a part of FounderRoles.in.
              </h2>

              <p className="mt-4 text-base sm:text-[17px] leading-[1.7] text-[#52525B] dark:text-[#A1A1AA] max-w-2xl">
                <strong className="font-semibold text-[#0A0A0A] dark:text-white">
                  We&apos;re hiring Campus Ambassadors.
                </strong>{" "}
                Lead the startup operator movement at your college. Work
                directly with our founding team and unlock exclusive founder
                access.
              </p>

              {/* Action Row */}
              <div className="mt-8 flex flex-wrap items-center gap-4">
                <button
                  type="button"
                  onClick={onCheckJobDescription}
                  className="group inline-flex items-center gap-2 rounded-lg bg-[#0A0A0A] px-6 py-3.5 text-sm font-semibold text-white hover:bg-[#27272A] dark:bg-[#F4F4F5] dark:text-[#09090B] dark:hover:bg-white active:scale-[0.98] transition-all cursor-pointer"
                >
                  <span>Check Job Description</span>
                  <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </button>

                <button
                  type="button"
                  onClick={onApplyNow}
                  className="group inline-flex items-center gap-1.5 rounded-lg border border-[#E4E4E7] bg-white px-5 py-3.5 text-sm font-semibold text-[#0A0A0A] hover:border-[#0A0A0A] dark:border-[#27272A] dark:bg-[#09090B] dark:text-[#F4F4F5] dark:hover:border-[#F4F4F5] transition-all cursor-pointer"
                >
                  <span>Apply Now</span>
                  <ArrowUpRight className="h-4 w-4 text-[#C25934] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </button>
              </div>
            </div>

            {/* Right Role Snapshot / Highlights Stack */}
            <div className="lg:col-span-5 space-y-3">
              <div className="flex items-center justify-between font-mono text-[10.5px] uppercase tracking-[0.12em] text-[#52525B] dark:text-[#A1A1AA] px-1">
                <span>ROLE SNAPSHOT</span>
                <span className="text-[#0A0A0A] dark:text-[#F4F4F5]">
                  CAMPUS CHAPTER LEAD
                </span>
              </div>

              {ROLE_HIGHLIGHTS.map((item) => (
                <div
                  key={item.tag}
                  className="flex items-start gap-3.5 rounded-xl border border-[#E4E4E7] bg-white dark:border-[#27272A] dark:bg-[#09090B] p-4 hover:border-[#0A0A0A] dark:hover:border-[#F4F4F5] transition-colors"
                >
                  <span className="shrink-0 rounded border border-[#E4E4E7] bg-[#F8F9FA] dark:border-[#27272A] dark:bg-[#121215] px-2 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-[0.1em] text-[#C25934] mt-0.5">
                    {item.tag}
                  </span>
                  <p className="text-sm leading-relaxed text-[#0A0A0A] dark:text-[#F4F4F5]">
                    {item.text}
                  </p>
                </div>
              ))}

              <p className="pt-1 px-1 font-mono text-[10.5px] uppercase tracking-[0.08em] text-[#52525B] dark:text-[#A1A1AA]">
                OPEN TO UNDERGRAD &amp; POSTGRAD BUILDERS ACROSS INDIA
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
