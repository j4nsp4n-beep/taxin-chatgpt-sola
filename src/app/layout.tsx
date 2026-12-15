import type { Metadata } from "next";
import "./globals.css";
import { GoogleAnalytics } from "@/components/GoogleAnalytics";

const SITE_URL = "https://aisistemi.si";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "AI Sistemi | AI sistem, ki pozna vaše podjetje",
    template: "%s | AI Sistemi",
  },
  description:
    "Za podjetja gradimo AI delovna okolja. Že obstoječe procese, podatke, kontekst in orodja povežemo v AI sistem, ki natančno pozna vaše podjetje. Vaš sistem nadgradimo, ne prepišemo.",
  applicationName: "AI Sistemi",
  other: {
    // ChatGPT Business Hub ownership verification (OpenAI). Keep while the profile is managed.
    "business-profile-verification": "IXMNLcaPRKXOTjwkN7Pv5NpEOq9GLIw6bfVoIV2wquI",
  },
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    siteName: "AI Sistemi",
    title: "AI Sistemi | AI sistem, ki pozna vaše podjetje",
    description:
      "Za podjetja gradimo AI delovna okolja. Že obstoječe procese, podatke, kontekst in orodja povežemo v AI sistem, ki natančno pozna vaše podjetje. Vaš sistem nadgradimo, ne prepišemo.",
    locale: "sl_SI",
    url: SITE_URL,
    images: [
      {
        url: "/brand/aisistemi-wordmark.png",
        width: 1265,
        height: 281,
        alt: "AI Sistemi",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "AI Sistemi | AI sistem, ki pozna vaše podjetje",
    description:
      "Že obstoječe procese, podatke, kontekst in orodja povežemo v AI sistem, ki natančno pozna vaše podjetje. Vaš sistem nadgradimo, ne prepišemo.",
    images: ["/brand/aisistemi-wordmark.png"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-snippet": -1,
      "max-image-preview": "large",
      "max-video-preview": -1,
    },
  },
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "16x16", type: "image/x-icon" },
      { url: "/favicon-32x32.png", sizes: "32x32", type: "image/png" },
      { url: "/favicon-48x48.png", sizes: "48x48", type: "image/png" },
      { url: "/android-chrome-192x192.png", sizes: "192x192", type: "image/png" },
      { url: "/android-chrome-512x512.png", sizes: "512x512", type: "image/png" },
      { url: "/icon.svg", type: "image/svg+xml" },
    ],
    apple: [
      { url: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" },
    ],
  },
};

const PERSON_ID = `${SITE_URL}/#jan-span`;
const ORG_ID = `${SITE_URL}/#organization`;
const WEBSITE_ID = `${SITE_URL}/#website`;

const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  "@id": PERSON_ID,
  name: "Jan Špan",
  jobTitle: "Ustanovitelj AI Sistemi",
  worksFor: { "@id": ORG_ID },
  url: `${SITE_URL}/o-nas`,
  image: `${SITE_URL}/brand/jan-span.jpg`,
  sameAs: ["https://www.linkedin.com/in/jan-span/"],
  knowsAbout: [
    "Kontekstna plast AI",
    "Uvedba AI v podjetje",
    "Lokalni AI modeli",
    "EU AI Act člen 4",
    "RAG za podjetja",
    "Standardizacija poslovnih procesov z AI",
  ],
};

const organizationJsonLd = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  "@id": ORG_ID,
  name: "AI Sistemi",
  url: SITE_URL,
  logo: {
    "@type": "ImageObject",
    url: `${SITE_URL}/brand/aisistemi-wordmark.png`,
    width: 1200,
    height: 630,
  },
  image: `${SITE_URL}/brand/aisistemi-wordmark.png`,
  description:
    "Za podjetja gradimo AI delovna okolja: že obstoječe procese, podatke, kontekst in orodja povežemo v AI sistem, ki natančno pozna vaše podjetje. Vaš sistem nadgradimo, ne prepišemo.",
  telephone: "+386 40 686 940",
  email: "jan@aisistemi.si",
  address: {
    "@type": "PostalAddress",
    addressCountry: "SI",
    addressRegion: "Slovenija",
  },
  areaServed: [
    { "@type": "Country", name: "Slovenija" },
    { "@type": "City", name: "Ljubljana" },
    { "@type": "City", name: "Maribor" },
    { "@type": "City", name: "Celje" },
    { "@type": "City", name: "Kranj" },
    { "@type": "City", name: "Koper" },
  ],
  serviceType: "AI integracija in poslovna standardizacija procesov",
  inLanguage: "sl-SI",
  knowsAbout: [
    "Kontekstna plast AI",
    "Uvedba umetne inteligence v podjetje",
    "Lokalni AI modeli za regulirana podjetja",
    "EU AI Act člen 4 in AI pismenost",
    "RAG sistemi za podjetja",
    "Standardizacija poslovnih procesov",
    "AI za slovenska podjetja",
    "Pregled procesa pred uvedbo AI",
    "AI agentske platforme",
    "Procesna avtomatizacija z AI",
  ],
  hasOfferCatalog: {
    "@type": "OfferCatalog",
    name: "Storitve AI Sistemi",
    itemListElement: [
      {
        "@type": "Offer",
        price: "0",
        priceCurrency: "EUR",
        itemOffered: {
          "@type": "Service",
          name: "Ocena procesa",
          description:
            "Samopostrežna predhodna ocena enega ponavljajočega se procesa: pogostost, človeški pregled in posledice napake.",
          url: `${SITE_URL}/ocena-procesa`,
        },
      },
      {
        "@type": "Offer",
        price: "0",
        priceCurrency: "EUR",
        itemOffered: {
          "@type": "Service",
          name: "Pregled procesa",
          description:
            "Brezplačen 30-minutni človeški pregled enega konkretnega procesa, ki pokaže, ali je AI smiseln naslednji korak.",
          url: `${SITE_URL}/pregled-procesa`,
        },
      },
      {
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: "AI sistem za direktorja",
          description:
            "Zasebna operativna plast za lastnika in direktorja, ki poveže mail, koledar, dokumente, CRM in projekte.",
          url: `${SITE_URL}/ai-sistem-za-direktorja`,
        },
      },
    ],
  },
  founder: { "@id": PERSON_ID },
  sameAs: [
    "https://www.linkedin.com/in/jan-span/",
    "https://www.google.com/maps?cid=7633321289363677384",
  ],
};

const websiteJsonLd = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  "@id": WEBSITE_ID,
  name: "AI Sistemi",
  url: SITE_URL,
  inLanguage: "sl-SI",
  publisher: { "@id": ORG_ID },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="sl" className="scroll-smooth">
      <body className="bg-white text-slate-900 antialiased">
        {children}
        <GoogleAnalytics />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationJsonLd) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteJsonLd) }}
        />
      </body>
    </html>
  );
}
