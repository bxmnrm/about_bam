import { NextResponse } from "next/server";
import { MESSAGES } from "../../../lib/contact/messages";
import { checkRateLimit, getClientIp } from "../../../lib/contact/rate-limit";
import {
  EMAIL_PATTERN,
  MAX_BODY_BYTES,
  extractHostname,
  hasValidMxRecord,
  sanitizeText,
  scanForPhishing,
  verifyTurnstile,
} from "../../../lib/contact/security";

const RESEND_TIMEOUT_MS = 10000;

function jsonResponse(body: Record<string, unknown>, init?: ResponseInit) {
  const headers = new Headers(init?.headers);
  headers.set("Cache-Control", "no-store");
  return NextResponse.json(body, { ...init, headers });
}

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
  const rate = await checkRateLimit(clientIp);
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
    return jsonResponse({ error: m.notConfigured }, { status: 503 });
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
      return jsonResponse({ error: m.failed }, { status: 502 });
    }

    return jsonResponse({ ok: true });
  } catch (error) {
    console.error("Contact API network error:", error);
    return jsonResponse({ error: m.network }, { status: 502 });
  }
}
