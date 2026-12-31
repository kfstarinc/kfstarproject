import type { Metadata } from "next";
import { AdminDashboardClient } from "@/components/AdminDashboardClient";

export const metadata: Metadata = {
  title: { absolute: "Owner Portal — Reviews Management | K&F STAR INC" },
  description: "K&F STAR INC Owner Portal client reviews management.",
  robots: { index: false, follow: false },
};

export default function AdminReviewsPage() {
  return (
    <div className="min-h-[80vh] bg-slate-50">
      <AdminDashboardClient initialTab="reviews" />
    </div>
  );
}
