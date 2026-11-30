import { NextResponse } from "next/server";
import { enquirySchema } from "@/lib/validation";
import { ensureTable, sql } from "@/lib/db";
import { clientIp, hashIp, rateLimit } from "@/lib/rate-limit";
import { site, waLink } from "@/lib/site";

export const runtime = "nodejs";

function sameOrigin(req: Request) {
  const origin = req.headers.get("origin");
  const host = req.headers.get("host");
  if (!origin || !host) return false;
  try {
    return new URL(origin).host === host;
  } catch {
    return false;
  }
}

export async function POST(req: Request) {
  if (!sameOrigin(req)) return NextResponse.json({ ok: false, error: "Bad request" }, { status: 403 });

  const len = Number(req.headers.get("content-length") || 0);
  if (len > 10_000) return NextResponse.json({ ok: false, error: "Too large" }, { status: 413 });

  const ip = clientIp(req.headers);
  const rl = rateLimit(`enq:${ip}`, 5, 10 * 60 * 1000);
  if (!rl.ok) {
    return NextResponse.json(
      { ok: false, error: "Too many requests. Please message us on WhatsApp instead." },
      { status: 429, headers: { "Retry-After": String(rl.retryAfter) } },
    );
  }

  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ ok: false, error: "Bad request" }, { status: 400 });
  }

  const parsed = enquirySchema.safeParse(body);
  if (!parsed.success) {
    const first = parsed.error.issues[0];
    return NextResponse.json({ ok: false, error: first?.message || "Please check the form" }, { status: 422 });
  }
  const d = parsed.data;

  // Bots fill hidden fields or submit within a second of page load. Pretend success.
  const tooFast = Date.now() - d.startedAt < 2500;
  if (d.company || tooFast) return NextResponse.json({ ok: true, whatsapp: waLink("Hi Shreesam") });

  const lines = [
    `Hi Shreesam, I'd like to enquire about ${d.service}.`,
    d.package && `Package: ${d.package}`,
    `Name: ${d.name}`,
    `Phone: ${d.phone}`,
    d.email && `Email: ${d.email}`,
    d.city && `City: ${d.city}`,
    d.eventDate && `Event date: ${d.eventDate}`,
    d.timeSlot && `Best time to call: ${d.timeSlot}`,
    d.message && `Message: ${d.message}`,
  ].filter(Boolean);

  let saved = false;
  if (sql) {
    try {
      await ensureTable();
      const ipHash = await hashIp(ip);
      await sql`
        INSERT INTO leads (name, phone, email, service, package, time_slot, city, event_date, message, source, ip_hash)
        VALUES (${d.name}, ${d.phone}, ${d.email ?? null}, ${d.service}, ${d.package ?? null}, ${d.timeSlot ?? null},
                ${d.city ?? null}, ${d.eventDate ?? null}, ${d.message ?? null}, ${d.source}, ${ipHash})`;
      saved = true;
    } catch (e) {
      console.error("Lead save failed", e);
    }
  }

  return NextResponse.json({ ok: true, saved, whatsapp: waLink(lines.join("\n"), site.whatsapp) });
}

export function GET() {
  return NextResponse.json({ ok: false }, { status: 405 });
}
