import Link from "next/link";
import {
  Award,
  Building2,
  CheckCircle2,
  ClipboardCheck,
  Compass,
  FileCheck2,
  Hammer,
  KeyRound,
  MapPin,
  Phone,
  ShieldCheck,
  Star,
} from "lucide-react";
import { BRAND } from "@/lib/brand";
import { SERVICES_DATA } from "@/lib/services-data";
import { getProjects } from "@/lib/store";
import {
  FeaturedProjectsCarousel,
  HeroSlider,
  InteractiveServicesGrid,
} from "@/components/HomeInteractiveSections";
import { LeadForm } from "@/components/LeadForm";
import { RevealOnScroll } from "@/components/RevealOnScroll";

export const dynamic = "force-dynamic";

const CREDENTIALS = [
  {
    icon: ShieldCheck,
    title: "Licensed & Insured",
    desc: "Full NY General Liability, Workers' Comp & municipal licensing.",
  },
  {
    icon: Compass,
    title: "Custom Architecture & Build",
    desc: "Plans, Town/DOB permits, structural steel & luxury finishes.",
  },
  {
    icon: MapPin,
    title: "Long Island, NYC & Upstate NY",
    desc: "Nassau, Suffolk, Queens, Orange, Dutchess, Albany, Saratoga & Schenectady.",
  },
  {
    icon: KeyRound,
    title: "Full-Service Real Estate",
    desc: "Integrated Buy, Sell & Invest guidance that maximizes ROI.",
  },
];

const PROCESS_STEPS = [
  {
    step: "01",
    icon: ClipboardCheck,
    title: "Consultation & Lot/Property Evaluation",
    desc: "We meet on-site or at our Elmont office to evaluate your lot, existing structure, zoning feasibility, acquisition price, and target budget.",
  },
  {
    step: "02",
    icon: FileCheck2,
    title: "Architectural Plans & Permits",
    desc: "Our licensed architects and engineers draft stamped blueprints, structural layouts, and expedite all Town of Hempstead, Nassau, Suffolk, or NYC DOB permits.",
  },
  {
    step: "03",
    icon: Hammer,
    title: "Groundbreaking & Construction",
    desc: "Dedicated project managers oversee excavation, concrete foundations, framing, MEP rough-ins, and luxury interior/exterior finishes on schedule.",
  },
  {
    step: "04",
    icon: Award,
    title: "Final Walkthrough & Closing",
    desc: "We secure your final Certificate of Occupancy (CO), complete a white-glove quality walkthrough, and support your move-in, sale, or investment exit.",
  },
];

const CLIENT_REVIEWS = [
  {
    name: "Rashid & Nadia K.",
    location: "Elmont, NY",
    project: "Custom New Construction",
    quote:
      "K&F STAR INC built our 5-bedroom Colonial from an empty lot near Dutch Broadway. Their team handled every Town of Hempstead permit, kept the site spotless, and delivered finishes that exceeded our expectations.",
  },
  {
    name: "Anthony M.",
    location: "Valley Stream, NY",
    project: "Second-Story Dormer & Kitchen",
    quote:
      "We thought about moving, but K&F STAR INC converted our cramped Cape into a full Colonial with a gorgeous waterfall kitchen. Our home value jumped dramatically and the craftsmanship is rock solid.",
  },
  {
    name: "Sanjay & Meera P.",
    location: "Jamaica Estates, Queens",
    project: "Real Estate Buy + Gut Renovation",
    quote:
      "Having one company represent us on the purchase and immediately execute the full gut remodel saved us months and over $60k in guesswork. True professionals for Buy, Sell & Invest.",
  },
];

