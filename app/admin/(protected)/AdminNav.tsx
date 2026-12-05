"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const links = [
  { href: "/admin/releases", label: "Releases" },
  { href: "/admin/projects", label: "Projects" },
  { href: "/admin/contact", label: "Contact" },
];

export default function AdminNav() {
  const pathname = usePathname();

  async function logout() {
    await fetch("/api/admin/logout", { method: "POST" });
    window.location.href = "/admin/login";
  }

  return (
    <header className="border-b border-neutral-200 bg-white">
      <div className="mx-auto flex max-w-3xl flex-col gap-3 px-4 py-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
          <Link href="/admin/releases" className="font-display text-sm uppercase tracking-[0.18em]">
            Macaw admin
          </Link>
          <nav className="flex flex-wrap gap-4 text-sm">
            {links.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={pathname === link.href ? "text-[#111]" : "text-[#5c5757] hover:text-[#111]"}
                aria-current={pathname === link.href ? "page" : undefined}
              >
                {link.label}
              </Link>
            ))}
          </nav>
        </div>
        <div className="flex items-center gap-4 text-sm">
          <Link href="/" className="text-[#5c5757] hover:text-[#111]">
            View site
          </Link>
          <button type="button" onClick={logout} className="text-[#111] underline-offset-4 hover:underline">
            Logout
          </button>
        </div>
      </div>
    </header>
  );
}
