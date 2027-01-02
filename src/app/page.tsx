"use client";

import React, { useMemo, useState } from "react";
import jobsData from "@/data/jobs.json";
import type { SimpleJob } from "@/types/opportunity";
import { useSavedRoles } from "@/hooks/useSavedRoles";
import { ScrollProgressBar } from "@/components/ui/ScrollProgressBar";
import { DossierNavbar } from "@/components/dossier/DossierNavbar";
import { DossierFooter } from "@/components/dossier/DossierFooter";
import {
  DossierModal,
  type DossierModalState,
} from "@/components/dossier/DossierModal";
import { RoleQuickViewDrawer } from "@/components/opportunities/RoleQuickViewDrawer";
import { KineticHero } from "@/components/home/KineticHero";
import { ManifestoScrub } from "@/components/home/ManifestoScrub";
import { PinnedOpportunities } from "@/components/home/PinnedOpportunities";
import { TrackAccordion } from "@/components/home/TrackAccordion";
import { CommunityBento } from "@/components/home/CommunityBento";
import { ActionBand } from "@/components/home/ActionBand";

const VERIFIED_JOBS: SimpleJob[] = jobsData;

export default function HomePage() {
  const [activeModal, setActiveModal] = useState<DossierModalState>(null);
  const [quickViewJob, setQuickViewJob] = useState<SimpleJob | null>(null);
  const { savedIds, toggleSave, isSaved } = useSavedRoles();

  const featuredJobs = useMemo(() => {
    const pickIds = ["job-001", "job-003", "job-008", "job-007"];
    const curated = pickIds
      .map((id) => VERIFIED_JOBS.find((job) => job.id === id))
      .filter((job): job is SimpleJob => Boolean(job));
    return curated.length > 0 ? curated : VERIFIED_JOBS.slice(0, 4);
  }, []);

  return (
    <div className="min-h-[100dvh] w-full max-w-full overflow-x-clip bg-[#F8F9FA] text-[#0A0A0A] dark:bg-[#0A0A0A] dark:text-[#F8F9FA] transition-colors duration-200">
      <ScrollProgressBar />
      <div className="ambient-grain" aria-hidden="true" />

      <DossierNavbar
        onJoinCommunity={() => setActiveModal({ type: "whatsapp" })}
      />

      <main className="w-full max-w-full overflow-x-clip">
        <KineticHero
          featuredJobs={featuredJobs}
          onJoinCommunity={() => setActiveModal({ type: "whatsapp" })}
          onQuickView={(job) => setQuickViewJob(job)}
        />

        <ManifestoScrub />

        <PinnedOpportunities
          jobs={VERIFIED_JOBS}
          savedIds={savedIds}
          isSaved={isSaved}
          onToggleSave={toggleSave}
          onQuickView={(job) => setQuickViewJob(job)}
        />

        <TrackAccordion />

        <CommunityBento
          onJoinCommunity={() => setActiveModal({ type: "whatsapp" })}
        />

        <ActionBand
          onJoinCommunity={() => setActiveModal({ type: "whatsapp" })}
        />
      </main>

      <DossierFooter
        onJoinWhatsApp={() => setActiveModal({ type: "whatsapp" })}
      />

      <DossierModal
        modal={activeModal}
        onClose={() => setActiveModal(null)}
        onSwitchToAmbassadorApply={() => setActiveModal({ type: "ambassador" })}
      />

      <RoleQuickViewDrawer
        job={quickViewJob}
        onClose={() => setQuickViewJob(null)}
        isSaved={quickViewJob ? isSaved(quickViewJob.id) : false}
        onToggleSave={toggleSave}
      />
    </div>
  );
}
