---
aliases:
  - blog-kaj-je-ai-agent
  - kaj je AI agent
  - AI agent vs chatbot
slug: kaj-je-ai-agent
plan_day: 5
opener_template_used: "scenarij-2os"
primary_kwd: kaj je ai agent
secondary_kwds:
  - ai agenti
  - ai agenti primeri
  - ai agent za podjetje
  - agent vs chatbot
  - agentna umetna inteligenca
cta_target: "https://aisistemi.si/pregled-procesa"
topic: AI osnove za vodje (paket 2026-12, dan 5)
tip: SEO+GEO
author: Jan Špan
author_url: https://aisistemi.si/o-nas
publisher: AI Sistemi
date: 2026-12-20
status: published
inline_cta_only: true
hero_image: hub/content/blog/heroes/2026-12-paket/out/kaj-je-ai-agent-hero.jpg
hero_base_image: hub/content/blog/heroes/2026-12-paket/out/kaj-je-ai-agent-base.png
title_tag: "Kako deluje AI agent in kdaj ga potrebujete?"
meta_description: "AI agent lahko glede na vsebino povpraševanja izbere naslednji korak. Poglejte, kdaj to pomaga in kdaj zadošča vnaprej določeno pravilo."
answer_block: "AI agent dobi nalogo in glede na ugotovitve sam izbira naslednje korake. Pri običajni avtomatizaciji vnaprej opišete, katero pravilo naj program uporabi. V obeh primerih lahko določite, da ponudbo pred pošiljanjem potrdi prodajnik."
entities:
  - AI agent
  - chatbot
  - avtomatizacija s pravili
  - Make
  - Microsoft Power Automate
  - veliki jezikovni model (LLM)
  - človek v zanki
  - revizijska sled
  - Anthropic
  - Uredba (EU) 2024/1689
  - digitalni omnibus o UI
  - AKOS
publication_action: NONE
---

# Kako deluje AI agent in kdaj ga potrebujete?

Stranka prosi za enako ponudbo kot lani. Agent poišče prejšnjo ponudbo in preveri današnji cenik. Če najde dve različni ponudbi, lahko prodajniku pripravi vprašanje za stranko. Če najde eno, lahko začne pripravljati osnutek.

**AI agent dobi nalogo in glede na ugotovitve sam izbira naslednje korake.** Pri običajni avtomatizaciji vnaprej opišete, katero pravilo naj program uporabi. V obeh primerih lahko določite, da ponudbo pred pošiljanjem potrdi prodajnik.

## Kaj je AI agent, povedano brez tehnike?

Agent ima tri sestavine: cilj, orodja in zanko.

Cilj je naloga, na primer »pripravi osnutek odgovora na to reklamacijo«. Orodja so sistemi, do katerih ima dostop: e-pošta, CRM, mapa s pogodbami, računovodski program. Zanka pomeni, da agent po vsakem koraku pogleda rezultat in se odloči, kaj naredi naslednje. Če v CRM ne najde stranke, jo poišče po e-poštnem naslovu. Če manjka številka naročila, jo poišče v priponki.

Za odločanje skrbi veliki jezikovni model (LLM), isti tip modela, ki poganja ChatGPT ali Claude. Razlika je v tem, kaj model sme. V klepetu vam predlaga besedilo. Kot agent lahko odpre datoteko, poizveduje po bazi in zapiše spremembo.

