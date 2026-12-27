import { createHash } from "node:crypto";

const RATE_LIMIT_WINDOW_MS = 10 * 60 * 1000;
const RATE_LIMIT_MAX_REQUESTS = 3;
const RATE_LIMIT_MAX_IPS = 1000;
const UPSTASH_TIMEOUT_MS = 2500;

const RATE_LIMIT_LUA = `
local count = redis.call('INCR', KEYS[1])
if count == 1 then
  redis.call('PEXPIRE', KEYS[1], ARGV[1])
end
local pttl = redis.call('PTTL', KEYS[1])
if pttl < 0 then
  redis.call('PEXPIRE', KEYS[1], ARGV[1])
  pttl = tonumber(ARGV[1])
end
return {count, pttl}
`.trim();

export type RateLimitResult = {
  allowed: boolean;
  retryAfterSec: number;
};

const ipHits = new Map<string, number[]>();

export function getClientIp(request: Request): string {
  const realIp = request.headers.get("x-real-ip")?.trim();
  if (realIp) return realIp;
  const forwarded = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim();
  if (forwarded) return forwarded;
  return "unknown";
}

function checkMemoryRateLimit(ip: string): RateLimitResult {
  const now = Date.now();
  const cutoff = now - RATE_LIMIT_WINDOW_MS;

  const recent = (ipHits.get(ip) ?? []).filter((ts) => ts > cutoff);
  if (recent.length >= RATE_LIMIT_MAX_REQUESTS) {
    ipHits.set(ip, recent);
    const oldestInWindow = recent[0];
    const retryAfterSec = Math.max(1, Math.ceil((oldestInWindow + RATE_LIMIT_WINDOW_MS - now) / 1000));
    return { allowed: false, retryAfterSec };
  }

  if (!ipHits.has(ip) && ipHits.size >= RATE_LIMIT_MAX_IPS) {
    for (const [key, timestamps] of ipHits) {
      const valid = timestamps.filter((ts) => ts > cutoff);
      if (valid.length === 0) {
        ipHits.delete(key);
      } else {
        ipHits.set(key, valid);
      }
    }
    if (ipHits.size >= RATE_LIMIT_MAX_IPS) {
      const oldestKey = ipHits.keys().next().value;
      if (oldestKey !== undefined) ipHits.delete(oldestKey);
    }
  }

  recent.push(now);
  ipHits.set(ip, recent);
  return { allowed: true, retryAfterSec: 0 };
}

async function checkUpstashRateLimit(
  ip: string,
  restUrl: string,
  restToken: string,
): Promise<RateLimitResult | null> {
  const hashedIp = createHash("sha256").update(ip).digest("hex").slice(0, 32);
  const key = `rl:contact:${hashedIp}`;
  const endpoint = restUrl.replace(/\/+$/, "");

  try {
    const response = await fetch(endpoint, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${restToken}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify(["EVAL", RATE_LIMIT_LUA, "1", key, String(RATE_LIMIT_WINDOW_MS)]),
      signal: AbortSignal.timeout(UPSTASH_TIMEOUT_MS),
    });

    if (!response.ok) {
      console.error("Upstash rate limit HTTP error:", response.status);
      return null;
    }

    const data = (await response.json()) as { result?: unknown; error?: string };
    if (data.error || !Array.isArray(data.result) || data.result.length < 2) {
      console.error("Upstash rate limit unexpected response:", data.error ?? data);
      return null;
    }

    const count = Number(data.result[0]);
    const pttl = Number(data.result[1]);
    if (!Number.isFinite(count) || !Number.isFinite(pttl)) return null;

    if (count > RATE_LIMIT_MAX_REQUESTS) {
      const retryAfterSec = Math.max(1, Math.ceil(pttl / 1000));
      return { allowed: false, retryAfterSec };
    }

    return { allowed: true, retryAfterSec: 0 };
  } catch (error) {
    console.error("Upstash rate limit network error:", error);
    return null;
  }
}

export async function checkRateLimit(ip: string): Promise<RateLimitResult> {
  const restUrl = process.env.UPSTASH_REDIS_REST_URL?.trim();
  const restToken = process.env.UPSTASH_REDIS_REST_TOKEN?.trim();

  if (restUrl && restToken) {
    const distributed = await checkUpstashRateLimit(ip, restUrl, restToken);
    if (distributed) return distributed;
  }

  return checkMemoryRateLimit(ip);
}
