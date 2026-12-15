"use client";

import { useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import { Search, SlidersHorizontal } from "lucide-react";
import type { Project } from "@/lib/types";
import { ProjectCard } from "./ProjectCard";

const FILTER_OPTIONS = [
  "All",
  "New Construction",
  "In Progress",
  "Completed",
  "Renovations",
  "For Sale / Investment",
] as const;

type FilterOption = (typeof FILTER_OPTIONS)[number];

function matchesFilter(project: Project, filter: FilterOption): boolean {
  switch (filter) {
    case "New Construction":
      return (
        project.category === "New Construction" ||
        project.status === "New Construction"
      );
    case "In Progress":
      return project.status === "In Progress";
    case "Completed":
      return project.status === "Completed";
    case "Renovations":
      return (
        project.category === "Gut Renovation" ||
        project.category === "Extension / Dormer" ||
        project.category === "Kitchen / Bath / Basement"
      );
    case "For Sale / Investment":
      return (
        project.status === "For Sale" ||
        project.category === "For Sale Property"
      );
    case "All":
    default:
      return true;
  }
}

export function ProjectsPortfolioClient({
  initialProjects,
}: {
  initialProjects: Project[];
}) {
  const searchParams = useSearchParams();
  const urlFilter = searchParams.get("filter");

  const [activeFilter, setActiveFilter] = useState<FilterOption>(() => {
    if (
      urlFilter &&
      FILTER_OPTIONS.includes(urlFilter as FilterOption)
    ) {
      return urlFilter as FilterOption;
    }
    return "All";
  });
  const [searchQuery, setSearchQuery] = useState("");

  useEffect(() => {
    if (urlFilter && FILTER_OPTIONS.includes(urlFilter as FilterOption)) {
      setActiveFilter(urlFilter as FilterOption);
    }
  }, [urlFilter]);

  const filteredProjects = initialProjects.filter((project) => {
    if (!matchesFilter(project, activeFilter)) return false;
    if (!searchQuery.trim()) return true;
    const q = searchQuery.toLowerCase();
    return (
      project.title.toLowerCase().includes(q) ||
      project.location.toLowerCase().includes(q) ||
      project.neighborhood.toLowerCase().includes(q) ||
      project.category.toLowerCase().includes(q)
    );
  });

  return (
    <div>
      {/* Filter Controls */}
      <div className="flex flex-col gap-4 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm lg:flex-row lg:items-center lg:justify-between">
        <div className="flex flex-wrap items-center gap-2">
          <span className="mr-1 inline-flex items-center gap-1.5 text-xs font-bold text-slate-500 uppercase">
            <SlidersHorizontal className="h-3.5 w-3.5 text-[#1E327C]" />
            Filter:
          </span>
          {FILTER_OPTIONS.map((option) => {
            const count = initialProjects.filter((p) =>
              matchesFilter(p, option)
            ).length;
            const active = activeFilter === option;
            return (
              <button
                key={option}
                type="button"
                onClick={() => setActiveFilter(option)}
                className={`inline-flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-bold transition ${
                  active
                    ? "bg-[#1E327C] text-[#FACC15] shadow-sm"
                    : "bg-slate-100 text-slate-700 hover:bg-slate-200"
                }`}
              >
                <span>{option}</span>
                <span
                  className={`rounded-full px-1.5 py-0.5 text-[10px] ${
                    active
                      ? "bg-[#FACC15] text-[#0F172A]"
                      : "bg-white text-slate-600"
                  }`}
                >
                  {count}
                </span>
              </button>
            );
          })}
        </div>

        {/* Neighborhood / Keyword Search */}
        <div className="relative w-full lg:w-72">
          <Search className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search Elmont, Garden City, Queens..."
            className="w-full rounded-xl border border-slate-300 bg-slate-50 py-2.5 pl-10 pr-4 text-sm text-slate-900 outline-none focus:border-[#1E327C] focus:bg-white"
          />
        </div>
      </div>

      {/* Results Count */}
      <p className="mt-5 text-xs font-semibold text-slate-500 uppercase tracking-wider">
        Showing {filteredProjects.length} of {initialProjects.length} Projects &amp; Properties
      </p>

      {/* Grid */}
      {filteredProjects.length === 0 ? (
        <div className="mt-8 rounded-2xl border border-dashed border-slate-300 bg-white p-12 text-center">
          <p className="text-lg font-extrabold text-[#0F172A]">
            No matching projects found
          </p>
          <p className="mt-2 text-sm text-slate-600">
            Try clearing your search or selecting &ldquo;All&rdquo; to view our full Long Island &amp; NYC portfolio.
          </p>
          <button
            type="button"
            onClick={() => {
              setActiveFilter("All");
              setSearchQuery("");
            }}
            className="mt-4 rounded-xl bg-[#1E327C] px-5 py-2.5 text-xs font-bold text-white"
          >
            Reset Filters
          </button>
        </div>
      ) : (
        <div className="mt-6 grid gap-7 md:grid-cols-2 lg:grid-cols-3">
          {filteredProjects.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>
      )}
    </div>
  );
}
