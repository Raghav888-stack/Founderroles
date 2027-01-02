"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  AnimatePresence,
  animate,
  motion,
  useInView,
  useMotionValue,
  useReducedMotion,
} from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import competitionsData from "@/data/competitions.json";
import blogsData from "@/data/blogs.json";
import { MagneticButton } from "@/components/ui/MagneticButton";

gsap.registerPlugin(ScrollTrigger);

interface CommunityBentoProps {
  onJoinCommunity: () => void;
}

const AMBASSADOR_POINTS = [
  "Direct access to startup founders and operators",
  "Host teardown sprints and case rooms on campus",
  "Priority access to curated role drops and mentorship",
];

type CompFilter = "Open" | "All";

export function CommunityBento({ onJoinCommunity }: CommunityBentoProps) {
  const bentoRef = useRef<HTMLDivElement>(null);
  const studioImgRef = useRef<HTMLImageElement>(null);
  const countRef = useRef<HTMLSpanElement>(null);
  const isInView = useInView(bentoRef, { once: true, amount: 0.2 });
  const reduceMotion = useReducedMotion();
  const countValue = useMotionValue(0);
  const [compFilter, setCompFilter] = useState<CompFilter>("Open");

  useEffect(() => {
    const node = countRef.current;
    if (!node) return;
    if (reduceMotion) {
      node.textContent = "500";
      return;
    }
    if (!isInView) return;

    const controls = animate(countValue, 500, {
      duration: 1.25,
      ease: [0.23, 1, 0.32, 1],
      onUpdate: (latest) => {
        if (countRef.current) {
          countRef.current.textContent = String(Math.round(latest));
        }
      },
    });

    return () => controls.stop();
  }, [isInView, reduceMotion, countValue]);

  useEffect(() => {
    if (reduceMotion || !bentoRef.current || !studioImgRef.current) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        studioImgRef.current,
        { scale: 1.1 },
        {
          scale: 1,
          ease: "none",
          scrollTrigger: {
            trigger: studioImgRef.current,
            start: "top bottom",
            end: "bottom top",
            scrub: 0.6,
          },
        }
      );
    }, bentoRef);

    return () => ctx.revert();
  }, [reduceMotion]);

  const displayedCompetitions = useMemo(() => {
    const pool =
      compFilter === "Open"
        ? competitionsData.filter((item) => item.status === "Open")
        : competitionsData.filter(
            (item) => item.status === "Open" || item.status === "Upcoming"
          );
    return pool.slice(0, 4);
  }, [compFilter]);

  const featuredArticles = blogsData.slice(0, 4);

  return (
    <section
      id="community"
      className="bg-[#F8F9FA] dark:bg-[#0A0A0A] border-b border-[#E4E4E7] dark:border-[#27272A] py-24 sm:py-32 transition-colors duration-200"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold leading-[1.06] tracking-[-0.035em] text-[#0A0A0A] dark:text-[#F8F9FA]">
            Built with India&apos;s operator community
          </h2>
          <p className="mt-3 text-sm sm:text-base leading-relaxed text-[#52525B] dark:text-[#A1A1AA]">
            Case competitions, campus chapters, and practical playbooks built
            for early-career builders.
          </p>
        </div>

        {/* Mathematically Gapless 12-Col Bento Grid (Row 1: 7+5, Row 2: 5+7) */}
        <div
          ref={bentoRef}
          className="mt-12 grid grid-cols-1 lg:grid-cols-12 grid-flow-dense gap-5"
        >
          {/* Cell 1: 7 cols, Operator Community Studio Card */}
          <motion.div
            initial={reduceMotion ? false : { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.12 }}
            transition={{ duration: 0.45, delay: 0, ease: [0.23, 1, 0.32, 1] }}
            className="lg:col-span-7 double-bezel"
          >
            <div className="double-bezel-inner flex h-full flex-col overflow-hidden">
              <div className="p-3 pb-0">
                <div className="relative aspect-[16/9] w-full overflow-hidden rounded-2xl bg-[#F8F9FA] dark:bg-[#0A0A0A]">
                  <img
                    ref={studioImgRef}
                    src="/images/campus-studio.jpg"
                    alt="Indian college builders discussing strategy with a startup founder around an oak studio table"
                    className="h-full w-full object-cover will-change-transform"
                  />
                  <div
                    className="pointer-events-none absolute inset-0 dark:bg-gradient-to-t dark:from-[#141416]/80 dark:via-transparent dark:to-transparent"
                    aria-hidden="true"
                  />
                </div>
              </div>

              <div className="flex flex-1 flex-col justify-between gap-6 p-6 sm:p-7">
                <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-5">
                  <div>
                    <div className="flex items-baseline gap-2.5">
                      <span className="font-display text-5xl sm:text-6xl font-bold leading-none tracking-[-0.04em] text-[#0A0A0A] dark:text-[#F8F9FA] tabular-nums">
                        <span ref={countRef}>0</span>
                        <span className="text-[#C25934]">+</span>
                      </span>
                      <span className="font-display text-lg sm:text-xl font-semibold text-[#52525B] dark:text-[#A1A1AA]">
                        active builders
                      </span>
                    </div>
                    <p className="mt-3 max-w-[44ch] text-sm leading-relaxed text-[#52525B] dark:text-[#A1A1AA]">
                      Join our WhatsApp community for early role drops, weekly
                      operator AMAs, and sharp proof-of-work reviews.
                    </p>
                  </div>

                  <MagneticButton variant="primary" onClick={onJoinCommunity}>
                    Join Community
                  </MagneticButton>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Cell 2: 5 cols, Upcoming Competitions Feed */}
          <motion.div
            initial={reduceMotion ? false : { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.12 }}
            transition={{
              duration: 0.45,
              delay: 0.07,
              ease: [0.23, 1, 0.32, 1],
            }}
            className="lg:col-span-5 double-bezel"
          >
            <div className="double-bezel-inner flex h-full flex-col justify-between p-6 sm:p-7">
              <div>
                <div className="flex items-center justify-between gap-3 pb-4 border-b border-[#E4E4E7] dark:border-[#27272A]">
                  <h3 className="font-display text-xl font-bold text-[#0A0A0A] dark:text-[#F8F9FA]">
                    Upcoming competitions
                  </h3>

                  <div
                    className="inline-flex items-center rounded-full border border-[#E4E4E7] bg-[#F8F9FA] dark:border-[#27272A] dark:bg-[#0A0A0A] p-0.5"
                    role="tablist"
                    aria-label="Filter competitions by status"
                  >
                    {(["Open", "All"] as const).map((tab) => {
                      const active = compFilter === tab;
                      return (
                        <button
                          key={tab}
                          type="button"
                          role="tab"
                          aria-selected={active}
                          onClick={() => setCompFilter(tab)}
                          className={`relative rounded-full px-3 py-1 font-mono text-[10.5px] font-semibold uppercase tracking-[0.06em] transition-colors duration-150 cursor-pointer whitespace-nowrap ${
                            active
                              ? "text-[#FFFFFF] dark:text-[#0A0A0A]"
                              : "text-[#52525B] hover:text-[#0A0A0A] dark:text-[#A1A1AA] dark:hover:text-[#F8F9FA]"
                          }`}
                        >
                          {active && (
                            <motion.span
                              layoutId="bento-comp-pill"
                              transition={{
                                type: "spring",
                                stiffness: 420,
                                damping: 34,
                              }}
                              className="absolute inset-0 rounded-full bg-[#0A0A0A] dark:bg-[#F8F9FA]"
                              aria-hidden="true"
                            />
                          )}
                          <span className="relative z-10">{tab}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div className="mt-4 space-y-2.5">
                  <AnimatePresence mode="popLayout" initial={false}>
                    {displayedCompetitions.map((comp) => (
                      <motion.a
                        key={comp.id}
                        layout
                        initial={
                          reduceMotion ? false : { opacity: 0, y: 8 }
                        }
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, scale: 0.98 }}
                        transition={{
                          duration: 0.2,
                          ease: [0.23, 1, 0.32, 1],
                        }}
                        href={comp.registerUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group block rounded-2xl border border-[#E4E4E7] bg-[#F8F9FA] dark:border-[#27272A] dark:bg-[#0A0A0A] p-4 hover:border-[#0A0A0A] dark:hover:border-[#F8F9FA] transition-colors duration-150"
                      >
                        <div className="flex items-start justify-between gap-3">
                          <div className="min-w-0 flex-1">
                            <div className="flex flex-wrap items-center gap-2">
                              <span
                                className={`inline-flex items-center rounded-full px-2 py-0.5 font-mono text-[9.5px] font-semibold uppercase tracking-[0.08em] ${
                                  comp.status === "Open"
                                    ? "bg-[#C25934]/12 text-[#C25934]"
                                    : "bg-[#E4E4E7] text-[#52525B] dark:bg-[#27272A] dark:text-[#A1A1AA]"
                                }`}
                              >
                                {comp.status}
                              </span>
                            </div>
                            <p className="mt-1.5 font-display text-[14.5px] font-bold leading-snug text-[#0A0A0A] dark:text-[#F8F9FA] truncate">
                              {comp.title}
                            </p>
                            <p className="mt-0.5 text-xs text-[#52525B] dark:text-[#A1A1AA] truncate">
                              {comp.organizer}
                            </p>
                            <p className="mt-1.5 font-mono text-[11px] font-medium text-[#C25934] truncate">
                              {comp.prizePool}
                            </p>
                          </div>
                          <ArrowUpRight className="h-4 w-4 shrink-0 text-[#52525B] group-hover:text-[#0A0A0A] dark:text-[#A1A1AA] dark:group-hover:text-[#F8F9FA] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 mt-0.5" />
                        </div>
                      </motion.a>
                    ))}
                  </AnimatePresence>
                </div>
              </div>

              <div className="mt-5 pt-4 border-t border-[#E4E4E7] dark:border-[#27272A]">
                <Link
                  href="/competitions"
                  className="group inline-flex items-center gap-1.5 text-xs font-semibold text-[#0A0A0A] dark:text-[#F8F9FA] hover:text-[#C25934] transition-colors duration-150 whitespace-nowrap"
                >
                  <span>Browse all competitions</span>
                  <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </Link>
              </div>
            </div>
          </motion.div>

          {/* Cell 3: 5 cols, Campus Ambassador Spotlight */}
          <motion.div
            initial={reduceMotion ? false : { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.12 }}
            transition={{
              duration: 0.45,
              delay: 0.14,
              ease: [0.23, 1, 0.32, 1],
            }}
            className="lg:col-span-5 double-bezel"
            id="careers"
          >
            <div className="double-bezel-inner relative flex h-full flex-col justify-between overflow-hidden p-6 sm:p-8">
              <div
                className="pointer-events-none absolute inset-x-0 top-0 h-[3px] bg-gradient-to-r from-[#C25934] via-[#C25934]/75 to-transparent"
                aria-hidden="true"
              />
              <div
                className="pointer-events-none absolute -top-12 -left-12 h-32 w-56 rounded-full bg-[#C25934]/[0.09] blur-2xl"
                aria-hidden="true"
              />

              <div className="relative">
                <span className="inline-flex items-center gap-2 rounded-full border border-[#E4E4E7] bg-[#F8F9FA] dark:border-[#27272A] dark:bg-[#0A0A0A] px-3 py-1 font-mono text-[10.5px] font-semibold uppercase tracking-[0.1em] text-[#0A0A0A] dark:text-[#F8F9FA]">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#C25934]" />
                  Now Hiring
                </span>

                <h3 className="mt-5 font-display text-2xl sm:text-3xl font-bold leading-tight tracking-[-0.03em] text-[#0A0A0A] dark:text-[#F8F9FA]">
                  Lead FounderRoles at your campus.
                </h3>

                <p className="mt-3 text-sm leading-relaxed text-[#52525B] dark:text-[#A1A1AA]">
                  Become a Campus Ambassador and bring high-agency startup roles
                  and operator rooms to your college.
                </p>

                <ul className="mt-6 space-y-3">
                  {AMBASSADOR_POINTS.map((point) => (
                    <li
                      key={point}
                      className="flex items-start gap-3 rounded-xl border border-[#E4E4E7]/80 bg-[#F8F9FA] dark:border-[#27272A] dark:bg-[#0A0A0A] px-3.5 py-2.5 text-sm text-[#0A0A0A] dark:text-[#F8F9FA]"
                    >
                      <span
                        className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#C25934]"
                        aria-hidden="true"
                      />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="relative mt-8 flex flex-wrap items-center gap-2.5">
                <MagneticButton variant="primary" href="/careers#apply">
                  Apply as Ambassador
                </MagneticButton>
                <Link
                  href="/careers"
                  className="inline-flex items-center gap-1 rounded-full border border-[#E4E4E7] bg-[#F8F9FA] px-4 py-3 text-xs font-semibold text-[#0A0A0A] hover:border-[#0A0A0A] dark:border-[#27272A] dark:bg-[#0A0A0A] dark:text-[#F8F9FA] dark:hover:border-[#F8F9FA] active:scale-[0.97] transition-[border-color,transform] duration-150 whitespace-nowrap"
                >
                  <span>Role Details</span>
                  <ArrowUpRight className="h-3.5 w-3.5 text-[#C25934]" />
                </Link>
              </div>
            </div>
          </motion.div>

          {/* Cell 4: 7 cols, Operator Playbooks & Editorial Still Life */}
          <motion.div
            initial={reduceMotion ? false : { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.12 }}
            transition={{
              duration: 0.45,
              delay: 0.21,
              ease: [0.23, 1, 0.32, 1],
            }}
            className="lg:col-span-7 double-bezel"
            id="resources"
          >
            <div className="double-bezel-inner flex h-full flex-col justify-between overflow-hidden">
              <div className="p-3 pb-0">
                <div className="group relative aspect-[21/8] w-full overflow-hidden rounded-2xl bg-[#F8F9FA] dark:bg-[#0A0A0A]">
                  <img
                    src="/images/editorial-playbook.jpg"
                    alt="Minimalist founder desk with notebook, fine-liner pen, and matte terracotta espresso cup"
                    className="h-full w-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-105"
                  />
                  <div
                    className="pointer-events-none absolute inset-0 dark:bg-[#0A0A0A]/15"
                    aria-hidden="true"
                  />
                </div>
              </div>

              <div className="flex flex-1 flex-col justify-between p-6 sm:p-7">
                <div className="flex items-center justify-between gap-2 pb-4 border-b border-[#E4E4E7] dark:border-[#27272A]">
                  <h3 className="font-display text-xl font-bold text-[#0A0A0A] dark:text-[#F8F9FA]">
                    Operator playbooks
                  </h3>
                  <Link
                    href="/resources"
                    className="group inline-flex items-center gap-1 text-xs font-semibold text-[#C25934] hover:underline whitespace-nowrap"
                  >
                    <span>All articles</span>
                    <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </Link>
                </div>

                <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {featuredArticles.map((article) => (
                    <Link
                      key={article.slug}
                      href={`/resources/${article.slug}`}
                      className="group flex flex-col justify-between rounded-2xl border border-[#E4E4E7] bg-[#F8F9FA] dark:border-[#27272A] dark:bg-[#0A0A0A] p-4 hover:border-[#0A0A0A] dark:hover:border-[#F8F9FA] transition-colors duration-150"
                    >
                      <div>
                        <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.08em] text-[#C25934]">
                          {article.category} · {article.readTime}
                        </p>
                        <p className="mt-1.5 font-display text-[14.5px] font-bold leading-snug text-[#0A0A0A] dark:text-[#F8F9FA] group-hover:text-[#C25934] transition-colors duration-150">
                          {article.title}
                        </p>
                      </div>
                      <span className="mt-3 inline-flex items-center gap-1 text-[11.5px] font-semibold text-[#52525B] group-hover:text-[#0A0A0A] dark:text-[#A1A1AA] dark:group-hover:text-[#F8F9FA] transition-colors duration-150">
                        <span>Read guide</span>
                        <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                      </span>
                    </Link>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
