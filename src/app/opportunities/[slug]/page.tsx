import React from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import {
  getAllOpportunities,
  getOpportunityBySlug,
  getRelatedOpportunities,
} from "@/data/opportunities";
import { OpportunityDetails } from "@/components/opportunities/OpportunityDetails";
import { OpportunitiesShell } from "@/components/opportunities/OpportunitiesShell";

interface OpportunityDetailPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return getAllOpportunities().map((opp) => ({
    slug: opp.slug,
  }));
}

export async function generateMetadata({
  params,
}: OpportunityDetailPageProps): Promise<Metadata> {
  const { slug } = await params;
  const opportunity = getOpportunityBySlug(slug);

  if (!opportunity) {
    return {
      title: "Opportunity Not Found — FounderRoles.in",
    };
  }

  return {
    title: `${opportunity.title} at ${opportunity.company.name} — FounderRoles.in`,
    description: opportunity.summary,
  };
}

export default async function OpportunityDetailPage({
  params,
}: OpportunityDetailPageProps) {
  const { slug } = await params;
  const opportunity = getOpportunityBySlug(slug);

  if (!opportunity) {
    notFound();
  }

  const similarOpportunities = getRelatedOpportunities(opportunity, 3);

  return (
    <OpportunitiesShell>
      <OpportunityDetails
        opportunity={opportunity}
        similarOpportunities={similarOpportunities}
      />
    </OpportunitiesShell>
  );
}
