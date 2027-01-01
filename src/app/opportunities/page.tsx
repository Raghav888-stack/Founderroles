import React from "react";
import type { Metadata } from "next";
import jobsData from "@/data/jobs.json";
import { SiteShell } from "@/components/SiteShell";
import { RolesBoard, type SimpleJob } from "@/components/RolesBoard";

export const metadata: Metadata = {
  title: "Opportunities — FounderRoles.in",
  description:
    "Discover curated early-career startup opportunities across Founder's Office, Growth & GTM, Strategy & Ops, and Chief of Staff tracks.",
};

interface OpportunitiesPageProps {
  searchParams: Promise<{
    category?: string;
    q?: string;
  }>;
}

const jobs: SimpleJob[] = jobsData;

const CATEGORY_ALIASES: Record<string, string> = {
  "founder's office": "Founder's Office",
  "growth & gtm": "Growth & GTM",
  "gtm / growth": "Growth & GTM",
  "strategy & ops": "Strategy & Ops",
  "strategy & operations": "Strategy & Ops",
  "chief of staff": "Chief of Staff",
};

export default async function OpportunitiesPage({
  searchParams,
}: OpportunitiesPageProps) {
  const params = await searchParams;
  const rawCat = params?.category?.trim() ?? "";
  const validCategories = new Set(jobs.map((j) => j.category));
  const resolvedCategory = validCategories.has(rawCat)
    ? rawCat
    : CATEGORY_ALIASES[rawCat.toLowerCase()] ?? "All";

  const initialQuery = params?.q?.trim() ?? "";

  return (
    <SiteShell>
      <RolesBoard
        initialJobs={jobs}
        initialCategory={resolvedCategory}
        initialQuery={initialQuery}
      />
    </SiteShell>
  );
}
