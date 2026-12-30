"use client";

import React, { useState } from "react";
import { DossierNavbar } from "@/components/dossier/DossierNavbar";
import { DossierFooter } from "@/components/dossier/DossierFooter";
import {
  DossierModal,
  type DossierModalState,
} from "@/components/dossier/DossierModal";

interface SiteShellProps {
  children: React.ReactNode;
}

export function SiteShell({ children }: SiteShellProps) {
  const [modal, setModal] = useState<DossierModalState>(null);

  return (
    <div className="min-h-screen bg-[#F8F9FA] text-[#0A0A0A] dark:bg-[#09090B] dark:text-[#F4F4F5] flex flex-col transition-colors duration-200">
      <DossierNavbar
        onJoinCommunity={() => setModal({ type: "whatsapp" })}
      />
      <main className="flex-1">{children}</main>
      <DossierFooter
        onJoinWhatsApp={() => setModal({ type: "whatsapp" })}
      />
      <DossierModal
        modal={modal}
        onClose={() => setModal(null)}
        onSwitchToAmbassadorApply={() => setModal({ type: "ambassador" })}
      />
    </div>
  );
}
