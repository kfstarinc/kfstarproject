import type { Metadata } from "next";
import { SeoLandingPage, type SeoLandingConfig } from "@/components/SeoLandingPage";

const CONFIG: SeoLandingConfig = {
  slug: "two-family-investment-builds-queens-nyc",
  badge: "Queens & NYC Multi-Family",
  h1: "Two-Family Homes & Real Estate Investment Builds in Queens & NYC",
  lead:
    "NYC DOB-compliant brick and limestone two-family residences engineered for multi-generational living, strong rental cash flow, and 1031 exchange opportunities.",
  areaLabel: "Jamaica Estates, Queens Village, Bellerose & NYC Boroughs",
  heroImage:
    "https://images.unsplash.com/photo-1564013799919-ab600027ffc6?auto=format&fit=crop&w=1600&q=80",
  highlightsTitle: "Queens Two-Family & Investment Build Standards",
  highlights: [
    "Full NYC Department of Buildings (DOB) NB / Alt-1 filing coordination, fire-rated assemblies & sprinkler compliance",
    "Separate high-efficiency gas boilers, hot water systems, and separate ConEd electric/gas meters",
    "Turnkey acquisition, construction budgeting, and disposition support under BUY, SELL & INVEST",
    "Brick, limestone, and stucco facades with private driveways and finished cellar spaces",
  ],
  sections: [
    {
      heading: "Built for Owner-Occupants and Multi-Family Investors",
      body: "From Jamaica Estates duplex-over-garden two-family homes to full multi-family gut rehabilitations across Queens, K&F STAR INC pairs disciplined construction timelines with real-world rental yield and resale underwriting.",
    },
    {
      heading: "Acquisitions, Joint Ventures & Turnkey Properties For Sale",
      body: "Looking to purchase a completed two-family build or partner on a ground-up Queens parcel? Browse our active For Sale listings or speak directly with our investment desk.",
    },
  ],
  relatedServiceSlug: "real-estate-investing",
  relatedServiceLabel: "Investment Opportunities",
  projectFilterHref: "/projects?filter=For+Sale+%2F+Investment",
  projectFilterLabel: "View For Sale & Investment Builds",
  defaultServiceOption: "Property Development & Investment (JV / Flip)",
};

export const metadata: Metadata = {
  title: {
    absolute: "Two-Family Investment Builds in Queens & NYC, NY | K&F STAR INC",
  },
  description:
    "NYC DOB-compliant two-family new construction, multi-family renovations, and real estate investment opportunities in Jamaica Estates, Queens & NYC.",
  alternates: {
    canonical: "https://www.kfstarinc.com/two-family-investment-builds-queens-nyc",
  },
  openGraph: {
    title: "Two-Family Investment Builds in Queens & NYC | K&F STAR INC",
    description:
      "Multi-family new construction and investment real estate across Queens & NYC by K&F STAR INC.",
    url: "https://www.kfstarinc.com/two-family-investment-builds-queens-nyc",
    type: "website",
  },
};

export default function QueensTwoFamilyPage() {
  return <SeoLandingPage config={CONFIG} />;
}
