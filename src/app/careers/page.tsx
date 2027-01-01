import React from "react";
import type { Metadata } from "next";
import { SiteShell } from "@/components/SiteShell";
import { CareersView } from "@/components/careers/CareersView";

export const metadata: Metadata = {
  title: "Careers — Campus Ambassador Hiring · FounderRoles.in",
  description:
    "Join the FounderRoles.in team. We are hiring Campus Ambassadors across India to lead startup operator chapters, teardown rooms, and curated role drops on campus.",
};

export default function CareersPage() {
  return (
    <SiteShell>
      <CareersView />
    </SiteShell>
  );
}
