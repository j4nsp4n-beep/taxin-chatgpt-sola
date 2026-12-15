import type { Metadata } from "next";
import Link from "next/link";
import { Navbar } from "@/components/navbar";

const SITE_URL = "https://aisistemi.si";
const PAGE_URL = `${SITE_URL}/o-nas`;
const GBP_URL = "https://www.google.com/maps?cid=7633321289363677384";
const LINKEDIN_URL = "https://www.linkedin.com/in/jan-span/";
const description =
  "AI Sistemi je delo Jana Špana. Podjetjem povežemo procese, podatke, kontekst in orodja v AI sistem, ki pozna podjetje. Delamo po vsej Sloveniji.";

export const metadata: Metadata = {
  title: "O nas: Jan Špan in AI Sistemi",
  description,
  alternates: { canonical: PAGE_URL },
  openGraph: {
    title: "O nas: Jan Špan in AI Sistemi",
    description,
    url: PAGE_URL,
    type: "profile",
    images: [
      {
        url: "/brand/jan-span.jpg",
        width: 1254,
        height: 1254,
        alt: "Jan Špan, AI Sistemi",
      },
    ],
  },
};

const layers = [
  {
    title: "Procesi",
    text: "Kako delo danes dejansko teče, kje se zatika in kje je potreben človeški pregled.",
  },
  {
    title: "Podatki",
    text: "Kje živijo dokumenti, evidence in sistemi, iz katerih mora AI črpati.",
  },
  {
    title: "Kontekst",
    text: "Pravila, znanje in dogovori podjetja, ki danes živijo v glavah posameznikov.",
  },
  {
    title: "Orodja",
    text: "Obstoječa orodja, ki jih nadgradimo in povežemo, namesto da jih zamenjamo.",
  },
];

const faq = [
  {
    q: "Kdo stoji za AI Sistemi?",
    a: "AI Sistemi je delo Jana Špana, specialista za integracijo poslovnega konteksta, podatkov in procesov v AI sisteme.",
  },
  {
    q: "Kje delate?",
    a: "Po vsej Sloveniji, na daljavo ali pri stranki. Sodelujemo v slovenščini in angleščini.",
  },
  {
    q: "Kako se začne sodelovanje?",
    a: "Z enim procesom. Najprej lahko opravite samopostrežno oceno procesa, nato pa brezplačen 30-minutni pregled procesa, na katerem skupaj ocenimo, ali je AI smiseln naslednji korak.",
  },
  {
    q: "Ali morate zamenjati obstoječa orodja?",
    a: "Ne. Obstoječe procese, podatke in orodja nadgradimo, ne prepišemo.",
  },
];

