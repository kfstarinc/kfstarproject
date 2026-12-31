import { BRAND } from "./brand";
import type { SeoLandingConfig } from "@/components/SeoLandingPage";

export interface AreaSeoEntry {
  slug: string;
  areaName: string;
  regionLabel: string;
  heroImage: string;
  relatedServiceSlug: string;
  relatedServiceLabel: string;
  defaultServiceOption: string;
  projectFilterHref: string;
  projectFilterLabel: string;
}

const AREA_SLUG_MAP: Record<string, Omit<AreaSeoEntry, "areaName">> = {
  Elmont: {
    slug: "elmont",
    regionLabel: "Elmont, NY 11003 • Nassau County",
    heroImage:
      "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1600&q=80",
    relatedServiceSlug: "new-construction",
    relatedServiceLabel: "New Custom Home Construction",
    defaultServiceOption: "New Custom Home Construction",
    projectFilterHref: "/projects?filter=New+Construction",
    projectFilterLabel: "View New Constructions",
  },
  "Valley Stream": {
    slug: "valley-stream",
    regionLabel: "Valley Stream, NY • Nassau County",
    heroImage:
      "https://images.unsplash.com/photo-1541888946425-d81bb19240f5?auto=format&fit=crop&w=1600&q=80",
    relatedServiceSlug: "extensions-dormers",
    relatedServiceLabel: "Extensions & Second-Story Dormers",
    defaultServiceOption: "Home Extension / Second-Story Dormer",
    projectFilterHref: "/projects?filter=Renovations",
    projectFilterLabel: "View Dormer & Remodel Projects",
  },
  "Garden City": {
    slug: "garden-city",
    regionLabel: "Garden City, NY • Nassau County",
    heroImage:
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1600&q=80",
    relatedServiceSlug: "new-construction",
    relatedServiceLabel: "Custom Luxury Estates",
    defaultServiceOption: "New Custom Home Construction",
    projectFilterHref: "/projects?filter=For+Sale+%2F+Investment",
    projectFilterLabel: "View Properties For Sale",
  },
  "Franklin Square": {
    slug: "franklin-square",
    regionLabel: "Franklin Square, NY • Nassau County",
    heroImage:
      "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=1600&q=80",
    relatedServiceSlug: "gut-renovations",
    relatedServiceLabel: "Full Gut Renovations",
    defaultServiceOption: "Full Gut Renovation & Remodeling",
    projectFilterHref: "/projects?filter=Renovations",
    projectFilterLabel: "View Franklin Square Builds",
  },
  "New Hyde Park": {
    slug: "new-hyde-park",
    regionLabel: "New Hyde Park, NY • Nassau County",
    heroImage:
      "https://images.unsplash.com/photo-1600566753376-12c8ab7fb75b?auto=format&fit=crop&w=1600&q=80",
    relatedServiceSlug: "new-construction",
    relatedServiceLabel: "Custom Home Construction",
    defaultServiceOption: "New Custom Home Construction",
    projectFilterHref: "/projects?filter=In+Progress",
    projectFilterLabel: "View Active Builds",
  },
  Merrick: {
    slug: "merrick",
    regionLabel: "Merrick, NY • South Shore Nassau County",
    heroImage:
      "https://images.unsplash.com/photo-1600585154526-990dced4db0d?auto=format&fit=crop&w=1600&q=80",
    relatedServiceSlug: "kitchen-bath-basement",
    relatedServiceLabel: "Kitchen, Bath & Basement Remodeling",
    defaultServiceOption: "Kitchen, Bathroom & Basement Finishing",
    projectFilterHref: "/projects?filter=Completed",
    projectFilterLabel: "View Completed Projects",
  },
  "Rockville Centre": {
    slug: "rockville-centre",
    regionLabel: "Rockville Centre, NY • Nassau County",
    heroImage:
      "https://images.unsplash.com/photo-1570129477492-45c003edd2be?auto=format&fit=crop&w=1600&q=80",
    relatedServiceSlug: "buy-sell",
    relatedServiceLabel: "Buy, Renovate & Sell Real Estate",
    defaultServiceOption: "Buy or Sell Real Estate (Long Island / NYC)",
    projectFilterHref: "/projects?filter=Completed",
    projectFilterLabel: "View Portfolio",
  },
  "Nassau County": {
    slug: "nassau-county",
    regionLabel: "Nassau County, Long Island, NY",
    heroImage:
      "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1600&q=80",
    relatedServiceSlug: "new-construction",
    relatedServiceLabel: "Nassau Custom Home Builders",
    defaultServiceOption: "New Custom Home Construction",
    projectFilterHref: "/projects",
    projectFilterLabel: "Explore Nassau Projects",
  },
  "Suffolk County": {
    slug: "suffolk-county",
    regionLabel: "Suffolk County, Long Island, NY",
    heroImage:
      "https://images.unsplash.com/photo-1580587771525-78b9dba3b914?auto=format&fit=crop&w=1600&q=80",
    relatedServiceSlug: "new-construction",
    relatedServiceLabel: "Custom Homes & Extensions",
    defaultServiceOption: "New Custom Home Construction",
    projectFilterHref: "/projects",
    projectFilterLabel: "View Portfolio",
  },
  "Queens & NYC": {
    slug: "queens-nyc",
    regionLabel: "Queens & New York City, NY",
    heroImage:
      "https://images.unsplash.com/photo-1564013799919-ab600027ffc6?auto=format&fit=crop&w=1600&q=80",
    relatedServiceSlug: "real-estate-investing",
    relatedServiceLabel: "Multi-Family & Investment Builds",
    defaultServiceOption: "Property Development & Investment (JV / Flip)",
    projectFilterHref: "/projects?filter=For+Sale+%2F+Investment",
    projectFilterLabel: "View Queens Properties",
  },
  "Orange County": {
    slug: "orange-county",
    regionLabel: "Orange County, Hudson Valley, NY",
    heroImage:
      "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=1600&q=80",
    relatedServiceSlug: "gut-renovations",
    relatedServiceLabel: "Gut Renovations & Remodeling",
    defaultServiceOption: "Full Gut Renovation & Remodeling",
    projectFilterHref: "/projects?filter=Renovations",
    projectFilterLabel: "View Remodels",
  },
  "Dutchess County": {
    slug: "dutchess-county",
    regionLabel: "Dutchess County, Hudson Valley, NY",
    heroImage:
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1600&q=80",
    relatedServiceSlug: "gut-renovations",
    relatedServiceLabel: "Full-Home Remodeling & Real Estate",
    defaultServiceOption: "Full Gut Renovation & Remodeling",
    projectFilterHref: "/projects",
    projectFilterLabel: "View All Projects",
  },
  "Albany County": {
    slug: "albany-county",
    regionLabel: "Albany County, Capital Region, NY",
    heroImage:
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1600&q=80",
    relatedServiceSlug: "buy-sell",
    relatedServiceLabel: "Buy, Sell & Invest Real Estate",
    defaultServiceOption: "Buy or Sell Real Estate (Long Island / NYC)",
    projectFilterHref: "/projects",
    projectFilterLabel: "Explore Portfolio",
  },
  "Saratoga County": {
    slug: "saratoga-county",
    regionLabel: "Saratoga County, Capital Region, NY",
    heroImage:
      "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1600&q=80",
    relatedServiceSlug: "new-construction",
    relatedServiceLabel: "Custom Home Construction",
    defaultServiceOption: "New Custom Home Construction",
    projectFilterHref: "/projects",
    projectFilterLabel: "Explore Portfolio",
  },
  "Schenectady County": {
    slug: "schenectady-county",
    regionLabel: "Schenectady County, Capital Region, NY",
    heroImage:
      "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=1600&q=80",
    relatedServiceSlug: "real-estate-investing",
    relatedServiceLabel: "Real Estate & Investment Builds",
    defaultServiceOption: "Property Development & Investment (JV / Flip)",
    projectFilterHref: "/projects",
    projectFilterLabel: "Explore Portfolio",
  },
};

