"use client";

import React from "react";
import { RotateCcw, SlidersHorizontal, X } from "lucide-react";
import {
  COMPENSATION_TYPES,
  EMPLOYMENT_TYPES,
  EXPERIENCE_LEVELS,
  LOCATION_BUCKETS,
  ROLE_CATEGORIES,
  WORK_MODES,
  type CompensationType,
  type EmploymentType,
  type ExperienceLevel,
  type LocationBucket,
  type RoleCategory,
  type WorkMode,
} from "@/types/opportunity";

export interface OpportunityFiltersState {
  categories: RoleCategory[];
  employmentTypes: EmploymentType[];
  workModes: WorkMode[];
  locations: LocationBucket[];
  experiences: ExperienceLevel[];
  compensations: CompensationType[];
  hideExpired: boolean;
}

export const INITIAL_FILTERS_STATE: OpportunityFiltersState = {
  categories: [],
  employmentTypes: [],
  workModes: [],
  locations: [],
  experiences: [],
  compensations: [],
  hideExpired: false,
};

interface FilterPanelProps {
  filters: OpportunityFiltersState;
  onChange: (next: OpportunityFiltersState) => void;
  onReset: () => void;
  activeCount: number;
  mobileOpen?: boolean;
  onCloseMobile?: () => void;
}

function toggleInArray<T>(list: T[], item: T): T[] {
  return list.includes(item)
    ? list.filter((x) => x !== item)
    : [...list, item];
}

interface FilterGroupProps<T extends string> {
  title: string;
  options: readonly T[];
  selected: T[];
  onToggle: (value: T) => void;
}

function FilterGroup<T extends string>({
  title,
  options,
  selected,
  onToggle,
}: FilterGroupProps<T>) {
  return (
    <div className="border-b border-[#E4E4E7] dark:border-[#27272A] pb-5 last:border-b-0 last:pb-0">
      <div className="flex items-center justify-between mb-3">
        <h3 className="font-mono text-[11px] font-semibold uppercase tracking-[0.12em] text-[#0A0A0A] dark:text-[#F4F4F5]">
          {title}
        </h3>
        {selected.length > 0 && (
          <span className="rounded bg-[#0A0A0A] px-1.5 py-0.5 font-mono text-[10px] font-semibold text-white dark:bg-[#F4F4F5] dark:text-[#09090B]">
            {selected.length}
          </span>
        )}
      </div>

      <div className="space-y-2">
        {options.map((option) => {
          const checked = selected.includes(option);
          return (
            <label
              key={option}
              className="group flex items-center gap-2.5 text-sm text-[#52525B] hover:text-[#0A0A0A] dark:text-[#A1A1AA] dark:hover:text-[#F4F4F5] cursor-pointer select-none"
            >
              <input
                type="checkbox"
                checked={checked}
                onChange={() => onToggle(option)}
                className="h-4 w-4 rounded border-[#E4E4E7] dark:border-[#27272A] accent-[#0A0A0A] dark:accent-[#F4F4F5] cursor-pointer"
              />
              <span
                className={`text-[13.5px] transition-colors ${
                  checked
                    ? "font-semibold text-[#0A0A0A] dark:text-white"
                    : "font-normal"
                }`}
              >
                {option}
              </span>
            </label>
          );
        })}
      </div>
    </div>
  );
}

