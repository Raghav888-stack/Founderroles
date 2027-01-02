"use client";

import React, { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useReducedMotion } from "framer-motion";

gsap.registerPlugin(ScrollTrigger);

const WORDS: Array<{ text: string; accent?: boolean }> = [
  { text: "Traditional" },
  { text: "campus" },
  { text: "placements" },
  { text: "optimize" },
  { text: "for" },
  { text: "conformity." },
  { text: "We" },
  { text: "connect" },
  { text: "high-agency", accent: true },
  { text: "builders" },
  { text: "directly" },
  { text: "to" },
  { text: "founders,", accent: true },
  { text: "live", accent: true },
  { text: "startup" },
  { text: "mandates," },
  { text: "and" },
  { text: "real" },
  { text: "proof-of-work", accent: true },
  { text: "paths." },
];

export function ManifestoScrub() {
  const containerRef = useRef<HTMLElement>(null);
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    if (reduceMotion || !containerRef.current) return;

    const ctx = gsap.context(() => {
      const wordNodes = gsap.utils.toArray<HTMLElement>(".manifesto-word");
      gsap.fromTo(
        wordNodes,
        { opacity: 0.14 },
        {
          opacity: 1,
          stagger: 0.08,
          ease: "none",
          scrollTrigger: {
            trigger: containerRef.current,
            start: "top 80%",
            end: "bottom 52%",
            scrub: 0.6,
          },
        }
      );
    }, containerRef);

    return () => ctx.revert();
  }, [reduceMotion]);

  return (
    <section
      ref={containerRef}
      className="bg-[#FFFFFF] dark:bg-[#0A0A0A] border-b border-[#E4E4E7] dark:border-[#27272A] py-24 sm:py-36 transition-colors duration-200"
    >
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <p className="font-display font-bold tracking-[-0.035em] leading-[1.2] text-[clamp(1.75rem,3.6vw,3.35rem)] text-[#0A0A0A] dark:text-[#F8F9FA]">
          {WORDS.map((word, idx) => (
            <span
              key={`${word.text}-${idx}`}
              className={`manifesto-word inline-block mr-[0.26em] transition-opacity ${
                reduceMotion ? "opacity-100" : ""
              } ${word.accent ? "text-[#C25934]" : ""}`}
            >
              {word.text}
            </span>
          ))}
        </p>
      </div>
    </section>
  );
}
