import { revalidatePath } from "next/cache";
import { isAuthenticated } from "@/lib/auth";
import type { ActionResult } from "./types";

export type { ActionResult };

export async function guard(): Promise<ActionResult | null> {
  if (!(await isAuthenticated())) {
    return { ok: false, error: "You are not signed in." };
  }
  return null;
}

export function revalidateSite() {
  revalidatePath("/");
  revalidatePath("/releases");
  revalidatePath("/projects");
  revalidatePath("/contact");
}

export function field(formData: FormData, name: string): string {
  return String(formData.get(name) ?? "").trim();
}

export function parseSortOrder(raw: string, fallback: number): number | null {
  if (raw === "") return fallback;
  const value = Number(raw);
  if (!Number.isInteger(value)) return null;
  return value;
}
