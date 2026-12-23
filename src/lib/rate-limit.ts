const WINDOW_MS = 10 * 60 * 1000;
const MAX_HITS = 5;
const MAX_KEYS = 5000;

const hits = new Map<string, number[]>();

/**
 * Best-effort limiter: 5 messages per 10 minutes and key. Kept in memory, so
 * each server instance counts separately; a Vercel Firewall rule would be global.
 */
export function isRateLimited(key: string, now = Date.now()): boolean {
  if (hits.size > MAX_KEYS) {
    for (const [k, times] of hits) {
      if (now - times[times.length - 1] >= WINDOW_MS) hits.delete(k);
    }
  }
  const recent = (hits.get(key) ?? []).filter((t) => now - t < WINDOW_MS);
  if (recent.length >= MAX_HITS) return true;
  hits.set(key, [...recent, now]);
  return false;
}
