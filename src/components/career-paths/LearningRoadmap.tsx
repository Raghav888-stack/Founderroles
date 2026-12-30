"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import {
  CheckCircle2,
  Compass,
  FolderGit2,
  Layers,
} from "lucide-react";
import type { RoadmapStage } from "@/types/career-path";

interface LearningRoadmapProps {
  stages: RoadmapStage[];
  title?: string;
  subtitle?: string;
  eyebrow?: string;
}

export function LearningRoadmap({
  stages,
  title = "How to get started",
  subtitle = "A practical three-stage progression—from building startup fluency to shipping proof of work and converting high-ownership roles.",
  eyebrow = "Visual Learning Roadmap",
}: LearningRoadmapProps) {
  const [activeIndex, setActiveIndex] = useState<number>(0);
  const activeStage = stages[activeIndex] ?? stages[0];

  const progressWidth =
    activeIndex === 0 ? "18%" : activeIndex === 1 ? "58%" : "100%";

  return (
    <section
      id="how-to-get-started"
      className="relative overflow-hidden rounded-2xl border border-[#27272A] bg-[#0A0A0A] dark:bg-[#121215] bg-dossier-grid-dark p-6 sm:p-10 lg:p-12 text-white"
    >
      <div className="relative">
        {/* Header */}
        <div className="max-w-2xl">
          <div className="inline-flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-[0.14em] text-[#C25934]">
            <span className="h-1.5 w-1.5 rounded-full bg-[#C25934]" />
            <span>{eyebrow}</span>
          </div>
          <h2 className="mt-3 font-display text-2xl sm:text-3xl lg:text-[36px] font-bold tracking-[-0.03em] text-white">
            {title}
          </h2>
          <p className="mt-3 text-sm sm:text-base leading-relaxed text-[#A1A1AA]">
            {subtitle}
          </p>
        </div>

        {/* Interactive Stage Progress Track */}
        <div className="mt-10">
          <div className="relative hidden md:block mb-6 px-12">
            <div className="h-1 w-full rounded-full bg-white/10 overflow-hidden">
              <motion.div
                animate={{ width: progressWidth }}
                transition={{ duration: 0.4, ease: "easeOut" }}
                className="h-full rounded-full bg-[#C25934]"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {stages.map((stage, idx) => {
              const isSelected = idx === activeIndex;
              const isCompleted = idx < activeIndex;

              return (
                <button
                  key={stage.level}
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  aria-pressed={isSelected}
                  className={`group text-left rounded-xl border p-5 transition-all duration-200 cursor-pointer ${
                    isSelected
                      ? "border-white bg-white/[0.08]"
                      : "border-white/12 bg-white/[0.02] hover:border-white/30 hover:bg-white/[0.05]"
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-2">
                      <span
                        className={`inline-flex h-7 w-7 items-center justify-center rounded-md font-mono text-xs font-bold ${
                          isSelected
                            ? "bg-white text-[#0A0A0A]"
                            : isCompleted
                            ? "bg-[#C25934]/20 text-[#C25934]"
                            : "bg-white/[0.06] text-[#A1A1AA]"
                        }`}
                      >
                        0{idx + 1}
                      </span>
                      <span className="font-display text-sm font-bold text-white">
                        {stage.level}
                      </span>
                    </span>
                    <span className="rounded border border-white/12 bg-[#09090B]/80 px-2 py-0.5 font-mono text-[10px] uppercase tracking-[0.06em] text-[#A1A1AA]">
                      {stage.timeframe}
                    </span>
                  </div>

                  <p className="mt-3 font-display text-base font-semibold text-white leading-snug">
                    {stage.headline}
                  </p>
                  <p className="mt-1.5 text-xs leading-relaxed text-[#A1A1AA] line-clamp-2">
                    {stage.objective}
                  </p>
                </button>
              );
            })}
          </div>
        </div>

        {/* Focused Stage Blueprint Details */}
        {activeStage && (
          <motion.div
            key={activeStage.level}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.28 }}
            className="mt-6 rounded-xl border border-white/12 bg-[#09090B]/90 p-6 sm:p-8"
          >
            <div className="flex flex-wrap items-center justify-between gap-3 pb-5 border-b border-white/10">
              <div>
                <span className="font-mono text-xs font-semibold uppercase tracking-[0.14em] text-[#C25934]">
                  Stage 0{activeIndex + 1} · {activeStage.level} (
                  {activeStage.timeframe})
                </span>
                <h3 className="mt-1 font-display text-xl font-bold text-white">
                  {activeStage.headline}
                </h3>
              </div>

              <div className="flex items-center gap-2">
                {stages.map((s, idx) => (
                  <button
                    key={s.level}
                    type="button"
                    onClick={() => setActiveIndex(idx)}
                    className={`rounded-md px-2.5 py-1 font-mono text-[11px] font-semibold transition-colors cursor-pointer ${
                      idx === activeIndex
                        ? "bg-white text-[#0A0A0A]"
                        : "bg-white/[0.06] text-[#A1A1AA] hover:text-white"
                    }`}
                  >
                    {s.level}
                  </button>
                ))}
              </div>
            </div>

            <p className="mt-4 text-sm leading-relaxed text-zinc-300">
              {activeStage.objective}
            </p>

            <div className="mt-6 grid grid-cols-1 lg:grid-cols-12 gap-6">
              <div className="lg:col-span-5 rounded-xl border border-white/10 bg-white/[0.03] p-5">
                <div className="flex items-center gap-2 font-mono text-[11px] font-semibold uppercase tracking-[0.1em] text-[#A1A1AA]">
                  <Layers className="h-4 w-4 text-[#C25934]" />
                  <span>Recommended Skills</span>
                </div>
                <ul className="mt-4 space-y-2.5">
                  {activeStage.recommendedSkills.map((skill) => (
                    <li
                      key={skill}
                      className="flex items-center gap-2.5 text-sm text-zinc-200"
                    >
                      <CheckCircle2 className="h-4 w-4 shrink-0 text-[#C25934]" />
                      <span>{skill}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="lg:col-span-7 rounded-xl border border-white/10 bg-white/[0.03] p-5">
                <div className="flex items-center gap-2 font-mono text-[11px] font-semibold uppercase tracking-[0.1em] text-[#A1A1AA]">
                  <FolderGit2 className="h-4 w-4 text-[#C25934]" />
                  <span>Practical Project Suggestions</span>
                </div>
                <div className="mt-4 space-y-3.5">
                  {activeStage.practicalProjects.map((project) => (
                    <div
                      key={project.title}
                      className="rounded-lg border border-white/10 bg-[#0A0A0A] p-4"
                    >
                      <div className="flex items-center gap-2">
                        <Compass className="h-4 w-4 shrink-0 text-[#C25934]" />
                        <p className="font-display text-sm font-bold text-white">
                          {project.title}
                        </p>
                      </div>
                      <p className="mt-1.5 text-xs leading-relaxed text-[#A1A1AA]">
                        {project.deliverable}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </div>
    </section>
  );
}
