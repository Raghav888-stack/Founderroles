"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  ArrowUpRight,
  Briefcase,
  CheckCircle2,
  MapPin,
  Search,
  SlidersHorizontal,
} from "lucide-react";
import jobsData from "@/data/jobs.json";
import type { SimpleJob } from "@/components/RolesBoard";

const ALL_VERIFIED_JOBS: SimpleJob[] = jobsData;

const LOCATION_OPTIONS = [
  "All Locations",
  "Bengaluru",
  "Remote",
  "Hyderabad",
] as const;

export function DossierOpportunities() {
  const router = useRouter();
  const [query, setQuery] = useState("");
  const [location, setLocation] =
    useState<(typeof LOCATION_OPTIONS)[number]>("All Locations");
  const [role, setRole] = useState<string>("All Roles");

  const roleOptions = useMemo(() => {
    const uniqueCategories = Array.from(
      new Set(ALL_VERIFIED_JOBS.map((job) => job.category))
    );
    return ["All Roles", ...uniqueCategories];
  }, []);

  const filteredJobs = useMemo(() => {
    const q = query.trim().toLowerCase();
    return ALL_VERIFIED_JOBS.filter((job) => {
      if (
        location !== "All Locations" &&
        !job.location.toLowerCase().includes(location.toLowerCase())
      ) {
        return false;
      }
      if (role !== "All Roles" && job.category !== role) {
        return false;
      }
      if (q) {
        const text = [
          job.role,
          job.company,
          job.category,
          job.location,
          job.experience,
          job.compensation,
        ]
          .join(" ")
          .toLowerCase();
        if (!text.includes(q)) return false;
      }
      return true;
    });
  }, [query, location, role]);

  const previewJobs = useMemo(() => {
    // Show up to 4 curated verified roles; when unfiltered, showcase a balanced mix of tracks
    if (!query.trim() && location === "All Locations" && role === "All Roles") {
      const featuredIds = ["job-001", "job-003", "job-008", "job-007"];
      const featured = featuredIds
        .map((id) => ALL_VERIFIED_JOBS.find((j) => j.id === id))
        .filter((j): j is SimpleJob => Boolean(j));
      return featured.length > 0 ? featured : ALL_VERIFIED_JOBS.slice(0, 4);
    }
    return filteredJobs.slice(0, 4);
  }, [filteredJobs, query, location, role]);

  const buildOpportunitiesHref = () => {
    const params = new URLSearchParams();
    if (role !== "All Roles") params.set("category", role);
    if (location !== "All Locations") params.set("location", location);
    if (query.trim()) params.set("q", query.trim());
    const qs = params.toString();
    return qs ? `/opportunities?${qs}` : "/opportunities";
  };

  const handleExploreSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    router.push(buildOpportunitiesHref());
  };

  const hasFilters =
    Boolean(query.trim()) ||
    location !== "All Locations" ||
    role !== "All Roles";

  return (
    <section
      id="opportunities-preview"
      className="bg-[#F8F9FA] dark:bg-[#09090B] py-20 sm:py-28 border-b border-[#E4E4E7] dark:border-[#27272A] transition-colors duration-200"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <p className="font-mono text-xs font-semibold uppercase tracking-[0.14em] text-[#C25934]">
              01 / OPPORTUNITIES
            </p>
            <h2 className="mt-3 font-display text-3xl sm:text-4xl lg:text-[44px] font-bold leading-[1.08] tracking-[-0.035em] text-[#0A0A0A] dark:text-white">
              Find your next opportunity.
            </h2>
          </div>

          <Link
            href="/opportunities"
            className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold uppercase tracking-[0.08em] text-[#0A0A0A] dark:text-[#F4F4F5] hover:text-[#C25934] transition-colors"
          >
            <span>VIEW ALL {ALL_VERIFIED_JOBS.length} VERIFIED ROLES</span>
            <ArrowUpRight className="h-3.5 w-3.5" />
          </Link>
        </div>

        {/* Interactive Wellfound / Naukri-Style Clean Search Bar */}
        <form
          onSubmit={handleExploreSubmit}
          className="mt-9 grid grid-cols-1 lg:grid-cols-12 rounded-xl border border-[#E4E4E7] bg-white dark:border-[#27272A] dark:bg-[#121215] divide-y lg:divide-y-0 lg:divide-x divide-[#E4E4E7] dark:divide-[#27272A] overflow-hidden focus-within:border-[#0A0A0A] dark:focus-within:border-[#F4F4F5] transition-colors"
        >
          {/* Search Input */}
          <div className="lg:col-span-5 flex items-center gap-3 px-4 py-3.5">
            <Search className="h-4 w-4 shrink-0 text-[#52525B] dark:text-[#A1A1AA]" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search role, company, or location..."
              aria-label="Search role, company, or location"
              className="w-full bg-transparent text-sm text-[#0A0A0A] placeholder:text-[#52525B]/75 dark:text-[#F4F4F5] dark:placeholder:text-[#A1A1AA]/75 focus:outline-none"
            />
          </div>

          {/* Location Dropdown */}
          <div className="lg:col-span-2 flex items-center gap-2.5 px-4 py-3.5">
            <MapPin className="h-4 w-4 shrink-0 text-[#52525B] dark:text-[#A1A1AA]" />
            <label htmlFor="dossier-location" className="sr-only">
              Location
            </label>
            <select
              id="dossier-location"
              value={location}
              onChange={(e) =>
                setLocation(e.target.value as (typeof LOCATION_OPTIONS)[number])
              }
              className="w-full bg-white dark:bg-[#121215] text-sm font-medium text-[#0A0A0A] dark:text-[#F4F4F5] focus:outline-none cursor-pointer"
            >
              {LOCATION_OPTIONS.map((loc) => (
                <option key={loc} value={loc}>
                  {loc === "All Locations" ? "Location: All" : loc}
                </option>
              ))}
            </select>
          </div>

          {/* Role Dropdown */}
          <div className="lg:col-span-3 flex items-center gap-2.5 px-4 py-3.5">
            <SlidersHorizontal className="h-4 w-4 shrink-0 text-[#52525B] dark:text-[#A1A1AA]" />
            <label htmlFor="dossier-role" className="sr-only">
              Role
            </label>
            <select
              id="dossier-role"
              value={role}
              onChange={(e) => setRole(e.target.value)}
              className="w-full bg-white dark:bg-[#121215] text-sm font-medium text-[#0A0A0A] dark:text-[#F4F4F5] focus:outline-none cursor-pointer"
            >
              {roleOptions.map((r) => (
                <option key={r} value={r}>
                  {r === "All Roles" ? "Role: All Tracks" : r}
                </option>
              ))}
            </select>
          </div>

          {/* Primary Obsidian / Inverted Submit CTA */}
          <div className="lg:col-span-2 p-2 bg-white dark:bg-[#121215] flex items-stretch">
            <button
              type="submit"
              className="w-full inline-flex items-center justify-center gap-1.5 rounded-lg bg-[#0A0A0A] px-4 py-2.5 text-xs font-semibold text-white hover:bg-[#27272A] dark:bg-[#F4F4F5] dark:text-[#09090B] dark:hover:bg-white transition-colors cursor-pointer whitespace-nowrap"
            >
              <span>Explore Roles</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </button>
          </div>
        </form>

        {/* Live Role Drop Preview Header */}
        <div className="mt-8 flex flex-wrap items-center justify-between gap-2">
          <div className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.12em] text-[#52525B] dark:text-[#A1A1AA]">
            <span className="h-1.5 w-1.5 rounded-full bg-[#C25934]" />
            <span>
              VERIFIED LIVE LISTINGS · SHOWING {previewJobs.length} OF{" "}
              {filteredJobs.length} MATCHING ROLES
            </span>
          </div>
          {hasFilters && (
            <button
              type="button"
              onClick={() => {
                setQuery("");
                setLocation("All Locations");
                setRole("All Roles");
              }}
              className="font-mono text-[11px] uppercase tracking-[0.1em] text-[#0A0A0A] dark:text-[#F4F4F5] underline hover:text-[#C25934] cursor-pointer"
            >
              Reset Preview
            </button>
          )}
        </div>

        {/* Live Verified Role Drop Grid */}
        {previewJobs.length === 0 ? (
          <div className="mt-4 rounded-xl border border-dashed border-[#E4E4E7] dark:border-[#27272A] bg-white dark:bg-[#121215] p-10 text-center">
            <p className="font-display text-base font-bold text-[#0A0A0A] dark:text-white">
              No live listings match that filter right now.
            </p>
            <p className="mt-1 text-xs text-[#52525B] dark:text-[#A1A1AA]">
              Explore the complete directory for all {ALL_VERIFIED_JOBS.length}{" "}
              verified opportunities.
            </p>
            <Link
              href="/opportunities"
              className="mt-4 inline-flex items-center gap-1.5 rounded-lg bg-[#0A0A0A] px-4 py-2 text-xs font-semibold text-white hover:bg-[#27272A] dark:bg-[#F4F4F5] dark:text-[#09090B]"
            >
              <span>Open Full Directory</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        ) : (
          <div className="mt-4 grid grid-cols-1 md:grid-cols-2 gap-4">
            {previewJobs.map((job) => (
              <article
                key={job.id}
                className="group flex flex-col justify-between rounded-xl border border-[#E4E4E7] bg-white p-5 sm:p-6 hover:border-[#0A0A0A] dark:border-[#27272A] dark:bg-[#121215] dark:hover:border-[#F4F4F5] transition-all duration-200"
              >
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <Link
                      href={`/opportunities?category=${encodeURIComponent(
                        job.category
                      )}`}
                      className="inline-flex items-center gap-1.5 font-mono text-[10.5px] font-semibold uppercase tracking-[0.1em] text-[#52525B] hover:text-[#C25934] dark:text-[#A1A1AA] dark:hover:text-[#C25934] transition-colors"
                    >
                      <span className="h-1.5 w-1.5 rounded-full bg-[#C25934]" />
                      <span>{job.category}</span>
                    </Link>
                    <span className="font-mono text-[11px] font-medium text-[#0A0A0A] dark:text-[#F4F4F5] rounded border border-[#E4E4E7] bg-[#F8F9FA] dark:border-[#27272A] dark:bg-[#09090B] px-2 py-0.5">
                      {job.location}
                    </span>
                  </div>

                  <h3 className="mt-3.5 font-display text-lg sm:text-[19px] font-bold text-[#0A0A0A] dark:text-white">
                    {job.role}{" "}
                    <span className="font-normal text-[#52525B] dark:text-[#A1A1AA]">
                      @
                    </span>{" "}
                    <span className="font-semibold text-[#52525B] dark:text-[#A1A1AA]">
                      {job.company}
                    </span>
                  </h3>

                  <div className="mt-3.5 flex flex-wrap items-center gap-2">
                    <span className="inline-flex items-center gap-1.5 rounded border border-[#E4E4E7] bg-[#F8F9FA] dark:border-[#27272A] dark:bg-[#09090B] px-2.5 py-0.5 font-mono text-[10.5px] text-[#52525B] dark:text-[#A1A1AA]">
                      <Briefcase className="h-3 w-3" />
                      {job.experience}
                    </span>
                    <span className="inline-flex items-center gap-1.5 rounded border border-[#E4E4E7] bg-[#F8F9FA] dark:border-[#27272A] dark:bg-[#09090B] px-2.5 py-0.5 font-mono text-[10.5px] text-[#0A0A0A] dark:text-[#F4F4F5]">
                      <CheckCircle2 className="h-3 w-3 text-[#C25934]" />
                      {job.compensation}
                    </span>
                  </div>
                </div>

                <div className="mt-5 pt-4 border-t border-[#E4E4E7] dark:border-[#27272A] flex items-center justify-between gap-3">
                  <Link
                    href={`/opportunities?category=${encodeURIComponent(
                      job.category
                    )}`}
                    className="font-mono text-[11px] font-medium uppercase tracking-[0.06em] text-[#52525B] hover:text-[#0A0A0A] dark:text-[#A1A1AA] dark:hover:text-white transition-colors"
                  >
                    More {job.category} →
                  </Link>
                  <a
                    href={job.applyUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 rounded-lg bg-[#0A0A0A] px-3.5 py-2 font-mono text-[11px] font-semibold uppercase tracking-[0.06em] text-white hover:bg-[#27272A] dark:bg-[#F4F4F5] dark:text-[#09090B] dark:hover:bg-white transition-colors"
                  >
                    <span>Apply Direct</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                </div>
              </article>
            ))}
          </div>
        )}

        {/* Bottom CTA to View All Verified Roles */}
        {filteredJobs.length > previewJobs.length && (
          <div className="mt-7 flex justify-center">
            <Link
              href={buildOpportunitiesHref()}
              className="inline-flex items-center gap-2 rounded-lg border border-[#E4E4E7] bg-white px-5 py-3 font-mono text-xs font-semibold uppercase tracking-[0.08em] text-[#0A0A0A] hover:border-[#0A0A0A] dark:border-[#27272A] dark:bg-[#121215] dark:text-[#F4F4F5] dark:hover:border-[#F4F4F5] transition-colors"
            >
              <span>
                View all {filteredJobs.length} matching verified roles
              </span>
              <ArrowUpRight className="h-3.5 w-3.5 text-[#C25934]" />
            </Link>
          </div>
        )}
      </div>
    </section>
  );
}
