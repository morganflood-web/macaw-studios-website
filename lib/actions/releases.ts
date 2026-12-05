"use server";

import { randomUUID } from "crypto";
import { sql } from "@vercel/postgres";
import { field, guard, parseSortOrder, revalidateSite, type ActionResult } from "./shared";

async function nextSortOrder(): Promise<number> {
  const result = await sql`SELECT COALESCE(MAX(sort_order), 0)::int AS max FROM releases`;
  return Number(result.rows[0]?.max ?? 0) + 1;
}

export async function addRelease(formData: FormData): Promise<ActionResult> {
  const denied = await guard();
  if (denied) return denied;

  const title = field(formData, "title");
  const href = field(formData, "href");
  const imageUrl = field(formData, "imageUrl");
  const sortOrder = parseSortOrder(field(formData, "sortOrder"), await nextSortOrder());

  if (!title || !href || !imageUrl) {
    return { ok: false, error: "Title, link, and cover image are required." };
  }
  if (sortOrder === null) {
    return { ok: false, error: "Sort order must be a whole number." };
  }

  await sql`
    INSERT INTO releases (id, title, href, image_url, sort_order)
    VALUES (${randomUUID()}, ${title}, ${href}, ${imageUrl}, ${sortOrder})
  `;
  revalidateSite();
  return { ok: true };
}

export async function updateRelease(formData: FormData): Promise<ActionResult> {
  const denied = await guard();
  if (denied) return denied;

  const id = field(formData, "id");
  const title = field(formData, "title");
  const href = field(formData, "href");
  const imageUrl = field(formData, "imageUrl");
  const existing = await sql`SELECT sort_order FROM releases WHERE id = ${id}`;
  const current = Number(existing.rows[0]?.sort_order ?? 0);
  const sortOrder = parseSortOrder(field(formData, "sortOrder"), current);

  if (!id || !title || !href || !imageUrl) {
    return { ok: false, error: "Title, link, and cover image are required." };
  }
  if (sortOrder === null) {
    return { ok: false, error: "Sort order must be a whole number." };
  }

  await sql`
    UPDATE releases
    SET title = ${title}, href = ${href}, image_url = ${imageUrl}, sort_order = ${sortOrder}
    WHERE id = ${id}
  `;
  revalidateSite();
  return { ok: true };
}

export async function deleteRelease(formData: FormData): Promise<ActionResult> {
  const denied = await guard();
  if (denied) return denied;
  const id = field(formData, "id");
  if (!id) return { ok: false, error: "Missing release." };
  await sql`DELETE FROM releases WHERE id = ${id}`;
  revalidateSite();
  return { ok: true };
}

export async function reorderRelease(formData: FormData): Promise<ActionResult> {
  const denied = await guard();
  if (denied) return denied;
  const id = field(formData, "id");
  const direction = field(formData, "direction");
  if (!id || (direction !== "up" && direction !== "down")) {
    return { ok: false, error: "Could not reorder that release." };
  }

  const rows = await sql`SELECT id FROM releases ORDER BY sort_order ASC`;
  const ids = rows.rows.map((row) => String(row.id));
  const index = ids.indexOf(id);
  const swapWith = direction === "up" ? index - 1 : index + 1;
  if (index < 0 || swapWith < 0 || swapWith >= ids.length) return { ok: true };

  const next = [...ids];
  const moved = next[index];
  next[index] = next[swapWith];
  next[swapWith] = moved;

  for (let i = 0; i < next.length; i++) {
    await sql`UPDATE releases SET sort_order = ${i + 1} WHERE id = ${next[i]}`;
  }
  revalidateSite();
  return { ok: true };
}
