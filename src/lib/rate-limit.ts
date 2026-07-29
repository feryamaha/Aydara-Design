/** Janela deslizante em memória por IP. SPEC_001 R34. */

const WINDOW_MS = 10 * 60 * 1000;
const MAX_HITS = 5;

const hits = new Map<string, number[]>();

export interface RateLimitResult {
  allowed: boolean;
  remaining: number;
  retryAfterSeconds: number;
}

export function checkRateLimit(key: string, now = Date.now()): RateLimitResult {
  const previous = hits.get(key) ?? [];
  const recent = previous.filter((stamp) => now - stamp < WINDOW_MS);

  if (recent.length >= MAX_HITS) {
    const oldest = recent[0] ?? now;
    const retryAfterSeconds = Math.max(1, Math.ceil((WINDOW_MS - (now - oldest)) / 1000));
    hits.set(key, recent);
    return { allowed: false, remaining: 0, retryAfterSeconds };
  }

  recent.push(now);
  hits.set(key, recent);
  return {
    allowed: true,
    remaining: MAX_HITS - recent.length,
    retryAfterSeconds: 0,
  };
}

export function resolveClientIp(headers: Headers): string {
  const forwarded = headers.get("x-forwarded-for");
  if (forwarded) {
    const first = forwarded.split(",")[0]?.trim();
    if (first) return first;
  }
  return headers.get("x-real-ip") ?? "desconhecido";
}

/** Só para teste e para o portão de resultado. */
export function resetRateLimit(): void {
  hits.clear();
}
