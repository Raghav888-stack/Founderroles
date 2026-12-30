import React from "react";
import type { Metadata } from "next";
import { SiteShell } from "@/components/SiteShell";
import { CareerPathsCatalog } from "@/components/career-paths/CareerPathsCatalog";
import { getAllCareerPaths } from "@/data/career-paths";
import { getAllOpportunities } from "@/data/opportunities";
import { ROLE_CATEGORIES, type RoleCategory } from "@/types/opportunity";

export const metadata: Metadata = {
  title: "Career Paths — FounderRoles.in",
  description:
    "Discover where your ambition can take you. Explore Founder's Office, Growth & GTM, Strategy & Operations, Business Development, Product Marketing, and Chief of Staff career tracks.",
};

export default function CareerPathsPage() {
  const paths = getAllCareerPaths();
  const opportunities = getAllOpportunities();

  const counts = {} as Record<RoleCategory, number>;
  for (const cat of ROLE_CATEGORIES) {
    counts[cat] = 0;
  }
  for (const opp of opportunities) {
    counts[opp.category] = (counts[opp.category] ?? 0) + 1;
  }

  return (
    <SiteShell>
      <CareerPathsCatalog
        paths={paths}
        opportunityCountByCategory={counts}
      />
    </SiteShell>
  );
}
