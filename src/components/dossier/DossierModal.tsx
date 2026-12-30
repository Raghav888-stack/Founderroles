"use client";

import React, { useEffect, useState } from "react";
import { ArrowUpRight, CheckCircle2, X } from "lucide-react";
import type { DossierResourceItem } from "./DossierResources";

export type DossierModalState =
  | null
  | { type: "whatsapp" }
  | { type: "ambassador" }
  | { type: "ambassador-jd" }
  | { type: "resource"; item: DossierResourceItem };

interface DossierModalProps {
  modal: DossierModalState;
  onClose: () => void;
  onSwitchToAmbassadorApply?: () => void;
}

export function DossierModal({
  modal,
  onClose,
  onSwitchToAmbassadorApply,
}: DossierModalProps) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [org, setOrg] = useState("");
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    setSubmitted(false);
    setName("");
    setEmail("");
    setOrg("");
  }, [modal]);

  useEffect(() => {
    if (!modal) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [modal, onClose]);

  if (!modal) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
      role="dialog"
      aria-modal="true"
    >
      <div
        className="fixed inset-0 bg-[#0A0A0A]/70 backdrop-blur-sm"
        onClick={onClose}
      />

      <div className="relative z-10 w-full max-w-xl max-h-[88vh] overflow-y-auto rounded-2xl border border-[#E4E4E7] bg-white text-[#0A0A0A] dark:border-[#27272A] dark:bg-[#121215] dark:text-[#F4F4F5] shadow-2xl">
        <button
          type="button"
          onClick={onClose}
          aria-label="Close modal"
          className="absolute right-4 top-4 inline-flex h-8 w-8 items-center justify-center rounded-lg border border-[#E4E4E7] bg-[#F8F9FA] text-[#52525B] hover:border-[#0A0A0A] hover:text-[#0A0A0A] dark:border-[#27272A] dark:bg-[#09090B] dark:text-[#A1A1AA] dark:hover:border-[#F4F4F5] dark:hover:text-[#F4F4F5] transition-colors cursor-pointer"
        >
          <X className="h-4 w-4" />
        </button>

        <div className="p-6 sm:p-8">
          {/* FULL CAMPUS AMBASSADOR JOB DESCRIPTION */}
          {modal.type === "ambassador-jd" && (
            <>
              <span className="inline-flex items-center gap-2 rounded-full border border-[#E4E4E7] bg-[#F8F9FA] dark:border-[#27272A] dark:bg-[#09090B] px-3 py-1 font-mono text-[10.5px] font-semibold uppercase tracking-[0.12em] text-[#0A0A0A] dark:text-[#F4F4F5]">
                <span className="h-1.5 w-1.5 rounded-full bg-[#C25934]" />
                NOW HIRING · FOUNDERROLES.IN TEAM
              </span>

              <h3 className="mt-4 font-display text-2xl font-bold tracking-[-0.03em] text-[#0A0A0A] dark:text-white">
                Campus Ambassador — Job Description
              </h3>

              <div className="mt-3 flex flex-wrap gap-2 font-mono text-[10.5px] uppercase tracking-[0.08em] text-[#52525B] dark:text-[#A1A1AA]">
                <span className="rounded border border-[#E4E4E7] bg-[#F8F9FA] dark:border-[#27272A] dark:bg-[#09090B] px-2.5 py-1">
                  PART-TIME · REMOTE / CAMPUS
                </span>
                <span className="rounded border border-[#E4E4E7] bg-[#F8F9FA] dark:border-[#27272A] dark:bg-[#09090B] px-2.5 py-1">
                  COHORT DURATION: 1 SEMESTER
                </span>
              </div>

              <p className="mt-4 text-sm leading-[1.7] text-[#52525B] dark:text-[#A1A1AA]">
                As a Campus Ambassador for FounderRoles.in, you will work
                directly with our founding team to bring unconventional startup
                careers, operator workshops, and curated role drops to
                high-agency students on your campus.
              </p>

              <div className="mt-5 space-y-4">
                <div className="rounded-xl border border-[#E4E4E7] bg-[#F8F9FA] dark:border-[#27272A] dark:bg-[#09090B] p-4">
                  <p className="font-mono text-[10.5px] font-semibold uppercase tracking-[0.12em] text-[#C25934]">
                    WHAT YOU&apos;LL OWN
                  </p>
                  <ul className="mt-2.5 space-y-2 text-xs sm:text-sm text-[#0A0A0A] dark:text-[#F4F4F5]">
                    <li className="flex items-start gap-2">
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#C25934]" />
                      <span>
                        Build and lead the FounderRoles.in operator chapter at
                        your college.
                      </span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#C25934]" />
                      <span>
                        Organize startup teardown rooms, Founder&apos;s Office
                        AMAs, and GTM case sprints.
                      </span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#C25934]" />
                      <span>
                        Share curated startup opportunities and gather campus
                        feedback directly for our core team.
                      </span>
                    </li>
                  </ul>
                </div>

                <div className="rounded-xl border border-[#E4E4E7] bg-[#F8F9FA] dark:border-[#27272A] dark:bg-[#09090B] p-4">
                  <p className="font-mono text-[10.5px] font-semibold uppercase tracking-[0.12em] text-[#C25934]">
                    WHAT YOU UNLOCK
                  </p>
                  <ul className="mt-2.5 space-y-2 text-xs sm:text-sm text-[#0A0A0A] dark:text-[#F4F4F5]">
                    <li className="flex items-start gap-2">
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#C25934]" />
                      <span>
                        Direct access to startup founders, VCs, and senior
                        operators in our network.
                      </span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#C25934]" />
                      <span>
                        Priority referrals for curated internships and
                        Founder&apos;s Office cohorts.
                      </span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#C25934]" />
                      <span>
                        Letter of recommendation and direct mentorship from the
                        FounderRoles.in founding team.
                      </span>
                    </li>
                  </ul>
                </div>
              </div>

              <div className="mt-6 flex flex-wrap items-center justify-end gap-3">
                <button
                  type="button"
                  onClick={onClose}
                  className="rounded-lg border border-[#E4E4E7] bg-white px-4 py-2.5 text-xs font-semibold text-[#52525B] hover:border-[#0A0A0A] hover:text-[#0A0A0A] dark:border-[#27272A] dark:bg-[#09090B] dark:text-[#A1A1AA] dark:hover:border-[#F4F4F5] dark:hover:text-[#F4F4F5] cursor-pointer"
                >
                  Close
                </button>
                <button
                  type="button"
                  onClick={() =>
                    onSwitchToAmbassadorApply
                      ? onSwitchToAmbassadorApply()
                      : onClose()
                  }
                  className="inline-flex items-center gap-1.5 rounded-lg bg-[#0A0A0A] px-5 py-2.5 text-xs font-semibold text-white hover:bg-[#27272A] dark:bg-[#F4F4F5] dark:text-[#09090B] dark:hover:bg-white transition-colors cursor-pointer"
                >
                  <span>Apply Now</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </button>
              </div>
            </>
          )}

          {/* WHATSAPP COMMUNITY OR CAMPUS AMBASSADOR APPLICATION FORM */}
          {(modal.type === "whatsapp" || modal.type === "ambassador") && (
            <>
              <span className="inline-flex items-center gap-2 rounded-full border border-[#E4E4E7] bg-[#F8F9FA] dark:border-[#27272A] dark:bg-[#09090B] px-3 py-1 font-mono text-[10.5px] font-semibold uppercase tracking-[0.12em] text-[#0A0A0A] dark:text-[#F4F4F5]">
                <span className="h-1.5 w-1.5 rounded-full bg-[#C25934]" />
                {modal.type === "whatsapp"
                  ? "OPERATOR COMMUNITY"
                  : "NOW HIRING · CAMPUS LEADS"}
              </span>

              <h3 className="mt-4 font-display text-2xl font-bold tracking-[-0.03em] text-[#0A0A0A] dark:text-white">
                {modal.type === "whatsapp"
                  ? "Join the FounderRoles.in Community"
                  : "Apply as a Campus Ambassador"}
              </h3>

              <p className="mt-2 text-sm leading-relaxed text-[#52525B] dark:text-[#A1A1AA]">
                {modal.type === "whatsapp"
                  ? "Get curated startup role drops, weekly operator AMAs, and peer proof-of-work reviews alongside 500+ builders."
                  : "Lead the startup operator movement at your college and work directly with the FounderRoles.in founding team."}
              </p>

              {submitted ? (
                <div className="mt-6 rounded-xl border border-[#E4E4E7] bg-[#F8F9FA] dark:border-[#27272A] dark:bg-[#09090B] p-5">
                  <div className="flex items-start gap-3">
                    <CheckCircle2 className="h-5 w-5 shrink-0 text-[#C25934] mt-0.5" />
                    <div>
                      <p className="font-display text-sm font-bold text-[#0A0A0A] dark:text-white">
                        Request received
                      </p>
                      <p className="mt-1 text-xs leading-relaxed text-[#52525B] dark:text-[#A1A1AA]">
                        Thanks, {name || "Builder"}! Your submission was
                        captured cleanly. Connect your live WhatsApp invite link
                        or backend review queue here next.
                      </p>
                      <button
                        type="button"
                        onClick={onClose}
                        className="mt-4 inline-flex items-center rounded-lg bg-[#0A0A0A] px-4 py-2 text-xs font-semibold text-white hover:bg-[#27272A] dark:bg-[#F4F4F5] dark:text-[#09090B] dark:hover:bg-white transition-colors cursor-pointer"
                      >
                        Done
                      </button>
                    </div>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="mt-6 space-y-4">
                  <div>
                    <label className="block font-mono text-[11px] font-semibold uppercase tracking-[0.08em] text-[#52525B] dark:text-[#A1A1AA] mb-1.5">
                      Full Name
                    </label>
                    <input
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Rohan Sharma"
                      className="w-full rounded-lg border border-[#E4E4E7] bg-[#F8F9FA] px-3.5 py-2.5 text-sm text-[#0A0A0A] placeholder:text-[#52525B]/60 focus:border-[#0A0A0A] focus:bg-white dark:border-[#27272A] dark:bg-[#09090B] dark:text-[#F4F4F5] dark:placeholder:text-[#A1A1AA]/60 dark:focus:border-[#F4F4F5] focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="block font-mono text-[11px] font-semibold uppercase tracking-[0.08em] text-[#52525B] dark:text-[#A1A1AA] mb-1.5">
                      Email Address
                    </label>
                    <input
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="you@domain.com"
                      className="w-full rounded-lg border border-[#E4E4E7] bg-[#F8F9FA] px-3.5 py-2.5 text-sm text-[#0A0A0A] placeholder:text-[#52525B]/60 focus:border-[#0A0A0A] focus:bg-white dark:border-[#27272A] dark:bg-[#09090B] dark:text-[#F4F4F5] dark:placeholder:text-[#A1A1AA]/60 dark:focus:border-[#F4F4F5] focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="block font-mono text-[11px] font-semibold uppercase tracking-[0.08em] text-[#52525B] dark:text-[#A1A1AA] mb-1.5">
                      {modal.type === "ambassador"
                        ? "College / University"
                        : "College or Current Role"}
                    </label>
                    <input
                      type="text"
                      required
                      value={org}
                      onChange={(e) => setOrg(e.target.value)}
                      placeholder={
                        modal.type === "ambassador"
                          ? "e.g., IIT Delhi, SRCC, BITS Pilani"
                          : "e.g., Final-Year Student / 0–2 yrs Startup"
                      }
                      className="w-full rounded-lg border border-[#E4E4E7] bg-[#F8F9FA] px-3.5 py-2.5 text-sm text-[#0A0A0A] placeholder:text-[#52525B]/60 focus:border-[#0A0A0A] focus:bg-white dark:border-[#27272A] dark:bg-[#09090B] dark:text-[#F4F4F5] dark:placeholder:text-[#A1A1AA]/60 dark:focus:border-[#F4F4F5] focus:outline-none"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full inline-flex items-center justify-center gap-1.5 rounded-lg bg-[#0A0A0A] px-5 py-3 text-sm font-semibold text-white hover:bg-[#27272A] dark:bg-[#F4F4F5] dark:text-[#09090B] dark:hover:bg-white transition-colors cursor-pointer"
                  >
                    <span>
                      {modal.type === "whatsapp"
                        ? "Request WhatsApp Invite"
                        : "Submit Ambassador Application"}
                    </span>
                    <ArrowUpRight className="h-4 w-4" />
                  </button>
                </form>
              )}
            </>
          )}

          {/* RESOURCE DOSSIER READER */}
          {modal.type === "resource" && (
            <>
              <div className="flex items-center gap-2.5">
                <span className="rounded border border-[#E4E4E7] bg-[#F8F9FA] dark:border-[#27272A] dark:bg-[#09090B] px-2.5 py-1 font-mono text-[10.5px] font-semibold uppercase tracking-[0.12em] text-[#0A0A0A] dark:text-[#F4F4F5]">
                  {modal.item.tag}
                </span>
                <span className="font-mono text-[11px] uppercase tracking-[0.08em] text-[#52525B] dark:text-[#A1A1AA]">
                  {modal.item.readTime}
                </span>
              </div>

              <h3 className="mt-4 font-display text-2xl font-bold leading-snug text-[#0A0A0A] dark:text-white">
                {modal.item.title}
              </h3>

              <p className="mt-3 text-sm leading-[1.7] text-[#52525B] dark:text-[#A1A1AA]">
                {modal.item.summary}
              </p>

              <div className="mt-6 rounded-xl border border-[#E4E4E7] bg-[#F8F9FA] dark:border-[#27272A] dark:bg-[#09090B] p-5">
                <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.12em] text-[#C25934]">
                  INSIDE THIS DOSSIER
                </p>
                <ul className="mt-3.5 space-y-2.5">
                  {modal.item.bullets.map((bullet) => (
                    <li
                      key={bullet}
                      className="flex items-start gap-2.5 text-sm leading-relaxed text-[#0A0A0A] dark:text-[#F4F4F5]"
                    >
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#C25934]" />
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-6 flex justify-end">
                <button
                  type="button"
                  onClick={onClose}
                  className="rounded-lg bg-[#0A0A0A] px-4 py-2 text-xs font-semibold text-white hover:bg-[#27272A] dark:bg-[#F4F4F5] dark:text-[#09090B] dark:hover:bg-white transition-colors cursor-pointer"
                >
                  Close Reader
                </button>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
