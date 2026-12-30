"use client";

import React, { useMemo, useState } from "react";
import {
  ArrowRight,
  CheckCircle2,
  MapPin,
  RotateCcw,
  Search,
  SearchX,
  Wallet,
  X,
} from "lucide-react";
import { ROLE_CATEGORIES, type RoleCategory, type RoleListing } from "@/types/roles";

const CATEGORY_FILTERS: readonly ("All" | RoleCategory)[] = [
  "All",
  ...ROLE_CATEGORIES,
];

const LOCATION_FILTERS = [
  "All",
  "Remote",
  "Bengaluru",
  "Mumbai",
  "Delhi NCR",
] as const;

export type LocationFilterOption = (typeof LOCATION_FILTERS)[number];

interface RolesBoardProps {
  initialRoles: RoleListing[];
  initialCategory?: "All" | RoleCategory;
  initialLocation?: LocationFilterOption;
  initialQuery?: string;
}

function formatVerifiedDate(isoDate: string): string {
  const parts = isoDate.split("-").map(Number);
  if (parts.length !== 3 || parts.some((n) => Number.isNaN(n))) {
    return isoDate;
  }
  const [year, month, day] = parts;
  const date = new Date(Date.UTC(year, month - 1, day));
  return date.toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    timeZone: "UTC",
  });
}

function matchesLocationFilter(
  roleLocation: string,
  filter: LocationFilterOption
): boolean {
  if (filter === "All") return true;
  const loc = roleLocation.toLowerCase();

  if (filter === "Remote") {
    return loc.includes("remote");
  }
  if (filter === "Bengaluru") {
    return (
      loc.includes("bengaluru") ||
      loc.includes("bangalore") ||
      loc.includes("blr")
    );
  }
  if (filter === "Mumbai") {
    return loc.includes("mumbai") || loc.includes("bom");
  }
  if (filter === "Delhi NCR") {
    return (
      loc.includes("delhi") ||
      loc.includes("gurugram") ||
      loc.includes("gurgaon") ||
      loc.includes("noida") ||
      loc.includes("ncr")
    );
  }
  return true;
}

