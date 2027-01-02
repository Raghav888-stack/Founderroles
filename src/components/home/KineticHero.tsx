"use client";

import React, { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  AnimatePresence,
  motion,
  useReducedMotion,
} from "framer-motion";
import {
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  MapPin,
} from "lucide-react";
import type { SimpleJob } from "@/types/opportunity";
import { MagneticButton } from "@/components/ui/MagneticButton";

gsap.registerPlugin(ScrollTrigger);

interface KineticHeroProps {
  featuredJobs: SimpleJob[];
  onJoinCommunity: () => void;
  onQuickView: (job: SimpleJob) => void;
}

const MARQUEE_ITEMS = [
  "Dotsin",
  "Founder's Office",
  "Othor AI",
  "Growth & GTM",
  "Kanso",
  "Chief of Staff",
  "Perit AI (YC F26)",
  "Strategy & Ops",
  "Trupeer AI",
  "Weekday",
  "Tapza",
  "WyreFlow",
];

export function KineticHero({
  featuredJobs,
  onJoinCommunity,
  onQuickView,
}: KineticHeroProps) {
  const stageRef = useRef<HTMLDivElement>(null);
  const frameRef = useRef<HTMLDivElement>(null);
  const photoRef = useRef<HTMLImageElement>(null);
  const reduceMotion = useReducedMotion();
  const [spotlightIndex, setSpotlightIndex] = useState(0);

  const activeJob = featuredJobs[spotlightIndex] ?? featuredJobs[0];

  useEffect(() => {
    if (reduceMotion || !stageRef.current || !frameRef.current || !photoRef.current) {
      return;
    }

    const ctx = gsap.context(() => {
      gsap.fromTo(
        frameRef.current,
        { scale: 0.92 },
        {
          scale: 1,
          ease: "none",
          scrollTrigger: {
            trigger: stageRef.current,
            start: "top bottom",
            end: "center center",
            scrub: 0.6,
          },
        }
      );

      gsap.fromTo(
        photoRef.current,
        { yPercent: -5, scale: 1.08 },
        {
          yPercent: 5,
          scale: 1.02,
          ease: "none",
          scrollTrigger: {
            trigger: stageRef.current,
            start: "top bottom",
            end: "bottom top",
            scrub: 0.6,
          },
        }
      );
    }, stageRef);

    return () => ctx.revert();
  }, [reduceMotion]);

  const handlePrev = () => {
    setSpotlightIndex((prev) =>
      prev === 0 ? featuredJobs.length - 1 : prev - 1
    );
  };

  const handleNext = () => {
    setSpotlightIndex((prev) => (prev + 1) % featuredJobs.length);
  };

  return (
    <section className="relative pt-10 pb-12 sm:pt-14 sm:pb-16 lg:pt-20 lg:pb-20 bg-[#F8F9FA] dark:bg-[#0A0A0A] transition-colors duration-200">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Wide Editorial Headline (max 2 lines on desktop) */}
        <div className="mx-auto max-w-6xl text-center">
          <h1 className="font-display font-bold tracking-[-0.04em] text-[#0A0A0A] dark:text-[#F8F9FA] text-[clamp(2.25rem,4.8vw,4.5rem)] leading-[1.08]">
            <span className="block overflow-hidden pb-1">
              <motion.span
                initial={reduceMotion ? false : { y: "100%", opacity: 0 }}
                animate={{ y: "0%", opacity: 1 }}
                transition={{ duration: 0.7, ease: [0.23, 1, 0.32, 1] }}
                className="block lg:whitespace-nowrap"
              >
                One stop for
                <span
                  className="hidden sm:inline-block align-middle mx-2.5 h-[0.76em] w-[1.85em] rounded-full overflow-hidden ring-1 ring-[#0A0A0A]/12 dark:ring-white/15 bg-[#FFFFFF] dark:bg-[#141416] group"
                  aria-hidden="true"
                >
                  <img
                    src="/images/hero-operators.jpg"
                    alt=""
                    className="h-full w-full object-cover transition-transform duration-700 ease-out hover:scale-110"
                  />
                </span>
                <span className="sm:hidden"> </span>
                <span className="underline decoration-[#C25934] decoration-[2.5px] underline-offset-[8px]">
                  unconventional
                </span>
              </motion.span>
            </span>
            <span className="block overflow-hidden pb-1">
              <motion.span
                initial={reduceMotion ? false : { y: "100%", opacity: 0 }}
                animate={{ y: "0%", opacity: 1 }}
                transition={{
                  duration: 0.7,
                  delay: 0.09,
                  ease: [0.23, 1, 0.32, 1],
                }}
                className="block"
              >
                startup careers.
              </motion.span>
            </span>
          </h1>

          <motion.p
            initial={reduceMotion ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: 0.55,
              delay: 0.22,
              ease: [0.23, 1, 0.32, 1],
            }}
            className="mx-auto mt-6 max-w-[48ch] text-base sm:text-[18px] leading-[1.6] text-[#52525B] dark:text-[#A1A1AA]"
          >
            Curated early-career mandates and operator mentorship for ambitious
            builders breaking into India&apos;s best startups.
          </motion.p>

          <motion.div
            initial={reduceMotion ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: 0.5,
              delay: 0.3,
              ease: [0.23, 1, 0.32, 1],
            }}
            className="mt-9 flex flex-wrap items-center justify-center gap-3.5"
          >
            <MagneticButton variant="primary" href="#roles-explorer">
              Explore Roles
            </MagneticButton>
            <MagneticButton variant="secondary" onClick={onJoinCommunity}>
              Join Community
            </MagneticButton>
          </motion.div>
        </div>

        {/* GSAP Scroll-Scrubbed Double-Bezel Architectural Media Stage */}
        <div ref={stageRef} className="mt-12 sm:mt-16 mx-auto max-w-6xl">
          <div ref={frameRef} className="double-bezel will-change-transform">
            <div className="double-bezel-inner overflow-hidden">
              <div className="relative aspect-[16/10] sm:aspect-[21/10] w-full overflow-hidden bg-[#F8F9FA] dark:bg-[#0A0A0A]">
                <img
                  ref={photoRef}
                  src="/images/hero-operators.jpg"
                  alt="Indian startup operators collaborating over a laptop and printed strategy memo in a sunlit studio"
                  className="h-full w-full object-cover object-center will-change-transform"
                />
              </div>

              {/* Integrated Live Featured Role Bar below photo */}
              {activeJob && (
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-t border-[#E4E4E7] dark:border-[#27272A] px-5 py-4 sm:px-6">
                  <div className="flex items-center gap-3.5 min-w-0">
                    <div className="flex items-center gap-1 shrink-0">
                      <button
                        type="button"
                        onClick={handlePrev}
                        aria-label="Previous featured role"
                        className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-[#E4E4E7] bg-[#F8F9FA] text-[#0A0A0A] hover:border-[#0A0A0A] dark:border-[#27272A] dark:bg-[#0A0A0A] dark:text-[#F8F9FA] dark:hover:border-[#F8F9FA] active:scale-[0.94] transition-[border-color,transform] duration-150 cursor-pointer"
                      >
                        <ChevronLeft className="h-4 w-4" />
                      </button>
                      <button
                        type="button"
                        onClick={handleNext}
                        aria-label="Next featured role"
                        className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-[#E4E4E7] bg-[#F8F9FA] text-[#0A0A0A] hover:border-[#0A0A0A] dark:border-[#27272A] dark:bg-[#0A0A0A] dark:text-[#F8F9FA] dark:hover:border-[#F8F9FA] active:scale-[0.94] transition-[border-color,transform] duration-150 cursor-pointer"
                      >
                        <ChevronRight className="h-4 w-4" />
                      </button>
                    </div>

                    <AnimatePresence mode="wait" initial={false}>
                      <motion.div
                        key={activeJob.id}
                        initial={{ opacity: 0, y: 6 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -6 }}
                        transition={{
                          duration: 0.2,
                          ease: [0.23, 1, 0.32, 1],
                        }}
                        className="min-w-0"
                      >
                        <p className="font-mono text-[10.5px] font-semibold uppercase tracking-[0.1em] text-[#C25934]">
                          Live Role {spotlightIndex + 1} / {featuredJobs.length}
                        </p>
                        <p className="mt-0.5 flex flex-wrap items-center gap-x-2 gap-y-0.5 text-sm text-[#0A0A0A] dark:text-[#F8F9FA]">
                          <span className="font-display font-bold truncate">
                            {activeJob.role}
                          </span>
                          <span className="text-[#52525B] dark:text-[#A1A1AA]">
                            at {activeJob.company}
                          </span>
                          <span className="hidden md:inline-flex items-center gap-1 text-xs text-[#52525B] dark:text-[#A1A1AA]">
                            <MapPin className="h-3 w-3 shrink-0" />
                            {activeJob.location}
                          </span>
                        </p>
                      </motion.div>
                    </AnimatePresence>
                  </div>

                  <div className="flex items-center gap-2 shrink-0">
                    <button
                      type="button"
                      onClick={() => onQuickView(activeJob)}
                      className="inline-flex items-center gap-1.5 rounded-full border border-[#E4E4E7] bg-[#F8F9FA] px-4 py-2 text-xs font-semibold text-[#0A0A0A] hover:border-[#0A0A0A] dark:border-[#27272A] dark:bg-[#0A0A0A] dark:text-[#F8F9FA] dark:hover:border-[#F8F9FA] active:scale-[0.97] transition-[border-color,transform] duration-150 cursor-pointer whitespace-nowrap"
                    >
                      <span>Quick View</span>
                    </button>
                    <a
                      href={activeJob.applyUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 rounded-full bg-[#0A0A0A] px-4 py-2 text-xs font-semibold text-[#FFFFFF] hover:bg-[#1C1C1F] dark:bg-[#F8F9FA] dark:text-[#0A0A0A] dark:hover:bg-[#E4E4E7] active:scale-[0.97] transition-[background-color,transform] duration-150 whitespace-nowrap"
                    >
                      <span>Apply</span>
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Continuous Infinite Marquee Strip (pauses on hover) */}
      <div className="marquee-wrap mt-12 sm:mt-14 border-y border-[#E4E4E7] dark:border-[#27272A] bg-[#FFFFFF]/65 dark:bg-[#141416]/50 py-4 overflow-hidden">
        <div className="animate-marquee items-center">
          {[...MARQUEE_ITEMS, ...MARQUEE_ITEMS].map((item, idx) => (
            <span
              key={`${item}-${idx}`}
              className="inline-flex items-center gap-8 pr-8 font-display text-sm sm:text-base font-semibold tracking-[-0.01em] text-[#52525B] dark:text-[#A1A1AA] whitespace-nowrap"
            >
              <span>{item}</span>
              <span
                className="h-1.5 w-1.5 rounded-full bg-[#C25934]"
                aria-hidden="true"
              />
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
