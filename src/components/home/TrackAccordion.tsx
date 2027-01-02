"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Plus, Quote } from "lucide-react";
import { CAREER_PATHS_DATA } from "@/data/career-paths";

interface OperatorPerspective {
  quote: string;
  name: string;
  role: string;
  mentorTrackParam: string;
}

const FEATURED_SLUGS = [
  "founders-office",
  "chief-of-staff",
  "growth-gtm",
  "strategy-operations",
] as const;

const OPERATOR_NOTES: Record<string, OperatorPerspective> = {
  "founders-office": {
    quote:
      "Early-stage founders rarely hire off polished resumes. One clear memo solving a real onboarding or pipeline problem opens more doors than ten cold applications.",
    name: "Aarav Kulkarni",
    role: "Founder's Office Lead, Series A SaaS",
    mentorTrackParam: "Founder's Office",
  },
  "chief-of-staff": {
    quote:
      "The best early-career Chief of Staff candidates protect executive focus, write crisp board updates, and close open loops before anyone has to ask twice.",
    name: "Rhea Nair",
    role: "Chief of Staff, Venture-Backed Fintech",
    mentorTrackParam: "Chief of Staff",
  },
  "growth-gtm": {
    quote:
      "Show your growth intuition before the interview. Tear down an activation flow, identify one lever, and map how you would test it inside a two-week sprint.",
    name: "Meera Rao",
    role: "Head of Growth, B2B Software",
    mentorTrackParam: "Growth & GTM",
  },
  "strategy-operations": {
    quote:
      "The steepest learning curve sits close to real unit economics. Own one messy operational bottleneck end-to-end and document how you moved the number.",
    name: "Ananya Verma",
    role: "Strategy & Ops Lead, Consumer Commerce",
    mentorTrackParam: "Strategy & Ops",
  },
};

