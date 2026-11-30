// Two languages: English (default) and Hindi. The choice lives in the `lang`
// cookie so server-rendered pages come back in the right language.
// Usage: const t = makeT(lang); t("Our Services", "हमारी सेवाएं")

export type Lang = "en" | "hi";
export const LANG_COOKIE = "lang";

export function toLang(v: string | undefined | null): Lang {
  return v === "hi" ? "hi" : "en";
}

export type T = (en: string, hi: string) => string;

export function makeT(lang: Lang): T {
  return (en, hi) => (lang === "hi" ? hi : en);
}

/** Pick the Hindi field of a data object when it exists, else the English one. */
export function pick<O extends object, K extends keyof O & string>(o: O, key: K, lang: Lang): O[K] {
  if (lang === "hi") {
    const hi = (o as Record<string, unknown>)[`${key}Hi`];
    if (hi !== undefined && hi !== "") return hi as O[K];
  }
  return o[key];
}
