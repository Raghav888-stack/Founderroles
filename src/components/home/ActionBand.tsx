"use client";

import React from "react";
import { motion, useReducedMotion } from "framer-motion";
import { MagneticButton } from "@/components/ui/MagneticButton";

interface ActionBandProps {
  onJoinCommunity: () => void;
}

export function ActionBand({ onJoinCommunity }: ActionBandProps) {
  const reduceMotion = useReducedMotion();

  return (
    <section className="bg-[#FFFFFF] dark:bg-[#0A0A0A] py-24 sm:py-36 transition-colors duration-200">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={reduceMotion ? false : { opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.55, ease: [0.23, 1, 0.32, 1] }}
          className="double-bezel"
        >
          <div className="double-bezel-inner relative overflow-hidden px-6 py-16 sm:px-12 sm:py-24 text-center">
            {/* Restrained terracotta radial warmth */}
            <div
              className="pointer-events-none absolute -top-32 left-1/2 -translate-x-1/2 h-64 w-[38rem] rounded-full bg-[#C25934]/[0.1] blur-3xl"
              aria-hidden="true"
            />

            <div className="relative mx-auto max-w-4xl">
              <h2 className="font-display font-bold tracking-[-0.04em] leading-[1.06] text-[clamp(2.25rem,4.6vw,4.15rem)] text-balance text-[#0A0A0A] dark:text-[#F8F9FA]">
                Build where the leverage is.
              </h2>

              <p className="mx-auto mt-5 max-w-[46ch] text-base sm:text-lg leading-relaxed text-[#52525B] dark:text-[#A1A1AA]">
                Explore verified Founder&apos;s Office and GTM roles or join
                500+ builders inside the operator network.
              </p>

              <div className="mt-9 flex flex-wrap items-center justify-center gap-3.5">
                <MagneticButton variant="primary" href="/opportunities">
                  Explore Roles
                </MagneticButton>
                <MagneticButton variant="secondary" onClick={onJoinCommunity}>
                  Join Community
                </MagneticButton>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
