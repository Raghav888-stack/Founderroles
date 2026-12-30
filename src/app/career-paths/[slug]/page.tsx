import React from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { SiteShell } from "@/components/SiteShell";
import { CareerPathDetailView } from "@/components/career-paths/CareerPathDetailView";
import {
  getAllCareerPaths,
  getCareerPathBySlug,
} from "@/data/career-paths";
import { getAllOpportunities } from "@/data/opportunities";

interface CareerPathPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return getAllCareerPaths().map((path) => ({
    slug: path.slug,
  }));
}

export async function generateMetadata({
  params,
}: CareerPathPageProps): Promise<Metadata> {
  const { slug } = await params;
  const careerPath = getCareerPathBySlug(slug);

  if (!careerPath) {
    return {
      title: "Career Path Not Found — FounderRoles.in",
    };
  }

  return {
    title: `${careerPath.title} Career Guide — FounderRoles.in`,
    description: careerPath.shortDescription,
  };
}

export default async function CareerPathDetailPage({
  params,
}: CareerPathPageProps) {
  const { slug } = await params;
  const careerPath = getCareerPathBySlug(slug);

  if (!careerPath) {
    notFound();
  }

  const allOpportunities = getAllOpportunities();
  const relatedOpportunities = allOpportunities.filter(
    (opp) => opp.category === careerPath.category
  );
  const otherPaths = getAllCareerPaths().filter(
    (p) => p.slug !== careerPath.slug
  );

  return (
    <SiteShell>
      <CareerPathDetailView
        careerPath={careerPath}
        relatedOpportunities={relatedOpportunities}
        otherPaths={otherPaths}
      />
    </SiteShell>
  );
}
