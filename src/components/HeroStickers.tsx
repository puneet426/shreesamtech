"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import { HERO_STICKERS } from "@/lib/art";

function clamp(n: number, min: number, max: number) {
  return Math.max(min, Math.min(max, n));
}

export function HeroStickers() {
  const containerRef = useRef<HTMLDivElement>(null);
  const itemRefs = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const finePointer = window.matchMedia("(pointer: fine)").matches;
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!finePointer || reducedMotion) return;

    let visible = true;
    let pointerX = 0;
    let pointerY = 0;
    const current = HERO_STICKERS.map(() => ({ x: 0, y: 0 }));
    let rafId = 0;

    const tick = () => {
      if (!visible) {
        rafId = 0;
        return;
      }
      HERO_STICKERS.forEach((sticker, i) => {
        const el = itemRefs.current[i];
        if (!el) return;
        const targetX = pointerX * sticker.depth * 16;
        const targetY = pointerY * sticker.depth * 16;
        current[i].x += (targetX - current[i].x) * 0.08;
        current[i].y += (targetY - current[i].y) * 0.08;
        el.style.transform = `translate3d(${current[i].x.toFixed(2)}px, ${current[i].y.toFixed(2)}px, 0)`;
      });
      rafId = window.requestAnimationFrame(tick);
    };

    const startRaf = () => {
      if (!rafId && visible) {
        rafId = window.requestAnimationFrame(tick);
      }
    };

    const onPointerMove = (e: PointerEvent) => {
      if (!visible) return;
      const w = window.innerWidth || 1;
      const h = window.innerHeight || 1;
      pointerX = clamp((e.clientX / w - 0.5) * 2, -1, 1);
      pointerY = clamp((e.clientY / h - 0.5) * 2, -1, 1);
      startRaf();
    };

    const onPointerReset = () => {
      pointerX = 0;
      pointerY = 0;
      startRaf();
    };

    const observer = new IntersectionObserver(
      (entries) => {
        visible = entries[0]?.isIntersecting ?? false;
        if (!visible) {
          pointerX = 0;
          pointerY = 0;
        } else {
          startRaf();
        }
      },
      { threshold: 0.1 }
    );
    observer.observe(container);

    window.addEventListener("pointermove", onPointerMove, { passive: true });
    document.addEventListener("mouseleave", onPointerReset);
    startRaf();

    return () => {
      observer.disconnect();
      window.removeEventListener("pointermove", onPointerMove);
      document.removeEventListener("mouseleave", onPointerReset);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden select-none"
    >
      {HERO_STICKERS.map((sticker, index) => (
        <div
          key={sticker.id}
          ref={(el) => {
            itemRefs.current[index] = el;
          }}
          className={`absolute will-change-transform ${sticker.positionClass} ${sticker.sizeClass}`}
        >
          <Image
            src={sticker.src}
            alt={sticker.alt}
            width={sticker.width}
            height={sticker.height}
            priority={sticker.priority}
            sizes="(min-width: 1024px) 140px, 92px"
            className="h-auto w-full object-contain drop-shadow-sm"
          />
        </div>
      ))}
    </div>
  );
}
