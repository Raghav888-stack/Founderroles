import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight, Clock } from "lucide-react";
import blogsData from "@/data/blogs.json";
import { SiteShell } from "@/components/SiteShell";
import type { BlogArticle } from "@/components/resources/BlogDirectory";

const articles: BlogArticle[] = blogsData;

interface ResourceArticlePageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return articles.map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({
  params,
}: ResourceArticlePageProps): Promise<Metadata> {
  const { slug } = await params;
  const article = articles.find((a) => a.slug === slug);
  if (!article) {
    return { title: "Article Not Found — FounderRoles.in" };
  }
  return {
    title: `${article.title} — FounderRoles.in`,
    description: article.excerpt,
  };
}

export default async function ResourceArticlePage({
  params,
}: ResourceArticlePageProps) {
  const { slug } = await params;
  const article = articles.find((a) => a.slug === slug);

  if (!article) {
    notFound();
  }

  const related = articles.filter((a) => a.slug !== article.slug).slice(0, 2);

  return (
    <SiteShell>
      <article className="bg-[#F8F9FA] dark:bg-[#09090B] py-12 sm:py-16 transition-colors duration-200">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          {/* Back Link */}
          <Link
            href="/resources"
            className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold uppercase tracking-[0.08em] text-[#52525B] hover:text-[#0A0A0A] dark:text-[#A1A1AA] dark:hover:text-white transition-colors"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>Back to All Resources</span>
          </Link>

          {/* Header */}
          <header className="mt-7 pb-8 border-b border-[#E4E4E7] dark:border-[#27272A]">
            <div className="flex flex-wrap items-center gap-3">
              <span className="inline-flex items-center rounded border border-[#E4E4E7] bg-white dark:border-[#27272A] dark:bg-[#121215] px-2.5 py-1 font-mono text-[10.5px] font-semibold uppercase tracking-[0.12em] text-[#C25934]">
                {article.category}
              </span>
              <span className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.08em] text-[#52525B] dark:text-[#A1A1AA]">
                <Clock className="h-3.5 w-3.5" />
                {article.readTime}
              </span>
              <span className="font-mono text-[11px] uppercase tracking-[0.08em] text-[#52525B] dark:text-[#A1A1AA]">
                · {article.publishedDate}
              </span>
            </div>

            <h1 className="mt-5 font-display text-3xl sm:text-4xl lg:text-[44px] font-bold leading-[1.08] tracking-[-0.035em] text-[#0A0A0A] dark:text-white">
              {article.title}
            </h1>

            <p className="mt-4 text-base sm:text-lg leading-[1.7] text-[#52525B] dark:text-[#A1A1AA]">
              {article.excerpt}
            </p>
          </header>

          {/* Key Takeaways Box */}
          <div className="mt-8 rounded-xl border border-[#E4E4E7] bg-white p-6 dark:border-[#27272A] dark:bg-[#121215]">
            <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.12em] text-[#C25934]">
              KEY TAKEAWAYS
            </p>
            <ul className="mt-3.5 space-y-2.5">
              {article.takeaways.map((point) => (
                <li
                  key={point}
                  className="flex items-start gap-2.5 text-sm leading-relaxed text-[#0A0A0A] dark:text-[#F4F4F5]"
                >
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#C25934]" />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Article Body Sections */}
          <div className="mt-10 space-y-9">
            {article.sections.map((section) => (
              <section key={section.heading}>
                <h2 className="font-display text-2xl font-bold text-[#0A0A0A] dark:text-white">
                  {section.heading}
                </h2>
                <div className="mt-3.5 space-y-4">
                  {section.paragraphs.map((para, i) => (
                    <p
                      key={i}
                      className="text-[15.5px] leading-[1.8] text-[#52525B] dark:text-[#A1A1AA] whitespace-pre-line"
                    >
                      {para}
                    </p>
                  ))}
                </div>
              </section>
            ))}
          </div>

          {/* Related Articles */}
          {related.length > 0 && (
            <div className="mt-16 pt-10 border-t border-[#E4E4E7] dark:border-[#27272A]">
              <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.12em] text-[#C25934]">
                KEEP READING
              </p>
              <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-4">
                {related.map((item) => (
                  <Link
                    key={item.slug}
                    href={`/resources/${item.slug}`}
                    className="group flex flex-col justify-between rounded-xl border border-[#E4E4E7] bg-white p-5 hover:border-[#0A0A0A] dark:border-[#27272A] dark:bg-[#121215] dark:hover:border-[#F4F4F5] transition-colors"
                  >
                    <div>
                      <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.1em] text-[#52525B] dark:text-[#A1A1AA]">
                        {item.category} · {item.readTime}
                      </span>
                      <h3 className="mt-2 font-display text-base font-bold text-[#0A0A0A] dark:text-white group-hover:underline">
                        {item.title}
                      </h3>
                    </div>
                    <span className="mt-4 inline-flex items-center gap-1 font-mono text-[11px] font-semibold uppercase tracking-[0.06em] text-[#0A0A0A] dark:text-[#F4F4F5] group-hover:text-[#C25934]">
                      Read Article
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </span>
                  </Link>
                ))}
              </div>
            </div>
          )}
        </div>
      </article>
    </SiteShell>
  );
}
