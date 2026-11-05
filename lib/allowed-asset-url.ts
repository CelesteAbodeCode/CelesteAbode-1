const MAX_PROXY_BYTES = 20 * 1024 * 1024;

export function maxProxyBytes(): number {
  return MAX_PROXY_BYTES;
}

/** Host of R2_PUBLIC_URL. Brochure files are served from this host. */
export function r2PublicHost(): string | null {
  const raw = process.env.R2_PUBLIC_URL?.trim();
  if (!raw) return null;
  try {
    const withProtocol = /^https?:\/\//i.test(raw) ? raw : `https://${raw}`;
    return new URL(withProtocol).host.toLowerCase();
  } catch {
    return null;
  }
}

export function isAllowedAssetUrl(urlString: string): boolean {
  const host = r2PublicHost();
  if (!host) return false;
  try {
    const url = new URL(urlString);
    return url.protocol === "https:" && url.host.toLowerCase() === host;
  } catch {
    return false;
  }
}

export function safeDownloadFilename(filename: string, fallback = "download"): string {
  const cleaned = filename
    .replace(/[\r\n"\\]/g, "")
    .replace(/[^a-zA-Z0-9._ -]/g, "")
    .trim()
    .slice(0, 120);
  return cleaned || fallback;
}
