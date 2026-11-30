import { NextResponse } from "next/server";
import { cookies } from "next/headers";
import { z } from "zod";
import { ensureTable, sql, type Lead } from "@/lib/db";
import { SESSION_COOKIE, verifySession } from "@/lib/auth";

export const runtime = "nodejs";

async function authed() {
  const jar = await cookies();
  return verifySession(jar.get(SESSION_COOKIE)?.value);
}

const patchSchema = z.object({
  id: z.string().regex(/^\d{1,18}$/),
  status: z.enum(["NEW", "CONTACTED", "CONVERTED", "CLOSED"]),
});

export async function PATCH(req: Request) {
  if (!(await authed())) return NextResponse.json({ ok: false }, { status: 401 });
  if (!sql) return NextResponse.json({ ok: false, error: "No database" }, { status: 500 });
  const parsed = patchSchema.safeParse(await req.json().catch(() => null));
  if (!parsed.success) return NextResponse.json({ ok: false }, { status: 422 });
  await sql`UPDATE leads SET status = ${parsed.data.status} WHERE id = ${parsed.data.id}`;
  return NextResponse.json({ ok: true });
}

// CSV export: GET /api/admin/leads
export async function GET() {
  if (!(await authed())) return NextResponse.json({ ok: false }, { status: 401 });
  if (!sql) return NextResponse.json({ ok: false, error: "No database" }, { status: 500 });
  await ensureTable();
  const leads = await sql<Lead[]>`SELECT * FROM leads ORDER BY created_at DESC LIMIT 5000`;
  const cols = ["created_at", "name", "phone", "email", "service", "package", "city", "event_date", "time_slot", "message", "source", "status"] as const;
  // Prefix cells starting with = + - @ so spreadsheets don't run them as formulas.
  const esc = (v: unknown) => {
    let s = v instanceof Date ? v.toISOString() : String(v ?? "");
    if (/^[=+\-@]/.test(s)) s = "'" + s;
    return `"${s.replace(/"/g, '""')}"`;
  };
  const csv = [cols.join(","), ...leads.map((l) => cols.map((c) => esc(l[c])).join(","))].join("\n");
  return new NextResponse(csv, {
    headers: {
      "Content-Type": "text/csv; charset=utf-8",
      "Content-Disposition": `attachment; filename="shreesam-leads-${new Date().toISOString().slice(0, 10)}.csv"`,
    },
  });
}
