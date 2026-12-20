"use client";

import { useState } from "react";
import { CheckCircle2, Loader2, MessageSquarePlus, Star, X } from "lucide-react";
import type { Review } from "@/lib/types";

const PROJECT_TYPES = [
  "Custom New Construction",
  "Second-Story Dormer & Extension",
  "Full Gut Renovation",
  "Kitchen, Bathroom & Basement Remodel",
  "Real Estate Buy & Sell",
  "Property Development & Investment",
];

export function ClientReviewsSection({ reviews }: { reviews: Review[] }) {
  const [modalOpen, setModalOpen] = useState(false);
  const [name, setName] = useState("");
  const [project, setProject] = useState(PROJECT_TYPES[0]);
  const [location, setLocation] = useState("");
  const [rating, setRating] = useState(5);
  const [quote, setQuote] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState("");

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    setSubmitting(true);
    try {
      const res = await fetch("/api/reviews", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, project, location, rating, quote }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Unable to submit review.");
        return;
      }
      setSubmitted(true);
      setName("");
      setLocation("");
      setRating(5);
      setQuote("");
    } catch {
      setError("Network error submitting review.");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <>
      <div className="flex flex-wrap items-center justify-between gap-6">
        <div>
          <span className="inline-block rounded-full bg-[#FACC15]/30 px-3.5 py-1 text-xs font-extrabold tracking-widest text-[#0F172A] uppercase">
            Verified Client Feedback
          </span>
          <h2 className="mt-2 font-serif-brand text-3xl font-extrabold text-[#0F172A] sm:text-4xl">
            Trusted by Long Island &amp; NYC Homeowners
          </h2>
        </div>

        <div className="flex flex-wrap items-center gap-3">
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

          <button
            type="button"
            onClick={() => {
              setSubmitted(false);
              setError("");
              setModalOpen(true);
            }}
            className="inline-flex items-center gap-2 rounded-xl bg-[#1E327C] px-4 py-3 text-xs font-extrabold tracking-wider text-white uppercase shadow-sm transition hover:bg-[#152459]"
          >
            <MessageSquarePlus className="h-4 w-4 text-[#FACC15]" />
            <span>Leave a Review</span>
          </button>
        </div>
      </div>

      <div className="mt-10 grid gap-6 md:grid-cols-3">
        {reviews.map((review) => (
          <div
            key={review.id}
            className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 shadow-sm"
          >
            <div>
              <div className="flex items-center gap-1">
                {[...Array(5)].map((_, idx) => (
                  <Star
                    key={idx}
                    className={`h-4 w-4 ${
                      idx < review.rating
                        ? "fill-[#FACC15] text-[#FACC15]"
                        : "text-slate-300"
                    }`}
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

      {/* Leave a Review Modal */}
      {modalOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#0F172A]/80 p-4 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
        >
          <div className="animate-scale-in w-full max-w-lg rounded-2xl bg-white p-6 shadow-2xl sm:p-8">
            <div className="flex items-center justify-between border-b border-slate-200 pb-3">
              <div>
                <h3 className="font-serif-brand text-xl font-extrabold text-[#0F172A]">
                  Leave a Client Review
                </h3>
                <p className="text-xs text-slate-500">
                  Share your experience working with K&amp;F STAR INC.
                </p>
              </div>
              <button
                type="button"
                onClick={() => setModalOpen(false)}
                className="rounded-lg p-1.5 text-slate-500 hover:bg-slate-100"
                aria-label="Close review modal"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {submitted ? (
              <div className="py-8 text-center">
                <CheckCircle2 className="mx-auto h-12 w-12 text-emerald-600" />
                <h4 className="mt-4 text-lg font-extrabold text-[#0F172A]">
                  Thank You for Your Review!
                </h4>
                <p className="mt-2 text-sm text-slate-600">
                  Your review has been submitted as <strong>Pending</strong> and
                  will appear publicly once approved by our team.
                </p>
                <button
                  type="button"
                  onClick={() => setModalOpen(false)}
                  className="mt-6 rounded-xl bg-[#1E327C] px-6 py-2.5 text-xs font-extrabold text-white uppercase"
                >
                  Close
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="mt-5 space-y-4">
                {error && (
                  <div className="rounded-lg border border-red-200 bg-red-50 px-3.5 py-2.5 text-xs font-bold text-red-700">
                    {error}
                  </div>
                )}

                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label className="mb-1 block text-xs font-bold uppercase text-slate-700">
                      Your Name *
                    </label>
                    <input
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="e.g., Daniel & Sarah R."
                      className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm outline-none focus:border-[#1E327C]"
                    />
                  </div>
                  <div>
                    <label className="mb-1 block text-xs font-bold uppercase text-slate-700">
                      City / Town *
                    </label>
                    <input
                      type="text"
                      required
                      value={location}
                      onChange={(e) => setLocation(e.target.value)}
                      placeholder="e.g., Elmont, NY"
                      className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm outline-none focus:border-[#1E327C]"
                    />
                  </div>
                </div>

                <div>
                  <label className="mb-1 block text-xs font-bold uppercase text-slate-700">
                    Project Type *
                  </label>
                  <select
                    value={project}
                    onChange={(e) => setProject(e.target.value)}
                    className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm outline-none focus:border-[#1E327C]"
                  >
                    {PROJECT_TYPES.map((pt) => (
                      <option key={pt} value={pt}>
                        {pt}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="mb-1 block text-xs font-bold uppercase text-slate-700">
                    Rating (1–5 Stars) *
                  </label>
                  <div className="flex items-center gap-2">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <button
                        key={star}
                        type="button"
                        onClick={() => setRating(star)}
                        className="rounded-lg p-1 transition hover:scale-110"
                        aria-label={`Rate ${star} star${star > 1 ? "s" : ""}`}
                      >
                        <Star
                          className={`h-6 w-6 ${
                            star <= rating
                              ? "fill-[#FACC15] text-[#FACC15]"
                              : "text-slate-300"
                          }`}
                        />
                      </button>
                    ))}
                    <span className="ml-2 text-xs font-bold text-slate-600">
                      {rating} / 5
                    </span>
                  </div>
                </div>

                <div>
                  <label className="mb-1 block text-xs font-bold uppercase text-slate-700">
                    Your Review *
                  </label>
                  <textarea
                    rows={4}
                    required
                    value={quote}
                    onChange={(e) => setQuote(e.target.value)}
                    placeholder="Share details about the workmanship, timeline, communication, or real estate experience..."
                    className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm outline-none focus:border-[#1E327C]"
                  />
                </div>

                <div className="flex justify-end gap-3 pt-2">
                  <button
                    type="button"
                    onClick={() => setModalOpen(false)}
                    className="rounded-xl border border-slate-300 px-4 py-2.5 text-xs font-bold text-slate-700"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    disabled={submitting}
                    className="inline-flex items-center gap-2 rounded-xl bg-[#FACC15] px-5 py-2.5 text-xs font-extrabold text-[#0F172A] shadow hover:bg-[#EAB308]"
                  >
                    {submitting && <Loader2 className="h-3.5 w-3.5 animate-spin" />}
                    <span>Submit Review</span>
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      )}
    </>
  );
}
