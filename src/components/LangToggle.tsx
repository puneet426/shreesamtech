"use client";

import { useRouter } from "next/navigation";
import { useTransition } from "react";
import { useLang } from "@/components/LangProvider";
import { LANG_COOKIE, type Lang } from "@/lib/i18n";

/** English / हिन्दी switch. Stores the choice for a year and re-renders the page in place. */
export function LangToggle({ className = "" }: { className?: string }) {
  const { lang } = useLang();
  const router = useRouter();
  const [pending, start] = useTransition();

  const set = (next: Lang) => {
    if (next === lang) return;
    document.cookie = `${LANG_COOKIE}=${next}; path=/; max-age=31536000; samesite=lax`;
    document.documentElement.lang = next === "hi" ? "hi-IN" : "en-IN";
    start(() => router.refresh());
  };

  return (
    <div
      role="group"
      aria-label="Language / भाषा"
      className={`inline-flex h-10 items-center sm:h-9 rounded-md border border-line bg-bg p-0.5 text-[0.8rem] font-medium ${
        pending ? "opacity-60" : ""
      } ${className}`}
    >
      {(
        [
          ["en", "EN", "English"],
          ["hi", "हिन्दी", "Hindi"],
        ] as const
      ).map(([code, label, name]) => {
        const on = lang === code;
        return (
          <button
            key={code}
            type="button"
            lang={code}
            aria-pressed={on}
            aria-label={name}
            onClick={() => set(code)}
            className={`h-full rounded-[5px] px-2.5 transition-colors ${
              on ? "bg-ink text-bg" : "text-muted hover:text-ink"
            }`}
          >
            {label}
          </button>
        );
      })}
    </div>
  );
}
