"use client";

import Link from "next/link";
import { FormEvent, useMemo, useState } from "react";
import { Navbar } from "@/components/navbar";

type Consequence = "" | "low" | "reversible-financial" | "high";
type Verdict = "PRIMEREN ZA PREIZKUS" | "MANJKA POGOJ" | "NI PRIMEREN";

type Assessment = {
  verdict: Verdict;
  reasons: string[];
  question: string;
};

const VERDICTS: Verdict[] = [
  "PRIMEREN ZA PREIZKUS",
  "MANJKA POGOJ",
  "NI PRIMEREN",
];

function assessProcess({
  processDescription,
  occurrences,
  reviewer,
  unacceptableError,
  consequence,
}: {
  processDescription: string;
  occurrences: number;
  reviewer: string;
  unacceptableError: string;
  consequence: Consequence;
}): Assessment {
  const descriptionWords = processDescription.trim().split(/\s+/).filter(Boolean).length;
  const missing: string[] = [];

  if (consequence === "high") {
    return {
      verdict: "NI PRIMEREN",
      reasons: [
        "Posledica napake sodi med pravne, varnostne, regulirane, zaposlitvene ali nepovratne finančne odločitve.",
        "Tak primer ne sme dobiti pozitivne samodejne ocene. Potrebuje človeško presojo in ustrezno upravljanje tveganj.",
      ],
      question: "Katera strokovno odgovorna oseba lahko določi dopusten obseg in obvezne kontrolne točke?",
    };
  }

  if (occurrences < 2) {
    return {
      verdict: "NI PRIMEREN",
      reasons: [
        "Proces se po vaši oceni ponovi manj kot dvakrat na mesec, zato za ponovljiv preizkus trenutno nima dovolj primerov.",
      ],
      question: "Ali obstaja drug podoben proces z več ponovitvami in enako vrsto rezultata?",
    };
  }

  if (descriptionWords < 4) {
    missing.push("Opis je prekratek, da bi bilo mogoče ločiti sprožilec, vhod in pričakovani izhod.");
  }
  if (reviewer.trim().length < 3) {
    missing.push("Ni jasno navedena vloga človeka, ki rezultat pregleda pred nadaljevanjem.");
  }
  if (unacceptableError.trim().length < 5) {
    missing.push("Nesprejemljiva napaka ni opisana dovolj konkretno.");
  }
  if (!consequence) {
    missing.push("Vrsta posledice napake ni izbrana.");
  }

  if (missing.length > 0) {
    return {
      verdict: "MANJKA POGOJ",
      reasons: missing,
      question: reviewer.trim().length < 3
        ? "Katera vloga bo pregledala rezultat in izrecno dovolila nadaljevanje?"
        : "Kaj natančno sproži proces in po čem pregledovalec prepozna sprejemljiv izhod?",
    };
  }

  return {
    verdict: "PRIMEREN ZA PREIZKUS",
    reasons: [
      "Proces ima dovolj ponovitev za omejen preizkus.",
      "Navedena sta človeški pregledovalec in nesprejemljiva napaka.",
      "Izbrana posledica ne zahteva samodejne zavrnitve, vendar mora odločitev ostati pri človeku.",
    ],
    question: "Kateri enoten primer bo pregledovalec uporabil kot merilo za prvi sprejemljiv rezultat?",
  };
}

