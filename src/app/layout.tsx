import type { Metadata } from "next";
import "./globals.css";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { FloatingContactButtons } from "@/components/FloatingContactButtons";
import { BRAND } from "@/lib/brand";

export const metadata: Metadata = {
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
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Playfair+Display:wght@600;700;800;900&family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap"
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
