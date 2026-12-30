"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import {
  ArrowUpRight,
  Info,
  RotateCcw,
  Search,
  SearchX,
  SlidersHorizontal,
  X,
} from "lucide-react";
import {
  MENTOR_CAREER_CATEGORIES,
  MENTOR_EXPERIENCE_BUCKETS,
  MENTOR_EXPERTISE_TAGS,
  MENTOR_INDUSTRIES,
  type MentorExperienceBucket,
  type MentorExpertiseTag,
  type MentorIndustry,
  type MentorProfile,
} from "@/types/mentor";
import type { RoleCategory } from "@/types/opportunity";
import { MentorCard } from "./MentorCard";
import { MentorshipRequestModal } from "./MentorshipRequestModal";

interface MentorDirectoryProps {
  mentors: MentorProfile[];
}

function toggleValue<T>(list: T[], val: T): T[] {
  return list.includes(val) ? list.filter((x) => x !== val) : [...list, val];
}

export function MentorDirectory({ mentors }: MentorDirectoryProps) {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedExpertise, setSelectedExpertise] = useState<
    MentorExpertiseTag[]
  >([]);
  const [selectedIndustries, setSelectedIndustries] = useState<
    MentorIndustry[]
  >([]);
  const [selectedCategories, setSelectedCategories] = useState<RoleCategory[]>(
    []
  );
  const [selectedExperience, setSelectedExperience] = useState<
    MentorExperienceBucket[]
  >([]);

  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);
  const [requestModalOpen, setRequestModalOpen] = useState(false);
  const [activeMentorForRequest, setActiveMentorForRequest] =
    useState<MentorProfile | null>(null);

  const activeFilterCount =
    selectedExpertise.length +
    selectedIndustries.length +
    selectedCategories.length +
    selectedExperience.length;

  const filteredMentors = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return mentors.filter((m) => {
      if (
        selectedExpertise.length > 0 &&
        !selectedExpertise.some((tag) => m.expertise.includes(tag))
      )
        return false;
      if (
        selectedIndustries.length > 0 &&
        !selectedIndustries.includes(m.industry)
      )
        return false;
      if (
        selectedCategories.length > 0 &&
        !selectedCategories.includes(m.careerCategory)
      )
        return false;
      if (
        selectedExperience.length > 0 &&
        !selectedExperience.includes(m.experienceBucket)
      )
        return false;

      if (q) {
        const haystack = [
          m.fullName,
          m.designation,
          m.company,
          m.industry,
          m.careerCategory,
          m.shortBio,
          ...m.expertise,
          ...m.mentorshipTopics,
        ]
          .join(" ")
          .toLowerCase();
        if (!haystack.includes(q)) return false;
      }

      return true;
    });
  }, [
    mentors,
    searchQuery,
    selectedExpertise,
    selectedIndustries,
    selectedCategories,
    selectedExperience,
  ]);

  const resetAll = () => {
    setSearchQuery("");
    setSelectedExpertise([]);
    setSelectedIndustries([]);
    setSelectedCategories([]);
    setSelectedExperience([]);
  };

  const openRequestModal = (mentor: MentorProfile | null) => {
    setActiveMentorForRequest(mentor);
    setRequestModalOpen(true);
  };

  const filterSidebarContent = (
    <div className="space-y-5">
      <div className="flex items-center justify-between pb-4 border-b border-[#E4E4E7] dark:border-[#27272A]">
        <div className="flex items-center gap-2">
          <SlidersHorizontal className="h-4 w-4 text-[#C25934]" />
          <span className="font-display text-sm font-bold text-[#0A0A0A] dark:text-white">
            Filter Mentors
          </span>
          {activeFilterCount > 0 && (
            <span className="inline-flex h-5 min-w-5 items-center justify-center rounded-full bg-[#0A0A0A] px-1.5 font-mono text-[10px] font-bold text-white dark:bg-[#F4F4F5] dark:text-[#09090B]">
              {activeFilterCount}
            </span>
          )}
        </div>
        {activeFilterCount > 0 && (
          <button
            type="button"
            onClick={resetAll}
            className="inline-flex items-center gap-1 font-mono text-[11px] font-semibold uppercase tracking-[0.06em] text-[#C25934] hover:underline cursor-pointer"
          >
            <RotateCcw className="h-3 w-3" />
            <span>Reset</span>
          </button>
        )}
      </div>

      {/* Career Category */}
      <div className="border-b border-[#E4E4E7] dark:border-[#27272A] pb-5">
        <h3 className="font-mono text-[11px] font-semibold uppercase tracking-[0.12em] text-[#0A0A0A] dark:text-[#F4F4F5] mb-3">
          Career Category
        </h3>
        <div className="space-y-2">
          {MENTOR_CAREER_CATEGORIES.map((cat) => (
            <label
              key={cat}
              className="flex items-center gap-2.5 text-[13.5px] text-[#52525B] hover:text-[#0A0A0A] dark:text-[#A1A1AA] dark:hover:text-[#F4F4F5] cursor-pointer select-none"
            >
              <input
                type="checkbox"
                checked={selectedCategories.includes(cat)}
                onChange={() =>
                  setSelectedCategories((prev) => toggleValue(prev, cat))
                }
                className="h-4 w-4 rounded border-[#E4E4E7] accent-[#0A0A0A] dark:accent-[#F4F4F5] cursor-pointer"
              />
              <span
                className={
                  selectedCategories.includes(cat)
                    ? "font-semibold text-[#0A0A0A] dark:text-white"
                    : ""
                }
              >
                {cat}
              </span>
            </label>
          ))}
        </div>
      </div>

      {/* Expertise */}
      <div className="border-b border-[#E4E4E7] dark:border-[#27272A] pb-5">
        <h3 className="font-mono text-[11px] font-semibold uppercase tracking-[0.12em] text-[#0A0A0A] dark:text-[#F4F4F5] mb-3">
          Expertise
        </h3>
        <div className="space-y-2">
          {MENTOR_EXPERTISE_TAGS.map((tag) => (
            <label
              key={tag}
              className="flex items-center gap-2.5 text-[13.5px] text-[#52525B] hover:text-[#0A0A0A] dark:text-[#A1A1AA] dark:hover:text-[#F4F4F5] cursor-pointer select-none"
            >
              <input
                type="checkbox"
                checked={selectedExpertise.includes(tag)}
                onChange={() =>
                  setSelectedExpertise((prev) => toggleValue(prev, tag))
                }
                className="h-4 w-4 rounded border-[#E4E4E7] accent-[#0A0A0A] dark:accent-[#F4F4F5] cursor-pointer"
              />
              <span
                className={
                  selectedExpertise.includes(tag)
                    ? "font-semibold text-[#0A0A0A] dark:text-white"
                    : ""
                }
              >
                {tag}
              </span>
            </label>
          ))}
        </div>
      </div>

      {/* Industry */}
      <div className="border-b border-[#E4E4E7] dark:border-[#27272A] pb-5">
        <h3 className="font-mono text-[11px] font-semibold uppercase tracking-[0.12em] text-[#0A0A0A] dark:text-[#F4F4F5] mb-3">
          Industry
        </h3>
        <div className="space-y-2">
          {MENTOR_INDUSTRIES.map((ind) => (
            <label
              key={ind}
              className="flex items-center gap-2.5 text-[13.5px] text-[#52525B] hover:text-[#0A0A0A] dark:text-[#A1A1AA] dark:hover:text-[#F4F4F5] cursor-pointer select-none"
            >
              <input
                type="checkbox"
                checked={selectedIndustries.includes(ind)}
                onChange={() =>
                  setSelectedIndustries((prev) => toggleValue(prev, ind))
                }
                className="h-4 w-4 rounded border-[#E4E4E7] accent-[#0A0A0A] dark:accent-[#F4F4F5] cursor-pointer"
              />
              <span
                className={
                  selectedIndustries.includes(ind)
                    ? "font-semibold text-[#0A0A0A] dark:text-white"
                    : ""
                }
              >
                {ind}
              </span>
            </label>
          ))}
        </div>
      </div>

      {/* Experience */}
      <div>
        <h3 className="font-mono text-[11px] font-semibold uppercase tracking-[0.12em] text-[#0A0A0A] dark:text-[#F4F4F5] mb-3">
          Experience
        </h3>
        <div className="space-y-2">
          {MENTOR_EXPERIENCE_BUCKETS.map((exp) => (
            <label
              key={exp}
              className="flex items-center gap-2.5 text-[13.5px] text-[#52525B] hover:text-[#0A0A0A] dark:text-[#A1A1AA] dark:hover:text-[#F4F4F5] cursor-pointer select-none"
            >
              <input
                type="checkbox"
                checked={selectedExperience.includes(exp)}
                onChange={() =>
                  setSelectedExperience((prev) => toggleValue(prev, exp))
                }
                className="h-4 w-4 rounded border-[#E4E4E7] accent-[#0A0A0A] dark:accent-[#F4F4F5] cursor-pointer"
              />
              <span
                className={
                  selectedExperience.includes(exp)
                    ? "font-semibold text-[#0A0A0A] dark:text-white"
                    : ""
                }
              >
                {exp}
              </span>
            </label>
          ))}
        </div>
      </div>
    </div>
  );

  return (
    <>
      {/* ARCHITECTURAL HERO */}
      <section className="relative overflow-hidden bg-[#F8F9FA] dark:bg-[#09090B] bg-dossier-dots pt-14 pb-12 sm:pt-18 sm:pb-16 border-b border-[#E4E4E7] dark:border-[#27272A]">
        <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,rgba(248,249,250,0.85)_0%,rgba(248,249,250,0.72)_50%,rgba(248,249,250,0.92)_100%)] dark:bg-[linear-gradient(180deg,rgba(9,9,11,0.85)_0%,rgba(9,9,11,0.72)_50%,rgba(9,9,11,0.92)_100%)]" />

        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8">
            <div className="max-w-3xl">
              <p className="inline-flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-[0.14em] text-[#C25934]">
                <span className="h-1.5 w-1.5 rounded-full bg-[#C25934]" />
                <span>02 / MENTORSHIP</span>
              </p>
              <h1 className="mt-3 font-display text-3xl sm:text-5xl lg:text-[52px] font-bold leading-[1.06] tracking-[-0.035em] text-[#0A0A0A] dark:text-white">
                Learn from people who are building.
              </h1>
              <p className="mt-4 text-base sm:text-[17px] leading-[1.7] text-[#52525B] dark:text-[#A1A1AA] max-w-2xl">
                Get guidance, practical insights and career direction from
                experienced professionals and startup operators.
              </p>
            </div>

            <div className="shrink-0">
              <button
                type="button"
                onClick={() => openRequestModal(null)}
                className="group inline-flex items-center gap-2 rounded-lg bg-[#0A0A0A] px-6 py-3.5 text-sm font-semibold text-white hover:bg-[#27272A] dark:bg-[#F4F4F5] dark:text-[#09090B] dark:hover:bg-white transition-all cursor-pointer"
              >
                <span>Request Mentorship</span>
                <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </button>
            </div>
          </div>

          <div className="mt-8 max-w-3xl">
            <div className="relative flex items-center">
              <Search className="pointer-events-none absolute left-4 h-4 w-4 text-[#52525B] dark:text-[#A1A1AA]" />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search by expertise, career track, industry, or topic (e.g., Chief of Staff, GTM)..."
                aria-label="Search mentor profiles"
                className="w-full rounded-xl border border-[#E4E4E7] bg-white py-3.5 pl-11 pr-11 text-sm text-[#0A0A0A] placeholder:text-[#52525B]/75 focus:border-[#0A0A0A] focus:outline-none dark:border-[#27272A] dark:bg-[#121215] dark:text-[#F4F4F5] dark:placeholder:text-[#A1A1AA]/75 dark:focus:border-[#F4F4F5] transition-colors"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery("")}
                  aria-label="Clear mentor search"
                  className="absolute right-2.5 inline-flex h-8 w-8 items-center justify-center rounded-lg border border-[#E4E4E7] bg-[#F8F9FA] text-[#52525B] hover:text-[#0A0A0A] dark:border-[#27272A] dark:bg-[#09090B] dark:text-[#A1A1AA] dark:hover:text-white cursor-pointer"
                >
                  <X className="h-4 w-4" />
                </button>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* DIRECTORY BODY */}
      <section className="bg-[#F8F9FA] dark:bg-[#09090B] py-12 sm:py-16 text-[#0A0A0A] dark:text-[#F4F4F5] min-h-[60vh]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-8 flex items-start gap-3 rounded-xl border border-[#E4E4E7] bg-white dark:border-[#27272A] dark:bg-[#121215] px-4 py-3.5">
            <Info className="h-4 w-4 shrink-0 text-[#C25934] mt-0.5" />
            <p className="text-xs sm:text-[13px] leading-relaxed text-[#52525B] dark:text-[#A1A1AA]">
              <strong className="font-semibold text-[#0A0A0A] dark:text-white">
                Demonstration Mentor Profiles:
              </strong>{" "}
              FounderRoles is currently onboarding real startup operators and
              verified mentors. The profiles below are clearly labelled
              demonstration archetypes showing how mentor discovery works. No
              mentorship sessions are pre-confirmed—submitting a{" "}
              <button
                type="button"
                onClick={() => openRequestModal(null)}
                className="font-semibold text-[#0A0A0A] dark:text-white underline hover:text-[#C25934] cursor-pointer"
              >
                Mentorship Request
              </button>{" "}
              queues your goals for manual administrative review.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <aside className="hidden lg:block lg:col-span-3 rounded-xl border border-[#E4E4E7] bg-white p-6 dark:border-[#27272A] dark:bg-[#121215] sticky top-24">
              {filterSidebarContent}
            </aside>

            <div className="lg:col-span-9">
              <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-[#E4E4E7] bg-white px-4 py-3.5 dark:border-[#27272A] dark:bg-[#121215]">
                <div className="flex items-center gap-3">
                  <button
                    type="button"
                    onClick={() => setMobileFiltersOpen(true)}
                    className="inline-flex lg:hidden items-center gap-2 rounded-lg border border-[#E4E4E7] bg-[#F8F9FA] px-3.5 py-2 text-xs font-semibold text-[#0A0A0A] dark:border-[#27272A] dark:bg-[#09090B] dark:text-[#F4F4F5] cursor-pointer"
                  >
                    <SlidersHorizontal className="h-3.5 w-3.5 text-[#C25934]" />
                    <span>Filters</span>
                    {activeFilterCount > 0 && (
                      <span className="inline-flex h-4 min-w-4 items-center justify-center rounded-full bg-[#0A0A0A] px-1 font-mono text-[10px] font-bold text-white dark:bg-[#F4F4F5] dark:text-[#09090B]">
                        {activeFilterCount}
                      </span>
                    )}
                  </button>
                  <p className="font-mono text-xs text-[#52525B] dark:text-[#A1A1AA]">
                    Showing{" "}
                    <strong className="font-semibold text-[#0A0A0A] dark:text-white">
                      {filteredMentors.length}
                    </strong>{" "}
                    demonstration{" "}
                    {filteredMentors.length === 1 ? "profile" : "profiles"}
                  </p>
                </div>

                <div className="flex items-center gap-4">
                  {(activeFilterCount > 0 || searchQuery.trim()) && (
                    <button
                      type="button"
                      onClick={resetAll}
                      className="inline-flex items-center gap-1 font-mono text-[11px] font-semibold uppercase tracking-[0.06em] text-[#C25934] hover:underline cursor-pointer"
                    >
                      <RotateCcw className="h-3 w-3" />
                      <span>Reset filters</span>
                    </button>
                  )}
                  <Link
                    href="/career-paths"
                    className="hidden sm:inline-flex items-center gap-1 font-mono text-[11px] font-semibold uppercase tracking-[0.06em] text-[#52525B] hover:text-[#0A0A0A] dark:text-[#A1A1AA] dark:hover:text-white"
                  >
                    <span>Explore Career Paths</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </div>

              {filteredMentors.length === 0 ? (
                <div className="mt-6 flex flex-col items-center justify-center rounded-xl border border-dashed border-[#E4E4E7] bg-white px-6 py-16 text-center dark:border-[#27272A] dark:bg-[#121215]">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#0A0A0A] text-white dark:bg-[#F4F4F5] dark:text-[#09090B]">
                    <SearchX className="h-5 w-5" />
                  </div>
                  <h2 className="mt-5 font-display text-xl font-bold text-[#0A0A0A] dark:text-white">
                    No mentor profiles match those filters
                  </h2>
                  <p className="mt-2 max-w-md text-sm text-[#52525B] dark:text-[#A1A1AA]">
                    Clear your active filters or submit a direct Mentorship
                    Request telling us the exact operator guidance you need.
                  </p>
                  <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
                    <button
                      type="button"
                      onClick={resetAll}
                      className="inline-flex items-center gap-2 rounded-lg bg-[#0A0A0A] px-5 py-2.5 text-xs font-semibold text-white hover:bg-[#27272A] dark:bg-[#F4F4F5] dark:text-[#09090B] transition-colors cursor-pointer"
                    >
                      <RotateCcw className="h-3.5 w-3.5" />
                      <span>Reset filters</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => openRequestModal(null)}
                      className="inline-flex items-center gap-2 rounded-lg border border-[#E4E4E7] bg-white px-5 py-2.5 text-xs font-semibold text-[#0A0A0A] hover:border-[#0A0A0A] dark:border-[#27272A] dark:bg-[#09090B] dark:text-[#F4F4F5] dark:hover:border-[#F4F4F5] cursor-pointer"
                    >
                      <span>Request Mentorship</span>
                    </button>
                  </div>
                </div>
              ) : (
                <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-4">
                  {filteredMentors.map((mentor) => (
                    <MentorCard
                      key={mentor.id}
                      mentor={mentor}
                      onRequestMentorship={openRequestModal}
                    />
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Mobile Filter Drawer */}
      {mobileFiltersOpen && (
        <div
          className="fixed inset-0 z-50 lg:hidden"
          role="dialog"
          aria-modal="true"
          aria-label="Filter mentor profiles"
        >
          <div
            className="fixed inset-0 bg-[#0A0A0A]/75 backdrop-blur-sm"
            onClick={() => setMobileFiltersOpen(false)}
          />
          <div className="fixed inset-y-0 right-0 z-10 flex w-full max-w-sm flex-col bg-white dark:bg-[#121215] shadow-2xl border-l border-[#E4E4E7] dark:border-[#27272A]">
            <div className="flex items-center justify-between border-b border-[#E4E4E7] dark:border-[#27272A] px-5 py-4">
              <span className="font-display text-base font-bold text-[#0A0A0A] dark:text-white">
                Filter Mentors
              </span>
              <button
                type="button"
                onClick={() => setMobileFiltersOpen(false)}
                aria-label="Close mentor filters"
                className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-[#E4E4E7] dark:border-[#27272A] text-[#52525B] dark:text-[#A1A1AA] cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <div className="flex-1 overflow-y-auto px-5 py-5">
              {filterSidebarContent}
            </div>
            <div className="border-t border-[#E4E4E7] dark:border-[#27272A] bg-[#F8F9FA] dark:bg-[#09090B] p-4 flex items-center gap-3">
              <button
                type="button"
                onClick={resetAll}
                className="flex-1 rounded-lg border border-[#E4E4E7] bg-white px-4 py-2.5 text-xs font-semibold text-[#0A0A0A] dark:border-[#27272A] dark:bg-[#121215] dark:text-[#F4F4F5] cursor-pointer"
              >
                Reset
              </button>
              <button
                type="button"
                onClick={() => setMobileFiltersOpen(false)}
                className="flex-1 rounded-lg bg-[#0A0A0A] px-4 py-2.5 text-xs font-semibold text-white dark:bg-[#F4F4F5] dark:text-[#09090B] cursor-pointer"
              >
                Show Results
              </button>
            </div>
          </div>
        </div>
      )}

      <MentorshipRequestModal
        open={requestModalOpen}
        onClose={() => setRequestModalOpen(false)}
        mentor={activeMentorForRequest}
      />
    </>
  );
}
