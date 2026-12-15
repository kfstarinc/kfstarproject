"use client";

import { MessageCircle, Phone } from "lucide-react";
import { BRAND } from "@/lib/brand";

export function FloatingContactButtons() {
  return (
    <>
      {/* Mobile Sticky Bottom Action Bar */}
      <div className="fixed inset-x-0 bottom-0 z-40 grid grid-cols-2 gap-2 border-t border-slate-200 bg-white/95 p-2.5 shadow-[0_-6px_20px_rgba(15,23,42,0.14)] backdrop-blur-md md:hidden">
        <a
          href={BRAND.phoneHref}
          className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#1E327C] px-4 py-3 text-sm font-bold text-white shadow transition active:scale-95"
        >
          <Phone className="h-4 w-4 text-[#FACC15]" />
          <span>Call Now</span>
        </a>
        <a
          href={BRAND.whatsappHref}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center justify-center gap-2 rounded-lg bg-emerald-600 px-4 py-3 text-sm font-bold text-white shadow transition active:scale-95"
        >
          <MessageCircle className="h-4 w-4" />
          <span>WhatsApp</span>
        </a>
      </div>

      {/* Desktop Floating WhatsApp Button */}
      <a
        href={BRAND.whatsappHref}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat on WhatsApp with K&F STAR INC"
        className="animate-pulse-ring fixed bottom-6 right-6 z-40 hidden items-center gap-2.5 rounded-full bg-emerald-600 px-5 py-3.5 text-sm font-bold text-white shadow-xl transition hover:scale-105 hover:bg-emerald-500 md:inline-flex"
      >
        <MessageCircle className="h-5 w-5" />
        <span>WhatsApp Us</span>
      </a>
    </>
  );
}
