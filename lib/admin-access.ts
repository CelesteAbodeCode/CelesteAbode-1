/** Full admin email — all other authenticated admins are inventory-only. */
export const SUPPORT_ADMIN_EMAIL = "support@celesteabode.com";

export type AdminRole = "support" | "inventory";

export function isSupportAdmin(email: string | null | undefined): boolean {
  return (email || "").trim().toLowerCase() === SUPPORT_ADMIN_EMAIL;
}

export function adminRoleForEmail(email: string | null | undefined): AdminRole {
  return isSupportAdmin(email) ? "support" : "inventory";
}
