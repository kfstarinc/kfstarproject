import type { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: "Googlebot-Image",
        allow: [
          "/",
          "/favicon.ico",
          "/favicon-48x48.png",
          "/favicon-96x96.png",
          "/favicon-144x144.png",
          "/apple-touch-icon.png",
          "/icon-512x512.png",
          "/logo.png",
          "/og-image.png",
        ],
        disallow: ["/owner-portal", "/admin", "/api/"],
      },
      {
        userAgent: "Googlebot",
        allow: [
          "/",
          "/favicon.ico",
          "/favicon-48x48.png",
          "/favicon-96x96.png",
          "/favicon-144x144.png",
          "/apple-touch-icon.png",
          "/icon-512x512.png",
          "/logo.png",
          "/og-image.png",
        ],
        disallow: ["/owner-portal", "/admin", "/api/"],
      },
      {
        userAgent: "*",
        allow: "/",
        disallow: ["/owner-portal", "/admin", "/api/"],
      },
    ],
    sitemap: "https://www.kfstarinc.com/sitemap.xml",
    host: "https://www.kfstarinc.com",
  };
}
