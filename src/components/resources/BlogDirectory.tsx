"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowUpRight, Clock } from "lucide-react";

export interface BlogArticle {
  slug: string;
  category: string;
  title: string;
  readTime: string;
  publishedDate: string;
  excerpt: string;
  takeaways: string[];
  sections: {
    heading: string;
    paragraphs: string[];
  }[];
}

interface BlogDirectoryProps {
  articles: BlogArticle[];
}

export function BlogDirectory({ articles }: BlogDirectoryProps) {
  const [selectedCategory, setSelectedCategory] = useState<string>("All");

  const categories = useMemo(() => {
    const unique = Array.from(new Set(articles.map((a) => a.category)));
    return ["All", ...unique];
  }, [articles]);

  const visibleArticles = useMemo(() => {
    if (selectedCategory === "All") return articles;
    return articles.filter((a) => a.category === selectedCategory);
  }, [articles, selectedCategory]);

  return (
    <>
      {/* ARCHITECTURAL HEADER */}
      <section className="relative overflow-hidden bg-[#F8F9FA] dark:bg-[#09090B] bg-dossier-dots pt-14 pb-12 sm:pt-20 sm:pb-14 border-b border-[#E4E4E7] dark:border-[#27272A] transition-colors duration-200">
        <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,rgba(248,249,250,0.85)_0%,rgba(248,249,250,0.72)_50%,rgba(248,249,250,0.94)_100%)] dark:bg-[linear-gradient(180deg,rgba(9,9,11,0.85)_0%,rgba(9,9,11,0.72)_50%,rgba(9,9,11,0.94)_100%)]" />

        <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div className="max-w-2xl">
              <div className="inline-flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-[0.14em] text-[#C25934]">
                <span className="h-1.5 w-1.5 rounded-full bg-[#C25934]" />
                <span>04 / BLOG &amp; RESOURCES</span>
              </div>

              <h1 className="mt-3 font-display text-3xl sm:text-5xl font-bold leading-[1.06] tracking-[-0.035em] text-[#0A0A0A] dark:text-white">
                Learn more about roles.
              </h1>

              <p className="mt-4 text-base sm:text-[17px] leading-[1.68] text-[#52525B] dark:text-[#A1A1AA]">
                Practical field guides, outreach templates, and startup case
                playbooks written for builders entering high-agency roles.
              </p>
            </div>

            <div className="flex flex-wrap gap-2">
              {categories.map((cat) => {
                const active = selectedCategory === cat;
                return (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setSelectedCategory(cat)}
                    className={`rounded-lg border px-3.5 py-2 font-mono text-[11px] font-semibold uppercase tracking-[0.06em] transition-all cursor-pointer ${
                      active
                        ? "border-[#0A0A0A] bg-[#0A0A0A] text-white dark:border-[#F4F4F5] dark:bg-[#F4F4F5] dark:text-[#09090B]"
                        : "border-[#E4E4E7] bg-white text-[#52525B] hover:border-[#0A0A0A] hover:text-[#0A0A0A] dark:border-[#27272A] dark:bg-[#121215] dark:text-[#A1A1AA] dark:hover:border-[#F4F4F5] dark:hover:text-[#F4F4F5]"
                    }`}
                  >
                    {cat}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* ARTICLES GRID */}
      <section className="bg-[#F8F9FA] dark:bg-[#09090B] py-12 sm:py-16 min-h-[52vh] transition-colors duration-200">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {visibleArticles.map((article, idx) => (
              <article
                key={article.slug}
                className="group flex flex-col justify-between rounded-xl border border-[#E4E4E7] bg-white p-6 sm:p-8 hover:border-[#0A0A0A] dark:border-[#27272A] dark:bg-[#121215] dark:hover:border-[#F4F4F5] transition-all duration-200"
              >
                <div>
                  <div className="flex items-center justify-between gap-3">
                    <span className="inline-flex items-center rounded border border-[#E4E4E7] bg-[#F8F9FA] dark:border-[#27272A] dark:bg-[#09090B] px-2.5 py-1 font-mono text-[10.5px] font-semibold uppercase tracking-[0.12em] text-[#0A0A0A] dark:text-[#F4F4F5]">
                      {article.category}
                    </span>
                    <span className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.06em] text-[#52525B] dark:text-[#A1A1AA]">
                      <Clock className="h-3.5 w-3.5" />
                      {article.readTime}
                    </span>
                  </div>

                  <Link
                    href={`/resources/${article.slug}`}
                    className="mt-5 block font-display text-xl sm:text-2xl font-bold leading-snug text-[#0A0A0A] dark:text-white group-hover:underline decoration-[#E4E4E7] dark:decoration-[#27272A] underline-offset-4"
                  >
                    {article.title}
                  </Link>

                  <p className="mt-3 text-sm leading-[1.7] text-[#52525B] dark:text-[#A1A1AA]">
                    {article.excerpt}
                  </p>
                </div>

                <div className="mt-7 pt-4 border-t border-[#E4E4E7] dark:border-[#27272A] flex items-center justify-between">
                  <span className="font-mono text-[11px] uppercase tracking-[0.08em] text-[#52525B] dark:text-[#A1A1AA]">
                    DOSSIER · 0{idx + 1}
                  </span>
                  <Link
                    href={`/resources/${article.slug}`}
                    className="inline-flex items-center gap-1 font-mono text-xs font-semibold uppercase tracking-[0.06em] text-[#0A0A0A] dark:text-[#F4F4F5] group-hover:text-[#C25934] transition-colors"
                  >
                    <span>Read Article</span>
                    <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