export default function OcenaProcesaPage() {
  const [processDescription, setProcessDescription] = useState("");
  const [occurrences, setOccurrences] = useState("");
  const [minutes, setMinutes] = useState("");
  const [reviewer, setReviewer] = useState("");
  const [unacceptableError, setUnacceptableError] = useState("");
  const [consequence, setConsequence] = useState<Consequence>("");
  const [submitted, setSubmitted] = useState(false);

  const assessment = useMemo(
    () =>
      assessProcess({
        processDescription,
        occurrences: Number(occurrences),
        reviewer,
        unacceptableError,
        consequence,
      }),
    [processDescription, occurrences, reviewer, unacceptableError, consequence],
  );

  const annualMinutes = Math.max(0, Number(occurrences)) * Math.max(0, Number(minutes)) * 12;
  const annualHours = annualMinutes / 60;
  const formattedAnnualHours = new Intl.NumberFormat("sl-SI", {
    maximumFractionDigits: 1,
  }).format(annualHours);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSubmitted(true);
    window.requestAnimationFrame(() => {
      document.getElementById("rezultat")?.scrollIntoView({ behavior: "smooth", block: "start" });
    });
  }

  const verdictStyle =
    assessment.verdict === "PRIMEREN ZA PREIZKUS"
      ? "border-green-200 bg-green-50 text-green-800"
      : assessment.verdict === "MANJKA POGOJ"
        ? "border-amber-200 bg-amber-50 text-amber-900"
        : "border-red-200 bg-red-50 text-red-800";

  const webApplicationJsonLd = {
    "@context": "https://schema.org",
    "@type": "WebApplication",
    name: "Ocena procesa",
    url: "https://aisistemi.si/ocena-procesa",
    applicationCategory: "BusinessApplication",
    operatingSystem: "Spletni brskalnik",
    inLanguage: "sl-SI",
    description:
      "Lokalna predhodna ocena ponavljajočega se procesa na podlagi uporabnikovih nepreverjenih odgovorov.",
    offers: { "@type": "Offer", price: "0", priceCurrency: "EUR" },
  };

  return (
    <>
      <Navbar />
      <main className="min-h-screen bg-white pt-24 text-slate-900">
        <section className="border-b border-slate-100 bg-slate-50 px-6 py-16 md:py-20">
          <div className="mx-auto max-w-3xl">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#ff5722]">
              Lokalna predhodna presoja
            </p>
            <h1 className="mt-4 text-4xl font-extrabold leading-tight md:text-5xl">
              Ocena procesa za varen prvi preizkus
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-relaxed text-slate-600">
              Opišite en konkreten ponavljajoč se proces. Na tej napravi pripravimo kratko, previdno oceno pogojev za omejen preizkus.
            </p>
            <div className="mt-8 rounded-2xl border border-amber-200 bg-amber-50 p-5 text-sm leading-relaxed text-amber-950">
              <strong>Ne vnašajte osebnih podatkov, imen strank, zaupnih dokumentov, poslovnih skrivnosti ali drugih občutljivih poslovnih informacij.</strong>{" "}
              Opis ostane v vašem brskalniku. Ne pošiljamo ga v Airtable, CRM ali drugo zunanjo storitev. Nalaganje datotek ni omogočeno.
            </div>
          </div>
        </section>

        <section className="px-6 py-14 md:py-20">
          <form onSubmit={handleSubmit} className="mx-auto max-w-3xl space-y-8">
            <div>
              <label htmlFor="process" className="block text-sm font-bold text-slate-900">
                1. Kratko ime ali opis procesa
              </label>
              <p className="mt-1 text-sm text-slate-500">
                V nekaj besedah navedite, kaj proces sproži, kaj prejme in kaj mora nastati. Brez imen in vsebine dokumentov.
              </p>
              <textarea
                id="process"
                required
                rows={4}
                value={processDescription}
                onChange={(event) => setProcessDescription(event.target.value)}
                placeholder="Na primer: prejem splošnega povpraševanja, priprava osnutka odgovora, pregled vodje prodaje"
                className="mt-3 w-full rounded-xl border border-slate-300 px-4 py-3 text-sm focus:border-[#ff5722] focus:outline-none focus:ring-1 focus:ring-[#ff5722]"
              />
            </div>

            <div className="grid gap-6 sm:grid-cols-2">
              <div>
                <label htmlFor="occurrences" className="block text-sm font-bold text-slate-900">
                  2. Ocenjeno število ponovitev na mesec
                </label>
                <input
                  id="occurrences"
                  required
                  type="number"
                  min="0"
                  step="1"
                  inputMode="numeric"
                  value={occurrences}
                  onChange={(event) => setOccurrences(event.target.value)}
                  className="mt-3 w-full rounded-xl border border-slate-300 px-4 py-3 text-sm focus:border-[#ff5722] focus:outline-none focus:ring-1 focus:ring-[#ff5722]"
                />
              </div>
              <div>
                <label htmlFor="minutes" className="block text-sm font-bold text-slate-900">
                  3. Ocenjene aktivne minute na ponovitev
                </label>
                <input
                  id="minutes"
                  required
                  type="number"
                  min="1"
                  step="1"
                  inputMode="numeric"
                  value={minutes}
                  onChange={(event) => setMinutes(event.target.value)}
                  className="mt-3 w-full rounded-xl border border-slate-300 px-4 py-3 text-sm focus:border-[#ff5722] focus:outline-none focus:ring-1 focus:ring-[#ff5722]"
                />
              </div>
            </div>

            <div>
              <label htmlFor="reviewer" className="block text-sm font-bold text-slate-900">
                4. Vloga človeškega pregledovalca
              </label>
              <p className="mt-1 text-sm text-slate-500">
                Navedite vlogo, ne imena. Kaj preveri, preden rezultat nadaljuje v proces?
              </p>
              <input
                id="reviewer"
                value={reviewer}
                onChange={(event) => setReviewer(event.target.value)}
                placeholder="Na primer: vodja prodaje preveri dejstva in odobri pošiljanje"
                className="mt-3 w-full rounded-xl border border-slate-300 px-4 py-3 text-sm focus:border-[#ff5722] focus:outline-none focus:ring-1 focus:ring-[#ff5722]"
              />
            </div>

            <div>
              <label htmlFor="error" className="block text-sm font-bold text-slate-900">
                5. Katera napaka je nesprejemljiva?
              </label>
              <input
                id="error"
                value={unacceptableError}
                onChange={(event) => setUnacceptableError(event.target.value)}
                placeholder="Na primer: napačen znesek ali odgovor brez navedenega vira"
                className="mt-3 w-full rounded-xl border border-slate-300 px-4 py-3 text-sm focus:border-[#ff5722] focus:outline-none focus:ring-1 focus:ring-[#ff5722]"
              />

              <fieldset className="mt-5">
                <legend className="text-sm font-bold text-slate-900">Najhujša možna posledica take napake</legend>
                <div className="mt-3 space-y-3">
                  {[
                    ["low", "Majhna in hitro popravljiva operativna nevšečnost"],
                    ["reversible-financial", "Omejena, popravljiva finančna ali poslovna posledica"],
                    ["high", "Pravna, varnostna, regulirana, zaposlitvena ali nepovratna finančna odločitev"],
                  ].map(([value, label]) => (
                    <label key={value} className="flex cursor-pointer gap-3 rounded-xl border border-slate-200 p-4 text-sm text-slate-700">
                      <input
                        type="radio"
                        name="consequence"
                        value={value}
                        checked={consequence === value}
                        onChange={() => setConsequence(value as Consequence)}
                        className="mt-0.5 accent-[#ff5722]"
                      />
                      <span>{label}</span>
                    </label>
                  ))}
                </div>
              </fieldset>
            </div>

            <button type="submit" className="rounded-full bg-[#ff5722] px-7 py-3.5 text-sm font-semibold text-white transition hover:bg-[#ff4500]">
              Pripravi predhodno oceno
            </button>
          </form>
        </section>

        {submitted ? (
          <section id="rezultat" className="scroll-mt-24 border-t border-slate-100 bg-slate-50 px-6 py-16" aria-live="polite">
            <div className="mx-auto max-w-3xl rounded-3xl border border-slate-200 bg-white p-7 shadow-sm md:p-10">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#ff5722]">Predhodno poročilo</p>
              <h2 className="mt-3 text-3xl font-extrabold text-slate-900">{processDescription.trim()}</h2>

              <div className={`mt-6 rounded-2xl border p-5 ${verdictStyle}`}>
                <p className="text-xs font-semibold uppercase tracking-wide">Ocena</p>
                <p className="mt-1 text-xl font-extrabold">{assessment.verdict}</p>
              </div>

              <div className="mt-8 grid gap-4 sm:grid-cols-3">
                <div className="rounded-xl bg-slate-50 p-4">
                  <h3 className="text-xs font-bold uppercase tracking-wide text-slate-500">Sprožilec</h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-700">Ni ločeno naveden. Uporabljen je samo vaš kratki opis.</p>
                </div>
                <div className="rounded-xl bg-slate-50 p-4">
                  <h3 className="text-xs font-bold uppercase tracking-wide text-slate-500">Vhod</h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-700">Ni ločeno naveden. Ocena ne dodaja domnev.</p>
                </div>
                <div className="rounded-xl bg-slate-50 p-4">
                  <h3 className="text-xs font-bold uppercase tracking-wide text-slate-500">Izhod</h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-700">
                    {reviewer.trim().length >= 3
                      ? `Ni ločeno naveden. Pregleda ga vloga: ${reviewer.trim()}.`
                      : "Ni ločeno naveden. Vloga pregledovalca še ni določena."}
                  </p>
                </div>
              </div>

              <div className="mt-8">
                <h3 className="text-lg font-bold text-slate-900">Pogoji in razlogi</h3>
                <ul className="mt-3 space-y-2">
                  {assessment.reasons.map((reason) => (
                    <li key={reason} className="flex gap-3 text-sm leading-relaxed text-slate-600">
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#ff5722]" />
                      {reason}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-8 rounded-2xl border border-slate-200 p-5">
                <h3 className="text-sm font-bold text-slate-900">Ocenjeni letni aktivni čas po vaših podatkih</h3>
                <p className="mt-2 text-3xl font-extrabold text-slate-900">{formattedAnnualHours} ur</p>
                <p className="mt-2 text-sm leading-relaxed text-slate-500">
                  Izračun: vaše mesečne ponovitve × vaše aktivne minute × 12. To je uporabnikova nepreverjena ocena sedanjega aktivnega časa, ne obljuba prihranka ali dosežen rezultat.
                </p>
              </div>

              <div className="mt-8 grid gap-5 md:grid-cols-2">
                <div className="rounded-2xl bg-slate-900 p-6 text-white">
                  <h3 className="text-sm font-bold">Vprašanje pred gradnjo</h3>
                  <p className="mt-3 text-sm leading-relaxed text-slate-300">{assessment.question}</p>
                </div>
                <div className="rounded-2xl bg-slate-100 p-6">
                  <h3 className="text-sm font-bold text-slate-900">Prvi merljivi rezultat</h3>
                  <p className="mt-3 text-sm leading-relaxed text-slate-600">
                    Pri omejenem vzorcu izmerite aktivni čas na primer in minute človeškega pregleda. Ločeno zabeležite delež izhodov, sprejetih v prvem pregledu, ter stopnjo popravkov.
                  </p>
                </div>
              </div>

              <p className="mt-8 rounded-xl border border-amber-200 bg-amber-50 p-4 text-sm leading-relaxed text-amber-950">
                To je predhodna ocena iz nepreverjenih odgovorov. Ne predstavlja validiranega priporočila in ne nadomešča človeškega pregleda F0.
              </p>

              <div className="mt-8 flex flex-wrap gap-3">
                <Link href="/pregled-procesa" className="rounded-full bg-[#ff5722] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#ff4500]">
                  Kaj vključuje človeški pregled
                </Link>
                <Link href="/rezervacija" className="rounded-full border border-slate-300 px-6 py-3 text-sm font-semibold text-slate-700 transition hover:border-slate-900">
                  Izberite termin
                </Link>
              </div>
            </div>
          </section>
        ) : null}

        <span className="sr-only" aria-hidden="true">{VERDICTS.join(" | ")}</span>
      </main>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(webApplicationJsonLd) }} />
    </>
  );
}
