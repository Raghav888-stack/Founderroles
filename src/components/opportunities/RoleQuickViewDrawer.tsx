"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowUpRight,
  Bookmark,
  Briefcase,
  Check,
  CheckCircle2,
  Copy,
  MapPin,
  X,
} from "lucide-react";
import type { SimpleJob } from "@/types/opportunity";

interface RoleQuickViewDrawerProps {
  job: SimpleJob | null;
  onClose: () => void;
  isSaved: boolean;
  onToggleSave: (id: string) => void;
}

const TRACK_PREP_TIPS: Record<string, string[]> = {
  "Founder's Office": [
    "Send a crisp 1-page product or onboarding memo with 3 testable fixes instead of a generic cover letter.",
    "Highlight one messy 0-to-1 project you owned end-to-end with measurable outcomes.",
    "Ask which 90-day business bottleneck the role will own in weekly leadership reviews.",
  ],
  "Growth & GTM": [
    "Attach a short list of 10 to 15 enriched ICP accounts with a tailored two-line outreach angle.",
    "Be ready to walk through one funnel metric (activation, CAC, or conversion) you improved.",
    "Audit the company's homepage and signup flow before the first call.",
  ],
  default: [
    "Lead with relevant proof of work rather than a long resume summary.",
    "Study the startup's recent product launches, stage, and distribution channel.",
    "Keep outreach concise (under 120 words) with one clear ask.",
  ],
};

