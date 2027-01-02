"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  ArrowUpRight,
  Bookmark,
  Briefcase,
  CheckCircle2,
  MapPin,
  RotateCcw,
  Search,
  SearchX,
  X,
} from "lucide-react";
import type { SimpleJob } from "@/types/opportunity";

interface PinnedOpportunitiesProps {
  jobs: SimpleJob[];
  savedIds: string[];
  isSaved: (id: string) => boolean;
  onToggleSave: (id: string) => void;
  onQuickView: (job: SimpleJob) => void;
}

const LOCATION_FILTERS = ["All", "Bengaluru", "Remote", "Hyderabad"] as const;

export function PinnedOpportunities({
  jobs,
  savedIds,
  isSaved,
  onToggleSave,
  onQuickView,
}: PinnedOpportunitiesProps) {
  const reduceMotion = useReducedMotion();
  const [activeTab, setActiveTab] = useState<string>("All");
  const [location, setLocation] = useState<string>("All");
  const [searchQuery, setSearchQuery] = useState<string>("");

  const tabs = useMemo(() => {
    const categories = Array.from(new Set(jobs.map((job) => job.category)));
    return ["All", ...categories, "Saved"];
  }, [jobs]);

  const filteredJobs = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return jobs.filter((job) => {
      if (activeTab === "Saved" && !savedIds.includes(job.id)) {
        return false;
      }
      if (
        activeTab !== "All" &&
        activeTab !== "Saved" &&
        job.category !== activeTab
      ) {
        return false;
      }
      if (
        location !== "All" &&
        !job.location.toLowerCase().includes(location.toLowerCase())
      ) {
        return false;
      }
      if (q) {
        const haystack = [
          job.role,
          job.company,
          job.location,
          job.category,
          job.experience,
        ]
          .join(" ")
          .toLowerCase();
        if (!haystack.includes(q)) return false;
      }
      return true;
    });
  }, [jobs, activeTab, location, searchQuery, savedIds]);

  const hasFilters =
    activeTab !== "All" ||
    location !== "All" ||
    searchQuery.trim().length > 0;

  const handleReset = () => {
    setActiveTab("All");
    setLocation("All");
    setSearchQuery("");
  };

  const getInitials = (company: string) =>
    company
      .split(/\s+/)
      .slice(0, 2)
      .map((w) => w[0]?.toUpperCase() ?? "")
      .join("");

  return (
    <section
      id="roles-explorer"
      className="bg-[#F8F9FA] dark:bg-[#0A0A0A] border-b border-[#E4E4E7] dark:border-[#27272A] py-24 sm:py-32 transition-colors duration-200"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Sticky Left Control Column */}
          <div className="lg:col-span-5 lg:sticky lg:top-24 lg:self-start space-y-6">
            <div>
              <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold leading-[1.06] tracking-[-0.035em] text-[#0A0A0A] dark:text-[#F8F9FA]">
                Live startup roles
              </h2>
              <p className="mt-3 max-w-[38ch] text-sm sm:text-base leading-relaxed text-[#52525B] dark:text-[#A1A1AA]">
                Filter verified mandates by track or location, bookmark
                shortlisted roles, and apply directly.
              </p>
              <Link
                href="/opportunities"
                className="group mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-[#C25934] hover:underline whitespace-nowrap"
              >
                <span>View all {jobs.length} roles</span>
                <ArrowUpRight className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </Link>
            </div>

            {/* Double-Bezel Filter Dock */}
            <div className="double-bezel">
              <div className="double-bezel-inner p-5 space-y-5">
                {/* Search */}
                <div className="relative">
                  <Search className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-[#52525B] dark:text-[#A1A1AA]" />
                  <input
                    type="search"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Search role or company..."
                    aria-label="Search live startup roles"
                    className="w-full rounded-xl border border-[#E4E4E7] bg-[#F8F9FA] py-2.5 pl-10 pr-9 text-sm text-[#0A0A0A] placeholder:text-[#52525B]/75 focus:border-[#0A0A0A] focus:bg-[#FFFFFF] focus:outline-none dark:border-[#27272A] dark:bg-[#0A0A0A] dark:text-[#F8F9FA] dark:placeholder:text-[#A1A1AA]/75 dark:focus:border-[#F8F9FA] transition-colors duration-150"
                  />
                  {searchQuery && (
                    <button
                      type="button"
                      onClick={() => setSearchQuery("")}
                      aria-label="Clear search"
                      className="absolute right-2.5 top-1/2 -translate-y-1/2 inline-flex h-6 w-6 items-center justify-center rounded-lg text-[#52525B] hover:text-[#0A0A0A] dark:text-[#A1A1AA] dark:hover:text-[#F8F9FA] cursor-pointer"
                    >
                      <X className="h-3.5 w-3.5" />
                    </button>
                  )}
                </div>

                {/* Sliding Track Tabs */}
                <div className="space-y-2">
                  <p className="font-mono text-[10.5px] font-semibold uppercase tracking-[0.12em] text-[#52525B] dark:text-[#A1A1AA]">
                    Track
                  </p>
                  <div
                    className="flex flex-wrap items-center gap-1"
                    role="tablist"
                    aria-label="Filter roles by track"
                  >
                    {tabs.map((tab) => {
                      const active = activeTab === tab;
                      return (
                        <button
                          key={tab}
                          type="button"
                          role="tab"
                          aria-selected={active}
                          onClick={() => setActiveTab(tab)}
                          className={`relative rounded-full px-3.5 py-2 text-xs font-semibold transition-colors duration-150 cursor-pointer whitespace-nowrap ${
                            active
                              ? "text-[#FFFFFF] dark:text-[#0A0A0A]"
                              : "text-[#52525B] hover:text-[#0A0A0A] dark:text-[#A1A1AA] dark:hover:text-[#F8F9FA]"
                          }`}
                        >
                          {active && (
                            <motion.span
                              layoutId="pinned-role-pill"
                              transition={{
                                type: "spring",
                                stiffness: 420,
                                damping: 34,
                              }}
                              className="absolute inset-0 rounded-full bg-[#0A0A0A] dark:bg-[#F8F9FA]"
                              aria-hidden="true"
                            />
                          )}
                          <span className="relative z-10 inline-flex items-center gap-1.5">
                            <span>{tab}</span>
                            {tab === "Saved" && (
                              <span
                                className={`rounded-full px-1.5 py-0.5 font-mono text-[10px] leading-none ${
                                  active
                                    ? "bg-[#C25934] text-[#FFFFFF]"
                                    : "bg-[#E4E4E7] text-[#0A0A0A] dark:bg-[#27272A] dark:text-[#F8F9FA]"
                                }`}
                              >
                                {savedIds.length}
                              </span>
                            )}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Location Pills */}
                <div className="space-y-2 pt-4 border-t border-[#E4E4E7] dark:border-[#27272A]">
                  <p className="font-mono text-[10.5px] font-semibold uppercase tracking-[0.12em] text-[#52525B] dark:text-[#A1A1AA]">
                    Location
                  </p>
                  <div className="flex flex-wrap items-center gap-1.5">
                    {LOCATION_FILTERS.map((loc) => {
                      const active = location === loc;
                      return (
                        <button
                          key={loc}
                          type="button"
                          aria-pressed={active}
                          onClick={() => setLocation(loc)}
                          className={`rounded-full border px-3 py-1.5 text-xs font-medium active:scale-[0.96] transition-[background-color,border-color,color,transform] duration-150 cursor-pointer whitespace-nowrap ${
                            active
                              ? "border-[#0A0A0A] bg-[#0A0A0A]/5 text-[#0A0A0A] font-semibold dark:border-[#F8F9FA] dark:bg-white/10 dark:text-[#F8F9FA]"
                              : "border-[#E4E4E7] bg-transparent text-[#52525B] hover:border-[#0A0A0A] hover:text-[#0A0A0A] dark:border-[#27272A] dark:text-[#A1A1AA] dark:hover:border-[#F8F9FA] dark:hover:text-[#F8F9FA]"
                          }`}
                        >
                          {loc}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Live Count & Reset */}
                <div className="flex items-center justify-between pt-3 border-t border-[#E4E4E7] dark:border-[#27272A]">
                  <span className="font-mono text-[11px] uppercase tracking-[0.08em] text-[#52525B] dark:text-[#A1A1AA]">
                    {filteredJobs.length} matching{" "}
                    {filteredJobs.length === 1 ? "role" : "roles"}
                  </span>
                  {hasFilters && (
                    <button
                      type="button"
                      onClick={handleReset}
                      className="inline-flex items-center gap-1 text-xs font-semibold text-[#C25934] hover:underline cursor-pointer whitespace-nowrap"
                    >
                      <RotateCcw className="h-3 w-3" />
                      <span>Reset</span>
                    </button>
                  )}
                </div>
              </div>
            </div>
          </div>

          {/* Scrolling Right Double-Bezel Cards Stack */}
          <div className="lg:col-span-7 space-y-4">
            {filteredJobs.length === 0 ? (
              <div className="double-bezel">
                <div className="double-bezel-inner px-6 py-16 text-center">
                  <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-[#0A0A0A] text-[#FFFFFF] dark:bg-[#F8F9FA] dark:text-[#0A0A0A]">
                    <SearchX className="h-5 w-5" />
                  </div>
                  <h3 className="mt-4 font-display text-xl font-bold text-[#0A0A0A] dark:text-[#F8F9FA]">
                    {activeTab === "Saved"
                      ? "No saved roles yet"
                      : "No matching roles found"}
                  </h3>
                  <p className="mt-2 max-w-sm mx-auto text-sm text-[#52525B] dark:text-[#A1A1AA]">
                    {activeTab === "Saved"
                      ? "Bookmark any role card to shortlist it here for later."
                      : "Clear your search or switch track and location filters."}
                  </p>
                  <button
                    type="button"
                    onClick={handleReset}
                    className="mt-6 inline-flex items-center gap-1.5 rounded-full bg-[#0A0A0A] px-5 py-2.5 text-xs font-semibold text-[#FFFFFF] hover:bg-[#1C1C1F] dark:bg-[#F8F9FA] dark:text-[#0A0A0A] active:scale-[0.97] transition-[background-color,transform] duration-150 cursor-pointer whitespace-nowrap"
                  >
                    <RotateCcw className="h-3.5 w-3.5" />
                    <span>Reset filters</span>
                  </button>
                </div>
              </div>
            ) : (
              <AnimatePresence mode="popLayout" initial={false}>
                {filteredJobs.map((job, idx) => {
                  const saved = isSaved(job.id);
                  return (
                    <motion.article
                      key={job.id}
                      layout
                      initial={
                        reduceMotion ? false : { opacity: 0, y: 20 }
                      }
                      whileInView={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, scale: 0.97 }}
                      viewport={{ once: true, amount: 0.15 }}
                      transition={{
                        duration: 0.35,
                        delay: Math.min(idx * 0.04, 0.2),
                        ease: [0.23, 1, 0.32, 1],
                      }}
                      onClick={() => onQuickView(job)}
                      className="double-bezel hover-lift cursor-pointer group"
                    >
                      <div className="double-bezel-inner p-5 sm:p-6">
                        <div className="flex items-start justify-between gap-4">
                          <div className="flex items-center gap-3.5 min-w-0">
                            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-[#0A0A0A] font-display text-xs font-bold text-[#FFFFFF] dark:bg-[#F8F9FA] dark:text-[#0A0A0A] transition-transform duration-300 ease-[cubic-bezier(0.32,0.72,0,1)] group-hover:scale-105">
                              {getInitials(job.company)}
                            </div>
                            <div className="min-w-0">
                              <p className="text-xs font-semibold text-[#52525B] dark:text-[#A1A1AA] truncate">
                                {job.company}
                              </p>
                              <p className="font-mono text-[10.5px] font-semibold uppercase tracking-[0.06em] text-[#C25934]">
                                {job.category}
                              </p>
                            </div>
                          </div>

                          <button
                            type="button"
                            onClick={(e) => {
                              e.stopPropagation();
                              onToggleSave(job.id);
                            }}
                            aria-label={saved ? "Remove from saved" : "Save role"}
                            aria-pressed={saved}
                            className={`inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border active:scale-[0.92] transition-[background-color,border-color,color,transform] duration-150 cursor-pointer ${
                              saved
                                ? "border-[#C25934] bg-[#C25934]/10 text-[#C25934]"
                                : "border-[#E4E4E7] bg-[#F8F9FA] text-[#52525B] hover:border-[#0A0A0A] hover:text-[#0A0A0A] dark:border-[#27272A] dark:bg-[#0A0A0A] dark:text-[#A1A1AA] dark:hover:border-[#F8F9FA] dark:hover:text-[#F8F9FA]"
                            }`}
                          >
                            <Bookmark
                              className={`h-4 w-4 ${
                                saved ? "fill-[#C25934]" : ""
                              }`}
                            />
                          </button>
                        </div>

                        <h3 className="mt-4 font-display text-xl sm:text-2xl font-bold leading-snug tracking-[-0.025em] text-[#0A0A0A] dark:text-[#F8F9FA]">
                          {job.role}
                        </h3>

                        <div className="mt-3.5 flex flex-wrap items-center gap-x-4 gap-y-2 text-xs text-[#52525B] dark:text-[#A1A1AA]">
                          <span className="inline-flex items-center gap-1.5">
                            <MapPin className="h-3.5 w-3.5 shrink-0" />
                            {job.location}
                          </span>
                          <span className="inline-flex items-center gap-1.5">
                            <Briefcase className="h-3.5 w-3.5 shrink-0" />
                            {job.experience}
                          </span>
                          <span className="inline-flex items-center gap-1.5 font-medium text-[#0A0A0A] dark:text-[#F8F9FA]">
                            <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-[#C25934]" />
                            {job.compensation}
                          </span>
                        </div>

                        <div className="mt-5 pt-4 border-t border-[#E4E4E7] dark:border-[#27272A] flex items-center justify-between gap-3">
                          <button
                            type="button"
                            onClick={(e) => {
                              e.stopPropagation();
                              onQuickView(job);
                            }}
                            className="text-xs font-semibold text-[#52525B] hover:text-[#0A0A0A] dark:text-[#A1A1AA] dark:hover:text-[#F8F9FA] transition-colors duration-150 cursor-pointer whitespace-nowrap"
                          >
                            Quick View
                          </button>

                          <a
                            href={job.applyUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            onClick={(e) => e.stopPropagation()}
                            className="inline-flex items-center gap-2 rounded-full bg-[#0A0A0A] pl-4 pr-1.5 py-1.5 text-xs font-semibold text-[#FFFFFF] hover:bg-[#1C1C1F] dark:bg-[#F8F9FA] dark:text-[#0A0A0A] dark:hover:bg-[#E4E4E7] active:scale-[0.97] transition-[background-color,transform] duration-150 whitespace-nowrap"
                          >
                            <span>Apply</span>
                            <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[#C25934] text-[#FFFFFF]">
                              <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                            </span>
                          </a>
                        </div>
                      </div>
                    </motion.article>
                  );
                })}
              </AnimatePresence>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
