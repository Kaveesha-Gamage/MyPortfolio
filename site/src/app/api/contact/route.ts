import { NextResponse } from "next/server";
import { validateContact, type ContactInput } from "@/lib/contact";

/**
 * Contact form endpoint.
 * Delivers messages by email through Resend when RESEND_API_KEY, CONTACT_TO_EMAIL and CONTACT_FROM_EMAIL are set.
 * Without them it answers 503 with `fallback: "mailto"` so the form can open the visitor's email app instead.
 */

// Basic per-IP rate limit. In-memory, so it resets on restart and isn't shared across serverless instances.
const hits = new Map<string, number[]>();
const WINDOW_MS = 10 * 60 * 1000;
const MAX_PER_WINDOW = 5;

function rateLimited(ip: string) {
  const now = Date.now();
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < WINDOW_MS);
  recent.push(now);
  hits.set(ip, recent);
  return recent.length > MAX_PER_WINDOW;
}

const escapeHtml = (s: string) =>
  s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);

export async function POST(req: Request) {
  let body: Partial<ContactInput> & { company?: string };
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "The request couldn't be read. Refresh the page and try again." }, { status: 400 });
  }

  // Honeypot field: real visitors never see or fill it.
  if (body.company) return NextResponse.json({ ok: true });

  const input: ContactInput = {
    name: String(body.name ?? "").trim(),
    email: String(body.email ?? "").trim(),
    subject: String(body.subject ?? "").trim(),
    message: String(body.message ?? "").trim(),
  };
  const errors = validateContact(input);
  if (Object.keys(errors).length) {
    return NextResponse.json({ error: "Some fields need attention.", errors }, { status: 422 });
  }

  const ip = req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown";
  if (rateLimited(ip)) {
    return NextResponse.json({ error: "Too many messages in a short time. Try again in a few minutes." }, { status: 429 });
  }

  const { RESEND_API_KEY, CONTACT_TO_EMAIL, CONTACT_FROM_EMAIL } = process.env;
  if (!RESEND_API_KEY || !CONTACT_TO_EMAIL || !CONTACT_FROM_EMAIL) {
    return NextResponse.json({ error: "Email delivery isn't configured.", fallback: "mailto" }, { status: 503 });
  }

  const subject = input.subject || `Portfolio message from ${input.name}`;
  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${RESEND_API_KEY}`, "Content-Type": "application/json" },
    body: JSON.stringify({
      from: CONTACT_FROM_EMAIL,
      to: [CONTACT_TO_EMAIL],
      reply_to: input.email,
      subject: `[Portfolio] ${subject}`,
      text: `From: ${input.name} <${input.email}>\n\n${input.message}`,
      html: `<p><strong>From:</strong> ${escapeHtml(input.name)} &lt;${escapeHtml(input.email)}&gt;</p><p style="white-space:pre-wrap">${escapeHtml(input.message)}</p>`,
    }),
  }).catch(() => null);

  if (!res || !res.ok) {
    return NextResponse.json({ error: "The message couldn't be sent.", fallback: "mailto" }, { status: 502 });
  }
  return NextResponse.json({ ok: true });
}
