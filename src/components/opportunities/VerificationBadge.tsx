"use client";

import React from "react";
import { Clock, ShieldAlert, ShieldCheck } from "lucide-react";
import {
  VERIFICATION_METADATA,
  type VerificationStatus,
} from "@/types/opportunity";

interface VerificationBadgeProps {
  status: VerificationStatus;
  size?: "sm" | "md";
  showTooltip?: boolean;
}

export function VerificationBadge({
  status,
  size = "sm",
  showTooltip = true,
}: VerificationBadgeProps) {
  const meta = VERIFICATION_METADATA[status];

  const styles: Record<VerificationStatus, string> = {
    verified:
      "border-emerald-200 bg-emerald-50 text-emerald-800 dark:border-emerald-900/60 dark:bg-emerald-950/50 dark:text-emerald-300",
    unverified:
      "border-amber-200 bg-amber-50 text-amber-900 dark:border-amber-900/60 dark:bg-amber-950/45 dark:text-amber-300",
    expired:
      "border-[#E4E4E7] bg-[#F8F9FA] text-[#52525B] dark:border-[#27272A] dark:bg-[#09090B] dark:text-[#A1A1AA]",
  };

  const Icon =
    status === "verified"
      ? ShieldCheck
      : status === "unverified"
      ? ShieldAlert
      : Clock;

  const iconClass = size === "sm" ? "h-3 w-3" : "h-3.5 w-3.5";
  const paddingClass =
    size === "sm" ? "px-2.5 py-0.5 text-[10.5px]" : "px-3 py-1 text-[11px]";

  return (
    <span className="group/badge relative inline-flex items-center">
      <span
        tabIndex={showTooltip ? 0 : undefined}
        title={meta.description}
        className={`inline-flex items-center gap-1.5 rounded-full border font-mono font-semibold uppercase tracking-[0.06em] whitespace-nowrap ${paddingClass} ${styles[status]}`}
      >
        <Icon className={`${iconClass} shrink-0`} />
        <span>{meta.shortLabel}</span>
      </span>

      {showTooltip && (
        <span
          role="tooltip"
          className="pointer-events-none absolute left-0 bottom-full z-30 mb-2 hidden w-60 rounded-xl border border-[#27272A] bg-[#0A0A0A] px-3 py-2 text-[11px] font-sans font-normal leading-relaxed text-[#F4F4F5] shadow-xl group-hover/badge:block group-focus-within/badge:block"
        >
          <span className="block font-semibold text-white">{meta.label}</span>
          <span className="mt-0.5 block text-[#A1A1AA]">{meta.description}</span>
        </span>
      )}
    </span>
  );
}

export function VerificationLegend() {
  const statuses: VerificationStatus[] = ["verified", "unverified", "expired"];

  return (
    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 rounded-xl border border-[#E4E4E7] bg-white p-4 dark:border-[#27272A] dark:bg-[#121215]">
      {statuses.map((status) => {
        const meta = VERIFICATION_METADATA[status];
        const Icon =
          status === "verified"
            ? ShieldCheck
            : status === "unverified"
            ? ShieldAlert
            : Clock;

        const accent =
          status === "verified"
            ? "text-emerald-600 dark:text-emerald-400"
            : status === "unverified"
            ? "text-[#C25934]"
            : "text-[#52525B] dark:text-[#A1A1AA]";

        return (
          <div key={status} className="flex items-start gap-2.5">
            <Icon className={`h-4 w-4 shrink-0 mt-0.5 ${accent}`} />
            <div>
              <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.08em] text-[#0A0A0A] dark:text-[#F4F4F5]">
                {meta.label}
              </p>
              <p className="mt-0.5 text-xs leading-snug text-[#52525B] dark:text-[#A1A1AA]">
                {meta.description}
              </p>
            </div>
          </div>
        );
      })}
    </div>
  );
}
