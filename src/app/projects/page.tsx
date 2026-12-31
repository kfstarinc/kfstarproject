import type { Metadata } from "next";
import { Suspense } from "react";
import Link from "next/link";
import { PlusCircle } from "lucide-react";
import { getProjects } from "@/lib/store";
import { ProjectsPortfolioClient } from "@/components/ProjectsPortfolioClient";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: {
    absolute:
      "Projects & Properties Portfolio in Long Island & NYC, NY | K&F STAR INC",
  },
  description:
    "Browse K&F STAR INC custom home builds, second-story dormers, gut renovations, and properties for sale across Elmont, Valley Stream, Garden City, Franklin Square, and Queens.",
  alternates: {
    canonical: "https://www.kfstarinc.com/projects",
  },
  openGraph: {
    type: "website",
    url: "https://www.kfstarinc.com/projects",
    title:
      "Projects & Properties Portfolio in Long Island & NYC, NY | K&F STAR INC",
    description:
      "Explore completed custom builds, active construction sites, home renovations, and turnkey properties for sale across Long Island & NYC.",
    images: [
      {
        url: "https://www.kfstarinc.com/og-image.png",
        width: 1200,
        height: 630,
        alt: "K&F STAR INC Projects & Properties Portfolio",
      },
    ],
  },
};

export default async function ProjectsPage() {
  const projects = await getProjects();

  return (
    <div>
      {/* Banner */}
      <section className="bg-[#0F172A] py-16 text-white sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <span className="inline-block rounded-full bg-[#FACC15] px-3.5 py-1 text-xs font-black tracking-widest text-[#0F172A] uppercase">
                Portfolio &amp; Active Listings
              </span>
              <h1 className="mt-4 font-serif-brand text-3xl font-extrabold sm:text-5xl">
                Projects &amp; Available Properties
              </h1>
              <p className="mt-3 max-w-2xl text-base text-slate-300">
                Explore completed custom builds, active construction sites, home
                renovations, and turnkey properties available for purchase across Long
                Island &amp; NYC.
              </p>
            </div>
            <Link
              href="/admin"
              className="inline-flex items-center gap-2 rounded-xl border border-white/25 bg-white/10 px-4 py-2.5 text-xs font-bold text-white transition hover:border-[#FACC15] hover:text-[#FACC15]"
            >
              <PlusCircle className="h-4 w-4" />
              <span>Owner: Add / Manage Projects</span>
            </Link>
          </div>
        </div>
      </section>

      {/* Portfolio Grid */}
      <section className="bg-slate-50 py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Suspense
            fallback={
              <div className="rounded-2xl border border-slate-200 bg-white p-12 text-center text-sm text-slate-500">
                Loading projects...
              </div>
            }
          >
            <ProjectsPortfolioClient initialProjects={projects} />
          </Suspense>
        </div>
      </section>
    </div>
  );
}
