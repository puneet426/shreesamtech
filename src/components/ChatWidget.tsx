"use client";

import Link from "next/link";
import { useEffect, useId, useMemo, useRef, useState } from "react";
import { ArrowRightUpIcon, CloseIcon, WhatsAppIcon } from "@/components/Icons";
import { useLang } from "@/components/LangProvider";
import { LogoMark } from "@/components/Logo";
import { STARTERS, fallbackWhatsApp, type KbEntry, type KbLink } from "@/lib/chatbot-kb";
import { bestAnswer, byId, search } from "@/lib/chatbot-match";

type Msg =
  | { role: "user"; text: string }
  | { role: "bot"; text: string; links?: KbLink[]; next?: string[]; fallback?: string };

/**
 * Help-desk chat. Answers come from a fixed, checked knowledge base (no AI and
 * no network), so replies are instant and never invent prices or promises.
 * Suggestions update with every keystroke.
 */
export function ChatWidget() {
  const { lang, t } = useLang();
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState("");
  const [msgs, setMsgs] = useState<Msg[]>([]);
  const listRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const btnRef = useRef<HTMLButtonElement>(null);
  const panelId = useId();

  const q = (e: KbEntry) => (lang === "hi" ? e.qHi : e.q);

  // Live suggestions while typing.
  const live = useMemo(
    () => (input.trim().length >= 2 ? search(input, { limit: 4, typing: true }).map((r) => r.e) : []),
    [input]
  );

  useEffect(() => {
    if (!open) return;
    inputRef.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        btnRef.current?.focus();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  useEffect(() => {
    listRef.current?.scrollTo({ top: listRef.current.scrollHeight, behavior: "smooth" });
  }, [msgs]);

  // Reply in Hindi when the site is in Hindi or the visitor typed in Devanagari.
  const wantsHindi = (text: string) => lang === "hi" || /[ऀ-ॿ]/.test(text);

  function reply(e: KbEntry, hindi: boolean): Msg {
    return { role: "bot", text: hindi ? e.aHi : e.a, links: e.links, next: e.next };
  }

  function ask(text: string, entry?: KbEntry) {
    const clean = text.trim();
    if (!clean) return;
    const hit = entry ?? bestAnswer(clean);
    const hindi = wantsHindi(clean);
    const bot: Msg = hit
      ? reply(hit, hindi)
      : {
          role: "bot",
          text: hindi
            ? "इसका तैयार जवाब अभी मेरे पास नहीं है। हमारी टीम WhatsApp पर जवाब दे सकती है, आमतौर पर उसी दिन।"
            : "I don't have a ready answer for that yet. Our team can answer it on WhatsApp, usually the same day.",
          fallback: fallbackWhatsApp(clean),
          next: ["contact", "what-services"],
        };
    setMsgs((m) => [...m, { role: "user", text: clean }, bot]);
    setInput("");
  }

  const chip =
    "rounded-full border border-line bg-card px-3 py-1.5 text-left text-[0.8rem] font-medium text-ink transition hover:border-brand hover:text-brand";

  return (
    <>
      <button
        ref={btnRef}
        type="button"
        aria-expanded={open}
        aria-controls={panelId}
        onClick={() => setOpen((v) => !v)}
        aria-label={open ? t("Close help desk", "हेल्प डेस्क बंद करें") : t("Ask us a question", "हमसे सवाल पूछें")}
        className={`fixed bottom-[calc(4.75rem+env(safe-area-inset-bottom))] right-4 z-40 inline-flex size-12 items-center justify-center gap-2 rounded-full border border-[#071345]/15 bg-white text-sm font-semibold text-[#071345] shadow-md transition hover:border-brand sm:bottom-[5.75rem] sm:right-6 sm:w-auto sm:pl-2 sm:pr-4 print:hidden ${open ? "max-sm:hidden" : ""}`}
      >
        {open ? (
          <CloseIcon className="size-5 sm:ml-2 sm:size-4" />
        ) : (
          <BotMark />
        )}
        <span className="hidden sm:inline" aria-hidden="true">{open ? t("Close", "बंद करें") : t("Ask us", "पूछिए")}</span>
      </button>

      {open && (
        <section
          id={panelId}
          role="dialog"
          aria-label={t("Shreesam help desk", "श्रीसम हेल्प डेस्क")}
          className="fixed inset-x-0 bottom-0 z-[60] flex h-[min(88dvh,680px)] flex-col overflow-hidden rounded-t-2xl border border-line bg-popover pb-[env(safe-area-inset-bottom)] shadow-xl sm:inset-x-auto sm:bottom-[9.5rem] sm:right-6 sm:h-[min(560px,calc(100dvh-14.5rem))] sm:w-[min(390px,calc(100vw-1.5rem))] sm:rounded-2xl sm:pb-0"
        >
          <header className="flex items-center justify-between gap-3 border-b border-line bg-bg-alt px-4 py-3">
            <span className="grid size-10 shrink-0 place-items-center rounded-full border border-line bg-white">
              <BotMark />
            </span>
            <div className="min-w-0 flex-1">
              <p className="font-semibold text-ink">{t("Shreesam help desk", "श्रीसम हेल्प डेस्क")}</p>
              <p className="text-xs text-muted">
                {t("Instant answers on prices, packages and process", "कीमत, पैकेज और प्रक्रिया पर तुरंत जवाब")}
              </p>
            </div>
            <a
              href={fallbackWhatsApp(t("I'd like to talk to someone.", "मैं किसी से बात करना चाहता हूं।"))}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-full bg-[#25D366] px-3 py-1.5 text-xs font-semibold text-white"
            >
              <WhatsAppIcon className="h-3.5 w-3.5" /> {t("Human", "इंसान से")}
            </a>
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label={t("Close help desk", "हेल्प डेस्क बंद करें")}
              className="-mr-1 grid size-10 shrink-0 place-items-center rounded-full text-muted hover:bg-surface-2 hover:text-ink sm:hidden"
            >
              <CloseIcon className="size-5" />
            </button>
          </header>

          <div ref={listRef} className="flex-1 space-y-3 overflow-y-auto px-4 py-4" aria-live="polite">
            <Bubble role="bot">
              {t(
                "Hi! Ask me anything about our websites and software: prices, timelines, payments, hosting, or our past work.",
                "नमस्ते! हमारी वेबसाइट और सॉफ्टवेयर के बारे में कुछ भी पूछिए: कीमत, समय, पेमेंट, होस्टिंग या हमारा पुराना काम।"
              )}
            </Bubble>
            {msgs.length === 0 && (
              <div className="flex flex-wrap gap-2">
                {STARTERS.map((id) => {
                  const e = byId(id);
                  return e ? (
                    <button key={id} type="button" className={chip} onClick={() => ask(q(e), e)}>
                      {q(e)}
                    </button>
                  ) : null;
                })}
              </div>
            )}

            {msgs.map((m, i) =>
              m.role === "user" ? (
                <Bubble key={i} role="user">
                  {m.text}
                </Bubble>
              ) : (
                <div key={i} className="space-y-2">
                  <Bubble role="bot">{m.text}</Bubble>
                  {(m.links?.length || m.fallback) && (
                    <div className="flex flex-wrap gap-2 pl-1">
                      {m.fallback && (
                        <a
                          href={m.fallback}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 rounded-full bg-[#25D366] px-3 py-1.5 text-[0.8rem] font-semibold text-white"
                        >
                          <WhatsAppIcon className="h-3.5 w-3.5" /> {t("Ask on WhatsApp", "WhatsApp पर पूछें")}
                        </a>
                      )}
                      {m.links?.map((l) => {
                        const ext = l.href.startsWith("http");
                        const label = lang === "hi" ? l.labelHi : l.label;
                        const cls =
                          "inline-flex items-center gap-1 rounded-full bg-brand/10 px-3 py-1.5 text-[0.8rem] font-semibold text-brand hover:bg-brand/20";
                        return ext ? (
                          <a key={l.href} href={l.href} target="_blank" rel="noopener noreferrer" className={cls}>
                            {label} <ArrowRightUpIcon className="size-3" />
                          </a>
                        ) : (
                          <Link key={l.href} href={l.href} className={cls} onClick={() => setOpen(false)}>
                            {label} <ArrowRightUpIcon className="size-3" />
                          </Link>
                        );
                      })}
                    </div>
                  )}
                  {i === msgs.length - 1 && m.next?.length ? (
                    <div className="flex flex-wrap gap-2 pt-1">
                      {m.next.map((id) => {
                        const e = byId(id);
                        return e ? (
                          <button key={id} type="button" className={chip} onClick={() => ask(q(e), e)}>
                            {q(e)}
                          </button>
                        ) : null;
                      })}
                    </div>
                  ) : null}
                </div>
              )
            )}
          </div>

          <form
            onSubmit={(e) => {
              e.preventDefault();
              ask(input);
            }}
            className="relative border-t border-line bg-bg p-3"
          >
            {live.length > 0 && (
              <ul
                role="listbox"
                aria-label={t("Suggested questions", "सुझाए गए सवाल")}
                className="absolute inset-x-3 bottom-full mb-2 overflow-hidden rounded-xl border border-line bg-popover shadow-md"
              >
                {live.map((e) => (
                  <li key={e.id}>
                    <button
                      type="button"
                      role="option"
                      aria-selected={false}
                      onClick={() => ask(q(e), e)}
                      className="block w-full px-3 py-2 text-left text-sm text-ink hover:bg-surface-2"
                    >
                      {q(e)}
                    </button>
                  </li>
                ))}
              </ul>
            )}
            <div className="flex items-center gap-2">
              <label htmlFor={`${panelId}-input`} className="sr-only">
                {t("Type your question", "अपना सवाल लिखें")}
              </label>
              <input
                id={`${panelId}-input`}
                ref={inputRef}
                value={input}
                onChange={(e) => setInput(e.target.value)}
                autoComplete="off"
                placeholder={t("e.g. portfolio price, GST, how long…", "जैसे: पोर्टफोलियो कीमत, GST, कितने दिन…")}
                className="h-11 min-w-0 flex-1 rounded-full border border-line bg-card px-4 text-base text-ink sm:text-sm outline-none placeholder:text-faint focus:border-brand"
              />
              <button
                type="submit"
                disabled={!input.trim()}
                className="h-11 rounded-full bg-brand px-4 text-sm font-semibold text-white transition hover:bg-brand-strong disabled:opacity-40"
              >
                {t("Send", "भेजें")}
              </button>
            </div>
          </form>
        </section>
      )}
    </>
  );
}

function Bubble({ role, children }: { role: "user" | "bot"; children: React.ReactNode }) {
  return (
    <p
      className={`max-w-[88%] whitespace-pre-line rounded-2xl px-3.5 py-2.5 text-sm leading-relaxed ${
        role === "user" ? "ml-auto rounded-br-md bg-brand text-white" : "rounded-bl-md bg-surface-2 text-ink"
      }`}
    >
      {children}
    </p>
  );
}

/** The Shreesam S with a small "AI" tag: the help desk's avatar. */
function BotMark() {
  return (
    <span className="relative inline-grid size-8 shrink-0 place-items-center" aria-hidden="true">
      <LogoMark className="size-7" />
      <span className="absolute -right-1.5 -top-1 rounded-full border-2 border-white bg-[#F5A623] px-1 font-mono text-[8px] font-bold leading-[11px] text-[#071345]">
        AI
      </span>
    </span>
  );
}