export default async function HomePage() {
  const projects = await getProjects();

  return (
    <div>
      {/* 1. Full-Screen Architectural Hero Slider */}
      <HeroSlider />

      {/* 2. Trust & Credentials Bar */}
      <section className="border-b border-slate-200 bg-[#1E327C] text-white">
        <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {CREDENTIALS.map((item, idx) => {
              const Icon = item.icon;
              return (
                <RevealOnScroll
                  key={item.title}
                  variant="zoom"
                  delayMs={idx * 90}
                >
                  <div className="group flex h-full items-start gap-3.5 rounded-xl border border-white/10 bg-white/5 p-4 transition duration-300 hover:-translate-y-1 hover:border-[#FACC15]/40 hover:bg-white/10">
                    <div className="animate-float-slow rounded-lg bg-[#FACC15] p-2.5 text-[#0F172A] shrink-0 transition-transform group-hover:scale-110">
                      <Icon className="h-5 w-5" />
                    </div>
                    <div>
                      <h2 className="text-sm font-extrabold tracking-wide text-white uppercase">
                        {item.title}
                      </h2>
                      <p className="mt-1 text-xs leading-relaxed text-slate-200">
                        {item.desc}
                      </p>
                    </div>
                  </div>
                </RevealOnScroll>
              );
            })}
          </div>
        </div>
      </section>

      {/* 3. Featured New Construction & For Sale Showcase Carousel */}
      <section className="bg-slate-50 py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <RevealOnScroll>
            <FeaturedProjectsCarousel projects={projects} />
          </RevealOnScroll>
        </div>
      </section>

      {/* 4. Interactive Services Overview Grid */}
      <section className="bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <RevealOnScroll>
            <InteractiveServicesGrid services={SERVICES_DATA} />
          </RevealOnScroll>
        </div>
      </section>

      {/* 5. Dual Value Banner: Construction + Real Estate (BUY, SELL & INVEST) */}
      <section className="overflow-hidden bg-[#0F172A] py-16 text-white sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-center gap-10 lg:grid-cols-2">
            <RevealOnScroll variant="left">
              <div>
                <span className="inline-block rounded-full bg-[#FACC15] px-3.5 py-1 text-xs font-black tracking-widest text-[#0F172A] uppercase">
                  The K&amp;F STAR INC Advantage
                </span>
                <h2 className="mt-4 font-serif-brand text-3xl font-extrabold leading-tight sm:text-4xl">
                  One Powerhouse Team for Custom Building &amp; Long Island Real Estate
                </h2>
                <p className="mt-4 text-base leading-relaxed text-slate-300">
                  Most homeowners and investors are forced to juggle separate realtors,
                  architects, and contractors—leading to blown budgets and costly delays.
                  At K&amp;F STAR INC, our licensed real estate advisors and master builders
                  collaborate from day one.
                </p>
                <ul className="mt-6 space-y-3 text-sm text-slate-200">
                  {[
                    "BUY smart: Know exact renovation or dormer costs before submitting an offer.",
                    "BUILD right: Fixed-scope milestones, structural integrity, and zero permit headaches.",
                    "SELL higher: Strategic pre-listing renovations and architectural marketing.",
                    "INVEST profitably: Off-market lots, multi-family builds, and turnkey ARV underwriting.",
                  ].map((point) => (
                    <li key={point} className="flex items-start gap-2.5">
                      <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[#FACC15]" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
                <div className="mt-8 flex flex-wrap gap-3">
                  <Link
                    href="/about"
                    className="btn-shimmer inline-flex items-center gap-2 rounded-xl bg-[#FACC15] px-6 py-3 text-sm font-extrabold text-[#0F172A] hover:bg-[#EAB308]"
                  >
                    <Building2 className="h-4 w-4" />
                    <span>Our Story &amp; Standards</span>
                  </Link>
                  <a
                    href={BRAND.phoneHref}
                    className="inline-flex items-center gap-2 rounded-xl border border-white/25 px-6 py-3 text-sm font-bold text-white transition hover:border-[#FACC15]"
                  >
                    <Phone className="h-4 w-4 text-[#FACC15]" />
                    <span>{BRAND.phoneDisplay}</span>
                  </a>
                </div>
              </div>
            </RevealOnScroll>

            <RevealOnScroll variant="right" delayMs={150}>
              <div className="grid grid-cols-2 gap-4">
                <div className="group overflow-hidden rounded-2xl border border-white/10">
                  <img
                    src="https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=900&q=80"
                    alt="Custom Long Island interior design"
                    className="h-56 w-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                </div>
                <div className="group mt-6 overflow-hidden rounded-2xl border border-white/10">
                  <img
                    src="https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&w=900&q=80"
                    alt="Architectural planning and blueprints"
                    className="h-56 w-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                </div>
                <div className="group overflow-hidden rounded-2xl border border-white/10">
                  <img
                    src="https://images.unsplash.com/photo-1556912172-45b7abe8b7e1?auto=format&fit=crop&w=900&q=80"
                    alt="Custom kitchen remodeling"
                    className="h-56 w-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                </div>
                <div className="mt-6 rounded-2xl border border-[#FACC15]/40 bg-[#1E327C] p-6 flex flex-col justify-center transition duration-300 hover:border-[#FACC15]">
                  <p className="font-serif-brand text-2xl font-extrabold text-[#FACC15] sm:text-3xl">
                    Long Island, NYC &amp; Upstate NY
                  </p>
                  <p className="mt-2 text-xs leading-relaxed text-slate-200">
                    Headquartered at {BRAND.address}. Serving Nassau, Suffolk,
                    Queens, Orange, Dutchess, Albany, Saratoga &amp; Schenectady
                    Counties.
                  </p>
                </div>
              </div>
            </RevealOnScroll>
          </div>
        </div>
      </section>

      {/* 6. Step-by-Step Construction Process */}
      <section className="bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <RevealOnScroll>
            <div className="mx-auto max-w-2xl text-center">
              <span className="inline-block rounded-full bg-[#1E327C]/10 px-3.5 py-1 text-xs font-extrabold tracking-widest text-[#1E327C] uppercase">
                How We Deliver
              </span>
              <h2 className="mt-2 font-serif-brand text-3xl font-extrabold text-[#0F172A] sm:text-4xl">
                Our 4-Step Design, Build &amp; Closing Process
              </h2>
              <p className="mt-3 text-sm text-slate-600 sm:text-base">
                Transparent milestones from initial site walk to final Certificate of
                Occupancy.
              </p>
            </div>

            <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
              {PROCESS_STEPS.map((item, idx) => {
                const Icon = item.icon;
                return (
                  <RevealOnScroll
                    key={item.step}
                    variant="up"
                    delayMs={idx * 100}
                  >
                    <div className="group relative h-full rounded-2xl border border-slate-200 bg-slate-50 p-6 transition-all duration-300 hover:-translate-y-1.5 hover:border-[#1E327C] hover:bg-white hover:shadow-xl">
                      <div className="flex items-center justify-between">
                        <div className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-[#1E327C] text-[#FACC15] transition-transform duration-300 group-hover:scale-110 group-hover:-rotate-3">
                          <Icon className="h-6 w-6" />
                        </div>
                        <span className="font-serif-brand text-3xl font-black text-[#1E327C]/20 transition-colors group-hover:text-[#1E327C]/40">
                          {item.step}
                        </span>
                      </div>
                      <h3 className="mt-5 text-lg font-extrabold text-[#0F172A]">
                        {item.title}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-slate-600">
                        {item.desc}
                      </p>
                    </div>
                  </RevealOnScroll>
                );
              })}
            </div>
          </RevealOnScroll>
        </div>
      </section>

      {/* 7. Google-Style 5-Star Client Reviews */}
      <section className="border-y border-slate-200 bg-slate-50 py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <RevealOnScroll>
            <div className="flex flex-wrap items-center justify-between gap-6">
              <div>
                <span className="inline-block rounded-full bg-[#FACC15]/30 px-3.5 py-1 text-xs font-extrabold tracking-widest text-[#0F172A] uppercase">
                  Verified Client Feedback
                </span>
                <h2 className="mt-2 font-serif-brand text-3xl font-extrabold text-[#0F172A] sm:text-4xl">
                  Trusted by Long Island &amp; NYC Homeowners
                </h2>
              </div>

              {/* Google-style rating badge */}
              <div className="flex items-center gap-4 rounded-2xl border border-slate-200 bg-white px-5 py-3.5 shadow-sm">
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#1E327C] font-extrabold text-[#FACC15]">
                  G
                </div>
                <div>
                  <div className="flex items-center gap-1">
                    <span className="text-lg font-extrabold text-[#0F172A]">5.0</span>
                    {[...Array(5)].map((_, idx) => (
                      <Star
                        key={idx}
                        className="h-4 w-4 fill-[#FACC15] text-[#FACC15]"
                      />
                    ))}
                  </div>
                  <p className="text-xs font-medium text-slate-500">
                    Google-Style Client Satisfaction Rating
                  </p>
                </div>
              </div>
            </div>

            <div className="mt-10 grid gap-6 md:grid-cols-3">
              {CLIENT_REVIEWS.map((review) => (
                <div
                  key={review.name}
                  className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 shadow-sm"
                >
                  <div>
                    <div className="flex items-center gap-1">
                      {[...Array(5)].map((_, idx) => (
                        <Star
                          key={idx}
                          className="h-4 w-4 fill-[#FACC15] text-[#FACC15]"
                        />
                      ))}
                    </div>
                    <p className="mt-4 text-sm leading-relaxed text-slate-700">
                      &ldquo;{review.quote}&rdquo;
                    </p>
                  </div>
                  <div className="mt-6 border-t border-slate-100 pt-4">
                    <p className="text-sm font-extrabold text-[#0F172A]">
                      {review.name}
                    </p>
                    <p className="text-xs font-semibold text-[#1E327C]">
                      {review.project} • {review.location}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </RevealOnScroll>
        </div>
      </section>

      {/* 8. Quick Free Estimate Lead Form */}
      <section id="quick-estimate" className="bg-[#1E327C] py-16 text-white sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-5 space-y-5">
              <span className="inline-block rounded-full bg-[#FACC15] px-3.5 py-1 text-xs font-black tracking-widest text-[#0F172A] uppercase">
                Free On-Site Estimate
              </span>
              <h2 className="font-serif-brand text-3xl font-extrabold leading-tight sm:text-4xl">
                Ready to Build, Remodel, Buy, or Invest?
              </h2>
              <p className="text-sm leading-relaxed text-slate-200 sm:text-base">
                Schedule a no-obligation consultation at your property or visit our
                Elmont office at <strong className="text-white">{BRAND.address}</strong>.
              </p>

              <div className="space-y-3 rounded-2xl border border-white/15 bg-white/5 p-5 text-sm">
                <p className="font-bold text-[#FACC15] uppercase tracking-wider text-xs">
                  Direct Office Line &amp; WhatsApp
                </p>
                <a
                  href={BRAND.phoneHref}
                  className="block text-xl font-extrabold text-white hover:text-[#FACC15]"
                >
                  {BRAND.phoneDisplay}
                </a>
                <a
                  href={BRAND.emailHref}
                  className="block text-slate-200 hover:text-[#FACC15]"
                >
                  {BRAND.email}
                </a>
                <p className="text-xs text-slate-300">{BRAND.address}</p>
              </div>
            </div>

            <div className="lg:col-span-7">
              <LeadForm
                sourcePage="/"
                compact
                heading="Get Your Free Estimate Today"
                subheading="Tell us about your construction project or real estate goal and receive a prompt response."
              />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
