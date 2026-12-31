"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import {
  ArrowLeft,
  ArrowRight,
  Bath,
  BedDouble,
  Building2,
  ChevronLeft,
  ChevronRight,
  Compass,
  Hammer,
  Home,
  KeyRound,
  Layers,
  MapPin,
  Maximize2,
  PaintBucket,
  TrendingUp,
} from "lucide-react";
import type { Project, ServiceDetail } from "@/lib/types";
import { getStatusBadgeStyle } from "./ProjectCard";

const HERO_SLIDES = [
  {
    image:
      "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1800&q=85",
    caption: "Custom Center-Hall Colonials • Elmont & Nassau County",
    subBadge: "Ground-Up Custom Homes",
  },
  {
    image:
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1800&q=85",
    caption: "Luxury Transitional Estates • Garden City & Long Island",
    subBadge: "Turnkey Properties For Sale",
  },
  {
    image:
      "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=1800&q=85",
    caption: "Complete Gut Renovations, Dormers & Investment Builds",
    subBadge: "Design • Build • Invest",
  },
];

export function HeroSlider() {
  const [activeSlide, setActiveSlide] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 6500);
    return () => clearInterval(timer);
  }, []);

  const current = HERO_SLIDES[activeSlide];

  return (
    <section className="relative flex min-h-[84vh] items-center overflow-hidden bg-[#0F172A] text-white">
      {/* Background Slides */}
      {HERO_SLIDES.map((slide, index) => (
        <div
          key={slide.image}
          className={`absolute inset-0 transition-opacity duration-1000 ${
            index === activeSlide ? "opacity-100" : "opacity-0"
          }`}
        >
          <img
            src={slide.image}
            alt={`${slide.caption} — K&F STAR INC`}
            loading={index === 0 ? "eager" : "lazy"}
            className={`h-full w-full object-cover object-center ${
              index === activeSlide ? "animate-ken-burns" : "scale-105"
            }`}
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#0F172A]/95 via-[#1E327C]/80 to-[#0F172A]/55" />
          <div className="absolute inset-0 bg-architectural-grid opacity-30" />
        </div>
      ))}

      {/* Content */}
      <div className="relative z-10 mx-auto w-full max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          {/* BUY, SELL & INVEST Banner Badge */}
          <div className="animate-slide-in-left mb-5 inline-flex flex-wrap items-center gap-2.5 rounded-full border border-[#FACC15]/50 bg-[#1E327C]/90 px-4 py-1.5 shadow-lg backdrop-blur-sm">
            <span className="font-serif-brand rounded-full bg-[#FACC15] px-3 py-0.5 text-xs font-black tracking-widest text-[#0F172A] uppercase">
              BUY, SELL &amp; INVEST
            </span>
            <span className="text-xs font-semibold tracking-wide text-slate-100 sm:text-sm">
              {current.subBadge} • Elmont, Long Island &amp; NYC
            </span>
          </div>

          <h1
            className="animate-fade-in-up font-serif-brand text-3xl font-extrabold leading-tight tracking-tight text-white sm:text-5xl lg:text-[3.35rem]"
            style={{ animationDelay: "120ms" }}
          >
            Custom Home Builders, Remodeling &amp; Real Estate Investment in Long Island &amp; NYC
          </h1>

          <p
            className="animate-fade-in-up mt-5 max-w-2xl text-base leading-relaxed text-slate-200 sm:text-lg"
            style={{ animationDelay: "220ms" }}
          >
            K&amp;F STAR INC unites licensed ground-up construction and full-service
            real estate brokerage under one roof. From custom homes and second-story
            dormers to acquiring, renovating, and selling high-value Long Island &amp;
            Queens properties—we build lasting equity.
          </p>

          {/* Dual CTAs */}
          <div
            className="animate-fade-in-up mt-8 flex flex-wrap items-center gap-4"
            style={{ animationDelay: "320ms" }}
          >
            <a
              href="#quick-estimate"
              className="btn-shimmer inline-flex items-center gap-2.5 rounded-xl bg-[#FACC15] px-7 py-4 text-base font-extrabold text-[#0F172A] shadow-xl transition hover:bg-[#EAB308] hover:scale-[1.03]"
            >
              <span>Get a Free Estimate</span>
              <ArrowRight className="h-5 w-5" />
            </a>
            <Link
              href="/projects?filter=New+Construction"
              className="inline-flex items-center gap-2.5 rounded-xl border-2 border-white/70 bg-[#1E327C]/70 px-7 py-4 text-base font-bold text-white backdrop-blur-sm transition hover:border-[#FACC15] hover:bg-[#1E327C] hover:scale-[1.02]"
            >
              <Building2 className="h-5 w-5 text-[#FACC15]" />
              <span>View New Constructions</span>
            </Link>
          </div>

          {/* Slide Progress Bar */}
          <div className="mt-8 h-0.5 w-full overflow-hidden rounded-full bg-white/15">
            <div
              key={activeSlide}
              className="animate-hero-progress h-full bg-gradient-to-r from-[#FACC15] to-amber-300"
            />
          </div>

          {/* Slide Caption + Controls */}
          <div className="mt-10 flex flex-wrap items-center justify-between gap-4 border-t border-white/15 pt-5">
            <div className="flex items-center gap-2 text-xs font-medium text-slate-300 sm:text-sm">
              <MapPin className="h-4 w-4 text-[#FACC15]" />
              <span>{current.caption}</span>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                aria-label="Previous hero slide"
                onClick={() =>
                  setActiveSlide(
                    (prev) => (prev - 1 + HERO_SLIDES.length) % HERO_SLIDES.length
                  )
                }
                className="rounded-lg border border-white/25 bg-white/10 p-2 text-white transition hover:bg-[#FACC15] hover:text-[#0F172A]"
              >
                <ChevronLeft className="h-4 w-4" />
              </button>
              {HERO_SLIDES.map((_, idx) => (
                <button
                  key={idx}
                  type="button"
                  aria-label={`Go to slide ${idx + 1}`}
                  onClick={() => setActiveSlide(idx)}
                  className={`h-2.5 rounded-full transition-all ${
                    idx === activeSlide
                      ? "w-8 bg-[#FACC15]"
                      : "w-2.5 bg-white/40 hover:bg-white/70"
                  }`}
                />
              ))}
              <button
                type="button"
                aria-label="Next hero slide"
                onClick={() =>
                  setActiveSlide((prev) => (prev + 1) % HERO_SLIDES.length)
                }
                className="rounded-lg border border-white/25 bg-white/10 p-2 text-white transition hover:bg-[#FACC15] hover:text-[#0F172A]"
              >
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export function FeaturedProjectsCarousel({ projects }: { projects: Project[] }) {
  const showcased = projects.slice(0, 6);
  const [startIndex, setStartIndex] = useState(0);

  if (showcased.length === 0) return null;

  const visibleCount = Math.min(3, showcased.length);
  const visibleItems: Project[] = [];
  for (let i = 0; i < visibleCount; i++) {
    visibleItems.push(showcased[(startIndex + i) % showcased.length]);
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <span className="inline-block rounded-full bg-[#1E327C]/10 px-3.5 py-1 text-xs font-extrabold tracking-widest text-[#1E327C] uppercase">
            Live Portfolio &amp; Available Properties
          </span>
          <h2 className="mt-2 font-serif-brand text-3xl font-extrabold text-[#0F172A] sm:text-4xl">
            Featured New Constructions &amp; Properties For Sale
          </h2>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            aria-label="Previous projects"
            onClick={() =>
              setStartIndex(
                (prev) => (prev - 1 + showcased.length) % showcased.length
              )
            }
            className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-slate-300 bg-white text-[#1E327C] shadow-sm transition hover:bg-[#1E327C] hover:text-white"
          >
            <ArrowLeft className="h-4 w-4" />
          </button>
          <button
            type="button"
            aria-label="Next projects"
            onClick={() =>
              setStartIndex((prev) => (prev + 1) % showcased.length)
            }
            className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-slate-300 bg-white text-[#1E327C] shadow-sm transition hover:bg-[#1E327C] hover:text-white"
          >
            <ArrowRight className="h-4 w-4" />
          </button>
          <Link
            href="/projects"
            className="ml-2 inline-flex items-center gap-1.5 rounded-xl bg-[#1E327C] px-4 py-2.5 text-xs font-bold text-white uppercase tracking-wider hover:bg-[#152459]"
          >
            <span>All {projects.length} Projects</span>
            <ArrowRight className="h-3.5 w-3.5 text-[#FACC15]" />
          </Link>
        </div>
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {visibleItems.map((project, idx) => (
          <article
            key={`${project.id}-${startIndex}`}
            style={{ animationDelay: `${idx * 90}ms` }}
            className="animate-scale-in group flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1.5 hover:border-[#1E327C]/30 hover:shadow-2xl"
          >
            <div className="relative h-60 overflow-hidden bg-slate-100">
              <img
                src={project.coverImage}
                alt={`${project.title} — ${project.category} in ${project.location} (${project.status})`}
                loading="lazy"
                className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0F172A]/80 via-transparent to-transparent" />
              <span
                className={`absolute left-3.5 top-3.5 inline-flex items-center gap-1.5 rounded-md border px-3 py-1 text-[11px] font-extrabold tracking-wider uppercase shadow ${getStatusBadgeStyle(
                  project.status
                )}`}
              >
                <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-current" />
                {project.status}
              </span>
              {project.price && (
                <span className="absolute right-3.5 bottom-3 rounded-md bg-[#FACC15] px-2.5 py-1 text-xs font-extrabold text-[#0F172A] shadow">
                  {project.price}
                </span>
              )}
              <div className="absolute bottom-3 left-3.5 flex items-center gap-1 text-xs font-semibold text-white">
                <MapPin className="h-3.5 w-3.5 text-[#FACC15]" />
                <span>{project.neighborhood}</span>
              </div>
            </div>

            <div className="flex flex-1 flex-col p-5">
              <h3 className="text-lg font-extrabold text-[#0F172A] group-hover:text-[#1E327C]">
                <Link href={`/projects/${project.id}`}>{project.title}</Link>
              </h3>
              <p className="mt-2 line-clamp-2 text-sm text-slate-600">
                {project.summary}
              </p>

              <div className="mt-4 grid grid-cols-3 gap-2 rounded-xl bg-slate-50 p-2.5 text-center text-xs font-bold text-slate-800 border border-slate-100">
                <span className="inline-flex items-center justify-center gap-1">
                  <BedDouble className="h-3.5 w-3.5 text-[#1E327C]" />
                  {project.bedrooms} Bd
                </span>
                <span className="inline-flex items-center justify-center gap-1 border-x border-slate-200">
                  <Bath className="h-3.5 w-3.5 text-[#1E327C]" />
                  {project.bathrooms} Ba
                </span>
                <span className="inline-flex items-center justify-center gap-1">
                  <Maximize2 className="h-3.5 w-3.5 text-[#1E327C]" />
                  {project.sqft.replace(" sq ft", "")} sf
                </span>
              </div>

              <div className="mt-4 pt-2">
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
        ))}
      </div>
    </div>
  );
}

const SERVICE_ICONS: Record<string, React.ReactNode> = {
  "new-construction": <Home className="h-6 w-6" />,
  "extensions-dormers": <Layers className="h-6 w-6" />,
  "gut-renovations": <Hammer className="h-6 w-6" />,
  "kitchen-bath-basement": <PaintBucket className="h-6 w-6" />,
  "buy-sell": <KeyRound className="h-6 w-6" />,
  "real-estate-investing": <TrendingUp className="h-6 w-6" />,
};

export function InteractiveServicesGrid({
  services,
}: {
  services: ServiceDetail[];
}) {
  const [tab, setTab] = useState<"All" | "Construction" | "Real Estate">("All");

  const filtered =
    tab === "All" ? services : services.filter((s) => s.pillar === tab);

  return (
    <div>
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <span className="inline-block rounded-full bg-[#FACC15]/30 px-3.5 py-1 text-xs font-extrabold tracking-widest text-[#0F172A] uppercase">
            Design • Build • Buy • Sell • Invest
          </span>
          <h2 className="mt-2 font-serif-brand text-3xl font-extrabold text-[#0F172A] sm:text-4xl">
            Complete Construction &amp; Real Estate Solutions
          </h2>
        </div>

        {/* Interactive Pillar Filter */}
        <div className="inline-flex rounded-xl border border-slate-200 bg-slate-100 p-1">
          {(["All", "Construction", "Real Estate"] as const).map((item) => (
            <button
              key={item}
              type="button"
              onClick={() => setTab(item)}
              className={`rounded-lg px-4 py-2 text-xs font-extrabold uppercase tracking-wider transition ${
                tab === item
                  ? "bg-[#1E327C] text-[#FACC15] shadow-sm"
                  : "text-slate-600 hover:text-[#1E327C]"
              }`}
            >
              {item}
            </button>
          ))}
        </div>
      </div>

      <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {filtered.map((service, idx) => (
          <Link
            key={`${service.slug}-${tab}`}
            href={`/services/${service.slug}`}
            style={{ animationDelay: `${idx * 70}ms` }}
            className="animate-fade-in-up group flex flex-col rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition-all duration-300 hover:-translate-y-1.5 hover:border-[#1E327C]/40 hover:shadow-xl"
          >
            <div className="flex items-start justify-between gap-3">
              <div className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-[#1E327C] text-[#FACC15] shadow-md transition-all duration-300 group-hover:scale-110 group-hover:rotate-3">
                {SERVICE_ICONS[service.slug] || <Compass className="h-6 w-6" />}
              </div>
              <span
                className={`rounded-full px-3 py-1 text-[11px] font-extrabold uppercase tracking-wider ${
                  service.pillar === "Real Estate"
                    ? "bg-[#FACC15]/30 text-[#0F172A]"
                    : "bg-[#1E327C]/10 text-[#1E327C]"
                }`}
              >
                {service.pillar}
              </span>
            </div>

            <h3 className="mt-5 text-xl font-extrabold text-[#0F172A] group-hover:text-[#1E327C]">
              {service.title}
            </h3>
            <p className="mt-2 flex-1 text-sm leading-relaxed text-slate-600">
              {service.tagline}
            </p>

            <div className="mt-5 flex items-center justify-between border-t border-slate-100 pt-4 text-xs font-bold">
              <span className="text-slate-500">{service.estimatedTimeline}</span>
              <span className="inline-flex items-center gap-1 text-[#1E327C] group-hover:translate-x-1 transition-transform">
                Explore Scope <ArrowRight className="h-3.5 w-3.5" />
              </span>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
