import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Clock,
  FileCheck2,
  Layers,
  Phone,
  ShieldCheck,
} from "lucide-react";
import { BRAND } from "@/lib/brand";
import { getServiceBySlug, SERVICES_DATA } from "@/lib/services-data";
import { LeadForm } from "@/components/LeadForm";
import { ServiceFaqAccordion } from "@/components/ServiceFaqAccordion";

export async function generateStaticParams() {
  return SERVICES_DATA.map((service) => ({ slug: service.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const service = getServiceBySlug(slug);
  if (!service) {
    return { title: { absolute: "Service Not Found | K&F STAR INC" } };
  }
  const title = `${service.title} in Elmont & Long Island, NY | K&F STAR INC`;
  const canonical = `https://www.kfstarinc.com/services/${service.slug}`;
  return {
    title: { absolute: title },
    description: service.tagline,
    alternates: { canonical },
    openGraph: {
      type: "website",
      url: canonical,
      title,
      description: service.tagline,
      images: [
        {
          url: service.heroImage,
          width: 1600,
          height: 1067,
          alt: `${service.title} — K&F STAR INC`,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description: service.tagline,
      images: [service.heroImage],
    },
  };
}

export default async function ServiceDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const service = getServiceBySlug(slug);

  if (!service) {
    notFound();
  }

  const otherServices = SERVICES_DATA.filter((s) => s.slug !== service.slug);

  return (
    <div>
      {/* Hero */}
      <section className="relative overflow-hidden bg-[#0F172A] py-20 text-white">
        <img
          src={service.heroImage}
          alt={service.title}
          className="absolute inset-0 h-full w-full object-cover opacity-25"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#0F172A] via-[#1E327C]/85 to-[#0F172A]/80" />

        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Link
            href="/services"
            className="inline-flex items-center gap-1.5 text-xs font-bold tracking-wider text-[#FACC15] uppercase hover:underline"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>Back to All Services</span>
          </Link>

          <div className="mt-4 flex flex-wrap items-center gap-2.5">
            <span className="rounded-full bg-[#FACC15] px-3.5 py-1 text-xs font-black tracking-wider text-[#0F172A] uppercase">
              {service.pillar}
            </span>
            <span className="rounded-full border border-white/25 bg-white/10 px-3.5 py-1 text-xs font-semibold text-white">
              {service.badge}
            </span>
          </div>

          <h1 className="mt-4 max-w-3xl font-serif-brand text-3xl font-extrabold leading-tight sm:text-5xl">
            {service.title}
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-slate-200 sm:text-lg">
            {service.tagline}
          </p>

          <div className="mt-8 flex flex-wrap gap-4 text-xs sm:text-sm">
            <div className="flex items-center gap-2 rounded-xl border border-white/15 bg-white/10 px-4 py-2.5 backdrop-blur-sm">
              <Clock className="h-4 w-4 text-[#FACC15]" />
              <span>
                <strong>Timeline:</strong> {service.estimatedTimeline}
              </span>
            </div>
            <div className="flex items-center gap-2 rounded-xl border border-white/15 bg-white/10 px-4 py-2.5 backdrop-blur-sm">
              <Layers className="h-4 w-4 text-[#FACC15]" />
              <span>
                <strong>Scope:</strong> {service.startingScope}
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Main Content + Quote Form */}
      <section className="bg-white py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-12 lg:grid-cols-12">
            {/* Left Content */}
            <div className="space-y-12 lg:col-span-7">
              <div>
                <h2 className="font-serif-brand text-2xl font-extrabold text-[#0F172A] sm:text-3xl">
                  Overview &amp; Execution
                </h2>
                <p className="mt-3 text-base leading-relaxed text-slate-600">
                  {service.overview}
                </p>
              </div>

              {/* Detailed Scope of Work */}
              <div>
                <h2 className="font-serif-brand text-2xl font-extrabold text-[#0F172A]">
                  Detailed Scope of Work
                </h2>
                <div className="mt-5 space-y-4">
                  {service.scopeOfWork.map((item, idx) => (
                    <div
                      key={item.title}
                      className="rounded-2xl border border-slate-200 bg-slate-50 p-5"
                    >
                      <div className="flex items-start gap-3">
                        <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-[#1E327C] text-xs font-extrabold text-[#FACC15]">
                          0{idx + 1}
                        </span>
                        <div>
                          <h3 className="text-base font-extrabold text-[#0F172A]">
                            {item.title}
                          </h3>
                          <p className="mt-1.5 text-sm leading-relaxed text-slate-600">
                            {item.description}
                          </p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Material & Quality Standards */}
              <div className="rounded-2xl border border-[#1E327C]/20 bg-[#1E327C]/5 p-6 sm:p-8">
                <div className="flex items-center gap-2 text-xs font-extrabold tracking-widest text-[#1E327C] uppercase">
                  <ShieldCheck className="h-4 w-4" />
                  <span>Material &amp; Engineering Standards</span>
                </div>
                <ul className="mt-4 space-y-3 text-sm text-slate-800">
                  {service.materialStandards.map((std) => (
                    <li key={std} className="flex items-start gap-2.5">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#1E327C]" />
                      <span>{std}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Permit & Zoning Notes */}
              <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
                <div className="flex items-center gap-2 text-xs font-extrabold tracking-widest text-[#1E327C] uppercase">
                  <FileCheck2 className="h-4 w-4" />
                  <span>Long Island &amp; NYC Permits / Compliance</span>
                </div>
                <ul className="mt-4 space-y-2.5 text-sm text-slate-600">
                  {service.permitAndZoningNotes.map((note) => (
                    <li key={note} className="flex items-start gap-2.5">
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#FACC15]" />
                      <span>{note}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* FAQs */}
              <div>
                <h2 className="font-serif-brand text-2xl font-extrabold text-[#0F172A]">
                  Frequently Asked Questions
                </h2>
                <div className="mt-5">
                  <ServiceFaqAccordion faqs={service.faqs} />
                </div>
              </div>
            </div>

            {/* Right Sticky Sidebar Quote Form */}
            <div className="lg:col-span-5">
              <div className="sticky top-28 space-y-6">
                <LeadForm
                  sourcePage={`/services/${service.slug}`}
                  defaultService={service.title}
                  heading={`Get a Quote for ${service.shortTitle}`}
                  subheading={`Receive a detailed scope & estimate for ${service.title} across Long Island & NYC.`}
                  submitLabel={`Request ${service.shortTitle} Estimate`}
                />

                <div className="rounded-2xl bg-[#0F172A] p-6 text-white">
                  <p className="text-xs font-extrabold tracking-wider text-[#FACC15] uppercase">
                    Speak Directly With a Specialist
                  </p>
                  <p className="mt-2 text-sm text-slate-300">
                    Call or WhatsApp our Elmont office at {BRAND.address} for
                    immediate site walkthrough scheduling.
                  </p>
                  <a
                    href={BRAND.phoneHref}
                    className="mt-4 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-white/10 px-4 py-3 text-sm font-bold text-white transition hover:bg-[#1E327C]"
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

      {/* Related Services */}
      <section className="border-t border-slate-200 bg-slate-50 py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="font-serif-brand text-2xl font-extrabold text-[#0F172A]">
            Explore Our Other Services
          </h2>
          <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {otherServices.map((other) => (
              <Link
                key={other.slug}
                href={`/services/${other.slug}`}
                className="flex items-center justify-between rounded-xl border border-slate-200 bg-white p-4 shadow-sm transition hover:border-[#1E327C]"
              >
                <div>
                  <span className="text-[10px] font-bold tracking-wider text-[#1E327C] uppercase">
                    {other.pillar}
                  </span>
                  <p className="text-sm font-extrabold text-[#0F172A]">
                    {other.title}
                  </p>
                </div>
                <ArrowRight className="h-4 w-4 shrink-0 text-[#1E327C]" />
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
