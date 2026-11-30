import localFont from "next/font/local";

export const fontDisplay = localFont({
  src: [
    { path: "../assets/fonts/merriweather-latin.woff2", weight: "300 900", style: "normal" },
    { path: "../assets/fonts/merriweather-latin-italic.woff2", weight: "300 900", style: "italic" },
  ],
  variable: "--font-display",
  display: "swap",
});

export const fontSans = localFont({
  src: [
    { path: "../assets/fonts/plus-jakarta-sans-latin.woff2", weight: "200 800", style: "normal" },
    { path: "../assets/fonts/plus-jakarta-sans-latin-italic.woff2", weight: "200 800", style: "italic" },
  ],
  variable: "--font-body",
  display: "swap",
});

export const fontMono = localFont({
  src: [{ path: "../assets/fonts/jetbrains-mono-latin.woff2", weight: "100 800", style: "normal" }],
  variable: "--font-code",
  display: "swap",
});

// Hindi (Devanagari) glyphs. Listed after the Latin fonts in every stack, so
// English keeps its look and Hindi characters fall through to this face.
export const fontDeva = localFont({
  src: [{ path: "../assets/fonts/noto-sans-devanagari.woff2", weight: "100 900", style: "normal" }],
  variable: "--font-deva",
  display: "swap",
});
