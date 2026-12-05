"use server";

import { randomUUID } from "crypto";
import { sql } from "@vercel/postgres";
import { field, guard, parseSortOrder, revalidateSite, type ActionResult } from "./shared";

async function nextSortOrder(): Promise<number> {
  const result = await sql`SELECT COALESCE(MAX(sort_order), 0)::int AS max FROM contacts`;
  return Number(result.rows[0]?.max ?? 0) + 1;
}

export async function addContact(formData: FormData): Promise<ActionResult> {
  const denied = await guard();
  if (denied) return denied;

  const name = field(formData, "name");
  const email = field(formData, "email");
  const sortOrder = parseSortOrder(field(formData, "sortOrder"), await nextSortOrder());

  if (!name || !email) return { ok: false, error: "Name and email are required." };
  if (!email.includes("@")) return { ok: false, error: "Enter a valid email." };
  if (sortOrder === null) return { ok: false, error: "Sort order must be a whole number." };

  await sql`
    INSERT INTO contacts (id, name, email, sort_order)
    VALUES (${randomUUID()}, ${name}, ${email}, ${sortOrder})
  `;
  revalidateSite();
  return { ok: true };
}

export async function updateContact(formData: FormData): Promise<ActionResult> {
  const denied = await guard();
  if (denied) return denied;

  const id = field(formData, "id");
  const name = field(formData, "name");
  const email = field(formData, "email");
  const existing = await sql`SELECT sort_order FROM contacts WHERE id = ${id}`;
  const current = Number(existing.rows[0]?.sort_order ?? 0);
  const sortOrder = parseSortOrder(field(formData, "sortOrder"), current);

  if (!id || !name || !email) return { ok: false, error: "Name and email are required." };
  if (!email.includes("@")) return { ok: false, error: "Enter a valid email." };
  if (sortOrder === null) return { ok: false, error: "Sort order must be a whole number." };

  await sql`
    UPDATE contacts
    SET name = ${name}, email = ${email}, sort_order = ${sortOrder}
    WHERE id = ${id}
  `;
  revalidateSite();
  return { ok: true };
}

export async function deleteContact(formData: FormData): Promise<ActionResult> {
  const denied = await guard();
  if (denied) return denied;
  const id = field(formData, "id");
  if (!id) return { ok: false, error: "Missing contact." };
  await sql`DELETE FROM contacts WHERE id = ${id}`;
  revalidateSite();
  return { ok: true };
}

export async function reorderContact(formData: FormData): Promise<ActionResult> {
  const denied = await guard();
  if (denied) return denied;
  const id = field(formData, "id");
  const direction = field(formData, "direction");
  if (!id || (direction !== "up" && direction !== "down")) {
    return { ok: false, error: "Could not reorder that contact." };
  }

  const rows = await sql`SELECT id FROM contacts ORDER BY sort_order ASC`;
  const ids = rows.rows.map((row) => String(row.id));
  const index = ids.indexOf(id);
  const swapWith = direction === "up" ? index - 1 : index + 1;
  if (index < 0 || swapWith < 0 || swapWith >= ids.length) return { ok: true };

  const next = [...ids];
  const moved = next[index];
  next[index] = next[swapWith];
  next[swapWith] = moved;

  for (let i = 0; i < next.length; i++) {
    await sql`UPDATE contacts SET sort_order = ${i + 1} WHERE id = ${next[i]}`;
  }
  revalidateSite();
  return { ok: true };
}
