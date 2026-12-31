import type { MetadataRoute } from "next";
import { AREA_SEO_ENTRIES } from "@/lib/areas-data";
import { SERVICES_DATA } from "@/lib/services-data";
import { getProjects } from "@/lib/store";

export const dynamic = "force-dynamic";

const SITE_URL = "https://www.kfstarinc.com";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const projects = await getProjects();
  const now = new Date();

  const coreRoutes: MetadataRoute.Sitemap = [
    {
      url: `${SITE_URL}/`,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 1.0,
    },
    {
      url: `${SITE_URL}/about`,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${SITE_URL}/services`,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {
      url: `${SITE_URL}/projects`,
      lastModified: now,
      changeFrequency: "daily",
      priority: 0.9,
    },
    {
      url: `${SITE_URL}/contact`,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.85,
    },
  ];

  const serviceRoutes: MetadataRoute.Sitemap = SERVICES_DATA.map((service) => ({
    url: `${SITE_URL}/services/${service.slug}`,
    lastModified: now,
    changeFrequency: "monthly",
    priority: 0.85,
  }));

  const projectRoutes: MetadataRoute.Sitemap = projects.map((project) => ({
    url: `${SITE_URL}/projects/${project.id}`,
    lastModified: project.updatedAt ? new Date(project.updatedAt) : now,
    changeFrequency: "weekly",
    priority: 0.8,
  }));

  const regionalLandingRoutes: MetadataRoute.Sitemap = [
    "/custom-home-builders-nassau-county",
    "/dormer-contractors-valley-stream-elmont",
    "/two-family-investment-builds-queens-nyc",
    "/gut-renovations-hudson-valley-ny",
    "/real-estate-construction-capital-region-ny",
  ].map((route) => ({
    url: `${SITE_URL}${route}`,
    lastModified: now,
    changeFrequency: "monthly",
    priority: 0.8,
  }));

  const areaRoutes: MetadataRoute.Sitemap = AREA_SEO_ENTRIES.map((area) => ({
    url: `${SITE_URL}/areas/${area.slug}`,
    lastModified: now,
    changeFrequency: "monthly",
    priority: 0.75,
  }));

  return [
    ...coreRoutes,
    ...serviceRoutes,
    ...projectRoutes,
    ...regionalLandingRoutes,
    ...areaRoutes,
  ];
}
