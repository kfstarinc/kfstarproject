import type { Metadata } from "next";
import { SeoLandingPage, type SeoLandingConfig } from "@/components/SeoLandingPage";

const CONFIG: SeoLandingConfig = {
  slug: "gut-renovations-hudson-valley-ny",
  badge: "Hudson Valley • Orange & Dutchess",
  h1: "Full Gut Renovations & Custom Remodeling in Hudson Valley, NY (Orange & Dutchess Counties)",
  lead:
    "Transform older Hudson Valley homes and investment properties in Orange County and Dutchess County down to the studs—with modernized mechanicals, open-concept kitchens, and durable exterior finishes.",
  areaLabel: "Orange County & Dutchess County • Hudson Valley, NY",
  heroImage:
    "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=1600&q=80",
  highlightsTitle: "Hudson Valley Renovation & Remodeling Scope",
  highlights: [
    "Complete down-to-the-studs demolition, framing repairs, and structural beam openings",
    "Full electrical service upgrades, PEX plumbing, high-efficiency heating/cooling, and spray-foam insulation",
    "Custom kitchens, spa-grade bathrooms, and waterproofed finished basements (3–10 week room schedules)",
    "Integrated Buy, Renovate & Sell guidance for Hudson Valley homeowners and property investors",
  ],
  sections: [
    {
      heading: "Modernizing Orange & Dutchess County Homes Without Compromising Structure",
      body: "Older residences across Orange County and Dutchess County often require more than cosmetic paint. K&F STAR INC strips compromised walls, updates plumbing and electrical systems to modern NY codes, and delivers bright, energy-efficient open floor plans built for decades of reliability.",
    },
    {
      heading: "Single-Source Accountability From Purchase to Completion",
      body: "Whether you are upgrading a primary residence or executing a value-add investment renovation in the Hudson Valley, our licensed and insured team delivers transparent milestone schedules and clear pricing.",
    },
  ],
  relatedServiceSlug: "gut-renovations",
  relatedServiceLabel: "Gut Renovations Scope",
  projectFilterHref: "/projects?filter=Renovations",
  projectFilterLabel: "View Completed Remodels",
  defaultServiceOption: "Full Gut Renovation & Remodeling",
};

export const metadata: Metadata = {
  title: {
    absolute:
      "Gut Renovations in Orange & Dutchess County, NY | K&F STAR INC",
  },
  description:
    "Full gut renovations, custom kitchens, bathrooms, and home remodeling across Orange County and Dutchess County in Hudson Valley, NY by K&F STAR INC.",
  alternates: {
    canonical: "https://www.kfstarinc.com/gut-renovations-hudson-valley-ny",
  },
  openGraph: {
    title: "Gut Renovations in Hudson Valley, NY | K&F STAR INC",
    description:
      "Licensed general contracting and full-home gut renovations across Orange and Dutchess Counties, NY.",
    url: "https://www.kfstarinc.com/gut-renovations-hudson-valley-ny",
    type: "website",
  },
};

export default function HudsonValleyRenovationsPage() {
  return <SeoLandingPage config={CONFIG} />;
}
