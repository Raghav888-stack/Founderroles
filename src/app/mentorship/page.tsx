import React from "react";
import type { Metadata } from "next";
import { SiteShell } from "@/components/SiteShell";
import { MentorWaitlistView } from "@/components/mentorship/MentorWaitlistView";

export const metadata: Metadata = {
  title: "Mentorship — FounderRoles.in",
  description:
    "Join the FounderRoles.in Mentor Waitlist to connect with active startup operators across Founder's Office, Chief of Staff, Growth & GTM, Product, and Strategy.",
};

export default function MentorshipPage() {
  return (
    <SiteShell>
      <MentorWaitlistView />
    </SiteShell>
  );
}
