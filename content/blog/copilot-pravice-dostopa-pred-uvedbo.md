---
aliases:
  - blog-copilot-pravice-dostopa-pred-uvedbo
  - copilot pravice dostopa
  - priprava na microsoft 365 copilot
slug: copilot-pravice-dostopa-pred-uvedbo
plan_day: 20
opener_template_used: "scenarij-2os"
primary_kwd: copilot pravice dostopa
secondary_kwds:
  - copilot varnost podatkov
  - oversharing sharepoint
  - priprava na microsoft 365 copilot
  - copilot uvedba
cta_target: "https://aisistemi.si/pregled-procesa"
topic: Microsoft 365 Copilot, pravice dostopa in priprava podatkov pred uvedbo
tip: GEO
author: Jan Špan
publisher: AI Sistemi
date: 2027-01-04
status: draft
inline_cta_only: true
hero_image: hub/content/blog/heroes/2026-12-paket/out/copilot-pravice-dostopa-pred-uvedbo-hero.jpg
hero_base_image: hub/content/blog/heroes/2026-12-paket/out/copilot-pravice-dostopa-pred-uvedbo-base.png
title_tag: "Kaj preveriti v SharePointu pred uvedbo Copilota?"
meta_description: "Kdo lahko odpre datoteke s plačami in pogodbami? Pred uvedbo Microsoft 365 Copilota preverite dovoljenja v SharePointu, skupine in stare povezave."
answer_block: "Microsoft 365 Copilot pri iskanju po dokumentih upošteva obstoječa dovoljenja uporabnika. Če je mapa s plačami pomotoma deljena s celotno organizacijo, je treba najprej omejiti dostop do mape."
entities:
  - Microsoft 365 Copilot
  - Microsoft Graph
  - SharePoint
  - OneDrive
  - Microsoft Teams
  - SharePoint Advanced Management
  - poročila o upravljanju dostopa do podatkov
  - Everyone except external users
  - Restricted Content Discovery
  - Restricted Access Control
  - Microsoft Purview
  - oznake občutljivosti
  - pravica EXTRACT
  - pilotna skupina
publication_action: NONE
---

# Kaj preveriti v SharePointu pred uvedbo Copilota?

Ali lahko sodelavec iz prodaje odpre preglednico s plačami? Preden uvedete Copilot, preverite, kdo ima dostop do kadrovske mape. Če ste jo nekoč delili z vsem podjetjem, lahko pravice še vedno veljajo.

