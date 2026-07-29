/** Bloqueia esquema fora de https e host privado. Anti-SSRF. SPEC_001 R46. */

const PRIVATE_HOST_PATTERNS = [
  /^localhost$/i,
  /^127\./,
  /^0\./,
  /^10\./,
  /^192\.168\./,
  /^172\.(1[6-9]|2\d|3[01])\./,
  /^169\.254\./,
  /^\[?::1\]?$/,
  /\.local$/i,
  /\.internal$/i,
];

export function isSafeExternalUrl(candidate: string): boolean {
  let url: URL;
  try {
    url = new URL(candidate);
  } catch {
    return false;
  }

  if (url.protocol !== "https:") return false;
  if (url.username !== "" || url.password !== "") return false;

  const host = url.hostname;
  if (host.length === 0) return false;

  return !PRIVATE_HOST_PATTERNS.some((pattern) => pattern.test(host));
}

export function safeExternalUrl(candidate: string): string | null {
  return isSafeExternalUrl(candidate) ? candidate : null;
}
