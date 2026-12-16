---
aliases:
  - blog-n8n-make-ali-power-automate
  - n8n ali make
  - primerjava orodij za avtomatizacijo
slug: n8n-make-ali-power-automate
plan_day: 21
opener_template_used: "anti-vprasanje"
primary_kwd: n8n ali make
secondary_kwds:
  - power automate licence
  - n8n ai
  - make avtomatizacija
  - avtomatizacija poslovnih procesov orodja
cta_target: "https://aisistemi.si/pregled-procesa"
topic: avtomatizacija poslovnih procesov, izbira orodja
tip: SEO+GEO
author: Jan Špan
publisher: AI Sistemi
date: 2027-01-05
status: draft
inline_cta_only: true
hero_image: hub/content/blog/heroes/2026-12-paket/out/n8n-make-ali-power-automate-hero.jpg
hero_base_image: hub/content/blog/heroes/2026-12-paket/out/n8n-make-ali-power-automate-base.png
publication_action: NONE
title_tag: "n8n, Make ali Power Automate za avtomatizacijo dela?"
meta_description: "Na primeru prenosa spletnih naročil primerjajte obračun, gostovanje in vzdrževanje v n8n, Make in Power Automate. Kdo bo ukrepal, če se prenos ustavi?"
answer_block: "Za prenos naročil preverite tri stvari. Ali se orodje poveže s trgovino in računovodstvom? Kako obračuna prenos tisoč naročil? Kdo izve, če eno od njih obtiči?"
entities:
  - n8n
  - n8n Community Edition
  - Make
  - Microsoft Power Automate
  - Power Automate Premium
  - Power Automate Process
  - Microsoft 365
  - standardni in premium konektorji
  - AI Builder
  - Copilot Studio
  - GDPR
  - samostojno gostovanje
  - lastnik toka
---

# n8n, Make ali Power Automate za avtomatizacijo dela?

Kaj se zgodi z naročili iz spletnega obrazca, če sodelavec, ki je nastavil prenos, zapusti podjetje? Pri vsakem od treh orodij preverite, pod katerim računom deluje prenos, kdo ga lahko prevzame in kdo dobi obvestilo ob napaki.

**Za prenos naročil preverite tri stvari. Ali se orodje poveže s trgovino in računovodstvom? Kako obračuna prenos tisoč naročil? Kdo izve, če eno od njih obtiči?**

## V čem se n8n, Make in Power Automate dejansko razlikujejo?

Vsa tri orodja počnejo isto osnovno stvar. Ko se nekaj zgodi v enem sistemu, sprožijo korake v drugih. Prispe e-pošta s prilogo, tok jo shrani, izlušči podatke, zapiše vrstico v tabelo in obvesti vodjo.

Razlike so v tem, kako plačate, kje tečejo podatki in kdo skrbi, da stvar čez pol leta še deluje.

| Merilo | n8n | Make | Power Automate |
|---|---|---|---|
| Obračun | Pri n8n Cloud po izvedbah | Po kreditih za dejanja | Glede na uporabnika ali proces in zahtevane funkcije |
| Samostojno gostovanje | Da. Community Edition je brezplačna za lasten strežnik; paket Business je trenutno na voljo samo kot samostojno gostovan. | Ne. Platforma teče pri ponudniku (AWS, EU ali Severna Amerika). Agent za lokalne sisteme samo v paketu Enterprise. | Ne. Tokovi tečejo v Microsoftovem oblaku. Do lokalnih podatkov dostopate prek on-premises data gateway (vključen v Premium in Process). |
| Kje preverite lokacijo podatkov | Pri ponudniku oblaka ali pri svojem skrbniku | V nastavitvah organizacije in pogodbi | V nastavitvah okolja in pogojih povezanih storitev |
| Ujemanje z Microsoft 365 | Dobri povezovalniki, a zunanje orodje. | Dobri povezovalniki, a zunanje orodje. | Najtesnejše. Standardni konektorji so vključeni v M365, premium konektorji ne. |
| AI koraki | Povezava z več ponudniki modelov (OpenAI, Anthropic, Google), agenti, spomin, MCP. | AI agenti (beta), AI Toolkit, lasten ključ za model ali Makov AI ponudnik. | AI Builder (krediti so vključeni v Premium), agenti v Copilot Studio s predplačanimi krediti. |
| Kaj preizkusiti | Obdelavo naročila z več postavkami | Porabo kreditov za vse postavke | Ali paket vključuje oba potrebna priključka |
| Kdo vzdržuje | Pri samostojnem gostovanju vi: posodobitve, varnostne kopije, varnost strežnika. | Platformo ponudnik, scenarije vi. | Platformo Microsoft, pravice in okolja vaš M365 skrbnik, tokove vi. |

Tabela odgovori na vprašanje, kaj orodje zna. Ne pove pa, koliko vas bo stalo v praksi.

