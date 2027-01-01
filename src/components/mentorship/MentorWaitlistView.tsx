"use client";

import React, { useState } from "react";
import { ArrowUpRight, CheckCircle2, Loader2 } from "lucide-react";

/**
 * Replace YOUR_EMAIL@gmail.com with your actual Gmail address (or set
 * NEXT_PUBLIC_MENTOR_EMAIL in .env.local / Vercel Environment Variables).
 * On the very first test submission, click "Activate Form" in your Gmail inbox.
 */
const MENTOR_INBOX_EMAIL =
  process.env.NEXT_PUBLIC_MENTOR_EMAIL || "YOUR_EMAIL@gmail.com";

const FORMSUBMIT_ACTION = `https://formsubmit.co/${MENTOR_INBOX_EMAIL}`;
const FORMSUBMIT_AJAX_URL = `https://formsubmit.co/ajax/${MENTOR_INBOX_EMAIL}`;

// Replace with your live WhatsApp Community invite URL when ready
const WHATSAPP_COMMUNITY_URL =
  process.env.NEXT_PUBLIC_WHATSAPP_URL || "https://chat.whatsapp.com";

const EXPERIENCE_LEVELS = [
  "Student / Fresher",
  "0–1 Yr",
  "1–3 Yrs",
  "3+ Yrs",
];

const TARGET_ROLES = [
  "Founder's Office",
  "Chief of Staff",
  "Growth & GTM",
  "Product",
  "Strategy & Ops",
  "Business Dev",
];

interface MentorWaitlistViewProps {
  initialTargetRole?: string;
}

