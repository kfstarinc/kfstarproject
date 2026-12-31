import type { Metadata } from "next";
import { AdminDashboardClient } from "@/components/AdminDashboardClient";

export const metadata: Metadata = {
  title: { absolute: "Owner Portal — FAQs & Quick Answers Management | K&F STAR INC" },
  description: "K&F STAR INC Owner Portal FAQ & Quick Answers management.",
  robots: { index: false, follow: false },
};

export default function AdminFaqsPage() {
  return (
    <div className="min-h-[80vh] bg-slate-50">
      <AdminDashboardClient initialTab="faqs" />
    </div>
  );
}
