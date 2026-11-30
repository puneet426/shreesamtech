import Link from "next/link";

interface LogoProps {
  className?: string;
  showWordmark?: boolean;
  tone?: "default" | "light";
}

export function LogoMark({ className = "h-8 w-8" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 64 64"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <defs>
        <linearGradient id="shreesam-ribbon-top" x1="10" y1="6" x2="54" y2="30" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#6DC4FF" />
          <stop offset="55%" stopColor="#1C56F1" />
          <stop offset="100%" stopColor="#0E3DBB" />
        </linearGradient>
        <linearGradient id="shreesam-ribbon-mid" x1="12" y1="22" x2="52" y2="42" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#1444D0" />
          <stop offset="100%" stopColor="#071345" />
        </linearGradient>
        <linearGradient id="shreesam-ribbon-bot" x1="10" y1="36" x2="54" y2="58" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#0E3DBB" />
          <stop offset="55%" stopColor="#1C56F1" />
          <stop offset="100%" stopColor="#5AB4FC" />
        </linearGradient>
      </defs>

      {/* Top faceted S ribbon */}
      <path
        d="M17 12.5C21.5 7 31 6 41 8.5L51.5 14C46.5 19.5 39 21 29.5 19L19 16.8L17 12.5Z"
        fill="url(#shreesam-ribbon-top)"
        stroke="#071345"
        strokeWidth="2.5"
        strokeLinejoin="round"
      />
      {/* Left upper fold */}
      <path
        d="M12 22.5C12 17 14 14 17.5 12.2L29.5 19L23 28.5L13 26.5C12.3 25.3 12 24 12 22.5Z"
        fill="#5AB4FC"
        stroke="#071345"
        strokeWidth="2.5"
        strokeLinejoin="round"
      />
      {/* Diagonal central spine */}
      <path
        d="M13 26.5L47.5 34.8C50.5 35.6 52 37.8 52 41.2L34.5 36.8L15.5 31.8C13.8 30.8 13 28.8 13 26.5Z"
        fill="url(#shreesam-ribbon-mid)"
        stroke="#071345"
        strokeWidth="2.5"
        strokeLinejoin="round"
      />
      {/* Right lower fold */}
      <path
        d="M52 41.2C52 46.8 50 49.8 46.5 51.6L34.5 44.8L41 35.2L51 37.5C51.7 38.6 52 39.8 52 41.2Z"
        fill="#F5A623"
        stroke="#071345"
        strokeWidth="2.5"
        strokeLinejoin="round"
      />
      {/* Bottom faceted S ribbon */}
      <path
        d="M47 51.5C42.5 57 33 58 23 55.5L12.5 50C17.5 44.5 25 43 34.5 45L45 47.2L47 51.5Z"
        fill="url(#shreesam-ribbon-bot)"
        stroke="#071345"
        strokeWidth="2.5"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function Logo({ className = "", showWordmark = true, tone = "default" }: LogoProps) {
  const titleCls =
    tone === "light"
      ? "text-white"
      : "text-foreground";
  const subCls =
    tone === "light"
      ? "text-sky-200/80"
      : "text-muted-foreground";

  return (
    <Link
      href="/"
      className={`group inline-flex items-center gap-2.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring rounded-md ${className}`}
      aria-label="Shreesam home"
    >
      <LogoMark className="h-8 w-8 shrink-0 transition-transform duration-200 group-hover:scale-105" />
      {showWordmark && (
        <span className="flex flex-col leading-none">
          <span className={`font-sans text-[15px] font-bold tracking-tight ${titleCls}`}>
            SHREESAM
          </span>
          <span className={`mt-0.5 font-mono text-[9px] font-medium uppercase tracking-[0.24em] ${subCls}`}>
            Technology
          </span>
        </span>
      )}
    </Link>
  );
}
