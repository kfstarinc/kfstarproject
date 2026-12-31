import type { Metadata } from "next";
import { SeoLandingPage, type SeoLandingConfig } from "@/components/SeoLandingPage";

const CONFIG: SeoLandingConfig = {
  slug: "real-estate-construction-capital-region-ny",
  badge: "Capital Region • Albany, Saratoga & Schenectady",
  h1: "Real Estate & Custom Construction in Albany, Saratoga & Schenectady Counties, NY",
  lead:
    "Unified BUY, SELL & INVEST real estate brokerage and custom home construction across New York's Capital Region—helping homeowners, buyers, and investors build lasting value.",
  areaLabel: "Albany County, Saratoga County & Schenectady County, NY",
  heroImage:
    "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1600&q=80",
  highlightsTitle: "Capital Region Construction & Real Estate Services",
  highlights: [
    "Buyer walkthroughs with real-time construction and renovation cost underwriting",
    "Ground-up single-family builds, home additions, gut renovations, and kitchen/bath/basement remodeling",
    "Pre-listing strategic refreshes and architectural marketing to maximize seller proceeds",
    "Value-add and multi-family real estate investment execution across Albany, Saratoga & Schenectady",
  ],
  sections: [
    {
      heading: "Buy, Renovate, Build & Invest Across Upstate's Fastest-Growing Corridor",
      body: "Across Albany County, Saratoga County, and Schenectady County, buyers and investors face older housing stock alongside strong residential demand. K&F STAR INC brings licensed construction execution together with strategic real estate representation so you know exact repair costs and post-renovation value before closing.",
    },
    {
      heading: "Transparent Timelines & Licensed Craftsmanship",
      body: "From 3–10 week kitchen, bath, and basement upgrades to 3.5–6 month full gut remodels and 8–12 month new builds, our team keeps every milestone clear from consultation through closing.",
    },
  ],
  relatedServiceSlug: "buy-sell",
  relatedServiceLabel: "Buy & Sell Real Estate",
  projectFilterHref: "/projects",
  projectFilterLabel: "Explore Full Portfolio",
  defaultServiceOption: "Buy or Sell Real Estate (Long Island / NYC)",
};

export const metadata: Metadata = {
  title: {
    absolute:
      "Real Estate & Construction in Albany, Saratoga & Schenectady, NY | K&F STAR INC",
  },
  description:
    "Buy, Sell & Invest real estate and custom home construction services across Albany County, Saratoga County, and Schenectady County, NY with K&F STAR INC.",
  alternates: {
    canonical:
      "https://www.kfstarinc.com/real-estate-construction-capital-region-ny",
  },
  openGraph: {
    title:
      "Real Estate & Construction in Albany, Saratoga & Schenectady Counties | K&F STAR INC",
    description:
      "Custom construction, remodeling, and BUY, SELL & INVEST real estate support in NY's Capital Region.",
    url: "https://www.kfstarinc.com/real-estate-construction-capital-region-ny",
    type: "website",
  },
};

export default function CapitalRegionPage() {
  return <SeoLandingPage config={CONFIG} />;
}
