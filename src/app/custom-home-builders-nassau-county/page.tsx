import type { Metadata } from "next";
import { SeoLandingPage, type SeoLandingConfig } from "@/components/SeoLandingPage";

const CONFIG: SeoLandingConfig = {
  slug: "custom-home-builders-nassau-county",
  badge: "Nassau County Custom Homes",
  h1: "Custom Home Builders in Nassau County, NY",
  lead:
    "K&F STAR INC designs and builds ground-up custom Colonials, transitional residences, and luxury single-family homes across Elmont, Garden City, Franklin Square, New Hyde Park, Merrick, and Rockville Centre.",
  areaLabel: "Nassau County • Elmont, Garden City, Valley Stream, Franklin Square & Merrick",
  heroImage:
    "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1600&q=80",
  highlightsTitle: "Nassau County New Construction Capabilities",
  highlights: [
    "In-house lot evaluation, survey review, and Town of Hempstead / North Hempstead / Oyster Bay permitting",
    "9-foot poured concrete foundations, structural steel framing, and Energy Star thermal envelopes",
    "Turnkey architectural finishes: custom shaker kitchens, white oak flooring, cultured stone & Hardie siding",
    "Integrated Real Estate support to help you acquire a buildable lot or sell an existing home",
  ],
  sections: [
    {
      heading: "Ground-Up Custom Residences Built for Nassau County Lots",
      body: "From 50x100 village lots in Elmont and Franklin Square to oversized estates in Garden City and Rockville Centre, our team handles demolition, excavation, foundation engineering, framing, MEP systems, and final Certificate of Occupancy under one roof.",
    },
    {
      heading: "One Partner for Land Acquisition, Architecture & Construction",
      body: "Because K&F STAR INC operates as both a licensed Real Estate company (BUY, SELL & INVEST) and a licensed & insured general contractor, we verify zoning, FAR limits, and build budgets before you ever close on a tear-down or vacant parcel.",
    },
  ],
  relatedServiceSlug: "new-construction",
  relatedServiceLabel: "New Construction Details",
  projectFilterHref: "/projects?filter=New+Construction",
  projectFilterLabel: "View New Constructions",
  defaultServiceOption: "New Custom Home Construction",
};

export const metadata: Metadata = {
  title: { absolute: "Custom Home Builders in Nassau County, NY | K&F STAR INC" },
  description:
    "Licensed & insured custom home builders in Nassau County, NY. Ground-up new construction, Town of Hempstead permits, and turnkey builds in Elmont, Garden City, Valley Stream & Franklin Square.",
  alternates: {
    canonical: "https://www.kfstarinc.com/custom-home-builders-nassau-county",
  },
  openGraph: {
    title: "Custom Home Builders in Nassau County, NY | K&F STAR INC",
    description:
      "Ground-up custom home construction and real estate support across Elmont, Garden City, Franklin Square, Merrick & Nassau County.",
    url: "https://www.kfstarinc.com/custom-home-builders-nassau-county",
    type: "website",
  },
};

export default function NassauCustomHomesPage() {
  return <SeoLandingPage config={CONFIG} />;
}
