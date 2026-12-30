"use client";

import React from "react";
import { SiteShell } from "@/components/SiteShell";

interface OpportunitiesShellProps {
  children: React.ReactNode;
}

export function OpportunitiesShell({ children }: OpportunitiesShellProps) {
  return <SiteShell>{children}</SiteShell>;
}
