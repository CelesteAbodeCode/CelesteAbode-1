/**
 * Headers the browser sends for inventory PATCH/POST/DELETE.
 * Uses both a custom header and `Authorization: Bearer` so auth survives proxies
 * that drop non-standard names.
 */
/** Inventory writes use the admin session cookie. Do not send a shared secret. */
export function propertyListingsEditFetchHeaders(_token?: string | null): Record<string, string> {
  return {};
}
