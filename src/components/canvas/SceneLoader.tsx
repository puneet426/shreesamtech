"use client";

import dynamic from "next/dynamic";
import { useEffect, useRef, useState } from "react";

const SceneCanvas = dynamic(() => import("./SceneCanvas"), {
  ssr: false,
  loading: () => <SceneStaticPoster />,
});

function SceneStaticPoster() {
  return (
    <div className="relative flex h-full w-full items-center justify-center rounded-xl border border-white/10 bg-[#0b132b]/80 p-6">
      <svg
        viewBox="0 0 240 200"
        className="h-44 w-52"
        fill="none"
        aria-hidden="true"
      >
        <polygon points="120,175 210,130 120,88 30,130" fill="#14328c" stroke="#5ab4fc" strokeWidth="2.5" strokeLinejoin="round" />
        <polygon points="62,118 118,90 118,40 62,68" fill="#1c56f1" stroke="#fff7eb" strokeWidth="2.5" strokeLinejoin="round" />
        <polygon points="118,90 166,114 166,64 118,40" fill="#0e3dbb" stroke="#fff7eb" strokeWidth="2.5" strokeLinejoin="round" />
        <polygon points="62,68 118,40 166,64 110,92" fill="#5ab4fc" stroke="#fff7eb" strokeWidth="2.5" strokeLinejoin="round" />
        <rect x="44" y="78" width="44" height="10" rx="4" transform="rotate(-24 44 78)" fill="#f5a623" stroke="#071345" strokeWidth="2" />
      </svg>
    </div>
  );
}

interface SceneLoaderProps {
  activePillar?: number;
  onSelectPillar?: (index: number) => void;
}

export function SceneLoader({ activePillar = 0, onSelectPillar }: SceneLoaderProps) {
  const [compact, setCompact] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);
  // three.js is ~600 KB: only fetch it when the stage is about to scroll into view.
  const [near, setNear] = useState(false);
  const boxRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = boxRef.current;
    if (!el || near) return;
    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setNear(true);
          io.disconnect();
        }
      },
      { rootMargin: "300px 0px" }
    );
    io.observe(el);
    return () => io.disconnect();
  }, [near]);

  useEffect(() => {
    const check = () => setCompact(window.innerWidth < 768);
    check();
    window.addEventListener("resize", check, { passive: true });
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReducedMotion(mq.matches);
    const onMq = () => setReducedMotion(mq.matches);
    mq.addEventListener("change", onMq);
    return () => {
      window.removeEventListener("resize", check);
      mq.removeEventListener("change", onMq);
    };
  }, []);

  return (
    <div
      ref={boxRef}
      className="relative aspect-[4/3] w-full overflow-hidden rounded-xl border border-white/15 bg-gradient-to-br from-[#071345] via-[#0b1938] to-[#0f2454]"
      aria-label="Interactive 3D architectural web model preview"
    >
      {reducedMotion || !near ? (
        <SceneStaticPoster />
      ) : (
        <SceneCanvas
          compact={compact}
          activePillar={activePillar}
          onSelectPillar={onSelectPillar}
        />
      )}
      <div className="pointer-events-none absolute inset-x-4 bottom-3 flex items-center justify-between text-[11px] font-mono text-sky-200/80">
        <span>Interactive 3D stage</span>
        <span className="hidden sm:inline">Move pointer · Click prism</span>
      </div>
    </div>
  );
}
