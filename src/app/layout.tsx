import type { Metadata } from "next";
import "./globals.css";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { FloatingContactButtons } from "@/components/FloatingContactButtons";
import { BRAND } from "@/lib/brand";
import { getPublishedFaqs } from "@/lib/store";

const SITE_URL = "https://www.kfstarinc.com";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: `${BRAND.name} | Custom Home Builders & Real Estate — Long Island & NYC`,
    template: `%s | ${BRAND.name}`,
  },
  description:
    "K&F STAR INC — Licensed & Insured Real Estate & Construction Company in Elmont, NY. Custom New Construction, Dormers, Gut Renovations, Kitchens & Baths, and Buy, Sell & Invest Real Estate across Long Island & Queens.",
  keywords: [
    "K&F STAR INC",
    "Elmont custom home builder",
    "Long Island construction company",
    "Nassau County home remodeling",
    "second story dormer Long Island",
    "buy sell invest real estate Elmont NY",
    "Queens custom home builder",
  ],
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "any" },
      { url: "/favicon-48x48.png", type: "image/png", sizes: "48x48" },
      { url: "/favicon-96x96.png", type: "image/png", sizes: "96x96" },
      { url: "/favicon-144x144.png", type: "image/png", sizes: "144x144" },
      { url: "/icon-512x512.png", type: "image/png", sizes: "512x512" },
    ],
    shortcut: [{ url: "/favicon.ico" }],
    apple: [
      { url: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" },
    ],
  },
  openGraph: {
    type: "website",
    url: `${SITE_URL}/`,
    siteName: BRAND.name,
    locale: "en_US",
    title: `${BRAND.name} | Custom Home Builders & Real Estate — Long Island & NYC`,
    description:
      "Licensed & Insured Real Estate & Construction Company in Elmont, NY. Custom New Construction, Dormers, Gut Renovations, and Buy, Sell & Invest services across Long Island, NYC, Hudson Valley & Capital Region.",
    images: [
      {
        url: `${SITE_URL}/og-image.png`,
        width: 1200,
        height: 630,
        type: "image/png",
        alt: "K&F STAR INC — Real Estate / Construction Company (BUY, SELL & INVEST)",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${BRAND.name} | Custom Home Builders & Real Estate — Long Island & NYC`,
    description:
      "Licensed & Insured Real Estate & Construction Company in Elmont, NY. BUY, SELL & INVEST across Long Island, NYC, Hudson Valley & Capital Region.",
    images: [`${SITE_URL}/og-image.png`],
  },
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const publishedFaqs = await getPublishedFaqs();

  const jsonLdSchema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": ["HomeAndConstructionBuilder", "RealEstateAgent"],
        "@id": `${SITE_URL}/#organization`,
        name: BRAND.name,
        description:
          "Licensed & Insured Custom Home Builder, General Contractor, and Full-Service Real Estate Company (BUY, SELL & INVEST) serving Long Island, NYC, Hudson Valley & Capital Region.",
        url: `${SITE_URL}/`,
        telephone: "+1-347-421-9125",
        email: BRAND.email,
        sameAs: [BRAND.facebookHref],
        logo: {
          "@type": "ImageObject",
          url: `${SITE_URL}/logo.png`,
          width: 512,
          height: 512,
        },
        image: `${SITE_URL}/og-image.png`,
        address: {
          "@type": "PostalAddress",
          streetAddress: "1777 Dutch Broadway",
          addressLocality: "Elmont",
          addressRegion: "NY",
          postalCode: "11003",
          addressCountry: "US",
        },
        openingHoursSpecification: [
          {
            "@type": "OpeningHoursSpecification",
            dayOfWeek: [
              "Monday",
              "Tuesday",
              "Wednesday",
              "Thursday",
              "Friday",
              "Saturday",
            ],
            opens: "08:00",
            closes: "19:00",
          },
        ],
        areaServed: BRAND.serviceAreas.map((area) => ({
          "@type": "AdministrativeArea",
          name: area,
        })),
      },
      {
        "@type": "FAQPage",
        "@id": `${SITE_URL}/#faq`,
        mainEntity: publishedFaqs.map((faq) => ({
          "@type": "Question",
          name: faq.question,
          acceptedAnswer: {
            "@type": "Answer",
            text: faq.answer,
          },
        })),
      },
    ],
  };

  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Playfair+Display:wght@600;700;800;900&family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap"
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLdSchema) }}
        />
      </head>
      <body className="flex min-h-screen flex-col bg-white text-[#0F172A] antialiased pb-16 md:pb-0">
        <SiteHeader />
        <main className="flex-1">{children}</main>
        <SiteFooter />
        <FloatingContactButtons />
      </body>
    </html>
  );
}
