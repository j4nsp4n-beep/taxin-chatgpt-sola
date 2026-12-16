---
aliases:
  - blog-ai-v-racunovodskem-servisu
  - umetna inteligenca v računovodstvu
  - AI za računovodje
slug: ai-v-racunovodskem-servisu
plan_day: 9
opener_template_used: "scenarij-2os"
primary_kwd: ai za računovodska podjetja
secondary_kwds:
  - ai za računovodski servis
  - umetna inteligenca v računovodstvu
  - ai za računovodje
  - avtomatizacija računovodstva
  - prejeti računi ai
  - e-računi
cta_target: "https://www.taxin.si/"
topic: plan-30-clankov-2026-12, dan 9
tip: GEO
author: Jan Špan
publisher: AI Sistemi
date: 2026-12-24
status: draft
inline_cta_only: true
hero_image: hub/content/blog/heroes/2026-12-paket/out/ai-v-racunovodskem-servisu-hero.jpg
hero_base_image: hub/content/blog/heroes/2026-12-paket/out/ai-v-racunovodskem-servisu-base.png
title_tag: "Kako AI pomaga računovodskemu servisu pri prejetih računih?"
meta_description: "Kako z AI zbrati prejete račune, odkriti manjkajoče priloge in pripraviti vprašanja za stranko? Primer pokaže, kaj pred knjiženjem preveri računovodja."
answer_block: "AI lahko poveže prejete priloge s seznamom pričakovanih dokumentov in pripravi osnutek sporočila za stranko. Računovodja preveri tudi druge poti prejema in presodi, ali je dokument res treba zahtevati."
entities:
  - prejeti računi
  - e-računi v XML
  - Zakon o izmenjavi elektronskih računov in drugih elektronskih dokumentov
  - FURS
  - eDavke
  - GDPR člen 28
  - pogodba o obdelavi osebnih podatkov
  - obdelava v EU
  - lokalni model
  - Minimax
  - Pantheon
  - predlog knjižbe
  - imenovani računovodja
  - revizijska sled
  - mesečni zaključek
publication_action: NONE
---

# Kako AI pomaga računovodskemu servisu pri prejetih računih?

En račun dobite po e-pošti, drugega stranka naloži na portal, pri tretjem manjka priloga. Preden lahko začnete knjižiti, morate ugotoviti, kaj ste že prejeli in kaj še manjka. Tu lahko AI pripravi prvi seznam za pregled.

**AI lahko poveže prejete priloge s seznamom pričakovanih dokumentov in pripravi osnutek sporočila za stranko.** Računovodja preveri tudi druge poti prejema in presodi, ali je dokument res treba zahtevati.

## Kje v računovodskem servisu AI dejansko pomaga?

Pri prejetih računih lahko začnete s preverjanjem prilog in iskanjem manjkajočih podatkov.

Prejeti račun ima znano obliko. Dobavitelj, datum, znesek, DDV, rok plačila. Ko servis obdeluje dokumente za več deset strank, se isti koraki ponovijo stokrat na mesec. Tu AI prihrani pozornost, ne samo minute. Računovodja dobi pripravljen paket z že izluščenimi podatki, označenimi odstopanji in predlogom knjižbe, namesto da ga vsak mesec znova sestavlja iz e-pošte, portalov in map na skupnem disku.

Potek razdelite na korake in pri vsakem določite, kdo odloča:

| Korak | Kaj pripravi AI | Kaj naredi računovodja | Kontrola |
|---|---|---|---|
| Sprejem | zbere priloge iz e-pošte in portala, jih razvrsti po stranki | nič, razen izjem | dnevnik prejetih dokumentov |
| Izluščenje | prebere dobavitelja, datum, znesek, DDV, sklic | preveri označena polja | ujemanje z zneskom in davčno številko |
| Predlog knjižbe | predlaga konto in stroškovno mesto po pravilih stranke | potrdi, popravi ali zavrne | nič se ne knjiži brez potrditve |
| Manjkajoče | sestavi seznam manjkajočih dokumentov | odloči, kaj zahtevati | seznam po stranki in obdobju |
| Sporočilo stranki | pripravi osnutek prošnje ali odgovora | uredi in pošlje | pošilja samo človek |

