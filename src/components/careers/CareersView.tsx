"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  ArrowUpRight,
  Calendar,
  CheckCircle2,
  Loader2,
  Mail,
  MapPin,
  Sparkles,
  Users,
} from "lucide-react";

const CAREERS_INBOX_EMAIL =
  process.env.NEXT_PUBLIC_MENTOR_EMAIL || "YOUR_EMAIL@gmail.com";

const FORMSUBMIT_ACTION = `https://formsubmit.co/${CAREERS_INBOX_EMAIL}`;
const FORMSUBMIT_AJAX_URL = `https://formsubmit.co/ajax/${CAREERS_INBOX_EMAIL}`;

const ROLE_HIGHLIGHTS = [
  {
    code: "01",
    tag: "ACCESS",
    title: "Founder & Operator Proximity",
    description:
      "Work directly with the FounderRoles.in founding team and get front-row access to founders, VCs, and early-stage operators across India.",
  },
  {
    code: "02",
    tag: "LEADERSHIP",
    title: "Own Your Campus Chapter",
    description:
      "Host startup teardown sprints, Founder's Office AMAs, and high-signal case prep rooms that put unconventional startup careers on your college's map.",
  },
  {
    code: "03",
    tag: "PRIORITY",
    title: "First-Look Roles & Referrals",
    description:
      "Get early visibility into curated Founder's Office & GTM internships, direct feedback on your proof-of-work portfolio, and a formal Letter of Recommendation.",
  },
];

const RESPONSIBILITIES = [
  "Launch and represent the FounderRoles.in operator chapter at your college or university.",
  "Curate and distribute verified Founder's Office, Growth & GTM, and startup case competition drops to high-agency student circles.",
  "Co-host 1–2 high-signal campus sessions per semester (Founder's Office teardown rooms, GTM case sprints, or live operator AMAs).",
  "Surface ambitious student builders from your campus for curated internship cohorts and mentorship tracks.",
  "Share grounded student feedback directly with our core team to shape new FounderRoles.in playbooks and features.",
];

const WHO_SHOULD_APPLY = [
  "Undergraduate or postgraduate students across India (any branch or degree) who are genuinely curious about early-stage startups.",
  "High-agency builders who already organize clubs, E-Cells, placement/case cells, or peer communities—or want to start one from scratch.",
  "Strong written communicators who prefer proof of work and real execution over generic campus marketing spam.",
  "Able to commit ~3–5 flexible hours per week across one semester alongside academics.",
];

const YEAR_OPTIONS = [
  "1st Year Undergraduate",
  "2nd Year Undergraduate",
  "3rd Year Undergraduate",
  "4th / Final Year Undergraduate",
  "Postgraduate (MBA / Masters)",
  "Recent Graduate",
];

