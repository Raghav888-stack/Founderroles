"use client";

import React, { useEffect, useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import { ArrowUpRight } from "lucide-react";

interface DossierCommunityProps {
  onJoinWhatsApp: () => void;
}

const SUPPORTING_STATS = [
  {
    code: "01",
    label: "Curated Role Drops",
    detail: "Early-career Founder's Office, GTM & Strategy mandates",
  },
  {
    code: "02",
    label: "Weekly Operator AMAs",
    detail: "Candid breakdowns with builders at Seed–Series B teams",
  },
  {
    code: "03",
    label: "Verified Startup Network",
    detail: "High-signal peer reviews, referrals & case teardowns",
  },
];

export function DossierCommunity({ onJoinWhatsApp }: DossierCommunityProps) {
  const sectionRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(sectionRef, { once: true, amount: 0.35 });
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!isInView) return;

    const target = 500;
    const durationMs = 1400;
    const startTime = performance.now();
    let frameId = 0;

    const animate = (now: number) => {
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / durationMs, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setCount(Math.round(eased * target));
      if (progress < 1) {
        frameId = requestAnimationFrame(animate);
      }
    };

    frameId = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(frameId);
  }, [isInView]);

  return (
    <section
      id="community"
      className="bg-[#F8F9FA] dark:bg-[#09090B] py-16 sm:py-24 px-4 sm:px-6 lg:px-8 border-b border-[#E4E4E7] dark:border-[#27272A] transition-colors duration-200"
    >
      <div
        ref={sectionRef}
        className="relative mx-auto max-w-7xl overflow-hidden rounded-2xl border border-[#27272A] bg-[#0A0A0A] dark:bg-[#121215] bg-dossier-grid-dark text-white"
      >
        <div className="relative px-6 py-14 sm:px-12 sm:py-20 lg:px-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            {/* Left: Narrative + Massive Pop-Up Animated Counter */}
            <div className="lg:col-span-7">
              <div className="inline-flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-[0.14em] text-[#C25934]">
                <span className="h-1.5 w-1.5 rounded-full bg-[#C25934]" />
                <span>03 / COMMUNITY</span>
              </div>

              <motion.div
                initial={{ opacity: 0, scale: 0.9, y: 20 }}
                animate={
                  isInView
                    ? { opacity: 1, scale: 1, y: 0 }
                    : { opacity: 0, scale: 0.9, y: 20 }
                }
                transition={{ duration: 0.5, ease: "easeOut" }}
                className="mt-6 flex flex-wrap items-baseline gap-4"
              >
                <span className="font-display text-[68px] sm:text-[92px] lg:text-[108px] font-bold leading-none tracking-[-0.05em] text-white tabular-nums">
                  {count}
                  <span className="text-[#C25934]">+</span>
                </span>
                <span className="font-display text-2xl sm:text-3xl font-semibold tracking-[-0.02em] text-zinc-300">
                  Active Members
                </span>
              </motion.div>

              <p className="mt-5 max-w-xl text-base sm:text-[17px] leading-[1.7] text-[#A1A1AA]">
                Join India&apos;s highest-signal WhatsApp &amp; operator
                community for ambitious students, freshers, and early-career
                builders exploring unconventional startup careers.
              </p>

              <div className="mt-9 flex flex-wrap items-center gap-4">
                <button
                  type="button"
                  onClick={onJoinWhatsApp}
                  className="group inline-flex items-center gap-2 rounded-lg bg-white px-6 py-3.5 text-sm font-semibold text-[#0A0A0A] hover:bg-zinc-200 active:scale-[0.98] transition-all cursor-pointer"
                >
                  <span>Join WhatsApp Community</span>
                  <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </button>
                <span className="font-mono text-[11px] uppercase tracking-[0.1em] text-zinc-500">
                  FREE · CURATED ENTRY · ZERO SPAM
                </span>
              </div>
            </div>

            {/* Right: Supporting Pillars Stack */}
            <div className="lg:col-span-5 space-y-3">
              {SUPPORTING_STATS.map((stat, idx) => (
                <motion.div
                  key={stat.code}
                  initial={{ opacity: 0, x: 18 }}
                  animate={
                    isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: 18 }
                  }
                  transition={{ duration: 0.4, delay: 0.15 + idx * 0.08 }}
                  className="rounded-xl border border-white/12 bg-white/[0.03] p-5 backdrop-blur-sm hover:border-white/30 transition-colors"
                >
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="font-display text-base font-bold text-white">
                      {stat.label}
                    </h3>
                    <span className="font-mono text-[11px] text-[#A1A1AA]">
                      {stat.code}
                    </span>
                  </div>
                  <p className="mt-1.5 text-xs leading-relaxed text-[#A1A1AA]">
                    {stat.detail}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
