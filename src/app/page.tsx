import type { Metadata } from "next";
import Script from "next/script";
import { readFileSync } from "node:fs";
import path from "node:path";

/*
 * Domača stran (december 2026), v slogu strani AI Sistemi OS.
 * Vir: business-hub-os/hub/ai-sistemi/offers/domaca-stran-2026-12/stran.src.html
 * Fragmente v src/app/_home/ zapiše `python3 build.py --prod` v tisti mapi. Tukaj jih ne urejaj ročno.
 */
const dir = path.join(process.cwd(), "src/app/_home");
const css = readFileSync(path.join(dir, "home.css"), "utf8");
const html = readFileSync(path.join(dir, "home.html"), "utf8");
const js = readFileSync(path.join(dir, "home.js"), "utf8");

const strip = (s: string) =>
  s.replace(/<[^>]+>/g, "").replace(/&nbsp;/g, " ").replace(/\s+/g, " ").trim();
const faq = [...html.matchAll(/<details><summary>(.*?)<\/summary><p>(.*?)<\/p><\/details>/g)].map(
  (m) => ({
    "@type": "Question",
    name: strip(m[1]),
    acceptedAnswer: { "@type": "Answer", text: strip(m[2]) },
  }),
);
const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  "@id": "https://aisistemi.si/#faq",
  inLanguage: "sl",
  mainEntity: faq,
};

const DESCRIPTION =
  "Povežemo vaše podatke, orodja, kontekst in procese v AI sistem, ki pripravi delo. Odločajo vaši ljudje. Začnemo z brezplačnim 30-minutnim pregledom enega procesa.";

export const metadata: Metadata = {
  title: { absolute: "AI Sistemi | AI sistem, ki pozna vaše podjetje" },
  description: DESCRIPTION,
  alternates: { canonical: "/" },
};

export default function Home() {
  return (
    <>
      <style dangerouslySetInnerHTML={{ __html: css }} />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />
      <div dangerouslySetInnerHTML={{ __html: html }} />
      <Script id="home-js" strategy="afterInteractive">
        {js}
      </Script>
    </>
  );
}
