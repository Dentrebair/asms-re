import type { Metadata } from "next";
import { Cormorant_Garamond, Jost } from "next/font/google";
import { SITE_URL } from "@/lib/site";
import "./globals.css"; // first: declares the cascade-layer order Astryx relies on
import { SiteTheme } from "./astryx/themes";

// Maison type: Cormorant Garamond for display, Jost for text and labels.
const display = Cormorant_Garamond({ variable: "--font-heading-face", subsets: ["latin"], weight: ["400", "500", "600"], style: ["normal", "italic"], display: "swap" });
const sans = Jost({ variable: "--font-body-face", subsets: ["latin"], weight: ["300", "400", "500"], display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: "ASMS‑ROUNAQH | Property, construction products and services in Chennai",
  description: "Plots and homes in and around Chennai, specified construction products and engineering services from one accountable team.",
  alternates: { canonical: "/" },
  icons: { icon: "/icon.png", apple: "/apple-icon.png" },
  openGraph: { siteName: "ASMS‑ROUNAQH", locale: "en_IN", type: "website", images: [{ url: "/hero-chennai-omr.webp" }] },
};

const SPECULATION_RULES = {"prefetch":[{"where":{"and":[{"href_matches":"/*"},{"not":{"href_matches":"/admin"}},{"not":{"href_matches":"/admin/*"}},{"not":{"selector_matches":"[target=_blank], [download], [href$='.pdf']"}}]},"eagerness":"moderate"}]};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    // The font variables sit on <html> so the theme tokens can read them. data-theme and
    // data-astryx-theme are set here too, so the server HTML is themed before React loads.
    <html lang="en" className={`${display.variable} ${sans.variable}`} data-theme="light" data-astryx-theme="asms">
      <head>
        {/* Marks that scripts run, so script-only controls can hide without it. */}
        <script dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add('js')" }} />
        {/* Speculation rules: fetch a page while the visitor hovers or presses its link, so it opens
            instantly. Prefetch only, never prerender: a prerendered property page would run its
            3-second view counter for a page nobody looked at. Admin is excluded. */}
        <script type="speculationrules" dangerouslySetInnerHTML={{ __html: JSON.stringify(SPECULATION_RULES) }} />
      </head>
      <body><SiteTheme>{children}</SiteTheme></body>
    </html>
  );
}
