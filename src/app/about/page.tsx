import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, Mail } from "lucide-react";
import { SiteShell } from "@/components/SiteShell";

export const metadata: Metadata = {
  title: "About — FounderRoles.in",
  description:
    "Your entry into the startup ecosystem. Why we started FounderRoles.in to help students, freshers, and early-career builders discover high-agency startup roles.",
};

const CORE_PILLARS = [
  {
    code: "01",
    title: "Discover",
    subtitle: "Curated roles & competitions",
    description:
      "Bypass generic job portals and surface high-ownership Founder's Office, Chief of Staff, GTM, Ops, and startup case competitions worth your time.",
    href: "/opportunities",
    cta: "Explore Opportunities",
  },
  {
    code: "02",
    title: "Learn",
    subtitle: "Playbooks & case breakdowns",
    description:
      "Master how early-stage teams think through concise operator guides, cold outreach templates, and practical startup teardown frameworks.",
    href: "/resources",
    cta: "Read Resources",
  },
  {
    code: "03",
    title: "Become",
    subtitle: "Operator mentorship & community",
    description:
      "Connect with experienced builders who have navigated the exact 0–3 year transition, and grow alongside ambitious peers inside our community.",
    href: "/mentorship",
    cta: "Join Mentorship Waitlist",
  },
];

const CONNECT_LINKS = [
  { label: "LinkedIn", href: "https://www.linkedin.com", external: true },
  {
    label: "WhatsApp Community",
    href: process.env.NEXT_PUBLIC_WHATSAPP_URL || "https://chat.whatsapp.com",
    external: true,
  },
  { label: "Instagram", href: "https://www.instagram.com", external: true },
  {
    label: "hello@founderroles.in",
    href: "mailto:hello@founderroles.in",
    external: false,
    isEmail: true,
  },
];