export const AREA_SEO_ENTRIES: AreaSeoEntry[] = BRAND.serviceAreas.map((areaName) => {
  const mapped = AREA_SLUG_MAP[areaName];
  if (mapped) {
    return { areaName, ...mapped };
  }
  const fallbackSlug = areaName
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
  return {
    areaName,
    slug: fallbackSlug,
    regionLabel: `${areaName}, NY`,
    heroImage:
      "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1600&q=80",
    relatedServiceSlug: "new-construction",
    relatedServiceLabel: "Custom Home Construction",
    defaultServiceOption: "New Custom Home Construction",
    projectFilterHref: "/projects",
    projectFilterLabel: "View Portfolio",
  };
});

export function getAreaBySlug(slug: string): AreaSeoEntry | undefined {
  return AREA_SEO_ENTRIES.find((a) => a.slug === slug);
}

export function areaToSeoLandingConfig(area: AreaSeoEntry): SeoLandingConfig {
  return {
    slug: `areas/${area.slug}`,
    badge: `${area.areaName} Builder & Real Estate`,
    h1: `Custom Home Builders & Real Estate in ${area.areaName}, NY`,
    lead: `K&F STAR INC delivers licensed & insured custom home construction, second-story dormers, gut renovations, and BUY, SELL & INVEST real estate services across ${area.areaName}, New York.`,
    areaLabel: area.regionLabel,
    heroImage: area.heroImage,
    highlightsTitle: `What We Build & Manage in ${area.areaName}`,
    highlights: [
      `Ground-up custom homes, architectural plans, and municipal permits tailored for ${area.areaName}`,
      "Second-story dormers, rear extensions, structural steel beams, and full gut renovations",
      "Designer kitchens, spa bathrooms, and finished basements (3–10 week interior timelines)",
      `Integrated BUY, SELL & INVEST real estate representation for ${area.areaName} buyers, sellers & investors`,
    ],
    sections: [
      {
        heading: `Trusted Construction & Remodeling in ${area.areaName}, NY`,
        body: `Headquartered at ${BRAND.address}, K&F STAR INC serves homeowners and developers throughout ${area.areaName} with transparent milestone pricing, licensed master trades, and durable architectural finishes built for New York weather and building codes.`,
      },
      {
        heading: `Buy, Sell & Invest With Construction Certainty`,
        body: `Before you buy, renovate, or list a property in ${area.areaName}, our combined real estate and contracting specialists walk the site with you to evaluate zoning potential, repair costs, and after-renovation property value.`,
      },
    ],
    relatedServiceSlug: area.relatedServiceSlug,
    relatedServiceLabel: area.relatedServiceLabel,
    projectFilterHref: area.projectFilterHref,
    projectFilterLabel: area.projectFilterLabel,
    defaultServiceOption: area.defaultServiceOption,
  };
}