**[Microsoft 365 Copilot](https://learn.microsoft.com/en-us/copilot/microsoft-365/microsoft-365-copilot-privacy) pri iskanju po dokumentih upošteva obstoječa dovoljenja uporabnika. Če je mapa s plačami pomotoma deljena s celotno organizacijo, je treba najprej omejiti dostop do mape.**

## Zakaj Copilot vidi več, kot ste pričakovali?

Pri pregledu poiščite tudi skupine, v katere je zaposleni vključen posredno. Morda je pred dvema letoma pomagal pri pogodbi z dobaviteljem in po koncu projekta ostal član ekipe. Če ima ta ekipa še vedno dostop do novih pogodb, lahko do njih pride tudi danes.

Vprašanje za vodjo nabave je, ali prodajnik za svoje delo potrebuje celotno pogodbo ali samo veljavne prodajne pogoje. Šele ko poznate odgovor, lahko skrbnik smiselno prilagodi pravice.

## Kje se v Microsoft 365 najpogosteje skriva preveč odprt dostop?

Pri pregledu spletnih mest v SharePointu si pomagajte z [Microsoftovim seznamom tveganj](https://learn.microsoft.com/en-us/sharepoint/get-ready-copilot-sharepoint-advanced-management). Preverite zlasti naslednje.

- široko deljenje s povezavami »Anyone«, »Everyone« in povezavami za celotno organizacijo,
- velike skupine z več pravicami, kot jih potrebujejo,
- prekinjeno dedovanje pravic in zapletene modele dostopa,
- občutljivo vsebino s šibko zaščito,
- strani brez oznake ali javne strani,
- strani brez lastnika, neaktivne ali nepregledane strani.

Začnite s konkretnim dokumentom. Skrbnik naj preveri, kdo lahko odpre datoteko, iz katere skupine dobi dostop in katere povezave še delujejo. Po spremembi naj z ustreznim preskusnim računom preveri tudi, ali imajo pooblaščeni uporabniki še vedno dostop.

<figure class="blog-figure"><img src="/blog-images/copilot-pravice-dostopa-pred-uvedbo-detajl.webp" width="1536" height="1024" loading="lazy" alt="Medeninast ključ je v ključavnici delno odprtega zelenega predala z mapami." /><figcaption>Preglejte tudi stare povezave, ki še omogočajo dostop do dokumentov.</figcaption></figure>

## Kaj počistiti pred uvedbo Copilota?

Šest področij. Začnite pri povezavah, ker jih je najlažje popraviti.

| Področje | Kaj preveriti | Kaj narediti | Kdo odloča |
|---|---|---|---|
| Deljene povezave | Povezave »Kdorkoli s povezavo« (Anyone) in »Ljudje v organizaciji« na občutljivih datotekah | Odstranite nepotrebne povezave, privzeto vrsto povezave nastavite na »Določeni ljudje« | Skrbnik M365 z lastniki strani |
| Skupina »Vsi razen zunanjih uporabnikov« | Strani in mape, kjer ima dostop celotna organizacija | Zamenjajte z imenovano skupino ljudi, ki dostop res potrebujejo | Lastnik strani |
| Stari timi in strani | Timi brez lastnika, neaktivni timi, nekdanji projektni člani | Določite lastnika, odstranite odvečne člane ali arhivirajte | Vodja oddelka |
| Občutljive mape | Plače, kadrovske mape, pogodbe, finance, pravne zadeve | Zaprite dostop na ozko skupino, po potrebi začasno izključite iz iskanja s Copilotom | Direktor in vodja kadrovske |
| Oznake občutljivosti | Ali obstajajo, ali so uporabljene na dokumentih in ne samo na timih | Uvedite osnovne oznake, za najbolj zaupne vsebine nastavite šifriranje | Direktor z IT |
| Pilotna skupina | Kdo začne prvi in kdo poroča o nepričakovanih zadetkih | Izberite 5 do 15 ljudi iz različnih oddelkov, dogovorite pot za prijavo napak | Direktor |

Pri [oznakah občutljivosti](https://learn.microsoft.com/en-us/purview/ai-m365-copilot-considerations) ločite oznako spletnega mesta od zaščite posamezne datoteke. Oznaka spletnega mesta se na dokumente ne prenese samodejno. Pri šifriranih datotekah posebej preverite dovoljenja za uporabo vsebine.

## Katera orodja Microsoft ponuja za pregled pravic?

Skrbnik lahko v [SharePoint Advanced Management](https://learn.microsoft.com/en-us/sharepoint/get-ready-copilot-sharepoint-advanced-management) preveri poročila o deljenju, spletna mesta brez lastnika in skupine s širokim dostopom. Najprej preverite, katere funkcije so na voljo z vašimi licencami.

[Restricted Content Discovery](https://learn.microsoft.com/en-us/sharepoint/restricted-content-discovery) omeji prikaz vsebin iz izbranih spletnih mest pri iskanju po organizaciji in v Copilotu. Če ima uporabnik dovoljenje in neposredno povezavo do dokumenta, ga lahko še vedno odpre. Pri nujni omejitvi dostopa zato uredite dovoljenja na samem viru.

## Zakaj začeti s pilotno skupino?

Ker pilot pokaže to, česar poročila ne.

Poročila vam povedo, kje so pravice preširoke. Ne morejo pa napovedati, kaj bo zaposleni v prodaji ali računovodstvu dejansko vprašal sredi delovnega dne in katere dokumente bo Copilot ob tem potegnil iz map, na katere ste že zdavnaj pozabili. Pilotna skupina iz prodaje, računovodstva in operative v nekaj tednih odkrije zadetke, ki jih nihče ni pričakoval.

Pogoj je en: ljudje morajo vedeti, kam sporočiti nenavaden zadetek. Če prodajnik v odgovoru zagleda plačno listo in to pove samo sodelavcu za sosednjo mizo, pilot ni opravil svojega dela.

Dogovorite preprosto pot. En naslov, en obrazec ali en kanal v Teams. Vsak zadetek, ki ne bi smel biti viden, gre k skrbniku, ki zapre dostop na izvoru.

Pilot ima še eno korist. Pokaže, kje Copilot sploh pomaga. Copilot brez urejenih virov daje povprečne odgovore, kar smo opisali v članku o [treh največjih napakah pri uvajanju AI](https://aisistemi.si/blog/tri-najvecje-napake-pri-uvajanju-ai). Če ne veste, ali je Copilot sploh pravo orodje za vaše podjetje, najprej preberite [primerjavo ChatGPT, Claude in Copilot](https://aisistemi.si/blog/chatgpt-claude-copilot-katerega-izbrati).

Pilot torej preveri dve stvari hkrati: varnost in uporabnost. Obe potrebujeta lastnika.

<figure class="blog-figure"><img src="/blog-images/copilot-pravice-dostopa-pred-uvedbo-shema.webp" width="1600" height="900" loading="lazy" alt="Zaposleni opozori skrbnika, vodja preveri upravičenost dostopa, skrbnik pa popravi dovoljenja in preveri povezave." /><figcaption>Ko uporabnik opazi zaupni dokument, naj ve, komu naj to sporoči.</figcaption></figure>

## Kdo v podjetju mora odločati o dostopu?

Ne samo IT.

Skrbnik zna nastaviti pravice. Ne more pa sam presoditi, ali mora vodja prodaje videti marže po strankah ali samo cenik, ali sme računovodstvo brati vse pogodbe ali samo tiste, ki jih knjiži. Ne ve, katere pogodbe so zaupne in katere javne. To veste vi, vodje oddelkov in lastniki procesov.

Praktično to pomeni tri vloge:

- **Direktor** odloči, katere vrste podatkov so zaupne in kdo jih sme videti.
- **Lastniki strani in timov** pregledajo člane in povezave na svojih straneh.
- **Skrbnik Microsoft 365** pripravi poročila, nastavi privzete vrednosti in zapre, kar lastniki označijo.

Po spremembi v evidenco vpišite še datum naslednjega pregleda. Pri projektni skupini je to lahko dan, ko pogodba poteče.

## Pogosta vprašanja

<details>
<summary>Ali Microsoft 365 Copilot lahko vidi plače in kadrovske podatke?</summary>

Copilot vidi samo tisto, kar sme videti uporabnik, ki ga sprašuje. Če ima zaposleni dostop do mape s plačami, ker je bila nekoč deljena s celotno organizacijo ali je v timu, ki ga nihče ni počistil, lahko Copilot iz te mape sestavi odgovor. Če dostopa nima, ga Copilot ne bo dobil. Microsoft to opisuje v dokumentaciji o zasebnosti Copilota: prikaže samo podatke, do katerih ima posameznik vsaj pravico za ogled. Zato je pred uvedbo smiselno preveriti, kdo jih danes sme odpreti. Odgovor najdete v poročilih o upravljanju dostopa v skrbniškem središču SharePoint in s pregledom članov kadrovskih strani.

</details>

<details>
<summary>Ali Copilot spreminja obstoječe pravice dostopa v Microsoft 365?</summary>

Ne. Copilot uporablja iste kontrole dostopa kot druge storitve Microsoft 365. Semantično kazalo, ki ga Copilot uporablja za iskanje, spoštuje mejo dostopa trenutnega uporabnika. Copilot torej ne doda nobene pravice in nobene ne odvzame. Spremeni se samo to, kako hitro lahko uporabnik najde vsebino, do katere je imel dostop že prej. Prav zato je priprava pravic pred uvedbo tako pomembna. Vse, kar je bilo deljeno preširoko, je bilo tveganje že pred Copilotom, le da ga je bilo težje opaziti. Če želite dostop omejiti, ga morate spremeniti na izvoru, v SharePointu, OneDrivu ali Teams.

</details>

<details>
<summary>Kaj je oversharing v SharePointu in kako ga najdem?</summary>

Oversharing pomeni, da ima do vsebine dostop več ljudi, kot jih ga potrebuje. Najpogosteje nastane s povezavami »Kdorkoli« ali »Ljudje v organizaciji«, s skupino »Vsi razen zunanjih uporabnikov« na straneh, z javnimi timi in s stranmi brez lastnika. Microsoft ponuja za iskanje poročila o upravljanju dostopa do podatkov v skrbniškem središču SharePoint. Pokažejo osnovno sliko pravic, vse strani posameznega uporabnika in strani z največ deljenimi povezavami v zadnjih 28 dneh. Ta poročila so del SharePoint Advanced Management, ki je po Microsoftovih smernicah vključen v licenco Microsoft 365 Copilot.

</details>

<details>
<summary>Ali lahko občutljivo stran skrijem pred Copilotom, ne da bi spremenil pravice?</summary>

Za nekatera iskanja lahko omejite odkrivanje vsebin z nastavitvijo Restricted Content Discovery. Uporabnikom z dovoljenjem ostane neposreden dostop do dokumenta.

</details>

<details>
<summary>Kako velika naj bo pilotna skupina za uvedbo Copilota?</summary>

Microsoft ne predpisuje števila. Naše priporočilo za podjetje z 10 do 200 zaposlenimi je 5 do 15 ljudi iz različnih oddelkov, na primer prodaje, računovodstva in operative. Mešana skupina pomaga, ker vsak oddelek sprašuje drugače in odkrije druge preveč odprte mape. Pomembnejša od velikosti je dogovorjena pot za prijavo zadetkov, ki ne bi smeli biti vidni. Določite enega skrbnika, ki takšen zadetek prejme in zapre dostop na izvoru. Pilot naj traja dovolj dolgo, da ga ljudje uporabijo pri vsakdanjem delu, in naj se konča z odločitvijo, ali razširiti, popraviti ali počakati.

</details>

> Dogovorimo se, pri kateri skupini dokumentov boste preverili dostop. [Rezervirajte brezplačen 30-minutni pregled procesa.](https://aisistemi.si/pregled-procesa)