export default function ONasPage() {
  const aboutJsonLd = {
    "@context": "https://schema.org",
    "@type": "AboutPage",
    "@id": `${PAGE_URL}#page`,
    name: "O nas: Jan Špan in AI Sistemi",
    description,
    url: PAGE_URL,
    inLanguage: "sl-SI",
    isPartOf: { "@id": `${SITE_URL}/#website` },
    about: { "@id": `${SITE_URL}/#organization` },
    mainEntity: { "@id": `${SITE_URL}/#jan-span` },
    primaryImageOfPage: `${SITE_URL}/brand/jan-span.jpg`,
  };
  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faq.map((item) => ({
      "@type": "Question",
      name: item.q,
      acceptedAnswer: { "@type": "Answer", text: item.a },
    })),
  };

  return (
    <>
      <Navbar />
      <main className="min-h-screen bg-white pt-28 text-slate-900 md:pt-36">
        <section className="border-b border-slate-100 px-6 pb-16 md:pb-20">
          <div className="mx-auto grid max-w-6xl items-center gap-10 md:grid-cols-[1.4fr_1fr]">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#ff5722]">O nas</p>
              <h1 className="mt-4 text-4xl font-extrabold leading-tight md:text-6xl">Jan Špan in AI Sistemi</h1>
              <p className="mt-6 max-w-2xl text-lg leading-relaxed text-slate-600">
                AI Sistemi je delo Jana Špana, specialista za integracijo poslovnega konteksta, podatkov in procesov v AI sisteme.
                Izkušnje vključujejo gradnjo specializiranih AI sistemov za strokovno odločanje v reguliranih okoljih, kjer sta
                sledljivost in strukturiran kontekst pogoj, ne izbira.
              </p>
              <p className="mt-4 max-w-2xl text-lg leading-relaxed text-slate-600">
                Za podjetja gradimo AI delovna okolja. Že obstoječe procese, podatke, kontekst in orodja povežemo v AI sistem, ki
                natančno pozna vaše podjetje. Vaš sistem nadgradimo, ne prepišemo.
              </p>
            </div>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/brand/jan-span.jpg"
              alt="Jan Špan, ustanovitelj AI Sistemi"
              width={1254}
              height={1254}
              className="aspect-square w-full max-w-sm justify-self-center rounded-3xl object-cover shadow-sm"
            />
          </div>
        </section>

        <section className="bg-slate-50 px-6 py-16 md:py-24" aria-labelledby="pristop">
          <div className="mx-auto max-w-6xl">
            <h2 id="pristop" className="text-3xl font-extrabold">Kako delamo</h2>
            <p className="mt-4 max-w-2xl text-base leading-relaxed text-slate-600">
              Vsak sistem stoji na istih štirih plasteh. AI ne odpove zaradi modela, ampak zaradi procesa, zato začnemo pri enem
              konkretnem procesu, ne pri orodju.
            </p>
            <div className="mt-10 grid gap-6 md:grid-cols-4">
              {layers.map((layer) => (
                <div key={layer.title} className="rounded-3xl border border-slate-200 bg-white p-6">
                  <h3 className="text-lg font-extrabold">{layer.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-slate-600">{layer.text}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="px-6 py-16 md:py-24" aria-labelledby="vprasanja">
          <div className="mx-auto max-w-3xl">
            <h2 id="vprasanja" className="text-3xl font-extrabold">Pogosta vprašanja</h2>
            <dl className="mt-8 space-y-6">
              {faq.map((item) => (
                <div key={item.q} className="border-b border-slate-100 pb-6">
                  <dt className="font-semibold text-slate-900">{item.q}</dt>
                  <dd className="mt-2 text-base leading-relaxed text-slate-600">{item.a}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        <section className="border-t border-slate-100 bg-slate-50 px-6 py-16 md:py-20" aria-labelledby="kontakt">
          <div className="mx-auto max-w-3xl text-center">
            <h2 id="kontakt" className="text-3xl font-extrabold">Kontakt</h2>
            <address className="mt-6 space-y-2 text-base not-italic text-slate-600">
              <p>AI Sistemi, Slovenija</p>
              <p>
                <a href="mailto:jan@aisistemi.si" className="font-semibold text-slate-900 hover:text-[#ff5722]">jan@aisistemi.si</a>
              </p>
              <p>
                <a href="tel:+38640686940" className="font-semibold text-slate-900 hover:text-[#ff5722]">+386 40 686 940</a>
              </p>
              <p className="flex flex-wrap justify-center gap-x-5 gap-y-2 pt-2 text-sm">
                <a href={LINKEDIN_URL} rel="me noopener" target="_blank" className="hover:text-[#ff5722]">LinkedIn</a>
                <a href={GBP_URL} rel="noopener" target="_blank" className="hover:text-[#ff5722]">Google profil podjetja</a>
              </p>
            </address>
            <div className="mt-10 flex flex-wrap justify-center gap-3">
              <Link href="/ocena-procesa" className="rounded-full bg-[#ff5722] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#ff4500]">
                Ocena procesa
              </Link>
              <Link href="/pregled-procesa" className="rounded-full border border-slate-300 px-6 py-3 text-sm font-semibold text-slate-700 transition hover:border-slate-900">
                Pregled procesa
              </Link>
            </div>
          </div>
        </section>
      </main>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(aboutJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
    </>
  );
}
