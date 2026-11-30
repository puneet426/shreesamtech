import Link from "next/link";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { Download, LogOut } from "lucide-react";
import { ensureTable, hasDatabase, sql, type Lead } from "@/lib/db";
import { SESSION_COOKIE, verifySession } from "@/lib/auth";
import { StatusSelect } from "./StatusSelect";

export const dynamic = "force-dynamic";

const STATUSES = ["ALL", "NEW", "CONTACTED", "CONVERTED", "CLOSED"] as const;

export default async function AdminPage({ searchParams }: { searchParams: Promise<{ status?: string; q?: string }> }) {
  // Middleware already checks this; checking again keeps the page safe if the matcher changes.
  const jar = await cookies();
  if (!(await verifySession(jar.get(SESSION_COOKIE)?.value))) redirect("/admin/login");

  const sp = await searchParams;
  const status = STATUSES.includes(sp.status as (typeof STATUSES)[number]) ? sp.status! : "ALL";
  const q = (sp.q || "").slice(0, 60);

  if (!hasDatabase || !sql) {
    return (
      <div className="container-x py-16">
        <h1 className="text-3xl font-bold">Leads</h1>
        <p className="mt-4 max-w-xl text-muted">
          No database is connected, so enquiries only go to WhatsApp. Add <code>DATABASE_URL</code> in Vercel and redeploy to start saving leads here.
        </p>
      </div>
    );
  }

  await ensureTable();
  const like = `%${q}%`;
  const [leads, counts] = await Promise.all([
    sql<Lead[]>`
      SELECT * FROM leads
      WHERE (${status} = 'ALL' OR status = ${status})
        AND (${q} = '' OR name ILIKE ${like} OR phone ILIKE ${like} OR service ILIKE ${like})
      ORDER BY created_at DESC LIMIT 200`,
    sql<{ status: string; n: number }[]>`SELECT status, count(*)::int AS n FROM leads GROUP BY status`,
  ]);
  const countOf = (s: string) => (s === "ALL" ? counts.reduce((a, c) => a + c.n, 0) : counts.find((c) => c.status === s)?.n || 0);

  return (
    <div className="container-x py-12">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <h1 className="text-3xl font-bold">Leads</h1>
        <div className="flex gap-2">
          <a href="/api/admin/leads" className="btn btn-ghost !py-2"><Download className="h-4 w-4" /> Export CSV</a>
          <form action="/api/admin/logout" method="post"><button className="btn btn-ghost !py-2"><LogOut className="h-4 w-4" /> Log out</button></form>
        </div>
      </div>

      <div className="mt-6 flex flex-wrap items-center gap-2">
        {STATUSES.map((s) => (
          <Link key={s} href={`/admin?status=${s}${q ? `&q=${encodeURIComponent(q)}` : ""}`}
            className={`rounded-full border px-4 py-1.5 text-sm font-medium ${status === s ? "border-brand bg-brand text-white" : "border-line hover:border-brand"}`}>
            {s.charAt(0) + s.slice(1).toLowerCase()} <span className="opacity-70">({countOf(s)})</span>
          </Link>
        ))}
        <form className="ml-auto" action="/admin">
          <input type="hidden" name="status" value={status} />
          <input name="q" defaultValue={q} placeholder="Search name, phone, service" className="input !py-2 sm:w-72" />
        </form>
      </div>

      <div className="mt-6 overflow-x-auto rounded-2xl border border-line">
        <table className="w-full min-w-[900px] text-left text-sm">
          <thead className="bg-surface text-xs uppercase tracking-wider text-muted">
            <tr>
              <th className="p-3">Date</th><th className="p-3">Name</th><th className="p-3">Phone</th><th className="p-3">Service / package</th>
              <th className="p-3">Details</th><th className="p-3">Source</th><th className="p-3">Status</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-line">
            {leads.length === 0 && <tr><td colSpan={7} className="p-8 text-center text-muted">No leads yet.</td></tr>}
            {leads.map((l) => (
              <tr key={l.id} className="align-top">
                <td className="whitespace-nowrap p-3 text-muted">{new Date(l.created_at).toLocaleString("en-IN", { timeZone: "Asia/Kolkata", dateStyle: "medium", timeStyle: "short" })}</td>
                <td className="p-3 font-semibold">{l.name}{l.email && <span className="block text-xs font-normal text-muted">{l.email}</span>}</td>
                <td className="whitespace-nowrap p-3">
                  <a href={`tel:+91${l.phone}`} className="text-brand">{l.phone}</a>
                  <a href={`https://wa.me/91${l.phone}`} target="_blank" rel="noopener noreferrer" className="block text-xs text-emerald-600">WhatsApp</a>
                </td>
                <td className="p-3">{l.service}{l.package && <span className="block text-xs text-muted">{l.package}</span>}</td>
                <td className="max-w-xs p-3 text-muted">
                  {[l.city, l.event_date, l.time_slot && `Call: ${l.time_slot}`].filter(Boolean).join(" · ")}
                  {l.message && <span className="mt-1 block whitespace-pre-wrap text-ink">{l.message}</span>}
                </td>
                <td className="p-3 text-xs text-muted">{l.source}</td>
                <td className="p-3"><StatusSelect id={String(l.id)} value={l.status} /></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
