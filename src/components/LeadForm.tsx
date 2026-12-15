"use client";

import { useState } from "react";
import { CheckCircle2, Loader2, Send } from "lucide-react";
import { BRAND } from "@/lib/brand";

interface LeadFormProps {
  sourcePage: string;
  defaultService?: string;
  projectId?: string;
  projectTitle?: string;
  compact?: boolean;
  heading?: string;
  subheading?: string;
  submitLabel?: string;
  dark?: boolean;
}

const SERVICE_OPTIONS = [
  "New Custom Home Construction",
  "Home Extension / Second-Story Dormer",
  "Full Gut Renovation & Remodeling",
  "Kitchen, Bathroom & Basement Finishing",
  "Buy or Sell Real Estate (Long Island / NYC)",
  "Property Development & Investment (JV / Flip)",
  "General Consultation / Property Valuation",
];

const BUDGET_OPTIONS = [
  "Under $100,000",
  "$100,000 – $250,000",
  "$250,000 – $500,000",
  "$500,000 – $1,000,000",
  "$1,000,000+",
  "Real Estate Buy / Sell Inquiry",
];

const TIMELINE_OPTIONS = [
  "Immediate / Ready Now",
  "Within 1 – 3 Months",
  "3 – 6 Months",
  "6+ Months / Planning Phase",
];