export function FilterPanel({
  filters,
  onChange,
  onReset,
  activeCount,
  mobileOpen = false,
  onCloseMobile,
}: FilterPanelProps) {
  const panelContent = (
    <div className="space-y-5">
      {/* Header */}
      <div className="flex items-center justify-between pb-4 border-b border-[#E4E4E7] dark:border-[#27272A]">
        <div className="flex items-center gap-2">
          <SlidersHorizontal className="h-4 w-4 text-[#C25934]" />
          <span className="font-display text-sm font-bold text-[#0A0A0A] dark:text-white">
            Filters
          </span>
          {activeCount > 0 && (
            <span className="inline-flex h-5 min-w-5 items-center justify-center rounded-full bg-[#0A0A0A] px-1.5 font-mono text-[10px] font-bold text-white dark:bg-[#F4F4F5] dark:text-[#09090B]">
              {activeCount}
            </span>
          )}
        </div>

        {activeCount > 0 && (
          <button
            type="button"
            onClick={onReset}
            className="inline-flex items-center gap-1 font-mono text-[11px] font-semibold uppercase tracking-[0.06em] text-[#C25934] hover:underline cursor-pointer"
          >
            <RotateCcw className="h-3 w-3" />
            <span>Reset</span>
          </button>
        )}
      </div>

      <FilterGroup
        title="Role Category"
        options={ROLE_CATEGORIES}
        selected={filters.categories}
        onToggle={(val) =>
          onChange({
            ...filters,
            categories: toggleInArray(filters.categories, val),
          })
        }
      />

      <FilterGroup
        title="Employment Type"
        options={EMPLOYMENT_TYPES}
        selected={filters.employmentTypes}
        onToggle={(val) =>
          onChange({
            ...filters,
            employmentTypes: toggleInArray(filters.employmentTypes, val),
          })
        }
      />

      <FilterGroup
        title="Work Mode"
        options={WORK_MODES}
        selected={filters.workModes}
        onToggle={(val) =>
          onChange({
            ...filters,
            workModes: toggleInArray(filters.workModes, val),
          })
        }
      />

      <FilterGroup
        title="Location"
        options={LOCATION_BUCKETS}
        selected={filters.locations}
        onToggle={(val) =>
          onChange({
            ...filters,
            locations: toggleInArray(filters.locations, val),
          })
        }
      />

      <FilterGroup
        title="Experience"
        options={EXPERIENCE_LEVELS}
        selected={filters.experiences}
        onToggle={(val) =>
          onChange({
            ...filters,
            experiences: toggleInArray(filters.experiences, val),
          })
        }
      />

      <FilterGroup
        title="Compensation"
        options={COMPENSATION_TYPES}
        selected={filters.compensations}
        onToggle={(val) =>
          onChange({
            ...filters,
            compensations: toggleInArray(filters.compensations, val),
          })
        }
      />

      <div className="pt-1">
        <label className="flex items-center justify-between gap-3 rounded-lg border border-[#E4E4E7] bg-[#F8F9FA] dark:border-[#27272A] dark:bg-[#09090B] px-3.5 py-2.5 cursor-pointer select-none">
          <span className="text-xs font-semibold text-[#0A0A0A] dark:text-[#F4F4F5]">
            Hide expired listings
          </span>
          <input
            type="checkbox"
            checked={filters.hideExpired}
            onChange={(e) =>
              onChange({ ...filters, hideExpired: e.target.checked })
            }
            className="h-4 w-4 rounded border-[#E4E4E7] accent-[#0A0A0A] dark:accent-[#F4F4F5] cursor-pointer"
          />
        </label>
      </div>
    </div>
  );

  return (
    <>
      {/* Desktop Sticky Sidebar */}
      <aside className="hidden lg:block rounded-xl border border-[#E4E4E7] bg-white p-6 dark:border-[#27272A] dark:bg-[#121215] sticky top-24">
        {panelContent}
      </aside>

      {/* Mobile / Tablet Slide-over Drawer */}
      {mobileOpen && (
        <div
          className="fixed inset-0 z-50 lg:hidden"
          role="dialog"
          aria-modal="true"
          aria-label="Filter opportunities"
        >
          <div
            className="fixed inset-0 bg-[#0A0A0A]/75 backdrop-blur-sm"
            onClick={onCloseMobile}
          />
          <div className="fixed inset-y-0 right-0 z-10 flex w-full max-w-sm flex-col bg-white dark:bg-[#121215] shadow-2xl border-l border-[#E4E4E7] dark:border-[#27272A]">
            <div className="flex items-center justify-between border-b border-[#E4E4E7] dark:border-[#27272A] px-5 py-4">
              <span className="font-display text-base font-bold text-[#0A0A0A] dark:text-white">
                Filter Opportunities
              </span>
              <button
                type="button"
                onClick={onCloseMobile}
                aria-label="Close filters"
                className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-[#E4E4E7] dark:border-[#27272A] text-[#52525B] dark:text-[#A1A1AA] hover:text-[#0A0A0A] dark:hover:text-white cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto px-5 py-5">
              {panelContent}
            </div>

            <div className="border-t border-[#E4E4E7] dark:border-[#27272A] bg-[#F8F9FA] dark:bg-[#09090B] p-4 flex items-center gap-3">
              <button
                type="button"
                onClick={onReset}
                className="flex-1 rounded-lg border border-[#E4E4E7] bg-white px-4 py-2.5 text-xs font-semibold text-[#0A0A0A] dark:border-[#27272A] dark:bg-[#121215] dark:text-[#F4F4F5] cursor-pointer"
              >
                Reset All
              </button>
              <button
                type="button"
                onClick={onCloseMobile}
                className="flex-1 rounded-lg bg-[#0A0A0A] px-4 py-2.5 text-xs font-semibold text-white dark:bg-[#F4F4F5] dark:text-[#09090B] cursor-pointer"
              >
                Show Results
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
