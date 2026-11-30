"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export function StatusSelect({ id, value }: { id: string; value: string }) {
  const [v, setV] = useState(value);
  const [saving, setSaving] = useState(false);
  const router = useRouter();

  async function change(next: string) {
    const prev = v;
    setV(next);
    setSaving(true);
    const res = await fetch("/api/admin/leads", { method: "PATCH", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ id, status: next }) });
    setSaving(false);
    if (!res.ok) setV(prev);
    else router.refresh();
  }

  return (
    <select value={v} disabled={saving} onChange={(e) => change(e.target.value)} className="input !w-auto !py-1.5 text-xs" aria-label="Lead status">
      {["NEW", "CONTACTED", "CONVERTED", "CLOSED"].map((s) => <option key={s} value={s}>{s.charAt(0) + s.slice(1).toLowerCase()}</option>)}
    </select>
  );
}
