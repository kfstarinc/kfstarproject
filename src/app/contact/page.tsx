import type { Metadata } from "next";
import {
  Clock,
  Facebook,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  ShieldCheck,
} from "lucide-react";
import { BRAND } from "@/lib/brand";
import { LeadForm } from "@/components/LeadForm";

export const metadata: Metadata = {
  title: {
    absolute: "Contact & Free Estimate in Elmont, NY | K&F STAR INC",
  },
  description:
    "Contact K&F STAR INC for a free custom home construction estimate, remodeling quote, or real estate buying, selling & investment consultation in Elmont, Long Island & NYC. Call +1.347.421.9125.",
  alternates: {
    canonical: "https://www.kfstarinc.com/contact",
  },
  openGraph: {
    type: "website",
    url: "https://www.kfstarinc.com/contact",
    title: "Contact & Free Estimate in Elmont, NY | K&F STAR INC",
    description:
      "Request a free construction estimate or real estate consultation from K&F STAR INC at 1777 Dutch Broadway, Elmont, NY 11003.",
    images: [
      {
        url: "https://www.kfstarinc.com/og-image.png",
        width: 1200,
        height: 630,
        alt: "Contact K&F STAR INC in Elmont, NY",
      },
    ],
  },
};

export default function ContactPage() {
  return (
    <div>
      {/* Header */}
      <section className="bg-[#0F172A] py-16 text-white sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <span className="inline-block rounded-full bg-[#FACC15] px-3.5 py-1 text-xs font-black tracking-widest text-[#0F172A] uppercase">
            Free Estimate &amp; Real Estate Desk
          </span>
          <h1 className="mt-4 font-serif-brand text-3xl font-extrabold sm:text-5xl">
            Contact {BRAND.name}
          </h1>
          <p className="mt-4 max-w-2xl text-base text-slate-300 sm:text-lg">
            Whether you are breaking ground on a new custom home, planning a
            second-story dormer, or ready to{" "}
            <strong className="text-[#FACC15]">BUY, SELL &amp; INVEST</strong> in Long
            Island &amp; NYC, our team responds quickly with clear answers.
          </p>
        </div>
      </section>

      {/* Main Grid */}
      <section id="estimate-form" className="bg-slate-50 py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-12">
            {/* Office Card & Map */}
            <div className="space-y-6 lg:col-span-5">
              <div className="rounded-2xl border border-[#1E327C]/20 bg-[#1E327C] p-7 text-white shadow-xl">
                <span className="rounded bg-[#FACC15] px-2.5 py-1 text-[11px] font-black tracking-wider text-[#0F172A] uppercase">
                  Elmont Headquarters
                </span>
                <h2 className="mt-4 font-serif-brand text-2xl font-extrabold">
                  {BRAND.name}
                </h2>
                <p className="text-xs font-bold tracking-widest text-slate-200 uppercase">
                  {BRAND.subtitle}
                </p>

                <div className="mt-6 space-y-4 text-sm">
                  <a
                    href={BRAND.mapsHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-start gap-3 rounded-xl bg-white/10 p-3.5 transition hover:bg-white/15"
                  >
                    <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-[#FACC15]" />
                    <div>
                      <p className="text-xs font-bold text-[#FACC15] uppercase">
                        Office Address
                      </p>
                      <p className="font-semibold text-white">{BRAND.address}</p>
                    </div>
                  </a>

                  <a
                    href={BRAND.phoneHref}
                    className="flex items-start gap-3 rounded-xl bg-white/10 p-3.5 transition hover:bg-white/15"
                  >
                    <Phone className="mt-0.5 h-5 w-5 shrink-0 text-[#FACC15]" />
                    <div>
                      <p className="text-xs font-bold text-[#FACC15] uppercase">
                        Telephone (Click to Call)
                      </p>
                      <p className="text-base font-extrabold text-white">
                        {BRAND.phoneDisplay}
                      </p>
                    </div>
                  </a>

                  <a
                    href={BRAND.whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-start gap-3 rounded-xl bg-emerald-600/90 p-3.5 transition hover:bg-emerald-500"
                  >
                    <MessageCircle className="mt-0.5 h-5 w-5 shrink-0 text-white" />
                    <div>
                      <p className="text-xs font-bold text-emerald-100 uppercase">
                        Direct WhatsApp Chat
                      </p>
                      <p className="font-extrabold text-white">
                        Message {BRAND.phoneDisplay} on WhatsApp
                      </p>
                    </div>
                  </a>

                  <a
                    href={BRAND.emailHref}
                    className="flex items-start gap-3 rounded-xl bg-white/10 p-3.5 transition hover:bg-white/15"
                  >
                    <Mail className="mt-0.5 h-5 w-5 shrink-0 text-[#FACC15]" />
                    <div>
                      <p className="text-xs font-bold text-[#FACC15] uppercase">
                        Email Inquiries
                      </p>
                      <p className="font-semibold text-white">{BRAND.email}</p>
                    </div>
                  </a>

                  <a
                    href={BRAND.facebookHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-start gap-3 rounded-xl bg-[#1877F2]/25 border border-[#1877F2]/40 p-3.5 transition hover:bg-[#1877F2]/40"
                  >
                    <Facebook className="mt-0.5 h-5 w-5 shrink-0 text-[#FACC15]" />
                    <div>
                      <p className="text-xs font-bold text-[#FACC15] uppercase">
                        Facebook Page
                      </p>
                      <p className="font-extrabold text-white">
                        {BRAND.facebookName}
                      </p>
                    </div>
                  </a>

                  <div className="flex items-start gap-3 rounded-xl border border-white/10 bg-white/5 p-3.5 text-xs text-slate-200">
                    <Clock className="mt-0.5 h-4 w-4 shrink-0 text-[#FACC15]" />
                    <div>
                      <p className="font-bold text-white">Business Hours</p>
                      <p className="mt-0.5">{BRAND.hours}</p>
                    </div>
                  </div>
                </div>

                <div className="mt-6 flex items-center gap-2 text-xs font-semibold text-slate-200">
                  <ShieldCheck className="h-4 w-4 text-[#FACC15]" />
                  <span>{BRAND.licenseNote}</span>
                </div>

                <div className="mt-5 border-t border-white/15 pt-4">
                  <p className="text-[11px] font-bold tracking-wider text-[#FACC15] uppercase">
                    Service Areas Across New York
                  </p>
                  <div className="mt-2 flex flex-wrap gap-1.5">
                    {BRAND.serviceAreas.map((area) => (
                      <span
                        key={area}
                        className="rounded-md bg-white/10 px-2 py-0.5 text-[11px] font-medium text-slate-100"
                      >
                        {area}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Google Map Embed */}
              <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
                <div className="border-b border-slate-200 bg-slate-50 px-4 py-3 text-xs font-bold text-[#0F172A] uppercase tracking-wider">
                  Interactive Map — 1777 Dutch Broadway, Elmont, NY 11003
                </div>
                <iframe
                  title="K&F STAR INC Office Location — 1777 Dutch Broadway, Elmont, NY 11003"
                  src={BRAND.mapsEmbedSrc}
                  className="h-72 w-full border-0"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>
            </div>

            {/* Detailed Estimate & Real Estate Inquiry Form */}
            <div className="lg:col-span-7">
              <LeadForm
                sourcePage="/contact"
                heading="Detailed Estimate & Real Estate Inquiry Form"
                subheading="Fill out your project specs, property location, budget, and timeline. All submissions go directly to our leadership desk."
                submitLabel="Submit Inquiry & Request Free Estimate"
              />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
