"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowUpRight,
  Bookmark,
  Briefcase,
  Building2,
  CalendarClock,
  Check,
  CheckCircle2,
  Clock,
  ExternalLink,
  GraduationCap,
  Info,
  MapPin,
  Share2,
  Users,
  Wallet,
} from "lucide-react";
import {
  VERIFICATION_METADATA,
  type Opportunity,
} from "@/types/opportunity";
import {
  formatDisplayDate,
  getRelativePostedLabel,
} from "@/data/opportunities";
import { VerificationBadge } from "./VerificationBadge";
import { OpportunityCard } from "./OpportunityCard";

const SAVED_STORAGE_KEY = "founderroles_saved_opportunities_v1";

interface OpportunityDetailsProps {
  opportunity: Opportunity;
  similarOpportunities: Opportunity[];
}

export function OpportunityDetails({
  opportunity,
  similarOpportunities,
}: OpportunityDetailsProps) {
  const [savedIds, setSavedIds] = useState<string[]>([]);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(SAVED_STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed)) setSavedIds(parsed);
      }
    } catch {
      // ignore
    }
  }, []);

  const toggleSave = (id: string) => {
    setSavedIds((prev) => {
      const next = prev.includes(id)
        ? prev.filter((x) => x !== id)
        : [...prev, id];
      try {
        window.localStorage.setItem(SAVED_STORAGE_KEY, JSON.stringify(next));
      } catch {
        // ignore
      }
      return next;
    });
  };

  const handleCopyLink = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // ignore
    }
  };

  const isSaved = savedIds.includes(opportunity.id);
  const isExpired = opportunity.verificationStatus === "expired";
  const verificationMeta =
    VERIFICATION_METADATA[opportunity.verificationStatus];

  return (
    <>
      {/* TOP ARCHITECTURAL HEADER */}
      <section className="relative overflow-hidden bg-[#F8F9FA] dark:bg-[#09090B] bg-dossier-dots pt-12 pb-12 sm:pt-16 sm:pb-14 border-b border-[#E4E4E7] dark:border-[#27272A]">
        <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,rgba(248,249,250,0.85)_0%,rgba(248,249,250,0.94)_100%)] dark:bg-[linear-gradient(180deg,rgba(9,9,11,0.85)_0%,rgba(9,9,11,0.94)_100%)]" />

        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-center gap-2 font-mono text-[11px] uppercase tracking-[0.08em] text-[#52525B] dark:text-[#A1A1AA]">
            <Link
              href="/opportunities"
              className="inline-flex items-center gap-1.5 font-semibold text-[#0A0A0A] dark:text-[#F4F4F5] hover:text-[#C25934] transition-colors"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              <span>All Opportunities</span>
            </Link>
            <span>/</span>
            <span>{opportunity.category}</span>
            <span>/</span>
            <span className="text-[#0A0A0A] dark:text-white truncate max-w-xs">
              {opportunity.title}
            </span>
          </div>

          <div className="mt-7 flex flex-col lg:flex-row lg:items-start justify-between gap-6">
            <div className="flex items-start gap-4 sm:gap-5">
              <div className="flex h-14 w-14 sm:h-16 sm:w-16 shrink-0 items-center justify-center overflow-hidden rounded-xl border border-[#E4E4E7] bg-[#0A0A0A] font-display text-base font-bold tracking-wider text-white dark:border-[#27272A] dark:bg-[#F4F4F5] dark:text-[#09090B]">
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

              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <VerificationBadge
                    status={opportunity.verificationStatus}
                    size="md"
                  />
                  {opportunity.isDemo && (
                    <span className="rounded-full border border-[#E4E4E7] bg-white dark:border-[#27272A] dark:bg-[#121215] px-2.5 py-0.5 font-mono text-[10.5px] font-semibold uppercase tracking-[0.08em] text-[#52525B] dark:text-[#A1A1AA]">
                      Demo Listing
                    </span>
                  )}
                  <span className="rounded-full border border-[#E4E4E7] bg-white dark:border-[#27272A] dark:bg-[#121215] px-2.5 py-0.5 font-mono text-[10.5px] font-semibold uppercase tracking-[0.08em] text-[#0A0A0A] dark:text-[#F4F4F5]">
                    {opportunity.category}
                  </span>
                </div>

                <h1 className="mt-3 font-display text-2xl sm:text-4xl font-bold leading-tight tracking-[-0.03em] text-[#0A0A0A] dark:text-white">
                  {opportunity.title}
                </h1>

                <p className="mt-1.5 text-sm sm:text-base text-[#52525B] dark:text-[#A1A1AA]">
                  <strong className="font-semibold text-[#0A0A0A] dark:text-[#F4F4F5]">
                    {opportunity.company.name}
                  </strong>{" "}
                  · {opportunity.company.sector} · {opportunity.company.stage}
                </p>

                <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs sm:text-sm text-[#52525B] dark:text-[#A1A1AA]">
                  <span className="inline-flex items-center gap-1.5">
                    <MapPin className="h-4 w-4 text-[#0A0A0A] dark:text-[#F4F4F5]" />
                    {opportunity.location}
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <Briefcase className="h-4 w-4 text-[#0A0A0A] dark:text-[#F4F4F5]" />
                    {opportunity.employmentType}
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <Building2 className="h-4 w-4 text-[#0A0A0A] dark:text-[#F4F4F5]" />
                    {opportunity.workMode}
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <Clock className="h-4 w-4" />
                    {getRelativePostedLabel(opportunity.postedAt)}
                  </span>
                </div>
              </div>
            </div>

            {/* Header Actions */}
            <div className="flex flex-wrap items-center gap-2.5 shrink-0">
              <button
                type="button"
                onClick={() => toggleSave(opportunity.id)}
                className={`inline-flex items-center gap-2 rounded-lg border px-4 py-2.5 text-xs font-semibold transition-all cursor-pointer ${
                  isSaved
                    ? "border-[#0A0A0A] bg-[#0A0A0A] text-white dark:border-[#F4F4F5] dark:bg-[#F4F4F5] dark:text-[#09090B]"
                    : "border-[#E4E4E7] bg-white text-[#0A0A0A] hover:border-[#0A0A0A] dark:border-[#27272A] dark:bg-[#121215] dark:text-[#F4F4F5] dark:hover:border-[#F4F4F5]"
                }`}
              >
                <Bookmark
                  className={`h-4 w-4 ${isSaved ? "fill-current" : ""}`}
                />
                <span>{isSaved ? "Saved" : "Save Role"}</span>
              </button>

              <button
                type="button"
                onClick={handleCopyLink}
                className="inline-flex items-center gap-2 rounded-lg border border-[#E4E4E7] bg-white px-4 py-2.5 text-xs font-semibold text-[#0A0A0A] hover:border-[#0A0A0A] dark:border-[#27272A] dark:bg-[#121215] dark:text-[#F4F4F5] dark:hover:border-[#F4F4F5] transition-all cursor-pointer"
              >
                {copied ? (
                  <>
                    <Check className="h-4 w-4 text-emerald-600 dark:text-emerald-400" />
                    <span>Link Copied</span>
                  </>
                ) : (
                  <>
                    <Share2 className="h-4 w-4 text-[#52525B] dark:text-[#A1A1AA]" />
                    <span>Share</span>
                  </>
                )}
              </button>

              {isExpired ? (
                <span className="inline-flex items-center gap-2 rounded-lg border border-[#E4E4E7] bg-[#F8F9FA] px-5 py-2.5 text-xs font-semibold text-[#52525B] dark:border-[#27272A] dark:bg-[#121215] dark:text-[#A1A1AA] cursor-not-allowed">
                  Applications Closed
                </span>
              ) : (
                <a
                  href={opportunity.applicationUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-lg bg-[#0A0A0A] px-5 py-2.5 text-xs font-semibold text-white hover:bg-[#27272A] dark:bg-[#F4F4F5] dark:text-[#09090B] dark:hover:bg-white transition-all"
                >
                  <span>Apply Now</span>
                  <ArrowUpRight className="h-4 w-4" />
                </a>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* BODY CONTENT + SIDEBAR */}
      <section className="bg-[#F8F9FA] dark:bg-[#09090B] py-12 sm:py-16 text-[#0A0A0A] dark:text-[#F4F4F5]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {opportunity.isDemo && (
            <div className="mb-8 flex items-start gap-3 rounded-xl border border-[#E4E4E7] bg-white dark:border-[#27272A] dark:bg-[#121215] px-4 py-3.5">
              <Info className="h-4 w-4 shrink-0 text-[#C25934] mt-0.5" />
              <p className="text-xs sm:text-[13px] leading-relaxed text-[#52525B] dark:text-[#A1A1AA]">
                <strong className="font-semibold text-[#0A0A0A] dark:text-white">
                  Sample Opportunity Preview:
                </strong>{" "}
                This page displays a clearly labelled development demo listing.
                The Apply Now button opens the listing&apos;s associated sample
                application URL ({opportunity.applicationUrl}).
              </p>
            </div>
          )}

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* LEFT MAIN CONTENT */}
            <div className="lg:col-span-8 space-y-6">
              <div className="rounded-xl border border-[#E4E4E7] bg-white p-6 sm:p-8 dark:border-[#27272A] dark:bg-[#121215]">
                <h2 className="font-display text-xl font-bold text-[#0A0A0A] dark:text-white">
                  Company Overview
                </h2>
                <p className="mt-3 text-sm sm:text-[15px] leading-[1.75] text-[#52525B] dark:text-[#A1A1AA]">
                  {opportunity.company.overview}
                </p>
                <div className="mt-5 flex flex-wrap items-center gap-3 text-xs">
                  <span className="inline-flex items-center gap-1.5 rounded-lg border border-[#E4E4E7] bg-[#F8F9FA] dark:border-[#27272A] dark:bg-[#09090B] px-3 py-1.5 font-medium text-[#0A0A0A] dark:text-[#F4F4F5]">
                    <Users className="h-3.5 w-3.5 text-[#C25934]" />
                    {opportunity.company.teamSize}
                  </span>
                  <span className="inline-flex items-center gap-1.5 rounded-lg border border-[#E4E4E7] bg-[#F8F9FA] dark:border-[#27272A] dark:bg-[#09090B] px-3 py-1.5 font-medium text-[#0A0A0A] dark:text-[#F4F4F5]">
                    Stage: {opportunity.company.stage}
                  </span>
                  <a
                    href={opportunity.company.website}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-lg border border-[#E4E4E7] bg-white dark:border-[#27272A] dark:bg-[#09090B] px-3 py-1.5 font-semibold text-[#0A0A0A] dark:text-[#F4F4F5] hover:border-[#0A0A0A] dark:hover:border-[#F4F4F5] transition-colors"
                  >
                    <span>Company Website</span>
                    <ExternalLink className="h-3 w-3" />
                  </a>
                </div>
              </div>

              <div className="rounded-xl border border-[#E4E4E7] bg-white p-6 sm:p-8 dark:border-[#27272A] dark:bg-[#121215]">
                <h2 className="font-display text-xl font-bold text-[#0A0A0A] dark:text-white">
                  Role Description
                </h2>
                <div className="mt-3 space-y-4 text-sm sm:text-[15px] leading-[1.75] text-[#52525B] dark:text-[#A1A1AA]">
                  {opportunity.description.map((paragraph, idx) => (
                    <p key={idx}>{paragraph}</p>
                  ))}
                </div>
              </div>

              <div className="rounded-xl border border-[#E4E4E7] bg-white p-6 sm:p-8 dark:border-[#27272A] dark:bg-[#121215]">
                <h2 className="font-display text-xl font-bold text-[#0A0A0A] dark:text-white">
                  Key Responsibilities
                </h2>
                <ul className="mt-4 space-y-3">
                  {opportunity.responsibilities.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-3 text-sm sm:text-[15px] leading-relaxed text-[#0A0A0A] dark:text-[#F4F4F5]"
                    >
                      <CheckCircle2 className="h-4 w-4 shrink-0 text-[#C25934] mt-1" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="rounded-xl border border-[#E4E4E7] bg-white p-6 sm:p-8 dark:border-[#27272A] dark:bg-[#121215] space-y-7">
                <div>
                  <h2 className="font-display text-xl font-bold text-[#0A0A0A] dark:text-white">
                    Required Skills
                  </h2>
                  <div className="mt-4 flex flex-wrap gap-2">
                    {opportunity.skills.map((skill) => (
                      <span
                        key={skill}
                        className="rounded-lg border border-[#E4E4E7] bg-[#F8F9FA] dark:border-[#27272A] dark:bg-[#09090B] px-3 py-1.5 font-mono text-xs font-semibold text-[#0A0A0A] dark:text-[#F4F4F5]"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="pt-6 border-t border-[#E4E4E7] dark:border-[#27272A]">
                  <h2 className="font-display text-xl font-bold text-[#0A0A0A] dark:text-white">
                    Eligibility Criteria
                  </h2>
                  <ul className="mt-4 space-y-2.5">
                    {opportunity.eligibility.map((criterion) => (
                      <li
                        key={criterion}
                        className="flex items-start gap-3 text-sm sm:text-[15px] leading-relaxed text-[#0A0A0A] dark:text-[#F4F4F5]"
                      >
                        <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#C25934]" />
                        <span>{criterion}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="rounded-xl border border-[#E4E4E7] bg-white p-6 sm:p-8 dark:border-[#27272A] dark:bg-[#121215]">
                <h2 className="font-display text-xl font-bold text-[#0A0A0A] dark:text-white">
                  Application Instructions
                </h2>
                <ol className="mt-4 space-y-3">
                  {opportunity.applicationInstructions.map((step, idx) => (
                    <li
                      key={step}
                      className="flex items-start gap-3 text-sm sm:text-[15px] leading-relaxed text-[#0A0A0A] dark:text-[#F4F4F5]"
                    >
                      <span className="inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-md bg-[#0A0A0A] font-mono text-xs font-bold text-white dark:bg-[#F4F4F5] dark:text-[#09090B]">
                        {idx + 1}
                      </span>
                      <span>{step}</span>
                    </li>
                  ))}
                </ol>

                <div className="mt-6 pt-6 border-t border-[#E4E4E7] dark:border-[#27272A] flex flex-wrap items-center justify-between gap-4">
                  <div className="font-mono text-xs text-[#52525B] dark:text-[#A1A1AA]">
                    Application deadline:{" "}
                    <strong className="text-[#0A0A0A] dark:text-white">
                      {formatDisplayDate(opportunity.deadline)}
                    </strong>
                  </div>

                  {isExpired ? (
                    <span className="inline-flex items-center rounded-lg bg-[#F8F9FA] dark:bg-[#09090B] border border-[#E4E4E7] dark:border-[#27272A] px-5 py-2.5 text-xs font-semibold text-[#52525B] dark:text-[#A1A1AA] cursor-not-allowed">
                      Role Expired
                    </span>
                  ) : (
                    <a
                      href={opportunity.applicationUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-lg bg-[#0A0A0A] px-6 py-3 text-sm font-semibold text-white hover:bg-[#27272A] dark:bg-[#F4F4F5] dark:text-[#09090B] dark:hover:bg-white transition-all"
                    >
                      <span>Apply Now</span>
                      <ArrowUpRight className="h-4 w-4" />
                    </a>
                  )}
                </div>
              </div>
            </div>

            {/* RIGHT STICKY SNAPSHOT SIDEBAR */}
            <aside className="lg:col-span-4 space-y-5 lg:sticky lg:top-24">
              <div className="rounded-xl border border-[#E4E4E7] bg-white p-6 dark:border-[#27272A] dark:bg-[#121215]">
                <h2 className="font-mono text-xs font-semibold uppercase tracking-[0.12em] text-[#C25934]">
                  ROLE SNAPSHOT
                </h2>

                <dl className="mt-5 space-y-4 text-sm">
                  <div className="flex items-start gap-3">
                    <Wallet className="h-4 w-4 shrink-0 text-[#52525B] dark:text-[#A1A1AA] mt-0.5" />
                    <div>
                      <dt className="font-mono text-[10.5px] font-semibold uppercase tracking-wider text-[#52525B] dark:text-[#A1A1AA]">
                        Compensation
                      </dt>
                      <dd className="mt-0.5 font-semibold text-[#0A0A0A] dark:text-white">
                        {opportunity.compensationType === "Not disclosed"
                          ? "Not disclosed"
                          : opportunity.compensationDisplay ??
                            opportunity.compensationType}
                      </dd>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <Building2 className="h-4 w-4 shrink-0 text-[#52525B] dark:text-[#A1A1AA] mt-0.5" />
                    <div>
                      <dt className="font-mono text-[10.5px] font-semibold uppercase tracking-wider text-[#52525B] dark:text-[#A1A1AA]">
                        Work Arrangement
                      </dt>
                      <dd className="mt-0.5 text-[#52525B] dark:text-[#A1A1AA] leading-snug">
                        <span className="font-semibold text-[#0A0A0A] dark:text-white">
                          {opportunity.workMode}
                        </span>{" "}
                        — {opportunity.workArrangementDetails}
                      </dd>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <Briefcase className="h-4 w-4 shrink-0 text-[#52525B] dark:text-[#A1A1AA] mt-0.5" />
                    <div>
                      <dt className="font-mono text-[10.5px] font-semibold uppercase tracking-wider text-[#52525B] dark:text-[#A1A1AA]">
                        Employment Type
                      </dt>
                      <dd className="mt-0.5 font-semibold text-[#0A0A0A] dark:text-white">
                        {opportunity.employmentType}
                      </dd>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <GraduationCap className="h-4 w-4 shrink-0 text-[#52525B] dark:text-[#A1A1AA] mt-0.5" />
                    <div>
                      <dt className="font-mono text-[10.5px] font-semibold uppercase tracking-wider text-[#52525B] dark:text-[#A1A1AA]">
                        Experience
                      </dt>
                      <dd className="mt-0.5 font-semibold text-[#0A0A0A] dark:text-white">
                        {opportunity.experience}
                      </dd>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <CalendarClock className="h-4 w-4 shrink-0 text-[#C25934] mt-0.5" />
                    <div>
                      <dt className="font-mono text-[10.5px] font-semibold uppercase tracking-wider text-[#52525B] dark:text-[#A1A1AA]">
                        Application Deadline
                      </dt>
                      <dd className="mt-0.5 font-semibold text-[#0A0A0A] dark:text-white">
                        {formatDisplayDate(opportunity.deadline)}
                      </dd>
                    </div>
                  </div>
                </dl>

                <div className="mt-6 rounded-lg border border-[#E4E4E7] bg-[#F8F9FA] dark:border-[#27272A] dark:bg-[#09090B] p-4">
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-[10.5px] font-semibold uppercase tracking-wider text-[#52525B] dark:text-[#A1A1AA]">
                      Listing Status
                    </span>
                    <VerificationBadge
                      status={opportunity.verificationStatus}
                      showTooltip={false}
                    />
                  </div>
                  <p className="mt-2 text-xs leading-relaxed text-[#52525B] dark:text-[#A1A1AA]">
                    {verificationMeta.description}
                  </p>
                  {opportunity.verificationNote && (
                    <p className="mt-1.5 text-xs font-medium text-[#0A0A0A] dark:text-[#F4F4F5]">
                      {opportunity.verificationNote}
                    </p>
                  )}
                </div>

                <div className="mt-6">
                  {isExpired ? (
                    <div className="w-full rounded-lg border border-[#E4E4E7] bg-[#F8F9FA] dark:border-[#27272A] dark:bg-[#09090B] py-3 text-center text-xs font-semibold text-[#52525B] dark:text-[#A1A1AA]">
                      Applications Closed · Expired
                    </div>
                  ) : (
                    <a
                      href={opportunity.applicationUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full inline-flex items-center justify-center gap-2 rounded-lg bg-[#0A0A0A] px-5 py-3.5 text-sm font-semibold text-white hover:bg-[#27272A] dark:bg-[#F4F4F5] dark:text-[#09090B] dark:hover:bg-white transition-all"
                    >
                      <span>Apply Now</span>
                      <ArrowUpRight className="h-4 w-4" />
                    </a>
                  )}
                </div>
              </div>
            </aside>
          </div>

          {/* SIMILAR OPPORTUNITIES */}
          {similarOpportunities.length > 0 && (
            <div className="mt-16 pt-12 border-t border-[#E4E4E7] dark:border-[#27272A]">
              <div className="flex flex-wrap items-end justify-between gap-4">
                <div>
                  <span className="font-mono text-xs font-semibold uppercase tracking-[0.14em] text-[#C25934]">
                    KEEP EXPLORING
                  </span>
                  <h2 className="mt-2 font-display text-2xl sm:text-3xl font-bold text-[#0A0A0A] dark:text-white">
                    Similar Opportunities
                  </h2>
                </div>
                <Link
                  href="/opportunities"
                  className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold uppercase tracking-[0.06em] text-[#0A0A0A] dark:text-[#F4F4F5] hover:text-[#C25934] transition-colors"
                >
                  <span>Browse all opportunities</span>
                  <ArrowUpRight className="h-4 w-4" />
                </Link>
              </div>

              <div className="mt-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                {similarOpportunities.map((rel) => (
                  <OpportunityCard
                    key={rel.id}
                    opportunity={rel}
                    isSaved={savedIds.includes(rel.id)}
                    onToggleSave={toggleSave}
                  />
                ))}
              </div>
            </div>
          )}
        </div>
      </section>
    </>
  );
}
