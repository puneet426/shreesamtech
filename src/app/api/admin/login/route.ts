import { NextResponse } from "next/server";
import { createSession, safeEqual, SESSION_COOKIE, sessionMaxAge } from "@/lib/auth";
import { clientIp, rateLimit } from "@/lib/rate-limit";

export const runtime = "nodejs";

export async function POST(req: Request) {
  const ip = clientIp(req.headers);
  const rl = rateLimit(`login:${ip}`, 5, 15 * 60 * 1000);
  if (!rl.ok) return NextResponse.json({ ok: false, error: "Too many attempts. Try again later." }, { status: 429 });

  const expected = process.env.ADMIN_PASSWORD;
  if (!expected || expected.length < 10 || !process.env.ADMIN_SESSION_SECRET) {
    return NextResponse.json({ ok: false, error: "Admin is not configured. Set ADMIN_PASSWORD and ADMIN_SESSION_SECRET." }, { status: 500 });
  }

  let password = "";
  try {
    const body = await req.json();
    password = typeof body.password === "string" ? body.password.slice(0, 200) : "";
  } catch {
    return NextResponse.json({ ok: false, error: "Bad request" }, { status: 400 });
  }

  // Small fixed delay makes brute forcing slower.
  await new Promise((r) => setTimeout(r, 400));
  if (!(await safeEqual(password, expected))) {
    return NextResponse.json({ ok: false, error: "Wrong password" }, { status: 401 });
  }

  const res = NextResponse.json({ ok: true });
  res.cookies.set(SESSION_COOKIE, await createSession(), {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "strict",
    path: "/",
    maxAge: sessionMaxAge,
  });
  return res;
}
