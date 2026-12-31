import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  Award,
  Building2,
  CheckCircle2,
  Handshake,
  HardHat,
  KeyRound,
  MapPin,
  Phone,
  ShieldCheck,
  TrendingUp,
} from "lucide-react";
import { BRAND } from "@/lib/brand";

export const metadata: Metadata = {
  title: {
    absolute:
      "About Our Builders & Real Estate Team in Elmont, NY | K&F STAR INC",
  },
  description:
    "Learn about K&F STAR INC in Elmont, NY: our leadership vision, quality construction standards, NY licensing & insurance, and how combining Construction + Real Estate (Buy, Sell & Invest) maximizes property value across Long Island & NYC.",
  alternates: {
    canonical: "https://www.kfstarinc.com/about",
  },
  openGraph: {
    type: "website",
    url: "https://www.kfstarinc.com/about",
    title:
      "About Our Builders & Real Estate Team in Elmont, NY | K&F STAR INC",
    description:
      "Licensed & insured custom home construction and real estate brokerage under one roof in Elmont, NY.",
    images: [
      {
        url: "https://www.kfstarinc.com/og-image.png",
        width: 1200,
        height: 630,
        alt: "About K&F STAR INC in Elmont, NY",
      },
    ],
  },
};

export default function AboutPage() {
  return (
    <div>
      {/* Hero Banner */}
      <section className="relative bg-[#0F172A] py-20 text-white">
        <div className="absolute inset-0 bg-architectural-grid opacity-30" />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <span className="inline-block rounded-full bg-[#FACC15] px-3.5 py-1 text-xs font-black tracking-widest text-[#0F172A] uppercase">
            About {BRAND.name}
          </span>
          <h1 className="mt-4 max-w-3xl font-serif-brand text-3xl font-extrabold leading-tight sm:text-5xl">
            Building Long Island&apos;s Finest Homes. Unlocking Real Estate Wealth.
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-slate-300 sm:text-lg">
            Headquartered at {BRAND.address}, K&amp;F STAR INC bridges the gap between
            licensed custom home construction and full-service real estate—delivering
            unmatched accountability when you{" "}
            <strong className="text-[#FACC15]">BUY, SELL &amp; INVEST</strong>.
          </p>
        </div>
      </section>

      {/* Company Story & Leadership Vision */}
      <section className="bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-center gap-12 lg:grid-cols-2">
            <div className="space-y-5">
              <span className="text-xs font-extrabold tracking-widest text-[#1E327C] uppercase">
                Our Story &amp; Leadership Vision
              </span>
              <h2 className="font-serif-brand text-3xl font-extrabold text-[#0F172A] sm:text-4xl">
                Built on Structural Integrity, Transparency &amp; Local Knowledge
              </h2>
              <p className="text-base leading-relaxed text-slate-600">
                K&amp;F STAR INC was founded with a straightforward conviction:
                homeowners and property investors in Nassau County, Suffolk County,
                and Queens deserve one accountable partner who understands both{" "}
                <em>how a house is engineered</em> and <em>how real estate value is created</em>.
              </p>
              <p className="text-base leading-relaxed text-slate-600">
                Too often, families purchase a property without realizing the cost of
                a second-story dormer, steel beam, or foundation repair—or hire
                disconnected contractors who run over schedule without understanding
                local appraisal comparables. Our leadership solves that divide by
                combining seasoned general contracting, architectural permitting, and
                real estate brokerage expertise in one unified firm.
              </p>

              <div className="grid gap-4 pt-3 sm:grid-cols-3">
                <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
                  <p className="font-serif-brand text-xl font-extrabold text-[#1E327C]">
                    Nassau &amp; Suffolk
                  </p>
                  <p className="mt-1 text-xs font-medium text-slate-600">
                    Town of Hempstead, North Hempstead, Oyster Bay &amp; Suffolk
                    custom builds and dormers.
                  </p>
                </div>
                <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
                  <p className="font-serif-brand text-xl font-extrabold text-[#1E327C]">
                    Queens &amp; NYC
                  </p>
                  <p className="mt-1 text-xs font-medium text-slate-600">
                    NYC DOB new-building, multi-family conversions, and high-yield
                    investment developments.
                  </p>
                </div>
                <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
                  <p className="font-serif-brand text-xl font-extrabold text-[#1E327C]">
                    Hudson Valley &amp; Capital Region
                  </p>
                  <p className="mt-1 text-xs font-medium text-slate-600">
                    Orange, Dutchess, Albany, Saratoga &amp; Schenectady Counties
                    construction &amp; real estate.
                  </p>
                </div>
              </div>
            </div>

            <div className="relative">
              <div className="overflow-hidden rounded-2xl border border-slate-200 shadow-2xl">
                <img
                  src="https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=1400&q=80"
                  alt="K&F STAR INC construction leadership and site supervision in Elmont, NY"
                  loading="lazy"
                  className="h-[420px] w-full object-cover"
                />
              </div>
              <div className="mt-4 rounded-xl bg-[#1E327C] p-5 text-white shadow-lg sm:absolute sm:-bottom-6 sm:left-6 sm:right-6 sm:mt-0">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <p className="text-xs font-bold tracking-wider text-[#FACC15] uppercase">
                      Visit Our Elmont Office
                    </p>
                    <p className="mt-0.5 text-sm font-bold">{BRAND.address}</p>
                  </div>
                  <a
                    href={BRAND.phoneHref}
                    className="inline-flex items-center gap-2 rounded-lg bg-[#FACC15] px-4 py-2 text-xs font-extrabold text-[#0F172A]"
                  >
                    <Phone className="h-3.5 w-3.5" />
                    <span>{BRAND.phoneDisplay}</span>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Why Construction + Real Estate Saves Time & Maximizes Property Value */}
      <section className="border-y border-slate-200 bg-slate-50 py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-3xl text-center">
            <span className="inline-block rounded-full bg-[#1E327C]/10 px-3.5 py-1 text-xs font-extrabold tracking-widest text-[#1E327C] uppercase">
              BUY, SELL &amp; INVEST + BUILD
            </span>
            <h2 className="mt-2 font-serif-brand text-3xl font-extrabold text-[#0F172A] sm:text-4xl">
              Why Combining Custom Construction &amp; Real Estate Maximizes Your Property Value
            </h2>
          </div>

          <div className="mt-12 grid gap-6 md:grid-cols-3">
            <div className="rounded-2xl border border-slate-200 bg-white p-7 shadow-sm">
              <div className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-[#1E327C] text-[#FACC15]">
                <KeyRound className="h-6 w-6" />
              </div>
              <h3 className="mt-5 text-xl font-extrabold text-[#0F172A]">
                For Home Buyers
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-slate-600">
                Walk homes with a builder&apos;s eye. Before you sign a contract, we
                identify structural potential, verify COs/permits, and quote exact costs
                for dormers, extensions, or kitchen/bath upgrades.
              </p>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-white p-7 shadow-sm">
              <div className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-[#1E327C] text-[#FACC15]">
                <Handshake className="h-6 w-6" />
              </div>
              <h3 className="mt-5 text-xl font-extrabold text-[#0F172A]">
                For Home Sellers
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-slate-600">
                Maximize net proceeds. We pinpoint which pre-sale updates deliver the
                highest ROI—execute them rapidly with our own crew—and market your
                upgraded property to qualified Long Island &amp; NYC buyers.
              </p>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-white p-7 shadow-sm">
              <div className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-[#1E327C] text-[#FACC15]">
                <TrendingUp className="h-6 w-6" />
              </div>
              <h3 className="mt-5 text-xl font-extrabold text-[#0F172A]">
                For Investors &amp; Developers
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-slate-600">
                Zero middleman friction. From sourcing buildable lots and undervalued
                multi-family deals to executing disciplined builds and profitable exits,
                every dollar stays aligned with ARV.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Quality Standards, Licensing & Insurance Commitments */}
      <section className="bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-2">
            <div className="rounded-2xl border border-slate-200 bg-[#1E327C] p-8 text-white shadow-xl">
              <div className="inline-flex items-center gap-2 rounded-full bg-[#FACC15] px-3 py-1 text-xs font-extrabold text-[#0F172A] uppercase">
                <ShieldCheck className="h-4 w-4" />
                <span>Licensing &amp; Insurance Commitment</span>
              </div>
              <h2 className="mt-4 font-serif-brand text-2xl font-extrabold sm:text-3xl">
                Protected From Groundbreaking to Certificate of Occupancy
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-slate-200">
                Every K&amp;F STAR INC project operates with strict municipal compliance
                and comprehensive coverage to safeguard homeowners, neighbors, and
                lenders.
              </p>
              <ul className="mt-6 space-y-3 text-sm">
                {[
                  "Licensed Home Improvement & General Contractor coverage across Nassau, Suffolk & NYC",
                  "Full Commercial General Liability & Statutory Workers' Compensation Insurance",
                  "Certificates of Insurance (COI) issued promptly for homeowners & lenders",
                  "Licensed Master Plumbers & Licensed Master Electricians on every permitted trade",
                  "Complete Town/Village/DOB permit closeout & Certificate of Occupancy delivery",
                ].map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#FACC15]" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-slate-50 p-8">
              <div className="inline-flex items-center gap-2 rounded-full bg-[#1E327C]/10 px-3 py-1 text-xs font-extrabold text-[#1E327C] uppercase">
                <HardHat className="h-4 w-4" />
                <span>Material &amp; Quality Standards</span>
              </div>
              <h2 className="mt-4 font-serif-brand text-2xl font-extrabold text-[#0F172A] sm:text-3xl">
                Built Behind the Walls—Not Just on the Surface
              </h2>
              <ul className="mt-6 space-y-4 text-sm text-slate-700">
                {[
                  {
                    title: "Engineered Foundations & Framing",
                    detail:
                      "4,000 PSI poured concrete, kiln-dried lumber, structural steel beams, and hurricane-rated tie-downs.",
                  },
                  {
                    title: "High-Efficiency Thermal Envelope",
                    detail:
                      "Closed-cell spray foam, Energy Star windows, and multi-zone HVAC engineered for Long Island winters and summers.",
                  },
                  {
                    title: "Architectural Curb Appeal",
                    detail:
                      "James Hardie siding, cultured stone, brick, acrylic stucco, and precision exterior masonry built to endure.",
                  },
                  {
                    title: "Transparent Milestone Inspections",
                    detail:
                      "Scheduled site walkthroughs with leadership at framing, rough MEP, drywall, and final punch-list.",
                  },
                ].map((std) => (
                  <li key={std.title} className="rounded-xl bg-white p-4 border border-slate-200">
                    <p className="font-extrabold text-[#0F172A] flex items-center gap-2">
                      <Award className="h-4 w-4 text-[#1E327C]" />
                      {std.title}
                    </p>
                    <p className="mt-1 text-xs leading-relaxed text-slate-600">
                      {std.detail}
                    </p>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Bottom CTA */}
          <div className="mt-14 flex flex-wrap items-center justify-between gap-6 rounded-2xl bg-[#0F172A] p-8 text-white">
            <div>
              <p className="flex items-center gap-2 text-xs font-bold tracking-wider text-[#FACC15] uppercase">
                <MapPin className="h-4 w-4" />
                <span>{BRAND.address}</span>
              </p>
              <h2 className="mt-2 font-serif-brand text-2xl font-extrabold">
                Let&apos;s Discuss Your Construction or Real Estate Plan
              </h2>
            </div>
            <div className="flex flex-wrap gap-3">
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 rounded-xl bg-[#FACC15] px-6 py-3.5 text-sm font-extrabold text-[#0F172A] hover:bg-[#EAB308]"
              >
                <span>Schedule Free Consultation</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="/projects"
                className="inline-flex items-center gap-2 rounded-xl border border-white/25 px-6 py-3.5 text-sm font-bold text-white hover:border-[#FACC15]"
              >
                <Building2 className="h-4 w-4 text-[#FACC15]" />
                <span>Browse Portfolio</span>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
