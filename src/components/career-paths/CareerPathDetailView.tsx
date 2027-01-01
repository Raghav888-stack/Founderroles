"use client";

import React from "react";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowUpRight,
  Briefcase,
  Building2,
  CheckCircle2,
  Compass,
  FolderGit2,
  Lightbulb,
  MapPin,
  Sparkles,
  Users,
  Wrench,
} from "lucide-react";
import type { CareerPathDetail } from "@/types/career-path";
import type { SimpleJob } from "@/components/RolesBoard";
import { LearningRoadmap } from "./LearningRoadmap";

interface CareerPathDetailViewProps {
  careerPath: CareerPathDetail;
  relatedJobs: SimpleJob[];
  otherPaths: CareerPathDetail[];
}

const OUTLINE_LINKS = [
  { id: "what-is-this-role", label: "What is this role?" },
  { id: "what-they-do", label: "What professionals actually do" },
  { id: "responsibilities", label: "Day-to-day responsibilities" },
  { id: "skills-tools", label: "Skills & tools" },
  { id: "industries", label: "Industries hiring" },
  { id: "how-to-enter", label: "How students & freshers enter" },
  { id: "projects", label: "Projects to build experience" },
  { id: "interview-prep", label: "Interview preparation tips" },
  { id: "how-to-get-started", label: "How to get started" },
  { id: "related-opportunities", label: "Related opportunities" },
];