export default function AboutPage() {
  return (
    <SiteShell>
      {/* HERO */}
      <section className="relative overflow-hidden bg-[#F8F9FA] dark:bg-[#09090B] bg-dossier-dots pt-14 pb-14 sm:pt-20 sm:pb-16 border-b border-[#E4E4E7] dark:border-[#27272A] transition-colors duration-200">
        <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,rgba(248,249,250,0.85)_0%,rgba(248,249,250,0.72)_50%,rgba(248,249,250,0.94)_100%)] dark:bg-[linear-gradient(180deg,rgba(9,9,11,0.85)_0%,rgba(9,9,11,0.72)_50%,rgba(9,9,11,0.94)_100%)]" />

        <div className="relative mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <div className="inline-flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-[0.14em] text-[#C25934]">
            <span className="h-1.5 w-1.5 rounded-full bg-[#C25934]" />
            <span>05 / ABOUT FOUNDERROLES.IN</span>
          </div>

          <h1 className="mt-4 font-display text-3xl sm:text-5xl lg:text-[56px] font-bold leading-[1.04] tracking-[-0.035em] text-[#0A0A0A] dark:text-white max-w-3xl">
            Your entry into the startup ecosystem.
          </h1>

          <div className="mt-7 max-w-3xl space-y-4 text-base sm:text-[17px] leading-[1.78] text-[#52525B] dark:text-[#A1A1AA]">
            <p>
              We started{" "}
              <strong className="font-semibold text-[#0A0A0A] dark:text-white">
                FounderRoles.in
              </strong>{" "}
              to fix a clear visibility gap in Indian early-career hiring:
              ambitious students, freshers, and professionals with 0–3 years of
              experience are pushed toward standardized placement pipelines and
              noisy job portals—while the highest-learning roles inside
              fast-moving startups stay hidden behind warm introductions.
            </p>
            <p>
              Whether you want to operate inside a Founder&apos;s Office, scale
              GTM &amp; Growth loops, run Strategy &amp; Ops, or step into a
              Chief of Staff seat alongside real operators, FounderRoles.in is
              built to be your curated front door into the world of builders.
            </p>
          </div>
        </div>
      </section>

      {/* CORE PILLARS (3 MINIMAL CARDS) */}
      <section className="bg-white dark:bg-[#09090B] py-16 sm:py-24 border-b border-[#E4E4E7] dark:border-[#27272A] transition-colors duration-200">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <p className="font-mono text-xs font-semibold uppercase tracking-[0.14em] text-[#C25934]">
            CORE PILLARS · DISCOVER. LEARN. BECOME.
          </p>
          <h2 className="mt-3 font-display text-2xl sm:text-3xl font-bold text-[#0A0A0A] dark:text-white">
            How FounderRoles.in works.
          </h2>

          <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-5">
            {CORE_PILLARS.map((pillar) => (
              <div
                key={pillar.code}
                className="flex flex-col justify-between rounded-xl border border-[#E4E4E7] bg-[#F8F9FA] p-6 hover:border-[#0A0A0A] dark:border-[#27272A] dark:bg-[#121215] dark:hover:border-[#F4F4F5] transition-colors"
              >
                <div>
                  <span className="font-mono text-xs font-semibold text-[#C25934]">
                    {pillar.code} /
                  </span>
                  <h3 className="mt-2 font-display text-2xl font-bold text-[#0A0A0A] dark:text-white">
                    {pillar.title}
                  </h3>
                  <p className="mt-1 font-mono text-[11px] uppercase tracking-[0.08em] text-[#52525B] dark:text-[#A1A1AA]">
                    {pillar.subtitle}
                  </p>
                  <p className="mt-3.5 text-sm leading-relaxed text-[#52525B] dark:text-[#A1A1AA]">
                    {pillar.description}
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-[#E4E4E7] dark:border-[#27272A]">
                  <Link
                    href={pillar.href}
                    className="inline-flex items-center gap-1 font-mono text-[11px] font-semibold uppercase tracking-[0.06em] text-[#0A0A0A] dark:text-[#F4F4F5] hover:text-[#C25934] transition-colors"
                  >
                    <span>{pillar.cta}</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CONNECT WITH US */}
      <section className="bg-[#F8F9FA] dark:bg-[#09090B] py-16 sm:py-20 transition-colors duration-200">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <div className="rounded-2xl border border-[#E4E4E7] bg-white p-7 sm:p-10 dark:border-[#27272A] dark:bg-[#121215]">
            <p className="font-mono text-xs font-semibold uppercase tracking-[0.14em] text-[#C25934]">
              CONNECT WITH US
            </p>
            <h2 className="mt-2 font-display text-2xl sm:text-3xl font-bold text-[#0A0A0A] dark:text-white">
              Reach the FounderRoles.in team.
            </h2>
            <p className="mt-2 text-sm text-[#52525B] dark:text-[#A1A1AA] max-w-xl">
              Hiring for a Founder&apos;s Office or early-career operator role,
              hosting a campus case competition, or want to collaborate? Reach
              out directly.
            </p>

            <div className="mt-7 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
              {CONNECT_LINKS.map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  target={item.external ? "_blank" : undefined}
                  rel={item.external ? "noopener noreferrer" : undefined}
                  className="group flex items-center justify-between gap-2 rounded-lg border border-[#E4E4E7] bg-[#F8F9FA] px-4 py-3 text-xs font-semibold text-[#0A0A0A] hover:border-[#0A0A0A] hover:bg-white dark:border-[#27272A] dark:bg-[#09090B] dark:text-[#F4F4F5] dark:hover:border-[#F4F4F5] transition-all"
                >
                  <span className="inline-flex items-center gap-2 truncate">
                    {item.isEmail && (
                      <Mail className="h-3.5 w-3.5 shrink-0 text-[#C25934]" />
                    )}
                    <span className="truncate">{item.label}</span>
                  </span>
                  <ArrowUpRight className="h-3.5 w-3.5 shrink-0 text-[#52525B] group-hover:text-[#0A0A0A] dark:text-[#A1A1AA] dark:group-hover:text-white" />
                </a>
              ))}
            </div>
          </div>
        </div>
      </section>
    </SiteShell>
  );
}
