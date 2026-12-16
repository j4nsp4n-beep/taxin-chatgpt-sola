import Link from "next/link";

const preverja = [
  {
    naslov: "Pogostost",
    besedilo:
      "Proces se mora ponoviti vsaj dvakrat na mesec. Brez dovolj primerov preizkusa ni mogoče ponoviti in izmeriti.",
  },
  {
    naslov: "Človeški pregled",
    besedilo:
      "Navedete vlogo, ki rezultat pregleda, preden gre naprej. AI pripravi osnutek, odloči človek.",
  },
  {
    naslov: "Nesprejemljiva napaka",
    besedilo:
      "Vnaprej opišete, katera napaka ni dopustna. Po tem merilu pregledovalec presoja vsak rezultat.",
  },
  {
    naslov: "Posledica napake",
    besedilo:
      "Če bi napaka imela pravno, varnostno, regulirano, zaposlitveno ali nepovratno finančno posledico, ocena proces označi kot neprimeren za samodejni preizkus.",
  },
];

const izidi = [
  {
    oznaka: "Primeren za preizkus",
    besedilo:
      "Pogoji za omejen preizkus so izpolnjeni. Ocena predlaga, s katerim primerom začeti, odločitev ostane pri človeku.",
  },
  {
    oznaka: "Manjka pogoj",
    besedilo:
      "Eden ali več podatkov manjka ali ni dovolj konkreten. Ocena pove, kateri, in postavi vprašanje, ki ga je treba razjasniti.",
  },
  {
    oznaka: "Ni primeren",
    besedilo:
      "Proces se ponovi premalo pogosto ali je posledica napake previsoka. Tak proces potrebuje strokovno presojo, ne samodejne ocene.",
  },
];

export const faq = [
  {
    q: "Ali je Ocena procesa brezplačna?",
    a: "Da. Ocena je brezplačna in ne zahteva prijave, e-poštnega naslova ali rezervacije termina.",
  },
  {
    q: "Ali se moji odgovori kam pošljejo?",
    a: "Ne. Ocena se izračuna v vašem brskalniku. Odgovorov ne shranjujemo in jih ne pošiljamo v CRM ali drugo zunanjo storitev. Vseeno ne vnašajte osebnih podatkov, imen strank ali zaupnih dokumentov.",
  },
  {
    q: "Kako je izračunan letni čas?",
    a: "Mesečne ponovitve pomnožimo z aktivnimi minutami na ponovitev in z 12. To je vaša ocena sedanjega časa, ki ga proces porabi, ne obljuba prihranka.",
  },
  {
    q: "Zakaj ocena nekatere procese zavrne?",
    a: "Procesi, pri katerih bi napaka imela pravno, varnostno, regulirano, zaposlitveno ali nepovratno finančno posledico, ne smejo dobiti pozitivne samodejne ocene. Pri njih mora obseg in kontrolne točke določiti strokovno odgovorna oseba.",
  },
  {
    q: "Kakšna je razlika med Oceno procesa in Pregledom procesa?",
    a: "Ocena procesa je samopostrežna in traja nekaj minut. Pregled procesa je brezplačen 30-minutni pogovor z nami o enem procesu, po katerem dobite pisno priporočilo.",
  },
];

export const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  "@id": "https://aisistemi.si/ocena-procesa#faq",
  mainEntity: faq.map(({ q, a }) => ({
    "@type": "Question",
    name: q,
    acceptedAnswer: { "@type": "Answer", text: a },
  })),
};

export function Razlaga() {
  return (
    <section id="o-oceni" className="border-t border-slate-100 bg-white px-6 py-16 text-slate-900 md:py-20">
      <div className="mx-auto max-w-3xl">
        <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#ff5722]">O oceni</p>
        <h2 className="mt-3 text-3xl font-extrabold leading-tight md:text-4xl">Kaj Ocena procesa preveri</h2>
        <p className="mt-5 text-lg leading-relaxed text-slate-600">
          Ocena procesa je brezplačno orodje za prvi razmislek, preden v podjetju preizkusite AI. Na podlagi petih
          vprašanj oceni en ponavljajoč se proces in pove, ali so izpolnjeni pogoji za omejen, varen preizkus.
        </p>

        <div className="mt-10 grid gap-4 sm:grid-cols-2">
          {preverja.map((p) => (
            <div key={p.naslov} className="rounded-2xl border border-slate-200 p-5">
              <h3 className="text-base font-bold text-slate-900">{p.naslov}</h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">{p.besedilo}</p>
            </div>
          ))}
        </div>

        <h2 className="mt-16 text-2xl font-extrabold leading-tight md:text-3xl">Trije možni izidi</h2>
        <div className="mt-6 space-y-3">
          {izidi.map((i) => (
            <div key={i.oznaka} className="rounded-2xl bg-slate-50 p-5">
              <h3 className="text-sm font-bold uppercase tracking-wide text-slate-900">{i.oznaka}</h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">{i.besedilo}</p>
            </div>
          ))}
        </div>

        <h2 className="mt-16 text-2xl font-extrabold leading-tight md:text-3xl">Za koga je ocena</h2>
        <p className="mt-4 text-base leading-relaxed text-slate-600">
          Za direktorje, vodje oddelkov in lastnike malih in srednjih podjetij, ki imajo v mislih konkreten proces,
          na primer odgovarjanje na povpraševanja, pripravo ponudb ali urejanje dokumentov, in želijo pred pogovorom
          s ponudnikom preveriti, ali je primeren za prvi preizkus.
        </p>

        <h2 className="mt-16 text-2xl font-extrabold leading-tight md:text-3xl">Kaj sledi oceni</h2>
        <p className="mt-4 text-base leading-relaxed text-slate-600">
          Ocena temelji na vaših nepreverjenih odgovorih in ni priporočilo. Če želite, da proces pogledamo skupaj,
          rezervirajte brezplačen 30-minutni Pregled procesa. Po pregledu dobite pisno priporočilo za ta proces.
        </p>
        <div className="mt-6">
          <Link
            href="/pregled-procesa"
            className="inline-block rounded-full bg-[#ff5722] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#ff4500]"
          >
            Brezplačen pregled procesa
          </Link>
        </div>

        <h2 className="mt-16 text-2xl font-extrabold leading-tight md:text-3xl">Pogosta vprašanja</h2>
        <div className="mt-6 divide-y divide-slate-200 border-y border-slate-200">
          {faq.map(({ q, a }) => (
            <details key={q} className="group py-4">
              <summary className="cursor-pointer list-none text-base font-semibold text-slate-900">{q}</summary>
              <p className="mt-3 text-sm leading-relaxed text-slate-600">{a}</p>
            </details>
          ))}
        </div>
      </div>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
    </section>
  );
}
