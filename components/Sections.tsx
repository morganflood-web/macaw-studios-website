import type { CatalogueItem, Contact } from "@/lib/data";
import { site } from "@/lib/site";
import { CatalogueGrid } from "./CatalogueGrid";

export function Landing() {
  return (
    <section className="flex min-h-[calc(100svh-92px)] flex-col items-center justify-center px-6 pb-16 pt-6 text-center">
      <img
        src="/images/macaw-logo.jpg"
        alt="Macaw Studios"
        className="w-full max-w-[760px]"
      />
      <p className="mt-6 max-w-xl text-[16px] leading-relaxed text-[#5c5757]">{site.tagline}</p>
      <a
        href="#releases"
        className="mt-14 flex flex-col items-center gap-3 font-display text-[11px] uppercase tracking-[0.28em] text-[#5c5757]"
      >
        Scroll
        <span aria-hidden className="block h-10 w-px bg-[#5c5757]" />
      </a>
    </section>
  );
}

export function SectionHeading({ children, id }: { children: string; id?: string }) {
  return (
    <h2
      id={id}
      className="mb-10 scroll-mt-8 text-center font-display text-[28px] font-normal uppercase tracking-[0.08em] text-[#050000]"
    >
      {children}
    </h2>
  );
}

export function ReleasesBlock({ items }: { items: CatalogueItem[] }) {
  return (
    <section id="releases" className="scroll-mt-8 px-5 py-16 md:px-8 md:py-24" aria-labelledby="releases-heading">
      <div className="mx-auto max-w-[1200px]">
        <SectionHeading id="releases-heading">Releases</SectionHeading>
        <CatalogueGrid items={items} />
      </div>
    </section>
  );
}

export function ProjectsBlock({ items }: { items: CatalogueItem[] }) {
  return (
    <section className="px-5 py-16 md:px-8 md:py-24" aria-labelledby="projects-heading">
      <div className="mx-auto max-w-[1200px]">
        <SectionHeading id="projects-heading">Projects</SectionHeading>
        <CatalogueGrid items={items} />
      </div>
    </section>
  );
}

export function ContactBlock({ contacts }: { contacts: Contact[] }) {
  return (
    <section className="px-5 py-16 text-center md:py-24" aria-labelledby="contact-heading">
      <div className="mx-auto max-w-[720px]">
        <SectionHeading id="contact-heading">Contact</SectionHeading>
        <img
          src="/images/macaw-logo-contact.jpg"
          alt=""
          className="mx-auto w-full max-w-[460px]"
        />
        <p className="mt-8 font-display text-[18px] uppercase tracking-[0.18em] text-[#050000]">
          Macaw Studios Inc.
        </p>
        <ul className="mt-8 space-y-7">
          {contacts.map((contact) => (
            <li key={contact.id}>
              <p className="font-display text-[18px] tracking-wide text-[#050000]">{contact.name}</p>
              <a
                href={`mailto:${contact.email}`}
                className="mt-1 inline-block text-[15px] text-[#303030] underline-offset-4 hover:underline"
              >
                {contact.email}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
