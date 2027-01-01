"use client";

import React, { useMemo, useState } from "react";
import {
  ArrowUpRight,
  Building2,
  CalendarClock,
  GraduationCap,
  Trophy,
} from "lucide-react";

export interface CompetitionItem {
  id: string;
  title: string;
  organizer: string;
  deadline: string;
  prizePool: string;
  eligibility: string;
  type: string;
  summary: string;
  registerUrl: string;
}

interface CompetitionsBoardProps {
  competitions: CompetitionItem[];
}

export function CompetitionsBoard({ competitions }: CompetitionsBoardProps) {
  const [selectedType, setSelectedType] = useState<string>("All");

  const types = useMemo(() => {
    const unique = Array.from(new Set(competitions.map((c) => c.type)));
    return ["All", ...unique];
  }, [competitions]);

  const visibleCompetitions = useMemo(() => {
    if (selectedType === "All") return competitions;
    return competitions.filter((c) => c.type === selectedType);
  }, [competitions, selectedType]);

  return (
    <>
      {/* ARCHITECTURAL HEADER */}
      <section className="relative overflow-hidden bg-[#F8F9FA] dark:bg-[#09090B] bg-dossier-dots pt-14 pb-12 sm:pt-20 sm:pb-14 border-b border-[#E4E4E7] dark:border-[#27272A] transition-colors duration-200">
        <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,rgba(248,249,250,0.85)_0%,rgba(248,249,250,0.72)_50%,rgba(248,249,250,0.94)_100%)] dark:bg-[linear-gradient(180deg,rgba(9,9,11,0.85)_0%,rgba(9,9,11,0.72)_50%,rgba(9,9,11,0.94)_100%)]" />

        <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div className="max-w-2xl">
              <div className="inline-flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-[0.14em] text-[#C25934]">
                <span className="h-1.5 w-1.5 rounded-full bg-[#C25934]" />
                <span>03 / COMPETITIONS</span>
              </div>

              <h1 className="mt-3 font-display text-3xl sm:text-5xl font-bold leading-[1.06] tracking-[-0.035em] text-[#0A0A0A] dark:text-white">
                Case &amp; business competitions worth winning.
              </h1>

              <p className="mt-4 text-base sm:text-[17px] leading-[1.68] text-[#52525B] dark:text-[#A1A1AA]">
                Sharpen your startup judgment on live GTM, strategy, and product
                prompts—and turn high-signal submissions into interviews and
                PPIs.
              </p>
            </div>

            <div className="flex flex-wrap gap-2">
              {types.map((t) => {
                const active = selectedType === t;
                return (
                  <button
                    key={t}
                    type="button"
                    onClick={() => setSelectedType(t)}
                    className={`rounded-lg border px-3.5 py-2 font-mono text-[11px] font-semibold uppercase tracking-[0.06em] transition-all cursor-pointer ${
                      active
                        ? "border-[#0A0A0A] bg-[#0A0A0A] text-white dark:border-[#F4F4F5] dark:bg-[#F4F4F5] dark:text-[#09090B]"
                        : "border-[#E4E4E7] bg-white text-[#52525B] hover:border-[#0A0A0A] hover:text-[#0A0A0A] dark:border-[#27272A] dark:bg-[#121215] dark:text-[#A1A1AA] dark:hover:border-[#F4F4F5] dark:hover:text-[#F4F4F5]"
                    }`}
                  >
                    {t}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* COMPETITIONS CARDS */}
      <section className="bg-[#F8F9FA] dark:bg-[#09090B] py-12 sm:py-16 min-h-[52vh] transition-colors duration-200">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
            {visibleCompetitions.map((comp) => (
              <article
                key={comp.id}
                className="group flex flex-col justify-between rounded-xl border border-[#E4E4E7] bg-white p-6 hover:border-[#0A0A0A] dark:border-[#27272A] dark:bg-[#121215] dark:hover:border-[#F4F4F5] transition-all duration-200"
              >
                <div>
                  {/* Type Badge & Deadline */}
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1.5 rounded border border-[#E4E4E7] bg-[#F8F9FA] dark:border-[#27272A] dark:bg-[#09090B] px-2.5 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-[0.08em] text-[#0A0A0A] dark:text-[#F4F4F5]">
                      <span className="h-1.5 w-1.5 rounded-full bg-[#C25934]" />
                      {comp.type}
                    </span>
                    <span className="inline-flex items-center gap-1 font-mono text-[11px] font-medium text-[#52525B] dark:text-[#A1A1AA]">
                      <CalendarClock className="h-3.5 w-3.5 text-[#C25934]" />
                      {comp.deadline}
                    </span>
                  </div>

                  {/* Title & Organizer */}
                  <h2 className="mt-4 font-display text-xl font-bold leading-snug text-[#0A0A0A] dark:text-white">
                    {comp.title}
                  </h2>

                  <p className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-[#52525B] dark:text-[#A1A1AA]">
                    <Building2 className="h-3.5 w-3.5 shrink-0" />
                    <span>{comp.organizer}</span>
                  </p>

                  <p className="mt-3.5 text-sm leading-relaxed text-[#52525B] dark:text-[#A1A1AA]">
                    {comp.summary}
                  </p>

                  {/* Prize Pool & Eligibility */}
                  <div className="mt-5 space-y-2.5 rounded-lg border border-[#E4E4E7] bg-[#F8F9FA] dark:border-[#27272A] dark:bg-[#09090B] p-3.5 font-mono text-xs">
                    <div className="flex items-start gap-2 text-[#0A0A0A] dark:text-white font-semibold">
                      <Trophy className="h-3.5 w-3.5 shrink-0 text-[#C25934] mt-0.5" />
                      <span>{comp.prizePool}</span>
                    </div>
                    <div className="flex items-start gap-2 text-[#52525B] dark:text-[#A1A1AA]">
                      <GraduationCap className="h-3.5 w-3.5 shrink-0 mt-0.5" />
                      <span>{comp.eligibility}</span>
                    </div>
                  </div>
                </div>

                {/* CTA */}
                <div className="mt-6 pt-4 border-t border-[#E4E4E7] dark:border-[#27272A]">
                  <a
                    href={comp.registerUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full inline-flex items-center justify-center gap-1.5 rounded-lg bg-[#0A0A0A] px-4 py-2.5 text-xs font-semibold text-white hover:bg-[#27272A] dark:bg-[#F4F4F5] dark:text-[#09090B] dark:hover:bg-white transition-colors"
                  >
                    <span>Register / View Details</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
