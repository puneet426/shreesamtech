# Shreesam website

Next.js 15 (App Router) + Tailwind CSS 4. Company site with services, pricing, client projects, legal pages, an enquiry system that saves leads to Postgres and hands off to WhatsApp, and a password-protected admin panel.

## Run it locally

```bash
npm install
cp .env.example .env.local   # fill in the values
npm run dev                  # http://localhost:3000
```

## Hindi

The EN / हिन्दी switch in the header and footer sets a `lang` cookie; pages render on the server in that language. English is the source of truth: any Hindi string you leave out falls back to English.

## Building

If your machine has `NODE_ENV=development` set globally, `next build` fails with "<Html> should not be imported outside of pages/_document". Build with:

```bash
NODE_ENV=production npm run build
```

The site works without a database. Enquiries then only go to WhatsApp, and `/admin` shows a "no database" note.

## Deploy on Vercel

1. Push this folder to a GitHub repo and import it in Vercel.
2. Create a free Postgres database (Neon works well: neon.tech, or Vercel → Storage → Postgres).
3. In Vercel → Settings → Environment Variables, add:
   - `DATABASE_URL`: the Postgres connection string
   - `ADMIN_PASSWORD`: a long password for `/admin`
   - `ADMIN_SESSION_SECRET`: 64 random hex characters. Generate with
     `node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"`
   - `NEXT_PUBLIC_SITE_URL`: `https://shreesam.com`
4. Deploy. The `leads` table is created automatically on the first enquiry
   (or run `DATABASE_URL=... npm run db:setup` once).

## Where to edit things

| What | File |
|---|---|
| Company name, GSTIN, CIN, address, phone, socials | `src/lib/site.ts` |
| Team members, roles, numbers, photos | `src/lib/site.ts` (`team`) and `public/team/` |
| Services, packages, prices, FAQs | `src/lib/services.ts` |
| Client projects, prices, features | `src/lib/projects.ts` |
| Testimonials | `src/lib/testimonials.ts` |
| Privacy / Terms / Refund pages | `src/app/privacy-policy`, `src/app/terms`, `src/app/refund-policy` |
| Colours and fonts | `src/app/globals.css` |
| Hindi text for services, packages, FAQs | `src/lib/services-hi.ts` |
| Hindi text on pages | inline `t("English", "हिन्दी")` calls in each page/component |
| Street poster and shop images | `public/art/banners/street-poster.webp`, `public/art/shops/` (original: `art-source/street-poster-original.png`) |

**Add a project poster:** put the image in `public/projects/` (for example `sunidhi-live.jpg`) and set `poster: "/projects/sunidhi-live.jpg"` on that project. Projects without a poster show a designed cover in their own colours.

**Add Vishnu's photo:** save it as `public/team/vishnu.jpg` and add `photo: "/team/vishnu.jpg"` to his entry in `team`.

**Add the CIN:** set `cin` in `src/lib/site.ts`. It then shows in the footer and legal pages.

## How enquiries work

1. A visitor fills a form (contact page, service page, home callback, or artist booking).
2. `POST /api/enquiry` checks it: same-origin only, zod validation, Indian mobile format, HTML stripped, a hidden honeypot field, a minimum fill time, and 5 requests per 10 minutes per IP.
3. The lead is saved to Postgres (IP stored only as a salted hash).
4. The visitor sees a "Send on WhatsApp" button with all details typed in, going to +91 78190 17084.

## Admin panel

`/admin`: log in with `ADMIN_PASSWORD`. See all leads, filter by status, search, mark them Contacted/Converted/Closed, call or WhatsApp a lead in one tap, and export to CSV.

Security: signed HTTP-only session cookie (8 hours, SameSite=Strict), login rate limit (5 attempts per 15 minutes), constant-time password check, middleware guarding `/admin` and `/api/admin`, `noindex` headers.

## Security headers

Set in `next.config.ts`: Content-Security-Policy, HSTS, X-Frame-Options DENY, nosniff, Referrer-Policy, Permissions-Policy, COOP. `X-Powered-By` is off.

Note: the rate limiter is in memory, so on Vercel each server instance counts separately. For a hard global limit, swap `src/lib/rate-limit.ts` to Upstash Redis.