export function RoleQuickViewDrawer({
  job,
  onClose,
  isSaved,
  onToggleSave,
}: RoleQuickViewDrawerProps) {
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    setCopied(false);
  }, [job?.id]);

  useEffect(() => {
    if (!job) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [job, onClose]);

  const handleCopyLink = async () => {
    if (!job) return;
    try {
      await navigator.clipboard.writeText(job.applyUrl);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      // Clipboard API unavailable
    }
  };

  const initials = job
    ? job.company
        .split(/\s+/)
        .slice(0, 2)
        .map((word) => word[0]?.toUpperCase() ?? "")
        .join("")
    : "";

  const prepTips = job
    ? TRACK_PREP_TIPS[job.category] ?? TRACK_PREP_TIPS.default
    : [];

  return (
    <AnimatePresence>
      {job && (
        <div
          className="fixed inset-0 z-50 flex justify-end"
          role="dialog"
          aria-modal="true"
          aria-labelledby="role-drawer-title"
        >
          {/* Backdrop */}
          <motion.div
            key="role-drawer-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 bg-[#0A0A0A]/55 backdrop-blur-[2px]"
            onClick={onClose}
          />

          {/* Slide-over panel */}
          <motion.aside
            key="role-drawer-panel"
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ duration: 0.3, ease: [0.32, 0.72, 0, 1] }}
            className="relative z-10 flex h-full w-full max-w-lg flex-col border-l border-[#E4E4E7] bg-[#FFFFFF] text-[#0A0A0A] dark:border-[#27272A] dark:bg-[#141416] dark:text-[#F8F9FA] sheet-elevated"
          >
            {/* Header */}
            <div className="flex items-center justify-between gap-4 border-b border-[#E4E4E7] dark:border-[#27272A] px-6 py-4">
              <div className="inline-flex items-center gap-2 rounded-full border border-[#E4E4E7] bg-[#F8F9FA] dark:border-[#27272A] dark:bg-[#0A0A0A] px-3 py-1 font-mono text-[11px] font-semibold uppercase tracking-[0.08em] text-[#0A0A0A] dark:text-[#F8F9FA]">
                <CheckCircle2 className="h-3.5 w-3.5 text-[#C25934]" />
                <span>{job.compensation}</span>
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label="Close role quick view"
                className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-[#E4E4E7] bg-[#F8F9FA] text-[#52525B] hover:border-[#0A0A0A] hover:text-[#0A0A0A] dark:border-[#27272A] dark:bg-[#0A0A0A] dark:text-[#A1A1AA] dark:hover:border-[#F8F9FA] dark:hover:text-[#F8F9FA] active:scale-[0.95] transition-[color,border-color,transform] duration-150 cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Body */}
            <div className="flex-1 overflow-y-auto px-6 py-6 space-y-6">
              {/* Identity */}
              <div className="flex items-start gap-4">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[#0A0A0A] font-display text-sm font-bold text-[#FFFFFF] dark:bg-[#F8F9FA] dark:text-[#0A0A0A]">
                  {initials}
                </div>
                <div className="min-w-0">
                  <h2
                    id="role-drawer-title"
                    className="font-display text-2xl font-bold leading-tight tracking-[-0.03em] text-[#0A0A0A] dark:text-[#F8F9FA]"
                  >
                    {job.role}
                  </h2>
                  <p className="mt-1 text-base font-medium text-[#52525B] dark:text-[#A1A1AA]">
                    {job.company}
                  </p>
                </div>
              </div>

              {/* Metadata Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="rounded-2xl border border-[#E4E4E7] bg-[#F8F9FA] dark:border-[#27272A] dark:bg-[#0A0A0A] p-4">
                  <p className="font-mono text-[10.5px] font-semibold uppercase tracking-[0.1em] text-[#52525B] dark:text-[#A1A1AA]">
                    Location
                  </p>
                  <p className="mt-1.5 flex items-center gap-1.5 text-sm font-semibold text-[#0A0A0A] dark:text-[#F8F9FA]">
                    <MapPin className="h-4 w-4 shrink-0 text-[#C25934]" />
                    <span>{job.location}</span>
                  </p>
                </div>

                <div className="rounded-2xl border border-[#E4E4E7] bg-[#F8F9FA] dark:border-[#27272A] dark:bg-[#0A0A0A] p-4">
                  <p className="font-mono text-[10.5px] font-semibold uppercase tracking-[0.1em] text-[#52525B] dark:text-[#A1A1AA]">
                    Format
                  </p>
                  <p className="mt-1.5 flex items-center gap-1.5 text-sm font-semibold text-[#0A0A0A] dark:text-[#F8F9FA]">
                    <Briefcase className="h-4 w-4 shrink-0 text-[#C25934]" />
                    <span>{job.experience}</span>
                  </p>
                </div>

                <div className="sm:col-span-2 rounded-2xl border border-[#E4E4E7] bg-[#F8F9FA] dark:border-[#27272A] dark:bg-[#0A0A0A] p-4 flex items-center justify-between gap-3">
                  <div>
                    <p className="font-mono text-[10.5px] font-semibold uppercase tracking-[0.1em] text-[#52525B] dark:text-[#A1A1AA]">
                      Track
                    </p>
                    <p className="mt-1 text-sm font-semibold text-[#0A0A0A] dark:text-[#F8F9FA]">
                      {job.category}
                    </p>
                  </div>
                  <Link
                    href={`/opportunities?category=${encodeURIComponent(
                      job.category
                    )}`}
                    onClick={onClose}
                    className="inline-flex items-center gap-1 font-mono text-[11px] font-semibold uppercase tracking-[0.06em] text-[#C25934] hover:underline whitespace-nowrap"
                  >
                    <span>Browse Track</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </div>

              {/* Application Prep Checklist */}
              <div className="rounded-2xl border border-[#E4E4E7] bg-[#FFFFFF] dark:border-[#27272A] dark:bg-[#0A0A0A] p-5">
                <h3 className="font-display text-base font-bold text-[#0A0A0A] dark:text-[#F8F9FA]">
                  How to stand out for this role
                </h3>
                <ul className="mt-3.5 space-y-3">
                  {prepTips.map((tip) => (
                    <li
                      key={tip}
                      className="flex items-start gap-2.5 text-sm leading-relaxed text-[#52525B] dark:text-[#A1A1AA]"
                    >
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#C25934]" />
                      <span>{tip}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Quick Actions Row */}
              <div className="flex flex-wrap items-center gap-2.5">
                <button
                  type="button"
                  onClick={() => onToggleSave(job.id)}
                  className={`inline-flex flex-1 items-center justify-center gap-2 rounded-xl border px-4 py-2.5 text-xs font-semibold active:scale-[0.97] transition-[background-color,border-color,color,transform] duration-150 cursor-pointer whitespace-nowrap ${
                    isSaved
                      ? "border-[#C25934] bg-[#C25934]/10 text-[#C25934]"
                      : "border-[#E4E4E7] bg-[#F8F9FA] text-[#0A0A0A] hover:border-[#0A0A0A] dark:border-[#27272A] dark:bg-[#0A0A0A] dark:text-[#F8F9FA] dark:hover:border-[#F8F9FA]"
                  }`}
                >
                  <Bookmark
                    className={`h-3.5 w-3.5 ${isSaved ? "fill-[#C25934]" : ""}`}
                  />
                  <span>{isSaved ? "Saved Role" : "Save Role"}</span>
                </button>

                <button
                  type="button"
                  onClick={handleCopyLink}
                  className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl border border-[#E4E4E7] bg-[#F8F9FA] px-4 py-2.5 text-xs font-semibold text-[#0A0A0A] hover:border-[#0A0A0A] dark:border-[#27272A] dark:bg-[#0A0A0A] dark:text-[#F8F9FA] dark:hover:border-[#F8F9FA] active:scale-[0.97] transition-[border-color,color,transform] duration-150 cursor-pointer whitespace-nowrap"
                >
                  {copied ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-[#C25934]" />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" />
                      <span>Copy Link</span>
                    </>
                  )}
                </button>
              </div>
            </div>

            {/* Sticky Footer */}
            <div className="border-t border-[#E4E4E7] dark:border-[#27272A] bg-[#F8F9FA] dark:bg-[#0A0A0A] px-6 py-4 flex items-center justify-between gap-4">
              <span className="font-mono text-[11px] uppercase tracking-[0.08em] text-[#52525B] dark:text-[#A1A1AA]">
                Direct source link
              </span>
              <a
                href={job.applyUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl bg-[#0A0A0A] px-5 py-3 text-sm font-semibold text-[#FFFFFF] hover:bg-[#27272A] dark:bg-[#F8F9FA] dark:text-[#0A0A0A] dark:hover:bg-[#E4E4E7] active:scale-[0.97] transition-[background-color,transform] duration-150 whitespace-nowrap"
              >
                <span>Apply Direct</span>
                <ArrowUpRight className="h-4 w-4" />
              </a>
            </div>
          </motion.aside>
        </div>
      )}
    </AnimatePresence>
  );
}
