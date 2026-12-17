import { NextResponse } from "next/server";
import { cleanText } from "@/lib/utils";

const hits = new Map<string, { count: number; reset: number }>();

function allowed(ip: string) {
  const now = Date.now();
  const current = hits.get(ip);
  if (!current || now > current.reset) {
    hits.set(ip, { count: 1, reset: now + 10 * 60 * 1000 });
    return true;
  }
  if (current.count >= 5) return false;
  current.count += 1;
  return true;
}

function isEmail(value: string) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
}

export async function POST(request: Request) {
  const ip = (request.headers.get("x-forwarded-for") ?? "local").split(",")[0]?.trim() || "local";
  if (!allowed(ip)) {
    return NextResponse.json(
      { ok: false, message: "Too many messages. Please try again later or use LinkedIn." },
      { status: 429 }
    );
  }

  let body: Record<string, unknown>;
  try {
    body = (await request.json()) as Record<string, unknown>;
  } catch {
    return NextResponse.json({ ok: false, message: "Invalid request." }, { status: 400 });
  }

  if (typeof body.company === "string" && body.company.trim()) {
    return NextResponse.json({ ok: false, message: "Message could not be sent." }, { status: 400 });
  }

  const name = cleanText(String(body.name ?? ""), 80);
  const email = cleanText(String(body.email ?? ""), 120);
  const subject = cleanText(String(body.subject ?? ""), 140);
  const message = cleanText(String(body.message ?? ""), 2000);

  if (name.length < 2 || !isEmail(email) || subject.length < 2 || message.length < 10) {
    return NextResponse.json(
      { ok: false, message: "Check your name, email, subject and message." },
      { status: 400 }
    );
  }

  const apiKey = process.env.RESEND_API_KEY;
  const to = process.env.CONTACT_TO_EMAIL;
  const from = process.env.CONTACT_FROM_EMAIL;

  if (!apiKey || !to || !from) {
    return NextResponse.json(
      {
        ok: false,
        code: "unconfigured",
        message:
          "The contact form is not connected to an email service yet. No message was sent.",
      },
      { status: 503 }
    );
  }

  const response = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${apiKey}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      from,
      to: [to],
      reply_to: email,
      subject: `Portfolio: ${subject}`,
      text: `From: ${name} <${email}>\n\n${message}`,
    }),
  });

  if (!response.ok) {
    return NextResponse.json(
      { ok: false, message: "The email service could not send this message." },
      { status: 502 }
    );
  }

  return NextResponse.json({ ok: true, message: "Message sent. Thank you." });
}
