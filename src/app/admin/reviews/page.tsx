import type { Metadata } from "next";
import { AdminDashboardClient } from "@/components/AdminDashboardClient";

export const metadata: Metadata = {
  title: "Owner Portal — Reviews Management",
  description: "K&F STAR INC Owner Portal client reviews management.",
  robots: "noindex,nofollow",
};

export default function AdminReviewsPage() {
  return (
    <div className="min-h-[80vh] bg-slate-50">
      <AdminDashboardClient initialTab="reviews" />
    </div>
  );
}
