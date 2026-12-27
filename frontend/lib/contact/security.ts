import { resolveMx } from "node:dns/promises";

export const EMAIL_PATTERN = /^[a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]+@[a-zA-Z0-9-]+(?:\.[a-zA-Z0-9-]+)+$/;
export const MAX_BODY_BYTES = 16 * 1024;

const MX_LOOKUP_TIMEOUT_MS = 2500;
const TURNSTILE_TIMEOUT_MS = 5000;
const DEFINITIVE_DNS_ERRORS = new Set(["ENOTFOUND", "ENODATA", "ESERVFAIL"]);

const TURNSTILE_VERIFY_URL = "https://challenges.cloudflare.com/turnstile/v0/siteverify";
const TURNSTILE_DUMMY_SECRET = "1x0000000000000000000000000000000AA";

// Strip Unicode BiDi override/invisible spoofing chars and ASCII control characters.
const BIDI_AND_INVISIBLE_PATTERN = /[\u200B-\u200F\u202A-\u202E\u2066-\u2069\uFEFF]/g;
const CONTROL_CHARS_INLINE_PATTERN = /[\x00-\x1F\x7F]/g;
const CONTROL_CHARS_MULTILINE_PATTERN = /[\x00-\x08\x0B\x0C\x0E-\x1F\x7F]/g;

const DANGEROUS_SCHEME_PATTERN = /(?:javascript|vbscript|file)\s*:|data\s*:\s*text\/html/i;
const URL_PATTERN = /\b(?:https?:\/\/|www\.)[^\s<>()[\]"']+/gi;
const MAX_URLS_IN_MESSAGE = 5;

const SHORTENER_HOSTS = new Set([
  "bit.ly",
  "tinyurl.com",
  "t.co",
  "goo.gl",
  "cutt.ly",
  "rb.gy",
  "is.gd",
  "shorturl.at",
  "rebrand.ly",
  "ow.ly",
  "tiny.cc",
  "s.id",
  "short.link",
]);

export function sanitizeText(value: string, preserveNewlines: boolean): string {
  const withoutBidi = value.replace(BIDI_AND_INVISIBLE_PATTERN, "");
  if (preserveNewlines) {
    return withoutBidi.replace(/\r\n?/g, "\n").replace(CONTROL_CHARS_MULTILINE_PATTERN, "").trim();
  }
  return withoutBidi
    .replace(/[\r\n\t]+/g, " ")
    .replace(CONTROL_CHARS_INLINE_PATTERN, "")
    .trim();
}

function defangUrl(raw: string): string {
  return raw
    .replace(/^https:\/\//i, "hxxps://")
    .replace(/^http:\/\//i, "hxxp://")
    .replace(/\./g, "[.]");
}

function isIpHost(hostname: string): boolean {
  const cleaned = hostname.replace(/^\[|\]$/g, "");
  if (/^\d{1,3}(?:\.\d{1,3}){3}$/.test(cleaned)) return true;
  if (cleaned.includes(":")) return true; // IPv6 literal
  return false;
}

export type PhishingScanResult =
  | { blocked: true; reason: "dangerousScheme" | "suspiciousUrl" | "tooManyLinks" }
  | { blocked: false; linkSummaries: string[]; hasHighRiskLinks: boolean };

export function scanForPhishing(fields: { name: string; topic: string; message: string }): PhishingScanResult {
  const combined = `${fields.name}\n${fields.topic}\n${fields.message}`;
  if (DANGEROUS_SCHEME_PATTERN.test(combined)) {
    return { blocked: true, reason: "dangerousScheme" };
  }

  const matches = fields.message.match(URL_PATTERN) ?? [];
  if (matches.length > MAX_URLS_IN_MESSAGE) {
    return { blocked: true, reason: "tooManyLinks" };
  }

  const linkSummaries: string[] = [];
  let hasHighRiskLinks = false;

  for (const rawMatch of matches) {
    const cleaned = rawMatch.replace(/[.,!?;:]+$/, "");
    const normalized = /^https?:\/\//i.test(cleaned) ? cleaned : `https://${cleaned}`;

    let parsed: URL;
    try {
      parsed = new URL(normalized);
    } catch {
      continue;
    }

    // Block classic credential-spoof URLs like https://trusted.com@evil.com
    if (parsed.username || parsed.password) {
      return { blocked: true, reason: "suspiciousUrl" };
    }

    const host = parsed.hostname.toLowerCase();
    const flags: string[] = [];

    if (/^http:\/\//i.test(cleaned)) flags.push("INSECURE HTTP");
    if (isIpHost(host)) flags.push("IP ADDRESS");
    if (host.includes("xn--")) flags.push("PUNYCODE/HOMOGRAPH");
    if (SHORTENER_HOSTS.has(host) || Array.from(SHORTENER_HOSTS).some((d) => host.endsWith(`.${d}`))) {
      flags.push("URL SHORTENER");
    }

    if (flags.length > 0) hasHighRiskLinks = true;
    const tag = flags.length > 0 ? ` [${flags.join(", ")}]` : "";
    linkSummaries.push(`- ${defangUrl(cleaned)}${tag}`);
  }

  return { blocked: false, linkSummaries, hasHighRiskLinks };
}

export function extractHostname(hostHeader: string | null): string | null {
  if (!hostHeader) return null;
  try {
    return new URL(`http://${hostHeader}`).hostname.toLowerCase();
  } catch {
    return null;
  }
}

export async function verifyTurnstile(
  token: string,
  ip: string,
  expectedHostname: string | null,
): Promise<boolean> {
  const secret = process.env.TURNSTILE_SECRET_KEY;
  if (!secret) return true;
  if (!token) return false;

  const form = new URLSearchParams();
  form.set("secret", secret);
  form.set("response", token);
  if (ip && ip !== "unknown") form.set("remoteip", ip);

  try {
    const response = await fetch(TURNSTILE_VERIFY_URL, {
      method: "POST",
      headers: { "Content-Type": "application/x-www-form-urlencoded" },
      body: form.toString(),
      signal: AbortSignal.timeout(TURNSTILE_TIMEOUT_MS),
    });
    if (!response.ok) return false;
    const data = (await response.json()) as { success?: boolean; hostname?: string };
    if (!data.success) return false;

    if (
      secret !== TURNSTILE_DUMMY_SECRET &&
      expectedHostname &&
      data.hostname &&
      data.hostname.toLowerCase() !== expectedHostname
    ) {
      return false;
    }

    return true;
  } catch (error) {
    console.error("Turnstile verify error:", error);
    return false;
  }
}

export async function hasValidMxRecord(email: string): Promise<boolean> {
  const domain = email.split("@")[1]?.toLowerCase();
  if (!domain) return false;

  let timer: ReturnType<typeof setTimeout> | undefined;
  try {
    const records = await Promise.race([
      resolveMx(domain),
      new Promise<never>((_, reject) => {
        timer = setTimeout(() => reject(new Error("MX_TIMEOUT")), MX_LOOKUP_TIMEOUT_MS);
      }),
    ]);
    return Array.isArray(records) && records.length > 0;
  } catch (error) {
    const code = (error as NodeJS.ErrnoException)?.code;
    if (code && DEFINITIVE_DNS_ERRORS.has(code)) {
      return false;
    }
    // Fail open on timeout or transient DNS errors so real users aren't blocked.
    return true;
  } finally {
    if (timer) clearTimeout(timer);
  }
}
