import React from "react";
import type { Metadata } from "next";
import { getAllOpportunities } from "@/data/opportunities";
import { ROLE_CATEGORIES, type RoleCategory } from "@/types/opportunity";
import { OpportunitiesDirectory } from "@/components/opportunities/OpportunitiesDirectory";
import { OpportunitiesShell } from "@/components/opportunities/OpportunitiesShell";

export const metadata: Metadata = {
  title: "Opportunities — FounderRoles.in",
  description:
    "Discover startup internships and full-time opportunities beyond conventional career paths. Explore Founder's Office, Growth & GTM, Strategy, Product Marketing, and Chief of Staff roles.",
};

interface OpportunitiesPageProps {
  searchParams: Promise<{ category?: string }>;
}

export default async function OpportunitiesPage({
  searchParams,
}: OpportunitiesPageProps) {
  const resolvedParams = await searchParams;
  const rawCategory = resolvedParams?.category ?? null;
  const validCategory = ROLE_CATEGORIES.includes(rawCategory as RoleCategory)
    ? (rawCategory as RoleCategory)
    : null;

  const opportunities = getAllOpportunities();

  return (
    <OpportunitiesShell>
      <OpportunitiesDirectory
        opportunities={opportunities}
        initialCategory={validCategory}
      />
    </OpportunitiesShell>
  );
}
