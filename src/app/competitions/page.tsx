import React from "react";
import type { Metadata } from "next";
import competitionsData from "@/data/competitions.json";
import { SiteShell } from "@/components/SiteShell";
import {
  CompetitionsBoard,
  type CompetitionItem,
} from "@/components/competitions/CompetitionsBoard";

export const metadata: Metadata = {
  title: "Competitions — FounderRoles.in",
  description:
    "Curated startup case competitions and business challenges for students and early-career builders across India.",
};

const competitions: CompetitionItem[] = competitionsData;

export default function CompetitionsPage() {
  return (
    <SiteShell>
      <CompetitionsBoard competitions={competitions} />
    </SiteShell>
  );
}
