"use client";

import React, { useEffect, useState } from "react";
import {
  ArrowUpRight,
  CheckCircle2,
  Info,
  Loader2,
  X,
} from "lucide-react";
import { MENTOR_CAREER_CATEGORIES, type MentorProfile } from "@/types/mentor";

interface MentorshipRequestModalProps {
  open: boolean;
  onClose: () => void;
  mentor?: MentorProfile | null;
}

const EDUCATION_STATUSES = [
  "Undergraduate Student",
  "Postgraduate Student (MBA / M.Tech / Master's)",
  "Recent Graduate / Fresher",
  "Early-Career Professional (1–3 years)",
  "Working Professional (3+ years)",
];

const MENTORSHIP_FORMATS = [
  "1:1 Career Guidance Call (30 min)",
  "Proof-of-Work / Portfolio Review",
  "Startup Case & Interview Prep",
  "Async Written Feedback",
];

const INTEREST_OPTIONS = [...MENTOR_CAREER_CATEGORIES, "Other"];

export function MentorshipRequestModal({
  open,
  onClose,
  mentor = null,
}: MentorshipRequestModalProps) {
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [organization, setOrganization] = useState("");
  const [currentStatus, setCurrentStatus] = useState(EDUCATION_STATUSES[0]);
  const [careerInterests, setCareerInterests] = useState<string[]>([]);
  const [guidanceNeeded, setGuidanceNeeded] = useState("");
  const [preferredFormat, setPreferredFormat] = useState(MENTORSHIP_FORMATS[0]);
  const [linkedinUrl, setLinkedinUrl] = useState("");

  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [confirmation, setConfirmation] = useState<{
    requestId: string;
    message: string;
  } | null>(null);

  useEffect(() => {
    if (!open) return;
    setErrorMsg(null);
    setConfirmation(null);
    setCareerInterests(mentor ? [mentor.careerCategory] : ["Founder's Office"]);
  }, [open, mentor]);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [open, onClose]);

  if (!open) return null;

  const toggleInterest = (interest: string) => {
    setCareerInterests((prev) =>
      prev.includes(interest)
        ? prev.filter((item) => item !== interest)
        : [...prev, interest]
    );
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);

    if (careerInterests.length === 0) {
      setErrorMsg("Please select at least one career interest.");
      return;
    }

    setSubmitting(true);
    try {
      const response = await fetch("/api/mentorship-requests", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          fullName,
          email,
          organization,
          currentStatus,
          careerInterests,
          guidanceNeeded,
          preferredFormat,
          linkedinUrl,
          mentorSlug: mentor?.slug,
          mentorName: mentor?.fullName,
        }),
      });

      const data = await response.json();
      if (!response.ok || !data.ok) {
        setErrorMsg(
          data.error ?? "Unable to submit your request. Please check your details."
        );
        return;
      }

      setConfirmation({
        requestId: data.requestId,
        message: data.message,
      });
    } catch {
      setErrorMsg("Something went wrong while submitting. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  const resetAndClose = () => {
    setFullName("");
    setEmail("");
    setOrganization("");
    setGuidanceNeeded("");
    setLinkedinUrl("");
    setConfirmation(null);
    setErrorMsg(null);
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-label="Request Mentorship"
    >
      <div
        className="fixed inset-0 bg-[#0A0A0A]/75 backdrop-blur-sm"
        onClick={resetAndClose}
      />

      <div className="relative z-10 w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-2xl border border-[#E4E4E7] bg-white text-[#0A0A0A] dark:border-[#27272A] dark:bg-[#121215] dark:text-[#F4F4F5] shadow-2xl">
        <button
          type="button"
          onClick={resetAndClose}
          aria-label="Close mentorship request modal"
          className="absolute right-4 top-4 inline-flex h-8 w-8 items-center justify-center rounded-lg border border-[#E4E4E7] bg-[#F8F9FA] text-[#52525B] hover:border-[#0A0A0A] hover:text-[#0A0A0A] dark:border-[#27272A] dark:bg-[#09090B] dark:text-[#A1A1AA] dark:hover:border-[#F4F4F5] dark:hover:text-white transition-colors cursor-pointer"
        >
          <X className="h-4 w-4" />
        </button>

        <div className="p-6 sm:p-8">
          <div className="inline-flex items-center gap-2 rounded-full border border-[#E4E4E7] bg-[#F8F9FA] dark:border-[#27272A] dark:bg-[#09090B] px-3 py-1 font-mono text-[10.5px] font-semibold uppercase tracking-[0.12em] text-[#0A0A0A] dark:text-[#F4F4F5]">
            <span className="h-1.5 w-1.5 rounded-full bg-[#C25934]" />
            <span>FounderRoles Mentorship Request</span>
          </div>

          <h2 className="mt-3.5 font-display text-2xl sm:text-[26px] font-bold text-[#0A0A0A] dark:text-white">
            Request Mentorship
          </h2>

          <p className="mt-1.5 text-sm leading-relaxed text-[#52525B] dark:text-[#A1A1AA]">
            {mentor
              ? `Reference archetype: ${mentor.fullName} — ${mentor.careerCategory}. Share your goals so our team can review and match you once confirmed operators are available.`
              : "Tell us about your career goals and what kind of guidance would be most helpful. Every request is reviewed by the FounderRoles team before matching."}
          </p>

          {confirmation ? (
            <div className="mt-6 rounded-xl border border-[#E4E4E7] bg-[#F8F9FA] dark:border-[#27272A] dark:bg-[#09090B] p-6">
              <div className="flex items-start gap-3.5">
                <CheckCircle2 className="h-6 w-6 shrink-0 text-[#C25934] mt-0.5" />
                <div className="space-y-3">
                  <div>
                    <h3 className="font-display text-lg font-bold text-[#0A0A0A] dark:text-white">
                      Mentorship request submitted
                    </h3>
                    <p className="mt-1 text-sm leading-relaxed text-[#52525B] dark:text-[#A1A1AA]">
                      Thank you,{" "}
                      <strong className="text-[#0A0A0A] dark:text-white">
                        {fullName}
                      </strong>
                      . {confirmation.message}
                    </p>
                  </div>

                  <div className="rounded-lg border border-[#E4E4E7] bg-white dark:border-[#27272A] dark:bg-[#121215] px-4 py-3 text-xs text-[#52525B] dark:text-[#A1A1AA] space-y-1">
                    <p>
                      <span>Reference ID:</span>{" "}
                      <strong className="font-mono text-[#C25934]">
                        {confirmation.requestId}
                      </strong>
                    </p>
                    <p>
                      <span>Status:</span>{" "}
                      <strong className="text-[#0A0A0A] dark:text-white">
                        Queued for Administrative Review
                      </strong>
                    </p>
                    <p className="pt-1">
                      Note: Mentorship sessions are never auto-confirmed. You
                      will only receive a confirmation once a verified operator
                      is matched and approves the slot.
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={resetAndClose}
                    className="inline-flex items-center gap-2 rounded-lg bg-[#0A0A0A] px-5 py-2.5 text-xs font-semibold text-white hover:bg-[#27272A] dark:bg-[#F4F4F5] dark:text-[#09090B] dark:hover:bg-white transition-colors cursor-pointer"
                  >
                    <span>Return to Mentorship</span>
                  </button>
                </div>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="mt-6 space-y-4">
              {errorMsg && (
                <div className="rounded-lg border border-[#C25934]/40 bg-[#C25934]/10 px-4 py-3 text-xs text-[#C25934]">
                  {errorMsg}
                </div>
              )}

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="mnt-fullname"
                    className="block font-mono text-[11px] font-semibold uppercase tracking-[0.08em] text-[#52525B] dark:text-[#A1A1AA] mb-1.5"
                  >
                    Full name <span className="text-[#C25934]">*</span>
                  </label>
                  <input
                    id="mnt-fullname"
                    type="text"
                    required
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder="Ananya Sharma"
                    className="w-full rounded-lg border border-[#E4E4E7] bg-[#F8F9FA] px-3.5 py-2.5 text-sm text-[#0A0A0A] placeholder:text-[#52525B]/60 focus:border-[#0A0A0A] focus:bg-white dark:border-[#27272A] dark:bg-[#09090B] dark:text-[#F4F4F5] dark:focus:border-[#F4F4F5] focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="mnt-email"
                    className="block font-mono text-[11px] font-semibold uppercase tracking-[0.08em] text-[#52525B] dark:text-[#A1A1AA] mb-1.5"
                  >
                    Email <span className="text-[#C25934]">*</span>
                  </label>
                  <input
                    id="mnt-email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@domain.com"
                    className="w-full rounded-lg border border-[#E4E4E7] bg-[#F8F9FA] px-3.5 py-2.5 text-sm text-[#0A0A0A] placeholder:text-[#52525B]/60 focus:border-[#0A0A0A] focus:bg-white dark:border-[#27272A] dark:bg-[#09090B] dark:text-[#F4F4F5] dark:focus:border-[#F4F4F5] focus:outline-none"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="mnt-org"
                    className="block font-mono text-[11px] font-semibold uppercase tracking-[0.08em] text-[#52525B] dark:text-[#A1A1AA] mb-1.5"
                  >
                    College or organisation{" "}
                    <span className="text-[#C25934]">*</span>
                  </label>
                  <input
                    id="mnt-org"
                    type="text"
                    required
                    value={organization}
                    onChange={(e) => setOrganization(e.target.value)}
                    placeholder="e.g., BITS Pilani / Early-Stage Startup"
                    className="w-full rounded-lg border border-[#E4E4E7] bg-[#F8F9FA] px-3.5 py-2.5 text-sm text-[#0A0A0A] placeholder:text-[#52525B]/60 focus:border-[#0A0A0A] focus:bg-white dark:border-[#27272A] dark:bg-[#09090B] dark:text-[#F4F4F5] dark:focus:border-[#F4F4F5] focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="mnt-status"
                    className="block font-mono text-[11px] font-semibold uppercase tracking-[0.08em] text-[#52525B] dark:text-[#A1A1AA] mb-1.5"
                  >
                    Current status <span className="text-[#C25934]">*</span>
                  </label>
                  <select
                    id="mnt-status"
                    required
                    value={currentStatus}
                    onChange={(e) => setCurrentStatus(e.target.value)}
                    className="w-full rounded-lg border border-[#E4E4E7] bg-[#F8F9FA] px-3.5 py-2.5 text-sm text-[#0A0A0A] focus:border-[#0A0A0A] focus:bg-white dark:border-[#27272A] dark:bg-[#09090B] dark:text-[#F4F4F5] dark:focus:border-[#F4F4F5] focus:outline-none"
                  >
                    {EDUCATION_STATUSES.map((status) => (
                      <option key={status} value={status}>
                        {status}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <span className="block font-mono text-[11px] font-semibold uppercase tracking-[0.08em] text-[#52525B] dark:text-[#A1A1AA] mb-2">
                  Career interests <span className="text-[#C25934]">*</span>
                </span>
                <div className="flex flex-wrap gap-2">
                  {INTEREST_OPTIONS.map((option) => {
                    const selected = careerInterests.includes(option);
                    return (
                      <button
                        key={option}
                        type="button"
                        onClick={() => toggleInterest(option)}
                        aria-pressed={selected}
                        className={`rounded-md border px-3 py-1.5 font-mono text-[11px] font-semibold transition-all cursor-pointer ${
                          selected
                            ? "border-[#0A0A0A] bg-[#0A0A0A] text-white dark:border-[#F4F4F5] dark:bg-[#F4F4F5] dark:text-[#09090B]"
                            : "border-[#E4E4E7] bg-[#F8F9FA] text-[#52525B] hover:border-[#0A0A0A] dark:border-[#27272A] dark:bg-[#09090B] dark:text-[#A1A1AA] dark:hover:border-[#F4F4F5]"
                        }`}
                      >
                        {option}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div>
                <label
                  htmlFor="mnt-guidance"
                  className="block font-mono text-[11px] font-semibold uppercase tracking-[0.08em] text-[#52525B] dark:text-[#A1A1AA] mb-1.5"
                >
                  What guidance are you looking for?{" "}
                  <span className="text-[#C25934]">*</span>
                </label>
                <textarea
                  id="mnt-guidance"
                  required
                  rows={3}
                  value={guidanceNeeded}
                  onChange={(e) => setGuidanceNeeded(e.target.value)}
                  placeholder="Share specific questions—e.g., transitioning into a Founder's Office role, reviewing a GTM teardown portfolio, or preparing for BizOps cases..."
                  className="w-full rounded-lg border border-[#E4E4E7] bg-[#F8F9FA] px-3.5 py-2.5 text-sm text-[#0A0A0A] placeholder:text-[#52525B]/60 focus:border-[#0A0A0A] focus:bg-white dark:border-[#27272A] dark:bg-[#09090B] dark:text-[#F4F4F5] dark:focus:border-[#F4F4F5] focus:outline-none"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="mnt-format"
                    className="block font-mono text-[11px] font-semibold uppercase tracking-[0.08em] text-[#52525B] dark:text-[#A1A1AA] mb-1.5"
                  >
                    Preferred mentorship format{" "}
                    <span className="text-[#C25934]">*</span>
                  </label>
                  <select
                    id="mnt-format"
                    required
                    value={preferredFormat}
                    onChange={(e) => setPreferredFormat(e.target.value)}
                    className="w-full rounded-lg border border-[#E4E4E7] bg-[#F8F9FA] px-3.5 py-2.5 text-sm text-[#0A0A0A] focus:border-[#0A0A0A] focus:bg-white dark:border-[#27272A] dark:bg-[#09090B] dark:text-[#F4F4F5] dark:focus:border-[#F4F4F5] focus:outline-none"
                  >
                    {MENTORSHIP_FORMATS.map((fmt) => (
                      <option key={fmt} value={fmt}>
                        {fmt}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="mnt-linkedin"
                    className="block font-mono text-[11px] font-semibold uppercase tracking-[0.08em] text-[#52525B] dark:text-[#A1A1AA] mb-1.5"
                  >
                    LinkedIn profile <span className="text-[#C25934]">*</span>
                  </label>
                  <input
                    id="mnt-linkedin"
                    type="url"
                    required
                    value={linkedinUrl}
                    onChange={(e) => setLinkedinUrl(e.target.value)}
                    placeholder="https://linkedin.com/in/your-profile"
                    className="w-full rounded-lg border border-[#E4E4E7] bg-[#F8F9FA] px-3.5 py-2.5 text-sm text-[#0A0A0A] placeholder:text-[#52525B]/60 focus:border-[#0A0A0A] focus:bg-white dark:border-[#27272A] dark:bg-[#09090B] dark:text-[#F4F4F5] dark:focus:border-[#F4F4F5] focus:outline-none"
                  />
                </div>
              </div>

              <div className="flex items-start gap-2.5 rounded-lg border border-[#E4E4E7] bg-[#F8F9FA] dark:border-[#27272A] dark:bg-[#09090B] px-3.5 py-3 text-[11.5px] leading-relaxed text-[#52525B] dark:text-[#A1A1AA]">
                <Info className="h-4 w-4 shrink-0 text-[#C25934] mt-0.5" />
                <span>
                  Requests are queued for FounderRoles administrative review.
                  Submitting this form does not promise an automatic or
                  pre-confirmed mentorship session.
                </span>
              </div>

              <button
                type="submit"
                disabled={submitting}
                className="w-full inline-flex items-center justify-center gap-2 rounded-lg bg-[#0A0A0A] px-5 py-3.5 text-sm font-semibold text-white hover:bg-[#27272A] dark:bg-[#F4F4F5] dark:text-[#09090B] dark:hover:bg-white disabled:opacity-60 transition-all cursor-pointer"
              >
                {submitting ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" />
                    <span>Submitting Request...</span>
                  </>
                ) : (
                  <>
                    <span>Submit Mentorship Request</span>
                    <ArrowUpRight className="h-4 w-4" />
                  </>
                )}
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
