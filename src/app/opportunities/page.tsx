import React from "react";
import type { Metadata } from "next";
import jobsData from "@/data/jobs.json";
import { SiteShell } from "@/components/SiteShell";
import { RolesBoard } from "@/components/opportunities/RolesBoard";
import type { SimpleJob } from "@/types/opportunity";

export const metadata: Metadata = {
  title: "Opportunities — FounderRoles.in",
  description:
    "Discover curated early-career startup opportunities across Founder's Office, Growth & GTM, Strategy & Ops, and Chief of Staff tracks.",
};

interface OpportunitiesPageProps {
  searchParams: Promise<{
    category?: string;
    location?: string;
    q?: string;
  }>;
}

const jobs: SimpleJob[] = jobsData;

const CATEGORY_ALIASES: Record<string, string> = {
  "founder's office": "Founder's Office",
  "founders office": "Founder's Office",
  "founding generalist": "Founder's Office",
  "growth & gtm": "Growth & GTM",
  "gtm / growth": "Growth & GTM",
  "business development": "Growth & GTM",
  "strategy & ops": "Strategy & Ops",
  "strategy & operations": "Strategy & Ops",
  "chief of staff": "Chief of Staff",
};

const VALID_LOCATIONS = ["All", "Bengaluru", "Remote", "Hyderabad"] as const;

export default async function OpportunitiesPage({
  searchParams,
}: OpportunitiesPageProps) {
  const params = await searchParams;
  const rawCat = params?.category?.trim() ?? "";
  const validCategories = new Set(jobs.map((j) => j.category));
  const aliasMatch = CATEGORY_ALIASES[rawCat.toLowerCase()];
  const resolvedCategory = validCategories.has(rawCat)
    ? rawCat
    : aliasMatch && validCategories.has(aliasMatch)
      ? aliasMatch
      : "All";

  const rawLoc = params?.location?.trim() ?? "";
  const matchedLoc =
    VALID_LOCATIONS.find(
      (loc) => loc.toLowerCase() === rawLoc.toLowerCase()
    ) ?? "All";

  const initialQuery = params?.q?.trim() ?? "";

  return (
    <SiteShell>
      <RolesBoard
        initialJobs={jobs}
        initialCategory={resolvedCategory}
        initialLocation={matchedLoc}
        initialQuery={initialQuery}
      />
    </SiteShell>
  );
}
