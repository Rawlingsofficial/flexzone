import localFont from "next/font/local";

// Self-hosted (not next/font/google): this network can't reach
// fonts.gstatic.com, so weights are vendored from @fontsource into
// /fonts and loaded locally. Same zero-layout-shift behavior. Shared
// between the (site) and admin root layouts (Next requires two root
// layouts here since admin has different chrome — no public Header/Footer).
export const oswald = localFont({
  variable: "--font-oswald",
  display: "swap",
  src: [
    { path: "../fonts/oswald-500.woff2", weight: "500", style: "normal" },
    { path: "../fonts/oswald-600.woff2", weight: "600", style: "normal" },
    { path: "../fonts/oswald-700.woff2", weight: "700", style: "normal" },
  ],
});

export const inter = localFont({
  variable: "--font-inter",
  display: "swap",
  src: [
    { path: "../fonts/inter-400.woff2", weight: "400", style: "normal" },
    { path: "../fonts/inter-500.woff2", weight: "500", style: "normal" },
    { path: "../fonts/inter-600.woff2", weight: "600", style: "normal" },
  ],
});
