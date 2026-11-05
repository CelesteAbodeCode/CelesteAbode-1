import type { NextRequest, NextResponse } from "next/server";
import { requireAdminAuth } from "@/lib/admin-auth-guard";

/** Inventory reads and edits require a logged-in support or inventory account. */
export async function requireInventorySession(request: NextRequest): Promise<NextResponse | null> {
  const auth = await requireAdminAuth(request);
  if (!auth.authenticated) {
    return auth.response ?? null;
  }
  return null;
}
