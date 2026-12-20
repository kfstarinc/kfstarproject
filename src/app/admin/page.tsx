import type { Metadata } from "next";
import { AdminDashboardClient } from "@/components/AdminDashboardClient";

export const metadata: Metadata = {
  title: "Owner Project & Lead Management Panel",
  description:
    "K&F STAR INC Owner Portal to add, edit, and manage construction projects, property listings, and customer estimate leads.",
  robots: "noindex,nofollow",
};

export default function AdminPage() {
  return (
    <div className="min-h-[80vh] bg-slate-50">
      <AdminDashboardClient />
    </div>
  );
}
