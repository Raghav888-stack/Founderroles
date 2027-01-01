import React from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { SiteShell } from "@/components/SiteShell";
import { CareerPathDetailView } from "@/components/career-paths/CareerPathDetailView";
import {
  getAllCareerPaths,
  getCareerPathBySlug,
} from "@/data/career-paths";
import jobsData from "@/data/jobs.json";
import type { SimpleJob } from "@/components/RolesBoard";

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

const TRACK_TO_JOB_CATEGORY: Record<string, string> = {
  "Founder's Office": "Founder's Office",
  "Chief of Staff": "Founder's Office",
  "Growth & GTM": "Growth & GTM",
  "Business Development": "Growth & GTM",
};

export default async function CareerPathDetailPage({
  params,
}: CareerPathPageProps) {
  const { slug } = await params;
  const careerPath = getCareerPathBySlug(slug);

  if (!careerPath) {
    notFound();
  }

  const allJobs: SimpleJob[] = jobsData;
  const mappedCategory = TRACK_TO_JOB_CATEGORY[careerPath.category];
  const relatedJobs = mappedCategory
    ? allJobs.filter((job) => job.category === mappedCategory).slice(0, 4)
    : [];

  const otherPaths = getAllCareerPaths().filter(
    (p) => p.slug !== careerPath.slug
  );

  return (
    <SiteShell>
      <CareerPathDetailView
        careerPath={careerPath}
        relatedJobs={relatedJobs}
        otherPaths={otherPaths}
      />
    </SiteShell>
  );
}
