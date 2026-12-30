"use client";

import React from "react";
import Link from "next/link";
import {
  ArrowUpRight,
  Bookmark,
  Briefcase,
  Building2,
  CalendarClock,
  Clock,
  GraduationCap,
  MapPin,
  Wallet,
} from "lucide-react";
import type { Opportunity } from "@/types/opportunity";
import {
  formatDisplayDate,
  getRelativePostedLabel,
} from "@/data/opportunities";
import { VerificationBadge } from "./VerificationBadge";

interface OpportunityCardProps {
  opportunity: Opportunity;
  isSaved: boolean;
  onToggleSave: (id: string) => void;
}

export function OpportunityCard({
  opportunity,
  isSaved,
  onToggleSave,
}: OpportunityCardProps) {
  const isExpired = opportunity.verificationStatus === "expired";

  return (
    <article
      className={`group relative flex flex-col justify-between rounded-xl border p-6 transition-all duration-200 ${
        isExpired
          ? "border-[#E4E4E7] bg-[#F8F9FA]/70 opacity-80 dark:border-[#27272A] dark:bg-[#121215]/60"
          : "border-[#E4E4E7] bg-white hover:border-[#0A0A0A] dark:border-[#27272A] dark:bg-[#121215] dark:hover:border-[#F4F4F5]"
      }`}
    >
      <div>
        {/* Top Meta Row */}
        <div className="flex items-start justify-between gap-2">
          <div className="flex flex-wrap items-center gap-2">
            <VerificationBadge status={opportunity.verificationStatus} />
            {opportunity.isDemo && (
              <span className="rounded-full border border-[#E4E4E7] bg-[#F8F9FA] dark:border-[#27272A] dark:bg-[#09090B] px-2.5 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-[0.08em] text-[#52525B] dark:text-[#A1A1AA]">
                Demo Listing
              </span>
            )}
          </div>

          <button
            type="button"
            onClick={() => onToggleSave(opportunity.id)}
            aria-label={
              isSaved
                ? `Remove ${opportunity.title} from saved opportunities`
                : `Save ${opportunity.title}`
            }
            aria-pressed={isSaved}
            className={`inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border transition-colors cursor-pointer ${
              isSaved
                ? "border-[#0A0A0A] bg-[#0A0A0A] text-white dark:border-[#F4F4F5] dark:bg-[#F4F4F5] dark:text-[#09090B]"
                : "border-[#E4E4E7] bg-white text-[#52525B] hover:border-[#0A0A0A] hover:text-[#0A0A0A] dark:border-[#27272A] dark:bg-[#09090B] dark:text-[#A1A1AA] dark:hover:border-[#F4F4F5] dark:hover:text-[#F4F4F5]"
            }`}
          >
            <Bookmark
              className={`h-4 w-4 ${isSaved ? "fill-current" : ""}`}
            />
          </button>
        </div>

        {/* Company Logo + Name + Role Title */}
        <div className="mt-4 flex items-start gap-3.5">
          <div className="flex h-11 w-11 shrink-0 items-center justify-center overflow-hidden rounded-lg border border-[#E4E4E7] bg-[#0A0A0A] font-display text-xs font-bold tracking-wider text-white dark:border-[#27272A] dark:bg-[#F4F4F5] dark:text-[#09090B]">
            {opportunity.company.logoUrl ? (
              <img
                src={opportunity.company.logoUrl}
                alt={`${opportunity.company.name} logo`}
                className="h-full w-full object-contain"
              />
            ) : (
              opportunity.company.initials
            )}
          </div>

          <div className="min-w-0 flex-1">
            <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5">
              <p className="text-sm font-semibold text-[#0A0A0A] dark:text-[#F4F4F5] truncate">
                {opportunity.company.name}
              </p>
              <span className="text-[#E4E4E7] dark:text-[#27272A]">·</span>
              <span className="text-xs text-[#52525B] dark:text-[#A1A1AA]">
                {opportunity.company.stage}
              </span>
            </div>

            <Link
              href={`/opportunities/${opportunity.slug}`}
              className="mt-1 block font-display text-lg sm:text-[19px] font-bold leading-snug text-[#0A0A0A] dark:text-white group-hover:underline decoration-[#E4E4E7] dark:decoration-[#27272A] underline-offset-4"
            >
              {opportunity.title}
            </Link>
          </div>
        </div>

        {/* Role Category + Employment Type + Work Mode Badges */}
        <div className="mt-4 flex flex-wrap items-center gap-2">
          <span className="inline-flex items-center rounded border border-[#E4E4E7] bg-[#F8F9FA] dark:border-[#27272A] dark:bg-[#09090B] px-2.5 py-1 font-mono text-[10.5px] font-semibold uppercase tracking-[0.06em] text-[#0A0A0A] dark:text-[#F4F4F5]">
            {opportunity.category}
          </span>
          <span className="inline-flex items-center gap-1 rounded border border-[#E4E4E7] bg-white dark:border-[#27272A] dark:bg-[#121215] px-2.5 py-1 font-mono text-[10.5px] font-medium text-[#52525B] dark:text-[#A1A1AA]">
            <Briefcase className="h-3 w-3" />
            {opportunity.employmentType}
          </span>
          <span className="inline-flex items-center gap-1 rounded border border-[#E4E4E7] bg-white dark:border-[#27272A] dark:bg-[#121215] px-2.5 py-1 font-mono text-[10.5px] font-medium text-[#52525B] dark:text-[#A1A1AA]">
            <Building2 className="h-3 w-3" />
            {opportunity.workMode}
          </span>
        </div>

        {/* Structured Details Grid */}
        <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-2.5 rounded-lg border border-[#E4E4E7] bg-[#F8F9FA] dark:border-[#27272A] dark:bg-[#09090B] p-3.5 text-xs text-[#52525B] dark:text-[#A1A1AA]">
          <div className="flex items-center gap-2 min-w-0">
            <MapPin className="h-3.5 w-3.5 shrink-0" />
            <span className="truncate">{opportunity.location}</span>
          </div>

          <div className="flex items-center gap-2 min-w-0">
            <GraduationCap className="h-3.5 w-3.5 shrink-0" />
            <span className="truncate">Exp: {opportunity.experience}</span>
          </div>

          <div className="flex items-center gap-2 min-w-0 sm:col-span-2">
            <Wallet className="h-3.5 w-3.5 shrink-0" />
            <span className="truncate">
              {opportunity.compensationType === "Not disclosed" ? (
                <span className="italic">Compensation not disclosed</span>
              ) : opportunity.compensationType === "Unpaid" ? (
                <span className="font-medium text-[#0A0A0A] dark:text-[#F4F4F5]">
                  {opportunity.compensationDisplay ?? "Unpaid"}
                </span>
              ) : (
                <strong className="font-mono font-semibold text-[#0A0A0A] dark:text-white">
                  {opportunity.compensationDisplay}
                </strong>
              )}
            </span>
          </div>
        </div>

        {/* Skill Preview Chips */}
        <div className="mt-4 flex flex-wrap gap-1.5">
          {opportunity.skills.slice(0, 3).map((skill) => (
            <span
              key={skill}
              className="rounded border border-[#E4E4E7] bg-[#F8F9FA] dark:border-[#27272A] dark:bg-[#09090B] px-2 py-0.5 font-mono text-[10.5px] text-[#52525B] dark:text-[#A1A1AA]"
            >
              {skill}
            </span>
          ))}
          {opportunity.skills.length > 3 && (
            <span className="rounded border border-[#E4E4E7] bg-[#F8F9FA] dark:border-[#27272A] dark:bg-[#09090B] px-2 py-0.5 font-mono text-[10.5px] text-[#52525B] dark:text-[#A1A1AA]">
              +{opportunity.skills.length - 3} more
            </span>
          )}
        </div>
      </div>

      {/* Footer */}
      <div className="mt-5 pt-4 border-t border-[#E4E4E7] dark:border-[#27272A] space-y-3.5">
        <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-[11px] text-[#52525B] dark:text-[#A1A1AA]">
          <span className="inline-flex items-center gap-1.5">
            <Clock className="h-3.5 w-3.5" />
            <span>{getRelativePostedLabel(opportunity.postedAt)}</span>
          </span>
          <span
            className={`inline-flex items-center gap-1.5 font-medium ${
              isExpired
                ? "line-through"
                : "text-[#0A0A0A] dark:text-[#F4F4F5]"
            }`}
          >
            <CalendarClock className="h-3.5 w-3.5 text-[#C25934]" />
            <span>
              {isExpired ? "Closed " : "Apply by "}
              {formatDisplayDate(opportunity.deadline)}
            </span>
          </span>
        </div>

        <div className="flex items-center gap-2.5">
          <Link
            href={`/opportunities/${opportunity.slug}`}
            className="flex-1 inline-flex items-center justify-center rounded-lg border border-[#E4E4E7] bg-white px-3.5 py-2.5 text-xs font-semibold text-[#0A0A0A] hover:border-[#0A0A0A] dark:border-[#27272A] dark:bg-[#09090B] dark:text-[#F4F4F5] dark:hover:border-[#F4F4F5] transition-colors"
          >
            View Details
          </Link>

          {isExpired ? (
            <span className="flex-1 inline-flex items-center justify-center rounded-lg border border-[#E4E4E7] bg-[#F8F9FA] px-3.5 py-2.5 text-xs font-semibold text-[#52525B] dark:border-[#27272A] dark:bg-[#09090B] dark:text-[#A1A1AA] cursor-not-allowed">
              Role Expired
            </span>
          ) : (
            <a
              href={opportunity.applicationUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 inline-flex items-center justify-center gap-1.5 rounded-lg bg-[#0A0A0A] px-3.5 py-2.5 text-xs font-semibold text-white hover:bg-[#27272A] dark:bg-[#F4F4F5] dark:text-[#09090B] dark:hover:bg-white active:scale-[0.98] transition-all"
            >
              <span>Apply Now</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          )}
        </div>
      </div>
    </article>
  );
}
