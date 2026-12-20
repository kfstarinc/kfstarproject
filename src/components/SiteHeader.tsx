"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import {
  ChevronDown,
  Facebook,
  Mail,
  MapPin,
  Menu,
  MessageCircle,
  Phone,
  ShieldCheck,
  X,
  ArrowRight,
  Lock,
} from "lucide-react";
import { BRAND } from "@/lib/brand";
import { SERVICES_DATA } from "@/lib/services-data";
import { BrandLogo } from "./BrandLogo";

const PROJECT_FILTERS = [
  { label: "All Projects & Listings", href: "/projects" },
  { label: "New Construction", href: "/projects?filter=New+Construction" },
  { label: "For Sale / Investment", href: "/projects?filter=For+Sale+%2F+Investment" },
  { label: "In Progress Builds", href: "/projects?filter=In+Progress" },
  { label: "Renovations & Extensions", href: "/projects?filter=Renovations" },
  { label: "Completed Portfolio", href: "/projects?filter=Completed" },
];

export function SiteHeader() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileServicesOpen, setMobileServicesOpen] = useState(false);
  const [mobileProjectsOpen, setMobileProjectsOpen] = useState(false);

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  return (
    <header className="sticky top-0 z-50 w-full shadow-md">
      {/* Top Sticky Utility Bar */}
      <div className="bg-[#0F172A] text-white border-b border-white/10">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-2 px-4 py-2 text-xs sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-center gap-x-5 gap-y-1">
            <a
              href={BRAND.mapsHref}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden items-center gap-1.5 text-slate-200 transition hover:text-[#FACC15] md:inline-flex"
            >
              <MapPin className="h-3.5 w-3.5 text-[#FACC15]" />
              <span>{BRAND.address}</span>
            </a>
            <a
              href={BRAND.phoneHref}
              className="inline-flex items-center gap-1.5 font-semibold text-white transition hover:text-[#FACC15]"
            >
              <Phone className="h-3.5 w-3.5 text-[#FACC15]" />
              <span>{BRAND.phoneDisplay}</span>
            </a>
            <a
              href={BRAND.whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 font-semibold text-emerald-400 transition hover:text-emerald-300"
            >
              <MessageCircle className="h-3.5 w-3.5" />
              <span>WhatsApp</span>
            </a>
            <a
              href={BRAND.emailHref}
              className="hidden items-center gap-1.5 text-slate-200 transition hover:text-[#FACC15] sm:inline-flex"
            >
              <Mail className="h-3.5 w-3.5 text-[#FACC15]" />
              <span>{BRAND.email}</span>
            </a>
            <a
              href={BRAND.facebookHref}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden items-center gap-1.5 font-semibold text-sky-300 transition hover:text-[#FACC15] md:inline-flex"
            >
              <Facebook className="h-3.5 w-3.5" />
              <span>{BRAND.facebookName}</span>
            </a>
          </div>

          <div className="flex items-center gap-3">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#1E327C] px-2.5 py-0.5 text-[11px] font-semibold text-[#FACC15] border border-[#FACC15]/30">
              <ShieldCheck className="h-3.5 w-3.5" />
              <span>Licensed &amp; Insured • NY</span>
            </span>
            <Link
              href="/admin"
              className="hidden items-center gap-1 text-[11px] font-medium text-slate-300 transition hover:text-[#FACC15] lg:inline-flex"
              title="Owner Project & Leads Dashboard"
            >
              <Lock className="h-3 w-3" />
              <span>Owner Portal</span>
            </Link>
          </div>
        </div>
      </div>

      {/* Main Navigation Bar */}
      <nav className="bg-white/95 backdrop-blur-md border-b border-slate-200">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6 lg:px-8">
          <BrandLogo variant="light" />

          {/* Desktop Navigation */}
          <div className="hidden items-center gap-1 lg:flex">
            <Link
              href="/"
              className={`rounded-lg px-3.5 py-2 text-sm font-semibold transition ${
                isActive("/")
                  ? "bg-[#1E327C]/10 text-[#1E327C]"
                  : "text-slate-700 hover:bg-slate-100 hover:text-[#1E327C]"
              }`}
            >
              Home
            </Link>

            <Link
              href="/about"
              className={`rounded-lg px-3.5 py-2 text-sm font-semibold transition ${
                isActive("/about")
                  ? "bg-[#1E327C]/10 text-[#1E327C]"
                  : "text-slate-700 hover:bg-slate-100 hover:text-[#1E327C]"
              }`}
            >
              About Us
            </Link>

            {/* Services Dropdown */}
            <div className="group relative">
              <Link
                href="/services"
                className={`inline-flex items-center gap-1 rounded-lg px-3.5 py-2 text-sm font-semibold transition ${
                  isActive("/services")
                    ? "bg-[#1E327C]/10 text-[#1E327C]"
                    : "text-slate-700 hover:bg-slate-100 hover:text-[#1E327C]"
                }`}
              >
                <span>Services</span>
                <ChevronDown className="h-4 w-4 transition-transform group-hover:rotate-180" />
              </Link>
              <div className="invisible absolute left-0 top-full w-80 pt-2 opacity-0 transition-all duration-200 group-hover:visible group-hover:opacity-100">
                <div className="rounded-xl border border-slate-200 bg-white p-2 shadow-xl">
                  <Link
                    href="/services"
                    className="mb-1 flex items-center justify-between rounded-lg bg-[#1E327C] px-3.5 py-2.5 text-xs font-bold tracking-wider text-white uppercase hover:bg-[#152459]"
                  >
                    <span>All Construction &amp; Real Estate Services</span>
                    <ArrowRight className="h-3.5 w-3.5 text-[#FACC15]" />
                  </Link>
                  <div className="divide-y divide-slate-100">
                    {SERVICES_DATA.map((service) => (
                      <Link
                        key={service.slug}
                        href={`/services/${service.slug}`}
                        className="flex flex-col rounded-lg px-3.5 py-2 transition hover:bg-slate-50"
                      >
                        <div className="flex items-center justify-between">
                          <span className="text-sm font-semibold text-slate-800">
                            {service.shortTitle}
                          </span>
                          <span
                            className={`rounded px-1.5 py-0.5 text-[10px] font-bold uppercase ${
                              service.pillar === "Real Estate"
                                ? "bg-[#FACC15]/30 text-[#0F172A]"
                                : "bg-[#1E327C]/10 text-[#1E327C]"
                            }`}
                          >
                            {service.pillar}
                          </span>
                        </div>
                        <span className="line-clamp-1 text-xs text-slate-500">
                          {service.badge}
                        </span>
                      </Link>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Projects Dropdown */}
            <div className="group relative">
              <Link
                href="/projects"
                className={`inline-flex items-center gap-1 rounded-lg px-3.5 py-2 text-sm font-semibold transition ${
                  isActive("/projects")
                    ? "bg-[#1E327C]/10 text-[#1E327C]"
                    : "text-slate-700 hover:bg-slate-100 hover:text-[#1E327C]"
                }`}
              >
                <span>Projects</span>
                <ChevronDown className="h-4 w-4 transition-transform group-hover:rotate-180" />
              </Link>
              <div className="invisible absolute left-0 top-full w-64 pt-2 opacity-0 transition-all duration-200 group-hover:visible group-hover:opacity-100">
                <div className="rounded-xl border border-slate-200 bg-white p-2 shadow-xl">
                  {PROJECT_FILTERS.map((item) => (
                    <Link
                      key={item.label}
                      href={item.href}
                      className="block rounded-lg px-3.5 py-2.5 text-sm font-medium text-slate-700 transition hover:bg-[#1E327C]/5 hover:text-[#1E327C]"
                    >
                      {item.label}
                    </Link>
                  ))}
                </div>
              </div>
            </div>

            <Link
              href="/contact"
              className={`rounded-lg px-3.5 py-2 text-sm font-semibold transition ${
                isActive("/contact")
                  ? "bg-[#1E327C]/10 text-[#1E327C]"
                  : "text-slate-700 hover:bg-slate-100 hover:text-[#1E327C]"
              }`}
            >
              Contact
            </Link>

            <Link
              href="/contact#estimate-form"
              className="ml-2 inline-flex items-center gap-2 rounded-lg bg-[#FACC15] px-4 py-2.5 text-sm font-extrabold text-[#0F172A] shadow-sm transition hover:bg-[#EAB308] hover:shadow"
            >
              <span>Get Free Estimate</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          {/* Mobile Menu Toggle */}
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex items-center justify-center rounded-lg border border-slate-200 p-2 text-[#1E327C] hover:bg-slate-100 lg:hidden"
            aria-label="Toggle navigation menu"
          >
            {mobileOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>

        {/* Mobile Slide-Down Navigation */}
        {mobileOpen && (
          <div className="border-t border-slate-200 bg-white px-4 py-4 shadow-lg lg:hidden">
            <div className="space-y-1">
              <Link
                href="/"
                onClick={() => setMobileOpen(false)}
                className="block rounded-lg px-3 py-2.5 text-base font-semibold text-slate-800 hover:bg-slate-100"
              >
                Home
              </Link>
              <Link
                href="/about"
                onClick={() => setMobileOpen(false)}
                className="block rounded-lg px-3 py-2.5 text-base font-semibold text-slate-800 hover:bg-slate-100"
              >
                About Us
              </Link>

              <div>
                <button
                  type="button"
                  onClick={() => setMobileServicesOpen((s) => !s)}
                  className="flex w-full items-center justify-between rounded-lg px-3 py-2.5 text-base font-semibold text-slate-800 hover:bg-slate-100"
                >
                  <span>Services</span>
                  <ChevronDown
                    className={`h-4 w-4 transition-transform ${
                      mobileServicesOpen ? "rotate-180" : ""
                    }`}
                  />
                </button>
                {mobileServicesOpen && (
                  <div className="ml-3 space-y-1 border-l-2 border-[#1E327C]/20 pl-3 pt-1">
                    <Link
                      href="/services"
                      onClick={() => setMobileOpen(false)}
                      className="block rounded-md px-2 py-1.5 text-sm font-bold text-[#1E327C]"
                    >
                      All Services Hub
                    </Link>
                    {SERVICES_DATA.map((service) => (
                      <Link
                        key={service.slug}
                        href={`/services/${service.slug}`}
                        onClick={() => setMobileOpen(false)}
                        className="block rounded-md px-2 py-1.5 text-sm text-slate-600 hover:text-[#1E327C]"
                      >
                        {service.shortTitle}
                      </Link>
                    ))}
                  </div>
                )}
              </div>

              <div>
                <button
                  type="button"
                  onClick={() => setMobileProjectsOpen((p) => !p)}
                  className="flex w-full items-center justify-between rounded-lg px-3 py-2.5 text-base font-semibold text-slate-800 hover:bg-slate-100"
                >
                  <span>Projects &amp; Properties</span>
                  <ChevronDown
                    className={`h-4 w-4 transition-transform ${
                      mobileProjectsOpen ? "rotate-180" : ""
                    }`}
                  />
                </button>
                {mobileProjectsOpen && (
                  <div className="ml-3 space-y-1 border-l-2 border-[#1E327C]/20 pl-3 pt-1">
                    {PROJECT_FILTERS.map((item) => (
                      <Link
                        key={item.label}
                        href={item.href}
                        onClick={() => setMobileOpen(false)}
                        className="block rounded-md px-2 py-1.5 text-sm text-slate-600 hover:text-[#1E327C]"
                      >
                        {item.label}
                      </Link>
                    ))}
                  </div>
                )}
              </div>

              <Link
                href="/contact"
                onClick={() => setMobileOpen(false)}
                className="block rounded-lg px-3 py-2.5 text-base font-semibold text-slate-800 hover:bg-slate-100"
              >
                Contact &amp; Free Estimate
              </Link>
              <Link
                href="/admin"
                onClick={() => setMobileOpen(false)}
                className="flex items-center gap-2 rounded-lg px-3 py-2.5 text-sm font-semibold text-slate-600 hover:bg-slate-100"
              >
                <Lock className="h-4 w-4" />
                <span>Owner Dashboard (/admin)</span>
              </Link>
            </div>

            <div className="mt-4 grid grid-cols-2 gap-2 border-t border-slate-200 pt-4">
              <a
                href={BRAND.phoneHref}
                className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#1E327C] px-3 py-2.5 text-sm font-bold text-white"
              >
                <Phone className="h-4 w-4 text-[#FACC15]" />
                <span>Call Now</span>
              </a>
              <Link
                href="/contact#estimate-form"
                onClick={() => setMobileOpen(false)}
                className="inline-flex items-center justify-center gap-1 rounded-lg bg-[#FACC15] px-3 py-2.5 text-sm font-extrabold text-[#0F172A]"
              >
                <span>Free Estimate</span>
              </Link>
            </div>
          </div>
        )}
      </nav>
    </header>
  );
}
