import React from "react";

interface DossierBrandMarkProps {
  tagline?: string;
  size?: "sm" | "md" | "lg";
}

export function DossierBrandMark({
  tagline,
  size = "md",
}: DossierBrandMarkProps) {
  const iconSize =
    size === "sm" ? "h-8 w-8" : size === "lg" ? "h-10 w-10" : "h-9 w-9";
  const textSize =
    size === "sm" ? "text-[15px]" : size === "lg" ? "text-[19px]" : "text-[17px]";

  return (
    <span className="inline-flex items-center gap-2.5 select-none group">
      {/* Official circular FR logo: black circle + white FR in Light Mode, auto-inverted to crisp white circle + black FR in Dark Mode */}
      <span
        className={`relative inline-flex shrink-0 items-center justify-center overflow-hidden rounded-full bg-white dark:bg-[#09090B] ${iconSize} ring-1 ring-[#0A0A0A]/12 dark:ring-white/20 transition-transform duration-200 group-hover:scale-[1.03]`}
      >
        <img
          src="/founderroles-logo.png"
          alt="FounderRoles.in logo"
          className="h-full w-full object-contain scale-[1.16] dark:invert transition-[filter] duration-200"
        />
      </span>
      <span className="flex flex-col leading-none">
        <span
          className={`font-display font-bold tracking-[-0.03em] ${textSize} text-[#0A0A0A] dark:text-[#F4F4F5]`}
        >
          FounderRoles.in
        </span>
        {tagline && (
          <span className="mt-1 font-mono text-[10.5px] uppercase tracking-[0.12em] text-[#52525B] dark:text-[#A1A1AA]">
            {tagline}
          </span>
        )}
      </span>
    </span>
  );
}
