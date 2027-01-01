"use client";

import React, { useMemo, useState } from "react";
import {
  ArrowUpRight,
  Briefcase,
  CheckCircle2,
  MapPin,
  RotateCcw,
  Search,
  SearchX,
  X,
} from "lucide-react";

export interface SimpleJob {
  id: string;
  role: string;
  company: string;
  location: string;
  experience: string;
  compensation: string;
  category: string;
  applyUrl: string;
}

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

  const categories = useMemo(() => {
    const unique = Array.from(new Set(initialJobs.map((j) => j.category)));
    return ["All", ...unique];
  }, [initialJobs]);

  const filteredJobs = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return initialJobs.filter((job) => {
      if (selectedCategory !== "All" && job.category !== selectedCategory) {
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
  }, [initialJobs, selectedCategory, selectedLocation, searchQuery]);

  const hasActiveFilters =
    selectedCategory !== "All" ||
    selectedLocation !== "All" ||
    searchQuery.trim().length > 0;

  const handleReset = () => {
    setSelectedCategory("All");
    setSelectedLocation("All");
    setSearchQuery("");
  };

  return (
    <>
      {/* ARCHITECTURAL HEADER */}
      <section className="relative overflow-hidden bg-[#F8F9FA] dark:bg-[#09090B] bg-dossier-dots pt-14 pb-12 sm:pt-20 sm:pb-14 border-b border-[#E4E4E7] dark:border-[#27272A] transition-colors duration-200">
        <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,rgba(248,249,250,0.85)_0%,rgba(248,249,250,0.72)_50%,rgba(248,249,250,0.94)_100%)] dark:bg-[linear-gradient(180deg,rgba(9,9,11,0.85)_0%,rgba(9,9,11,0.72)_50%,rgba(9,9,11,0.94)_100%)]" />

        <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div className="max-w-2xl">
              <div className="inline-flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-[0.14em] text-[#C25934]">
                <span className="relative flex h-1.5 w-1.5">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#C25934] opacity-75" />
                  <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-[#C25934]" />
                </span>
                <span>01 / OPPORTUNITIES</span>
              </div>

              <h1 className="mt-3 font-display text-3xl sm:text-5xl font-bold leading-[1.05] tracking-[-0.035em] text-[#0A0A0A] dark:text-white">
                Find opportunities worth exploring.
              </h1>

              <p className="mt-4 text-base sm:text-[17px] leading-[1.68] text-[#52525B] dark:text-[#A1A1AA]">
                Curated early-career startup mandates across Founder&apos;s
                Office and Growth &amp; GTM—direct verified apply links, zero
                aggregator clutter.
              </p>
            </div>

            <div className="inline-flex items-center gap-2 self-start md:self-auto rounded-lg border border-[#E4E4E7] bg-white px-3.5 py-2 font-mono text-[11px] font-semibold uppercase tracking-[0.08em] text-[#0A0A0A] dark:border-[#27272A] dark:bg-[#121215] dark:text-[#F4F4F5]">
              <span className="h-1.5 w-1.5 rounded-full bg-[#C25934]" />
              <span>
                {filteredJobs.length}{" "}
                {filteredJobs.length === 1 ? "VERIFIED ROLE" : "VERIFIED ROLES"}
              </span>
            </div>
          </div>

          {/* LIVE SEARCH BAR */}
          <div className="mt-8">
            <div className="relative flex items-center">
              <Search className="pointer-events-none absolute left-4 h-4 w-4 text-[#52525B] dark:text-[#A1A1AA]" />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search by role, company, location, or category..."
                aria-label="Search job listings"
                className="w-full rounded-xl border border-[#E4E4E7] bg-white py-3.5 pl-11 pr-11 text-sm text-[#0A0A0A] placeholder:text-[#52525B]/75 focus:border-[#0A0A0A] focus:outline-none dark:border-[#27272A] dark:bg-[#121215] dark:text-[#F4F4F5] dark:placeholder:text-[#A1A1AA]/75 dark:focus:border-[#F4F4F5] transition-colors"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery("")}
                  aria-label="Clear search"
                  className="absolute right-2.5 inline-flex h-8 w-8 items-center justify-center rounded-lg border border-[#E4E4E7] bg-[#F8F9FA] text-[#52525B] hover:border-[#0A0A0A] hover:text-[#0A0A0A] dark:border-[#27272A] dark:bg-[#09090B] dark:text-[#A1A1AA] dark:hover:border-[#F4F4F5] dark:hover:text-white transition-colors cursor-pointer"
                >
                  <X className="h-4 w-4" />
                </button>
              )}
            </div>
          </div>

          {/* CATEGORY + LOCATION FILTER PILLS */}
          <div className="mt-5 space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex flex-wrap items-center gap-2">
                <span className="font-mono text-[10.5px] font-semibold uppercase tracking-[0.12em] text-[#52525B] dark:text-[#A1A1AA] mr-1">
                  Track
                </span>
                {categories.map((cat) => {
                  const active = selectedCategory === cat;
                  return (
                    <button
                      key={cat}
                      type="button"
                      onClick={() => setSelectedCategory(cat)}
                      aria-pressed={active}
                      className={`rounded-lg border px-3.5 py-1.5 font-mono text-[11px] font-semibold uppercase tracking-[0.06em] transition-all cursor-pointer ${
                        active
                          ? "border-[#0A0A0A] bg-[#0A0A0A] text-white dark:border-[#F4F4F5] dark:bg-[#F4F4F5] dark:text-[#09090B]"
                          : "border-[#E4E4E7] bg-white text-[#52525B] hover:border-[#0A0A0A] hover:text-[#0A0A0A] dark:border-[#27272A] dark:bg-[#121215] dark:text-[#A1A1AA] dark:hover:border-[#F4F4F5] dark:hover:text-[#F4F4F5]"
                      }`}
                    >
                      {cat}
                    </button>
                  );
                })}
              </div>

              {hasActiveFilters && (
                <button
                  type="button"
                  onClick={handleReset}
                  className="inline-flex items-center gap-1.5 font-mono text-[11px] font-semibold uppercase tracking-[0.08em] text-[#C25934] hover:underline cursor-pointer"
                >
                  <RotateCcw className="h-3 w-3" />
                  <span>Reset filters</span>
                </button>
              )}
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <span className="font-mono text-[10.5px] font-semibold uppercase tracking-[0.12em] text-[#52525B] dark:text-[#A1A1AA] mr-1">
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
                    className={`rounded-lg border px-3.5 py-1.5 font-mono text-[11px] font-semibold uppercase tracking-[0.06em] transition-all cursor-pointer ${
                      active
                        ? "border-[#0A0A0A] bg-[#0A0A0A] text-white dark:border-[#F4F4F5] dark:bg-[#F4F4F5] dark:text-[#09090B]"
                        : "border-[#E4E4E7] bg-white text-[#52525B] hover:border-[#0A0A0A] hover:text-[#0A0A0A] dark:border-[#27272A] dark:bg-[#121215] dark:text-[#A1A1AA] dark:hover:border-[#F4F4F5] dark:hover:text-[#F4F4F5]"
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

      {/* SIMPLE JOB CARDS LIST */}
      <section className="bg-[#F8F9FA] dark:bg-[#09090B] py-12 sm:py-16 min-h-[52vh] transition-colors duration-200">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          {filteredJobs.length === 0 ? (
            <div className="flex flex-col items-center justify-center rounded-xl border border-dashed border-[#E4E4E7] bg-white px-6 py-16 text-center dark:border-[#27272A] dark:bg-[#121215]">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#0A0A0A] text-white dark:bg-[#F4F4F5] dark:text-[#09090B]">
                <SearchX className="h-5 w-5" />
              </div>
              <h2 className="mt-5 font-display text-xl font-bold text-[#0A0A0A] dark:text-white">
                No matching roles found
              </h2>
              <p className="mt-2 max-w-md text-sm leading-relaxed text-[#52525B] dark:text-[#A1A1AA]">
                Try clearing your search query or resetting the track and
                location filters to explore every verified listing.
              </p>
              <button
                type="button"
                onClick={handleReset}
                className="mt-6 inline-flex items-center gap-2 rounded-lg bg-[#0A0A0A] px-5 py-2.5 text-xs font-semibold text-white hover:bg-[#27272A] dark:bg-[#F4F4F5] dark:text-[#09090B] dark:hover:bg-white transition-colors cursor-pointer"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                <span>Reset filters</span>
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {filteredJobs.map((job) => {
                const isExternal = job.applyUrl.startsWith("http");
                return (
                  <article
                    key={job.id}
                    className="group flex flex-col justify-between rounded-xl border border-[#E4E4E7] bg-white p-6 hover:border-[#0A0A0A] dark:border-[#27272A] dark:bg-[#121215] dark:hover:border-[#F4F4F5] transition-all duration-200"
                  >
                    <div>
                      {/* Top Row: Category + Experience */}
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="inline-flex items-center gap-1.5 rounded border border-[#E4E4E7] bg-[#F8F9FA] dark:border-[#27272A] dark:bg-[#09090B] px-2.5 py-0.5 font-mono text-[10.5px] font-semibold uppercase tracking-[0.08em] text-[#0A0A0A] dark:text-[#F4F4F5]">
                          <span className="h-1.5 w-1.5 rounded-full bg-[#C25934]" />
                          {job.category}
                        </span>
                        <span className="inline-flex items-center gap-1 font-mono text-[11px] font-medium uppercase tracking-[0.06em] text-[#52525B] dark:text-[#A1A1AA]">
                          <Briefcase className="h-3 w-3" />
                          {job.experience}
                        </span>
                      </div>

                      {/* Role & Company */}
                      <h2 className="mt-4 font-display text-xl font-bold leading-snug text-[#0A0A0A] dark:text-white">
                        {job.role}
                      </h2>
                      <p className="mt-1 text-sm font-medium text-[#52525B] dark:text-[#A1A1AA]">
                        {job.company}
                      </p>

                      {/* Location & Verification */}
                      <div className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-2.5 rounded-lg border border-[#E4E4E7] bg-[#F8F9FA] dark:border-[#27272A] dark:bg-[#09090B] p-3.5 font-mono text-xs">
                        <div className="flex items-center gap-2 text-[#52525B] dark:text-[#A1A1AA]">
                          <MapPin className="h-3.5 w-3.5 shrink-0" />
                          <span className="truncate">{job.location}</span>
                        </div>
                        <div className="flex items-center gap-2 font-semibold text-[#0A0A0A] dark:text-white">
                          <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-[#C25934]" />
                          <span className="truncate">{job.compensation}</span>
                        </div>
                      </div>
                    </div>

                    {/* Footer Apply CTA */}
                    <div className="mt-6 pt-4 border-t border-[#E4E4E7] dark:border-[#27272A] flex items-center justify-between gap-3">
                      <span className="font-mono text-[10.5px] uppercase tracking-[0.08em] text-[#52525B] dark:text-[#A1A1AA]">
                        DIRECT APPLICATION
                      </span>
                      <a
                        href={job.applyUrl}
                        target={isExternal ? "_blank" : undefined}
                        rel={isExternal ? "noopener noreferrer" : undefined}
                        className="inline-flex items-center gap-1.5 rounded-lg bg-[#0A0A0A] px-4 py-2 text-xs font-semibold text-white hover:bg-[#27272A] dark:bg-[#F4F4F5] dark:text-[#09090B] dark:hover:bg-white transition-colors"
                      >
                        <span>Apply</span>
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </a>
                    </div>
                  </article>
                );
              })}
            </div>
          )}
        </div>
      </section>
    </>
  );
}
