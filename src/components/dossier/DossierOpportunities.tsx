"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowUpRight, MapPin, Search, SlidersHorizontal } from "lucide-react";

interface PreviewRoleDrop {
  id: string;
  slug: string;
  title: string;
  companyLabel: string;
  roleCategory: string;
  locationKey: "Bengaluru" | "Mumbai" | "Delhi" | "Remote";
  locationBadge: string;
  compensation: string;
  experience: string;
  tags: string[];
}

const PREVIEW_ROLE_DROPS: PreviewRoleDrop[] = [
  {
    id: "drop-1",
    slug: "founders-office-associate-kinetix-ai",
    title: "Founder's Office",
    companyLabel: "Series A Fintech (Demo)",
    roleCategory: "Founder's Office",
    locationKey: "Bengaluru",
    locationBadge: "BLR • Hybrid",
    compensation: "₹14–20 LPA",
    experience: "0–2 YRS",
    tags: ["0→1 Execution", "Strategy", "Fintech"],
  },
  {
    id: "drop-2",
    slug: "growth-gtm-intern-velopay-systems",
    title: "Growth & GTM Intern",
    companyLabel: "AI SaaS (Demo)",
    roleCategory: "Growth & GTM",
    locationKey: "Remote",
    locationBadge: "Remote",
    compensation: "₹35k–50k/mo",
    experience: "FRESHER",
    tags: ["Outbound GTM", "PLG", "AI SaaS"],
  },
  {
    id: "drop-3",
    slug: "strategy-operations-analyst-northstar-logistics",
    title: "Strategy & Ops Analyst",
    companyLabel: "Series B Logistics Tech (Demo)",
    roleCategory: "Strategy & Operations",
    locationKey: "Delhi",
    locationBadge: "DEL • Hybrid",
    compensation: "₹12–15 LPA",
    experience: "0–1 YRS",
    tags: ["SQL", "Unit Economics", "BizOps"],
  },
  {
    id: "drop-4",
    slug: "business-development-intern-aether-health",
    title: "Business Development Intern",
    companyLabel: "Series A Digital Health (Demo)",
    roleCategory: "Business Development",
    locationKey: "Mumbai",
    locationBadge: "BOM • On-site",
    compensation: "₹28k/mo + Bonus",
    experience: "FRESHER",
    tags: ["Partnerships", "B2B", "Commercial"],
  },
];

const LOCATION_OPTIONS = [
  "All Locations",
  "Bengaluru",
  "Mumbai",
  "Delhi",
  "Remote",
] as const;

const ROLE_OPTIONS = [
  "All Roles",
  "Founder's Office",
  "Growth & GTM",
  "Strategy & Operations",
  "Product Marketing",
  "Business Development",
  "Chief of Staff",
] as const;

export function DossierOpportunities() {
  const router = useRouter();
  const [query, setQuery] = useState("");
  const [location, setLocation] =
    useState<(typeof LOCATION_OPTIONS)[number]>("All Locations");
  const [role, setRole] = useState<(typeof ROLE_OPTIONS)[number]>("All Roles");

  const filteredDrops = useMemo(() => {
    const q = query.trim().toLowerCase();
    return PREVIEW_ROLE_DROPS.filter((item) => {
      if (location !== "All Locations" && item.locationKey !== location) {
        return false;
      }
      if (role !== "All Roles" && item.roleCategory !== role) {
        return false;
      }
      if (q) {
        const text = [
          item.title,
          item.companyLabel,
          item.roleCategory,
          item.locationBadge,
          ...item.tags,
        ]
          .join(" ")
          .toLowerCase();
        if (!text.includes(q)) return false;
      }
      return true;
    });
  }, [query, location, role]);

  const handleExploreSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const params = new URLSearchParams();
    if (role !== "All Roles") params.set("category", role);
    if (location !== "All Locations") params.set("location", location);
    if (query.trim()) params.set("q", query.trim());
    const qs = params.toString();
    router.push(qs ? `/opportunities?${qs}` : "/opportunities");
  };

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
            <span>VIEW ALL VERIFIED ROLES</span>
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
              placeholder="Search role, skill, or startup..."
              aria-label="Search role, skill, or startup"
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
              onChange={(e) =>
                setRole(e.target.value as (typeof ROLE_OPTIONS)[number])
              }
              className="w-full bg-white dark:bg-[#121215] text-sm font-medium text-[#0A0A0A] dark:text-[#F4F4F5] focus:outline-none cursor-pointer"
            >
              {ROLE_OPTIONS.map((r) => (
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
            <span>ROLE DROP PREVIEW · SAMPLE LISTINGS</span>
          </div>
          {(query || location !== "All Locations" || role !== "All Roles") && (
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

        {/* Live Role Drop Preview Grid */}
        {filteredDrops.length === 0 ? (
          <div className="mt-4 rounded-xl border border-dashed border-[#E4E4E7] dark:border-[#27272A] bg-white dark:bg-[#121215] p-10 text-center">
            <p className="font-display text-base font-bold text-[#0A0A0A] dark:text-white">
              No preview drops match that filter.
            </p>
            <p className="mt-1 text-xs text-[#52525B] dark:text-[#A1A1AA]">
              Explore the complete directory for all 12 sample opportunities.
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
            {filteredDrops.map((drop) => (
              <Link
                key={drop.id}
                href={`/opportunities/${drop.slug}`}
                className="group flex flex-col justify-between rounded-xl border border-[#E4E4E7] bg-white p-5 sm:p-6 hover:border-[#0A0A0A] dark:border-[#27272A] dark:bg-[#121215] dark:hover:border-[#F4F4F5] transition-all duration-200"
              >
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="font-mono text-[10.5px] font-semibold uppercase tracking-[0.1em] text-[#52525B] dark:text-[#A1A1AA]">
                      {drop.experience} · DEMO DROP
                    </span>
                    <span className="font-mono text-[11px] font-medium text-[#0A0A0A] dark:text-[#F4F4F5] rounded border border-[#E4E4E7] bg-[#F8F9FA] dark:border-[#27272A] dark:bg-[#09090B] px-2 py-0.5">
                      {drop.locationBadge}
                    </span>
                  </div>

                  <h3 className="mt-3.5 font-display text-lg sm:text-[19px] font-bold text-[#0A0A0A] dark:text-white group-hover:underline decoration-[#E4E4E7] dark:decoration-[#27272A] underline-offset-4">
                    {drop.title}{" "}
                    <span className="font-normal text-[#52525B] dark:text-[#A1A1AA]">
                      @
                    </span>{" "}
                    <span className="font-medium text-[#52525B] dark:text-[#A1A1AA]">
                      {drop.companyLabel}
                    </span>
                  </h3>

                  <div className="mt-3.5 flex flex-wrap gap-1.5">
                    {drop.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded border border-[#E4E4E7] bg-[#F8F9FA] dark:border-[#27272A] dark:bg-[#09090B] px-2 py-0.5 font-mono text-[10.5px] text-[#52525B] dark:text-[#A1A1AA]"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="mt-5 pt-4 border-t border-[#E4E4E7] dark:border-[#27272A] flex items-center justify-between gap-3">
                  <span className="font-mono text-xs sm:text-[13px] font-semibold text-[#0A0A0A] dark:text-[#F4F4F5]">
                    {drop.compensation}
                  </span>
                  <span className="inline-flex items-center gap-1 font-mono text-xs font-semibold uppercase tracking-[0.06em] text-[#0A0A0A] dark:text-[#F4F4F5] group-hover:text-[#C25934] transition-colors">
                    <span>Apply</span>
                    <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
