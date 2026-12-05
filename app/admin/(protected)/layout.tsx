import type { Metadata } from "next";
import { redirect } from "next/navigation";
import AdminNav from "./AdminNav";
import { isAuthenticated } from "@/lib/auth";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Admin",
  robots: { index: false, follow: false },
};

export default async function ProtectedAdminLayout({ children }: { children: React.ReactNode }) {
  if (!(await isAuthenticated())) redirect("/admin/login");

  return (
    <div className="min-h-screen bg-[#f6f6f6] text-[#111]">
      <AdminNav />
      <div className="mx-auto max-w-3xl px-4 py-8">{children}</div>
    </div>
  );
}
