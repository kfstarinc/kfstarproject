import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  Bath,
  BedDouble,
  Calendar,
  CheckCircle2,
  Hammer,
  MapPin,
  Maximize2,
  Phone,
  Ruler,
} from "lucide-react";
import { BRAND } from "@/lib/brand";
import { getProjectById } from "@/lib/store";
import { getStatusBadgeStyle } from "@/components/ProjectCard";
import { ProjectGalleryLightbox } from "@/components/ProjectGalleryLightbox";
import { LeadForm } from "@/components/LeadForm";

export const dynamic = "force-dynamic";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}): Promise<Metadata> {
  const { id } = await params;
  const project = await getProjectById(id);
  if (!project) return { title: { absolute: "Project Not Found | K&F STAR INC" } };
  const title = `${project.title} in ${project.location} | K&F STAR INC`;
  const description = project.summary || project.description;
  const canonical = `https://www.kfstarinc.com/projects/${project.id}`;
  const ogImg = project.coverImage.startsWith("http")
    ? project.coverImage
    : "https://www.kfstarinc.com/og-image.png";

  return {
    title: { absolute: title },
    description,
    alternates: { canonical },
    openGraph: {
      type: "article",
      url: canonical,
      title,
      description,
      images: [
        {
          url: ogImg,
          width: 1600,
          height: 1067,
          alt: `${project.title} — ${project.category} in ${project.location}`,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [ogImg],
    },
  };
}

export default async function ProjectDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const project = await getProjectById(id);

  if (!project) {
    notFound();
  }

  return (
    <div className="bg-slate-50 pb-16">
      {/* Top Header Strip */}
      <section className="bg-[#0F172A] py-12 text-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Link
            href="/projects"
            className="inline-flex items-center gap-1.5 text-xs font-bold tracking-wider text-[#FACC15] uppercase hover:underline"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>Back to Portfolio &amp; Properties</span>
          </Link>

          <div className="mt-4 flex flex-wrap items-start justify-between gap-4">
            <div>
              <div className="flex flex-wrap items-center gap-2.5">
                <span
                  className={`rounded-md border px-3 py-1 text-xs font-extrabold uppercase tracking-wider ${getStatusBadgeStyle(
                    project.status
                  )}`}
                >
                  {project.status}
                </span>
                <span className="rounded-md bg-white/10 px-3 py-1 text-xs font-semibold text-slate-200">
                  {project.category}
                </span>
              </div>

              <h1 className="mt-3 font-serif-brand text-3xl font-extrabold sm:text-4xl">
                {project.title}
              </h1>

              <p className="mt-2 flex items-center gap-2 text-sm font-medium text-slate-300">
                <MapPin className="h-4 w-4 text-[#FACC15]" />
                <span>{project.location}</span>
              </p>
            </div>

            {project.price && (
              <div className="rounded-2xl border border-[#FACC15]/40 bg-[#1E327C] px-6 py-4 text-right">
                <p className="text-[11px] font-bold tracking-wider text-[#FACC15] uppercase">
                  Price / Valuation
                </p>
                <p className="mt-0.5 font-serif-brand text-2xl font-extrabold text-white sm:text-3xl">
                  {project.price}
                </p>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="mx-auto max-w-7xl px-4 pt-10 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-12">
          {/* Left Column: Gallery + Details */}
          <div className="space-y-8 lg:col-span-7">
            <ProjectGalleryLightbox
              images={project.gallery}
              title={project.title}
              location={project.location}
              category={project.category}
            />

            {/* Quick Property Specs Bar */}
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
              <div className="rounded-xl border border-slate-200 bg-white p-4 text-center shadow-sm">
                <BedDouble className="mx-auto h-5 w-5 text-[#1E327C]" />
                <p className="mt-1.5 text-lg font-extrabold text-[#0F172A]">
                  {project.bedrooms}
                </p>
                <p className="text-xs font-semibold text-slate-500">Bedrooms</p>
              </div>
              <div className="rounded-xl border border-slate-200 bg-white p-4 text-center shadow-sm">
                <Bath className="mx-auto h-5 w-5 text-[#1E327C]" />
                <p className="mt-1.5 text-lg font-extrabold text-[#0F172A]">
                  {project.bathrooms}
                </p>
                <p className="text-xs font-semibold text-slate-500">Bathrooms</p>
              </div>
              <div className="rounded-xl border border-slate-200 bg-white p-4 text-center shadow-sm">
                <Maximize2 className="mx-auto h-5 w-5 text-[#1E327C]" />
                <p className="mt-1.5 text-lg font-extrabold text-[#0F172A]">
                  {project.sqft}
                </p>
                <p className="text-xs font-semibold text-slate-500">Living Area</p>
              </div>
              <div className="rounded-xl border border-slate-200 bg-white p-4 text-center shadow-sm">
                <Ruler className="mx-auto h-5 w-5 text-[#1E327C]" />
                <p className="mt-1.5 text-lg font-extrabold text-[#0F172A]">
                  {project.lotSize}
                </p>
                <p className="text-xs font-semibold text-slate-500">Lot Size</p>
              </div>
            </div>

            {/* Construction Timeline & Progress */}
            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2 text-sm font-extrabold text-[#0F172A]">
                  <Calendar className="h-4 w-4 text-[#1E327C]" />
                  <span>Construction Status &amp; Timeline</span>
                </div>
                <span className="text-xs font-bold text-[#1E327C]">
                  {project.completionPercent}% Complete
                </span>
              </div>
              <p className="mt-2 text-sm font-medium text-slate-600">
                {project.timeline} • <span className="text-[#0F172A] font-semibold">{project.buildType}</span>
              </p>
              <div className="mt-3 h-3 w-full overflow-hidden rounded-full bg-slate-100">
                <div
                  className="h-full rounded-full bg-gradient-to-r from-[#1E327C] to-[#FACC15]"
                  style={{ width: `${project.completionPercent}%` }}
                />
              </div>
            </div>

            {/* Full Architectural Overview */}
            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
              <h2 className="font-serif-brand text-2xl font-extrabold text-[#0F172A]">
                Architectural Overview
              </h2>
              <p className="mt-3 whitespace-pre-line text-base leading-relaxed text-slate-600">
                {project.description}
              </p>

              {/* Architectural Highlights */}
              {project.highlights && project.highlights.length > 0 && (
                <div className="mt-8 border-t border-slate-100 pt-6">
                  <h3 className="flex items-center gap-2 text-sm font-extrabold tracking-wider text-[#1E327C] uppercase">
                    <Hammer className="h-4 w-4" />
                    <span>Architectural &amp; Construction Highlights</span>
                  </h3>
                  <ul className="mt-4 grid gap-3 sm:grid-cols-2">
                    {project.highlights.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2.5 text-sm text-slate-700"
                      >
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#1E327C]" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>

            {/* Floor Plan Breakdown Specs */}
            {project.floorPlanSpecs && project.floorPlanSpecs.length > 0 && (
              <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
                <h2 className="font-serif-brand text-2xl font-extrabold text-[#0F172A]">
                  Floor Plan &amp; Layout Specifications
                </h2>
                <div className="mt-4 divide-y divide-slate-100">
                  {project.floorPlanSpecs.map((spec) => (
                    <div
                      key={spec.label}
                      className="grid gap-1 py-3.5 sm:grid-cols-3 sm:gap-4"
                    >
                      <span className="text-xs font-extrabold tracking-wider text-[#1E327C] uppercase">
                        {spec.label}
                      </span>
                      <span className="text-sm font-medium text-slate-700 sm:col-span-2">
                        {spec.value}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Right Column: Inquire About This Property / Build Similar */}
          <div className="lg:col-span-5">
            <div className="sticky top-28 space-y-6">
              <LeadForm
                sourcePage={`/projects/${project.id}`}
                projectId={project.id}
                projectTitle={project.title}
                defaultService={
                  project.status === "For Sale"
                    ? "Buy or Sell Real Estate (Long Island / NYC)"
                    : "New Custom Home Construction"
                }
                heading="Inquire About This Property / Build Similar"
                subheading={`Interested in ${project.title}? Schedule a private tour or get a custom estimate to build this style on your own lot.`}
                submitLabel="Send Property / Build Inquiry"
              />

              <div className="rounded-2xl bg-[#1E327C] p-6 text-white shadow-lg">
                <p className="text-xs font-extrabold tracking-wider text-[#FACC15] uppercase">
                  Direct Builder &amp; Sales Desk
                </p>
                <p className="mt-2 text-sm text-slate-200">
                  Speak directly with K&amp;F STAR INC regarding walkthroughs,
                  floor plans, or financing options.
                </p>
                <div className="mt-4 flex flex-col gap-2">
                  <a
                    href={BRAND.phoneHref}
                    className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#FACC15] px-4 py-3 text-sm font-extrabold text-[#0F172A]"
                  >
                    <Phone className="h-4 w-4" />
                    <span>Call {BRAND.phoneDisplay}</span>
                  </a>
                  <a
                    href={BRAND.whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 rounded-xl bg-emerald-600 px-4 py-3 text-sm font-bold text-white"
                  >
                    <span>WhatsApp About This Project</span>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
