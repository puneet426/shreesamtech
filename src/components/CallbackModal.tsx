"use client";

import Image from "next/image";
import { createContext, useCallback, useContext, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { CloseIcon } from "@/components/Icons";
import { EDITORIAL_BANNERS } from "@/lib/art";
import { EnquiryForm } from "./EnquiryForm";

const Ctx = createContext<(source?: string) => void>(() => {});
export const useCallback_ = () => useContext(Ctx);

// One callback popup for the whole site. Any button can open it with useCallbackModal().
export function CallbackProvider({ children }: { children: React.ReactNode }) {
  const [source, setSource] = useState<string | null>(null);
  const panel = useRef<HTMLDivElement>(null);
  const lastFocus = useRef<HTMLElement | null>(null);

  const open = useCallback((s = "popup-callback") => {
    lastFocus.current = document.activeElement as HTMLElement;
    setSource(s);
  }, []);

  const close = () => {
    setSource(null);
    lastFocus.current?.focus();
  };

  useEffect(() => {
    if (!source) return;
    document.body.style.overflow = "hidden";
    const t = setTimeout(() => panel.current?.querySelector<HTMLElement>("input")?.focus(), 60);
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
    };
    window.addEventListener("keydown", onKey);
    return () => {
      clearTimeout(t);
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [source]);

  return (
    <Ctx.Provider value={open}>
      {children}
      <AnimatePresence>
        {source && (
          <motion.div
            className="fixed inset-0 z-[70] grid place-items-end bg-black/60 backdrop-blur-xs sm:place-items-center sm:p-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onMouseDown={(e) => {
              if (e.target === e.currentTarget) close();
            }}
          >
            <motion.div
              ref={panel}
              role="dialog"
              aria-modal="true"
              aria-labelledby="callback-title"
              initial={{ y: 36, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: 36, opacity: 0 }}
              transition={{ type: "spring", damping: 26, stiffness: 320 }}
              className="relative max-h-[92dvh] w-full max-w-[520px] overflow-y-auto rounded-t-2xl border border-line bg-card sm:rounded-2xl"
            >
              <div className="relative h-32 w-full overflow-hidden border-b border-line bg-[#d7eeff]">
                <Image
                  src={EDITORIAL_BANNERS.promo}
                  alt="Shreesam project blueprint illustration"
                  fill
                  sizes="520px"
                  className="object-cover object-right"
                />
                <button
                  type="button"
                  onClick={close}
                  aria-label="Close"
                  className="absolute right-3 top-3 grid h-9 w-9 place-items-center rounded-full bg-black/75 text-white transition hover:bg-black"
                >
                  <CloseIcon className="size-4" />
                </button>
              </div>
              <div className="[&_form]:!rounded-none [&_form]:!border-0 [&>div>div]:!border-0">
                <span id="callback-title" className="sr-only">
                  Let&apos;s talk about your project
                </span>
                <EnquiryForm
                  variant="callback"
                  source={source}
                  title="Let's talk about your project"
                  subtitle="Leave your number and pick a time. Someone from our team will call you."
                />
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </Ctx.Provider>
  );
}

export const useCallbackModal = useCallback_;

export function CallbackButton({
  children,
  className,
  source,
}: {
  children: React.ReactNode;
  className?: string;
  source?: string;
}) {
  const open = useCallbackModal();
  return (
    <button type="button" onClick={() => open(source)} className={className}>
      {children}
    </button>
  );
}
