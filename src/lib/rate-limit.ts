interface Options {
  limit: number;
  windowMs: number;
  maxKeys?: number;
  now?: () => number;
}

/**
 * Fixed-window in-memory limiter (per server instance — a first line of defence only).
 * The map is module-private mutable state on purpose: copying it per request would be O(n).
 */
export function createRateLimiter({
  limit,
  windowMs,
  maxKeys = 10_000,
  now = Date.now,
}: Options) {
  const hits = new Map<string, { count: number; start: number }>();

  const prune = (t: number) => {
    for (const [key, entry] of hits)
      if (t - entry.start > windowMs) hits.delete(key);
    while (hits.size >= maxKeys)
      hits.delete(hits.keys().next().value as string);
  };

  const allow = (key: string): boolean => {
    const t = now();
    const entry = hits.get(key);
    if (!entry || t - entry.start > windowMs) {
      prune(t);
      hits.set(key, { count: 1, start: t });
      return true;
    }
    if (entry.count >= limit) return false;
    entry.count += 1;
    return true;
  };

  return Object.assign(allow, { size: () => hits.size });
}

export function clientIp(request: Request): string {
  return (
    request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "local"
  );
}
