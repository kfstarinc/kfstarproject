import Link from "next/link";
import {
  ArrowRight,
  Building2,
  CheckCircle2,
  Compass,
  MapPin,
  Phone,
  ShieldCheck,
} from "lucide-react";
import { BRAND } from "@/lib/brand";
import { LeadForm } from "@/components/LeadForm";

export interface SeoLandingConfig {
  slug: string;
  badge: string;
  h1: string;
  lead: string;
  areaLabel: string;
  heroImage: string;
  highlightsTitle: string;
  highlights: string[];
  sections: {
    heading: string;
    body: string;
  }[];
  relatedServiceSlug: string;
  relatedServiceLabel: string;
  projectFilterHref: string;
  projectFilterLabel: string;
  defaultServiceOption: string;
}

export function SeoLandingPage({ config }: { config: SeoLandingConfig }) {
  return (
    <div>
      {/* Hero Banner */}
      <section className="relative overflow-hidden bg-[#0F172A] py-16 text-white sm:py-20">
        <img
          src={config.heroImage}
          alt={config.h1}
          className="absolute inset-0 h-full w-full object-cover opacity-20"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#0F172A] via-[#1E327C]/85 to-[#0F172A]/80" />

        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="inline-flex flex-wrap items-center gap-2 rounded-full border border-[#FACC15]/50 bg-[#1E327C]/90 px-3.5 py-1 text-xs font-extrabold tracking-wider text-[#FACC15] uppercase">
            <span>{config.badge}</span>
            <span>•</span>
            <span>{BRAND.tagline}</span>
          </div>

          <h1 className="mt-4 max-w-3xl font-serif-brand text-3xl font-extrabold leading-tight sm:text-5xl">
            {config.h1}
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-slate-200 sm:text-lg">
            {config.lead}
          </p>

          <div className="mt-7 flex flex-wrap items-center gap-3">
            <Link
              href="/contact#estimate-form"
              className="inline-flex items-center gap-2 rounded-xl bg-[#FACC15] px-6 py-3.5 text-sm font-extrabold text-[#0F172A] shadow hover:bg-[#EAB308]"
            >
              <span>Get a Free Estimate</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              href={config.projectFilterHref}
              className="inline-flex items-center gap-2 rounded-xl border border-white/30 bg-white/10 px-6 py-3.5 text-sm font-bold text-white hover:border-[#FACC15]"
            >
              <Building2 className="h-4 w-4 text-[#FACC15]" />
              <span>{config.projectFilterLabel}</span>
            </Link>
            <Link
              href={`/services/${config.relatedServiceSlug}`}
              className="inline-flex items-center gap-2 rounded-xl border border-white/25 px-5 py-3.5 text-sm font-bold text-slate-100 hover:border-[#FACC15]"
            >
              <Compass className="h-4 w-4 text-[#FACC15]" />
              <span>{config.relatedServiceLabel}</span>
            </Link>
          </div>
        </div>
      </section>

      {/* Main Content + Estimate Form */}
      <section className="bg-white py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-12 lg:grid-cols-12">
            <div className="space-y-8 lg:col-span-7">
              <div className="flex items-center gap-2 text-xs font-extrabold tracking-widest text-[#1E327C] uppercase">
                <MapPin className="h-4 w-4" />
                <span>{config.areaLabel}</span>
              </div>

              {config.sections.map((sec) => (
                <div key={sec.heading}>
                  <h2 className="font-serif-brand text-2xl font-extrabold text-[#0F172A]">
                    {sec.heading}
                  </h2>
                  <p className="mt-2.5 text-base leading-relaxed text-slate-600">
                    {sec.body}
                  </p>
                </div>
              ))}

              <div className="rounded-2xl border border-[#1E327C]/20 bg-[#1E327C]/5 p-6 sm:p-8">
                <h2 className="flex items-center gap-2 text-sm font-extrabold tracking-wider text-[#1E327C] uppercase">
                  <ShieldCheck className="h-4 w-4" />
                  <span>{config.highlightsTitle}</span>
                </h2>
                <ul className="mt-4 space-y-3 text-sm text-slate-800">
                  {config.highlights.map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#1E327C]" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Quick Internal Navigation Links */}
              <div className="grid gap-4 sm:grid-cols-3">
                <Link
                  href="/projects"
                  className="rounded-xl border border-slate-200 bg-slate-50 p-4 transition hover:border-[#1E327C] hover:bg-white"
                >
                  <p className="text-xs font-extrabold text-[#1E327C] uppercase">
                    Portfolio
                  </p>
                  <p className="mt-1 text-sm font-bold text-[#0F172A]">
                    View All Projects →
                  </p>
                </Link>
                <Link
                  href="/services"
                  className="rounded-xl border border-slate-200 bg-slate-50 p-4 transition hover:border-[#1E327C] hover:bg-white"
                >
                  <p className="text-xs font-extrabold text-[#1E327C] uppercase">
                    Capabilities
                  </p>
                  <p className="mt-1 text-sm font-bold text-[#0F172A]">
                    Explore All Services →
                  </p>
                </Link>
                <Link
                  href="/contact"
                  className="rounded-xl border border-slate-200 bg-slate-50 p-4 transition hover:border-[#1E327C] hover:bg-white"
                >
                  <p className="text-xs font-extrabold text-[#1E327C] uppercase">
                    Consultation
                  </p>
                  <p className="mt-1 text-sm font-bold text-[#0F172A]">
                    Contact Our Office →
                  </p>
                </Link>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="sticky top-28 space-y-5">
                <LeadForm
                  sourcePage={`/${config.slug}`}
                  defaultService={config.defaultServiceOption}
                  heading="Request a Free Consultation"
                  subheading={`Speak with ${BRAND.name} about your project or property in ${config.areaLabel}.`}
                />
                <div className="rounded-2xl bg-[#0F172A] p-5 text-white">
                  <p className="text-xs font-extrabold tracking-wider text-[#FACC15] uppercase">
                    Direct Office Line
                  </p>
                  <p className="mt-1 text-xs text-slate-300">{BRAND.address}</p>
                  <a
                    href={BRAND.phoneHref}
                    className="mt-3 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-white/10 px-4 py-2.5 text-sm font-bold text-white hover:bg-[#1E327C]"
                  >
                    <Phone className="h-4 w-4 text-[#FACC15]" />
                    <span>{BRAND.phoneDisplay}</span>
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
