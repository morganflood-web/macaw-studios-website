import type { CatalogueItem } from "@/lib/data";

export function CatalogueGrid({ items }: { items: CatalogueItem[] }) {
  if (items.length === 0) {
    return <p className="text-center text-sm text-[#5c5757]">Nothing here yet.</p>;
  }

  return (
    <ul className="grid grid-cols-2 gap-x-4 gap-y-8 sm:gap-x-5 md:grid-cols-3 xl:grid-cols-4">
      {items.map((item) => (
        <li key={item.id}>
          <a
            href={item.href}
            target="_blank"
            rel="noopener noreferrer"
            className="group block"
          >
            <span className="relative block aspect-square overflow-hidden bg-[#f3f3f3]">
              <img
                src={item.imageUrl}
                alt={item.title}
                className="h-full w-full object-cover"
              />
              <span className="pointer-events-none absolute inset-0 hidden items-center justify-center bg-black/55 px-4 text-center font-display text-[16px] leading-snug tracking-wide text-white opacity-0 transition-opacity duration-200 group-hover:opacity-100 group-focus-visible:opacity-100 md:flex">
                {item.title}
              </span>
            </span>
            <span className="mt-2 block text-center font-display text-[14px] leading-snug text-[#303030] md:sr-only">
              {item.title}
            </span>
          </a>
        </li>
      ))}
    </ul>
  );
}
