"use client";

import { Suspense, useEffect, useId, useRef, useState } from "react";
import { useSearchParams } from "next/navigation";
import { CheckCircle2, Loader2, Send } from "lucide-react";
import { services } from "@/lib/services";
import { enquirySchema } from "@/lib/validation";
import { WhatsAppIcon } from "./Icons";

type Props = {
  defaultService?: string;
  packages?: string[];
  defaultPackage?: string;
  defaultCity?: string;
  source: string;
  variant?: "full" | "callback" | "booking";
  title?: string;
  subtitle?: string;
};

type FieldErrors = Partial<Record<"name" | "phone" | "email" | "service" | "message", string>>;

export function EnquiryForm(props: Props) {
  return (
    <Suspense fallback={<FormInner {...props} />}>
      <WithParams {...props} />
    </Suspense>
  );
}

function WithParams(props: Props) {
  const sp = useSearchParams();
  const fromUrl = sp.get("package") || undefined;
  const city = sp.get("city") || undefined;
  return (
    <FormInner
      key={`${fromUrl}-${city}`}
      {...props}
      defaultPackage={fromUrl || props.defaultPackage}
      defaultCity={city}
    />
  );
}

function FormInner({
  defaultService,
  packages,
  defaultPackage,
  defaultCity,
  source,
  variant = "full",
  title,
  subtitle,
}: Props) {
  const [status, setStatus] = useState<"idle" | "sending" | "done" | "error">("idle");
  const [error, setError] = useState("");
  const [fieldErrors, setFieldErrors] = useState<FieldErrors>({});
  const [waUrl, setWaUrl] = useState("");
  const [slot, setSlot] = useState<string>("");
  const startedAt = useRef(Date.now());
  const errId = useId();

  useEffect(() => {
    startedAt.current = Date.now();
  }, []);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError("");
    setFieldErrors({});
    const fd = new FormData(e.currentTarget);
    const payload = {
      name: String(fd.get("name") || ""),
      phone: String(fd.get("phone") || ""),
      email: String(fd.get("email") || ""),
      service: String(fd.get("service") || defaultService || "General enquiry"),
      package: String(fd.get("package") || ""),
      city: String(fd.get("city") || ""),
      eventDate: String(fd.get("eventDate") || ""),
      message: String(fd.get("message") || ""),
      timeSlot: slot || undefined,
      company: String(fd.get("company") || ""),
      source,
      startedAt: startedAt.current,
    };

    const parsed = enquirySchema.safeParse(payload);
    if (!parsed.success) {
      const nextErrors: FieldErrors = {};
      for (const issue of parsed.error.issues) {
        const key = issue.path[0];
        if (
          (key === "name" ||
            key === "phone" ||
            key === "email" ||
            key === "service" ||
            key === "message") &&
          !nextErrors[key]
        ) {
          nextErrors[key] = issue.message;
        }
      }
      setFieldErrors(nextErrors);
      setError(parsed.error.issues[0]?.message ?? "Please review the highlighted fields.");
      setStatus("error");
      return;
    }

    setStatus("sending");
    try {
      const res = await fetch("/api/enquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const data = await res.json();
      if (!res.ok || !data.ok) throw new Error(data.error || "Something went wrong");
      setWaUrl(data.whatsapp);
      setStatus("done");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong");
      setStatus("error");
    }
  }

  if (status === "done") {
    return (
      <div className="card p-7 text-center md:p-9" aria-live="polite">
        <CheckCircle2 className="mx-auto h-12 w-12 text-emerald-500" />
        <h3 className="mt-4 text-2xl font-bold text-ink">Thanks, we have your enquiry</h3>
        <p className="mx-auto mt-2 max-w-sm text-muted">
          Send it on WhatsApp too and we will usually reply faster. Your details are already typed in.
        </p>
        <a
          href={waUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="btn mt-6 bg-[#25D366] text-white hover:brightness-95"
        >
          <WhatsAppIcon className="h-5 w-5" /> Send on WhatsApp
        </a>
      </div>
    );
  }

  const isBooking = variant === "booking";
  const isCallback = variant === "callback";

  return (
    <form onSubmit={onSubmit} noValidate className="card relative p-6 md:p-8">
      {(title || subtitle) && (
        <div className="mb-6">
          {title && <h3 className="text-2xl font-bold text-ink">{title}</h3>}
          {subtitle && <p className="mt-1.5 text-sm text-muted">{subtitle}</p>}
        </div>
      )}

      {/* Honeypot: hidden from people, bots fill it in. */}
      <div aria-hidden="true" className="absolute left-[-9999px] h-0 w-0 overflow-hidden">
        <label>
          Company
          <input name="company" tabIndex={-1} autoComplete="off" />
        </label>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <Field label={isBooking ? "Organiser / your name" : "Your name"} error={fieldErrors.name}>
          <input
            name="name"
            required
            minLength={2}
            maxLength={80}
            autoComplete="name"
            aria-invalid={Boolean(fieldErrors.name)}
            className="input"
            placeholder="Full name"
          />
        </Field>
        <Field label="Mobile number" error={fieldErrors.phone}>
          <div className="flex">
            <span className="grid place-items-center rounded-l-[0.625rem] border border-r-0 border-line bg-surface px-3 text-sm text-muted">
              +91
            </span>
            <input
              name="phone"
              required
              inputMode="numeric"
              maxLength={12}
              autoComplete="tel-national"
              aria-invalid={Boolean(fieldErrors.phone)}
              className="input !rounded-l-none"
              placeholder="98765 43210"
            />
          </div>
        </Field>

        {!isCallback && (
          <Field label="Email (optional)" error={fieldErrors.email}>
            <input
              name="email"
              type="email"
              maxLength={120}
              autoComplete="email"
              aria-invalid={Boolean(fieldErrors.email)}
              className="input"
              placeholder="you@example.com"
            />
          </Field>
        )}

        <Field label="Service" error={fieldErrors.service}>
          <select
            name="service"
            defaultValue={defaultService || ""}
            required
            aria-invalid={Boolean(fieldErrors.service)}
            className="input"
          >
            <option value="" disabled>
              Choose a service
            </option>
            {services.map((s) => (
              <option key={s.slug} value={s.name}>
                {s.name}
              </option>
            ))}
            <option value="Something else">Something else</option>
          </select>
        </Field>

        {packages && packages.length > 0 && (
          <Field label="Package">
            <select
              name="package"
              defaultValue={(defaultPackage && packages.find((p) => p.startsWith(defaultPackage))) || ""}
              className="input"
            >
              <option value="">Not sure yet</option>
              {packages.map((p) => (
                <option key={p} value={p}>
                  {p}
                </option>
              ))}
            </select>
          </Field>
        )}

        {isBooking && (
          <>
            <Field label="City">
              <input name="city" maxLength={60} className="input" placeholder="Where is the event?" />
            </Field>
            <Field label="Event date">
              <input name="eventDate" type="date" className="input" />
            </Field>
          </>
        )}

        {!isBooking && !isCallback && (
          <Field label="City (optional)">
            <input
              name="city"
              maxLength={60}
              defaultValue={defaultCity}
              className="input"
              placeholder="Your city"
            />
          </Field>
        )}
      </div>

      {isCallback && (
        <fieldset className="mt-4">
          <legend className="mb-2 text-sm font-medium text-ink">Best time to call</legend>
          <div className="flex flex-wrap gap-2">
            {["Morning", "Afternoon", "Evening"].map((t) => (
              <button
                type="button"
                key={t}
                onClick={() => setSlot(slot === t ? "" : t)}
                aria-pressed={slot === t}
                className={`rounded-full border px-4 py-2 text-sm font-medium transition ${
                  slot === t
                    ? "border-brand bg-brand text-white"
                    : "border-line text-ink hover:border-brand"
                }`}
              >
                {t}
              </button>
            ))}
          </div>
        </fieldset>
      )}

      <div className="mt-4">
        <Field
          label={isCallback ? "How can we help? (optional)" : "Tell us about your project"}
          error={fieldErrors.message}
        >
          <textarea
            name="message"
            rows={isCallback ? 3 : 4}
            maxLength={1500}
            aria-invalid={Boolean(fieldErrors.message)}
            className="input resize-y"
            placeholder={
              isBooking
                ? "Event type, expected crowd, budget range..."
                : "What do you need, any reference sites, your budget..."
            }
          />
        </Field>
      </div>

      {status === "error" && (
        <p
          id={errId}
          role="alert"
          aria-live="polite"
          className="mt-4 rounded-xl bg-red-500/10 px-4 py-3 text-sm text-red-600 dark:text-red-400"
        >
          {error}
        </p>
      )}

      <button
        type="submit"
        disabled={status === "sending"}
        className="btn btn-primary mt-6 w-full disabled:opacity-70"
      >
        {status === "sending" ? <Loader2 className="h-4 w-4 animate-spin" /> : <Send className="h-4 w-4" />}
        {isCallback ? "Request a callback" : isBooking ? "Send booking request" : "Send enquiry"}
      </button>
      <p className="mt-3 text-center text-xs text-muted">
        We use your details only to reply to this enquiry. See our{" "}
        <a href="/privacy-policy" className="underline">
          privacy policy
        </a>
        .
      </p>
    </form>
  );
}

function Field({
  label,
  error,
  children,
}: {
  label: string;
  error?: string;
  children: React.ReactNode;
}) {
  return (
    <label className="block">
      <span className="mb-1.5 block text-sm font-medium text-ink">{label}</span>
      {children}
      {error && <span className="mt-1 block text-xs text-red-600 dark:text-red-400">{error}</span>}
    </label>
  );
}
