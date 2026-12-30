"use client";

import React, { useEffect, useMemo, useState } from "react";
import {
  ArrowUpDown,
  Bookmark,
  Info,
  RotateCcw,
  SearchX,
  SlidersHorizontal,
  X,
} from "lucide-react";
import {
  ROLE_CATEGORIES,
  type Opportunity,
  type RoleCategory,
} from "@/types/opportunity";
import { SearchBar } from "./SearchBar";
import { CategoryFilter } from "./CategoryFilter";
import {
  FilterPanel,
  INITIAL_FILTERS_STATE,
  type OpportunityFiltersState,
} from "./FilterPanel";
import { OpportunityCard } from "./OpportunityCard";
import { Pagination } from "./Pagination";
import { VerificationLegend } from "./VerificationBadge";

type SortOption = "newest" | "deadline";

const PAGE_SIZE = 6;
const SAVED_STORAGE_KEY = "founderroles_saved_opportunities_v1";

interface OpportunitiesDirectoryProps {
  opportunities: Opportunity[];
  initialCategory?: RoleCategory | null;
}

export function OpportunitiesDirectory({
  opportunities,
  initialCategory = null,
}: OpportunitiesDirectoryProps) {
  const [searchQuery, setSearchQuery] = useState("");
  const [filters, setFilters] = useState<OpportunityFiltersState>(() => ({
    ...INITIAL_FILTERS_STATE,
    categories: initialCategory ? [initialCategory] : [],
  }));
  const [sortBy, setSortBy] = useState<SortOption>("newest");
  const [savedOnly, setSavedOnly] = useState(false);
  const [savedIds, setSavedIds] = useState<string[]>([]);
  const [currentPage, setCurrentPage] = useState(1);
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);

  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(SAVED_STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed)) setSavedIds(parsed);
      }
    } catch {
      // ignore
    }
  }, []);

  const handleToggleSave = (id: string) => {
    setSavedIds((prev) => {
      const next = prev.includes(id)
        ? prev.filter((item) => item !== id)
        : [...prev, id];
      try {
        window.localStorage.setItem(SAVED_STORAGE_KEY, JSON.stringify(next));
      } catch {
        // ignore
      }
      return next;
    });
  };

  const countsByCategory = useMemo(() => {
    const counts = {} as Record<RoleCategory, number>;
    for (const cat of ROLE_CATEGORIES) {
      counts[cat] = 0;
    }
    for (const opp of opportunities) {
      counts[opp.category] = (counts[opp.category] ?? 0) + 1;
    }
    return counts;
  }, [opportunities]);

  const activeFilterCount = useMemo(() => {
    return (
      filters.categories.length +
      filters.employmentTypes.length +
      filters.workModes.length +
      filters.locations.length +
      filters.experiences.length +
      filters.compensations.length +
      (filters.hideExpired ? 1 : 0)
    );
  }, [filters]);

  const filteredOpportunities = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();

    const matched = opportunities.filter((opp) => {
      if (savedOnly && !savedIds.includes(opp.id)) return false;
      if (filters.hideExpired && opp.verificationStatus === "expired")
        return false;
      if (
        filters.categories.length > 0 &&
        !filters.categories.includes(opp.category)
      )
        return false;
      if (
        filters.employmentTypes.length > 0 &&
        !filters.employmentTypes.includes(opp.employmentType)
      )
        return false;
      if (
        filters.workModes.length > 0 &&
        !filters.workModes.includes(opp.workMode)
      )
        return false;
      if (
        filters.locations.length > 0 &&
        !filters.locations.includes(opp.locationBucket)
      )
        return false;
      if (
        filters.experiences.length > 0 &&
        !filters.experiences.includes(opp.experience)
      )
        return false;
      if (
        filters.compensations.length > 0 &&
        !filters.compensations.includes(opp.compensationType)
      )
        return false;

      if (q) {
        const haystack = [
          opp.title,
          opp.company.name,
          opp.company.sector,
          opp.category,
          opp.location,
          opp.workMode,
          opp.employmentType,
          opp.summary,
          ...opp.skills,
          ...opp.keywords,
        ]
          .join(" ")
          .toLowerCase();
        if (!haystack.includes(q)) return false;
      }

      return true;
    });

    return [...matched].sort((a, b) => {
      if (sortBy === "newest") {
        return new Date(b.postedAt).getTime() - new Date(a.postedAt).getTime();
      }
      const aExpired = a.verificationStatus === "expired";
      const bExpired = b.verificationStatus === "expired";
      if (aExpired !== bExpired) return aExpired ? 1 : -1;
      return new Date(a.deadline).getTime() - new Date(b.deadline).getTime();
    });
  }, [opportunities, searchQuery, filters, sortBy, savedOnly, savedIds]);

  useEffect(() => {
    setCurrentPage(1);
  }, [searchQuery, filters, sortBy, savedOnly]);

  const totalPages = Math.max(
    1,
    Math.ceil(filteredOpportunities.length / PAGE_SIZE)
  );
  const paginatedOpportunities = useMemo(() => {
    const start = (currentPage - 1) * PAGE_SIZE;
    return filteredOpportunities.slice(start, start + PAGE_SIZE);
  }, [filteredOpportunities, currentPage]);

  const handleResetAll = () => {
    setSearchQuery("");
    setFilters(INITIAL_FILTERS_STATE);
    setSavedOnly(false);
    setCurrentPage(1);
  };

  const handlePageChange = (page: number) => {
    setCurrentPage(page);
    const listTop = document.getElementById("opportunities-results-top");
    if (listTop) {
      listTop.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  const handleToggleCategory = (cat: RoleCategory) => {
    setFilters((prev) => ({
      ...prev,
      categories: prev.categories.includes(cat)
        ? prev.categories.filter((c) => c !== cat)
        : [...prev.categories, cat],
    }));
  };

  const activeChips: { label: string; onRemove: () => void }[] = [
    ...filters.categories.map((val) => ({
      label: val,
      onRemove: () =>
        setFilters((p) => ({
          ...p,
          categories: p.categories.filter((x) => x !== val),
        })),
    })),
    ...filters.employmentTypes.map((val) => ({
      label: val,
      onRemove: () =>
        setFilters((p) => ({
          ...p,
          employmentTypes: p.employmentTypes.filter((x) => x !== val),
        })),
    })),
    ...filters.workModes.map((val) => ({
      label: val,
      onRemove: () =>
        setFilters((p) => ({
          ...p,
          workModes: p.workModes.filter((x) => x !== val),
        })),
    })),
    ...filters.locations.map((val) => ({
      label: val,
      onRemove: () =>
        setFilters((p) => ({
          ...p,
          locations: p.locations.filter((x) => x !== val),
        })),
    })),
    ...filters.experiences.map((val) => ({
      label: `Exp: ${val}`,
      onRemove: () =>
        setFilters((p) => ({
          ...p,
          experiences: p.experiences.filter((x) => x !== val),
        })),
    })),
    ...filters.compensations.map((val) => ({
      label: val,
      onRemove: () =>
        setFilters((p) => ({
          ...p,
          compensations: p.compensations.filter((x) => x !== val),
        })),
    })),
    ...(filters.hideExpired
      ? [
          {
            label: "Active only",
            onRemove: () => setFilters((p) => ({ ...p, hideExpired: false })),
          },
        ]
      : []),
  ];

  return (
    <>
      {/* ARCHITECTURAL HERO HEADER */}
      <section className="relative overflow-hidden bg-[#F8F9FA] dark:bg-[#09090B] bg-dossier-dots pt-14 pb-12 sm:pt-18 sm:pb-14 border-b border-[#E4E4E7] dark:border-[#27272A]">
        <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,rgba(248,249,250,0.85)_0%,rgba(248,249,250,0.7)_50%,rgba(248,249,250,0.92)_100%)] dark:bg-[linear-gradient(180deg,rgba(9,9,11,0.85)_0%,rgba(9,9,11,0.7)_50%,rgba(9,9,11,0.92)_100%)]" />

        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <p className="inline-flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-[0.14em] text-[#C25934]">
              <span className="h-1.5 w-1.5 rounded-full bg-[#C25934]" />
              <span>01 / OPPORTUNITIES</span>
            </p>
            <h1 className="mt-3 font-display text-3xl sm:text-5xl font-bold leading-[1.06] tracking-[-0.035em] text-[#0A0A0A] dark:text-white">
              Find opportunities worth exploring.
            </h1>
            <p className="mt-4 text-base sm:text-[17px] leading-relaxed text-[#52525B] dark:text-[#A1A1AA] max-w-2xl">
              Discover roles beyond conventional career paths. Find your place
              in the startup ecosystem.
            </p>
          </div>

          <div className="mt-8 max-w-4xl">
            <SearchBar
              value={searchQuery}
              onChange={setSearchQuery}
              totalMatches={filteredOpportunities.length}
            />
          </div>

          <div className="mt-7">
            <VerificationLegend />
          </div>
        </div>
      </section>

      {/* MAIN DIRECTORY CANVAS */}
      <section
        id="opportunities-results-top"
        className="bg-[#F8F9FA] dark:bg-[#09090B] py-10 sm:py-14 text-[#0A0A0A] dark:text-[#F4F4F5] min-h-[60vh]"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {/* Transparent Demo Data Notice */}
          <div className="mb-6 flex items-start gap-3 rounded-xl border border-[#E4E4E7] bg-white dark:border-[#27272A] dark:bg-[#121215] px-4 py-3.5">
            <Info className="h-4 w-4 shrink-0 text-[#C25934] mt-0.5" />
            <p className="text-xs sm:text-[13px] leading-relaxed text-[#52525B] dark:text-[#A1A1AA]">
              <strong className="font-semibold text-[#0A0A0A] dark:text-white">
                Development Demo Listings:
              </strong>{" "}
              All opportunities currently shown are clearly labelled sample
              listings to preview FounderRoles&apos; discovery and verification
              experience. No sample listing is represented as Verified—the{" "}
              <span className="font-semibold text-[#0A0A0A] dark:text-white">
                Verified
              </span>{" "}
              status is reserved exclusively for real roles checked through our
              verification workflow.
            </p>
          </div>

          {/* Role Category Filter */}
          <div className="mb-7">
            <CategoryFilter
              selectedCategories={filters.categories}
              onToggleCategory={handleToggleCategory}
              onClearCategories={() =>
                setFilters((prev) => ({ ...prev, categories: [] }))
              }
              countsByCategory={countsByCategory}
              totalCount={opportunities.length}
            />
          </div>

          {/* Sidebar + Results */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-3">
              <FilterPanel
                filters={filters}
                onChange={setFilters}
                onReset={handleResetAll}
                activeCount={activeFilterCount}
                mobileOpen={mobileFiltersOpen}
                onCloseMobile={() => setMobileFiltersOpen(false)}
              />
            </div>

            <div className="lg:col-span-9">
              {/* Results Toolbar */}
              <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-[#E4E4E7] bg-white px-4 py-3.5 dark:border-[#27272A] dark:bg-[#121215]">
                <div className="flex items-center gap-3">
                  <button
                    type="button"
                    onClick={() => setMobileFiltersOpen(true)}
                    className="inline-flex lg:hidden items-center gap-2 rounded-lg border border-[#E4E4E7] bg-[#F8F9FA] px-3.5 py-2 text-xs font-semibold text-[#0A0A0A] dark:border-[#27272A] dark:bg-[#09090B] dark:text-[#F4F4F5] cursor-pointer"
                  >
                    <SlidersHorizontal className="h-3.5 w-3.5 text-[#C25934]" />
                    <span>Filters</span>
                    {activeFilterCount > 0 && (
                      <span className="inline-flex h-4 min-w-4 items-center justify-center rounded-full bg-[#0A0A0A] px-1 font-mono text-[10px] font-bold text-white dark:bg-[#F4F4F5] dark:text-[#09090B]">
                        {activeFilterCount}
                      </span>
                    )}
                  </button>

                  <p className="font-mono text-xs text-[#52525B] dark:text-[#A1A1AA]">
                    <strong className="font-semibold text-[#0A0A0A] dark:text-white">
                      {filteredOpportunities.length}
                    </strong>{" "}
                    demo{" "}
                    {filteredOpportunities.length === 1
                      ? "opportunity"
                      : "opportunities"}{" "}
                    found
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-2.5">
                  <button
                    type="button"
                    onClick={() => setSavedOnly((prev) => !prev)}
                    className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-2 text-xs font-semibold transition-colors cursor-pointer ${
                      savedOnly
                        ? "border-[#0A0A0A] bg-[#0A0A0A] text-white dark:border-[#F4F4F5] dark:bg-[#F4F4F5] dark:text-[#09090B]"
                        : "border-[#E4E4E7] bg-[#F8F9FA] text-[#0A0A0A] hover:border-[#0A0A0A] dark:border-[#27272A] dark:bg-[#09090B] dark:text-[#F4F4F5] dark:hover:border-[#F4F4F5]"
                    }`}
                  >
                    <Bookmark
                      className={`h-3.5 w-3.5 ${
                        savedOnly ? "fill-current" : ""
                      }`}
                    />
                    <span>Saved ({savedIds.length})</span>
                  </button>

                  <div className="inline-flex items-center gap-1.5 rounded-lg border border-[#E4E4E7] bg-[#F8F9FA] px-3 py-1.5 dark:border-[#27272A] dark:bg-[#09090B]">
                    <ArrowUpDown className="h-3.5 w-3.5 text-[#52525B] dark:text-[#A1A1AA]" />
                    <label htmlFor="sort-opportunities" className="sr-only">
                      Sort opportunities
                    </label>
                    <select
                      id="sort-opportunities"
                      value={sortBy}
                      onChange={(e) => setSortBy(e.target.value as SortOption)}
                      className="bg-transparent text-xs font-semibold text-[#0A0A0A] dark:bg-[#09090B] dark:text-[#F4F4F5] focus:outline-none cursor-pointer pr-1"
                    >
                      <option value="newest">Sort: Newest</option>
                      <option value="deadline">Sort: Deadline (Soonest)</option>
                    </select>
                  </div>
                </div>
              </div>

              {/* Active Chips */}
              {(activeChips.length > 0 || searchQuery.trim() || savedOnly) && (
                <div className="mt-4 flex flex-wrap items-center gap-2">
                  {searchQuery.trim() && (
                    <span className="inline-flex items-center gap-1.5 rounded-md border border-[#0A0A0A] bg-[#0A0A0A] px-2.5 py-1 font-mono text-[11px] font-medium text-white dark:border-[#F4F4F5] dark:bg-[#F4F4F5] dark:text-[#09090B]">
                      Search: &ldquo;{searchQuery.trim()}&rdquo;
                      <button
                        type="button"
                        onClick={() => setSearchQuery("")}
                        aria-label="Remove search query"
                        className="cursor-pointer"
                      >
                        <X className="h-3 w-3" />
                      </button>
                    </span>
                  )}

                  {savedOnly && (
                    <span className="inline-flex items-center gap-1.5 rounded-md border border-[#0A0A0A] bg-[#0A0A0A] px-2.5 py-1 font-mono text-[11px] font-medium text-white dark:border-[#F4F4F5] dark:bg-[#F4F4F5] dark:text-[#09090B]">
                      Saved only
                      <button
                        type="button"
                        onClick={() => setSavedOnly(false)}
                        aria-label="Show all opportunities"
                        className="cursor-pointer"
                      >
                        <X className="h-3 w-3" />
                      </button>
                    </span>
                  )}

                  {activeChips.map((chip) => (
                    <span
                      key={chip.label}
                      className="inline-flex items-center gap-1.5 rounded-md border border-[#E4E4E7] bg-white px-2.5 py-1 font-mono text-[11px] font-medium text-[#0A0A0A] dark:border-[#27272A] dark:bg-[#121215] dark:text-[#F4F4F5]"
                    >
                      {chip.label}
                      <button
                        type="button"
                        onClick={chip.onRemove}
                        aria-label={`Remove ${chip.label} filter`}
                        className="text-[#52525B] hover:text-[#0A0A0A] dark:text-[#A1A1AA] dark:hover:text-white cursor-pointer"
                      >
                        <X className="h-3 w-3" />
                      </button>
                    </span>
                  ))}

                  <button
                    type="button"
                    onClick={handleResetAll}
                    className="inline-flex items-center gap-1 px-2 py-1 font-mono text-[11px] font-semibold uppercase tracking-[0.06em] text-[#C25934] hover:underline cursor-pointer"
                  >
                    <RotateCcw className="h-3 w-3" />
                    Reset all
                  </button>
                </div>
              )}

              {/* Grid or Empty State */}
              {paginatedOpportunities.length === 0 ? (
                <div className="mt-6 flex flex-col items-center justify-center rounded-xl border border-dashed border-[#E4E4E7] bg-white px-6 py-16 text-center dark:border-[#27272A] dark:bg-[#121215]">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#0A0A0A] text-white dark:bg-[#F4F4F5] dark:text-[#09090B]">
                    <SearchX className="h-5 w-5" />
                  </div>
                  <h2 className="mt-5 font-display text-xl font-bold text-[#0A0A0A] dark:text-white">
                    No matching opportunities found
                  </h2>
                  <p className="mt-2 max-w-md text-sm leading-relaxed text-[#52525B] dark:text-[#A1A1AA]">
                    {savedOnly && savedIds.length === 0
                      ? "You haven't bookmarked any roles yet. Tap the bookmark icon on any listing to save it here."
                      : "Try broadening your search keywords or clearing a few active filters to explore more startup roles."}
                  </p>
                  <button
                    type="button"
                    onClick={handleResetAll}
                    className="mt-6 inline-flex items-center gap-2 rounded-lg bg-[#0A0A0A] px-5 py-2.5 text-xs font-semibold text-white hover:bg-[#27272A] dark:bg-[#F4F4F5] dark:text-[#09090B] dark:hover:bg-white transition-colors cursor-pointer"
                  >
                    <RotateCcw className="h-3.5 w-3.5" />
                    <span>Reset filters &amp; show all roles</span>
                  </button>
                </div>
              ) : (
                <>
                  <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-4">
                    {paginatedOpportunities.map((opp) => (
                      <OpportunityCard
                        key={opp.id}
                        opportunity={opp}
                        isSaved={savedIds.includes(opp.id)}
                        onToggleSave={handleToggleSave}
                      />
                    ))}
                  </div>

                  <Pagination
                    currentPage={currentPage}
                    totalPages={totalPages}
                    totalItems={filteredOpportunities.length}
                    pageSize={PAGE_SIZE}
                    onPageChange={handlePageChange}
                  />
                </>
              )}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
