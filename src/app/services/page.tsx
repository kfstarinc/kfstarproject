import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, CheckCircle2, Phone } from "lucide-react";
import { BRAND } from "@/lib/brand";
import { SERVICES_DATA } from "@/lib/services-data";
import { LeadForm } from "@/components/LeadForm";

export const metadata: Metadata = {
  title: {
    absolute:
      "Construction & Real Estate Services in Elmont & Long Island, NY | K&F STAR INC",
  },
  description:
    "Explore K&F STAR INC services: New Custom Home Construction, Second-Story Dormers & Extensions, Gut Renovations, Kitchen/Bath/Basement Finishing, Real Estate Buy & Sell, and Property Investment across Long Island & NYC.",
  alternates: {
    canonical: "https://www.kfstarinc.com/services",
  },
  openGraph: {
    type: "website",
    url: "https://www.kfstarinc.com/services",
    title:
      "Construction & Real Estate Services in Elmont & Long Island, NY | K&F STAR INC",
    description:
      "Full-service general contracting, custom home building, remodeling, and BUY, SELL & INVEST real estate in Long Island & NYC.",
    images: [
      {
        url: "https://www.kfstarinc.com/og-image.png",
        width: 1200,
        height: 630,
        alt: "K&F STAR INC Services Hub",
      },
    ],
  },
};

export default function ServicesHubPage() {
  const constructionServices = SERVICES_DATA.filter(
    (s) => s.pillar === "Construction"
  );
  const realEstateServices = SERVICES_DATA.filter(
    (s) => s.pillar === "Real Estate"
  );

  return (
    <div>
      {/* Hero */}
      <section className="bg-[#0F172A] py-16 text-white sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <span className="inline-block rounded-full bg-[#FACC15] px-3.5 py-1 text-xs font-black tracking-widest text-[#0F172A] uppercase">
            Full-Scope Capabilities
          </span>
          <h1 className="mt-4 max-w-3xl font-serif-brand text-3xl font-extrabold sm:text-5xl">
            Custom Construction, Remodeling &amp; Real Estate Services
          </h1>
          <p className="mt-4 max-w-2xl text-base text-slate-300 sm:text-lg">
            Select any specialized service below to review our scope of work,
            Long Island material standards, permitting support, FAQs, and request a
            tailored estimate.
          </p>
        </div>
      </section>

      {/* Construction Pillar */}
      <section className="bg-white py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-end justify-between gap-4 border-b border-slate-200 pb-4">
            <div>
              <span className="text-xs font-extrabold tracking-widest text-[#1E327C] uppercase">
                Pillar 01
              </span>
              <h2 className="mt-1 font-serif-brand text-2xl font-extrabold text-[#0F172A] sm:text-3xl">
                General Contracting &amp; Custom Construction
              </h2>
            </div>
            <span className="text-xs font-semibold text-slate-500">
              Long Island • NYC • Orange • Dutchess • Albany • Saratoga • Schenectady
            </span>
          </div>

          <div className="mt-8 grid gap-8 md:grid-cols-2">
            {constructionServices.map((service) => (
              <div
                key={service.slug}
                className="group flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition hover:shadow-xl"
              >
                <div className="relative h-56 overflow-hidden">
                  <img
                    src={service.heroImage}
                    alt={`${service.title} in Long Island & NYC — K&F STAR INC`}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0F172A]/85 via-transparent to-transparent" />
                  <span className="absolute left-4 top-4 rounded-md bg-[#1E327C] px-3 py-1 text-xs font-bold text-[#FACC15]">
                    {service.badge}
                  </span>
                  <p className="absolute bottom-3 left-4 text-xs font-semibold text-slate-200">
                    Typical Timeline: {service.estimatedTimeline}
                  </p>
                </div>

                <div className="flex flex-1 flex-col p-6">
                  <h3 className="text-xl font-extrabold text-[#0F172A]">
                    {service.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">
                    {service.overview}
                  </p>

                  <ul className="mt-4 space-y-1.5 text-xs text-slate-700">
                    {service.scopeOfWork.slice(0, 3).map((item) => (
                      <li key={item.title} className="flex items-start gap-2">
                        <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#1E327C]" />
                        <span className="font-semibold">{item.title}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-auto pt-6">
                    <Link
                      href={`/services/${service.slug}`}
                      className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#1E327C] px-5 py-3 text-sm font-bold text-white transition hover:bg-[#152459]"
                    >
                      <span>View Scope, Standards &amp; FAQs</span>
                      <ArrowRight className="h-4 w-4 text-[#FACC15]" />
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Real Estate Pillar */}
      <section className="border-t border-slate-200 bg-slate-50 py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-end justify-between gap-4 border-b border-slate-200 pb-4">
            <div>
              <span className="text-xs font-extrabold tracking-widest text-[#1E327C] uppercase">
                Pillar 02 • BUY, SELL &amp; INVEST
              </span>
              <h2 className="mt-1 font-serif-brand text-2xl font-extrabold text-[#0F172A] sm:text-3xl">
                Real Estate Brokerage &amp; Property Development
              </h2>
            </div>
            <a
              href={BRAND.phoneHref}
              className="inline-flex items-center gap-1.5 text-sm font-bold text-[#1E327C]"
            >
              <Phone className="h-4 w-4" />
              <span>{BRAND.phoneDisplay}</span>
            </a>
          </div>

          <div className="mt-8 grid gap-8 md:grid-cols-2">
            {realEstateServices.map((service) => (
              <div
                key={service.slug}
                className="group flex flex-col overflow-hidden rounded-2xl border border-[#1E327C]/20 bg-white shadow-sm transition hover:shadow-xl"
              >
                <div className="relative h-56 overflow-hidden">
                  <img
                    src={service.heroImage}
                    alt={`${service.title} in Long Island & NYC — K&F STAR INC`}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0F172A]/85 via-transparent to-transparent" />
                  <span className="absolute left-4 top-4 rounded-md bg-[#FACC15] px-3 py-1 text-xs font-extrabold text-[#0F172A]">
                    {service.badge}
                  </span>
                  <p className="absolute bottom-3 left-4 text-xs font-semibold text-slate-200">
                    {service.startingScope}
                  </p>
                </div>

                <div className="flex flex-1 flex-col p-6">
                  <h3 className="text-xl font-extrabold text-[#0F172A]">
                    {service.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">
                    {service.overview}
                  </p>

                  <ul className="mt-4 space-y-1.5 text-xs text-slate-700">
                    {service.scopeOfWork.map((item) => (
                      <li key={item.title} className="flex items-start gap-2">
                        <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#1E327C]" />
                        <span className="font-semibold">{item.title}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-auto pt-6">
                    <Link
                      href={`/services/${service.slug}`}
                      className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#FACC15] px-5 py-3 text-sm font-extrabold text-[#0F172A] transition hover:bg-[#EAB308]"
                    >
                      <span>Explore {service.shortTitle}</span>
                      <ArrowRight className="h-4 w-4" />
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Quote Section */}
      <section className="bg-[#1E327C] py-16">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <LeadForm
            sourcePage="/services"
            heading="Request a Service Estimate or Real Estate Consultation"
            subheading="Not sure which scope fits your lot or budget? Our team will guide you clearly."
          />
        </div>
      </section>
    </div>
  );
}
