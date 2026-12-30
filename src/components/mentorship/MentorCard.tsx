"use client";

import React from "react";
import Link from "next/link";
import {
  ArrowUpRight,
  Briefcase,
  Building2,
  Clock,
  ExternalLink,
  Sparkles,
} from "lucide-react";
import type { MentorProfile } from "@/types/mentor";

interface MentorCardProps {
  mentor: MentorProfile;
  onRequestMentorship: (mentor: MentorProfile) => void;
}

export function MentorCard({ mentor, onRequestMentorship }: MentorCardProps) {
  const isAvailable = mentor.availabilityStatus === "Available";

  return (
    <article className="group relative flex flex-col justify-between rounded-xl border border-[#E4E4E7] bg-white p-6 hover:border-[#0A0A0A] dark:border-[#27272A] dark:bg-[#121215] dark:hover:border-[#F4F4F5] transition-all duration-200">
      <div>
        {/* Status & Demo Badges */}
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span
            className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 font-mono text-[10.5px] font-semibold uppercase tracking-[0.06em] ${
              isAvailable
                ? "border-emerald-200 bg-emerald-50 text-emerald-800 dark:border-emerald-900/60 dark:bg-emerald-950/50 dark:text-emerald-300"
                : "border-[#E4E4E7] bg-[#F8F9FA] text-[#52525B] dark:border-[#27272A] dark:bg-[#09090B] dark:text-[#A1A1AA]"
            }`}
          >
            <span
              className={`h-1.5 w-1.5 rounded-full ${
                isAvailable ? "bg-emerald-500" : "bg-[#C25934]"
              }`}
            />
            <span>{mentor.availabilityStatus}</span>
          </span>

          {mentor.isDemo && (
            <span className="rounded-full border border-[#E4E4E7] bg-[#F8F9FA] dark:border-[#27272A] dark:bg-[#09090B] px-2.5 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-[0.08em] text-[#52525B] dark:text-[#A1A1AA]">
              Demo Profile
            </span>
          )}
        </div>

        {/* Monochrome Avatar Plate + Identity */}
        <div className="mt-4 flex items-start gap-3.5">
          <div className="relative flex h-12 w-12 shrink-0 items-center justify-center overflow-hidden rounded-lg border border-[#E4E4E7] bg-[#0A0A0A] font-display text-sm font-bold tracking-wider text-white dark:border-[#27272A] dark:bg-[#F4F4F5] dark:text-[#09090B]">
            {mentor.avatarUrl ? (
              <img
                src={mentor.avatarUrl}
                alt={`${mentor.fullName} profile picture`}
                className="h-full w-full object-cover"
              />
            ) : (
              <span>{mentor.initials}</span>
            )}
          </div>

          <div className="min-w-0 flex-1">
            <Link
              href={`/mentorship/${mentor.slug}`}
              className="block font-display text-lg font-bold text-[#0A0A0A] dark:text-white group-hover:underline decoration-[#E4E4E7] dark:decoration-[#27272A] underline-offset-4 truncate"
            >
              {mentor.fullName}
            </Link>
            <p className="mt-0.5 text-xs font-semibold text-[#0A0A0A] dark:text-[#F4F4F5] leading-snug">
              {mentor.designation}
            </p>
            <p className="mt-0.5 flex items-center gap-1.5 text-xs text-[#52525B] dark:text-[#A1A1AA] truncate">
              <Building2 className="h-3.5 w-3.5 shrink-0" />
              <span className="truncate">{mentor.company}</span>
            </p>
          </div>
        </div>

        {/* Background Summary */}
        <p className="mt-4 text-xs sm:text-[13px] leading-relaxed text-[#52525B] dark:text-[#A1A1AA]">
          {mentor.shortBio}
        </p>

        {/* Key Metadata Bar */}
        <div className="mt-4 flex flex-wrap items-center gap-2 font-mono text-[10.5px]">
          <span className="inline-flex items-center gap-1 rounded border border-[#E4E4E7] bg-[#F8F9FA] dark:border-[#27272A] dark:bg-[#09090B] px-2.5 py-1 font-semibold text-[#0A0A0A] dark:text-[#F4F4F5]">
            <Briefcase className="h-3 w-3" />
            {mentor.careerCategory}
          </span>
          <span className="inline-flex items-center gap-1 rounded border border-[#E4E4E7] bg-white dark:border-[#27272A] dark:bg-[#121215] px-2.5 py-1 font-medium text-[#52525B] dark:text-[#A1A1AA]">
            <Clock className="h-3 w-3" />
            {mentor.yearsOfExperience}+ YRS
          </span>
          <span className="inline-flex items-center rounded border border-[#E4E4E7] bg-white dark:border-[#27272A] dark:bg-[#121215] px-2.5 py-1 font-medium text-[#52525B] dark:text-[#A1A1AA]">
            {mentor.industry}
          </span>
        </div>

        {/* Areas of Expertise */}
        <div className="mt-4">
          <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.1em] text-[#52525B] dark:text-[#A1A1AA]">
            Areas of Expertise
          </p>
          <div className="mt-2 flex flex-wrap gap-1.5">
            {mentor.expertise.map((tag) => (
              <span
                key={tag}
                className="rounded border border-[#E4E4E7] bg-[#F8F9FA] dark:border-[#27272A] dark:bg-[#09090B] px-2 py-0.5 font-mono text-[10.5px] text-[#52525B] dark:text-[#A1A1AA]"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>

        {/* Mentorship Topics Preview */}
        <div className="mt-4 rounded-lg border border-[#E4E4E7] bg-[#F8F9FA] dark:border-[#27272A] dark:bg-[#09090B] p-3.5">
          <p className="flex items-center gap-1.5 font-mono text-[10px] font-semibold uppercase tracking-[0.1em] text-[#52525B] dark:text-[#A1A1AA]">
            <Sparkles className="h-3 w-3 text-[#C25934]" />
            <span>Mentorship Topics</span>
          </p>
          <ul className="mt-2 space-y-1">
            {mentor.mentorshipTopics.slice(0, 2).map((topic) => (
              <li
                key={topic}
                className="flex items-start gap-2 text-xs text-[#0A0A0A] dark:text-[#F4F4F5]"
              >
                <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-[#C25934]" />
                <span className="line-clamp-1">{topic}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Footer Actions */}
      <div className="mt-5 pt-4 border-t border-[#E4E4E7] dark:border-[#27272A] space-y-3">
        <div className="flex items-center justify-between font-mono text-[11px]">
          <a
            href={mentor.linkedinUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 font-medium text-[#52525B] hover:text-[#0A0A0A] dark:text-[#A1A1AA] dark:hover:text-white transition-colors"
          >
            <span>LinkedIn{mentor.isDemo ? " (Demo)" : ""}</span>
            <ExternalLink className="h-3 w-3" />
          </a>

          <Link
            href={`/mentorship/${mentor.slug}`}
            className="inline-flex items-center gap-1 font-semibold uppercase tracking-[0.06em] text-[#0A0A0A] dark:text-[#F4F4F5] hover:text-[#C25934] transition-colors"
          >
            <span>View Profile</span>
            <ArrowUpRight className="h-3.5 w-3.5" />
          </Link>
        </div>

        <button
          type="button"
          onClick={() => onRequestMentorship(mentor)}
          className="w-full inline-flex items-center justify-center gap-1.5 rounded-lg bg-[#0A0A0A] px-4 py-2.5 text-xs font-semibold text-white hover:bg-[#27272A] dark:bg-[#F4F4F5] dark:text-[#09090B] dark:hover:bg-white transition-colors cursor-pointer"
        >
          <span>Request Mentorship</span>
          <ArrowUpRight className="h-3.5 w-3.5" />
        </button>
      </div>
    </article>
  );
}
