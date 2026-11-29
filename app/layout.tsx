import type { Metadata, Viewport } from "next";
import { IBM_Plex_Mono, Schibsted_Grotesk } from "next/font/google";
import "../design-system/atlas-v1/tokens.css";
import "./globals.css";

/* Free, open-licensed (OFL) and self-hosted at build time by next/font. */
const sans = Schibsted_Grotesk({
  subsets: ["latin", "latin-ext"],
  variable: "--font-sans",
  display: "swap",
});
const mono = IBM_Plex_Mono({
  subsets: ["latin", "latin-ext"],
  weight: ["400", "500"],
  variable: "--font-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Relevo Studio — Sistemas que trabajan para tu equipo",
  description:
    "Co-construimos contigo los sistemas que trabajan para tu equipo: conectamos lo que ya tienes, construimos lo que falta y ponemos IA donde suma.",
  // Local prototype: keep out of indexes until a deployment is approved.
  robots: { index: false, follow: false },
};

export const viewport: Viewport = {
  themeColor: "#F3F2EB",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="es"
      data-theme="atlas-preview"
      className={`${sans.variable} ${mono.variable}`}
      // Browser extensions inject attributes on <html> before hydration.
      suppressHydrationWarning
    >
      <body>
        <a className="skip-link" href="#contenido">
          Saltar al contenido
        </a>
        {children}
      </body>
    </html>
  );
}