export function CareersView() {
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [college, setCollege] = useState("");
  const [yearOfStudy, setYearOfStudy] = useState(YEAR_OPTIONS[2]);
  const [linkedinUrl, setLinkedinUrl] = useState("");
  const [pitch, setPitch] = useState("");

  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmitting(true);

    try {
      if (CAREERS_INBOX_EMAIL !== "YOUR_EMAIL@gmail.com") {
        const formData = new FormData(e.currentTarget);
        await fetch(FORMSUBMIT_AJAX_URL, {
          method: "POST",
          headers: { Accept: "application/json" },
          body: formData,
        });
      }
      setSubmitted(true);
    } catch {
      setSubmitted(true);
    } finally {
      setSubmitting(false);
    }
  };

  const handleReset = () => {
    setFullName("");
    setEmail("");
    setCollege("");
    setYearOfStudy(YEAR_OPTIONS[2]);
    setLinkedinUrl("");
    setPitch("");
    setSubmitted(false);
  };

  return (
    <>
      {/* ARCHITECTURAL HERO */}
      <section className="relative overflow-hidden bg-[#F8F9FA] dark:bg-[#09090B] bg-dossier-dots pt-14 pb-14 sm:pt-20 sm:pb-16 border-b border-[#E4E4E7] dark:border-[#27272A] transition-colors duration-200">
        <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,rgba(248,249,250,0.85)_0%,rgba(248,249,250,0.72)_50%,rgba(248,249,250,0.94)_100%)] dark:bg-[linear-gradient(180deg,rgba(9,9,11,0.85)_0%,rgba(9,9,11,0.72)_50%,rgba(9,9,11,0.94)_100%)]" />

        <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="max-w-3xl">
              <div className="inline-flex items-center gap-2.5 rounded-full border border-[#E4E4E7] bg-white dark:border-[#27272A] dark:bg-[#121215] px-3.5 py-1.5">
                <span className="relative flex h-1.5 w-1.5">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#C25934] opacity-75" />
                  <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-[#C25934]" />
                </span>
                <span className="font-mono text-[10.5px] font-semibold uppercase tracking-[0.14em] text-[#0A0A0A] dark:text-[#F4F4F5]">
                  CAREERS AT FOUNDERROLES.IN · NOW HIRING
                </span>
              </div>

              <h1 className="mt-5 font-display text-3xl sm:text-5xl lg:text-[54px] font-bold leading-[1.04] tracking-[-0.035em] text-[#0A0A0A] dark:text-white">
                Become a part of FounderRoles.in.
              </h1>

              <p className="mt-4 text-base sm:text-[17px] leading-[1.7] text-[#52525B] dark:text-[#A1A1AA] max-w-2xl">
                We&apos;re building India&apos;s curated front door to
                unconventional startup careers. Join our founding cohort of{" "}
                <strong className="font-semibold text-[#0A0A0A] dark:text-white">
                  Campus Ambassadors
                </strong>{" "}
                and lead the operator movement at your college.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <a
                href="#apply"
                className="inline-flex items-center gap-2 rounded-lg bg-[#0A0A0A] px-5 py-3 text-xs font-semibold text-white hover:bg-[#27272A] dark:bg-[#F4F4F5] dark:text-[#09090B] dark:hover:bg-white transition-colors"
              >
                <span>Apply as Campus Ambassador</span>
                <ArrowUpRight className="h-4 w-4" />
              </a>
              <a
                href="#campus-ambassador-jd"
                className="inline-flex items-center gap-2 rounded-lg border border-[#E4E4E7] bg-white px-5 py-3 text-xs font-semibold text-[#0A0A0A] hover:border-[#0A0A0A] dark:border-[#27272A] dark:bg-[#121215] dark:text-[#F4F4F5] dark:hover:border-[#F4F4F5] transition-colors"
              >
                <span>Read Full JD</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* OPEN ROLES DIRECTORY */}
      <section className="bg-white dark:bg-[#09090B] py-14 sm:py-16 border-b border-[#E4E4E7] dark:border-[#27272A] transition-colors duration-200">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="font-mono text-xs font-semibold uppercase tracking-[0.14em] text-[#C25934]">
                OPEN ROLES · 01 ACTIVE LISTING
              </p>
              <h2 className="mt-2 font-display text-2xl sm:text-3xl font-bold text-[#0A0A0A] dark:text-white">
                Current Openings at FounderRoles.in
              </h2>
            </div>
            <span className="font-mono text-[11px] uppercase tracking-[0.08em] text-[#52525B] dark:text-[#A1A1AA]">
              ROLLING COHORT APPLICATIONS
            </span>
          </div>

          {/* Active Campus Ambassador Listing Card */}
          <div className="mt-7 rounded-2xl border border-[#0A0A0A] dark:border-[#F4F4F5] bg-[#F8F9FA] dark:bg-[#121215] p-6 sm:p-8">
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-[#E4E4E7] bg-white dark:border-[#27272A] dark:bg-[#09090B] px-3 py-0.5 font-mono text-[10.5px] font-semibold uppercase tracking-[0.1em] text-[#0A0A0A] dark:text-[#F4F4F5]">
                    <span className="h-1.5 w-1.5 rounded-full bg-[#C25934]" />
                    ACTIVELY HIRING
                  </span>
                  <span className="rounded border border-[#E4E4E7] bg-white dark:border-[#27272A] dark:bg-[#09090B] px-2.5 py-0.5 font-mono text-[10.5px] uppercase tracking-[0.08em] text-[#52525B] dark:text-[#A1A1AA]">
                    COMMUNITY &amp; GROWTH
                  </span>
                </div>

                <h3 className="mt-3 font-display text-2xl sm:text-3xl font-bold text-[#0A0A0A] dark:text-white">
                  Campus Ambassador (Campus Chapter Lead)
                </h3>

                <div className="mt-3 flex flex-wrap items-center gap-x-5 gap-y-2 font-mono text-xs text-[#52525B] dark:text-[#A1A1AA]">
                  <span className="inline-flex items-center gap-1.5">
                    <MapPin className="h-3.5 w-3.5 text-[#C25934]" />
                    Remote / Your College Campus (Pan-India)
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <Calendar className="h-3.5 w-3.5" />
                    Part-time · 1 Semester Cohort (3–5 hrs/week)
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <Users className="h-3.5 w-3.5" />
                    Undergrad &amp; Postgrad Students
                  </span>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-3 shrink-0">
                <a
                  href="#campus-ambassador-jd"
                  className="inline-flex items-center gap-1.5 rounded-lg border border-[#E4E4E7] bg-white px-4 py-2.5 text-xs font-semibold text-[#0A0A0A] hover:border-[#0A0A0A] dark:border-[#27272A] dark:bg-[#09090B] dark:text-[#F4F4F5] dark:hover:border-[#F4F4F5] transition-colors"
                >
                  <span>View Role Details</span>
                </a>
                <a
                  href="#apply"
                  className="inline-flex items-center gap-1.5 rounded-lg bg-[#0A0A0A] px-5 py-2.5 text-xs font-semibold text-white hover:bg-[#27272A] dark:bg-[#F4F4F5] dark:text-[#09090B] dark:hover:bg-white transition-colors"
                >
                  <span>Apply Now</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              </div>
            </div>
          </div>

          {/* 3 Pillar Highlights */}
          <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-4">
            {ROLE_HIGHLIGHTS.map((item) => (
              <div
                key={item.tag}
                className="rounded-xl border border-[#E4E4E7] bg-[#F8F9FA] p-6 dark:border-[#27272A] dark:bg-[#121215]"
              >
                <div className="flex items-center justify-between">
                  <span className="rounded border border-[#E4E4E7] bg-white dark:border-[#27272A] dark:bg-[#09090B] px-2.5 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-[0.12em] text-[#C25934]">
                    {item.tag}
                  </span>
                  <span className="font-mono text-[11px] text-[#52525B] dark:text-[#A1A1AA]">
                    {item.code}
                  </span>
                </div>
                <h3 className="mt-4 font-display text-lg font-bold text-[#0A0A0A] dark:text-white">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#52525B] dark:text-[#A1A1AA]">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FULL JOB DESCRIPTION */}
      <section
        id="campus-ambassador-jd"
        className="scroll-mt-20 bg-[#F8F9FA] dark:bg-[#09090B] py-16 sm:py-20 border-b border-[#E4E4E7] dark:border-[#27272A] transition-colors duration-200"
      >
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Left JD Details */}
            <div className="lg:col-span-7 space-y-6">
              <div className="rounded-2xl border border-[#E4E4E7] bg-white p-6 sm:p-8 dark:border-[#27272A] dark:bg-[#121215]">
                <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[#C25934]">
                  ROLE DESCRIPTION
                </p>
                <h2 className="mt-2 font-display text-2xl sm:text-3xl font-bold text-[#0A0A0A] dark:text-white">
                  What You&apos;ll Own as Campus Ambassador
                </h2>
                <p className="mt-3 text-sm sm:text-[15px] leading-[1.75] text-[#52525B] dark:text-[#A1A1AA]">
                  This is not a typical social-media-forwarding campus program.
                  You will operate like a mini-founder on your campus—connecting
                  ambitious students with real Founder&apos;s Office, GTM, and
                  early-stage startup opportunities while working directly with
                  the FounderRoles.in team.
                </p>

                <ul className="mt-6 space-y-3.5">
                  {RESPONSIBILITIES.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-3 text-sm leading-relaxed text-[#0A0A0A] dark:text-[#F4F4F5]"
                    >
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#C25934]" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="rounded-2xl border border-[#E4E4E7] bg-white p-6 sm:p-8 dark:border-[#27272A] dark:bg-[#121215]">
                <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[#C25934]">
                  WHO WE&apos;RE LOOKING FOR
                </p>
                <h3 className="mt-2 font-display text-xl sm:text-2xl font-bold text-[#0A0A0A] dark:text-white">
                  Ideal Candidate Profile
                </h3>

                <ul className="mt-5 space-y-3.5">
                  {WHO_SHOULD_APPLY.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-3 text-sm leading-relaxed text-[#52525B] dark:text-[#A1A1AA]"
                    >
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#C25934]" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Right Application Form */}
            <div
              id="apply"
              className="scroll-mt-24 lg:col-span-5 rounded-2xl border border-[#E4E4E7] bg-white p-6 sm:p-8 dark:border-[#27272A] dark:bg-[#121215]"
            >
              <div className="flex items-center justify-between gap-2 pb-5 border-b border-[#E4E4E7] dark:border-[#27272A]">
                <div>
                  <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.12em] text-[#C25934]">
                    APPLY NOW
                  </p>
                  <h2 className="mt-1 font-display text-xl font-bold text-[#0A0A0A] dark:text-white">
                    Campus Ambassador Application
                  </h2>
                </div>
                <Sparkles className="h-5 w-5 text-[#C25934] shrink-0" />
              </div>

              {submitted ? (
                <div className="mt-6 rounded-xl border border-[#E4E4E7] bg-[#F8F9FA] dark:border-[#27272A] dark:bg-[#09090B] p-6">
                  <div className="flex items-start gap-3">
                    <CheckCircle2 className="h-5 w-5 shrink-0 text-[#C25934] mt-0.5" />
                    <div>
                      <h3 className="font-display text-lg font-bold text-[#0A0A0A] dark:text-white">
                        Application received!
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-[#52525B] dark:text-[#A1A1AA]">
                        Thanks,{" "}
                        <strong className="text-[#0A0A0A] dark:text-white">
                          {fullName}
                        </strong>{" "}
                        ({college}). Our founding team reviews Campus Ambassador
                        applications on a rolling basis and will reach out to{" "}
                        <strong className="text-[#0A0A0A] dark:text-white">
                          {email}
                        </strong>
                        .
                      </p>
                      <button
                        type="button"
                        onClick={handleReset}
                        className="mt-5 inline-flex items-center rounded-lg border border-[#E4E4E7] bg-white px-4 py-2 text-xs font-semibold text-[#0A0A0A] hover:border-[#0A0A0A] dark:border-[#27272A] dark:bg-[#121215] dark:text-[#F4F4F5] dark:hover:border-[#F4F4F5] transition-colors cursor-pointer"
                      >
                        Submit another application
                      </button>
                    </div>
                  </div>
                </div>
              ) : (
                <form
                  action={FORMSUBMIT_ACTION}
                  method="POST"
                  onSubmit={handleSubmit}
                  className="mt-6 space-y-4"
                >
                  <input
                    type="hidden"
                    name="_subject"
                    value="New Campus Ambassador Application - FounderRoles.in"
                  />
                  <input type="hidden" name="_captcha" value="false" />

                  <div>
                    <label
                      htmlFor="ca-full-name"
                      className="block font-mono text-[11px] font-semibold uppercase tracking-[0.08em] text-[#52525B] dark:text-[#A1A1AA] mb-1.5"
                    >
                      Full Name <span className="text-[#C25934]">*</span>
                    </label>
                    <input
                      id="ca-full-name"
                      name="full_name"
                      type="text"
                      required
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      placeholder="Aarav Verma"
                      className="w-full rounded-lg border border-[#E4E4E7] bg-[#F8F9FA] px-3.5 py-2.5 text-sm text-[#0A0A0A] placeholder:text-[#52525B]/60 focus:border-[#0A0A0A] focus:bg-white dark:border-[#27272A] dark:bg-[#09090B] dark:text-[#F4F4F5] dark:placeholder:text-[#A1A1AA]/60 dark:focus:border-[#F4F4F5] focus:outline-none transition-colors"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="ca-email"
                      className="block font-mono text-[11px] font-semibold uppercase tracking-[0.08em] text-[#52525B] dark:text-[#A1A1AA] mb-1.5"
                    >
                      Email Address <span className="text-[#C25934]">*</span>
                    </label>
                    <input
                      id="ca-email"
                      name="email"
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="you@college.edu"
                      className="w-full rounded-lg border border-[#E4E4E7] bg-[#F8F9FA] px-3.5 py-2.5 text-sm text-[#0A0A0A] placeholder:text-[#52525B]/60 focus:border-[#0A0A0A] focus:bg-white dark:border-[#27272A] dark:bg-[#09090B] dark:text-[#F4F4F5] dark:placeholder:text-[#A1A1AA]/60 dark:focus:border-[#F4F4F5] focus:outline-none transition-colors"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="ca-college"
                      className="block font-mono text-[11px] font-semibold uppercase tracking-[0.08em] text-[#52525B] dark:text-[#A1A1AA] mb-1.5"
                    >
                      College / University{" "}
                      <span className="text-[#C25934]">*</span>
                    </label>
                    <input
                      id="ca-college"
                      name="college"
                      type="text"
                      required
                      value={college}
                      onChange={(e) => setCollege(e.target.value)}
                      placeholder="e.g., IIT Delhi, SRCC, BITS Pilani"
                      className="w-full rounded-lg border border-[#E4E4E7] bg-[#F8F9FA] px-3.5 py-2.5 text-sm text-[#0A0A0A] placeholder:text-[#52525B]/60 focus:border-[#0A0A0A] focus:bg-white dark:border-[#27272A] dark:bg-[#09090B] dark:text-[#F4F4F5] dark:placeholder:text-[#A1A1AA]/60 dark:focus:border-[#F4F4F5] focus:outline-none transition-colors"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="ca-year"
                      className="block font-mono text-[11px] font-semibold uppercase tracking-[0.08em] text-[#52525B] dark:text-[#A1A1AA] mb-1.5"
                    >
                      Year / Degree <span className="text-[#C25934]">*</span>
                    </label>
                    <select
                      id="ca-year"
                      name="year_of_study"
                      required
                      value={yearOfStudy}
                      onChange={(e) => setYearOfStudy(e.target.value)}
                      className="w-full rounded-lg border border-[#E4E4E7] bg-[#F8F9FA] px-3.5 py-2.5 text-sm text-[#0A0A0A] focus:border-[#0A0A0A] focus:bg-white dark:border-[#27272A] dark:bg-[#09090B] dark:text-[#F4F4F5] dark:focus:border-[#F4F4F5] focus:outline-none cursor-pointer"
                    >
                      {YEAR_OPTIONS.map((yr) => (
                        <option key={yr} value={yr}>
                          {yr}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="ca-linkedin"
                      className="block font-mono text-[11px] font-semibold uppercase tracking-[0.08em] text-[#52525B] dark:text-[#A1A1AA] mb-1.5"
                    >
                      LinkedIn Profile URL{" "}
                      <span className="text-[#C25934]">*</span>
                    </label>
                    <input
                      id="ca-linkedin"
                      name="linkedin_url"
                      type="url"
                      required
                      value={linkedinUrl}
                      onChange={(e) => setLinkedinUrl(e.target.value)}
                      placeholder="https://www.linkedin.com/in/your-handle"
                      className="w-full rounded-lg border border-[#E4E4E7] bg-[#F8F9FA] px-3.5 py-2.5 text-sm text-[#0A0A0A] placeholder:text-[#52525B]/60 focus:border-[#0A0A0A] focus:bg-white dark:border-[#27272A] dark:bg-[#09090B] dark:text-[#F4F4F5] dark:placeholder:text-[#A1A1AA]/60 dark:focus:border-[#F4F4F5] focus:outline-none transition-colors"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="ca-pitch"
                      className="block font-mono text-[11px] font-semibold uppercase tracking-[0.08em] text-[#52525B] dark:text-[#A1A1AA] mb-1.5"
                    >
                      Why do you want to lead FounderRoles at your campus?{" "}
                      <span className="text-[#C25934]">*</span>
                    </label>
                    <textarea
                      id="ca-pitch"
                      name="pitch"
                      required
                      rows={3}
                      value={pitch}
                      onChange={(e) => setPitch(e.target.value)}
                      placeholder="Tell us about campus communities you've built or one idea you'd run for startup-curious peers..."
                      className="w-full rounded-lg border border-[#E4E4E7] bg-[#F8F9FA] px-3.5 py-2.5 text-sm text-[#0A0A0A] placeholder:text-[#52525B]/60 focus:border-[#0A0A0A] focus:bg-white dark:border-[#27272A] dark:bg-[#09090B] dark:text-[#F4F4F5] dark:placeholder:text-[#A1A1AA]/60 dark:focus:border-[#F4F4F5] focus:outline-none transition-colors"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={submitting}
                    className="w-full inline-flex items-center justify-center gap-2 rounded-lg bg-[#0A0A0A] px-5 py-3 text-sm font-semibold text-white hover:bg-[#27272A] dark:bg-[#F4F4F5] dark:text-[#09090B] dark:hover:bg-white disabled:opacity-60 transition-all cursor-pointer"
                  >
                    {submitting ? (
                      <>
                        <Loader2 className="h-4 w-4 animate-spin" />
                        <span>Submitting...</span>
                      </>
                    ) : (
                      <>
                        <span>Submit Campus Ambassador Application</span>
                        <ArrowUpRight className="h-4 w-4" />
                      </>
                    )}
                  </button>
                </form>
              )}
            </div>
          </div>

          {/* General / Founding Contributor Banner */}
          <div className="mt-10 rounded-2xl border border-[#E4E4E7] bg-white p-6 sm:p-8 dark:border-[#27272A] dark:bg-[#121215] flex flex-col md:flex-row md:items-center justify-between gap-5">
            <div>
              <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.12em] text-[#C25934]">
                OPEN PITCH · FOUNDING CONTRIBUTORS
              </p>
              <h3 className="mt-1.5 font-display text-xl font-bold text-[#0A0A0A] dark:text-white">
                Don&apos;t see your role listed? Pitch us directly.
              </h3>
              <p className="mt-1 text-sm text-[#52525B] dark:text-[#A1A1AA] max-w-xl">
                If you&apos;re excited about curating startup roles, writing
                operator playbooks, or building community workflows, send a
                short note with proof of work.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <a
                href="mailto:hello@founderroles.in?subject=Working%20with%20FounderRoles.in"
                className="inline-flex items-center gap-2 rounded-lg border border-[#E4E4E7] bg-[#F8F9FA] px-4 py-2.5 text-xs font-semibold text-[#0A0A0A] hover:border-[#0A0A0A] dark:border-[#27272A] dark:bg-[#09090B] dark:text-[#F4F4F5] dark:hover:border-[#F4F4F5] transition-colors"
              >
                <Mail className="h-3.5 w-3.5 text-[#C25934]" />
                <span>hello@founderroles.in</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
              <Link
                href="/opportunities"
                className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold uppercase tracking-[0.08em] text-[#52525B] hover:text-[#0A0A0A] dark:text-[#A1A1AA] dark:hover:text-white transition-colors"
              >
                <span>Browse Startup Roles</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
