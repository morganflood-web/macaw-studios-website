import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { isAuthenticated } from "@/lib/auth";
import { LoginForm } from "./LoginForm";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Admin login",
  robots: { index: false, follow: false },
};

export default async function LoginPage() {
  if (await isAuthenticated()) redirect("/admin/releases");

  return (
    <div className="flex min-h-screen items-center justify-center bg-white px-5">
      <div className="w-full max-w-sm border border-neutral-200 p-8">
        <p className="font-display text-[13px] uppercase tracking-[0.22em] text-[#5c5757]">
          Macaw Studios
        </p>
        <h1 className="mt-2 font-display text-3xl text-[#050000]">Admin</h1>
        <LoginForm />
      </div>
    </div>
  );
}
