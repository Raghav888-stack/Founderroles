"use client";

import React from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

interface PaginationProps {
  currentPage: number;
  totalPages: number;
  totalItems: number;
  pageSize: number;
  onPageChange: (page: number) => void;
}

export function Pagination({
  currentPage,
  totalPages,
  totalItems,
  pageSize,
  onPageChange,
}: PaginationProps) {
  if (totalPages <= 1) return null;

  const startIndex = (currentPage - 1) * pageSize + 1;
  const endIndex = Math.min(currentPage * pageSize, totalItems);
  const pages = Array.from({ length: totalPages }, (_, idx) => idx + 1);

  return (
    <nav
      aria-label="Opportunities pagination"
      className="mt-10 flex flex-col sm:flex-row items-center justify-between gap-4 rounded-xl border border-[#E4E4E7] bg-white px-5 py-4 dark:border-[#27272A] dark:bg-[#121215]"
    >
      <p className="font-mono text-xs text-[#52525B] dark:text-[#A1A1AA]">
        Showing{" "}
        <strong className="font-semibold text-[#0A0A0A] dark:text-white">
          {startIndex}–{endIndex}
        </strong>{" "}
        of{" "}
        <strong className="font-semibold text-[#0A0A0A] dark:text-white">
          {totalItems}
        </strong>{" "}
        opportunities
      </p>

      <div className="flex items-center gap-1.5">
        <button
          type="button"
          onClick={() => onPageChange(currentPage - 1)}
          disabled={currentPage === 1}
          aria-label="Previous page"
          className="inline-flex items-center gap-1 rounded-lg border border-[#E4E4E7] bg-white px-3 py-2 text-xs font-semibold text-[#0A0A0A] hover:border-[#0A0A0A] dark:border-[#27272A] dark:bg-[#09090B] dark:text-[#F4F4F5] dark:hover:border-[#F4F4F5] disabled:opacity-40 disabled:cursor-not-allowed transition-colors cursor-pointer"
        >
          <ChevronLeft className="h-3.5 w-3.5" />
          <span className="hidden sm:inline">Previous</span>
        </button>

        {pages.map((page) => {
          const isCurrent = page === currentPage;
          return (
            <button
              key={page}
              type="button"
              onClick={() => onPageChange(page)}
              aria-current={isCurrent ? "page" : undefined}
              className={`inline-flex h-9 w-9 items-center justify-center rounded-lg font-mono text-xs font-semibold transition-all cursor-pointer ${
                isCurrent
                  ? "bg-[#0A0A0A] text-white dark:bg-[#F4F4F5] dark:text-[#09090B]"
                  : "border border-[#E4E4E7] bg-white text-[#52525B] hover:border-[#0A0A0A] hover:text-[#0A0A0A] dark:border-[#27272A] dark:bg-[#09090B] dark:text-[#A1A1AA] dark:hover:border-[#F4F4F5] dark:hover:text-[#F4F4F5]"
              }`}
            >
              {page}
            </button>
          );
        })}

        <button
          type="button"
          onClick={() => onPageChange(currentPage + 1)}
          disabled={currentPage === totalPages}
          aria-label="Next page"
          className="inline-flex items-center gap-1 rounded-lg border border-[#E4E4E7] bg-white px-3 py-2 text-xs font-semibold text-[#0A0A0A] hover:border-[#0A0A0A] dark:border-[#27272A] dark:bg-[#09090B] dark:text-[#F4F4F5] dark:hover:border-[#F4F4F5] disabled:opacity-40 disabled:cursor-not-allowed transition-colors cursor-pointer"
        >
          <span className="hidden sm:inline">Next</span>
          <ChevronRight className="h-3.5 w-3.5" />
        </button>
      </div>
    </nav>
  );
}
