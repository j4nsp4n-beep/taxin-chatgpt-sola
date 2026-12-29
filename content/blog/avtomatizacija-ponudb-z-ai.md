---
aliases:
  - blog-avtomatizacija-ponudb-z-ai
  - avtomatizacija ponudb
  - priprava ponudb z AI
slug: avtomatizacija-ponudb-z-ai
plan_day: 14
opener_template_used: "scenarij-2os"
primary_kwd: avtomatizacija ponudb
secondary_kwds:
  - priprava ponudb z ai
  - ai za ponudbe
  - avtomatizacija prodajnih procesov
  - ponudba iz povpraševanja
cta_target: "https://aisistemi.si/pregled-procesa"
topic: avtomatizacija ponudb
tip: GEO
author: Jan Špan
publisher: AI Sistemi
date: 2026-12-29
status: published
inline_cta_only: true
hero_image: hub/content/blog/heroes/2026-12-paket/out/avtomatizacija-ponudb-z-ai-hero.jpg
hero_base_image: hub/content/blog/heroes/2026-12-paket/out/avtomatizacija-ponudb-z-ai-base.png
title_tag: "Kako iz povpraševanja z AI pripraviti osnutek ponudbe?"
meta_description: "Kako naj AI iz povpraševanja razbere zahteve in poišče ceno? Osem korakov od prvega sporočila do ponudbe, ki jo pred pošiljanjem potrdi prodajnik."
answer_block: "AI naj pri ponudbi označi, katere podatke je našel, kaj manjka in od kod prihaja cena posamezne postavke. Prodajnik nato preveri količine, cene, popuste in rok dobave ter potrdi končno ponudbo."
entities:
  - povpraševanje po e-pošti in spletnem obrazcu
  - izluščenje zahtev
  - cenik
  - pretekle ponudbe
  - predloga ponudbe
  - osnutek ponudbe
  - imenovani potrjevalec
  - CRM
  - člen 50 Akta o umetni inteligenci
  - RAG
publication_action: NONE
---

# Kako iz povpraševanja z AI pripraviti osnutek ponudbe?

»Pošljite ponudbo za 200 kosov.« Katerih? Pri takem povpraševanju naj AI najprej pripravi vprašanje za stranko. Ko so podatki popolni, lahko v osnutek ponudbe ob vsaki ceni doda še povezavo do cenika, da jo prodajnik lažje preveri.

**AI naj pri ponudbi označi, katere podatke je našel, kaj manjka in od kod prihaja cena posamezne postavke.** Prodajnik nato preveri količine, cene, popuste in rok dobave ter potrdi končno ponudbo.

## Kje se pri pripravi ponudbe izgubi največ časa?

Redko pri tipkanju.

Besedilo ponudbe je večinoma predloga. Čas odteka drugje: pri razbiranju, kaj stranka sploh želi, pri iskanju podobne pretekle ponudbe, pri preverjanju, ali cenik še velja, in pri čakanju na kolega, ki ve, kateri popust je stranka dobila zadnjič.

Pri zadnjem povpraševanju zabeležite, koliko časa ste iskali podatke in koliko časa ste čakali na potrditev popusta.

Če pripravljate ponudbe po risbah, primerjajte dve zadnji naročili za podoben izdelek. Pri enem se je spremenila samo količina, pri drugem tudi material. Ali bi prodajnik iz osnutka takoj opazil razliko?

Sistem mu lahko skrajša iskanje, če vsaki postavki doda povezavo do veljavnega dokumenta. Prodajnik še vedno preveri, ali se prav ta dokument nanaša na naročilo.

<figure class="blog-figure"><img src="/blog-images/avtomatizacija-ponudb-z-ai-detajl.webp" width="1536" height="1024" loading="lazy" alt="Medeninasta matica leži na tehnični risbi ob zelenem svinčniku." /><figcaption>Pred izračunom cene preverite, ali ima prodajnik pravo različico risbe.</figcaption></figure>

## Kako poteka avtomatizacija ponudb korak za korakom?

Spodnji potek je zasnovan za storitveno ali proizvodno MSP, ki dobiva povpraševanja po e-pošti ali prek spletnega obrazca. Vsak korak ima lastnika in znano tveganje.

