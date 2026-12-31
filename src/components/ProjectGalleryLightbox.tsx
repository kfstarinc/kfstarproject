"use client";

import { useEffect, useState } from "react";
import { ChevronLeft, ChevronRight, Expand, X } from "lucide-react";

export function ProjectGalleryLightbox({
  images,
  title,
  location,
  category,
}: {
  images: string[];
  title: string;
  location?: string;
  category?: string;
}) {
  const safeImages = images.length > 0 ? images : [];
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [lightboxOpen, setLightboxOpen] = useState(false);

  const descriptor = [category, location ? `in ${location}` : ""]
    .filter(Boolean)
    .join(" ");
  const altPrefix = descriptor ? `${title} — ${descriptor}` : title;

  useEffect(() => {
    if (!lightboxOpen) return;
    function onKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") setLightboxOpen(false);
      if (e.key === "ArrowRight") {
        setSelectedIndex((prev) => (prev + 1) % safeImages.length);
      }
      if (e.key === "ArrowLeft") {
        setSelectedIndex(
          (prev) => (prev - 1 + safeImages.length) % safeImages.length
        );
      }
    }
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [lightboxOpen, safeImages.length]);

  if (safeImages.length === 0) return null;

  return (
    <div>
      {/* Main Cover Photo */}
      <div className="group relative overflow-hidden rounded-2xl border border-slate-200 bg-slate-100 shadow-lg">
        <img
          src={safeImages[selectedIndex]}
          alt={`${altPrefix} — Photo ${selectedIndex + 1} of ${safeImages.length}`}
          onClick={() => setLightboxOpen(true)}
          className="h-[340px] w-full cursor-zoom-in object-cover sm:h-[460px]"
        />
        <button
          type="button"
          onClick={() => setLightboxOpen(true)}
          className="absolute right-4 bottom-4 inline-flex items-center gap-2 rounded-xl bg-[#0F172A]/85 px-4 py-2 text-xs font-bold text-white backdrop-blur-sm transition hover:bg-[#1E327C]"
        >
          <Expand className="h-4 w-4 text-[#FACC15]" />
          <span>Open Fullscreen Gallery ({safeImages.length})</span>
        </button>

        {safeImages.length > 1 && (
          <>
            <button
              type="button"
              aria-label="Previous photo"
              onClick={() =>
                setSelectedIndex(
                  (prev) => (prev - 1 + safeImages.length) % safeImages.length
                )
              }
              className="absolute left-3 top-1/2 -translate-y-1/2 rounded-full bg-white/90 p-2 text-[#0F172A] shadow-md transition hover:bg-[#FACC15]"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>
            <button
              type="button"
              aria-label="Next photo"
              onClick={() =>
                setSelectedIndex((prev) => (prev + 1) % safeImages.length)
              }
              className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full bg-white/90 p-2 text-[#0F172A] shadow-md transition hover:bg-[#FACC15]"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </>
        )}
      </div>

      {/* Thumbnails */}
      {safeImages.length > 1 && (
        <div className="mt-3 grid grid-cols-4 gap-3 sm:grid-cols-6">
          {safeImages.map((img, idx) => (
            <button
              key={`${img}-${idx}`}
              type="button"
              onClick={() => setSelectedIndex(idx)}
              className={`relative h-20 overflow-hidden rounded-xl border-2 transition ${
                idx === selectedIndex
                  ? "border-[#1E327C] ring-2 ring-[#FACC15]"
                  : "border-transparent opacity-75 hover:opacity-100"
              }`}
            >
              <img
                src={img}
                alt={`${altPrefix} — Gallery thumbnail ${idx + 1}`}
                loading="lazy"
                className="h-full w-full object-cover"
              />
            </button>
          ))}
        </div>
      )}

      {/* Fullscreen Lightbox Modal */}
      {lightboxOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#0F172A]/95 p-4 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
        >
          <button
            type="button"
            aria-label="Close lightbox"
            onClick={() => setLightboxOpen(false)}
            className="absolute right-5 top-5 rounded-full bg-white/10 p-2.5 text-white hover:bg-[#FACC15] hover:text-[#0F172A]"
          >
            <X className="h-6 w-6" />
          </button>

          {safeImages.length > 1 && (
            <button
              type="button"
              aria-label="Previous image"
              onClick={() =>
                setSelectedIndex(
                  (prev) => (prev - 1 + safeImages.length) % safeImages.length
                )
              }
              className="absolute left-4 top-1/2 -translate-y-1/2 rounded-full bg-white/15 p-3 text-white hover:bg-[#FACC15] hover:text-[#0F172A]"
            >
              <ChevronLeft className="h-6 w-6" />
            </button>
          )}

          <div className="max-h-[85vh] max-w-5xl text-center">
            <img
              src={safeImages[selectedIndex]}
              alt={`${altPrefix} — Fullscreen View ${selectedIndex + 1}`}
              className="mx-auto max-h-[78vh] rounded-xl object-contain shadow-2xl"
            />
            <p className="mt-3 text-xs font-semibold text-slate-300">
              {title} — Photo {selectedIndex + 1} of {safeImages.length}
            </p>
          </div>

          {safeImages.length > 1 && (
            <button
              type="button"
              aria-label="Next image"
              onClick={() =>
                setSelectedIndex((prev) => (prev + 1) % safeImages.length)
              }
              className="absolute right-4 top-1/2 -translate-y-1/2 rounded-full bg-white/15 p-3 text-white hover:bg-[#FACC15] hover:text-[#0F172A]"
            >
              <ChevronRight className="h-6 w-6" />
            </button>
          )}
        </div>
      )}
    </div>
  );
}