Pri knjiženju lahko napako opazite tako, da primerjate dobavitelja, znesek in datum z izvirnim računom. Pri manjkajočih prilogah morate preveriti še, kaj je stranka poslala po drugi poti.

Isto logiko, uporabljeno na celotno podjetje, opisuje članek o tem, [kako uvesti AI v podjetje skozi štiri plasti](https://aisistemi.si/blog/kako-uvesti-ai-v-podjetje-4-plasti). V servisu jo najlažje preizkusite na prejetih računih, ker je tam vhod najbolj stalen.

## Kako iz prejetega računa nastane predlog knjižbe?

Za vsako stranko najprej zapišite, kako vam pošilja račune. Ali ima poleg portala še skupni nabiralnik? Kdo prenese dokumente iz njega?

Del računov pride kot strukturiran e-račun v XML. Drugi pridejo kot PDF, fotografija s telefona ali sken z robom mize. Pri XML je izluščenje skoraj mehansko, saj so polja že označena. Pri skenu mora sistem sliko najprej prebrati, potem pa še preveriti, ali se seštevki ujemajo.

Pri načrtovanju upoštevajte [obvezno izmenjavo e-računov od 1. januarja 2028](https://www.gov.si/novice/2025-10-23-drzavni-zbor-sprejel-zakon-o-izmenjavi-elektronskih-racunov-in-drugih-elektronskih-dokumentov/) za domače poslovanje, ki ga ureja zakon. Ločite strukturirane podatke računa od prilog in dogovorov s stranko.

Kaj to pomeni za AI? Prepisovanje bo izginjalo samo od sebe. Vrednost se bo premaknila k presoji: kateri konto, katero stroškovno mesto, ali je račun sploh za to stranko, ali je dobavitelj nov, ali znesek odstopa od običajnega. Te presoje so domena pravil posamezne stranke. Splošni model jih ne pozna.

Zato mora sistem pri predlogu knjižbe brati kontni plan stranke, njena posebna pravila in zgodovino podobnih knjižb. Brez tega konteksta ugiba, in ugiba prepričljivo. Članek [zakaj AI halucinira](https://aisistemi.si/blog/zakaj-ai-halucinira-kontekstno-breme) to razloži podrobneje. Kako sistem pride do pravih virov, opisuje razlaga o tem, [kaj je RAG in kdaj ga potrebujete](https://aisistemi.si/blog/kaj-je-rag-in-kdaj-ga-potrebujete).

Dober predlog knjižbe zato vedno pokaže, zakaj je izbral konto. Če razloga ne vidite, predloga ne morete hitro potrditi.

<figure class="blog-figure"><img src="/blog-images/ai-v-racunovodskem-servisu-detajl.webp" width="1536" height="1024" loading="lazy" alt="Zeleni listek izstopa med računi ob dveh zvitkih papirja." /><figcaption>Računovodja lažje preveri predlog knjižbe, če lahko ob njem odpre izvirni račun.</figcaption></figure>

## Katere odločitve naj pri preizkusu ostanejo pri računovodji?

Pri prvem preizkusu priporočam, da pomočnik brez potrditve odgovorne osebe ne sme

- podpisati ali potrditi izkaz, obračun ali poročilo;
- oddati ničesar na eDavke ali drug uradni portal;
- dati stranki davčni nasvet ali razlago predpisa;
- knjižiti v glavno knjigo brez potrditve imenovane osebe;
- spremeniti že zaprto obdobje;
- poslati sporočilo stranki brez človeškega pregleda.

Seznam se zdi samoumeven. V praksi se meja zabriše postopoma. Najprej AI pripravi osnutek odgovora. Potem ga nekdo pošlje brez branja, ker je bil prejšnjih dvajset v redu. Enaindvajseti vsebuje napačen rok.

V preizkusnem okolju naj bo knjiženje možno šele po potrditvi računovodje. Zabeležite, kdo je preveril predlog in kaj je popravil.

Davčni nasvet je poseben primer. Model zna napisati gladko razlago predpisa, ki zveni pravilno in je zastarela ali napačna. Odgovornost do stranke ostane pri servisu. Če zaposleni AI uporablja za raziskavo, mora odgovor preveriti na primarnem viru, preden ga ponudi naprej.

## Kako AI pomaga pri komunikaciji s strankami?

Vzemimo primer bančnega izpiska. Stranka vam ga pošlje vsak mesec, v mapi za november pa ga še ni. AI pripravi osnutek vprašanja, računovodja pred pošiljanjem preveri še portal in skupni nabiralnik.

Če izpisek najde v drugi mapi, popravi evidenco. Če ga res ni, lahko stranki pošlje kratko prošnjo za izpisek za november. Tako ji ne bo treba še enkrat pošiljati vseh računov.

Podobno velja za vprašanja strank. AI lahko poišče, kaj je bilo s stranko že dogovorjeno, in pripravi osnutek odgovora z virom. Odgovor pošlje človek.

<figure class="blog-figure"><img src="/blog-images/ai-v-racunovodskem-servisu-shema.webp" width="1600" height="900" loading="lazy" alt="Kaj storiti, če manjka bančni izpisek? Primerjava. AI primerja prejete priloge s seznamom pričakovanih dokumentov. Osnutek. Če izpiska ne najde, pripravi prošnjo za izpisek za ustrezni mesec. Preverjanje. Računovodja preveri še druge mape in po potrebi piše stranki." /><figcaption>Preden stranko znova prosite za izpisek, preverite tudi priloge v e-pošti.</figcaption></figure>

## Kam gredo podatki strank?

To je prvo vprašanje, ki ga mora vodja servisa zastaviti. Pogosto je tudi zadnje, ki ga zastavi.

Tudi račun lahko vsebuje osebne podatke. Za vsak način obdelave preverite pogodbo s stranko, namen uporabe in dostop zaposlenih. Kadar nastopa zunanji obdelovalec, s pravnikom preverite tudi [28. člen GDPR](https://eur-lex.europa.eu/eli/reg/2016/679/oj/eng/).

| Možnost | Kaj naj servis preveri pred uporabo |
| :--- | :--- |
| Službeni račun pri ponudniku | Katere dokumente sme obdelati in kdo jih lahko odpre? |
| Povezava z računovodskim programom | Ali se podatki med strankami res ločijo? |
| Sistem na lastnem strežniku | Kdo skrbi za posodobitve, varnostne kopije in prenos podatkov drugim storitvam? |

Za preizkus uporabite izmišljene račune. Vključite dva dobavitelja s podobnim imenom in opazujte, ali sistem račun dodeli pravi stranki.

## Kdaj je pravi čas in kdaj je prezgodaj?

Najlažje se odločite, če za eno stranko pregledate zadnji zaključeni mesec.

| Signal, da je čas | Signal, da je prezgodaj |
|---|---|
| prejeti računi prihajajo po stalnih poteh | vsaka stranka pošilja po svoje, brez dogovora |
| kontni plani in pravila strank so zapisani | pravila so v glavi ene osebe |
| obstaja oseba, ki potrjuje knjižbe | nihče nima časa za pregled predlogov |
| znate oceniti, koliko časa vzame en mesec za eno stranko | časa nikoli niste merili |
| stranke so seznanjene z obdelavo podatkov | pogodbe s strankami obdelave sploh ne omenjajo |

Če je več signalov v desnem stolpcu, je prvi korak ureditev procesa. Članek o [digitalizaciji podjetja brez urejenih procesov](https://aisistemi.si/blog/digitalizacija-podjetja-brez-procesov) pokaže, kaj se zgodi, ko orodje pride pred redom.

## Kako začeti z enim procesom?

Izberite eno stranko in en tip dokumenta. Prejete račune stalnega podjetja z znanimi dobavitelji, na primer. Določite računovodjo, ki bo predloge potrjeval, in pravilo, kaj šteje za napako.

Mesec ali dva vodite oba poteka vzporedno. Primerjajte čas priprave, število popravkov in vrsto napak. Šele potem širite na naslednjo stranko.

Obstoječi program ostane. Minimax, Pantheon ali kateri koli drug računovodski program, ki ga servis uporablja, ostane sistem zapisa. AI deluje pred njim, kot priprava, ki jo računovodja potrdi in prenese naprej. Za začetek zadošča jasna meja med pripravo in knjiženjem.

Pri obdelavi dokumentov v storitvenih podjetjih je prvi korak vedno pregled, koliko ročnega dela po obstoječem programu sploh ostane. Če program večino že pokrije, bo prihranek majhen. Pogosto zadošča tudi rešitev brez jezikovnega modela, ki si ničesar ne izmisli.

## Pogosta vprašanja

<details>
<summary>Ali bo AI nadomestil računovodje?</summary>

V opisanem poteku dela AI pripravlja, odločitve pa ostanejo pri ljudeh. Računovodja ostane oseba, ki potrdi knjižbo, odgovarja stranki in podpiše, kar je treba podpisati. Spremeni se razporeditev dela: manj prepisovanja in iskanja dokumentov, več pregleda, izjem in pogovora s strankami. Tako ustvarjen čas lahko servis porabi za več strank ali za svetovanje, ki ga opravi človek. Servis, ki uvede AI brez jasne vloge pregledovalca, tvega, da bo napake odkrival šele ob zaključku leta. Zato je prvi korak vedno imenovanje osebe, ki predloge sprejema ali zavrača, in pravilo, kaj šteje za napako, ki spremeni pomen.

</details>

<details>
<summary>Ali e-računi od leta 2028 pomenijo, da AI ne bo več potreben?</summary>

Podatki iz strukturiranega računa lahko zmanjšajo ročno prepisovanje. Še vedno ostanejo preverjanje dobavitelja, izbira konta, morebitne razlike glede na naročilnico in pojasnila stranke. Najprej preverite, kaj že opravi vaš računovodski program.

</details>

<details>
<summary>Ali lahko računovodski servis uporablja ChatGPT za račune strank?</summary>

Za dokumente strank določite dovoljen poslovni račun, vrste dokumentov in pogoje obdelave. Tudi pri poslovnem računu pred uporabo preverite pogodbe, nastavitve in morebitne druge ponudnike, ki prejmejo podatke.

</details>

<details>
<summary>Kaj mora vsebovati dober predlog knjižbe, ki ga pripravi AI?</summary>

Dober predlog vsebuje izluščene podatke računa, predlagani konto in stroškovno mesto, razlog za izbiro in oznako negotovosti. Razlog je lahko podobna knjižba istega dobavitelja v preteklih mesecih ali pravilo iz navodil stranke. Oznaka negotovosti pove računovodji, kje naj pogleda natančneje: nov dobavitelj, nenavaden znesek, manjkajoč sklic, neujemanje DDV. Predlog brez razloga se težko potrdi hitro, zato prisili računovodjo, da preveri vse od začetka. Vsaka potrditev ali popravek naj se zapiše, da se iz popravkov vidi, kje sistem pogosto greši. Tako dobite revizijsko sled in podlago za izboljšave.

</details>

<details>
<summary>Ali mora računovodski servis zamenjati Minimax ali Pantheon, da uvede AI?</summary>

Ne. V opisanem poteku računovodski program ostane sistem zapisa, kjer so glavna knjiga, obračuni in izkazi. AI deluje pred njim: zbere in razvrsti dokumente, izlušči podatke in pripravi predlog, ki ga računovodja potrdi in prenese v program. Kako se priprava poveže s programom, je odvisno od izvoza, uvoza ali vmesnikov, ki jih program podpira, zato to preverite pri svojem ponudniku programa. O lastnih AI funkcijah posameznih programov se pozanimajte neposredno pri njih. Smiselno je začeti s tem, kar program že zna sprejeti, in šele potem iskati globljo povezavo.

</details>

> Za preizkus na enem tipu računa se obrnite na [Taxin](https://www.taxin.si/).
