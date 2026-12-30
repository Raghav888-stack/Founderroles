"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowUpRight,
  Briefcase,
  Compass,
  Handshake,
  Layers,
  Megaphone,
  TrendingUp,
  Users,
  Wrench,
} from "lucide-react";
import type { CareerPathDetail } from "@/types/career-path";
import type { RoleCategory } from "@/types/opportunity";
import { GENERAL_STARTER_ROADMAP } from "@/data/career-paths";
import { LearningRoadmap } from "./LearningRoadmap";

interface CareerPathsCatalogProps {
  paths: CareerPathDetail[];
  opportunityCountByCategory: Record<RoleCategory, number>;
}

const ICONS: Record<string, React.ComponentType<{ className?: string }>> = {
  "founders-office": Compass,
  "growth-gtm": TrendingUp,
  "strategy-operations": Layers,
  "business-development": Handshake,
  "product-marketing": Megaphone,
  "chief-of-staff": Briefcase,
};

const FOCUS_GROUPS = [
  "All Tracks",
  "Executive & Generalist",
  "Revenue & Distribution",
  "Systems & Narrative",
] as const;

export function CareerPathsCatalog({
  paths,
  opportunityCountByCategory,
}: CareerPathsCatalogProps) {
  const [selectedFocus, setSelectedFocus] =
    useState<(typeof FOCUS_GROUPS)[number]>("All Tracks");
  const [roadmapTrackSlug, setRoadmapTrackSlug] = useState<string>("general");

  const visiblePaths = useMemo(() => {
    if (selectedFocus === "All Tracks") return paths;
    return paths.filter((p) => p.focusGroup === selectedFocus);
  }, [paths, selectedFocus]);

  const activeRoadmap = useMemo(() => {
    if (roadmapTrackSlug === "general") {
      return {
        stages: GENERAL_STARTER_ROADMAP,
        subtitle:
          "Select any stage below to see recommended startup skills and proof-of-work projects—or preview a role-specific roadmap.",
      };
    }
    const found = paths.find((p) => p.slug === roadmapTrackSlug);
    if (!found) {
      return {
        stages: GENERAL_STARTER_ROADMAP,
        subtitle:
          "A practical three-stage progression from foundations to high-ownership startup roles.",
      };
    }
    return {
      stages: found.roadmap,
      subtitle: `Tailored three-stage progression for breaking into ${found.title} roles (${found.typicalStage}).`,
    };
  }, [roadmapTrackSlug, paths]);

  return (
    <>
      {/* ARCHITECTURAL HERO */}
      <section className="relative overflow-hidden bg-[#F8F9FA] dark:bg-[#09090B] bg-dossier-dots pt-14 pb-14 sm:pt-20 sm:pb-18 border-b border-[#E4E4E7] dark:border-[#27272A]">
        <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,rgba(248,249,250,0.85)_0%,rgba(248,249,250,0.72)_50%,rgba(248,249,250,0.92)_100%)] dark:bg-[linear-gradient(180deg,rgba(9,9,11,0.85)_0%,rgba(9,9,11,0.72)_50%,rgba(9,9,11,0.92)_100%)]" />

        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <p className="inline-flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-[0.14em] text-[#C25934]">
              <span className="h-1.5 w-1.5 rounded-full bg-[#C25934]" />
              <span>CAREER PATHS DISCOVERY</span>
            </p>
            <h1 className="mt-3 font-display text-3xl sm:text-5xl lg:text-[54px] font-bold leading-[1.06] tracking-[-0.035em] text-[#0A0A0A] dark:text-white">
              Discover where your ambition can take you.
            </h1>
            <p className="mt-5 text-base sm:text-[17px] leading-[1.7] text-[#52525B] dark:text-[#A1A1AA] max-w-2xl">
              Explore unconventional career paths, understand the roles and
              develop the skills needed to enter the startup ecosystem.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <a
                href="#explore-tracks"
                className="inline-flex items-center gap-2 rounded-lg bg-[#0A0A0A] px-6 py-3 text-sm font-semibold text-white hover:bg-[#27272A] dark:bg-[#F4F4F5] dark:text-[#09090B] dark:hover:bg-white transition-all"
              >
                <span>Explore 6 Core Tracks</span>
                <ArrowUpRight className="h-4 w-4" />
              </a>
              <a
                href="#how-to-get-started"
                className="inline-flex items-center gap-2 rounded-lg border border-[#E4E4E7] bg-white px-6 py-3 text-sm font-semibold text-[#0A0A0A] hover:border-[#0A0A0A] dark:border-[#27272A] dark:bg-[#121215] dark:text-[#F4F4F5] dark:hover:border-[#F4F4F5] transition-all"
              >
                <span>How to Get Started</span>
                <ArrowUpRight className="h-4 w-4" />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* 6 TRACKS GRID + ROADMAP */}
      <section
        id="explore-tracks"
        className="bg-[#F8F9FA] dark:bg-[#09090B] py-16 sm:py-24 text-[#0A0A0A] dark:text-[#F4F4F5]"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div>
              <span className="font-mono text-xs font-semibold uppercase tracking-[0.14em] text-[#C25934]">
                UNCONVENTIONAL STARTUP TRACKS
              </span>
              <h2 className="mt-2 font-display text-2xl sm:text-3xl font-bold text-[#0A0A0A] dark:text-white">
                Choose a track to go deep.
              </h2>
            </div>

            <div className="flex flex-wrap gap-2">
              {FOCUS_GROUPS.map((group) => (
                <button
                  key={group}
                  type="button"
                  onClick={() => setSelectedFocus(group)}
                  className={`rounded-lg border px-3.5 py-2 font-mono text-[11px] font-semibold uppercase tracking-[0.06em] transition-all cursor-pointer ${
                    selectedFocus === group
                      ? "border-[#0A0A0A] bg-[#0A0A0A] text-white dark:border-[#F4F4F5] dark:bg-[#F4F4F5] dark:text-[#09090B]"
                      : "border-[#E4E4E7] bg-white text-[#52525B] hover:border-[#0A0A0A] hover:text-[#0A0A0A] dark:border-[#27272A] dark:bg-[#121215] dark:text-[#A1A1AA] dark:hover:border-[#F4F4F5] dark:hover:text-[#F4F4F5]"
                  }`}
                >
                  {group}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {visiblePaths.map((path, index) => {
              const Icon = ICONS[path.slug] ?? Compass;
              const oppCount = opportunityCountByCategory[path.category] ?? 0;

              return (
                <motion.article
                  key={path.id}
                  initial={{ opacity: 0, y: 14 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-40px" }}
                  transition={{ duration: 0.3, delay: index * 0.04 }}
                  className="group relative flex flex-col justify-between rounded-xl border border-[#E4E4E7] bg-white p-7 hover:border-[#0A0A0A] dark:border-[#27272A] dark:bg-[#121215] dark:hover:border-[#F4F4F5] transition-all duration-200"
                >
                  <div>
                    <div className="flex items-center justify-between gap-3">
                      <div className="flex h-11 w-11 items-center justify-center rounded-lg border border-[#E4E4E7] bg-[#F8F9FA] text-[#0A0A0A] group-hover:bg-[#0A0A0A] group-hover:text-white group-hover:border-[#0A0A0A] dark:border-[#27272A] dark:bg-[#09090B] dark:text-[#F4F4F5] dark:group-hover:bg-[#F4F4F5] dark:group-hover:text-[#09090B] dark:group-hover:border-[#F4F4F5] transition-colors">
                        <Icon className="h-5 w-5" />
                      </div>
                      <span className="rounded border border-[#E4E4E7] bg-[#F8F9FA] dark:border-[#27272A] dark:bg-[#09090B] px-2.5 py-1 font-mono text-[10px] font-semibold uppercase tracking-[0.08em] text-[#52525B] dark:text-[#A1A1AA]">
                        {path.shortTag}
                      </span>
                    </div>

                    <Link
                      href={`/career-paths/${path.slug}`}
                      className="mt-6 block font-display text-2xl font-bold text-[#0A0A0A] dark:text-white group-hover:underline decoration-[#E4E4E7] dark:decoration-[#27272A] underline-offset-4"
                    >
                      {path.title}
                    </Link>

                    <p className="mt-2.5 text-sm leading-relaxed text-[#52525B] dark:text-[#A1A1AA]">
                      {path.shortDescription}
                    </p>

                    <div className="mt-5 grid grid-cols-2 gap-2.5 rounded-lg border border-[#E4E4E7] bg-[#F8F9FA] dark:border-[#27272A] dark:bg-[#09090B] p-3 text-[11.5px]">
                      <div>
                        <span className="block font-mono text-[9.5px] font-semibold uppercase tracking-wider text-[#52525B] dark:text-[#A1A1AA]">
                          Typical Stage
                        </span>
                        <span className="mt-0.5 block font-semibold text-[#0A0A0A] dark:text-[#F4F4F5]">
                          {path.typicalStage}
                        </span>
                      </div>
                      <div>
                        <span className="block font-mono text-[9.5px] font-semibold uppercase tracking-wider text-[#52525B] dark:text-[#A1A1AA]">
                          Demo Roles
                        </span>
                        <span className="mt-0.5 block font-mono font-semibold text-[#C25934]">
                          {oppCount} {oppCount === 1 ? "listing" : "listings"}
                        </span>
                      </div>
                    </div>

                    <div className="mt-5 flex flex-wrap gap-1.5">
                      {path.skillsRequired.core.slice(0, 3).map((skill) => (
                        <span
                          key={skill}
                          className="rounded border border-[#E4E4E7] bg-[#F8F9FA] dark:border-[#27272A] dark:bg-[#09090B] px-2 py-0.5 font-mono text-[10.5px] text-[#52525B] dark:text-[#A1A1AA]"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>

                    <div className="mt-3.5 flex items-center gap-1.5 text-[11.5px] text-[#52525B] dark:text-[#A1A1AA]">
                      <Wrench className="h-3.5 w-3.5" />
                      <span className="truncate">
                        Tools:{" "}
                        {path.toolsCommonlyUsed
                          .slice(0, 3)
                          .map((t) => t.name.split(" / ")[0])
                          .join(", ")}
                      </span>
                    </div>
                  </div>

                  <div className="mt-7 pt-5 border-t border-[#E4E4E7] dark:border-[#27272A] flex items-center justify-between gap-3">
                    <Link
                      href={`/opportunities?category=${encodeURIComponent(
                        path.category
                      )}`}
                      className="font-mono text-[11px] font-semibold uppercase tracking-[0.06em] text-[#52525B] hover:text-[#0A0A0A] dark:text-[#A1A1AA] dark:hover:text-white transition-colors"
                    >
                      View roles
                    </Link>

                    <Link
                      href={`/career-paths/${path.slug}`}
                      className="inline-flex items-center gap-1.5 rounded-lg bg-[#0A0A0A] px-4 py-2 text-xs font-semibold text-white hover:bg-[#27272A] dark:bg-[#F4F4F5] dark:text-[#09090B] dark:hover:bg-white transition-colors"
                    >
                      <span>Explore Guide</span>
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </Link>
                  </div>
                </motion.article>
              );
            })}
          </div>

          {/* HOW TO GET STARTED */}
          <div className="mt-20">
            <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
              <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.12em] text-[#52525B] dark:text-[#A1A1AA]">
                Preview Roadmap By Track:
              </span>
              <div className="flex flex-wrap gap-1.5">
                <button
                  type="button"
                  onClick={() => setRoadmapTrackSlug("general")}
                  className={`rounded-lg border px-3 py-1.5 font-mono text-[11px] font-semibold transition-all cursor-pointer ${
                    roadmapTrackSlug === "general"
                      ? "border-[#0A0A0A] bg-[#0A0A0A] text-white dark:border-[#F4F4F5] dark:bg-[#F4F4F5] dark:text-[#09090B]"
                      : "border-[#E4E4E7] bg-white text-[#52525B] hover:border-[#0A0A0A] dark:border-[#27272A] dark:bg-[#121215] dark:text-[#A1A1AA] dark:hover:border-[#F4F4F5]"
                  }`}
                >
                  All Builders (General)
                </button>
                {paths.map((p) => (
                  <button
                    key={p.slug}
                    type="button"
                    onClick={() => setRoadmapTrackSlug(p.slug)}
                    className={`rounded-lg border px-3 py-1.5 font-mono text-[11px] font-semibold transition-all cursor-pointer ${
                      roadmapTrackSlug === p.slug
                        ? "border-[#0A0A0A] bg-[#0A0A0A] text-white dark:border-[#F4F4F5] dark:bg-[#F4F4F5] dark:text-[#09090B]"
                        : "border-[#E4E4E7] bg-white text-[#52525B] hover:border-[#0A0A0A] dark:border-[#27272A] dark:bg-[#121215] dark:text-[#A1A1AA] dark:hover:border-[#F4F4F5]"
                    }`}
                  >
                    {p.title}
                  </button>
                ))}
              </div>
            </div>

            <LearningRoadmap
              stages={activeRoadmap.stages}
              title="How to get started"
              subtitle={activeRoadmap.subtitle}
            />
          </div>

          {/* Cross-Links */}
          <div className="mt-16 grid grid-cols-1 md:grid-cols-2 gap-5">
            <div className="flex flex-col justify-between rounded-xl border border-[#E4E4E7] bg-white p-7 dark:border-[#27272A] dark:bg-[#121215]">
              <div>
                <span className="inline-flex items-center gap-1.5 font-mono text-[11px] font-semibold uppercase tracking-[0.1em] text-[#C25934]">
                  <Briefcase className="h-3.5 w-3.5" />
                  Apply What You Learn
                </span>
                <h3 className="mt-2 font-display text-xl font-bold text-[#0A0A0A] dark:text-white">
                  Explore live startup role previews
                </h3>
                <p className="mt-2 text-sm text-[#52525B] dark:text-[#A1A1AA]">
                  Filter demo internships and full-time roles across
                  Founder&apos;s Office, Growth &amp; GTM, Strategy, PMM, and
                  Chief of Staff.
                </p>
              </div>
              <div className="mt-6">
                <Link
                  href="/opportunities"
                  className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold uppercase tracking-[0.06em] text-[#0A0A0A] dark:text-[#F4F4F5] hover:text-[#C25934]"
                >
                  <span>Go to Opportunities</span>
                  <ArrowUpRight className="h-4 w-4" />
                </Link>
              </div>
            </div>

            <div className="flex flex-col justify-between rounded-xl border border-[#E4E4E7] bg-white p-7 dark:border-[#27272A] dark:bg-[#121215]">
              <div>
                <span className="inline-flex items-center gap-1.5 font-mono text-[11px] font-semibold uppercase tracking-[0.1em] text-[#C25934]">
                  <Users className="h-3.5 w-3.5" />
                  Accelerate With Guidance
                </span>
                <h3 className="mt-2 font-display text-xl font-bold text-[#0A0A0A] dark:text-white">
                  Learn from people who are building
                </h3>
                <p className="mt-2 text-sm text-[#52525B] dark:text-[#A1A1AA]">
                  Explore mentor profiles and request career direction,
                  proof-of-work feedback, and interview prep guidance.
                </p>
              </div>
              <div className="mt-6">
                <Link
                  href="/mentorship"
                  className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold uppercase tracking-[0.06em] text-[#0A0A0A] dark:text-[#F4F4F5] hover:text-[#C25934]"
                >
                  <span>Explore Mentorship</span>
                  <ArrowUpRight className="h-4 w-4" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
