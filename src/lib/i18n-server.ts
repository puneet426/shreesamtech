import "server-only";
import { cookies } from "next/headers";
import { LANG_COOKIE, makeT, toLang, type Lang } from "./i18n";

export async function getLang(): Promise<Lang> {
  return toLang((await cookies()).get(LANG_COOKIE)?.value);
}

export async function getT() {
  const lang = await getLang();
  return { lang, t: makeT(lang) };
}
