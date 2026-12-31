import Link from "next/link";
import { ArrowRight, Bath, BedDouble, Maximize2, MapPin } from "lucide-react";
import type { Project } from "@/lib/types";

export function getStatusBadgeStyle(status: Project["status"]) {
  switch (status) {
    case "New Construction":
      return "bg-[#1E327C] text-[#FACC15] border-[#FACC15]/40";
    case "For Sale":
      return "bg-[#FACC15] text-[#0F172A] border-[#EAB308]";
    case "In Progress":
      return "bg-amber-500 text-white border-amber-400";
    case "Completed":
    default:
      return "bg-emerald-600 text-white border-emerald-500";
  }
}

export function ProjectCard({ project }: { project: Project }) {
  return (
    <article className="group relative flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1.5 hover:border-[#1E327C]/30 hover:shadow-2xl">
      <div className="h-1 w-full bg-gradient-to-r from-[#1E327C] via-[#FACC15] to-[#1E327C] opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
      {/* Cover Image + Status Ribbon */}
      <div className="relative h-60 w-full overflow-hidden bg-slate-100">
        <img
          src={project.coverImage}
          alt={`${project.title} — ${project.category} in ${project.location} (${project.status})`}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0F172A]/80 via-[#0F172A]/20 to-transparent" />

        {/* Status Ribbon */}
        <span
          className={`absolute left-3.5 top-3.5 inline-flex items-center gap-1.5 rounded-md border px-3 py-1 text-[11px] font-extrabold tracking-wider uppercase shadow ${getStatusBadgeStyle(
            project.status
          )}`}
        >
          {(project.status === "New Construction" ||
            project.status === "For Sale" ||
            project.status === "In Progress") && (
            <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-current" />
          )}
          {project.status}
        </span>

        {/* Category Pill */}
        <span className="absolute right-3.5 top-3.5 rounded-md bg-[#0F172A]/80 px-2.5 py-1 text-[11px] font-semibold text-white backdrop-blur-sm">
          {project.category}
        </span>

        {/* Bottom Overlay Price / Neighborhood */}
        <div className="absolute inset-x-3.5 bottom-3 flex items-end justify-between gap-2 text-white">
          <div className="flex items-center gap-1.5 text-xs font-semibold text-slate-100">
            <MapPin className="h-3.5 w-3.5 shrink-0 text-[#FACC15]" />
            <span>{project.location}</span>
          </div>
          {project.price && (
            <span className="rounded-md bg-[#FACC15] px-2.5 py-1 text-xs font-extrabold text-[#0F172A] shadow">
              {project.price}
            </span>
          )}
        </div>
      </div>

      {/* Content */}
      <div className="flex flex-1 flex-col p-5">
        <h3 className="text-lg font-extrabold leading-snug text-[#0F172A] transition group-hover:text-[#1E327C]">
          <Link href={`/projects/${project.id}`}>{project.title}</Link>
        </h3>
        <p className="mt-2 line-clamp-2 text-sm text-slate-600">
          {project.summary || project.description}
        </p>

        {/* Property Specs Grid */}
        <div className="mt-4 grid grid-cols-3 gap-2 rounded-xl bg-slate-50 p-3 text-center border border-slate-100">
          <div className="flex flex-col items-center">
            <BedDouble className="h-4 w-4 text-[#1E327C]" />
            <span className="mt-1 text-xs font-bold text-slate-900">
              {project.bedrooms} Beds
            </span>
          </div>
          <div className="flex flex-col items-center border-x border-slate-200">
            <Bath className="h-4 w-4 text-[#1E327C]" />
            <span className="mt-1 text-xs font-bold text-slate-900">
              {project.bathrooms} Baths
            </span>
          </div>
          <div className="flex flex-col items-center">
            <Maximize2 className="h-4 w-4 text-[#1E327C]" />
            <span className="mt-1 text-xs font-bold text-slate-900">
              {project.sqft}
            </span>
          </div>
        </div>

        <div className="mt-3 flex items-center justify-between text-xs text-slate-500">
          <span>Lot: {project.lotSize}</span>
          <span className="font-semibold text-[#1E327C]">{project.buildType}</span>
        </div>

        <div className="mt-auto pt-4">
          <Link
            href={`/projects/${project.id}`}
            className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#1E327C] px-4 py-2.5 text-sm font-bold text-white transition hover:bg-[#152459]"
          >
            <span>View Full Project</span>
            <ArrowRight className="h-4 w-4 text-[#FACC15]" />
          </Link>
        </div>
      </div>
    </article>
  );
}
