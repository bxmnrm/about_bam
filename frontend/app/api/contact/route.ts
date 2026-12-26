import { resolveMx } from "node:dns/promises";
import { NextResponse } from "next/server";

const EMAIL_PATTERN = /^[a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]+@[a-zA-Z0-9-]+(?:\.[a-zA-Z0-9-]+)+$/;
const MX_LOOKUP_TIMEOUT_MS = 2500;
const TURNSTILE_TIMEOUT_MS = 5000;
const RESEND_TIMEOUT_MS = 10000;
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

function sanitizeText(value: string, preserveNewlines: boolean): string {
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

type PhishingScanResult =
  | { blocked: true; reason: "dangerousScheme" | "suspiciousUrl" | "tooManyLinks" }
  | { blocked: false; linkSummaries: string[]; hasHighRiskLinks: boolean };

function scanForPhishing(fields: { name: string; topic: string; message: string }): PhishingScanResult {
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

function jsonResponse(body: Record<string, unknown>, init?: ResponseInit) {
  const headers = new Headers(init?.headers);
  headers.set("Cache-Control", "no-store");
  return NextResponse.json(body, { ...init, headers });
}

function extractHostname(hostHeader: string | null): string | null {
  if (!hostHeader) return null;
  try {
    return new URL(`http://${hostHeader}`).hostname.toLowerCase();
  } catch {
    return null;
  }
}

async function verifyTurnstile(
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

async function hasValidMxRecord(email: string): Promise<boolean> {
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
const MAX_BODY_BYTES = 16 * 1024;
const RATE_LIMIT_WINDOW_MS = 10 * 60 * 1000;
const RATE_LIMIT_MAX_REQUESTS = 3;
const RATE_LIMIT_MAX_IPS = 1000;

const ipHits = new Map<string, number[]>();

function getClientIp(request: Request): string {
  const realIp = request.headers.get("x-real-ip")?.trim();
  if (realIp) return realIp;
  const forwarded = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim();
  if (forwarded) return forwarded;
  return "unknown";
}

function checkRateLimit(ip: string): { allowed: boolean; retryAfterSec: number } {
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

const MESSAGES = {
  en: {
    invalidBody: "Invalid request body.",
    unsupportedMediaType: "Unsupported media type.",
    payloadTooLarge: "Request payload is too large.",
    forbiddenOrigin: "Forbidden origin.",
    rateLimited: "Too many messages sent. Please wait a few minutes and try again.",
    name: "Please enter your name (up to 120 characters).",
    email: "Please enter a valid email address.",
    emailDomain: "This email domain cannot receive mail. Please check for typos.",
    captcha: "Please complete the verification check and try again.",
    message: "Message must be between 10 and 4000 characters.",
    dangerousScheme: "Message contains an unsafe link scheme and cannot be sent.",
    suspiciousUrl: "Message contains a suspicious credential-style link and cannot be sent.",
    tooManyLinks: "Please include no more than 5 links in a single message.",
    notConfigured: "Contact form is not configured yet. Please try again later.",
    failed: "Failed to send message. Please try again later.",
    network: "Network error while sending message. Please try again.",
  },
  th: {
    invalidBody: "ข้อมูลที่ส่งมาไม่ถูกต้อง",
    unsupportedMediaType: "รูปแบบข้อมูลที่ส่งมาไม่รองรับ",
    payloadTooLarge: "ข้อมูลที่ส่งมามีขนาดใหญ่เกินไป",
    forbiddenOrigin: "ไม่ได้รับอนุญาตจากต้นทางนี้",
    rateLimited: "ส่งข้อความถี่เกินไป กรุณารอสักครู่แล้วลองใหม่อีกครั้ง",
    name: "กรุณากรอกชื่อ (ไม่เกิน 120 ตัวอักษร)",
    email: "กรุณากรอกอีเมลให้ถูกต้อง",
    emailDomain: "ไม่พบเซิร์ฟเวอร์อีเมลของโดเมนนี้ กรุณาตรวจสอบอีเมลอีกครั้ง",
    captcha: "กรุณายืนยันตัวตน (CAPTCHA) แล้วลองส่งใหม่อีกครั้ง",
    message: "ข้อความต้องมีความยาว 10–4000 ตัวอักษร",
    dangerousScheme: "ข้อความมีลิงก์รูปแบบที่ไม่ปลอดภัย ไม่สามารถส่งได้",
    suspiciousUrl: "ข้อความมีลิงก์รูปแบบต้องสงสัย ไม่สามารถส่งได้",
    tooManyLinks: "กรุณาแนบลิงก์ไม่เกิน 5 ลิงก์ต่อข้อความ",
    notConfigured: "ฟอร์มติดต่อยังไม่พร้อมใช้งาน กรุณาลองใหม่ภายหลัง",
    failed: "ส่งข้อความไม่สำเร็จ กรุณาลองใหม่ภายหลัง",
    network: "เกิดข้อผิดพลาดของเครือข่ายขณะส่งข้อความ กรุณาลองใหม่",
  },
} as const;

export async function POST(request: Request) {
  const secFetchSite = request.headers.get("sec-fetch-site")?.toLowerCase();
  if (secFetchSite && secFetchSite !== "same-origin") {
    return jsonResponse({ error: MESSAGES.en.forbiddenOrigin }, { status: 403 });
  }

  const requestHost =
    request.headers.get("x-forwarded-host")?.split(",")[0]?.trim() ||
    request.headers.get("host");
  const origin = request.headers.get("origin");
  if (!origin || !requestHost) {
    return jsonResponse({ error: MESSAGES.en.forbiddenOrigin }, { status: 403 });
  }

  try {
    const originUrl = new URL(origin);
    const allowedProtocol =
      process.env.VERCEL === "1"
        ? originUrl.protocol === "https:"
        : originUrl.protocol === "https:" || originUrl.protocol === "http:";
    if (!allowedProtocol || originUrl.host.toLowerCase() !== requestHost.toLowerCase()) {
      return jsonResponse({ error: MESSAGES.en.forbiddenOrigin }, { status: 403 });
    }
  } catch {
    return jsonResponse({ error: MESSAGES.en.forbiddenOrigin }, { status: 403 });
  }

  const contentType = request.headers.get("content-type")?.toLowerCase() ?? "";
  if (!contentType.includes("application/json")) {
    return jsonResponse({ error: MESSAGES.en.unsupportedMediaType }, { status: 415 });
  }

  const contentLength = request.headers.get("content-length");
  if (contentLength && Number(contentLength) > MAX_BODY_BYTES) {
    return jsonResponse({ error: MESSAGES.en.payloadTooLarge }, { status: 413 });
  }

  let body: unknown;
  try {
    const rawBody = await request.text();
    if (Buffer.byteLength(rawBody, "utf8") > MAX_BODY_BYTES) {
      return jsonResponse({ error: MESSAGES.en.payloadTooLarge }, { status: 413 });
    }
    body = JSON.parse(rawBody);
  } catch {
    return jsonResponse({ error: MESSAGES.en.invalidBody }, { status: 400 });
  }

  if (!body || typeof body !== "object") {
    return jsonResponse({ error: MESSAGES.en.invalidBody }, { status: 400 });
  }

  const record = body as Record<string, unknown>;
  const m = record.lang === "th" ? MESSAGES.th : MESSAGES.en;

  // Honeypot field: pretend to succeed if a bot filled it out.
  if (typeof record.website === "string" && record.website.trim() !== "") {
    return jsonResponse({ ok: true });
  }

  const rawName = typeof record.name === "string" ? sanitizeText(record.name, false) : "";
  const name = rawName.slice(0, 120);
  const email = typeof record.email === "string" ? record.email.trim() : "";
  const rawTopic = typeof record.topic === "string" ? sanitizeText(record.topic, false) : "";
  const topic = rawTopic.slice(0, 120);
  const message = typeof record.message === "string" ? sanitizeText(record.message, true) : "";

  if (!name || rawName.length > 120) {
    return jsonResponse({ error: m.name }, { status: 400 });
  }

  if (!email || email.length > 254 || !EMAIL_PATTERN.test(email)) {
    return jsonResponse({ error: m.email }, { status: 400 });
  }

  if (message.length < 10 || message.length > 4000) {
    return jsonResponse({ error: m.message }, { status: 400 });
  }

  const scan = scanForPhishing({ name, topic, message });
  if (scan.blocked) {
    return jsonResponse({ error: m[scan.reason] }, { status: 400 });
  }

  const clientIp = getClientIp(request);
  const rate = checkRateLimit(clientIp);
  if (!rate.allowed) {
    return jsonResponse(
      { error: m.rateLimited },
      {
        status: 429,
        headers: { "Retry-After": String(rate.retryAfterSec) },
      },
    );
  }

  const turnstileToken = typeof record.turnstileToken === "string" ? record.turnstileToken.trim() : "";
  const expectedHostname = extractHostname(requestHost);
  if (!(await verifyTurnstile(turnstileToken, clientIp, expectedHostname))) {
    return jsonResponse({ error: m.captcha }, { status: 400 });
  }

  if (!(await hasValidMxRecord(email))) {
    return jsonResponse({ error: m.emailDomain }, { status: 400 });
  }

  const apiKey = process.env.RESEND_API_KEY;
  const toEmail = process.env.CONTACT_TO_EMAIL;
  const fromEmail = process.env.CONTACT_FROM_EMAIL || "Portfolio Contact <onboarding@resend.dev>";

  if (!apiKey || !toEmail) {
    return jsonResponse(
      { error: m.notConfigured },
      { status: 503 },
    );
  }

  const baseSubject = topic
    ? `[${topic}] Portfolio message from ${name}`
    : `Portfolio message from ${name}`;
  const subject = scan.hasHighRiskLinks ? `[WARNING: Suspicious Link] ${baseSubject}` : baseSubject;

  const securityNotes: string[] = [
    "[Security] Submitted via portfolio contact form — sender identity/email is UNVERIFIED.",
  ];
  if (scan.linkSummaries.length > 0) {
    securityNotes.push(
      `[Link Alert] Message contains ${scan.linkSummaries.length} external link(s). Verify before clicking:`,
      ...scan.linkSummaries,
    );
  }

  const emailText = [
    ...securityNotes,
    "---",
    `Name: ${name}`,
    `Email: ${email}`,
    ...(topic ? [`Topic: ${topic}`] : []),
    "",
    message,
  ].join("\n");

  try {
    const response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from: fromEmail,
        to: [toEmail],
        reply_to: email,
        subject,
        text: emailText,
      }),
      signal: AbortSignal.timeout(RESEND_TIMEOUT_MS),
    });

    if (!response.ok) {
      const errorText = await response.text().catch(() => "");
      console.error("Resend API error:", response.status, errorText);
      return jsonResponse(
        { error: m.failed },
        { status: 502 },
      );
    }

    return jsonResponse({ ok: true });
  } catch (error) {
    console.error("Contact API network error:", error);
    return jsonResponse(
      { error: m.network },
      { status: 502 },
    );
  }
}