| Korak | Kaj naredi sistem | Kdo odgovarja | Glavno tveganje |
|---|---|---|---|
| 1. Sprejem povpraševanja | Zazna novo povpraševanje v nabiralniku ali obrazcu in ga odpre kot primer | Vodja prodaje določi, kateri kanali štejejo | Povpraševanje v osebnem nabiralniku ostane neopaženo |
| 2. Izluščenje zahtev | Iz besedila in prilog izpiše izdelek ali storitev, količino, rok, lokacijo, posebne zahteve | Sistem predlaga, prodajnik vidi izpis | Napačno prebrana količina ali enota |
| 3. Preverjanje manjkajočih podatkov | Označi, kaj manjka, in pripravi osnutek vprašanj za stranko | Prodajnik odloči, ali vpraša ali nadaljuje | Sistem ugiba namesto da vpraša |
| 4. Ujemanje s cenikom | Poveže postavke z veljavnim cenikom in pravili popustov | Lastnik cenika skrbi za aktualno verzijo | Zastarel cenik ali neurejena pravila popustov |
| 5. Iskanje preteklih ponudb | Poišče podobne pretekle ponudbe za isto stranko ali isti tip dela | Prodajnik oceni, ali je primerjava smiselna | Enkraten izjemen popust postane vzorec |
| 6. Osnutek ponudbe | Sestavi ponudbo v predlogi, ob vsaki postavki pusti vir | Sistem pripravi, nihče še ne pošlje | Lepo oblikovan osnutek zbudi lažno zaupanje |
| 7. Potrditev | Pokaže osnutek, vire in odprta vprašanja | Imenovana oseba potrdi, popravi ali zavrne | Potrjevanje na slepo |
| 8. Pošiljanje in CRM | Po potrditvi pripravi sporočilo in zapis v CRM | Prodajnik pošlje, sistem zapiše status | Zapis v CRM pred potrditvijo ali podvojen kontakt |

Pri koraku 2 je dobro vedeti, da zahteve niso samo v besedilu sporočila. Pogosto so v prilogi, tabeli ali risbi. Če sistem prilog ne bere zanesljivo, naj jih označi kot neprebrane.

Če v povpraševanju manjka količina, se ustavite pri tretjem koraku. Odgovor, v katerem kupca vprašate za število kosov, vam lahko prihrani pripravo napačne ponudbe.

