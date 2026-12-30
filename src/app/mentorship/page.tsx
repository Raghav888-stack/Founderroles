import React from "react";
import type { Metadata } from "next";
import { SiteShell } from "@/components/SiteShell";
import { MentorDirectory } from "@/components/mentorship/MentorDirectory";
import { getAllMentors } from "@/data/mentors";

export const metadata: Metadata = {
  title: "Mentorship — FounderRoles.in",
  description:
    "Learn from people who are building. Get guidance, practical insights and career direction from experienced professionals and startup operators.",
};

export default function MentorshipPage() {
  const mentors = getAllMentors();

  return (
    <SiteShell>
      <MentorDirectory mentors={mentors} />
    </SiteShell>
  );
}
