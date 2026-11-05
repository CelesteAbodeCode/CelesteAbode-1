/**
 * Prefer the address the platform appended.
 * A caller can put a fake address at the start of X-Forwarded-For.
 * On Vercel the real client is in x-vercel-forwarded-for, otherwise the last hop.
 */
export function trustedIpFromHeaders(
  forwardedFor: string | null | undefined,
  realIp: string | null | undefined,
  vercelForwardedFor?: string | null
): string {
  const vercel = (vercelForwardedFor || "")
    .split(",")
    .map((part) => part.trim())
    .filter(Boolean)
    .pop();
  if (vercel) return vercel.slice(0, 80);

  const real = (realIp || "").trim();
  if (real) return real.slice(0, 80);

  const forwarded = (forwardedFor || "")
    .split(",")
    .map((part) => part.trim())
    .filter(Boolean)
    .pop();
  if (forwarded) return forwarded.slice(0, 80);

  return "unknown";
}

export function trustedIpFromRequest(request: { headers: { get(name: string): string | null } }): string {
  return trustedIpFromHeaders(
    request.headers.get("x-forwarded-for"),
    request.headers.get("x-real-ip"),
    request.headers.get("x-vercel-forwarded-for")
  );
}