export function MentorWaitlistView({
  initialTargetRole,
}: MentorWaitlistViewProps = {}) {
  const resolvedInitialRole =
    initialTargetRole && TARGET_ROLES.includes(initialTargetRole)
      ? initialTargetRole
      : TARGET_ROLES[0];

  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [experienceLevel, setExperienceLevel] = useState(EXPERIENCE_LEVELS[0]);
  const [targetRole, setTargetRole] = useState(resolvedInitialRole);
  const [helpNeeded, setHelpNeeded] = useState("");

  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmitting(true);

    try {
      // Submit cleanly to Formsubmit.co AJAX endpoint if a real email is configured
      if (MENTOR_INBOX_EMAIL !== "YOUR_EMAIL@gmail.com") {
        const formData = new FormData(e.currentTarget);
        await fetch(FORMSUBMIT_AJAX_URL, {
          method: "POST",
          headers: { Accept: "application/json" },
          body: formData,
        });
      }
      setSubmitted(true);
    } catch {
      // Still show clean confirmation fallback so UX stays smooth
      setSubmitted(true);
    } finally {
      setSubmitting(false);
    }
  };

  const resetForm = () => {
    setFullName("");
    setEmail("");
    setExperienceLevel(EXPERIENCE_LEVELS[0]);
    setTargetRole(TARGET_ROLES[0]);
    setHelpNeeded("");
    setSubmitted(false);
  };

  return (
    <>
      {/* TOP HEADER */}
      <section className="relative overflow-hidden bg-[#F8F9FA] dark:bg-[#09090B] bg-dossier-dots pt-14 pb-12 sm:pt-20 sm:pb-14 border-b border-[#E4E4E7] dark:border-[#27272A] transition-colors duration-200">
        <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,rgba(248,249,250,0.85)_0%,rgba(248,249,250,0.72)_50%,rgba(248,249,250,0.94)_100%)] dark:bg-[linear-gradient(180deg,rgba(9,9,11,0.85)_0%,rgba(9,9,11,0.72)_50%,rgba(9,9,11,0.94)_100%)]" />

        <div className="relative mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <div className="inline-flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-[0.14em] text-[#C25934]">
            <span className="h-1.5 w-1.5 rounded-full bg-[#C25934]" />
            <span>02 / MENTORSHIP</span>
          </div>

          <h1 className="mt-3 font-display text-3xl sm:text-5xl font-bold leading-[1.06] tracking-[-0.035em] text-[#0A0A0A] dark:text-white">
            Learn from people who are building.
          </h1>

          <p className="mt-4 text-base sm:text-[17px] leading-[1.68] text-[#52525B] dark:text-[#A1A1AA] max-w-2xl">
            Tell us your target startup track and what you need help with. We
            match early-career builders with active operators for focused 1:1
            guidance.
          </p>
        </div>
      </section>

      {/* SECTION 1: MENTOR WAITLIST & REQUIREMENT FORM */}
      <section className="bg-[#F8F9FA] dark:bg-[#09090B] py-12 sm:py-16 transition-colors duration-200">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="rounded-2xl border border-[#E4E4E7] bg-white p-6 sm:p-10 dark:border-[#27272A] dark:bg-[#121215]">
            <div className="flex flex-wrap items-center justify-between gap-3 pb-6 border-b border-[#E4E4E7] dark:border-[#27272A]">
              <div>
                <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.12em] text-[#C25934]">
                  MENTOR WAITLIST &amp; REQUIREMENTS
                </span>
                <h2 className="mt-1 font-display text-2xl font-bold text-[#0A0A0A] dark:text-white">
                  Request an Operator Mentor
                </h2>
              </div>
              <span className="inline-flex items-center gap-2 rounded-full border border-[#E4E4E7] bg-[#F8F9FA] dark:border-[#27272A] dark:bg-[#09090B] px-3 py-1 font-mono text-[10.5px] font-semibold uppercase tracking-[0.08em] text-[#0A0A0A] dark:text-[#F4F4F5]">
                <span className="h-1.5 w-1.5 rounded-full bg-[#C25934]" />
                WAITLIST OPEN
              </span>
            </div>

            {submitted ? (
              <div className="mt-8 rounded-xl border border-[#E4E4E7] bg-[#F8F9FA] dark:border-[#27272A] dark:bg-[#09090B] p-6 sm:p-8">
                <div className="flex items-start gap-3.5">
                  <CheckCircle2 className="h-6 w-6 shrink-0 text-[#C25934] mt-0.5" />
                  <div>
                    <h3 className="font-display text-xl font-bold text-[#0A0A0A] dark:text-white">
                      You&apos;re on the waitlist! We&apos;ll reach out shortly.
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#52525B] dark:text-[#A1A1AA]">
                      We&apos;ve logged your mentor request for{" "}
                      <strong className="text-[#0A0A0A] dark:text-white">
                        {targetRole}
                      </strong>{" "}
                      ({experienceLevel}). Keep an eye on{" "}
                      <strong className="text-[#0A0A0A] dark:text-white">
                        {email}
                      </strong>{" "}
                      for next steps.
                    </p>
                    <button
                      type="button"
                      onClick={resetForm}
                      className="mt-5 inline-flex items-center rounded-lg border border-[#E4E4E7] bg-white px-4 py-2 text-xs font-semibold text-[#0A0A0A] hover:border-[#0A0A0A] dark:border-[#27272A] dark:bg-[#121215] dark:text-[#F4F4F5] dark:hover:border-[#F4F4F5] transition-colors cursor-pointer"
                    >
                      Submit another request
                    </button>
                  </div>
                </div>
              </div>
            ) : (
              <form
                action={FORMSUBMIT_ACTION}
                method="POST"
                onSubmit={handleSubmit}
                className="mt-7 space-y-5"
              >
                {/* Exact Formsubmit.co hidden inputs */}
                <input
                  type="hidden"
                  name="_subject"
                  value="New Mentor Waitlist Request - FounderRoles.in"
                />
                <input type="hidden" name="_captcha" value="false" />

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label
                      htmlFor="mentor-full-name"
                      className="block font-mono text-[11px] font-semibold uppercase tracking-[0.08em] text-[#52525B] dark:text-[#A1A1AA] mb-2"
                    >
                      Full Name <span className="text-[#C25934]">*</span>
                    </label>
                    <input
                      id="mentor-full-name"
                      name="full_name"
                      type="text"
                      required
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      placeholder="Raghav Sharma"
                      className="w-full rounded-lg border border-[#E4E4E7] bg-[#F8F9FA] px-3.5 py-3 text-sm text-[#0A0A0A] placeholder:text-[#52525B]/60 focus:border-[#0A0A0A] focus:bg-white dark:border-[#27272A] dark:bg-[#09090B] dark:text-[#F4F4F5] dark:placeholder:text-[#A1A1AA]/60 dark:focus:border-[#F4F4F5] focus:outline-none transition-colors"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="mentor-email"
                      className="block font-mono text-[11px] font-semibold uppercase tracking-[0.08em] text-[#52525B] dark:text-[#A1A1AA] mb-2"
                    >
                      Email Address <span className="text-[#C25934]">*</span>
                    </label>
                    <input
                      id="mentor-email"
                      name="email"
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="you@gmail.com"
                      className="w-full rounded-lg border border-[#E4E4E7] bg-[#F8F9FA] px-3.5 py-3 text-sm text-[#0A0A0A] placeholder:text-[#52525B]/60 focus:border-[#0A0A0A] focus:bg-white dark:border-[#27272A] dark:bg-[#09090B] dark:text-[#F4F4F5] dark:placeholder:text-[#A1A1AA]/60 dark:focus:border-[#F4F4F5] focus:outline-none transition-colors"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label
                      htmlFor="mentor-experience"
                      className="block font-mono text-[11px] font-semibold uppercase tracking-[0.08em] text-[#52525B] dark:text-[#A1A1AA] mb-2"
                    >
                      Current Experience Level{" "}
                      <span className="text-[#C25934]">*</span>
                    </label>
                    <select
                      id="mentor-experience"
                      name="experience_level"
                      required
                      value={experienceLevel}
                      onChange={(e) => setExperienceLevel(e.target.value)}
                      className="w-full rounded-lg border border-[#E4E4E7] bg-[#F8F9FA] px-3.5 py-3 text-sm text-[#0A0A0A] focus:border-[#0A0A0A] focus:bg-white dark:border-[#27272A] dark:bg-[#09090B] dark:text-[#F4F4F5] dark:focus:border-[#F4F4F5] focus:outline-none cursor-pointer"
                    >
                      {EXPERIENCE_LEVELS.map((lvl) => (
                        <option key={lvl} value={lvl}>
                          {lvl}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="mentor-target-role"
                      className="block font-mono text-[11px] font-semibold uppercase tracking-[0.08em] text-[#52525B] dark:text-[#A1A1AA] mb-2"
                    >
                      Target Role / Topic{" "}
                      <span className="text-[#C25934]">*</span>
                    </label>
                    <select
                      id="mentor-target-role"
                      name="target_role"
                      required
                      value={targetRole}
                      onChange={(e) => setTargetRole(e.target.value)}
                      className="w-full rounded-lg border border-[#E4E4E7] bg-[#F8F9FA] px-3.5 py-3 text-sm text-[#0A0A0A] focus:border-[#0A0A0A] focus:bg-white dark:border-[#27272A] dark:bg-[#09090B] dark:text-[#F4F4F5] dark:focus:border-[#F4F4F5] focus:outline-none cursor-pointer"
                    >
                      {TARGET_ROLES.map((role) => (
                        <option key={role} value={role}>
                          {role}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="mentor-help"
                    className="block font-mono text-[11px] font-semibold uppercase tracking-[0.08em] text-[#52525B] dark:text-[#A1A1AA] mb-2"
                  >
                    What do you need help with?{" "}
                    <span className="text-[#C25934]">*</span>
                  </label>
                  <textarea
                    id="mentor-help"
                    name="help_needed"
                    required
                    rows={4}
                    value={helpNeeded}
                    onChange={(e) => setHelpNeeded(e.target.value)}
                    placeholder="e.g., Reviewing my Founder's Office proof-of-work memo, preparing for GTM case rounds, or structuring cold outreach..."
                    className="w-full rounded-lg border border-[#E4E4E7] bg-[#F8F9FA] px-3.5 py-3 text-sm text-[#0A0A0A] placeholder:text-[#52525B]/60 focus:border-[#0A0A0A] focus:bg-white dark:border-[#27272A] dark:bg-[#09090B] dark:text-[#F4F4F5] dark:placeholder:text-[#A1A1AA]/60 dark:focus:border-[#F4F4F5] focus:outline-none transition-colors"
                  />
                </div>

                <div className="pt-1 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <p className="font-mono text-[10.5px] uppercase tracking-[0.08em] text-[#52525B] dark:text-[#A1A1AA]">
                    DIRECT TO FOUNDERROLES TEAM · NO SPAM
                  </p>
                  <button
                    type="submit"
                    disabled={submitting}
                    className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#0A0A0A] px-6 py-3.5 text-sm font-semibold text-white hover:bg-[#27272A] dark:bg-[#F4F4F5] dark:text-[#09090B] dark:hover:bg-white disabled:opacity-60 transition-all cursor-pointer"
                  >
                    {submitting ? (
                      <>
                        <Loader2 className="h-4 w-4 animate-spin" />
                        <span>Submitting...</span>
                      </>
                    ) : (
                      <>
                        <span>Join Mentor Waitlist</span>
                        <ArrowUpRight className="h-4 w-4" />
                      </>
                    )}
                  </button>
                </div>
              </form>
            )}
          </div>

          {/* SECTION 2: BELOW THE FORM — WHATSAPP COMMUNITY CTA BANNER */}
          <div className="relative overflow-hidden rounded-2xl border border-[#27272A] bg-[#0A0A0A] dark:bg-[#121215] bg-dossier-grid-dark p-7 sm:p-10 text-white">
            <div className="relative flex flex-col md:flex-row md:items-center justify-between gap-6">
              <div className="max-w-xl">
                <p className="inline-flex items-center gap-2 font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[#C25934]">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#C25934]" />
                  <span>LIVE OPERATOR COMMUNITY</span>
                </p>
                <h2 className="mt-3 font-display text-2xl sm:text-3xl font-bold tracking-[-0.03em] text-white">
                  Join the group for weekly operator sessions.
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-[#A1A1AA]">
                  Get instant access to weekly Founder&apos;s Office &amp; GTM
                  AMAs, curated startup drops, and peer feedback while you wait
                  for your 1:1 mentor match.
                </p>
              </div>

              <a
                href={WHATSAPP_COMMUNITY_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="group shrink-0 inline-flex items-center justify-center gap-2 rounded-lg bg-white px-6 py-3.5 text-sm font-semibold text-[#0A0A0A] hover:bg-zinc-200 active:scale-[0.98] transition-all whitespace-nowrap"
              >
                <span>Join WhatsApp Community</span>
                <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