Pri koraku 5 sistem išče po preteklih dokumentih, ne po spominu modela. Tak pristop se imenuje RAG, kdaj ga potrebujete, pa razlaga članek [kaj je RAG in kdaj ga potrebujete](https://aisistemi.si/blog/kaj-je-rag-in-kdaj-ga-potrebujete).

Ves potek se vrti okoli koraka 7. Zato si ga poglejmo natančneje.

## Kdo potrdi ponudbo in kaj mora preveriti?

Določite, kdo potrjuje običajne ponudbe in kdo prevzame izjeme.

»Ekipa bo pregledala« ne zadošča, ker se odgovornost razprši in vsak predpostavlja, da je pogledal nekdo drug. Potrjevalec je lahko vodja prodaje, lastnik ali izkušen prodajnik. Pomembno je, da pozna cenik in da sme ponudbo zavrniti.

Pred potrditvijo preveri:

1. Ali osnutek pravilno povzema, kaj je stranka zahtevala?
2. Ali so cene iz veljavnega cenika in ali je popust v dovoljenih mejah?
3. Ali sta rok dobave ali izvedbe in obseg realna glede na trenutno zasedenost?
4. Ali so plačilni in drugi pogoji pravi za to stranko?
5. Ali je kaj označeno kot negotovo, pa tega še nihče ni razrešil?

Tu pomaga, da osnutek pokaže vir ob vsaki postavki. Potrjevalec tako preveri predvsem mesta, kjer se osnutek odmika od cenika ali od pretekle prakse. Koliko časa to vzame pri vas, boste vedeli šele, ko izmerite. Splošne številke tu nimajo veljave.

Pravilo je preprosto: sistem pripravi, človek pošlje. Ponudba je zaveza podjetja do stranke, zato gumb za pošiljanje ostane v človeških rokah.

Če stranka podatke posreduje v neposrednem pogovoru s pomočnikom AI, preverite še [pravila o preglednosti](https://www.gov.si/novice/2026-08-03-zacela-so-se-uporabljati-pravila-o-preglednosti-sistemov-umetne-inteligence/). Pri običajnem obrazcu, ki ga AI obdela šele po oddaji, je pot podatkov drugačna.

Potrjevalec lahko dobro dela samo, če ima sistem prave vire. To nas pripelje do priprave.

## Kaj morate pripraviti, preden začnete?

Pripravite veljavni cenik, predlogo in nekaj odobrenih ponudb za primerjavo. Stare ponudbe uporabite za zgled oblike. Za današnje cene vedno preverite aktualen vir.

| Gradivo | Zakaj ga sistem potrebuje | Minimalna oblika za začetek |
|---|---|---|
| Cenik | Edini dovoljeni vir cen | Ena verzija, en lastnik, datum veljavnosti |
| Pravila popustov | Meja, do katere sme osnutek iti brez dodatne odobritve | Kratek seznam: kdo, koliko, pod kakšnimi pogoji |
| Predloga ponudbe | Enotna struktura in pogoji | Ena predloga za izbrani tip ponudbe |
| Pretekle ponudbe | Primerjava s podobnimi primeri | Izbor sprejetih in zavrnjenih ponudb zadnjega obdobja, z oznako izida |
| Seznam izjem | Primeri, ki gredo vedno k človeku | Vrste povpraševanj, ki jih sistem ne obdeluje |
| Imenovan potrjevalec | Odgovornost za končno ponudbo | Ime, nadomestna oseba, rok za odziv |

Pretekle ponudbe zahtevajo posebno previdnost. Če med njimi ostane ponudba z enkratnim popustom za posebno stranko, bo sistem ta popust videl kot običajno prakso. Zato pred začetkom izberite reprezentativne primere in jih označite.

Seznam izjem pogosto pozabimo. Pa je ravno on tisti, ki varuje pred največjimi napakami: nestandardne konstrukcije, javna naročila, nove stranke brez preverjene plačilne sposobnosti. Kar je na seznamu, gre naravnost k človeku.

Če se med pripravo izkaže, da cenika sploh ni ali ga vsak prodajnik vodi po svoje, ste našli pravi prvi korak. Najprej uredite proces, nato ga podprite. Zakaj vrstni red šteje, opisuje članek o [digitalizaciji podjetja brez urejenih procesov](https://aisistemi.si/blog/digitalizacija-podjetja-brez-procesov).

<figure class="blog-figure"><img src="/blog-images/avtomatizacija-ponudb-z-ai-shema.webp" width="1600" height="900" loading="lazy" alt="Najprej razjasnite zahteve kupca. AI pripravi osnutek z viri, prodajnik pa preveri cene, popuste in roke." /><figcaption>V osnutku naj bo ob vsaki postavki jasno, od kod je znesek.</figcaption></figure>

## Kje avtomatizacija ponudb najpogosteje odpove?

Pri poskusnih ponudbah preverite naslednje napake.

1. **Zastarel cenik.** Sistem uporablja verzijo, ki je bila prava pred dvema mesecema. Rešitev je en vir z datumom veljavnosti in lastnikom.
2. **Ugibanje namesto vprašanja.** Povpraševanje ne navaja količine, osnutek pa jo vseeno vsebuje. Pravilo: manjkajoč podatek mora biti označen, ne zapolnjen.
3. **Izjema postane pravilo.** Pretekla ponudba z izrednim popustom služi kot vzor za vse naslednje.
4. **Potrjevanje na slepo.** Po nekaj tednih dobrih osnutkov potrjevalec neha preverjati. Pomaga, da osnutek jasno označi odmike od cenika in da občasno vzorčno preverite potrjene ponudbe.
5. **CRM zapis prehiti potrditev.** Ponudba je v CRM označena kot poslana, čeprav je še nihče ni potrdil. Status naj se spremeni šele po človeškem dejanju.
6. **Preveč osebnih podatkov.** Iz povpraševanj se v sistem in CRM preliva več podatkov, kot jih ponudba potrebuje. Zbirajte samo, kar potrebujete za ponudbo in nadaljnji stik.
7. **Merjenje brez izhodišča.** Po uvedbi vsi čutijo, da je hitreje, nihče pa ne ve, za koliko. Pred začetkom zapišite, koliko časa vzame ena ponudba danes in koliko popravkov dobi.

Čas merite do potrjene ponudbe. Če mora vodja vsako postavko iskati na novo, lahko hitrejša priprava osnutka pomeni več dela pri pregledu.

## S katero ponudbo začeti?

Izberite tip ponudbe, ki se pogosto ponavlja, ima stabilen cenik in malo izjem. Na primer standardno servisno storitev, ponovno naročilo znanega izdelka ali paket s fiksnimi postavkami. Zapletene projektne ponudbe z unikatnimi konstrukcijami pustite za pozneje.

En tip ponudbe, en potrjevalec, ena meritev. Ko ta potek nekaj tednov deluje brez presenečenj, ga razširite na naslednji tip. Tako avtomatizacija prodajnih procesov raste korak za korakom, vsak pa ima za sabo meritev.

Če razmišljate širše, kako AI umestiti v podjetje skozi procese, kontekst, podatke in orodja, je dober okvir članek [kako uvesti AI v podjetje v štirih plasteh](https://aisistemi.si/blog/kako-uvesti-ai-v-podjetje-4-plasti). Ponudba je v tem okviru en proces, ki se ga splača urediti zgodaj, ker se njegova kakovost vidi pri vsaki stranki.

Orodja so pri tem drugotna. Potek lahko teče v orodjih za povezovanje, kot so Make, n8n ali Power Automate, v vašem obstoječem CRM ali v namenskem AI sistemu. Izbira orodja pride po tem, ko so gradiva, potrjevalec in meritev jasni.

## Pogosta vprašanja

<details>
<summary>Ali lahko AI ponudbo pošlje stranki samodejno?</summary>

Tehnično lahko, poslovno ni priporočljivo. Ponudba je zaveza podjetja: cena, rok, obseg in pogoji. Če sistem napačno prebere količino ali uporabi zastarel cenik, napaka pride do stranke s podpisom vašega podjetja. Zato je varnejši potek, v katerem AI pripravi osnutek z viri, imenovana oseba ga preveri, gumb za pošiljanje pa ostane pri človeku. Tak potek je še vedno avtomatizacija, ker sistem prevzame iskanje, primerjavo in sestavljanje. Človek obdrži samo odločitev. Ko se po daljšem obdobju izkaže, da so določeni tipi ponudb zelo standardni, lahko o večji samostojnosti razmislite, a šele na podlagi lastnih meritev.

</details>

<details>
<summary>Kaj potrebujem za avtomatizacijo ponudb, če nimam urejenega cenika?</summary>

Najprej cenik. Brez enega veljavnega vira cen bo sistem cene iskal v preteklih ponudbah, e-pošti ali dokumentih, kjer so lahko različne, zastarele ali vezane na posebne dogovore. Rezultat je osnutek, ki ga mora nekdo vsakič preveriti od začetka, kar odpravi smisel avtomatizacije. Ni treba, da je cenik popoln. Za začetek zadošča ena verzija za izbrani tip ponudbe, en lastnik, ki skrbi za spremembe, in datum veljavnosti. Ob tem zapišite pravila popustov. Če med urejanjem ugotovite, da vsak prodajnik dela po svoje, ste našli bolj nujno nalogo od AI: poenotiti način dela.

</details>

<details>
<summary>Kako AI prebere povpraševanje iz e-pošte ali priloge?</summary>

Jezikovni model iz besedila sporočila izlušči strukturirane podatke: izdelek ali storitev, količino, enoto, rok, lokacijo in posebne zahteve. Pri prilogah, kot so PDF, tabele ali risbe, je zanesljivost odvisna od oblike datoteke in orodja. Zato naj sistem vsak izpis pokaže prodajniku in označi polja, ki jih ni mogel prebrati ali pri katerih ni prepričan. Kjer podatek manjka, dobra zasnova pripravi vprašanje za stranko. Pred uvedbo preizkusite izluščenje na več resničnih preteklih povpraševanjih in preverite, kje se moti. Tako vidite, katera polja so zanesljiva in katera mora vedno preveriti človek.

</details>

<details>
<summary>Koliko časa prihrani priprava ponudb z AI?</summary>

Splošne številke, ki bi veljala za vaše podjetje, ni. Prihranek je odvisen od tega, kje pri vas čas dejansko odteka: pri razbiranju zahtev, iskanju preteklih ponudb, preverjanju cen ali čakanju na sodelavca. Če je največji zastoj čakanje na odobritev popusta, AI pri pisanju ne bo veliko spremenil. Zato pred začetkom izmerite izhodišče: koliko aktivnega časa vzame ena ponudba, koliko časa mine od povpraševanja do pošiljanja in koliko popravkov dobi osnutek. Iste meritve ponovite po uvedbi na enakem tipu ponudbe. Šele ta primerjava pove, ali potek pomaga. Pri tem upoštevajte tudi čas potrjevalca, ki ga nov potek prinese.

</details>

<details>
<summary>Kako se avtomatizacija ponudb poveže s CRM?</summary>

V CRM se ponudba zapiše na koncu poteka. Po potrditvi in pošiljanju sistem zapiše ponudbo, stranko, vrednost in status, praviloma tudi povezavo na dokument. Bistveno je, da se status »poslano« spremeni šele po človeškem dejanju, ne ob nastanku osnutka. Sicer CRM kaže ponudbe, ki jih stranka nikoli ni prejela. Paziti morate še na podvojene kontakte, ker iz e-pošte pogosto pride ista stranka z različnimi naslovi. V CRM zapišite samo podatke, ki jih potrebujete za ponudbo in nadaljnje spremljanje. Ko je zapis zanesljiv, lahko iz CRM kasneje spremljate tudi izid ponudb in te podatke vrnete v izbor preteklih primerov.

</details>

> Skupaj pregledamo eno zaključeno ponudbo in izberemo del za preizkus. [Rezervirajte brezplačen 30-minutni pregled procesa.](https://aisistemi.si/pregled-procesa)