## Kaj pomeni model obračuna za vaš račun?

Recimo, da prejmete tisoč naročil na mesec. Vsako sproži en zagon, v njem pa preverite zalogo, ustvarite naročilo in pošljete potrdilo.

[n8n Cloud](https://n8n.io/pricing/) šteje izvedbe delovnega toka. Če vsako naročilo obdelate v eni izvedbi, jih potrebujete tisoč. Prištejte še ponovne zagone ob napakah.

Pri [Make](https://www.make.com/en/pricing) dejanje modula praviloma porabi en kredit. Za tri takšna dejanja po enkrat na naročilo bi porabili 3.000 kreditov. Če zalogo preverjate za vsako postavko posebej, upoštevajte še število postavk, sprožilce in morebitne drugače obračunane module.

Pri [Power Automate](https://www.microsoft.com/en-us/power-platform/products/power-automate/pricing) najprej preverite, kdo bo uporabljal tok, kako se sproži in ali zahteva plačljive priključke. [Pravice iz naročnine Microsoft 365](https://learn.microsoft.com/en-us/power-platform/admin/power-automate-licensing/deep-dive-on-specific-license) so omejene.

Pri lastnem gostovanju n8n ocenite še ure skrbnika za posodobitve, varnostne kopije in obnovitev po napaki.

<figure class="blog-figure"><img src="/blog-images/n8n-make-ali-power-automate-detajl.webp" width="1536" height="1024" loading="lazy" alt="Kratek zelen kabel povezuje dve medeninasti vtičnici na temni plošči." /><figcaption>Pri primerjavi stroškov preverite, kaj ponudnik zaračuna ob vsakem novem naročilu.</figcaption></figure>

## Kje so podatki in kaj to pomeni za GDPR?

Za mnoga slovenska podjetja je to odločilno vprašanje. Tokovi pogosto prenašajo osebne podatke strank, zaposlenih ali pacientov.

Narišite pot enega naročila od obrazca do računovodstva. Kje ostanejo naslov kupca, povzetek naročila in dnevnik neuspešnih prenosov? Če n8n gostite sami in povzetek pošljete zunanji storitvi AI, ga obdeluje tudi ta ponudnik.

Za vsako storitev preverite pogodbo, namen obdelave, roke hrambe, dostope in morebitne prenose izven EGP. Sama izbira evropskega strežnika še ne zadošča za [skladnost z GDPR](https://eur-lex.europa.eu/eli/reg/2016/679/oj/eng/).

## Kdaj izbrati katero orodje glede na profil podjetja?

Oglejmo si štiri možnosti.

**Pri delu v Microsoft 365** najprej preverite Power Automate. Za prenos priloge iz Outlooka v SharePoint je lahko dovolj že obstoječi paket. Pri povezavi z računovodstvom naj skrbnik preveri točen priključek.

**Manjša ekipa brez IT z več spletnimi orodji.** CRM, spletna trgovina, orodje za e-novice, Google Workspace, obrazci. Izberite Make. Vizualni urejevalnik je najbolj razumljiv netehničnim uporabnikom in povezave med priljubljenimi spletnimi orodji so hitre. Pazite na tokove, ki obdelujejo dolge sezname, ker tam porabite največ kreditov.

**Podjetje z razvijalcem ali stalnim tehničnim partnerjem.** Občutljivi podatki, želja po lastnem strežniku, AI koraki z različnimi modeli, lastni API-ji. Izberite n8n, samostojno gostovan. Dobite največ nadzora in prilagodljivosti. Plačate pa z odgovornostjo za strežnik, ki je ne smete prepustiti naključju.

**Podjetje, ki še ne ve, kaj bi avtomatiziralo.** Ne izberite nobenega. Najprej zapišite en proces od sprožilca do rezultata. Orodje bo potem skoraj samo izbralo sebe. Članek o [digitalizaciji podjetja brez jasnih procesov](https://aisistemi.si/blog/digitalizacija-podjetja-brez-procesov) razloži, zakaj tehnologija zmede ne odpravi sama.

Kombinacije so mogoče. Power Automate za tokove znotraj M365, n8n za AI korake na lastnem strežniku. Vsako dodatno orodje pa pomeni še eno mesto, kjer lahko kaj tiho odpove.

## Kdaj pri prenosu naročil potrebujete AI?

Šifro izdelka, količino in naslov iz obrazca lahko prenesete neposredno. Pri opombi »drugo škatlo dostavite naslednji petek na stari naslov« pa lahko AI označi, da sta datum in naslov nejasna. Naročilo naj počaka, dokler sodelavec ne potrdi obeh podatkov.

Ena stvar velja za vse tri. AI korak v toku ne uredi neurejenih podatkov. Če ponudbe prihajajo v petih oblikah in nihče ne ve, katera cena velja, bo model hitro in samozavestno izbral napačno.

## Kdo ukrepa, če se prenos naročil ustavi?

Vzemimo običajen potek. Nekdo v podjetju v petek popoldne zgradi tok, ki prevzema naročila iz spletnega obrazca in jih zapiše v tabelo. Deluje. Čez osem mesecev ta oseba odide, njen račun se zapre, tok pa se ustavi. Nihče ne ve, da je obstajal. Naročila se tri tedne kopičijo v nabiralniku, ki ga nihče ne bere.

To se lahko zgodi v n8n, Make ali Power Automate. Orodje pri tem nima vloge.

Zato za vsak tok, ki vpliva na stranko, denar ali rok, zapišite pet stvari:

1. Kaj ga sproži in kaj je rezultat.
2. Katere podatke prenaša, tudi osebne.
3. Kdo je lastnik in kdo ga nadomešča.
4. Kaj se zgodi ob napaki in kdo dobi obvestilo.
5. Pod katerim računom teče: osebnim ali skupnim servisnim.

Preizkusite tudi ponovni zagon. Če je bilo naročilo že ustvarjeno, potrdilo pa ni odšlo, mora postopek prepoznati obstoječo številko naročila in preprečiti dvojni vpis.

<figure class="blog-figure"><img src="/blog-images/n8n-make-ali-power-automate-shema.webp" width="1600" height="900" loading="lazy" alt="Pri prenosu naročil določite, pod katerim računom deluje, kdo prejme obvestilo ob napaki in kdo nadomešča skrbnika." /><figcaption>Preverite tudi, kaj se zgodi z novimi naročili med odsotnostjo skrbnika.</figcaption></figure>

## Kako se odločiti ta teden?

Izberite en proces, ki se ponavlja vsaj tedensko. Zapišite ga v petih vrsticah zgoraj. Nato preverite tri stvari: kje že delate (M365 ali spletna orodja), ali imate nekoga, ki lahko vzdržuje strežnik, in ali tok prenaša osebne podatke v AI model.

Ti trije odgovori izberejo orodje namesto vas. Prvi tok naj bo majhen, z enim lastnikom in obvestilom ob napaki.

## Pogosta vprašanja

<details>
<summary>Ali je n8n res brezplačen?</summary>

Za interno uporabo lahko sami gostite izdajo Community Edition pod pogoji licence n8n. Prištejte še strežnik, vzdrževanje in delo skrbnika. Preverite, ali izdaja vključuje funkcije, ki jih potrebujete za delo v skupini.

</details>

<details>
<summary>Ali Microsoft 365 že vključuje Power Automate licence?</summary>

Nekateri paketi Microsoft 365 vključujejo omejene pravice za Power Automate s standardnimi priključki. Skrbnik naj za izbrani tok preveri način zagona, uporabnike, priključke in morebitno zahtevo po dodatni licenci.

</details>

<details>
<summary>Kako Make obračunava avtomatizacijo?</summary>

Dejanje modula praviloma porabi en kredit. Pri nekaterih modulih se obračun razlikuje. Za oceno mesečnega stroška preverite porabo pri naročilu z eno postavko in pri večjem naročilu.

</details>

<details>
<summary>Ali lahko z n8n ali Make gradim AI agente?</summary>

Da, oba omogočata AI korake in agente, vendar z različno stopnjo odprtosti. n8n povezuje več ponudnikov jezikovnih modelov, kot so OpenAI, Anthropic in Google, podpira agente z orodji in spominom ter strežnike MCP. Ker ga lahko samostojno gostite, imate več nadzora nad tem, kje teče logika. Make ponuja AI agente in AI Toolkit, ki ju lahko poganjate z lastnim ključem za model ali prek Makovega AI ponudnika; del teh funkcij je bil ob preverbi označen kot beta. Pri obeh velja isto pravilo: agent, ki samostojno pošilja e-pošto strankam ali spreminja podatke v sistemu zapisa, potrebuje jasno mejo in človeški pregled pred pošiljanjem ali vpisom v evidenco. Začnite z agentom, ki pripravi osnutek, ne z agentom, ki odloča.

</details>

<details>
<summary>Kaj naj podjetje naredi, ko ugotovi, da ima veliko tokov brez lastnika?</summary>

Popišite aktivne tokove, preverite zgodovino zagonov in poiščite ljudi, ki uporabljajo rezultate. Za pomembne prenose določite odgovorno osebo in namestnika. Pred posegom preverite odvisnosti, pripravite ročni postopek in spremembo preizkusite v ločenem okolju.

</details>

> Skupaj narišemo pot naročila in preverimo, kaj se mora zgoditi ob napaki. [Rezervirajte brezplačen 30-minutni pregled procesa.](https://aisistemi.si/pregled-procesa)
