import React from "react";
import type { Metadata } from "next";
import { fetchRoles } from "@/lib/fetchRoles";
import { ROLE_CATEGORIES, type RoleCategory } from "@/types/roles";
import { SiteShell } from "@/components/SiteShell";
import {
  RolesBoard,
  type LocationFilterOption,
} from "@/components/RolesBoard";

export const metadata: Metadata = {
  title: "Opportunities — FounderRoles.in",
  description:
    "Discover verified early-career startup roles across Founder's Office, Chief of Staff, GTM / Growth, Strategy & Ops, and Founding Generalist tracks.",
};

interface OpportunitiesPageProps {
  searchParams: Promise<{
    category?: string;
    location?: string;
    q?: string;
  }>;
}

const CATEGORY_ALIASES: Record<string, RoleCategory> = {
  "founder's office": "Founder's Office",
  "chief of staff": "Chief of Staff",
  "gtm / growth": "GTM / Growth",
  "growth & gtm": "GTM / Growth",
  "strategy & ops": "Strategy & Ops",
  "strategy & operations": "Strategy & Ops",
  "founding generalist": "Founding Generalist",
};

const VALID_LOCATIONS: readonly LocationFilterOption[] = [
  "All",
  "Remote",
  "Bengaluru",
  "Mumbai",
  "Delhi NCR",
];

function resolveCategoryParam(raw?: string): "All" | RoleCategory {
  if (!raw) return "All";
  const trimmed = raw.trim();
  if ((ROLE_CATEGORIES as readonly string[]).includes(trimmed)) {
    return trimmed as RoleCategory;
  }
  return CATEGORY_ALIASES[trimmed.toLowerCase()] ?? "All";
}

function resolveLocationParam(raw?: string): LocationFilterOption {
  if (!raw) return "All";
  const lower = raw.trim().toLowerCase();
  if (lower === "bangalore" || lower === "bengaluru") return "Bengaluru";
  if (lower === "delhi" || lower === "delhi ncr") return "Delhi NCR";
  if (lower === "mumbai") return "Mumbai";
  if (lower === "remote") return "Remote";
  const exact = VALID_LOCATIONS.find((l) => l.toLowerCase() === lower);
  return exact ?? "All";
}

export default async function OpportunitiesPage({
  searchParams,
}: OpportunitiesPageProps) {
  const [roles, resolvedParams] = await Promise.all([
    fetchRoles(),
    searchParams,
  ]);

  const initialCategory = resolveCategoryParam(resolvedParams?.category);
  const initialLocation = resolveLocationParam(resolvedParams?.location);
  const initialQuery = resolvedParams?.q?.trim() ?? "";

  return (
    <SiteShell>
      <RolesBoard
        initialRoles={roles}
        initialCategory={initialCategory}
        initialLocation={initialLocation}
        initialQuery={initialQuery}
      />
    </SiteShell>
  );
}
