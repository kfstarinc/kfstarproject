import type { Metadata } from "next";
import { AdminDashboardClient } from "@/components/AdminDashboardClient";

export const metadata: Metadata = {
  title: { absolute: "Owner Portal | K&F STAR INC" },
  description:
    "K&F STAR INC Owner Portal to manage projects, leads, reviews, FAQs, and security settings.",
  robots: { index: false, follow: false },
};

export default function OwnerPortalPage() {
  return (
    <div className="min-h-[80vh] bg-slate-50">
      <AdminDashboardClient />
    </div>
  );
}
