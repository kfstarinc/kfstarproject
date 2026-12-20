import type { Metadata } from "next";
import { AdminDashboardClient } from "@/components/AdminDashboardClient";

export const metadata: Metadata = {
  title: "Owner Portal — FAQs & Quick Answers Management",
  description: "K&F STAR INC Owner Portal FAQ & Quick Answers management.",
  robots: "noindex,nofollow",
};

export default function AdminFaqsPage() {
  return (
    <div className="min-h-[80vh] bg-slate-50">
      <AdminDashboardClient initialTab="faqs" />
    </div>
  );
}
