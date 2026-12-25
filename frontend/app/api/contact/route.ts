import { NextResponse } from "next/server";

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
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
    payloadTooLarge: "Request payload is too large.",
    forbiddenOrigin: "Forbidden origin.",
    rateLimited: "Too many messages sent. Please wait a few minutes and try again.",
    name: "Please enter your name (up to 120 characters).",
    email: "Please enter a valid email address.",
    message: "Message must be between 10 and 4000 characters.",
    notConfigured: "Contact form is not configured yet. Please try again later.",
    failed: "Failed to send message. Please try again later.",
    network: "Network error while sending message. Please try again.",
  },
  th: {
    invalidBody: "ข้อมูลที่ส่งมาไม่ถูกต้อง",
    payloadTooLarge: "ข้อมูลที่ส่งมามีขนาดใหญ่เกินไป",
    forbiddenOrigin: "ไม่ได้รับอนุญาตจากต้นทางนี้",
    rateLimited: "ส่งข้อความถี่เกินไป กรุณารอสักครู่แล้วลองใหม่อีกครั้ง",
    name: "กรุณากรอกชื่อ (ไม่เกิน 120 ตัวอักษร)",
    email: "กรุณากรอกอีเมลให้ถูกต้อง",
    message: "ข้อความต้องมีความยาว 10–4000 ตัวอักษร",
    notConfigured: "ฟอร์มติดต่อยังไม่พร้อมใช้งาน กรุณาลองใหม่ภายหลัง",
    failed: "ส่งข้อความไม่สำเร็จ กรุณาลองใหม่ภายหลัง",
    network: "เกิดข้อผิดพลาดของเครือข่ายขณะส่งข้อความ กรุณาลองใหม่",
  },
} as const;

export async function POST(request: Request) {
  const origin = request.headers.get("origin");
  if (origin) {
    const requestHost =
      request.headers.get("x-forwarded-host")?.split(",")[0]?.trim() ||
      request.headers.get("host");
    try {
      const originHost = new URL(origin).host;
      if (requestHost && originHost !== requestHost) {
        return NextResponse.json({ error: MESSAGES.en.forbiddenOrigin }, { status: 403 });
      }
    } catch {
      return NextResponse.json({ error: MESSAGES.en.forbiddenOrigin }, { status: 403 });
    }
  }

  const contentLength = request.headers.get("content-length");
  if (contentLength && Number(contentLength) > MAX_BODY_BYTES) {
    return NextResponse.json({ error: MESSAGES.en.payloadTooLarge }, { status: 413 });
  }

  let body: unknown;
  try {
    const rawBody = await request.text();
    if (Buffer.byteLength(rawBody, "utf8") > MAX_BODY_BYTES) {
      return NextResponse.json({ error: MESSAGES.en.payloadTooLarge }, { status: 413 });
    }
    body = JSON.parse(rawBody);
  } catch {
    return NextResponse.json({ error: MESSAGES.en.invalidBody }, { status: 400 });
  }

  if (!body || typeof body !== "object") {
    return NextResponse.json({ error: MESSAGES.en.invalidBody }, { status: 400 });
  }

  const record = body as Record<string, unknown>;
  const m = record.lang === "th" ? MESSAGES.th : MESSAGES.en;

  // Honeypot field: pretend to succeed if a bot filled it out.
  if (typeof record.website === "string" && record.website.trim() !== "") {
    return NextResponse.json({ ok: true });
  }

  const rawName = typeof record.name === "string" ? record.name.replace(/[\r\n]+/g, " ").trim() : "";
  const name = rawName.slice(0, 120);
  const email = typeof record.email === "string" ? record.email.trim() : "";
  const rawTopic = typeof record.topic === "string" ? record.topic.replace(/[\r\n]+/g, " ").trim() : "";
  const topic = rawTopic.slice(0, 120);
  const message = typeof record.message === "string" ? record.message.trim() : "";

  if (!name || rawName.length > 120) {
    return NextResponse.json({ error: m.name }, { status: 400 });
  }

  if (!email || email.length > 254 || !EMAIL_PATTERN.test(email)) {
    return NextResponse.json({ error: m.email }, { status: 400 });
  }

  if (message.length < 10 || message.length > 4000) {
    return NextResponse.json({ error: m.message }, { status: 400 });
  }

  const rate = checkRateLimit(getClientIp(request));
  if (!rate.allowed) {
    return NextResponse.json(
      { error: m.rateLimited },
      {
        status: 429,
        headers: { "Retry-After": String(rate.retryAfterSec) },
      },
    );
  }

  const apiKey = process.env.RESEND_API_KEY;
  const toEmail = process.env.CONTACT_TO_EMAIL;
  const fromEmail = process.env.CONTACT_FROM_EMAIL || "Portfolio Contact <onboarding@resend.dev>";

  if (!apiKey || !toEmail) {
    return NextResponse.json(
      { error: m.notConfigured },
      { status: 503 },
    );
  }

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
        subject: topic ? `[${topic}] Portfolio message from ${name}` : `Portfolio message from ${name}`,
        text: `Name: ${name}\nEmail: ${email}${topic ? `\nTopic: ${topic}` : ""}\n\n${message}`,
      }),
    });

    if (!response.ok) {
      const errorText = await response.text().catch(() => "");
      console.error("Resend API error:", response.status, errorText);
      return NextResponse.json(
        { error: m.failed },
        { status: 502 },
      );
    }

    return NextResponse.json({ ok: true });
  } catch (error) {
    console.error("Contact API network error:", error);
    return NextResponse.json(
      { error: m.network },
      { status: 502 },
    );
  }
}
