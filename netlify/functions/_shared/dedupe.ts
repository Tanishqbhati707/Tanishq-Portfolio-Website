/**
 * Duplicate-Reply Prevention Helper
 * ---------------------------------------------------------------------------
 * Prevents sending duplicate automatic replies for the same inquiry ID,
 * WhatsApp message ID, or repeated sender submission within the cooldown window.
 *
 * Uses an in-memory TTL store for warm serverless instances and optionally
 * persists across cold starts if UPSTASH_REDIS_REST_URL + UPSTASH_REDIS_REST_TOKEN
 * are configured in server environment variables.
 */

const memoryStore = new Map<string, number>();

function cleanupExpired(now: number): void {
  for (const [key, expiresAt] of memoryStore.entries()) {
    if (expiresAt <= now) {
      memoryStore.delete(key);
    }
  }
}

export async function claimInquiryOnce(key: string, ttlMs: number): Promise<boolean> {
  const now = Date.now();
  cleanupExpired(now);

  // Check optional Redis REST store first for cross-instance persistence
  const redisUrl = process.env.UPSTASH_REDIS_REST_URL;
  const redisToken = process.env.UPSTASH_REDIS_REST_TOKEN;
  if (redisUrl && redisToken) {
    try {
      const ttlSeconds = Math.max(1, Math.ceil(ttlMs / 1000));
      const res = await fetch(
        `${redisUrl.replace(/\/$/, '')}/set/${encodeURIComponent(key)}/1/EX/${ttlSeconds}/NX`,
        {
          method: 'POST',
          headers: { Authorization: `Bearer ${redisToken}` },
        }
      );
      if (res.ok) {
        const data = (await res.json()) as { result?: string | null };
        return data.result === 'OK';
      }
    } catch (err) {
      console.warn('Redis dedupe fallback to in-memory store:', err);
    }
  }

  const existingExpiry = memoryStore.get(key);
  if (existingExpiry && existingExpiry > now) {
    return false;
  }

  memoryStore.set(key, now + ttlMs);
  return true;
}

export function sleep(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}
