import { resolveMx } from "node:dns/promises";
import { NextResponse } from "next/server";

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const MX_LOOKUP_TIMEOUT_MS = 2500;
const DEFINITIVE_DNS_ERRORS = new Set(["ENOTFOUND", "ENODATA", "ESERVFAIL"]);
const TURNSTILE_VERIFY_URL = "https://challenges.cloudflare.com/turnstile/v0/siteverify";

async function verifyTurnstile(token: string, ip: string): Promise<boolean> {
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
    });
    if (!response.ok) return false;
    const data = (await response.json()) as { success?: boolean };
    return Boolean(data.success);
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
    return true;
  } finally {
    if (timer) clearTimeout(timer);
  }
}

function getClientIp(request: Request): string {
  const realIp = request.headers.get("x-real-ip")?.trim();
  if (realIp) return realIp;
  const forwarded = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim();
  if (forwarded) return forwarded;
  return "unknown";
}

export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid request body." }, { status: 400 });
  }

  if (!body || typeof body !== "object") {
    return NextResponse.json({ error: "Invalid request body." }, { status: 400 });
  }

  const record = body as Record<string, unknown>;

  // Honeypot field: pretend to succeed if a bot filled it out.
  if (typeof record.website === "string" && record.website.trim() !== "") {
    return NextResponse.json({ ok: true });
  }

  const name = typeof record.name === "string" ? record.name.trim() : "";
  const email = typeof record.email === "string" ? record.email.trim() : "";
  const rawTopic = typeof record.topic === "string" ? record.topic.replace(/[\r\n]+/g, " ").trim() : "";
  const topic = rawTopic.slice(0, 120);
  const message = typeof record.message === "string" ? record.message.trim() : "";

  if (!name || name.length > 120) {
    return NextResponse.json({ error: "Please enter your name (up to 120 characters)." }, { status: 400 });
  }

  if (!email || email.length > 254 || !EMAIL_PATTERN.test(email)) {
    return NextResponse.json({ error: "Please enter a valid email address." }, { status: 400 });
  }

  if (message.length < 10 || message.length > 4000) {
    return NextResponse.json({ error: "Message must be between 10 and 4000 characters." }, { status: 400 });
  }

  const turnstileToken = typeof record.turnstileToken === "string" ? record.turnstileToken.trim() : "";
  if (!(await verifyTurnstile(turnstileToken, getClientIp(request)))) {
    return NextResponse.json(
      { error: "Please complete the verification check and try again." },
      { status: 400 },
    );
  }

  if (!(await hasValidMxRecord(email))) {
    return NextResponse.json(
      { error: "This email domain cannot receive mail. Please check for typos." },
      { status: 400 },
    );
  }

  const apiKey = process.env.RESEND_API_KEY;
  const toEmail = process.env.CONTACT_TO_EMAIL;
  const fromEmail = process.env.CONTACT_FROM_EMAIL || "Portfolio Contact <onboarding@resend.dev>";

  if (!apiKey || !toEmail) {
    return NextResponse.json(
      { error: "Contact form is not configured yet. Please try again later." },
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
        { error: "Failed to send message. Please try again later." },
        { status: 502 },
      );
    }

    return NextResponse.json({ ok: true });
  } catch (error) {
    console.error("Contact API network error:", error);
    return NextResponse.json(
      { error: "Network error while sending message. Please try again." },
      { status: 502 },
    );
  }
}
