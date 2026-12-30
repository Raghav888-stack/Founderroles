"use client";

import React, { useState } from "react";
import { DossierNavbar } from "@/components/dossier/DossierNavbar";
import { DossierHero } from "@/components/dossier/DossierHero";
import { DossierOpportunities } from "@/components/dossier/DossierOpportunities";
import { DossierMentors } from "@/components/dossier/DossierMentors";
import { DossierCommunity } from "@/components/dossier/DossierCommunity";
import { DossierCareers } from "@/components/dossier/DossierCareers";
import { DossierResources } from "@/components/dossier/DossierResources";
import { DossierFooter } from "@/components/dossier/DossierFooter";
import {
  DossierModal,
  type DossierModalState,
} from "@/components/dossier/DossierModal";

export default function HomePage() {
  const [activeModal, setActiveModal] = useState<DossierModalState>(null);

  return (
    <div className="min-h-screen bg-[#F8F9FA] text-[#0A0A0A] dark:bg-[#09090B] dark:text-[#F4F4F5] transition-colors duration-200">
      {/* 1. Global Sticky Navigation Bar */}
      <DossierNavbar
        onJoinCommunity={() => setActiveModal({ type: "whatsapp" })}
      />

      <main>
        {/* 2. Hero Section + Scroll-Triggered Parallax Role Marquee */}
        <DossierHero
          onJoinCommunity={() => setActiveModal({ type: "whatsapp" })}
        />

        {/* 3. Section 1: 01 / OPPORTUNITIES — Interactive Search & Live Role Drops */}
        <DossierOpportunities />

        {/* 4. Section 2: 02 / MENTORSHIP — Unified Mentor Profile + Testimonial Cards */}
        <DossierMentors />

        {/* 5. Section 3: 03 / COMMUNITY — Obsidian Band + Animated 500+ Counter */}
        <DossierCommunity
          onJoinWhatsApp={() => setActiveModal({ type: "whatsapp" })}
        />

        {/* 6. Section 4: 04 / CAREERS AT FOUNDERROLES.IN — Hiring Campus Ambassadors */}
        <DossierCareers
          onCheckJobDescription={() =>
            setActiveModal({ type: "ambassador-jd" })
          }
          onApplyNow={() => setActiveModal({ type: "ambassador" })}
        />

        {/* 7. Section 5: 05 / RESOURCES — Bento Dossier Grid */}
        <DossierResources
          onOpenResource={(item) => setActiveModal({ type: "resource", item })}
        />
      </main>

      {/* 8. Global Footer: Connect With Us */}
      <DossierFooter
        onJoinWhatsApp={() => setActiveModal({ type: "whatsapp" })}
      />

      {/* Interactive Dossier Modal */}
      <DossierModal
        modal={activeModal}
        onClose={() => setActiveModal(null)}
        onSwitchToAmbassadorApply={() => setActiveModal({ type: "ambassador" })}
      />
    </div>
  );
}
