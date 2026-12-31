import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { SeoLandingPage } from "@/components/SeoLandingPage";
import {
  AREA_SEO_ENTRIES,
  areaToSeoLandingConfig,
  getAreaBySlug,
} from "@/lib/areas-data";

const SITE_URL = "https://www.kfstarinc.com";

export async function generateStaticParams() {
  return AREA_SEO_ENTRIES.map((area) => ({ slug: area.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const area = getAreaBySlug(slug);
  if (!area) {
    return { title: "Service Area Not Found | K&F STAR INC" };
  }
  const title = `Custom Home Builders & Real Estate in ${area.areaName}, NY | K&F STAR INC`;
  const description = `Licensed & insured custom home construction, dormers, gut renovations, and BUY, SELL & INVEST real estate services in ${area.areaName}, NY by K&F STAR INC.`;
  const canonical = `${SITE_URL}/areas/${area.slug}`;

  return {
    title: { absolute: title },
    description,
    alternates: { canonical },
    openGraph: {
      type: "website",
      url: canonical,
      title,
      description,
      images: [
        {
          url: `${SITE_URL}/og-image.png`,
          width: 1200,
          height: 630,
          alt: `${area.areaName} — K&F STAR INC`,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [`${SITE_URL}/og-image.png`],
    },
  };
}

export default async function LocalAreaPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const area = getAreaBySlug(slug);
  if (!area) {
    notFound();
  }
  return <SeoLandingPage config={areaToSeoLandingConfig(area)} />;
}
