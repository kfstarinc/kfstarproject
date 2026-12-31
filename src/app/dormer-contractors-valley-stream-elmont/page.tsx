import type { Metadata } from "next";
import { SeoLandingPage, type SeoLandingConfig } from "@/components/SeoLandingPage";

const CONFIG: SeoLandingConfig = {
  slug: "dormer-contractors-valley-stream-elmont",
  badge: "Dormers & Home Extensions",
  h1: "Second-Story Dormer & Extension Contractors in Valley Stream & Elmont, NY",
  lead:
    "Convert a cramped Cape or Ranch into a spacious 4-to-5 bedroom Colonial with structural steel framing, full second-story dormers, and seamless rear kitchen extensions.",
  areaLabel: "Valley Stream, Elmont, Franklin Square & New Hyde Park, NY",
  heroImage:
    "https://images.unsplash.com/photo-1541888946425-d81bb19240f5?auto=format&fit=crop&w=1600&q=80",
  highlightsTitle: "Why Homeowners Choose K&F STAR INC for Dormers",
  highlights: [
    "Complete Town of Hempstead and Village architectural plans, structural steel calculations & permit expediting",
    "Recessed steel flitch and I-beams for open-concept main floors without intrusive support columns",
    "Typical 3.5–6 month turnaround with rapid roof dry-in weatherproofing",
    "Full exterior siding, roofing, portico, and HVAC upgrades so the expanded home looks brand new",
  ],
  sections: [
    {
      heading: "Expand Your Living Space Without Leaving Your Neighborhood",
      body: "Headquartered right on Dutch Broadway in Elmont, K&F STAR INC helps Valley Stream and Elmont families double their square footage—adding primary suites, upstairs laundry rooms, and rear great-room extensions while staying in their preferred school districts.",
    },
    {
      heading: "Engineered for Maximum Long Island Equity",
      body: "Our dual Real Estate & Construction perspective ensures every dormer layout aligns with neighborhood appraisal comparables, delivering lasting comfort and strong property value growth.",
    },
  ],
  relatedServiceSlug: "extensions-dormers",
  relatedServiceLabel: "Extensions & Dormers Scope",
  projectFilterHref: "/projects?filter=Renovations",
  projectFilterLabel: "View Renovation Projects",
  defaultServiceOption: "Home Extension / Second-Story Dormer",
};

export const metadata: Metadata = {
  title: {
    absolute: "Dormer Contractors in Valley Stream & Elmont, NY | K&F STAR INC",
  },
  description:
    "Second-story dormers, Cape-to-Colonial conversions, and rear home extensions in Valley Stream, Elmont & Franklin Square, NY. Licensed, insured, and Town of Hempstead permit ready.",
  alternates: {
    canonical: "https://www.kfstarinc.com/dormer-contractors-valley-stream-elmont",
  },
  openGraph: {
    title: "Dormer Contractors in Valley Stream & Elmont, NY | K&F STAR INC",
    description:
      "Convert your Cape or Ranch into a full Colonial with K&F STAR INC in Valley Stream and Elmont, NY.",
    url: "https://www.kfstarinc.com/dormer-contractors-valley-stream-elmont",
    type: "website",
  },
};

export default function ValleyStreamDormersPage() {
  return <SeoLandingPage config={CONFIG} />;
}
