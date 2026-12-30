import React from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { SiteShell } from "@/components/SiteShell";
import { MentorProfileView } from "@/components/mentorship/MentorProfileView";
import {
  getAllMentors,
  getMentorBySlug,
  getRelatedMentors,
} from "@/data/mentors";
import { getAllCareerPaths } from "@/data/career-paths";

interface MentorProfilePageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return getAllMentors().map((m) => ({
    slug: m.slug,
  }));
}

export async function generateMetadata({
  params,
}: MentorProfilePageProps): Promise<Metadata> {
  const { slug } = await params;
  const mentor = getMentorBySlug(slug);

  if (!mentor) {
    return {
      title: "Mentor Not Found — FounderRoles.in",
    };
  }

  return {
    title: `${mentor.fullName} — Mentorship · FounderRoles.in`,
    description: mentor.shortBio,
  };
}

export default async function MentorProfilePage({
  params,
}: MentorProfilePageProps) {
  const { slug } = await params;
  const mentor = getMentorBySlug(slug);

  if (!mentor) {
    notFound();
  }

  const relatedMentors = getRelatedMentors(mentor, 3);
  const matchingPath = getAllCareerPaths().find(
    (p) => p.category === mentor.careerCategory
  );

  return (
    <SiteShell>
      <MentorProfileView
        mentor={mentor}
        relatedMentors={relatedMentors}
        careerPathSlug={matchingPath?.slug}
      />
    </SiteShell>
  );
}
