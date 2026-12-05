import Link from "next/link";
import { site } from "@/lib/site";
import { SocialLinks } from "./SocialLinks";

const routes = [
  { label: "Home", href: "/", key: "home" },
  { label: "RELEASES", href: "/releases", key: "releases" },
  { label: "PROJECTS", href: "/projects", key: "projects" },
  { label: "CONTACT", href: "/contact", key: "contact" },
];

export function Header({ current }: { current: string }) {
  return (
    <header className="px-5 py-6 md:py-7">
      <div className="mx-auto flex max-w-[1100px] flex-col items-center gap-4 md:flex-row md:justify-between">
        <Link
          href="/"
          className="font-display text-[14px] uppercase tracking-[0.22em] text-[#050000]"
        >
          {site.title}
        </Link>
        <nav aria-label="Primary" className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2">
          {routes.map((item) => {
            const active = item.key === current;
            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={active ? "page" : undefined}
                className={`font-display text-[13px] uppercase tracking-[0.16em] ${
                  active ? "text-[#050000]" : "text-[#5c5757] hover:text-[#050000]"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>
        <SocialLinks />
      </div>
    </header>
  );
}
