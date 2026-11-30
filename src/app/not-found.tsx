import Link from "next/link";

export default function NotFound() {
  return (
    <div className="container-x grid min-h-[60vh] place-items-center py-20 text-center">
      <div>
        <p className="text-7xl font-extrabold text-sky">404</p>
        <h1 className="mt-4 text-2xl font-bold">This page doesn&apos;t exist</h1>
        <p className="mt-2 text-muted">The link may be old, or the page has moved.</p>
        <div className="mt-6 flex justify-center gap-3">
          <Link href="/" className="btn btn-primary">Go home</Link>
          <Link href="/services" className="btn btn-ghost">See services</Link>
        </div>
      </div>
    </div>
  );
}