Anthropic v znanem zapisu [Building effective agents](https://www.anthropic.com/engineering/building-effective-agents) loči dve stvari. Delovni tok je sistem, kjer model in orodja tečejo po poteh, ki so vnaprej zapisane v kodi. Agent pa sam usmerja svoje korake in uporabo orodij. Ta ločnica je za podjetje uporabnejša od marketinških izrazov, kot je agentna umetna inteligenca.

V praksi zato preizkusite tudi nepopolna naročila. Če pri vprašanju manjka podatek, ali ga agent zahteva ali si ga izmisli?

## Kako se AI agent razlikuje od chatbota in avtomatizacije s pravili?

Vsa tri orodja lahko »odgovorijo na e-pošto«. Razlikujejo se v tem, kdo določi pot in kje nastane tveganje.

| | Chatbot | Avtomatizacija s pravili (Make, Power Automate) | AI agent |
|---|---|---|---|
| **Cilj** | Odgovoriti na vprašanje v pogovoru | Izvesti vnaprej določeno zaporedje korakov | Doseči opisan rezultat, pot izbere sam |
| **Orodja** | Praviloma samo besedilo in baza znanja | Točno tista, ki jih je nekdo povezal v scenarij | Nabor orodij, med katerimi izbira sproti |
| **Odločitve** | Kaj odgovoriti | Nobene, razen vnaprej zapisanih pogojev »če, potem« | Kateri korak, katero orodje, kdaj končati |
| **Tveganje** | Napačen ali izmišljen odgovor | Napaka v pravilu se ponavlja, dokler je nekdo ne opazi | Napačno dejanje v realnem sistemu, ki ga nihče ni predvidel |
| **Kdaj je pravi** | Pogosta vprašanja, notranje iskanje znanja | Stabilen proces z jasnimi pravili | Spremenljivi vhodi, ki zahtevajo presojo |

Avtomatizacija s pravili je predvidljiva. Ko račun prispe v nabiralnik, ga scenarij shrani v mapo in obvesti računovodjo. Vsakič enako. Ko pa račun pride v drugačni obliki, se tok ustavi ali naredi napako.

Če orodje pri neobičajnem računu zamenja datum dobave z datumom izdaje, sta lahko obe številki videti povsem verjetni. Računovodja naj preveri izvirnik. Več o takšnih napakah je v [razlagi napačnih odgovorov AI](https://aisistemi.si/blog/zakaj-ai-halucinira-kontekstno-breme).

Razlika je v tem, kako je tok zgrajen, ne v imenu platforme. Isto okolje lahko poganja fiksen scenarij ali agenta.

<figure class="blog-figure"><img src="/blog-images/kaj-je-ai-agent-detajl.webp" width="1536" height="1024" loading="lazy" alt="Tri skupine pisem v zelenem razdelilniku za pošto. Ena ovojnica je ločena od preostalih." /><figcaption>Pri razvrščanju pošte se dogovorite tudi, kaj naj agent naredi, če ne prepozna stranke.</figcaption></figure>

## Kakšni so realni primeri AI agentov v manjšem podjetju?

Spodnjih pet primerov je ilustrativnih. Vsak ima isto obliko: agent pripravi, človek potrdi.

1. **Razvrščanje povpraševanj.** Agent prebere novo e-pošto, prepozna, ali gre za povpraševanje, reklamacijo ali račun, poišče stranko v CRM in pripravi osnutek odgovora. Pošlje ga skrbnik stranke.
2. **Osnutek ponudbe.** Iz povpraševanja izlušči količine in roke, preveri veljavni cenik in pretekle ponudbe ter sestavi osnutek. Popuste in končno ceno potrdi vodja prodaje.
3. **Usklajevanje prejetih računov.** Primerja račun z naročilnico in dobavnico ter označi razlike v ceni ali količini. Knjiženje in plačilo ostaneta računovodji.
4. **Tedensko poročilo za vodstvo.** Zbere podatke iz CRM, projektnega orodja in prodajne evidence ter napiše povzetek z odstopanji. Vodja ga pregleda, preden gre na sestanek.
5. **Spremljanje zapadlih terjatev.** Vsak ponedeljek pregleda odprte postavke, preveri zgodovino komunikacije s stranko in pripravi osnutke opominov. Kateri gredo ven in s kakšnim tonom, odloči finance.

Pri vseh petih opravilih je odločilno, kaj se zgodi z osnutkom. Za začetek ga shranite ločeno. Za pošiljanje sporočil, vpis v poslovno evidenco ali odobritev plačila določite odgovorno osebo.

Agent je dober toliko, kolikor so dobri viri, do katerih ima dostop. Če cenik obstaja v treh različicah, bo agent izbral eno. Kako sistemu dati prave dokumente, razloži članek [kaj je RAG in kdaj ga potrebujete](https://aisistemi.si/blog/kaj-je-rag-in-kdaj-ga-potrebujete).

## Zakaj vsako dejanje agenta s posledico potrebuje imenovanega človeka?

Vodja prodaje lahko dovoli pripravo osnutka opomina. Toda če je stranka dolg že poravnala, je treba pred pošiljanjem preveriti še zadnje prilive. Kdo bo to pogledal in kdo lahko pošiljanje ustavi?

Za vsako dejanje, ki spreminja evidenco ali vpliva na stranko, določite, kdo ga sme potrditi. V preizkusu omejite dovoljenja na branje in pripravo osnutkov.

Druga polovica pravila je revizijska sled. Za vsako dejanje mora ostati zapis:

- kaj je agent prebral in katere vire je uporabil;
- kaj je predlagal;
- kdo je predlog potrdil, popravil ali zavrnil, in kdaj;
- kaj se je na koncu zgodilo v sistemu.

Če se izkaže, da je bil v ponudbi napačen popust, lahko iz zapisov ugotovite, kateri cenik je agent uporabil in kdo je ceno potrdil.

Anthropic v istem zapisu poudari, da večja samostojnost prinese tveganje kopičenja napak, zato priporoča obsežno testiranje v izoliranem okolju in ustrezne varovalke. Napaka v tretjem koraku se pri agentu prenese v četrtega in petega.

Preverjanje prilagodite posledicam napake. Pri osnutku internega poročila lahko vodja popravi številko. Pri opominu za že plačan račun bi moral nekdo poklicati stranko in pojasniti napako.

<figure class="blog-figure"><img src="/blog-images/kaj-je-ai-agent-shema.webp" width="1600" height="900" loading="lazy" alt="Kako agent pripravi odgovor stranki? Povpraševanje. Stranka prosi za enako ponudbo kot lani. Agent poišče prejšnje ponudbe. Izbira. Če jih najde več, pripravi vprašanje. Če najde eno, preveri današnje cene. Pregled. Prodajnik preveri osnutek in odloči, kaj bo poslal stranki." /><figcaption>Agent izbira naslednji korak glede na to, kaj najde v evidenci ponudb.</figcaption></figure>

## Kdaj AI agenta ne potrebujete?

Če poznate vsa pravila, preizkusite najprej najpreprostejši postopek.

Anthropic priporoča, da začnete z najpreprostejšo rešitvijo in zapletenost dodate šele, ko je res potrebna. Zapis izrecno doda, da to lahko pomeni, da agentnega sistema sploh ne zgradite. Agent namreč pogosto zamenja hitrost in stroške za boljši rezultat pri zahtevnih nalogah.

Agent je slaba izbira, kadar:

- se proces vsakič odvije enako in ga lahko zapišete v pravila; avtomatizacija s pravili bo cenejša in predvidljivejša;
- naloga se zgodi nekajkrat na leto in ni dovolj ponovitev, da bi preverili, ali deluje;
- nihče ne zna opisati, kakšen je dober rezultat;
- ni osebe, ki bi rezultat pregledala in imela pooblastilo, da ga ustavi;
- dejanja ni mogoče razveljaviti in ga ni mogoče pregledati, preden se zgodi;
- viri niso dostopni, dovoljeni ali urejeni.

Včasih zadošča en dober poziv v ChatGPT ali Copilotu z jasnim kontekstom. Včasih je treba najprej urediti proces, saj noben sistem ne popravi zmede, ki je nihče ne zna opisati. Pri tem pomaga članek o [treh največjih napakah pri uvajanju AI](https://aisistemi.si/blog/tri-najvecje-napake-pri-uvajanju-ai).

## Kako začeti z AI agentom za podjetje?

Izberite en ponavljajoč proces s spremenljivimi vhodi. Zapišite, kakšen je dober rezultat. Imenujte človeka, ki ga potrdi.

Potem agentu dajte najmanj pravic, ki jih potrebuje. Najprej samo branje in osnutki. Pisanje v sisteme šele, ko ste nekaj tednov primerjali njegove predloge s tem, kar bi naredil človek, in ko revizijska sled pokaže, kje se moti.

Merite preprosto: koliko časa vzame primer prej in potem, koliko popravkov potrebuje osnutek, kolikokrat človek predlog zavrne. Če popravki ne padajo, agent tega procesa ne razume dovolj dobro.

Širši okvir, v katerem agent dobi proces, kontekst, podatke in orodja, opisuje vodič o tem, [kako uvesti AI v podjetje v štirih plasteh](https://aisistemi.si/blog/kako-uvesti-ai-v-podjetje-4-plasti). Za osnovne pojme je dober začetek [umetna inteligenca za poslovne vodje](https://aisistemi.si/blog/kaj-je-umetna-inteligenca-za-poslovne-vodje).

## Pogosta vprašanja

<details>
<summary>Ali je ChatGPT AI agent?</summary>

Osnovni ChatGPT v pogovoru deluje kot klepetalnik: vi vprašate, on odgovori, odločitev o naslednjem koraku pa je vaša. Ko mu omogočite dostop do orodij, na primer brskanje po spletu, branje datotek ali povezavo s sistemi, lahko izvede več korakov zapored in se med njimi sam odloča. Takrat se približa agentu. Za podjetje je pomembno, kaj sistem sme narediti sam. Dokler le predlaga besedilo, je tveganje omejeno na slab odgovor. Ko lahko pošilja, zapisuje ali briše, potrebujete pravila o potrditvi in zapis vseh dejanj. Ime orodja vam tega ne pove, nastavitve pravic pa.

</details>

<details>
<summary>Ali AI agent nadomesti zaposlenega?</summary>

V realnem malem ali srednjem podjetju agent prevzame posamezne korake, ne celotne vloge. Najbolj prihrani pri iskanju po več sistemih, prepisovanju in prvem osnutku. Presoja, odgovornost do stranke in odločitve s posledico ostanejo pri človeku. Vloga se zato spremeni: zaposleni manj sestavlja in več pregleduje, popravlja ter odloča. To zahteva čas za pregled, ki ga je treba načrtovati, sicer potrditev postane le klik brez branja. Če pričakujete, da bo agent nekoga v celoti zamenjal, boste najverjetneje dobili sistem brez nadzora. Bolj realen cilj je, da ista ekipa opravi več primerov z manj ročnega preklapljanja.

</details>

<details>
<summary>Kaj je revizijska sled pri AI agentu?</summary>

Revizijska sled je zapis vsega, kar je agent naredil pri enem primeru: katere vire je prebral, katera orodja je uporabil, kaj je predlagal, kdo je predlog potrdil ali zavrnil in kaj se je na koncu zgodilo v sistemu. Služi trem namenom. Pri napaki pokaže, ali je kriv vir, agent ali človek, ki je potrdil brez branja. Omogoča izboljšave, saj vidite, kje se agent ponavljajoče moti. Pomaga pa tudi pri skladnosti, ker lahko pokažete, kdo je odobril dejanje. Sled naj bo shranjena zunaj agenta, da je ne more spremeniti. Pri visokotveganih sistemih AI Act v 12. členu zahteva samodejno beleženje dogodkov.

</details>

<details>
<summary>Ali mora AI agent, ki piše strankam, povedati, da je AI?</summary>

Če uporabnik neposredno komunicira z AI, mora ponudnik po 50. členu praviloma poskrbeti, da uporabnik to ve. Izjema je položaj, ko je uporaba očitna glede na okoliščine. Razlikujte med takim klepetom in pripravo osnutka, ki ga sodelavec sam pregleda in pošlje.

Vir za pravila preglednosti je [pojasnilo pristojnega ministrstva](https://www.gov.si/novice/2026-08-03-zacela-so-se-uporabljati-pravila-o-preglednosti-sistemov-umetne-inteligence/).

</details>

<details>
<summary>Kakšna je razlika med AI agentom in RPA ali Make scenarijem?</summary>

RPA in klasični scenariji v Make ali Power Automate izvajajo korake, ki jih je nekdo vnaprej zapisal. So hitri, poceni za izvajanje in predvidljivi, dokler se vhod ne spremeni. Ko se obrazec, oblika računa ali e-pošta spremeni, se tok ustavi ali naredi napako. AI agent zna obravnavati spremenljive vhode, ker sam presodi, kaj je v dokumentu in kateri korak sledi. Cena za to je manjša predvidljivost. V praksi se oboje pogosto kombinira: fiksni tok prenaša podatke med sistemi, agent pa naredi le korak, ki zahteva branje in presojo. Tak hibrid je navadno varnejši kot agent, ki vodi cel proces.

</details>

> Preverimo, kateri koraki v vašem postopku zahtevajo odločanje. [Rezervirajte brezplačen 30-minutni pregled procesa.](https://aisistemi.si/pregled-procesa)
