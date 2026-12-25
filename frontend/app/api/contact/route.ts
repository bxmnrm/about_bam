import { NextResponse } from "next/server";

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const MESSAGES = {
  en: {
    invalidBody: "Invalid request body.",
    name: "Please enter your name (up to 120 characters).",
    email: "Please enter a valid email address.",
    message: "Message must be between 10 and 4000 characters.",
    notConfigured: "Contact form is not configured yet. Please try again later.",
    failed: "Failed to send message. Please try again later.",
    network: "Network error while sending message. Please try again.",
  },
  th: {
    invalidBody: "ข้อมูลที่ส่งมาไม่ถูกต้อง",
    name: "กรุณากรอกชื่อ (ไม่เกิน 120 ตัวอักษร)",
    email: "กรุณากรอกอีเมลให้ถูกต้อง",
    message: "ข้อความต้องมีความยาว 10–4000 ตัวอักษร",
    notConfigured: "ฟอร์มติดต่อยังไม่พร้อมใช้งาน กรุณาลองใหม่ภายหลัง",
    failed: "ส่งข้อความไม่สำเร็จ กรุณาลองใหม่ภายหลัง",
    network: "เกิดข้อผิดพลาดของเครือข่ายขณะส่งข้อความ กรุณาลองใหม่",
  },
} as const;

export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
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

  const name = typeof record.name === "string" ? record.name.trim() : "";
  const email = typeof record.email === "string" ? record.email.trim() : "";
  const rawTopic = typeof record.topic === "string" ? record.topic.replace(/[\r\n]+/g, " ").trim() : "";
  const topic = rawTopic.slice(0, 120);
  const message = typeof record.message === "string" ? record.message.trim() : "";

  if (!name || name.length > 120) {
    return NextResponse.json({ error: m.name }, { status: 400 });
  }

  if (!email || email.length > 254 || !EMAIL_PATTERN.test(email)) {
    return NextResponse.json({ error: m.email }, { status: 400 });
  }

  if (message.length < 10 || message.length > 4000) {
    return NextResponse.json({ error: m.message }, { status: 400 });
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
