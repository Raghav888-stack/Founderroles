"use client";

import React, { useRef } from "react";
import Link from "next/link";
import {
  motion,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";
import {
  ArrowDown,
  ArrowUpRight,
  Briefcase,
  Compass,
  Handshake,
  Layers,
  LayoutGrid,
  Rocket,
  TrendingUp,
} from "lucide-react";

interface DossierHeroProps {
  onJoinCommunity: () => void;
}

interface MarqueeRoleCard {
  title: string;
  tagPrimary: string;
  tagSecondary: string;
  href: string;
  icon: React.ComponentType<{ className?: string }>;
}

const ROW_ONE_ROLES: MarqueeRoleCard[] = [
  {
    title: "Founder's Office",
    tagPrimary: "0–2 YRS",
    tagSecondary: "ZERO-TO-ONE",
    href: "/opportunities?category=Founder%27s+Office",
    icon: Compass,
  },
  {
    title: "Chief of Staff",
    tagPrimary: "1–3 YRS",
    tagSecondary: "EXEC LEVERAGE",
    href: "/career-paths/chief-of-staff",
    icon: Briefcase,
  },
  {
    title: "Growth & GTM",
    tagPrimary: "0–2 YRS",
    tagSecondary: "DEMAND LOOP",
    href: "/opportunities?category=Growth+%26+GTM",
    icon: TrendingUp,
  },
  {
    title: "Product Management",
    tagPrimary: "0–3 YRS",
    tagSecondary: "SHIP & ITERATE",
    href: "/opportunities",
    icon: LayoutGrid,
  },
];

const ROW_TWO_ROLES: MarqueeRoleCard[] = [
  {
    title: "Strategy & Ops",
    tagPrimary: "0–2 YRS",
    tagSecondary: "SCALE SYSTEMS",
    href: "/career-paths/strategy-operations",
    icon: Layers,
  },
  {
    title: "Business Development",
    tagPrimary: "0–2 YRS",
    tagSecondary: "PARTNERSHIPS",
    href: "/opportunities?category=Growth+%26+GTM",
    icon: Handshake,
  },
  {
    title: "Founding Generalist",
    tagPrimary: "0–2 YRS",
    tagSecondary: "HIGH AGENCY",
    href: "/opportunities?category=Founder%27s+Office",
    icon: Rocket,
  },
  {
    title: "Product Marketing",
    tagPrimary: "0–3 YRS",
    tagSecondary: "POSITIONING",
    href: "/career-paths/product-marketing",
    icon: Compass,
  },
];

export function DossierHero({ onJoinCommunity }: DossierHeroProps) {
  const heroRef = useRef<HTMLElement>(null);

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 110,
    damping: 26,
    restDelta: 0.001,
  });

  const rowOneX = useTransform(smoothProgress, [0, 1], [0, -140]);
  const rowTwoX = useTransform(smoothProgress, [0, 1], [-80, 90]);

  return (
    <section
      ref={heroRef}
      className="relative overflow-hidden bg-[#F8F9FA] dark:bg-[#09090B] bg-dossier-dots border-b border-[#E4E4E7] dark:border-[#27272A] pt-16 pb-16 sm:pt-24 sm:pb-24 transition-colors duration-200"
    >
      {/* Subtle radial vignette softening architectural dot pattern in both themes */}
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_75%_55%_at_50%_25%,rgba(248,249,250,0.85)_0%,rgba(248,249,250,0.35)_65%,rgba(248,249,250,0.82)_100%)] dark:bg-[radial-gradient(ellipse_75%_55%_at_50%_25%,rgba(9,9,11,0.82)_0%,rgba(9,9,11,0.32)_65%,rgba(9,9,11,0.85)_100%)]" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-4xl text-center">
          {/* Top Live Pill: Monochrome capsule + Signal Terracotta #C25934 live dot */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            className="inline-flex items-center gap-2.5 rounded-full border border-[#E4E4E7] bg-white dark:border-[#27272A] dark:bg-[#121215] px-4 py-1.5"
          >
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#C25934] opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-[#C25934]" />
            </span>
            <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[#0A0A0A] dark:text-[#F4F4F5]">
              INDIA&apos;S OPERATOR NETWORK
            </span>
          </motion.div>

          {/* Main Display Headline with subtle #C25934 underline beneath "unconventional" */}
          <motion.h1
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.06 }}
            className="mt-7 font-display text-[42px] sm:text-[62px] lg:text-[74px] font-bold leading-[1.03] tracking-[-0.04em] text-[#0A0A0A] dark:text-white"
          >
            One stop for{" "}
            <span className="underline decoration-[#C25934] decoration-[2.5px] underline-offset-[10px]">
              unconventional
            </span>{" "}
            careers.
          </motion.h1>

          {/* Subheadline */}
          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.12 }}
            className="mx-auto mt-6 max-w-2xl text-base sm:text-[18px] leading-[1.68] text-[#52525B] dark:text-[#A1A1AA]"
          >
            Discover specialized early-career startup roles and learn directly
            from operators. Your entry into the startup ecosystem.
          </motion.p>

          {/* Primary CTAs: Solid Obsidian/Inverted + Crisp Bordered Secondary */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.18 }}
            className="mt-9 flex flex-wrap items-center justify-center gap-3"
          >
            <a
              href="#opportunities-preview"
              className="group inline-flex items-center gap-2 rounded-lg bg-[#0A0A0A] px-6 py-3.5 text-sm font-semibold text-white hover:bg-[#27272A] dark:bg-[#F4F4F5] dark:text-[#09090B] dark:hover:bg-white active:scale-[0.98] transition-all"
            >
              <span>Explore Roles</span>
              <ArrowUpRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>

            <button
              type="button"
              onClick={onJoinCommunity}
              className="group inline-flex items-center gap-2 rounded-lg border border-[#E4E4E7] bg-white px-6 py-3.5 text-sm font-semibold text-[#0A0A0A] hover:border-[#0A0A0A] dark:border-[#27272A] dark:bg-[#121215] dark:text-[#F4F4F5] dark:hover:border-[#F4F4F5] active:scale-[0.98] transition-all cursor-pointer"
            >
              <span>Join Community</span>
              <ArrowUpRight className="h-4 w-4 text-[#52525B] group-hover:text-[#0A0A0A] dark:text-[#A1A1AA] dark:group-hover:text-white transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </button>
          </motion.div>

          {/* Architectural Monospace Meta Strip */}
          <div className="mt-8 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 font-mono text-[11px] uppercase tracking-[0.1em] text-[#52525B] dark:text-[#A1A1AA]">
            <span>EARLY CAREER · 0–3 YRS</span>
            <span className="hidden sm:inline text-[#E4E4E7] dark:text-[#27272A]">
              |
            </span>
            <span>CURATED STARTUP MANDATES</span>
            <span className="hidden sm:inline text-[#E4E4E7] dark:text-[#27272A]">
              |
            </span>
            <span className="inline-flex items-center gap-1.5 text-[#0A0A0A] dark:text-[#F4F4F5]">
              <ArrowDown className="h-3 w-3 text-[#C25934]" />
              SCROLL TO GLIDE TRACKS
            </span>
          </div>
        </div>
      </div>

      {/* SCROLL-TRIGGERED STAGGERED PARALLAX ROLE MARQUEE */}
      <div className="relative mt-14 sm:mt-16 border-y border-[#E4E4E7] dark:border-[#27272A] bg-[#FFFFFF]/75 dark:bg-[#121215]/75 py-7 backdrop-blur-[2px]">
        <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-10 sm:w-24 bg-gradient-to-r from-[#F8F9FA] dark:from-[#09090B] to-transparent" />
        <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-10 sm:w-24 bg-gradient-to-l from-[#F8F9FA] dark:from-[#09090B] to-transparent" />

        <div className="space-y-4 overflow-hidden">
          {/* Row 1 — glides left on scroll */}
          <motion.div
            style={{ x: rowOneX }}
            className="flex w-max items-stretch gap-4 pl-6 sm:pl-16"
          >
            {[...ROW_ONE_ROLES, ...ROW_ONE_ROLES].map((card, idx) => {
              const Icon = card.icon;
              return (
                <Link
                  key={`r1-${idx}-${card.title}`}
                  href={card.href}
                  className="group flex w-[270px] sm:w-[300px] shrink-0 items-center justify-between gap-4 rounded-xl border border-[#E4E4E7] bg-white px-5 py-4 hover:border-[#0A0A0A] dark:border-[#27272A] dark:bg-[#121215] dark:hover:border-[#F4F4F5] hover:-translate-y-0.5 transition-all duration-200"
                >
                  <div className="flex items-center gap-3.5 min-w-0">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-[#E4E4E7] bg-[#F8F9FA] text-[#0A0A0A] group-hover:bg-[#0A0A0A] group-hover:text-white group-hover:border-[#0A0A0A] dark:border-[#27272A] dark:bg-[#09090B] dark:text-[#F4F4F5] dark:group-hover:bg-[#F4F4F5] dark:group-hover:text-[#09090B] dark:group-hover:border-[#F4F4F5] transition-colors">
                      <Icon className="h-4 w-4" />
                    </div>
                    <div className="min-w-0">
                      <p className="font-display text-[15px] font-bold text-[#0A0A0A] dark:text-[#F4F4F5] truncate">
                        {card.title}
                      </p>
                      <div className="mt-1 flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.08em] text-[#52525B] dark:text-[#A1A1AA]">
                        <span>{card.tagPrimary}</span>
                        <span className="text-[#E4E4E7] dark:text-[#27272A]">
                          ·
                        </span>
                        <span>{card.tagSecondary}</span>
                      </div>
                    </div>
                  </div>
                  <ArrowUpRight className="h-4 w-4 shrink-0 text-[#52525B] group-hover:text-[#0A0A0A] dark:text-[#A1A1AA] dark:group-hover:text-white group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
                </Link>
              );
            })}
          </motion.div>

          {/* Row 2 — glides right on scroll */}
          <motion.div
            style={{ x: rowTwoX }}
            className="flex w-max items-stretch gap-4 pl-2 sm:pl-6"
          >
            {[...ROW_TWO_ROLES, ...ROW_TWO_ROLES].map((card, idx) => {
              const Icon = card.icon;
              return (
                <Link
                  key={`r2-${idx}-${card.title}`}
                  href={card.href}
                  className="group flex w-[270px] sm:w-[300px] shrink-0 items-center justify-between gap-4 rounded-xl border border-[#E4E4E7] bg-white px-5 py-4 hover:border-[#0A0A0A] dark:border-[#27272A] dark:bg-[#121215] dark:hover:border-[#F4F4F5] hover:-translate-y-0.5 transition-all duration-200"
                >
                  <div className="flex items-center gap-3.5 min-w-0">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-[#E4E4E7] bg-[#F8F9FA] text-[#0A0A0A] group-hover:bg-[#0A0A0A] group-hover:text-white group-hover:border-[#0A0A0A] dark:border-[#27272A] dark:bg-[#09090B] dark:text-[#F4F4F5] dark:group-hover:bg-[#F4F4F5] dark:group-hover:text-[#09090B] dark:group-hover:border-[#F4F4F5] transition-colors">
                      <Icon className="h-4 w-4" />
                    </div>
                    <div className="min-w-0">
                      <p className="font-display text-[15px] font-bold text-[#0A0A0A] dark:text-[#F4F4F5] truncate">
                        {card.title}
                      </p>
                      <div className="mt-1 flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.08em] text-[#52525B] dark:text-[#A1A1AA]">
                        <span>{card.tagPrimary}</span>
                        <span className="text-[#E4E4E7] dark:text-[#27272A]">
                          ·
                        </span>
                        <span>{card.tagSecondary}</span>
                      </div>
                    </div>
                  </div>
                  <ArrowUpRight className="h-4 w-4 shrink-0 text-[#52525B] group-hover:text-[#0A0A0A] dark:text-[#A1A1AA] dark:group-hover:text-white group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
                </Link>
              );
            })}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
