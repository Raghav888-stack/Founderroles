"use client";

import React from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

export interface DossierResourceItem {
  id: string;
  tag: string;
  title: string;
  summary: string;
  readTime: string;
  spanWide?: boolean;
  bullets: string[];
}

export const DOSSIER_RESOURCES: DossierResourceItem[] = [
  {
    id: "res-1",
    tag: "PLAYBOOK",
    title: "What is a Founder's Office Role?",
    summary:
      "Inside the 0→1 generalist mandate: how founders delegate ambiguity, what week one actually looks like, and the habits that separate great associates from executive assistants.",
    readTime: "6 MIN READ",
    spanWide: true,
    bullets: [
      "How to distinguish true strategic leverage from administrative coordination before accepting an offer.",
      "The 1-page decision memo structure used by high-trust Founder's Office associates.",
      "Why Pre-Seed, Seed, and Series B Founder's Office mandates demand different operating strengths.",
    ],
  },
  {
    id: "res-2",
    tag: "GUIDE",
    title: "How to Break Into Chief of Staff (0–3 Yrs)",
    summary:
      "A realistic roadmap from campus or early BizOps into executive force multiplication—covering OKR cadence, board prep, and influencing senior leaders without formal authority.",
    readTime: "8 MIN READ",
    bullets: [
      "The cleanest 12–18 month bridge from Founder's Office or Strategy & Ops into Chief of Staff.",
      "How to assemble a public executive artifact portfolio (mock board deck + operating cadence hub).",
      "Questions every CoS candidate should ask a CEO about scope and post-tour trajectory.",
    ],
  },
  {
    id: "res-3",
    tag: "TEMPLATES",
    title: "Cold Outreach Templates That Actually Work",
    summary:
      "Under-120-word email and LinkedIn scripts engineered for busy founders—leading with concrete proof of work instead of generic resume attachments.",
    readTime: "5 MIN READ",
    bullets: [
      "The 3-line structure: Specific Observation → Attached Proof-of-Work Artifact → Low-Friction Ask.",
      "Follow-up cadence rules that earn replies without coming across as automated spam.",
      "Real before-and-after cold message rewrites tailored for Seed & Series A startups.",
    ],
  },
  {
    id: "res-4",
    tag: "ARCHIVE",
    title: "GTM & Growth Case Study Library",
    summary:
      "Curated teardowns of Indian & global startup acquisition loops, onboarding audits, outbound architectures, and pricing playbooks built for interview prep.",
    readTime: "10 MIN ARCHIVE",
    spanWide: true,
    bullets: [
      "B2B SaaS outbound sequencing & ICP enrichment frameworks for low-budget Seed teams.",
      "Self-serve PLG activation teardowns identifying top sign-up-to-aha-moment drop-offs.",
      "How to structure a 48-hour startup GTM take-home case with clear ICE prioritization.",
    ],
  },
];

interface DossierResourcesProps {
  onOpenResource: (item: DossierResourceItem) => void;
}

export function DossierResources({ onOpenResource }: DossierResourcesProps) {
  return (
    <section
      id="resources"
      className="bg-[#F8F9FA] dark:bg-[#09090B] py-20 sm:py-28 transition-colors duration-200"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <p className="font-mono text-xs font-semibold uppercase tracking-[0.14em] text-[#C25934]">
              05 / RESOURCES
            </p>
            <h2 className="mt-3 font-display text-3xl sm:text-4xl lg:text-[44px] font-bold leading-[1.08] tracking-[-0.035em] text-[#0A0A0A] dark:text-white">
              Learn more about roles.
            </h2>
          </div>

          <div className="flex flex-col sm:items-end gap-2">
            <p className="max-w-md text-sm leading-relaxed text-[#52525B] dark:text-[#A1A1AA]">
              Field notes, playbooks, and templates written in plain operator
              language—no academic fluff.
            </p>
            <Link
              href="/resources"
              className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold uppercase tracking-[0.08em] text-[#0A0A0A] dark:text-[#F4F4F5] hover:text-[#C25934] transition-colors"
            >
              <span>VIEW ALL ARTICLES</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </div>

        {/* Architectural Bento Grid (12 cols: 7+5 / 5+7) */}
        <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-4">
          {DOSSIER_RESOURCES.map((item, idx) => {
            const colSpan =
              idx === 0 || idx === 3 ? "lg:col-span-7" : "lg:col-span-5";

            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onOpenResource(item)}
                className={`${colSpan} group text-left flex flex-col justify-between rounded-xl border border-[#E4E4E7] bg-white p-6 sm:p-8 hover:border-[#0A0A0A] dark:border-[#27272A] dark:bg-[#121215] dark:hover:border-[#F4F4F5] transition-all duration-200 cursor-pointer`}
              >
                <div>
                  <div className="flex items-center justify-between gap-3">
                    <span className="inline-flex items-center rounded border border-[#E4E4E7] bg-[#F8F9FA] dark:border-[#27272A] dark:bg-[#09090B] px-2.5 py-1 font-mono text-[10.5px] font-semibold uppercase tracking-[0.12em] text-[#0A0A0A] dark:text-[#F4F4F5]">
                      {item.tag}
                    </span>
                    <span className="font-mono text-[10.5px] uppercase tracking-[0.08em] text-[#52525B] dark:text-[#A1A1AA]">
                      {item.readTime}
                    </span>
                  </div>

                  <h3 className="mt-5 font-display text-xl sm:text-2xl font-bold leading-snug text-[#0A0A0A] dark:text-white group-hover:underline decoration-[#E4E4E7] dark:decoration-[#27272A] underline-offset-4">
                    {item.title}
                  </h3>

                  <p className="mt-3 text-sm leading-[1.7] text-[#52525B] dark:text-[#A1A1AA]">
                    {item.summary}
                  </p>
                </div>

                <div className="mt-7 pt-4 border-t border-[#E4E4E7] dark:border-[#27272A] flex items-center justify-between">
                  <span className="font-mono text-[11px] uppercase tracking-[0.08em] text-[#52525B] dark:text-[#A1A1AA]">
                    OPERATOR DOSSIER · 0{idx + 1}
                  </span>
                  <span className="inline-flex items-center gap-1 font-mono text-xs font-semibold uppercase tracking-[0.06em] text-[#0A0A0A] dark:text-[#F4F4F5] group-hover:text-[#C25934] transition-colors">
                    <span>Read</span>
                    <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </span>
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
