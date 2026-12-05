import { sql } from "@vercel/postgres";

export type CatalogueItem = {
  id: string;
  title: string;
  href: string;
  imageUrl: string;
  sortOrder: number;
};

export type Contact = {
  id: string;
  name: string;
  email: string;
  sortOrder: number;
};

export async function getReleases(): Promise<CatalogueItem[]> {
  const result = await sql`
    SELECT id, title, href, image_url, sort_order
    FROM releases
    ORDER BY sort_order ASC
  `;
  return result.rows.map(mapCatalogue);
}

export async function getProjects(): Promise<CatalogueItem[]> {
  const result = await sql`
    SELECT id, title, href, image_url, sort_order
    FROM projects
    ORDER BY sort_order ASC
  `;
  return result.rows.map(mapCatalogue);
}

export async function getContacts(): Promise<Contact[]> {
  const result = await sql`
    SELECT id, name, email, sort_order
    FROM contacts
    ORDER BY sort_order ASC
  `;
  return result.rows.map((row) => ({
    id: String(row.id),
    name: String(row.name),
    email: String(row.email),
    sortOrder: Number(row.sort_order),
  }));
}

function mapCatalogue(row: Record<string, unknown>): CatalogueItem {
  return {
    id: String(row.id),
    title: String(row.title),
    href: String(row.href),
    imageUrl: String(row.image_url),
    sortOrder: Number(row.sort_order),
  };
}