export function LeadForm({
  sourcePage,
  defaultService = SERVICE_OPTIONS[0],
  projectId,
  projectTitle,
  compact = false,
  heading = "Request Your Free Estimate & Consultation",
  subheading = "Speak directly with K&F STAR INC builders & real estate specialists.",
  submitLabel = "Request Free Estimate",
  dark = false,
}: LeadFormProps) {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [serviceType, setServiceType] = useState(defaultService);
  const [propertyLocation, setPropertyLocation] = useState("");
  const [budget, setBudget] = useState(BUDGET_OPTIONS[2]);
  const [timeline, setTimeline] = useState(TIMELINE_OPTIONS[1]);
  const [message, setMessage] = useState(
    projectTitle ? `I would like more information about "${projectTitle}" or building a similar property.` : ""
  );
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState("");

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    setSubmitting(true);

    try {
      const res = await fetch("/api/leads", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name,
          phone,
          email,
          serviceType,
          propertyLocation,
          budget,
          timeline,
          message,
          projectId,
          projectTitle,
          sourcePage,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || "Unable to submit form.");
      }
      setSubmitted(true);
      setName("");
      setPhone("");
      setEmail("");
      setPropertyLocation("");
      setMessage("");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong.");
    } finally {
      setSubmitting(false);
    }
  }

  const labelClass = `block text-xs font-bold uppercase tracking-wider mb-1.5 ${
    dark ? "text-slate-200" : "text-slate-700"
  }`;
  const inputClass = `w-full rounded-lg border px-3.5 py-2.5 text-sm outline-none transition ${
    dark
      ? "border-white/20 bg-white/10 text-white placeholder:text-slate-300 focus:border-[#FACC15] focus:bg-white/15"
      : "border-slate-300 bg-white text-slate-900 placeholder:text-slate-400 focus:border-[#1E327C] focus:ring-2 focus:ring-[#1E327C]/15"
  }`;
  const selectOptionClass = "text-slate-900 bg-white";

  if (submitted) {
    return (
      <div
        className={`rounded-2xl border p-8 text-center shadow-lg ${
          dark
            ? "border-[#FACC15]/40 bg-[#152459] text-white"
            : "border-emerald-200 bg-emerald-50 text-slate-900"
        }`}
      >
        <CheckCircle2 className="mx-auto h-12 w-12 text-emerald-500" />
        <h3 className="mt-4 text-xl font-extrabold">
          Thank You! Your Inquiry Has Been Received
        </h3>
        <p className={`mt-2 text-sm ${dark ? "text-slate-200" : "text-slate-600"}`}>
          A K&amp;F STAR INC specialist will contact you shortly. Need immediate
          assistance? Call or WhatsApp us at{" "}
          <a href={BRAND.phoneHref} className="font-bold underline">
            {BRAND.phoneDisplay}
          </a>
          .
        </p>
        <button
          type="button"
          onClick={() => setSubmitted(false)}
          className="mt-6 rounded-lg bg-[#1E327C] px-5 py-2.5 text-xs font-bold text-white uppercase tracking-wider hover:bg-[#152459]"
        >
          Submit Another Request
        </button>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className={`rounded-2xl border p-6 sm:p-8 shadow-xl ${
        dark
          ? "border-white/15 bg-[#152459]/90 text-white"
          : "border-slate-200 bg-white text-slate-900"
      }`}
    >
      <div className="mb-6">
        <h3 className="text-xl font-extrabold sm:text-2xl">{heading}</h3>
        <p className={`mt-1.5 text-sm ${dark ? "text-slate-300" : "text-slate-600"}`}>
          {subheading}
        </p>
      </div>

      {error && (
        <div className="mb-4 rounded-lg border border-red-300 bg-red-50 px-4 py-3 text-sm font-medium text-red-800">
          {error}
        </div>
      )}

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label className={labelClass}>Full Name *</label>
          <input
            type="text"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="John & Sarah Doe"
            className={inputClass}
          />
        </div>
        <div>
          <label className={labelClass}>Phone / WhatsApp *</label>
          <input
            type="tel"
            required
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="(516) 555-0199"
            className={inputClass}
          />
        </div>
        <div>
          <label className={labelClass}>Email Address *</label>
          <input
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@example.com"
            className={inputClass}
          />
        </div>
        <div>
          <label className={labelClass}>Property Location / County</label>
          <input
            type="text"
            value={propertyLocation}
            onChange={(e) => setPropertyLocation(e.target.value)}
            placeholder="Elmont, Nassau, Queens, Albany, Saratoga, Orange, Dutchess..."
            className={inputClass}
          />
        </div>

        <div className={compact ? "sm:col-span-2" : ""}>
          <label className={labelClass}>Service / Interest Type</label>
          <select
            value={serviceType}
            onChange={(e) => setServiceType(e.target.value)}
            className={inputClass}
          >
            {SERVICE_OPTIONS.map((opt) => (
              <option key={opt} value={opt} className={selectOptionClass}>
                {opt}
              </option>
            ))}
          </select>
        </div>

        {!compact && (
          <>
            <div>
              <label className={labelClass}>Estimated Budget</label>
              <select
                value={budget}
                onChange={(e) => setBudget(e.target.value)}
                className={inputClass}
              >
                {BUDGET_OPTIONS.map((opt) => (
                  <option key={opt} value={opt} className={selectOptionClass}>
                    {opt}
                  </option>
                ))}
              </select>
            </div>
            <div className="sm:col-span-2">
              <label className={labelClass}>Desired Timeline</label>
              <select
                value={timeline}
                onChange={(e) => setTimeline(e.target.value)}
                className={inputClass}
              >
                {TIMELINE_OPTIONS.map((opt) => (
                  <option key={opt} value={opt} className={selectOptionClass}>
                    {opt}
                  </option>
                ))}
              </select>
            </div>
          </>
        )}

        <div className="sm:col-span-2">
          <label className={labelClass}>Project Details / Questions</label>
          <textarea
            rows={compact ? 3 : 4}
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder="Tell us about your lot, existing house, desired bedrooms/baths, or buying/selling goals..."
            className={inputClass}
          />
        </div>
      </div>

      <button
        type="submit"
        disabled={submitting}
        className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#FACC15] px-6 py-3.5 text-sm font-extrabold text-[#0F172A] shadow-md transition hover:bg-[#EAB308] disabled:opacity-60"
      >
        {submitting ? (
          <>
            <Loader2 className="h-4 w-4 animate-spin" />
            <span>Submitting Inquiry...</span>
          </>
        ) : (
          <>
            <Send className="h-4 w-4" />
            <span>{submitLabel}</span>
          </>
        )}
      </button>
    </form>
  );
}
