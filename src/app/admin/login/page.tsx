"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Loader2, Lock } from "lucide-react";

export default function AdminLogin() {
  const router = useRouter();
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError("");
    setLoading(true);
    const password = String(new FormData(e.currentTarget).get("password") || "");
    const res = await fetch("/api/admin/login", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ password }) });
    const data = await res.json().catch(() => ({}));
    setLoading(false);
    if (res.ok && data.ok) router.replace("/admin");
    else setError(data.error || "Login failed");
  }

  return (
    <div className="container-x grid min-h-[70vh] place-items-center py-16">
      <form onSubmit={onSubmit} className="card w-full max-w-sm p-8">
        <span className="grid h-12 w-12 place-items-center rounded-2xl bg-brand text-white"><Lock className="h-5 w-5" /></span>
        <h1 className="mt-5 text-2xl font-bold">Admin login</h1>
        <p className="mt-1 text-sm text-muted">Staff only. Enter the admin password.</p>
        <label className="mt-6 block">
          <span className="mb-1.5 block text-sm font-medium">Password</span>
          <input name="password" type="password" required autoComplete="current-password" className="input" />
        </label>
        {error && <p role="alert" className="mt-3 text-sm text-red-500">{error}</p>}
        <button disabled={loading} className="btn btn-primary mt-6 w-full">{loading && <Loader2 className="h-4 w-4 animate-spin" />}Log in</button>
      </form>
    </div>
  );
}
