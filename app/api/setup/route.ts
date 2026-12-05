import { NextResponse } from "next/server";
import { setupDb } from "@/lib/db";

export const dynamic = "force-dynamic";
export const runtime = "nodejs";

/**
 * GET /api/setup
 *
 * Creates releases, projects, and contacts, then seeds them from CONTENT.json
 * when a table is empty. Safe to run more than once.
 */
export async function GET() {
  try {
    const counts = await setupDb();
    return NextResponse.json({
      ok: true,
      message: "Database tables created. Existing rows were left in place.",
      ...counts,
    });
  } catch (error) {
    console.error("Setup error:", error);
    return NextResponse.json({ ok: false, error: String(error) }, { status: 500 });
  }
}
