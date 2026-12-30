"use client";

import React from "react";
import { Search, X } from "lucide-react";

interface SearchBarProps {
  value: string;
  onChange: (value: string) => void;
  totalMatches: number;
  quickSuggestions?: string[];
}

const DEFAULT_SUGGESTIONS = [
  "Founder's Office",
  "Growth & GTM",
  "Remote",
  "AI",
  "SQL",
  "Chief of Staff",
];

export function SearchBar({
  value,
  onChange,
  totalMatches,
  quickSuggestions = DEFAULT_SUGGESTIONS,
}: SearchBarProps) {
  return (
    <div className="w-full">
      <div className="relative flex items-center">
        <Search className="pointer-events-none absolute left-4 h-4 w-4 text-[#52525B] dark:text-[#A1A1AA]" />
        <input
          type="search"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder="Search job title, company, keywords, or skills (e.g. GTM, SQL)..."
          aria-label="Search startup opportunities"
          className="w-full rounded-xl border border-[#E4E4E7] bg-white py-3.5 pl-11 pr-28 text-sm text-[#0A0A0A] placeholder:text-[#52525B]/75 focus:border-[#0A0A0A] focus:outline-none dark:border-[#27272A] dark:bg-[#121215] dark:text-[#F4F4F5] dark:placeholder:text-[#A1A1AA]/75 dark:focus:border-[#F4F4F5] transition-colors"
        />

        <div className="absolute right-2.5 flex items-center gap-2">
          {value && (
            <button
              type="button"
              onClick={() => onChange("")}
              aria-label="Clear search"
              className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-[#E4E4E7] bg-[#F8F9FA] text-[#52525B] hover:border-[#0A0A0A] hover:text-[#0A0A0A] dark:border-[#27272A] dark:bg-[#09090B] dark:text-[#A1A1AA] dark:hover:border-[#F4F4F5] dark:hover:text-[#F4F4F5] transition-colors cursor-pointer"
            >
              <X className="h-4 w-4" />
            </button>
          )}
          <span className="hidden sm:inline-flex items-center rounded-lg border border-[#E4E4E7] bg-[#F8F9FA] px-2.5 py-1 font-mono text-[11px] font-semibold uppercase tracking-[0.06em] text-[#0A0A0A] dark:border-[#27272A] dark:bg-[#09090B] dark:text-[#F4F4F5]">
            {totalMatches} {totalMatches === 1 ? "role" : "roles"}
          </span>
        </div>
      </div>

      {/* Quick Search Tags */}
      <div className="mt-3 flex flex-wrap items-center gap-2">
        <span className="font-mono text-[10.5px] uppercase tracking-[0.08em] text-[#52525B] dark:text-[#A1A1AA]">
          Try searching:
        </span>
        {quickSuggestions.map((tag) => {
          const isSelected = value.trim().toLowerCase() === tag.toLowerCase();
          return (
            <button
              key={tag}
              type="button"
              onClick={() => onChange(isSelected ? "" : tag)}
              className={`rounded-md border px-2.5 py-1 font-mono text-[11px] font-medium transition-all cursor-pointer ${
                isSelected
                  ? "border-[#0A0A0A] bg-[#0A0A0A] text-white dark:border-[#F4F4F5] dark:bg-[#F4F4F5] dark:text-[#09090B]"
                  : "border-[#E4E4E7] bg-white text-[#52525B] hover:border-[#0A0A0A] hover:text-[#0A0A0A] dark:border-[#27272A] dark:bg-[#121215] dark:text-[#A1A1AA] dark:hover:border-[#F4F4F5] dark:hover:text-[#F4F4F5]"
              }`}
            >
              {tag}
            </button>
          );
        })}
      </div>
    </div>
  );
}