export function TrackAccordion() {
  const tracks = useMemo(
    () =>
      FEATURED_SLUGS.map((slug) =>
        CAREER_PATHS_DATA.find((path) => path.slug === slug)
      ).filter((item): item is NonNullable<typeof item> => Boolean(item)),
    []
  );

  const [activeSlug, setActiveSlug] = useState<string>(
    tracks[0]?.slug ?? "founders-office"
  );

  if (tracks.length === 0) return null;

  return (
    <section
      id="tracks"
      className="bg-[#FFFFFF] dark:bg-[#0A0A0A] border-b border-[#E4E4E7] dark:border-[#27272A] py-24 sm:py-32 transition-colors duration-200"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold leading-[1.06] tracking-[-0.035em] text-[#0A0A0A] dark:text-[#F8F9FA]">
            Unconventional career tracks
          </h2>
          <p className="mt-3 text-sm sm:text-base leading-relaxed text-[#52525B] dark:text-[#A1A1AA]">
            Hover or select a track to explore what operators own, required
            skills, and mentor guidance.
          </p>
        </div>

        {/* Desktop: Horizontal Expanding Accordion */}
        <div className="mt-12 hidden lg:flex h-[480px] gap-3">
          {tracks.map((track) => {
            const isActive = track.slug === activeSlug;
            const note =
              OPERATOR_NOTES[track.slug] ?? OPERATOR_NOTES["founders-office"];

            return (
              <div
                key={track.slug}
                role="button"
                tabIndex={0}
                aria-expanded={isActive}
                onMouseEnter={() => setActiveSlug(track.slug)}
                onClick={() => setActiveSlug(track.slug)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    setActiveSlug(track.slug);
                  }
                }}
                className={`double-bezel cursor-pointer overflow-hidden transition-[flex-grow,opacity] duration-700 ease-[cubic-bezier(0.32,0.72,0,1)] ${
                  isActive ? "flex-[3.6]" : "flex-1 hover:opacity-95"
                }`}
              >
                <div
                  className={`double-bezel-inner relative h-full w-full overflow-hidden transition-colors duration-500 ${
                    isActive
                      ? "bg-[#FFFFFF] dark:bg-[#141416]"
                      : "bg-[#F8F9FA] dark:bg-[#111113]"
                  }`}
                >
                  {isActive ? (
                    <motion.div
                      key={`expanded-${track.slug}`}
                      initial={{ opacity: 0, y: 12 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{
                        duration: 0.35,
                        delay: 0.08,
                        ease: [0.23, 1, 0.32, 1],
                      }}
                      className="flex h-full flex-col justify-between p-8"
                    >
                      <div>
                        <div className="flex items-center justify-between gap-3">
                          <span className="rounded-full border border-[#E4E4E7] bg-[#F8F9FA] dark:border-[#27272A] dark:bg-[#0A0A0A] px-3 py-1 font-mono text-[10.5px] font-semibold uppercase tracking-[0.08em] text-[#0A0A0A] dark:text-[#F8F9FA]">
                            {track.typicalStage}
                          </span>
                          <span className="font-mono text-[10.5px] uppercase tracking-[0.08em] text-[#C25934]">
                            {track.ownershipScope}
                          </span>
                        </div>

                        <h3 className="mt-5 font-display text-3xl font-bold tracking-[-0.03em] text-[#0A0A0A] dark:text-[#F8F9FA]">
                          {track.title}
                        </h3>

                        <p className="mt-3 max-w-[54ch] text-sm leading-[1.65] text-[#52525B] dark:text-[#A1A1AA]">
                          {track.shortDescription}
                        </p>

                        <div className="mt-5 flex flex-wrap gap-2">
                          {track.skillsRequired.core
                            .slice(0, 4)
                            .map((skill) => (
                              <span
                                key={skill}
                                className="rounded-full border border-[#E4E4E7] bg-[#F8F9FA] dark:border-[#27272A] dark:bg-[#0A0A0A] px-3 py-1 text-xs font-medium text-[#0A0A0A] dark:text-[#F8F9FA]"
                              >
                                {skill}
                              </span>
                            ))}
                        </div>
                      </div>

                      <div className="space-y-5">
                        <blockquote className="rounded-2xl border border-[#E4E4E7] bg-[#F8F9FA] dark:border-[#27272A] dark:bg-[#0A0A0A] p-4">
                          <Quote
                            className="h-3.5 w-3.5 text-[#C25934] mb-1.5"
                            aria-hidden="true"
                          />
                          <p className="text-[13.5px] leading-relaxed text-[#0A0A0A] dark:text-[#F8F9FA]">
                            &ldquo;{note.quote}&rdquo;
                          </p>
                          <footer className="mt-2 text-xs text-[#52525B] dark:text-[#A1A1AA]">
                            <span className="font-semibold text-[#0A0A0A] dark:text-[#F8F9FA]">
                              {note.name}
                            </span>
                            , {note.role}
                          </footer>
                        </blockquote>

                        <div className="flex items-center gap-3">
                          <Link
                            href={`/career-paths/${track.slug}`}
                            onClick={(e) => e.stopPropagation()}
                            className="inline-flex items-center gap-2 rounded-full bg-[#0A0A0A] pl-5 pr-1.5 py-1.5 text-xs font-semibold text-[#FFFFFF] hover:bg-[#1C1C1F] dark:bg-[#F8F9FA] dark:text-[#0A0A0A] dark:hover:bg-[#E4E4E7] active:scale-[0.97] transition-[background-color,transform] duration-150 whitespace-nowrap"
                          >
                            <span>Read Track Roadmap</span>
                            <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[#C25934] text-[#FFFFFF]">
                              <ArrowUpRight className="h-3.5 w-3.5" />
                            </span>
                          </Link>

                          <Link
                            href={`/mentorship?role=${encodeURIComponent(
                              note.mentorTrackParam
                            )}`}
                            onClick={(e) => e.stopPropagation()}
                            className="inline-flex items-center gap-1.5 rounded-full border border-[#E4E4E7] bg-[#FFFFFF] px-4 py-2.5 text-xs font-semibold text-[#0A0A0A] hover:border-[#0A0A0A] dark:border-[#27272A] dark:bg-[#0A0A0A] dark:text-[#F8F9FA] dark:hover:border-[#F8F9FA] active:scale-[0.97] transition-[border-color,transform] duration-150 whitespace-nowrap"
                          >
                            <span>Join Mentor Waitlist</span>
                            <ArrowUpRight className="h-3.5 w-3.5 text-[#C25934]" />
                          </Link>
                        </div>
                      </div>
                    </motion.div>
                  ) : (
                    <div className="flex h-full flex-col items-center justify-between py-7 px-3">
                      <span className="flex h-9 w-9 items-center justify-center rounded-full border border-[#E4E4E7] bg-[#FFFFFF] text-[#0A0A0A] dark:border-[#27272A] dark:bg-[#0A0A0A] dark:text-[#F8F9FA]">
                        <Plus className="h-4 w-4" />
                      </span>

                      <span className="font-display text-lg font-bold tracking-[-0.02em] text-[#0A0A0A] dark:text-[#F8F9FA] [writing-mode:vertical-rl] rotate-180 whitespace-nowrap">
                        {track.title}
                      </span>

                      <span className="font-mono text-[10px] uppercase tracking-[0.1em] text-[#52525B] dark:text-[#A1A1AA] [writing-mode:vertical-rl] rotate-180 whitespace-nowrap">
                        {track.typicalStage}
                      </span>
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>

        {/* Mobile & Tablet: Smooth Vertical Accordion */}
        <div className="mt-10 lg:hidden space-y-3">
          {tracks.map((track) => {
            const isActive = track.slug === activeSlug;
            const note =
              OPERATOR_NOTES[track.slug] ?? OPERATOR_NOTES["founders-office"];

            return (
              <div key={track.slug} className="double-bezel">
                <div className="double-bezel-inner overflow-hidden">
                  <button
                    type="button"
                    aria-expanded={isActive}
                    onClick={() => setActiveSlug(track.slug)}
                    className="flex w-full items-center justify-between gap-4 p-5 text-left cursor-pointer"
                  >
                    <div>
                      <p className="font-display text-xl font-bold text-[#0A0A0A] dark:text-[#F8F9FA]">
                        {track.title}
                      </p>
                      <p className="mt-0.5 font-mono text-[10.5px] uppercase tracking-[0.08em] text-[#C25934]">
                        {track.typicalStage}
                      </p>
                    </div>
                    <span
                      className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[#E4E4E7] bg-[#F8F9FA] text-[#0A0A0A] dark:border-[#27272A] dark:bg-[#0A0A0A] dark:text-[#F8F9FA] transition-transform duration-300 ease-[cubic-bezier(0.32,0.72,0,1)] ${
                        isActive ? "rotate-45" : ""
                      }`}
                    >
                      <Plus className="h-4 w-4" />
                    </span>
                  </button>

                  <AnimatePresence initial={false}>
                    {isActive && (
                      <motion.div
                        key={`mobile-panel-${track.slug}`}
                        initial={{ opacity: 0, y: -6 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -6 }}
                        transition={{
                          duration: 0.25,
                          ease: [0.23, 1, 0.32, 1],
                        }}
                        className="px-5 pb-5 space-y-4 border-t border-[#E4E4E7] dark:border-[#27272A] pt-4"
                      >
                        <p className="text-sm leading-relaxed text-[#52525B] dark:text-[#A1A1AA]">
                          {track.shortDescription}
                        </p>

                        <div className="flex flex-wrap gap-2">
                          {track.skillsRequired.core
                            .slice(0, 4)
                            .map((skill) => (
                              <span
                                key={skill}
                                className="rounded-full border border-[#E4E4E7] bg-[#F8F9FA] dark:border-[#27272A] dark:bg-[#0A0A0A] px-3 py-1 text-xs font-medium text-[#0A0A0A] dark:text-[#F8F9FA]"
                              >
                                {skill}
                              </span>
                            ))}
                        </div>

                        <blockquote className="rounded-2xl border border-[#E4E4E7] bg-[#F8F9FA] dark:border-[#27272A] dark:bg-[#0A0A0A] p-4">
                          <p className="text-sm leading-relaxed text-[#0A0A0A] dark:text-[#F8F9FA]">
                            &ldquo;{note.quote}&rdquo;
                          </p>
                          <footer className="mt-2 text-xs text-[#52525B] dark:text-[#A1A1AA]">
                            <span className="font-semibold text-[#0A0A0A] dark:text-[#F8F9FA]">
                              {note.name}
                            </span>
                            , {note.role}
                          </footer>
                        </blockquote>

                        <div className="flex flex-wrap gap-2.5">
                          <Link
                            href={`/career-paths/${track.slug}`}
                            className="inline-flex items-center gap-1.5 rounded-full bg-[#0A0A0A] px-4 py-2.5 text-xs font-semibold text-[#FFFFFF] dark:bg-[#F8F9FA] dark:text-[#0A0A0A] whitespace-nowrap"
                          >
                            <span>Read Track Roadmap</span>
                            <ArrowUpRight className="h-3.5 w-3.5" />
                          </Link>
                          <Link
                            href={`/mentorship?role=${encodeURIComponent(
                              note.mentorTrackParam
                            )}`}
                            className="inline-flex items-center gap-1.5 rounded-full border border-[#E4E4E7] bg-[#F8F9FA] px-4 py-2.5 text-xs font-semibold text-[#0A0A0A] dark:border-[#27272A] dark:bg-[#0A0A0A] dark:text-[#F8F9FA] whitespace-nowrap"
                          >
                            <span>Join Mentor Waitlist</span>
                            <ArrowUpRight className="h-3.5 w-3.5 text-[#C25934]" />
                          </Link>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
