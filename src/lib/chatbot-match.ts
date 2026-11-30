// Tiny offline matcher for the chatbot. No network, no AI: it scores every
// knowledge-base entry against the visitor's words and returns the best ones.
// Works for English, Hinglish and Hindi (Devanagari) input.

import { KB, type KbEntry } from "./chatbot-kb";

const STOP = new Set(
  "a an the is are am do does did i me my you your we our to of in on for and or it this that can could will would should how what when where which who why please tell about with have has get want need hai hain ka ki ke ko kya se me mujhe aap apka क्या है हैं का की के को से में मुझे आप आपका आपकी मेरा मेरी और या भी".split(
    " "
  )
);

export function normalize(s: string) {
  return s
    .toLowerCase()
    .replace(/[^\p{L}\p{N}\p{M}\s.+]/gu, " ")
    .replace(/\s+/g, " ")
    .trim();
}

const tokens = (s: string) => normalize(s).split(" ").filter((w) => w && !STOP.has(w));

type Indexed = { e: KbEntry; phrases: string[]; words: Set<string>; qWords: Set<string> };

const INDEX: Indexed[] = KB.map((e) => {
  const kws = e.keywords.map(normalize);
  return {
    e,
    phrases: kws.filter((k) => k.includes(" ")),
    words: new Set(kws.filter((k) => !k.includes(" "))),
    qWords: new Set([...tokens(e.q), ...tokens(e.qHi)]),
  };
});

function score(ix: Indexed, q: string, qTokens: string[], typing: boolean) {
  let s = 0;
  for (const p of ix.phrases) if (q.includes(p)) s += 2 + p.split(" ").length;
  qTokens.forEach((t, i) => {
    const last = typing && i === qTokens.length - 1;
    if (ix.words.has(t)) s += 3;
    else if (t.length >= 3) {
      // partial words: "pric" -> "price", "portfolios" -> "portfolio"
      for (const w of ix.words) {
        if (w.length >= 3 && (w.startsWith(t) || (t.startsWith(w) && t.length - w.length <= 3))) {
          s += last ? 2 : 1.5;
          break;
        }
      }
    }
    // question-text words only add when the keywords didn't already count them
    if (ix.qWords.has(t) && !ix.words.has(t)) s += 1;
  });
  return s;
}

/** Ranked matches. `typing` gives extra credit to a half-typed last word. */
export function search(input: string, { limit = 4, typing = false } = {}) {
  const q = normalize(input);
  const qTokens = tokens(input);
  if (!q) return [];
  return INDEX.map((ix) => ({ e: ix.e, s: score(ix, q, qTokens, typing) }))
    .filter((r) => r.s > 0)
    .sort((a, b) => b.s - a.s)
    .slice(0, limit);
}

/** The single best answer, or null when nothing is a confident match. */
export function bestAnswer(input: string) {
  const [top] = search(input, { limit: 1 });
  return top && top.s >= 2.5 ? top.e : null;
}

export function byId(id: string) {
  return KB.find((e) => e.id === id);
}
