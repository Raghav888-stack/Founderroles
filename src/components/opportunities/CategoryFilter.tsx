"use client";

import React from "react";
import { ROLE_CATEGORIES, type RoleCategory } from "@/types/opportunity";

interface CategoryFilterProps {
  selectedCategories: RoleCategory[];
  onToggleCategory: (category: RoleCategory) => void;
  onClearCategories: () => void;
  countsByCategory: Record<RoleCategory, number>;
  totalCount: number;
}

export function CategoryFilter({
  selectedCategories,
  onToggleCategory,
  onClearCategories,
  countsByCategory,
  totalCount,
}: CategoryFilterProps) {
  const isAll = selectedCategories.length === 0;

  return (
    <div
      aria-label="Filter by role category"
      className="flex flex-wrap items-center gap-2"
    >
      <button
        type="button"
        onClick={onClearCategories}
        className={`inline-flex shrink-0 items-center gap-2 rounded-lg border px-3.5 py-2 font-mono text-[11px] font-semibold uppercase tracking-[0.06em] transition-all cursor-pointer ${
          isAll
            ? "border-[#0A0A0A] bg-[#0A0A0A] text-white dark:border-[#F4F4F5] dark:bg-[#F4F4F5] dark:text-[#09090B]"
            : "border-[#E4E4E7] bg-white text-[#52525B] hover:border-[#0A0A0A] hover:text-[#0A0A0A] dark:border-[#27272A] dark:bg-[#121215] dark:text-[#A1A1AA] dark:hover:border-[#F4F4F5] dark:hover:text-[#F4F4F5]"
        }`}
      >
        <span>All Categories</span>
        <span
          className={`rounded px-1.5 py-0.5 text-[10px] ${
            isAll
              ? "bg-white/15 text-white dark:bg-black/15 dark:text-[#09090B]"
              : "bg-[#F8F9FA] text-[#52525B] dark:bg-[#09090B] dark:text-[#A1A1AA]"
          }`}
        >
          {totalCount}
        </span>
      </button>

      {ROLE_CATEGORIES.map((category) => {
        const active = selectedCategories.includes(category);
        const count = countsByCategory[category] ?? 0;

        return (
          <button
            key={category}
            type="button"
            onClick={() => onToggleCategory(category)}
            className={`inline-flex shrink-0 items-center gap-2 rounded-lg border px-3.5 py-2 font-mono text-[11px] font-semibold uppercase tracking-[0.06em] transition-all cursor-pointer ${
              active
                ? "border-[#0A0A0A] bg-[#0A0A0A] text-white dark:border-[#F4F4F5] dark:bg-[#F4F4F5] dark:text-[#09090B]"
                : "border-[#E4E4E7] bg-white text-[#52525B] hover:border-[#0A0A0A] hover:text-[#0A0A0A] dark:border-[#27272A] dark:bg-[#121215] dark:text-[#A1A1AA] dark:hover:border-[#F4F4F5] dark:hover:text-[#F4F4F5]"
            }`}
          >
            <span>{category}</span>
            <span
              className={`rounded px-1.5 py-0.5 text-[10px] ${
                active
                  ? "bg-white/15 text-white dark:bg-black/15 dark:text-[#09090B]"
                  : "bg-[#F8F9FA] text-[#52525B] dark:bg-[#09090B] dark:text-[#A1A1AA]"
              }`}
            >
              {count}
            </span>
          </button>
        );
      })}
    </div>
  );
}
