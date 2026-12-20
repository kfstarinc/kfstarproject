import Link from "next/link";
import {
  Facebook,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  ShieldCheck,
  Clock,
  Lock,
} from "lucide-react";
import { BRAND } from "@/lib/brand";
import { SERVICES_DATA } from "@/lib/services-data";
import { BrandLogo } from "./BrandLogo";

export function SiteFooter() {
  return (
    <footer className="bg-[#0F172A] text-slate-300 border-t-4 border-[#FACC15]">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          {/* Column 1: Brand Identity */}
          <div className="space-y-4">
            <BrandLogo variant="dark" />
            <p className="text-sm leading-relaxed text-slate-300">
              Long Island &amp; NYC&apos;s trusted partner for ground-up custom home
              construction, luxury remodeling, and strategic residential real
              estate—united under one roof to help you{" "}
              <span className="font-bold text-[#FACC15]">BUY, SELL &amp; INVEST</span>.
            </p>
            <div className="inline-flex items-center gap-2 rounded-lg bg-[#1E327C] px-3 py-2 text-xs font-semibold text-white border border-white/10">
              <ShieldCheck className="h-4 w-4 text-[#FACC15]" />
              <span>Licensed &amp; Fully Insured • NY</span>
            </div>
          </div>

          {/* Column 2: Services */}
          <div>
            <h3 className="mb-4 text-sm font-extrabold tracking-wider text-[#FACC15] uppercase">
              Construction &amp; Real Estate
            </h3>
            <ul className="space-y-2.5 text-sm">
              {SERVICES_DATA.map((service) => (
                <li key={service.slug}>
                  <Link
                    href={`/services/${service.slug}`}
                    className="transition hover:text-[#FACC15]"
                  >
                    {service.title}
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  href="/projects"
                  className="font-semibold text-white transition hover:text-[#FACC15]"
                >
                  View Full Portfolio &amp; Listings →
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 3: Service Areas */}
          <div>
            <h3 className="mb-4 text-sm font-extrabold tracking-wider text-[#FACC15] uppercase">
              Service Areas
            </h3>
            <div className="grid grid-cols-2 gap-x-3 gap-y-2 text-sm">
              {BRAND.serviceAreas.map((area) => (
                <span key={area} className="text-slate-300">
                  • {area}
                </span>
              ))}
            </div>
            <div className="mt-5 rounded-lg bg-white/5 p-3 text-xs text-slate-300 border border-white/10">
              <p className="font-semibold text-white">Headquartered in Elmont, NY</p>
              <p className="mt-1 text-slate-400">
                Serving Long Island (Nassau &amp; Suffolk), Queens &amp; NYC, Hudson
                Valley (Orange &amp; Dutchess), and Capital Region (Albany, Saratoga
                &amp; Schenectady Counties).
              </p>
            </div>
          </div>

          {/* Column 4: Direct Contact */}
          <div>
            <h3 className="mb-4 text-sm font-extrabold tracking-wider text-[#FACC15] uppercase">
              Contact Our Office
            </h3>
            <ul className="space-y-3 text-sm">
              <li>
                <a
                  href={BRAND.mapsHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-start gap-2.5 transition hover:text-[#FACC15]"
                >
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#FACC15]" />
                  <span>{BRAND.address}</span>
                </a>
              </li>
              <li>
                <a
                  href={BRAND.phoneHref}
                  className="flex items-center gap-2.5 font-semibold text-white transition hover:text-[#FACC15]"
                >
                  <Phone className="h-4 w-4 shrink-0 text-[#FACC15]" />
                  <span>Tel: {BRAND.phoneDisplay}</span>
                </a>
              </li>
              <li>
                <a
                  href={BRAND.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2.5 font-semibold text-emerald-400 transition hover:text-emerald-300"
                >
                  <MessageCircle className="h-4 w-4 shrink-0" />
                  <span>WhatsApp: {BRAND.phoneDisplay}</span>
                </a>
              </li>
              <li>
                <a
                  href={BRAND.emailHref}
                  className="flex items-center gap-2.5 transition hover:text-[#FACC15]"
                >
                  <Mail className="h-4 w-4 shrink-0 text-[#FACC15]" />
                  <span>{BRAND.email}</span>
                </a>
              </li>
              <li>
                <a
                  href={BRAND.facebookHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2.5 font-semibold text-sky-300 transition hover:text-[#FACC15]"
                >
                  <Facebook className="h-4 w-4 shrink-0" />
                  <span>Facebook: {BRAND.facebookName}</span>
                </a>
              </li>
              <li className="flex items-start gap-2.5 text-xs text-slate-400">
                <Clock className="mt-0.5 h-4 w-4 shrink-0 text-[#FACC15]" />
                <span>{BRAND.hours}</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-6 text-xs text-slate-400 sm:flex-row">
          <p>
            © {new Date().getFullYear()} {BRAND.name} — {BRAND.subtitle}. All
            rights reserved.
          </p>
          <div className="flex items-center gap-5">
            <Link href="/about" className="hover:text-white">
              About Us
            </Link>
            <Link href="/contact" className="hover:text-white">
              Free Estimate
            </Link>
            <Link
              href="/admin"
              className="inline-flex items-center gap-1 text-slate-300 hover:text-[#FACC15]"
            >
              <Lock className="h-3 w-3" />
              <span>Owner Dashboard</span>
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
