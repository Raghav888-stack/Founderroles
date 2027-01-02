"use client";

import React, { useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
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
import { useSavedRoles } from "@/hooks/useSavedRoles";
import { RoleQuickViewDrawer } from "@/components/opportunities/RoleQuickViewDrawer";

export type { SimpleJob };

interface RolesBoardProps {
  initialJobs: SimpleJob[];
  initialCategory?: string;
  initialLocation?: string;
  initialQuery?: string;
}

const LOCATION_PILLS = ["All", "Bengaluru", "Remote", "Hyderabad"] as const;

export function RolesBoard({
  initialJobs,
  initialCategory = "All",
  initialLocation = "All",
  initialQuery = "",
}: RolesBoardProps) {
  const [selectedCategory, setSelectedCategory] =
    useState<string>(initialCategory);
  const [selectedLocation, setSelectedLocation] =
    useState<string>(initialLocation);
  const [searchQuery, setSearchQuery] = useState<string>(initialQuery);
  const [quickViewJob, setQuickViewJob] = useState<SimpleJob | null>(null);
  const { savedIds, toggleSave, isSaved } = useSavedRoles();

  const categories = useMemo(() => {
    const unique = Array.from(new Set(initialJobs.map((j) => j.category)));
    return ["All", ...unique, "Saved"];
  }, [initialJobs]);

  const filteredJobs = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return initialJobs.filter((job) => {
      if (selectedCategory === "Saved" && !savedIds.includes(job.id)) {
        return false;
      }
      if (
        selectedCategory !== "All" &&
        selectedCategory !== "Saved" &&
        job.category !== selectedCategory
      ) {
        return false;
      }
      if (
        selectedLocation !== "All" &&
        !job.location.toLowerCase().includes(selectedLocation.toLowerCase())
      ) {
        return false;
      }
      if (q) {
        const haystack = [
          job.role,
          job.company,
          job.location,
          job.experience,
          job.compensation,
          job.category,
        ]
          .join(" ")
          .toLowerCase();
        if (!haystack.includes(q)) return false;
      }
      return true;
    });
  }, [initialJobs, selectedCategory, selectedLocation, searchQuery, savedIds]);

  const hasActiveFilters =
    selectedCategory !== "All" ||
    selectedLocation !== "All" ||
    searchQuery.trim().length > 0;

  const handleReset = () => {
    setSelectedCategory("All");
    setSelectedLocation("All");
    setSearchQuery("");
  };

  const getInitials = (company: string) =>
    company
      .split(/\s+/)
      .slice(0, 2)
      .map((w) => w[0]?.toUpperCase() ?? "")
      .join("");

  return (
    <>
      {/* Header & Controls */}
      <section className="bg-[#F8F9FA] dark:bg-[#0A0A0A] pt-12 pb-10 sm:pt-16 sm:pb-12 border-b border-[#E4E4E7] dark:border-[#27272A] transition-colors duration-200">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div className="max-w-2xl">
              <h1 className="font-display text-3xl sm:text-5xl font-bold leading-[1.06] tracking-[-0.035em] text-[#0A0A0A] dark:text-[#F8F9FA]">
                Find opportunities worth exploring.
              </h1>

              <p className="mt-3.5 text-base sm:text-[17px] leading-[1.65] text-[#52525B] dark:text-[#A1A1AA]">
                Curated early-career startup mandates across Founder&apos;s
                Office and Growth &amp; GTM with direct apply links and zero
                aggregator clutter.
              </p>
            </div>

            <div className="inline-flex items-center gap-2 self-start md:self-auto rounded-full border border-[#E4E4E7] bg-[#FFFFFF] px-4 py-2 font-mono text-[11px] font-semibold uppercase tracking-[0.08em] text-[#0A0A0A] dark:border-[#27272A] dark:bg-[#141416] dark:text-[#F8F9FA]">
              <span className="h-1.5 w-1.5 rounded-full bg-[#C25934]" />
              <span>
                {filteredJobs.length}{" "}
                {filteredJobs.length === 1 ? "verified role" : "verified roles"}
              </span>
            </div>
          </div>

          {/* Search & Filters Card */}
          <div className="mt-8 rounded-2xl border border-[#E4E4E7] bg-[#FFFFFF] dark:border-[#27272A] dark:bg-[#141416] p-4 sm:p-5 space-y-4 surface-elevated">
            <div className="relative flex items-center">
              <Search className="pointer-events-none absolute left-4 h-4 w-4 text-[#52525B] dark:text-[#A1A1AA]" />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search by role, company, location, or category..."
                aria-label="Search job listings"
                className="w-full rounded-xl border border-[#E4E4E7] bg-[#F8F9FA] py-3 pl-11 pr-11 text-sm text-[#0A0A0A] placeholder:text-[#52525B]/75 focus:border-[#0A0A0A] focus:bg-[#FFFFFF] focus:outline-none dark:border-[#27272A] dark:bg-[#0A0A0A] dark:text-[#F8F9FA] dark:placeholder:text-[#A1A1AA]/75 dark:focus:border-[#F8F9FA] transition-colors duration-150"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery("")}
                  aria-label="Clear search"
                  className="absolute right-2.5 inline-flex h-8 w-8 items-center justify-center rounded-xl text-[#52525B] hover:text-[#0A0A0A] dark:text-[#A1A1AA] dark:hover:text-[#F8F9FA] cursor-pointer"
                >
                  <X className="h-4 w-4" />
                </button>
              )}
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3">
              <div
                className="flex flex-wrap items-center gap-1"
                role="tablist"
                aria-label="Filter roles by track"
              >
                {categories.map((cat) => {
                  const active = selectedCategory === cat;
                  return (
                    <button
                      key={cat}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      onClick={() => setSelectedCategory(cat)}
                      className={`relative rounded-full px-4 py-2 text-xs font-semibold transition-colors duration-150 cursor-pointer whitespace-nowrap ${
                        active
                          ? "text-[#FFFFFF] dark:text-[#0A0A0A]"
                          : "text-[#52525B] hover:text-[#0A0A0A] dark:text-[#A1A1AA] dark:hover:text-[#F8F9FA]"
                      }`}
                    >
                      {active && (
                        <motion.span
                          layoutId="board-track-pill"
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
                        <span>{cat}</span>
                        {cat === "Saved" && (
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

              {hasActiveFilters && (
                <button
                  type="button"
                  onClick={handleReset}
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#C25934] hover:underline cursor-pointer whitespace-nowrap"
                >
                  <RotateCcw className="h-3.5 w-3.5" />
                  <span>Reset filters</span>
                </button>
              )}
            </div>

            <div className="flex flex-wrap items-center gap-2 pt-3 border-t border-[#E4E4E7] dark:border-[#27272A]">
              <span className="font-mono text-[10.5px] font-semibold uppercase tracking-[0.1em] text-[#52525B] dark:text-[#A1A1AA] mr-1">
                Location
              </span>
              {LOCATION_PILLS.map((loc) => {
                const active = selectedLocation === loc;
                return (
                  <button
                    key={loc}
                    type="button"
                    onClick={() => setSelectedLocation(loc)}
                    aria-pressed={active}
                    className={`rounded-full border px-3.5 py-1 text-xs font-medium active:scale-[0.97] transition-[background-color,border-color,color,transform] duration-150 cursor-pointer whitespace-nowrap ${
                      active
                        ? "border-[#0A0A0A] bg-[#F8F9FA] text-[#0A0A0A] font-semibold dark:border-[#F8F9FA] dark:bg-[#0A0A0A] dark:text-[#F8F9FA]"
                        : "border-[#E4E4E7] bg-transparent text-[#52525B] hover:border-[#0A0A0A] hover:text-[#0A0A0A] dark:border-[#27272A] dark:text-[#A1A1AA] dark:hover:border-[#F8F9FA] dark:hover:text-[#F8F9FA]"
                    }`}
                  >
                    {loc}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Cards Grid */}
      <section className="bg-[#FFFFFF] dark:bg-[#0A0A0A] py-12 sm:py-16 min-h-[52vh] transition-colors duration-200">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          {filteredJobs.length === 0 ? (
            <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-[#E4E4E7] bg-[#F8F9FA] px-6 py-16 text-center dark:border-[#27272A] dark:bg-[#141416]">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#0A0A0A] text-[#FFFFFF] dark:bg-[#F8F9FA] dark:text-[#0A0A0A]">
                <SearchX className="h-5 w-5" />
              </div>
              <h2 className="mt-5 font-display text-xl font-bold text-[#0A0A0A] dark:text-[#F8F9FA]">
                {selectedCategory === "Saved"
                  ? "No saved roles yet"
                  : "No matching roles found"}
              </h2>
              <p className="mt-2 max-w-md text-sm leading-relaxed text-[#52525B] dark:text-[#A1A1AA]">
                {selectedCategory === "Saved"
                  ? "Tap the bookmark icon on any role card to shortlist it here."
                  : "Try clearing your search query or resetting the track and location filters."}
              </p>
              <button
                type="button"
                onClick={handleReset}
                className="mt-6 inline-flex items-center gap-2 rounded-xl bg-[#0A0A0A] px-5 py-2.5 text-xs font-semibold text-[#FFFFFF] hover:bg-[#27272A] dark:bg-[#F8F9FA] dark:text-[#0A0A0A] dark:hover:bg-[#E4E4E7] active:scale-[0.97] transition-[background-color,transform] duration-150 cursor-pointer whitespace-nowrap"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                <span>Reset filters</span>
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <AnimatePresence mode="popLayout" initial={false}>
                {filteredJobs.map((job) => {
                  const isExternal = job.applyUrl.startsWith("http");
                  const saved = isSaved(job.id);
                  return (
                    <motion.article
                      key={job.id}
                      layout
                      initial={{ opacity: 0, y: 12 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, scale: 0.97 }}
                      transition={{ duration: 0.22, ease: [0.23, 1, 0.32, 1] }}
                      onClick={() => setQuickViewJob(job)}
                      className="group flex flex-col justify-between rounded-2xl border border-[#E4E4E7] bg-[#FFFFFF] p-6 hover-lift hover:border-[#0A0A0A] dark:border-[#27272A] dark:bg-[#141416] dark:hover:border-[#F8F9FA] cursor-pointer"
                    >
                      <div>
                        <div className="flex items-start justify-between gap-3">
                          <div className="flex items-center gap-3 min-w-0">
                            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#0A0A0A] font-display text-xs font-bold text-[#FFFFFF] dark:bg-[#F8F9FA] dark:text-[#0A0A0A]">
                              {getInitials(job.company)}
                            </div>
                            <div className="min-w-0">
                              <p className="text-xs font-semibold text-[#52525B] dark:text-[#A1A1AA] truncate">
                                {job.company}
                              </p>
                              <span className="font-mono text-[10.5px] font-semibold uppercase tracking-[0.06em] text-[#C25934]">
                                {job.category}
                              </span>
                            </div>
                          </div>

                          <button
                            type="button"
                            onClick={(e) => {
                              e.stopPropagation();
                              toggleSave(job.id);
                            }}
                            aria-label={saved ? "Remove from saved" : "Save role"}
                            aria-pressed={saved}
                            className={`inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border active:scale-[0.94] transition-[background-color,border-color,color,transform] duration-150 cursor-pointer ${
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

                        <h2 className="mt-4 font-display text-xl font-bold leading-snug text-[#0A0A0A] dark:text-[#F8F9FA]">
                          {job.role}
                        </h2>

                        <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-2.5 rounded-xl border border-[#E4E4E7] bg-[#F8F9FA] dark:border-[#27272A] dark:bg-[#0A0A0A] p-3.5 text-xs">
                          <div className="flex items-center gap-2 text-[#52525B] dark:text-[#A1A1AA]">
                            <MapPin className="h-3.5 w-3.5 shrink-0" />
                            <span className="truncate">{job.location}</span>
                          </div>
                          <div className="flex items-center gap-2 font-semibold text-[#0A0A0A] dark:text-[#F8F9FA]">
                            <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-[#C25934]" />
                            <span className="truncate">{job.compensation}</span>
                          </div>
                          <div className="sm:col-span-2 flex items-center gap-2 text-[#52525B] dark:text-[#A1A1AA]">
                            <Briefcase className="h-3.5 w-3.5 shrink-0" />
                            <span className="truncate">{job.experience}</span>
                          </div>
                        </div>
                      </div>

                      <div className="mt-5 pt-4 border-t border-[#E4E4E7] dark:border-[#27272A] flex items-center justify-between gap-3">
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            setQuickViewJob(job);
                          }}
                          className="text-xs font-semibold text-[#52525B] hover:text-[#0A0A0A] dark:text-[#A1A1AA] dark:hover:text-[#F8F9FA] transition-colors duration-150 cursor-pointer whitespace-nowrap"
                        >
                          Quick View
                        </button>
                        <a
                          href={job.applyUrl}
                          target={isExternal ? "_blank" : undefined}
                          rel={isExternal ? "noopener noreferrer" : undefined}
                          onClick={(e) => e.stopPropagation()}
                          className="inline-flex items-center gap-1.5 rounded-xl bg-[#0A0A0A] px-4 py-2 text-xs font-semibold text-[#FFFFFF] hover:bg-[#27272A] dark:bg-[#F8F9FA] dark:text-[#0A0A0A] dark:hover:bg-[#E4E4E7] active:scale-[0.97] transition-[background-color,transform] duration-150 whitespace-nowrap"
                        >
                          <span>Apply</span>
                          <ArrowUpRight className="h-3.5 w-3.5" />
                        </a>
                      </div>
                    </motion.article>
                  );
                })}
              </AnimatePresence>
            </div>
          )}
        </div>
      </section>

      <RoleQuickViewDrawer
        job={quickViewJob}
        onClose={() => setQuickViewJob(null)}
        isSaved={quickViewJob ? isSaved(quickViewJob.id) : false}
        onToggleSave={toggleSave}
      />
    </>
  );
}