export function RolesBoard({
  initialRoles,
  initialCategory = "All",
  initialLocation = "All",
  initialQuery = "",
}: RolesBoardProps) {
  const [selectedCategory, setSelectedCategory] = useState<
    "All" | RoleCategory
  >(initialCategory);
  const [selectedLocation, setSelectedLocation] =
    useState<LocationFilterOption>(initialLocation);
  const [searchQuery, setSearchQuery] = useState<string>(initialQuery);

  const filteredRoles = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();

    return initialRoles.filter((role) => {
      if (selectedCategory !== "All" && role.category !== selectedCategory) {
        return false;
      }

      if (!matchesLocationFilter(role.location, selectedLocation)) {
        return false;
      }

      if (q) {
        const haystack = [role.company, role.roleTitle, role.whyHighSignal]
          .join(" ")
          .toLowerCase();
        if (!haystack.includes(q)) return false;
      }

      return true;
    });
  }, [initialRoles, selectedCategory, selectedLocation, searchQuery]);

  const hasActiveFilters =
    selectedCategory !== "All" ||
    selectedLocation !== "All" ||
    searchQuery.trim().length > 0;

  const handleResetFilters = () => {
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
                <span>01 / VERIFIED OPPORTUNITIES</span>
              </div>

              <h1 className="mt-3 font-display text-3xl sm:text-5xl font-bold leading-[1.05] tracking-[-0.035em] text-[#0A0A0A] dark:text-white">
                Find opportunities worth exploring.
              </h1>

              <p className="mt-4 text-base sm:text-[17px] leading-[1.68] text-[#52525B] dark:text-[#A1A1AA]">
                Curated early-career startup mandates verified within the last
                30 days—zero aggregator noise, direct application links.
              </p>
            </div>

            <div className="inline-flex items-center gap-2 self-start md:self-auto rounded-lg border border-[#E4E4E7] bg-white px-3.5 py-2 font-mono text-[11px] font-semibold uppercase tracking-[0.08em] text-[#0A0A0A] dark:border-[#27272A] dark:bg-[#121215] dark:text-[#F4F4F5]">
              <span className="h-1.5 w-1.5 rounded-full bg-[#C25934]" />
              <span>
                {filteredRoles.length}{" "}
                {filteredRoles.length === 1 ? "LIVE ROLE" : "LIVE ROLES"}
              </span>
            </div>
          </div>

          {/* LIVE SEARCH INPUT */}
          <div className="mt-8">
            <div className="relative flex items-center">
              <Search className="pointer-events-none absolute left-4 h-4 w-4 text-[#52525B] dark:text-[#A1A1AA]" />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search by company, role title, or operator takeaway..."
                aria-label="Search verified roles by company, role title, or operator takeaway"
                className="w-full rounded-xl border border-[#E4E4E7] bg-white py-3.5 pl-11 pr-11 text-sm text-[#0A0A0A] placeholder:text-[#52525B]/75 focus:border-[#0A0A0A] focus:outline-none dark:border-[#27272A] dark:bg-[#121215] dark:text-[#F4F4F5] dark:placeholder:text-[#A1A1AA]/75 dark:focus:border-[#F4F4F5] transition-colors"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery("")}
                  aria-label="Clear search query"
                  className="absolute right-2.5 inline-flex h-8 w-8 items-center justify-center rounded-lg border border-[#E4E4E7] bg-[#F8F9FA] text-[#52525B] hover:border-[#0A0A0A] hover:text-[#0A0A0A] dark:border-[#27272A] dark:bg-[#09090B] dark:text-[#A1A1AA] dark:hover:border-[#F4F4F5] dark:hover:text-white transition-colors cursor-pointer"
                >
                  <X className="h-4 w-4" />
                </button>
              )}
            </div>
          </div>

          {/* FILTER PILLS: CATEGORY & LOCATION/MODE */}
          <div className="mt-6 space-y-4">
            {/* Category Filter Row */}
            <div className="flex flex-wrap items-center gap-2">
              <span className="font-mono text-[10.5px] font-semibold uppercase tracking-[0.12em] text-[#52525B] dark:text-[#A1A1AA] mr-1">
                Category
              </span>
              {CATEGORY_FILTERS.map((cat) => {
                const isActive = selectedCategory === cat;
                return (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setSelectedCategory(cat)}
                    aria-pressed={isActive}
                    className={`rounded-lg border px-3.5 py-1.5 font-mono text-[11px] font-semibold uppercase tracking-[0.06em] transition-all cursor-pointer ${
                      isActive
                        ? "border-[#0A0A0A] bg-[#0A0A0A] text-white dark:border-[#F4F4F5] dark:bg-[#F4F4F5] dark:text-[#09090B]"
                        : "border-[#E4E4E7] bg-white text-[#52525B] hover:border-[#0A0A0A] hover:text-[#0A0A0A] dark:border-[#27272A] dark:bg-[#121215] dark:text-[#A1A1AA] dark:hover:border-[#F4F4F5] dark:hover:text-[#F4F4F5]"
                    }`}
                  >
                    {cat}
                  </button>
                );
              })}
            </div>

            {/* Location / Mode Filter Row */}
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex flex-wrap items-center gap-2">
                <span className="font-mono text-[10.5px] font-semibold uppercase tracking-[0.12em] text-[#52525B] dark:text-[#A1A1AA] mr-1">
                  Location
                </span>
                {LOCATION_FILTERS.map((loc) => {
                  const isActive = selectedLocation === loc;
                  return (
                    <button
                      key={loc}
                      type="button"
                      onClick={() => setSelectedLocation(loc)}
                      aria-pressed={isActive}
                      className={`rounded-lg border px-3.5 py-1.5 font-mono text-[11px] font-semibold uppercase tracking-[0.06em] transition-all cursor-pointer ${
                        isActive
                          ? "border-[#0A0A0A] bg-[#0A0A0A] text-white dark:border-[#F4F4F5] dark:bg-[#F4F4F5] dark:text-[#09090B]"
                          : "border-[#E4E4E7] bg-white text-[#52525B] hover:border-[#0A0A0A] hover:text-[#0A0A0A] dark:border-[#27272A] dark:bg-[#121215] dark:text-[#A1A1AA] dark:hover:border-[#F4F4F5] dark:hover:text-[#F4F4F5]"
                      }`}
                    >
                      {loc}
                    </button>
                  );
                })}
              </div>

              {hasActiveFilters && (
                <button
                  type="button"
                  onClick={handleResetFilters}
                  className="inline-flex items-center gap-1.5 font-mono text-[11px] font-semibold uppercase tracking-[0.08em] text-[#C25934] hover:underline cursor-pointer"
                >
                  <RotateCcw className="h-3 w-3" />
                  <span>Reset filters</span>
                </button>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* VERIFIED ROLES BOARD */}
      <section className="bg-[#F8F9FA] dark:bg-[#09090B] py-12 sm:py-16 min-h-[52vh] transition-colors duration-200">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          {filteredRoles.length === 0 ? (
            <div className="flex flex-col items-center justify-center rounded-xl border border-dashed border-[#E4E4E7] bg-white px-6 py-16 text-center dark:border-[#27272A] dark:bg-[#121215]">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#0A0A0A] text-white dark:bg-[#F4F4F5] dark:text-[#09090B]">
                <SearchX className="h-5 w-5" />
              </div>
              <h2 className="mt-5 font-display text-xl font-bold text-[#0A0A0A] dark:text-white">
                No matching roles found
              </h2>
              <p className="mt-2 max-w-md text-sm leading-relaxed text-[#52525B] dark:text-[#A1A1AA]">
                No verified live roles match your current search or filter
                combination. Try clearing filters to view all active openings.
              </p>
              <button
                type="button"
                onClick={handleResetFilters}
                className="mt-6 inline-flex items-center gap-2 rounded-lg bg-[#0A0A0A] px-5 py-2.5 text-xs font-semibold text-white hover:bg-[#27272A] dark:bg-[#F4F4F5] dark:text-[#09090B] dark:hover:bg-white transition-colors cursor-pointer"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                <span>Reset filters</span>
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-4">
              {filteredRoles.map((role) => (
                <article
                  key={role.id}
                  className="group rounded-xl border border-[#E4E4E7] bg-white p-6 sm:p-7 hover:border-[#0A0A0A] dark:border-[#27272A] dark:bg-[#121215] dark:hover:border-[#F4F4F5] transition-all duration-200"
                >
                  <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
                    {/* Left Content */}
                    <div className="min-w-0 flex-1">
                      {/* Top Meta Row: Company + Stage Pill + Verified Indicator */}
                      <div className="flex flex-wrap items-center justify-between gap-3">
                        <div className="flex flex-wrap items-center gap-2.5">
                          <span className="font-display text-sm font-bold text-[#0A0A0A] dark:text-[#F4F4F5]">
                            {role.company}
                          </span>
                          <span className="rounded border border-[#E4E4E7] bg-[#F8F9FA] dark:border-[#27272A] dark:bg-[#09090B] px-2 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-[0.08em] text-[#52525B] dark:text-[#A1A1AA]">
                            {role.stage}
                          </span>
                        </div>

                        <span className="inline-flex items-center gap-1.5 font-mono text-[11px] font-medium text-[#52525B] dark:text-[#A1A1AA]">
                          <CheckCircle2 className="h-3.5 w-3.5 text-[#C25934]" />
                          <span>
                            Verified • {formatVerifiedDate(role.verifiedDate)}
                          </span>
                        </span>
                      </div>

                      {/* Title + Category Badge */}
                      <div className="mt-3 flex flex-wrap items-center gap-3">
                        <h2 className="font-display text-xl sm:text-2xl font-bold leading-snug text-[#0A0A0A] dark:text-white">
                          {role.roleTitle}
                        </h2>
                        <span className="rounded-md border border-[#E4E4E7] bg-[#F8F9FA] dark:border-[#27272A] dark:bg-[#09090B] px-2.5 py-0.5 font-mono text-[10.5px] font-semibold uppercase tracking-[0.06em] text-[#0A0A0A] dark:text-[#F4F4F5]">
                          {role.category}
                        </span>
                      </div>

                      {/* Prominent 1-Line Operator Takeaway */}
                      <p className="mt-3 text-sm sm:text-[15px] leading-relaxed text-[#0A0A0A] dark:text-[#F4F4F5] border-l-2 border-[#C25934] pl-3.5">
                        {role.whyHighSignal}
                      </p>

                      {/* Bottom Metadata: Location + Optional Comp Range */}
                      <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-2 font-mono text-xs text-[#52525B] dark:text-[#A1A1AA]">
                        <span className="inline-flex items-center gap-1.5">
                          <MapPin className="h-3.5 w-3.5" />
                          <span>{role.location}</span>
                        </span>

                        {role.compRange && (
                          <span className="inline-flex items-center gap-1.5 font-semibold text-[#0A0A0A] dark:text-[#F4F4F5]">
                            <Wallet className="h-3.5 w-3.5 text-[#52525B] dark:text-[#A1A1AA]" />
                            <span>{role.compRange}</span>
                          </span>
                        )}
                      </div>
                    </div>

                    {/* Right CTA: Direct External Apply Link */}
                    <div className="shrink-0 flex items-center lg:pl-4">
                      <a
                        href={role.applyUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-lg bg-[#0A0A0A] px-5 py-3 text-xs font-semibold text-white hover:bg-[#27272A] dark:bg-[#F4F4F5] dark:text-[#09090B] dark:hover:bg-white active:scale-[0.98] transition-all whitespace-nowrap"
                      >
                        <span>Apply</span>
                        <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                      </a>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          )}
        </div>
      </section>
    </>
  );
}
