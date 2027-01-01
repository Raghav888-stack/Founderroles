"use client";

import React from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import blogsData from "@/data/blogs.json";

export interface DossierResourceItem {
  id: string;
  tag: string;
  title: string;
  summary: string;
  readTime: string;
  spanWide?: boolean;
  bullets: string[];
}

export function DossierResources() {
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

        {/* Architectural Bento Grid (12 cols: 7+5 / 5+7) linking directly to /resources/[slug] */}
        <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-4">
          {blogsData.slice(0, 4).map((article, idx) => {
            const colSpan =
              idx === 0 || idx === 3 ? "lg:col-span-7" : "lg:col-span-5";

            return (
              <Link
                key={article.slug}
                href={`/resources/${article.slug}`}
                className={`${colSpan} group text-left flex flex-col justify-between rounded-xl border border-[#E4E4E7] bg-white p-6 sm:p-8 hover:border-[#0A0A0A] dark:border-[#27272A] dark:bg-[#121215] dark:hover:border-[#F4F4F5] transition-all duration-200`}
              >
                <div>
                  <div className="flex items-center justify-between gap-3">
                    <span className="inline-flex items-center rounded border border-[#E4E4E7] bg-[#F8F9FA] dark:border-[#27272A] dark:bg-[#09090B] px-2.5 py-1 font-mono text-[10.5px] font-semibold uppercase tracking-[0.12em] text-[#0A0A0A] dark:text-[#F4F4F5]">
                      {article.category}
                    </span>
                    <span className="font-mono text-[10.5px] uppercase tracking-[0.08em] text-[#52525B] dark:text-[#A1A1AA]">
                      {article.readTime}
                    </span>
                  </div>

                  <h3 className="mt-5 font-display text-xl sm:text-2xl font-bold leading-snug text-[#0A0A0A] dark:text-white group-hover:underline decoration-[#E4E4E7] dark:decoration-[#27272A] underline-offset-4">
                    {article.title}
                  </h3>

                  <p className="mt-3 text-sm leading-[1.7] text-[#52525B] dark:text-[#A1A1AA]">
                    {article.excerpt}
                  </p>
                </div>

                <div className="mt-7 pt-4 border-t border-[#E4E4E7] dark:border-[#27272A] flex items-center justify-between">
                  <span className="font-mono text-[11px] uppercase tracking-[0.08em] text-[#52525B] dark:text-[#A1A1AA]">
                    OPERATOR DOSSIER · 0{idx + 1}
                  </span>
                  <span className="inline-flex items-center gap-1 font-mono text-xs font-semibold uppercase tracking-[0.06em] text-[#0A0A0A] dark:text-[#F4F4F5] group-hover:text-[#C25934] transition-colors">
                    <span>Read Article</span>
                    <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </span>
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}
