"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowUpRight,
  Briefcase,
  Building2,
  CheckCircle2,
  Clock,
  ExternalLink,
  Info,
  MapPin,
  Sparkles,
} from "lucide-react";
import type { MentorProfile } from "@/types/mentor";
import { MentorCard } from "./MentorCard";
import { MentorshipRequestModal } from "./MentorshipRequestModal";

interface MentorProfileViewProps {
  mentor: MentorProfile;
  relatedMentors: MentorProfile[];
  careerPathSlug?: string;
}

export function MentorProfileView({
  mentor,
  relatedMentors,
  careerPathSlug,
}: MentorProfileViewProps) {
  const [requestOpen, setRequestOpen] = useState(false);
  const [selectedMentor, setSelectedMentor] = useState<MentorProfile | null>(
    mentor
  );

  const openRequest = (target: MentorProfile) => {
    setSelectedMentor(target);
    setRequestOpen(true);
  };

  return (
    <>
      {/* ARCHITECTURAL HERO */}
      <section className="relative overflow-hidden bg-[#F8F9FA] dark:bg-[#09090B] bg-dossier-dots pt-12 pb-12 sm:pt-16 sm:pb-14 border-b border-[#E4E4E7] dark:border-[#27272A]">
        <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,rgba(248,249,250,0.85)_0%,rgba(248,249,250,0.94)_100%)] dark:bg-[linear-gradient(180deg,rgba(9,9,11,0.85)_0%,rgba(9,9,11,0.94)_100%)]" />

        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-center gap-2 font-mono text-[11px] uppercase tracking-[0.08em] text-[#52525B] dark:text-[#A1A1AA]">
            <Link
              href="/mentorship"
              className="inline-flex items-center gap-1.5 font-semibold text-[#0A0A0A] dark:text-[#F4F4F5] hover:text-[#C25934] transition-colors"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              <span>All Mentors</span>
            </Link>
            <span>/</span>
            <span className="text-[#0A0A0A] dark:text-white">
              {mentor.fullName}
            </span>
          </div>

          <div className="mt-7 flex flex-col lg:flex-row lg:items-start justify-between gap-6">
            <div className="flex items-start gap-5">
              <div className="flex h-16 w-16 sm:h-20 sm:w-20 shrink-0 items-center justify-center overflow-hidden rounded-xl border border-[#E4E4E7] bg-[#0A0A0A] font-display text-xl font-bold tracking-wider text-white dark:border-[#27272A] dark:bg-[#F4F4F5] dark:text-[#09090B]">
                {mentor.avatarUrl ? (
                  <img
                    src={mentor.avatarUrl}
                    alt={`${mentor.fullName} profile picture`}
                    className="h-full w-full object-cover"
                  />
                ) : (
                  mentor.initials
                )}
              </div>

              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-[#E4E4E7] bg-white dark:border-[#27272A] dark:bg-[#121215] px-3 py-0.5 font-mono text-[10.5px] font-semibold uppercase tracking-[0.06em] text-[#0A0A0A] dark:text-[#F4F4F5]">
                    <span className="h-1.5 w-1.5 rounded-full bg-[#C25934]" />
                    {mentor.availabilityStatus}
                  </span>
                  {mentor.isDemo && (
                    <span className="rounded-full border border-[#E4E4E7] bg-white dark:border-[#27272A] dark:bg-[#121215] px-2.5 py-0.5 font-mono text-[10.5px] font-semibold uppercase tracking-[0.08em] text-[#52525B] dark:text-[#A1A1AA]">
                      Demo Profile
                    </span>
                  )}
                </div>

                <h1 className="mt-3 font-display text-2xl sm:text-4xl font-bold tracking-[-0.03em] text-[#0A0A0A] dark:text-white">
                  {mentor.fullName}
                </h1>

                <p className="mt-1 text-sm sm:text-base font-medium text-[#52525B] dark:text-[#A1A1AA]">
                  {mentor.designation}
                </p>

                <div className="mt-3.5 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs sm:text-sm text-[#52525B] dark:text-[#A1A1AA]">
                  <span className="inline-flex items-center gap-1.5">
                    <Building2 className="h-4 w-4 text-[#0A0A0A] dark:text-[#F4F4F5]" />
                    {mentor.company}
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <Briefcase className="h-4 w-4 text-[#0A0A0A] dark:text-[#F4F4F5]" />
                    {mentor.careerCategory}
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <Clock className="h-4 w-4 text-[#0A0A0A] dark:text-[#F4F4F5]" />
                    {mentor.yearsOfExperience}+ years experience
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <MapPin className="h-4 w-4" />
                    {mentor.location}
                  </span>
                </div>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2.5 shrink-0">
              <a
                href={mentor.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-lg border border-[#E4E4E7] bg-white px-4 py-2.5 text-xs font-semibold text-[#0A0A0A] hover:border-[#0A0A0A] dark:border-[#27272A] dark:bg-[#121215] dark:text-[#F4F4F5] dark:hover:border-[#F4F4F5] transition-colors"
              >
                <span>LinkedIn{mentor.isDemo ? " (Demo)" : ""}</span>
                <ExternalLink className="h-3.5 w-3.5" />
              </a>

              <button
                type="button"
                onClick={() => openRequest(mentor)}
                className="inline-flex items-center gap-2 rounded-lg bg-[#0A0A0A] px-5 py-2.5 text-xs font-semibold text-white hover:bg-[#27272A] dark:bg-[#F4F4F5] dark:text-[#09090B] dark:hover:bg-white transition-all cursor-pointer"
              >
                <span>Request Mentorship</span>
                <ArrowUpRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* MAIN PROFILE BODY */}
      <section className="bg-[#F8F9FA] dark:bg-[#09090B] py-12 sm:py-16 text-[#0A0A0A] dark:text-[#F4F4F5]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {mentor.isDemo && (
            <div className="mb-8 flex items-start gap-3 rounded-xl border border-[#E4E4E7] bg-white dark:border-[#27272A] dark:bg-[#121215] px-4 py-3.5">
              <Info className="h-4 w-4 shrink-0 text-[#C25934] mt-0.5" />
              <p className="text-xs sm:text-[13px] leading-relaxed text-[#52525B] dark:text-[#A1A1AA]">
                <strong className="font-semibold text-[#0A0A0A] dark:text-white">
                  Credibility Notice — Demonstration Profile:
                </strong>{" "}
                {mentor.availabilityNote}
              </p>
            </div>
          )}

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-8 space-y-6">
              <div className="rounded-xl border border-[#E4E4E7] bg-white p-6 sm:p-8 dark:border-[#27272A] dark:bg-[#121215]">
                <h2 className="font-display text-xl font-bold text-[#0A0A0A] dark:text-white">
                  Professional Background
                </h2>
                <div className="mt-3.5 space-y-4 text-sm sm:text-[15px] leading-[1.75] text-[#52525B] dark:text-[#A1A1AA]">
                  {mentor.background.map((p, idx) => (
                    <p key={idx}>{p}</p>
                  ))}
                </div>
              </div>

              <div className="rounded-xl border border-[#E4E4E7] bg-white p-6 sm:p-8 dark:border-[#27272A] dark:bg-[#121215]">
                <h2 className="font-display text-xl font-bold text-[#0A0A0A] dark:text-white">
                  Areas of Expertise
                </h2>
                <div className="mt-4 flex flex-wrap gap-2">
                  {mentor.expertise.map((skill) => (
                    <span
                      key={skill}
                      className="rounded-lg border border-[#E4E4E7] bg-[#F8F9FA] dark:border-[#27272A] dark:bg-[#09090B] px-3 py-1.5 font-mono text-xs font-semibold text-[#0A0A0A] dark:text-[#F4F4F5]"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>

              <div className="rounded-xl border border-[#E4E4E7] bg-white p-6 sm:p-8 dark:border-[#27272A] dark:bg-[#121215]">
                <div className="flex items-center gap-2">
                  <Sparkles className="h-5 w-5 text-[#C25934]" />
                  <h2 className="font-display text-xl font-bold text-[#0A0A0A] dark:text-white">
                    Mentorship Topics
                  </h2>
                </div>
                <ul className="mt-4 space-y-3">
                  {mentor.mentorshipTopics.map((topic) => (
                    <li
                      key={topic}
                      className="flex items-start gap-3 text-sm sm:text-[15px] text-[#0A0A0A] dark:text-[#F4F4F5]"
                    >
                      <CheckCircle2 className="h-4 w-4 shrink-0 text-[#C25934] mt-1" />
                      <span>{topic}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <aside className="lg:col-span-4 space-y-5 lg:sticky lg:top-24">
              <div className="rounded-xl border border-[#E4E4E7] bg-white p-6 dark:border-[#27272A] dark:bg-[#121215] space-y-5">
                <h2 className="font-mono text-xs font-semibold uppercase tracking-[0.12em] text-[#C25934]">
                  MENTORSHIP SNAPSHOT
                </h2>

                <dl className="space-y-3.5 text-sm">
                  <div>
                    <dt className="font-mono text-[10.5px] font-semibold uppercase tracking-wider text-[#52525B] dark:text-[#A1A1AA]">
                      Availability Status
                    </dt>
                    <dd className="mt-1 font-semibold text-[#0A0A0A] dark:text-white">
                      {mentor.availabilityStatus}
                    </dd>
                  </div>
                  <div>
                    <dt className="font-mono text-[10.5px] font-semibold uppercase tracking-wider text-[#52525B] dark:text-[#A1A1AA]">
                      Industry &amp; Track
                    </dt>
                    <dd className="mt-1 font-semibold text-[#0A0A0A] dark:text-white">
                      {mentor.industry} · {mentor.careerCategory}
                    </dd>
                  </div>
                  <div>
                    <dt className="font-mono text-[10.5px] font-semibold uppercase tracking-wider text-[#52525B] dark:text-[#A1A1AA]">
                      Experience
                    </dt>
                    <dd className="mt-1 font-semibold text-[#0A0A0A] dark:text-white">
                      {mentor.yearsOfExperience}+ years (
                      {mentor.experienceBucket})
                    </dd>
                  </div>
                  <div>
                    <dt className="font-mono text-[10.5px] font-semibold uppercase tracking-wider text-[#52525B] dark:text-[#A1A1AA]">
                      Preferred Session Formats
                    </dt>
                    <dd className="mt-1.5 flex flex-wrap gap-1.5">
                      {mentor.preferredFormats.map((fmt) => (
                        <span
                          key={fmt}
                          className="rounded border border-[#E4E4E7] bg-[#F8F9FA] dark:border-[#27272A] dark:bg-[#09090B] px-2.5 py-1 text-xs font-medium text-[#0A0A0A] dark:text-[#F4F4F5]"
                        >
                          {fmt}
                        </span>
                      ))}
                    </dd>
                  </div>
                </dl>

                <button
                  type="button"
                  onClick={() => openRequest(mentor)}
                  className="w-full inline-flex items-center justify-center gap-2 rounded-lg bg-[#0A0A0A] px-5 py-3.5 text-sm font-semibold text-white hover:bg-[#27272A] dark:bg-[#F4F4F5] dark:text-[#09090B] dark:hover:bg-white transition-all cursor-pointer"
                >
                  <span>Request Mentorship</span>
                  <ArrowUpRight className="h-4 w-4" />
                </button>
              </div>

              <div className="rounded-xl border border-[#E4E4E7] bg-white p-6 dark:border-[#27272A] dark:bg-[#121215] space-y-3">
                <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.12em] text-[#52525B] dark:text-[#A1A1AA]">
                  Related on FounderRoles
                </p>
                {careerPathSlug && (
                  <Link
                    href={`/career-paths/${careerPathSlug}`}
                    className="flex items-center justify-between rounded-lg border border-[#E4E4E7] bg-[#F8F9FA] dark:border-[#27272A] dark:bg-[#09090B] px-4 py-3 text-xs font-semibold text-[#0A0A0A] dark:text-[#F4F4F5] hover:border-[#0A0A0A] dark:hover:border-[#F4F4F5] transition-colors"
                  >
                    <span>Read {mentor.careerCategory} Career Guide</span>
                    <ArrowUpRight className="h-4 w-4" />
                  </Link>
                )}
                <Link
                  href={`/opportunities?category=${encodeURIComponent(
                    mentor.careerCategory
                  )}`}
                  className="flex items-center justify-between rounded-lg border border-[#E4E4E7] bg-[#F8F9FA] dark:border-[#27272A] dark:bg-[#09090B] px-4 py-3 text-xs font-semibold text-[#0A0A0A] dark:text-[#F4F4F5] hover:border-[#0A0A0A] dark:hover:border-[#F4F4F5] transition-colors"
                >
                  <span>Browse {mentor.careerCategory} Opportunities</span>
                  <ArrowUpRight className="h-4 w-4" />
                </Link>
              </div>
            </aside>
          </div>

          {relatedMentors.length > 0 && (
            <div className="mt-16 pt-12 border-t border-[#E4E4E7] dark:border-[#27272A]">
              <div className="flex flex-wrap items-end justify-between gap-4">
                <div>
                  <span className="font-mono text-xs font-semibold uppercase tracking-[0.14em] text-[#C25934]">
                    EXPLORE MORE PROFILES
                  </span>
                  <h2 className="mt-2 font-display text-2xl sm:text-3xl font-bold text-[#0A0A0A] dark:text-white">
                    More Operator Archetypes
                  </h2>
                </div>
                <Link
                  href="/mentorship"
                  className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold uppercase tracking-[0.06em] text-[#0A0A0A] dark:text-[#F4F4F5] hover:text-[#C25934]"
                >
                  <span>View all mentors</span>
                  <ArrowUpRight className="h-4 w-4" />
                </Link>
              </div>

              <div className="mt-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                {relatedMentors.map((item) => (
                  <MentorCard
                    key={item.id}
                    mentor={item}
                    onRequestMentorship={openRequest}
                  />
                ))}
              </div>
            </div>
          )}
        </div>
      </section>

      <MentorshipRequestModal
        open={requestOpen}
        onClose={() => setRequestOpen(false)}
        mentor={selectedMentor}
      />
    </>
  );
}
