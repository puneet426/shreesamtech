"use client";

import { useEffect, useState } from "react";
import { MoonIcon, SunIcon, SystemModeIcon } from "@/components/Icons";

export type ThemePreference = "system" | "dark" | "light";

export function applyThemePreference(pref: ThemePreference) {
  const root = document.documentElement;
  const resolveDark =
    pref === "dark" ||
    (pref === "system" && window.matchMedia("(prefers-color-scheme: dark)").matches);
  root.classList.toggle("dark", resolveDark);
  try {
    localStorage.setItem("theme", pref);
  } catch {}
  window.dispatchEvent(new CustomEvent("shreesam-theme-change", { detail: pref }));
}

export function useThemePreference(): [ThemePreference, (next: ThemePreference) => void] {
  const [pref, setPref] = useState<ThemePreference>("system");

  useEffect(() => {
    const syncFromStorage = () => {
      try {
        const stored = localStorage.getItem("theme");
        if (stored === "dark" || stored === "light" || stored === "system") {
          setPref(stored);
        } else {
          setPref("system");
        }
      } catch {}
    };
    syncFromStorage();

    const onCustom = (e: Event) => {
      const custom = e as CustomEvent<ThemePreference>;
      if (custom.detail) setPref(custom.detail);
    };

    const mq = window.matchMedia("(prefers-color-scheme: dark)");
    const onMq = () => {
      try {
        if ((localStorage.getItem("theme") ?? "system") === "system") {
          document.documentElement.classList.toggle("dark", mq.matches);
        }
      } catch {}
    };

    window.addEventListener("shreesam-theme-change", onCustom);
    mq.addEventListener("change", onMq);
    return () => {
      window.removeEventListener("shreesam-theme-change", onCustom);
      mq.removeEventListener("change", onMq);
    };
  }, []);

  return [pref, applyThemePreference];
}

export function ThemeToggle() {
  const [, setPref] = useThemePreference();

  function toggle() {
    const isDark = document.documentElement.classList.contains("dark");
    setPref(isDark ? "light" : "dark");
  }

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label="Switch light or dark theme"
      className="grid h-9 w-9 place-items-center rounded-md border border-line bg-bg text-ink transition hover:bg-surface-2"
    >
      <SunIcon className="hidden size-4 dark:block" />
      <MoonIcon className="size-4 dark:hidden" />
    </button>
  );
}

export function ThemeSegmentedSwitch() {
  const [pref, setPref] = useThemePreference();

  const items: { id: ThemePreference; label: string; Icon: typeof SunIcon }[] = [
    { id: "system", label: "System", Icon: SystemModeIcon },
    { id: "dark", label: "Dark", Icon: MoonIcon },
    { id: "light", label: "Light", Icon: SunIcon },
  ];

  return (
    <div
      role="group"
      aria-label="Theme preference"
      className="inline-flex h-8 w-fit items-center rounded-md border border-line bg-card p-0.5 text-muted shadow-xs"
    >
      {items.map(({ id, label, Icon }) => {
        const active = pref === id;
        return (
          <button
            key={id}
            type="button"
            onClick={() => setPref(id)}
            aria-pressed={active}
            aria-label={label}
            title={label}
            className={`inline-flex h-7 w-7 items-center justify-center rounded-[5px] transition-colors ${
              active
                ? "bg-surface-2 text-ink shadow-xs"
                : "text-muted hover:text-ink"
            }`}
          >
            <Icon className="size-3.5" />
          </button>
        );
      })}
    </div>
  );
}

// Runs before paint so there is no flash of the wrong theme.
export const themeScript = `(function(){try{var t=localStorage.getItem('theme');var d=t==='dark'||((!t||t==='system')&&window.matchMedia('(prefers-color-scheme: dark)').matches);document.documentElement.classList.toggle('dark',d);}catch(e){}})();`;