export function CareerPathDetailView({
  careerPath,
  relatedJobs,
  otherPaths,
}: CareerPathDetailViewProps) {
  return (
    <>
      {/* ARCHITECTURAL HERO */}
      <section className="relative overflow-hidden bg-[#F8F9FA] dark:bg-[#09090B] bg-dossier-dots pt-12 pb-14 sm:pt-16 sm:pb-16 border-b border-[#E4E4E7] dark:border-[#27272A]">
        <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,rgba(248,249,250,0.85)_0%,rgba(248,249,250,0.94)_100%)] dark:bg-[linear-gradient(180deg,rgba(9,9,11,0.85)_0%,rgba(9,9,11,0.94)_100%)]" />

        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-center gap-2 font-mono text-[11px] uppercase tracking-[0.08em] text-[#52525B] dark:text-[#A1A1AA]">
            <Link
              href="/career-paths"
              className="inline-flex items-center gap-1.5 font-semibold text-[#0A0A0A] dark:text-[#F4F4F5] hover:text-[#C25934] transition-colors"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              <span>All Career Paths</span>
            </Link>
            <span>/</span>
            <span className="text-[#0A0A0A] dark:text-white">
              {careerPath.title}
            </span>
          </div>

          <div className="mt-7 grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
            <div className="lg:col-span-8">
              <div className="flex flex-wrap items-center gap-2">
                <span className="inline-flex items-center gap-1.5 rounded-full border border-[#E4E4E7] bg-white dark:border-[#27272A] dark:bg-[#121215] px-3 py-1 font-mono text-[10.5px] font-semibold uppercase tracking-[0.08em] text-[#0A0A0A] dark:text-[#F4F4F5]">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#C25934]" />
                  {careerPath.shortTag}
                </span>
                <span className="inline-flex items-center rounded-full border border-[#E4E4E7] bg-white dark:border-[#27272A] dark:bg-[#121215] px-3 py-1 font-mono text-[10.5px] font-medium uppercase tracking-[0.08em] text-[#52525B] dark:text-[#A1A1AA]">
                  {careerPath.focusGroup}
                </span>
              </div>

              <h1 className="mt-4 font-display text-3xl sm:text-5xl font-bold leading-[1.06] tracking-[-0.035em] text-[#0A0A0A] dark:text-white">
                {careerPath.title}
              </h1>

              <p className="mt-4 text-base sm:text-lg leading-relaxed text-[#52525B] dark:text-[#A1A1AA] max-w-2xl">
                {careerPath.tagline}
              </p>

              <div className="mt-7 flex flex-wrap items-center gap-3">
                <Link
                  href={`/opportunities?category=${encodeURIComponent(
                    careerPath.category
                  )}`}
                  className="inline-flex items-center gap-2 rounded-lg bg-[#0A0A0A] px-5 py-3 text-sm font-semibold text-white hover:bg-[#27272A] dark:bg-[#F4F4F5] dark:text-[#09090B] dark:hover:bg-white transition-all"
                >
                  <span>Explore {careerPath.title} Opportunities</span>
                  <ArrowUpRight className="h-4 w-4" />
                </Link>
                <Link
                  href="/mentorship"
                  className="inline-flex items-center gap-2 rounded-lg border border-[#E4E4E7] bg-white px-5 py-3 text-sm font-semibold text-[#0A0A0A] hover:border-[#0A0A0A] dark:border-[#27272A] dark:bg-[#121215] dark:text-[#F4F4F5] dark:hover:border-[#F4F4F5] transition-all"
                >
                  <span>Find Mentors in This Track</span>
                  <ArrowUpRight className="h-4 w-4" />
                </Link>
              </div>
            </div>

            <div className="lg:col-span-4 rounded-xl border border-[#E4E4E7] bg-white p-5 dark:border-[#27272A] dark:bg-[#121215] space-y-3.5">
              <div>
                <p className="font-mono text-[10px] font-semibold uppercase tracking-wider text-[#52525B] dark:text-[#A1A1AA]">
                  Ownership Scope
                </p>
                <p className="mt-0.5 text-sm font-semibold text-[#0A0A0A] dark:text-white">
                  {careerPath.ownershipScope}
                </p>
              </div>
              <div className="pt-3 border-t border-[#E4E4E7] dark:border-[#27272A]">
                <p className="font-mono text-[10px] font-semibold uppercase tracking-wider text-[#52525B] dark:text-[#A1A1AA]">
                  Typical Hiring Stage
                </p>
                <p className="mt-0.5 text-sm font-semibold text-[#0A0A0A] dark:text-white">
                  {careerPath.typicalStage}
                </p>
              </div>
              <div className="pt-3 border-t border-[#E4E4E7] dark:border-[#27272A]">
                <p className="font-mono text-[10px] font-semibold uppercase tracking-wider text-[#52525B] dark:text-[#A1A1AA]">
                  Verified Roles on FounderRoles
                </p>
                <p className="mt-0.5 font-mono text-sm font-semibold text-[#C25934]">
                  {relatedJobs.length} live{" "}
                  {relatedJobs.length === 1 ? "listing" : "listings"}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* EDITORIAL BODY WITH STICKY OUTLINE */}
      <section className="bg-[#F8F9FA] dark:bg-[#09090B] py-14 sm:py-20 text-[#0A0A0A] dark:text-[#F4F4F5]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            {/* Sticky Left Table of Contents */}
            <aside className="hidden lg:block lg:col-span-3 sticky top-24 space-y-6">
              <div className="rounded-xl border border-[#E4E4E7] bg-white p-5 dark:border-[#27272A] dark:bg-[#121215]">
                <p className="font-mono text-[10.5px] font-semibold uppercase tracking-[0.12em] text-[#52525B] dark:text-[#A1A1AA]">
                  Guide Contents
                </p>
                <nav className="mt-3.5 space-y-1">
                  {OUTLINE_LINKS.map((item) => (
                    <a
                      key={item.id}
                      href={`#${item.id}`}
                      className="block rounded-md px-2.5 py-1.5 text-xs font-medium text-[#52525B] hover:bg-[#F8F9FA] hover:text-[#0A0A0A] dark:text-[#A1A1AA] dark:hover:bg-[#09090B] dark:hover:text-white transition-colors"
                    >
                      {item.label}
                    </a>
                  ))}
                </nav>
              </div>

              <div className="rounded-xl border border-[#E4E4E7] bg-white p-5 dark:border-[#27272A] dark:bg-[#121215]">
                <p className="font-mono text-[10.5px] font-semibold uppercase tracking-[0.12em] text-[#52525B] dark:text-[#A1A1AA]">
                  Other Tracks
                </p>
                <div className="mt-3 space-y-1.5">
                  {otherPaths.map((other) => (
                    <Link
                      key={other.slug}
                      href={`/career-paths/${other.slug}`}
                      className="flex items-center justify-between rounded-md px-2.5 py-1.5 text-xs font-semibold text-[#0A0A0A] dark:text-[#F4F4F5] hover:bg-[#F8F9FA] dark:hover:bg-[#09090B] hover:text-[#C25934] transition-colors"
                    >
                      <span>{other.title}</span>
                      <ArrowUpRight className="h-3 w-3" />
                    </Link>
                  ))}
                </div>
              </div>
            </aside>

            {/* Main Editorial Guide Column */}
            <div className="lg:col-span-9 space-y-8">
              <div
                id="what-is-this-role"
                className="scroll-mt-24 rounded-xl border border-[#E4E4E7] bg-white p-6 sm:p-8 dark:border-[#27272A] dark:bg-[#121215]"
              >
                <div className="flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-[0.12em] text-[#C25934]">
                  <Compass className="h-4 w-4" />
                  <span>Overview</span>
                </div>
                <h2 className="mt-2 font-display text-2xl font-bold text-[#0A0A0A] dark:text-white">
                  What is this role?
                </h2>
                <div className="mt-4 space-y-4 text-sm sm:text-[15.5px] leading-[1.78] text-[#52525B] dark:text-[#A1A1AA]">
                  {careerPath.whatIsThisRole.map((p, i) => (
                    <p key={i}>{p}</p>
                  ))}
                </div>
              </div>

              <div
                id="what-they-do"
                className="scroll-mt-24 rounded-xl border border-[#E4E4E7] bg-white p-6 sm:p-8 dark:border-[#27272A] dark:bg-[#121215]"
              >
                <h2 className="font-display text-2xl font-bold text-[#0A0A0A] dark:text-white">
                  What does a professional actually do?
                </h2>
                <div className="mt-4 space-y-4 text-sm sm:text-[15.5px] leading-[1.78] text-[#52525B] dark:text-[#A1A1AA]">
                  {careerPath.whatTheyActuallyDo.map((p, i) => (
                    <p key={i}>{p}</p>
                  ))}
                </div>
              </div>

              <div
                id="responsibilities"
                className="scroll-mt-24 rounded-xl border border-[#E4E4E7] bg-white p-6 sm:p-8 dark:border-[#27272A] dark:bg-[#121215]"
              >
                <h2 className="font-display text-2xl font-bold text-[#0A0A0A] dark:text-white">
                  Typical day-to-day responsibilities
                </h2>
                <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {careerPath.dayToDayResponsibilities.map((item) => (
                    <div
                      key={item.task}
                      className="rounded-lg border border-[#E4E4E7] bg-[#F8F9FA] dark:border-[#27272A] dark:bg-[#09090B] p-5"
                    >
                      <span className="inline-flex rounded border border-[#E4E4E7] bg-white dark:border-[#27272A] dark:bg-[#121215] px-2.5 py-0.5 font-mono text-[10.5px] font-semibold uppercase tracking-[0.06em] text-[#C25934]">
                        {item.cadence}
                      </span>
                      <h3 className="mt-2.5 font-display text-base font-bold text-[#0A0A0A] dark:text-white">
                        {item.task}
                      </h3>
                      <p className="mt-1.5 text-xs sm:text-sm leading-relaxed text-[#52525B] dark:text-[#A1A1AA]">
                        {item.detail}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              <div
                id="skills-tools"
                className="scroll-mt-24 rounded-xl border border-[#E4E4E7] bg-white p-6 sm:p-8 dark:border-[#27272A] dark:bg-[#121215] space-y-8"
              >
                <div>
                  <h2 className="font-display text-2xl font-bold text-[#0A0A0A] dark:text-white">
                    Skills required
                  </h2>
                  <div className="mt-5 grid grid-cols-1 md:grid-cols-2 gap-5">
                    <div className="rounded-lg border border-[#E4E4E7] bg-[#F8F9FA] dark:border-[#27272A] dark:bg-[#09090B] p-5">
                      <p className="font-mono text-[11px] font-semibold uppercase tracking-wider text-[#0A0A0A] dark:text-white">
                        Core Capabilities
                      </p>
                      <ul className="mt-3.5 space-y-2.5">
                        {careerPath.skillsRequired.core.map((skill) => (
                          <li
                            key={skill}
                            className="flex items-center gap-2.5 text-sm font-medium text-[#0A0A0A] dark:text-[#F4F4F5]"
                          >
                            <CheckCircle2 className="h-4 w-4 shrink-0 text-[#C25934]" />
                            <span>{skill}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="rounded-lg border border-[#E4E4E7] bg-[#F8F9FA] dark:border-[#27272A] dark:bg-[#09090B] p-5">
                      <p className="font-mono text-[11px] font-semibold uppercase tracking-wider text-[#C25934]">
                        High-Signal Differentiators
                      </p>
                      <ul className="mt-3.5 space-y-2.5">
                        {careerPath.skillsRequired.differentiators.map(
                          (skill) => (
                            <li
                              key={skill}
                              className="flex items-center gap-2.5 text-sm font-medium text-[#0A0A0A] dark:text-[#F4F4F5]"
                            >
                              <Sparkles className="h-4 w-4 shrink-0 text-[#C25934]" />
                              <span>{skill}</span>
                            </li>
                          )
                        )}
                      </ul>
                    </div>
                  </div>
                </div>

                <div className="pt-7 border-t border-[#E4E4E7] dark:border-[#27272A]">
                  <div className="flex items-center gap-2">
                    <Wrench className="h-5 w-5 text-[#C25934]" />
                    <h2 className="font-display text-2xl font-bold text-[#0A0A0A] dark:text-white">
                      Tools commonly used
                    </h2>
                  </div>
                  <div className="mt-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5">
                    {careerPath.toolsCommonlyUsed.map((tool) => (
                      <div
                        key={tool.name}
                        className="rounded-lg border border-[#E4E4E7] bg-[#F8F9FA] dark:border-[#27272A] dark:bg-[#09090B] p-4"
                      >
                        <p className="font-display text-sm font-bold text-[#0A0A0A] dark:text-white">
                          {tool.name}
                        </p>
                        <p className="mt-1 text-xs leading-relaxed text-[#52525B] dark:text-[#A1A1AA]">
                          {tool.purpose}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              <div
                id="industries"
                className="scroll-mt-24 rounded-xl border border-[#E4E4E7] bg-white p-6 sm:p-8 dark:border-[#27272A] dark:bg-[#121215]"
              >
                <div className="flex items-center gap-2">
                  <Building2 className="h-5 w-5 text-[#C25934]" />
                  <h2 className="font-display text-2xl font-bold text-[#0A0A0A] dark:text-white">
                    Industries and companies hiring for this role
                  </h2>
                </div>
                <div className="mt-5 space-y-4">
                  {careerPath.industriesAndCompanies.map((ind) => (
                    <div
                      key={ind.sector}
                      className="rounded-lg border border-[#E4E4E7] bg-[#F8F9FA] dark:border-[#27272A] dark:bg-[#09090B] p-5"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <h3 className="font-display text-base font-bold text-[#0A0A0A] dark:text-white">
                          {ind.sector}
                        </h3>
                        <span className="rounded border border-[#E4E4E7] bg-white dark:border-[#27272A] dark:bg-[#121215] px-2.5 py-0.5 font-mono text-[10.5px] font-semibold text-[#52525B] dark:text-[#A1A1AA]">
                          {ind.stageContext}
                        </span>
                      </div>
                      <p className="mt-2 text-sm leading-relaxed text-[#52525B] dark:text-[#A1A1AA]">
                        {ind.whyTheyHire}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              <div
                id="how-to-enter"
                className="scroll-mt-24 rounded-xl border border-[#E4E4E7] bg-white p-6 sm:p-8 dark:border-[#27272A] dark:bg-[#121215]"
              >
                <h2 className="font-display text-2xl font-bold text-[#0A0A0A] dark:text-white">
                  How a student or fresher can enter this field
                </h2>
                <div className="mt-6 space-y-4">
                  {careerPath.howToEnter.map((step) => (
                    <div
                      key={step.step}
                      className="flex items-start gap-4 rounded-lg border border-[#E4E4E7] bg-[#F8F9FA] dark:border-[#27272A] dark:bg-[#09090B] p-5"
                    >
                      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#0A0A0A] font-mono text-xs font-bold text-white dark:bg-[#F4F4F5] dark:text-[#09090B]">
                        {step.step}
                      </span>
                      <div>
                        <h3 className="font-display text-base font-bold text-[#0A0A0A] dark:text-white">
                          {step.title}
                        </h3>
                        <p className="mt-1.5 text-sm leading-relaxed text-[#52525B] dark:text-[#A1A1AA]">
                          {step.guidance}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div
                id="projects"
                className="scroll-mt-24 rounded-xl border border-[#E4E4E7] bg-white p-6 sm:p-8 dark:border-[#27272A] dark:bg-[#121215]"
              >
                <div className="flex items-center gap-2">
                  <FolderGit2 className="h-5 w-5 text-[#C25934]" />
                  <h2 className="font-display text-2xl font-bold text-[#0A0A0A] dark:text-white">
                    Relevant projects to build experience
                  </h2>
                </div>
                <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-4">
                  {careerPath.relevantProjects.map((proj) => (
                    <div
                      key={proj.title}
                      className="flex flex-col justify-between rounded-lg border border-[#E4E4E7] bg-[#F8F9FA] dark:border-[#27272A] dark:bg-[#09090B] p-5"
                    >
                      <div>
                        <span className="inline-flex rounded border border-[#E4E4E7] bg-white dark:border-[#27272A] dark:bg-[#121215] px-2.5 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-[0.08em] text-[#C25934]">
                          {proj.difficulty}
                        </span>
                        <h3 className="mt-3 font-display text-base font-bold text-[#0A0A0A] dark:text-white">
                          {proj.title}
                        </h3>
                        <p className="mt-2 text-xs leading-relaxed text-[#52525B] dark:text-[#A1A1AA]">
                          {proj.description}
                        </p>
                      </div>
                      <div className="mt-4 pt-3 border-t border-[#E4E4E7] dark:border-[#27272A] text-[11.5px] text-[#52525B] dark:text-[#A1A1AA]">
                        <strong className="font-semibold text-[#0A0A0A] dark:text-white">
                          Deliverable:
                        </strong>{" "}
                        {proj.deliverable}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div
                id="interview-prep"
                className="scroll-mt-24 rounded-xl border border-[#E4E4E7] bg-white p-6 sm:p-8 dark:border-[#27272A] dark:bg-[#121215]"
              >
                <div className="flex items-center gap-2">
                  <Lightbulb className="h-5 w-5 text-[#C25934]" />
                  <h2 className="font-display text-2xl font-bold text-[#0A0A0A] dark:text-white">
                    Interview preparation tips
                  </h2>
                </div>
                <div className="mt-5 space-y-4">
                  {careerPath.interviewPrepTips.map((item) => (
                    <div
                      key={item.area}
                      className="rounded-lg border border-[#E4E4E7] bg-[#F8F9FA] dark:border-[#27272A] dark:bg-[#09090B] p-5"
                    >
                      <h3 className="font-display text-sm font-bold text-[#0A0A0A] dark:text-white">
                        {item.area}
                      </h3>
                      <p className="mt-1.5 text-sm leading-relaxed text-[#52525B] dark:text-[#A1A1AA]">
                        {item.tip}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              <LearningRoadmap
                stages={careerPath.roadmap}
                title="How to get started"
                subtitle={`Your step-by-step progression from beginner foundations to landing high-ownership ${careerPath.title} roles.`}
                eyebrow={`${careerPath.title} Roadmap`}
              />

              <div id="related-opportunities" className="scroll-mt-24 pt-4">
                <div className="flex flex-wrap items-end justify-between gap-4">
                  <div>
                    <span className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold uppercase tracking-[0.14em] text-[#C25934]">
                      <Briefcase className="h-3.5 w-3.5" />
                      Related Opportunities on FounderRoles
                    </span>
                    <h2 className="mt-2 font-display text-2xl sm:text-3xl font-bold text-[#0A0A0A] dark:text-white">
                      Verified {careerPath.title} Roles
                    </h2>
                  </div>

                  <Link
                    href={`/opportunities?category=${encodeURIComponent(
                      careerPath.category
                    )}`}
                    className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold uppercase tracking-[0.06em] text-[#0A0A0A] dark:text-[#F4F4F5] hover:text-[#C25934]"
                  >
                    <span>Browse all in Opportunities</span>
                    <ArrowUpRight className="h-4 w-4" />
                  </Link>
                </div>

                {relatedJobs.length > 0 ? (
                  <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-4">
                    {relatedJobs.map((job) => (
                      <article
                        key={job.id}
                        className="group flex flex-col justify-between rounded-xl border border-[#E4E4E7] bg-white p-5 hover:border-[#0A0A0A] dark:border-[#27272A] dark:bg-[#121215] dark:hover:border-[#F4F4F5] transition-all"
                      >
                        <div>
                          <div className="flex flex-wrap items-center justify-between gap-2">
                            <span className="inline-flex items-center gap-1.5 rounded border border-[#E4E4E7] bg-[#F8F9FA] dark:border-[#27272A] dark:bg-[#09090B] px-2.5 py-0.5 font-mono text-[10.5px] font-semibold uppercase tracking-[0.08em] text-[#0A0A0A] dark:text-[#F4F4F5]">
                              <span className="h-1.5 w-1.5 rounded-full bg-[#C25934]" />
                              {job.category}
                            </span>
                            <span className="font-mono text-[10.5px] text-[#52525B] dark:text-[#A1A1AA]">
                              {job.experience}
                            </span>
                          </div>
                          <h3 className="mt-3 font-display text-lg font-bold text-[#0A0A0A] dark:text-white">
                            {job.role}
                          </h3>
                          <p className="mt-0.5 text-sm font-medium text-[#52525B] dark:text-[#A1A1AA]">
                            {job.company}
                          </p>
                          <div className="mt-3 flex flex-wrap items-center gap-3 font-mono text-xs text-[#52525B] dark:text-[#A1A1AA]">
                            <span className="inline-flex items-center gap-1">
                              <MapPin className="h-3.5 w-3.5" />
                              {job.location}
                            </span>
                            <span className="inline-flex items-center gap-1 text-[#0A0A0A] dark:text-[#F4F4F5]">
                              <CheckCircle2 className="h-3.5 w-3.5 text-[#C25934]" />
                              {job.compensation}
                            </span>
                          </div>
                        </div>
                        <div className="mt-4 pt-3.5 border-t border-[#E4E4E7] dark:border-[#27272A] flex items-center justify-end">
                          <a
                            href={job.applyUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 rounded-lg bg-[#0A0A0A] px-4 py-2 text-xs font-semibold text-white hover:bg-[#27272A] dark:bg-[#F4F4F5] dark:text-[#09090B] dark:hover:bg-white transition-colors"
                          >
                            <span>Apply Direct</span>
                            <ArrowUpRight className="h-3.5 w-3.5" />
                          </a>
                        </div>
                      </article>
                    ))}
                  </div>
                ) : (
                  <div className="mt-6 rounded-xl border border-[#E4E4E7] bg-white p-8 text-center dark:border-[#27272A] dark:bg-[#121215]">
                    <p className="text-sm text-[#52525B] dark:text-[#A1A1AA]">
                      Explore all live startup opportunities across FounderRoles.
                    </p>
                    <Link
                      href="/opportunities"
                      className="mt-4 inline-flex items-center gap-1.5 rounded-lg bg-[#0A0A0A] px-5 py-2.5 text-xs font-semibold text-white hover:bg-[#27272A] dark:bg-[#F4F4F5] dark:text-[#09090B]"
                    >
                      <span>View Opportunities Directory</span>
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </Link>
                  </div>
                )}

                <div className="mt-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4 rounded-xl border border-[#E4E4E7] bg-white p-6 dark:border-[#27272A] dark:bg-[#121215]">
                  <div className="flex items-start gap-3.5">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#0A0A0A] text-white dark:bg-[#F4F4F5] dark:text-[#09090B]">
                      <Users className="h-5 w-5" />
                    </div>
                    <div>
                      <h3 className="font-display text-base font-bold text-[#0A0A0A] dark:text-white">
                        Want feedback on your {careerPath.title} roadmap?
                      </h3>
                      <p className="mt-0.5 text-xs sm:text-sm text-[#52525B] dark:text-[#A1A1AA]">
                        Explore operator mentorship profiles or submit a
                        mentorship request tailored to this track.
                      </p>
                    </div>
                  </div>
                  <Link
                    href="/mentorship"
                    className="shrink-0 inline-flex items-center gap-1.5 rounded-lg bg-[#0A0A0A] px-5 py-2.5 text-xs font-semibold text-white hover:bg-[#27272A] dark:bg-[#F4F4F5] dark:text-[#09090B] dark:hover:bg-white transition-colors"
                  >
                    <span>Explore Mentorship</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
