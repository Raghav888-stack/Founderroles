"use client";

import React, { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, CheckCircle2, X } from "lucide-react";

export interface DossierResourceItem {
  id: string;
  tag: string;
  title: string;
  summary: string;
  readTime: string;
  spanWide?: boolean;
  bullets: string[];
}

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

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <AnimatePresence>
      {modal && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
          role="dialog"
          aria-modal="true"
        >
          <motion.div
            key="dossier-modal-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18 }}
            className="fixed inset-0 bg-[#0A0A0A]/65 backdrop-blur-sm"
            onClick={onClose}
          />

          <motion.div
            key={`dossier-modal-panel-${modal.type}`}
            initial={{ opacity: 0, scale: 0.96, y: 10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.97, y: 6 }}
            transition={{ duration: 0.22, ease: [0.23, 1, 0.32, 1] }}
            className="relative z-10 w-full max-w-xl max-h-[88vh] overflow-y-auto rounded-2xl border border-[#E4E4E7] bg-[#FFFFFF] text-[#0A0A0A] dark:border-[#27272A] dark:bg-[#141416] dark:text-[#F8F9FA] shadow-2xl"
          >
            <button
              type="button"
              onClick={onClose}
              aria-label="Close modal"
              className="absolute right-4 top-4 inline-flex h-8 w-8 items-center justify-center rounded-xl border border-[#E4E4E7] bg-[#F8F9FA] text-[#52525B] hover:border-[#0A0A0A] hover:text-[#0A0A0A] dark:border-[#27272A] dark:bg-[#0A0A0A] dark:text-[#A1A1AA] dark:hover:border-[#F8F9FA] dark:hover:text-[#F8F9FA] active:scale-[0.95] transition-[color,border-color,transform] duration-150 cursor-pointer"
            >
              <X className="h-4 w-4" />
            </button>

            <div className="p-6 sm:p-8">
              {/* Campus Ambassador Job Description */}
              {modal.type === "ambassador-jd" && (
                <>
                  <span className="inline-flex items-center gap-2 rounded-full border border-[#E4E4E7] bg-[#F8F9FA] dark:border-[#27272A] dark:bg-[#0A0A0A] px-3 py-1 font-mono text-[10.5px] font-semibold uppercase tracking-[0.1em] text-[#0A0A0A] dark:text-[#F8F9FA]">
                    <span className="h-1.5 w-1.5 rounded-full bg-[#C25934]" />
                    Now Hiring
                  </span>

                  <h3 className="mt-4 font-display text-2xl font-bold tracking-[-0.03em] text-[#0A0A0A] dark:text-[#F8F9FA]">
                    Campus Ambassador Job Description
                  </h3>

                  <div className="mt-3 flex flex-wrap gap-2 font-mono text-[10.5px] uppercase tracking-[0.08em] text-[#52525B] dark:text-[#A1A1AA]">
                    <span className="rounded-full border border-[#E4E4E7] bg-[#F8F9FA] dark:border-[#27272A] dark:bg-[#0A0A0A] px-3 py-1">
                      Part-time · Remote / Campus
                    </span>
                    <span className="rounded-full border border-[#E4E4E7] bg-[#F8F9FA] dark:border-[#27272A] dark:bg-[#0A0A0A] px-3 py-1">
                      Duration: 1 Semester
                    </span>
                  </div>

                  <p className="mt-4 text-sm leading-[1.7] text-[#52525B] dark:text-[#A1A1AA]">
                    Work directly with the FounderRoles.in team to bring
                    unconventional startup careers, operator workshops, and
                    curated role drops to high-agency students on your campus.
                  </p>

                  <div className="mt-5 space-y-4">
                    <div className="rounded-2xl border border-[#E4E4E7] bg-[#F8F9FA] dark:border-[#27272A] dark:bg-[#0A0A0A] p-4">
                      <p className="font-mono text-[10.5px] font-semibold uppercase tracking-[0.12em] text-[#C25934]">
                        What you will own
                      </p>
                      <ul className="mt-2.5 space-y-2 text-xs sm:text-sm text-[#0A0A0A] dark:text-[#F8F9FA]">
                        <li className="flex items-start gap-2.5">
                          <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#C25934]" />
                          <span>
                            Build and lead the FounderRoles.in operator chapter
                            at your college.
                          </span>
                        </li>
                        <li className="flex items-start gap-2.5">
                          <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#C25934]" />
                          <span>
                            Organize startup teardown rooms, Founder&apos;s
                            Office AMAs, and GTM case sprints.
                          </span>
                        </li>
                        <li className="flex items-start gap-2.5">
                          <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#C25934]" />
                          <span>
                            Share curated startup opportunities and gather
                            campus feedback directly for our core team.
                          </span>
                        </li>
                      </ul>
                    </div>

                    <div className="rounded-2xl border border-[#E4E4E7] bg-[#F8F9FA] dark:border-[#27272A] dark:bg-[#0A0A0A] p-4">
                      <p className="font-mono text-[10.5px] font-semibold uppercase tracking-[0.12em] text-[#C25934]">
                        What you unlock
                      </p>
                      <ul className="mt-2.5 space-y-2 text-xs sm:text-sm text-[#0A0A0A] dark:text-[#F8F9FA]">
                        <li className="flex items-start gap-2.5">
                          <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#C25934]" />
                          <span>
                            Direct access to startup founders, VCs, and senior
                            operators in our network.
                          </span>
                        </li>
                        <li className="flex items-start gap-2.5">
                          <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#C25934]" />
                          <span>
                            Priority referrals for curated internships and
                            Founder&apos;s Office cohorts.
                          </span>
                        </li>
                        <li className="flex items-start gap-2.5">
                          <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#C25934]" />
                          <span>
                            Letter of recommendation and direct mentorship from
                            the founding team.
                          </span>
                        </li>
                      </ul>
                    </div>
                  </div>

                  <div className="mt-6 flex flex-wrap items-center justify-end gap-3">
                    <button
                      type="button"
                      onClick={onClose}
                      className="rounded-xl border border-[#E4E4E7] bg-[#FFFFFF] px-4 py-2.5 text-xs font-semibold text-[#52525B] hover:border-[#0A0A0A] hover:text-[#0A0A0A] dark:border-[#27272A] dark:bg-[#0A0A0A] dark:text-[#A1A1AA] dark:hover:border-[#F8F9FA] dark:hover:text-[#F8F9FA] active:scale-[0.97] transition-[color,border-color,transform] duration-150 cursor-pointer whitespace-nowrap"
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
                      className="inline-flex items-center gap-1.5 rounded-xl bg-[#0A0A0A] px-5 py-2.5 text-xs font-semibold text-[#FFFFFF] hover:bg-[#27272A] dark:bg-[#F8F9FA] dark:text-[#0A0A0A] dark:hover:bg-[#E4E4E7] active:scale-[0.97] transition-[background-color,transform] duration-150 cursor-pointer whitespace-nowrap"
                    >
                      <span>Apply as Ambassador</span>
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </>
              )}

              {/* Community or Campus Ambassador Form */}
              {(modal.type === "whatsapp" || modal.type === "ambassador") && (
                <>
                  <span className="inline-flex items-center gap-2 rounded-full border border-[#E4E4E7] bg-[#F8F9FA] dark:border-[#27272A] dark:bg-[#0A0A0A] px-3 py-1 font-mono text-[10.5px] font-semibold uppercase tracking-[0.1em] text-[#0A0A0A] dark:text-[#F8F9FA]">
                    <span className="h-1.5 w-1.5 rounded-full bg-[#C25934]" />
                    {modal.type === "whatsapp"
                      ? "Operator Community"
                      : "Campus Chapter Lead"}
                  </span>

                  <h3 className="mt-4 font-display text-2xl font-bold tracking-[-0.03em] text-[#0A0A0A] dark:text-[#F8F9FA]">
                    {modal.type === "whatsapp"
                      ? "Join the FounderRoles Community"
                      : "Apply as a Campus Ambassador"}
                  </h3>

                  <p className="mt-2 text-sm leading-relaxed text-[#52525B] dark:text-[#A1A1AA]">
                    {modal.type === "whatsapp"
                      ? "Get curated startup role drops, weekly operator AMAs, and peer proof-of-work reviews alongside 500+ builders."
                      : "Lead the startup operator movement at your college and work directly with the FounderRoles.in founding team."}
                  </p>

                  {submitted ? (
                    <div className="mt-6 rounded-2xl border border-[#E4E4E7] bg-[#F8F9FA] dark:border-[#27272A] dark:bg-[#0A0A0A] p-5">
                      <div className="flex items-start gap-3">
                        <CheckCircle2 className="h-5 w-5 shrink-0 text-[#C25934] mt-0.5" />
                        <div>
                          <p className="font-display text-sm font-bold text-[#0A0A0A] dark:text-[#F8F9FA]">
                            Request received
                          </p>
                          <p className="mt-1 text-xs leading-relaxed text-[#52525B] dark:text-[#A1A1AA]">
                            Thanks, {name || "builder"}. Your request is logged.
                            Our team will send the next steps to{" "}
                            <span className="font-medium text-[#0A0A0A] dark:text-[#F8F9FA]">
                              {email}
                            </span>
                            .
                          </p>
                          <button
                            type="button"
                            onClick={onClose}
                            className="mt-4 inline-flex items-center rounded-xl bg-[#0A0A0A] px-4 py-2 text-xs font-semibold text-[#FFFFFF] hover:bg-[#27272A] dark:bg-[#F8F9FA] dark:text-[#0A0A0A] dark:hover:bg-[#E4E4E7] active:scale-[0.97] transition-[background-color,transform] duration-150 cursor-pointer whitespace-nowrap"
                          >
                            Done
                          </button>
                        </div>
                      </div>
                    </div>
                  ) : (
                    <form onSubmit={handleSubmit} className="mt-6 space-y-4">
                      <div className="space-y-1.5">
                        <label
                          htmlFor="dossier-modal-name"
                          className="block font-mono text-[11px] font-semibold uppercase tracking-[0.08em] text-[#52525B] dark:text-[#A1A1AA]"
                        >
                          Full Name
                        </label>
                        <input
                          id="dossier-modal-name"
                          type="text"
                          required
                          value={name}
                          onChange={(e) => setName(e.target.value)}
                          placeholder="Rohan Sharma"
                          className="w-full rounded-xl border border-[#E4E4E7] bg-[#F8F9FA] px-3.5 py-2.5 text-sm text-[#0A0A0A] placeholder:text-[#52525B]/75 focus:border-[#0A0A0A] focus:bg-[#FFFFFF] dark:border-[#27272A] dark:bg-[#0A0A0A] dark:text-[#F8F9FA] dark:placeholder:text-[#A1A1AA]/75 dark:focus:border-[#F8F9FA] focus:outline-none transition-colors duration-150"
                        />
                      </div>

                      <div className="space-y-1.5">
                        <label
                          htmlFor="dossier-modal-email"
                          className="block font-mono text-[11px] font-semibold uppercase tracking-[0.08em] text-[#52525B] dark:text-[#A1A1AA]"
                        >
                          Email Address
                        </label>
                        <input
                          id="dossier-modal-email"
                          type="email"
                          required
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          placeholder="you@domain.com"
                          className="w-full rounded-xl border border-[#E4E4E7] bg-[#F8F9FA] px-3.5 py-2.5 text-sm text-[#0A0A0A] placeholder:text-[#52525B]/75 focus:border-[#0A0A0A] focus:bg-[#FFFFFF] dark:border-[#27272A] dark:bg-[#0A0A0A] dark:text-[#F8F9FA] dark:placeholder:text-[#A1A1AA]/75 dark:focus:border-[#F8F9FA] focus:outline-none transition-colors duration-150"
                        />
                      </div>

                      <div className="space-y-1.5">
                        <label
                          htmlFor="dossier-modal-org"
                          className="block font-mono text-[11px] font-semibold uppercase tracking-[0.08em] text-[#52525B] dark:text-[#A1A1AA]"
                        >
                          {modal.type === "ambassador"
                            ? "College / University"
                            : "College or Current Role"}
                        </label>
                        <input
                          id="dossier-modal-org"
                          type="text"
                          required
                          value={org}
                          onChange={(e) => setOrg(e.target.value)}
                          placeholder={
                            modal.type === "ambassador"
                              ? "e.g., IIT Delhi, SRCC, BITS Pilani"
                              : "e.g., Final-year student or early-career operator"
                          }
                          className="w-full rounded-xl border border-[#E4E4E7] bg-[#F8F9FA] px-3.5 py-2.5 text-sm text-[#0A0A0A] placeholder:text-[#52525B]/75 focus:border-[#0A0A0A] focus:bg-[#FFFFFF] dark:border-[#27272A] dark:bg-[#0A0A0A] dark:text-[#F8F9FA] dark:placeholder:text-[#A1A1AA]/75 dark:focus:border-[#F8F9FA] focus:outline-none transition-colors duration-150"
                        />
                      </div>

                      <button
                        type="submit"
                        className="w-full inline-flex items-center justify-center gap-1.5 rounded-xl bg-[#0A0A0A] px-5 py-3 text-sm font-semibold text-[#FFFFFF] hover:bg-[#27272A] dark:bg-[#F8F9FA] dark:text-[#0A0A0A] dark:hover:bg-[#E4E4E7] active:scale-[0.98] transition-[background-color,transform] duration-150 cursor-pointer whitespace-nowrap"
                      >
                        <span>
                          {modal.type === "whatsapp"
                            ? "Request Invite"
                            : "Submit Application"}
                        </span>
                        <ArrowUpRight className="h-4 w-4" />
                      </button>
                    </form>
                  )}
                </>
              )}

              {/* Resource Reader */}
              {modal.type === "resource" && (
                <>
                  <div className="flex items-center gap-2.5">
                    <span className="rounded-full border border-[#E4E4E7] bg-[#F8F9FA] dark:border-[#27272A] dark:bg-[#0A0A0A] px-3 py-1 font-mono text-[10.5px] font-semibold uppercase tracking-[0.1em] text-[#0A0A0A] dark:text-[#F8F9FA]">
                      {modal.item.tag}
                    </span>
                    <span className="font-mono text-[11px] uppercase tracking-[0.08em] text-[#52525B] dark:text-[#A1A1AA]">
                      {modal.item.readTime}
                    </span>
                  </div>

                  <h3 className="mt-4 font-display text-2xl font-bold leading-snug text-[#0A0A0A] dark:text-[#F8F9FA]">
                    {modal.item.title}
                  </h3>

                  <p className="mt-3 text-sm leading-[1.7] text-[#52525B] dark:text-[#A1A1AA]">
                    {modal.item.summary}
                  </p>

                  <div className="mt-6 rounded-2xl border border-[#E4E4E7] bg-[#F8F9FA] dark:border-[#27272A] dark:bg-[#0A0A0A] p-5">
                    <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.12em] text-[#C25934]">
                      Inside this guide
                    </p>
                    <ul className="mt-3.5 space-y-2.5">
                      {modal.item.bullets.map((bullet) => (
                        <li
                          key={bullet}
                          className="flex items-start gap-2.5 text-sm leading-relaxed text-[#0A0A0A] dark:text-[#F8F9FA]"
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
                      className="rounded-xl bg-[#0A0A0A] px-4 py-2 text-xs font-semibold text-[#FFFFFF] hover:bg-[#27272A] dark:bg-[#F8F9FA] dark:text-[#0A0A0A] dark:hover:bg-[#E4E4E7] active:scale-[0.97] transition-[background-color,transform] duration-150 cursor-pointer whitespace-nowrap"
                    >
                      Close Reader
                    </button>
                  </div>
                </>
              )}
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
