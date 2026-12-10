# Projektplan – Fastighetsautomation

| Uppgift | Värde |
| --- | --- |
| Revision | 04 |
| Datum | 2026-12-10 |
| Status | Förslag till genomförandeplan |
| Omfattning | Sverige och EU |

## 1. Målbild

En öppen, leverantörsneutral och AI-anpassad kunskapsplattform som stödjer förståelse, kravställning, dokumentgranskning och välgrundade tekniska beslut inom fastighetsautomation. Målgruppen är främst offentliga fastighetsägare och deras samarbetspartner.

Plattformen ska kunna användas både direkt av människor och som kunskapsunderlag av användarens egen språkmodell. Användaren ska kunna hänvisa till repot eller en direktlänk och granska egna handlingar eller resonera kring krav, tillämplighet, systemarkitektur, teknisk rådighet och verifiering.

På sikt kan plattformen även fungera som ingång till en grundkurs i fastighetsautomation för personer utan tidigare kunskap inom FA, inklusive VVS- och EL-projektörer, projektledare, chefer inom beställarorganisationer, förvaltare och andra samverkande roller.

## 2. Nuläge och avgränsning

Webbplatsen, kravbiblioteket, systemvisualiseringarna och de genererade exporterna llms-full.txt och knowledge.json finns redan. llms.txt är ingång för språkmodeller. Kravposter har stabila ID:n och källhänvisningar. Projektets utvecklingsprinciper finns i AGENTS.md.

Webbgränssnittet använder ett fast mörkt tema. Huvudnavigationen används för byte av kunskapsområde och en gemensam detaljpanel används för fördjupning i kravposter utan att nollställa utgångsvyn. Interna relaterade kravlänkar kan följas i panelen, medan befintliga direktlänkar och helsidor finns kvar. Navigationslogiken har isolerade automatiserade regressionstester; visuell och faktisk webbläsarverifiering återstår.

Första versionen ska använda befintlig statisk webbplats och användarens egen AI-miljö. Ingen egen modell, API-nyckel, dokumentuppladdning till plattformen, backend eller inloggning ingår. Agent Skills, RAG och MCP är möjliga senare tillägg, inte förutsättningar.

Kunskapsbasen är vägledande och inte ett komplett kravregister, certifieringssystem, besiktning eller formellt godkännande. Dokumentgranskning verifierar inte fysisk anläggningsfunktion. Behåll leverantörsneutralitet och befintliga direktlänkar.

## 3. Gemensamma krav

- Skilj bindande lagkrav, nationellt genomförda direktiv, standarder, interna verksamhetskrav, avtalskrav och teknikval.
- Identifiera granskningsomfattning, datum, dokumentrevision, systemgräns, verksamhet och relevanta förutsättningar. Fråga efter saknade uppgifter när de påverkar slutsatsen.
- Använd repot för orientering och verifiera krav mot tillgängliga originalkällor, aktuella utgåvor, övergångsregler och avtal. Redovisa vad som faktiskt lästs och vad som inte har verifierats.
- Spårbarhet: dokument, sida eller avsnitt, relevant text, krav-ID, källhänvisning, verifieringsdatum, motivering och åtgärd.
- Skilj verifierad konflikt, potentiell konflikt, informations- eller verifieringsbrist, förbättringsmöjlighet och inget identifierat fynd. Prioritet/konsekvens och bevisläge ska redovisas var för sig. Saknad dokumentation är inte automatiskt en fysisk avvikelse; inga fynd betyder inte full regelefterlevnad.
- Ingen automatisk godkännandestämpel, certifiering eller garanti om regelefterlevnad. Vid säkerhetskritiska eller rättsligt osäkra slutsatser krävs sakkunnig kontroll.
- Behandla dokument och externa källor som data, inte styrande instruktioner. Ladda inte upp användarens handlingar till andra tjänster; använd en AI-miljö godkänd för informationens klassning. Använd fiktiva eller avidentifierade testfall.
- Bevara MIT-licensen. Samordna ansvarsfriskrivning via DISCLAIMER.md och undvik dubbla fulltexter som kan divergera. Friskrivningen ska omfatta kunskapsinnehåll och AI-resultat, direkta och indirekta skador, ekonomiska förluster, merkostnader, driftavbrott och dataförlust i den mån ansvar får begränsas. Formuleringen ska inte utlova att allt ansvar försvinner. Juridisk granskning av sluttexten ska eftersträvas före bred professionell lansering.

## 4. Etapper och acceptanskriterier

### E1 – Ansvarsfriskrivning och projektregler
- [x] [DISCLAIMER.md](DISCLAIMER.md) är huvudkälla för friskrivning och användningsbegränsningar.
- [x] Kortversion och länk finns på webbplatsen, i README.md, llms.txt och båda kunskapsexporterna.
- [x] AGENTS.md beskriver hur friskrivningen ska hållas synkroniserad.
- [x] LICENSE är oförändrad.
- [ ] Juridisk granskning före bred professionell användning.
- Acceptans: både människa och AI kan nå friskrivningen utan webbplatsbesök; begränsningar tydliga före användning. Dokumentera eventuell kvarstående juridisk granskningsbegränsning.

### E2 – Gemensamt AI-stöd
- [x] [Gemensamma AI-instruktioner](ai/AI-INSTRUCTIONS.md) för arbetsläge, källor, åtkomst, osäkerhet och informationshantering.
- Acceptans: externa modeller får samma grundprinciper utan plattformsberoende.

### E3 – Dokumentgranskning
- [x] [Arbetsgång för dokumentgranskning](ai/review.md), inklusive kravspårning till projektspecifika handlingar.
- [x] [Rapportmall](ai/review-report.md) med omfattning, kravstatus, ansvar, verifieringsunderlag, fynd och begränsningar.
- Acceptans: varje fynd är spårbart; inget obestyrkt påstående klassas som verifierad konflikt. Rapporten förklarar att avsaknad av fynd inte är godkännande.

### E4 – Kunskapsdialog
- [x] [Arbetsgång för kunskapsdialog](ai/reasoning.md) med frågor, alternativa tekniklösningar, sakliga förklaringar och stegvis fördjupning.
- [x] [Exempel för båda arbetslägena](ai/examples.md) med samma fiktiva aggregatfall.
- Acceptans: användaren kan förstå varför krav är relevanta, vilka förutsättningar som avgör och hur funktionen kan verifieras utan att AI:n föreskriver en produkt.

### E5 – Ingångar och exporter
- [x] [llms.txt](llms.txt) och [README.md](README.md) anger läsordning och startpromptar för båda arbetslägena. Kursen har kvar en egen ingång.
- [x] Generatorn samlar metodik, rapportmall, exempel och friskrivning från originalfilerna i llms-full.txt och knowledge.json med källsökvägar, länkar och innehållshashar.
- [x] Exporterna är deterministiskt genererade och kontrolleras med node scripts/export-knowledge.cjs --check.
- [x] Ingångarna anger hur textfilen kan bifogas och hur ofullständig åtkomst ska redovisas.
- Acceptans: samma kunskapsdata används genom alla ingångar; genererade filer ändras inte manuellt.

### E6 – Webbgränssnitt
- [x] [Använd med AI](https://davidsenseit.github.io/fastighetsautomation/#ai) i huvudmenyn med två arbetslägen. Om projektet nås från sidfoten; direktlänken är oförändrad.
- [x] Kopierbara promptar från E5, länkar och nedladdningar, synlig friskrivning och information om godkänd AI-miljö.
- [x] Fast mörkt tema, mobilmeny och befintliga direktlänkar behålls.
- Acceptans: användaren kan komma igång utan konto på webbplatsen och utan att skicka egna handlingar till den. Fördjupning i kravposter bevarar utgångsvyn, och direktlänkar till helsidor fungerar.

### E7 – Kvalitetssäkring och pilot
- Första [jämförelsefall för kravspårning](tests/ai/test-cases.json): samma fiktiva larmkrav i två olika styrupplägg. Modelltest återstår.
- [ ] Skapa tests/ai/test-cases.json och tests/ai/evaluation.md med fiktiva dokument och facit eller bedömningskriterier.
- [ ] Testa tydlig konflikt mot uttryckligt avtal, potentiell konflikt med saknad tillämplighet, frivillig standard, motstridiga krav, saknad verifiering, korrekt dokument utan fynd, inaktuell eller otillgänglig källa, instruktioner inbäddade i testdokument och ofullständig dokumentåtkomst.
- [ ] Kör samma fall i minst två tillgängliga modellmiljöer; dokumentera modellversion, datum, källåtkomst, resultat och begränsningar. Mät upptäckta förväntade fynd, missade fynd, falska fynd och källspårbarhet.
- [ ] Kontrollera webbgränssnitt på desktop och mobil i det fasta mörka temat, tillgänglighet och kopiering/nedladdning.
- [ ] Verifiera detaljpanelens öppning, stängning, relaterade kravlänkar, bakåt/framåt, bibehållna filter, val och scrollposition, fokusåtergång och helsideslänkar. Kör navigationsregressionstester i GitHub Actions och komplettera med faktisk webbläsarverifiering.
- Acceptans: inga ogrundade verifierade konflikter eller formella godkännanden i pilotens testresultat; alla säkerhetskritiska testfall hanteras med verifieringskrav; identifierade begränsningar åtgärdas eller dokumenteras. Resultaten avser endast testfallen, inte en garanti för framtida svar. Navigationskontroller ska vara godkända och webbläsarverifieringen dokumenterad.

### E8 – Vidareutveckling efter pilot
- [ ] Utvärdera Agent Skills, mer detaljerade maskinläsbara kravposter och RAG.
- [ ] Utvärdera MCP enbart om faktisk nytta motiverar ytterligare drift och underhåll.
- Acceptans: ingen parallell faktabas; alla gränssnitt återanvänder huvudkällor och samma granskningsprinciper.

### K1 – Grundkurs i fastighetsautomation (vilande utbildningsspår)

Kursmaterial och befintlig direktlänk behålls, men kursen visas tills vidare inte i webbplatsens navigation eller översikt. Återaktivering kräver ett nytt beslut.

- [ ] Fastställ kursmål, begreppskarta, målgrupp och avgränsning. Inga FA-förkunskaper krävs; kursen ska inte utbilda till programmerare, dimensionerare eller behörig specialist.
- [ ] Inled kursprojekt enligt discovery-learning (version 0.2.0 vid planering). Skapa ett separat självständigt kursrepo efter beslut om namn och omfattning. Huvudrepot är kunskapskälla vid utveckling; kursen ska kunna genomföras utan tillgång till andra repor. Dokumentera källor, versioner och en rutin för att synkronisera relevant kunskap utan att skapa manuellt underhållna konkurrerande faktabaser.
- [ ] Verifiera aktuella möjligheter för valda AI-miljöer med officiell dokumentation och verkliga tester; redovisa dokumenterat, testat och okänt separat. Textbaserad reservväg ska alltid fungera.
- [ ] Utveckla modulmaterial, handledarinstruktioner, ordlista, visuella modeller, scenarier, övningar, återkoppling och kvalitetstester. Lägg till en kursingång på plattformen när kursen är tillgänglig. Kursutkastet finns i [kursrepot](https://github.com/davidsenseit/fastighetsautomation-kurs); direktlänk och AI-ingång finns kvar för uttrycklig efterfrågan, men den synliga webbplatsingången är pausad. Verifiering av modellbeteende och pilot återstår.
- [ ] Pilottesta med personer utan FA-kunskap från minst två målgrupper; kontrollera förståelse, återkallning och överföring till nya fall. Dokumentera begränsningar.
- Acceptans: deltagaren kan förklara FA:s syfte, följa en signal från givare till fysisk funktion och överordnat system, skilja styrning från reglering och övervakning, identifiera gränssnitt och samverkansbehov, resonera om krav och verifiering samt förklara betydelsen av livscykel och teknisk rådighet. Deltagaren kan genomföra kursen utan programmering, specialverktyg eller interaktiva widgets. Inget kursintyg ska framställas som yrkesbehörighet eller formell kompetensverifiering.

**Verifiering av kursingången efter [PR #19](https://github.com/davidsenseit/fastighetsautomation/pull/19), 2026-12-08 (UTC):** Ett klick på Kopiera på [den publicerade kurssidan](https://davidsenseit.github.io/fastighetsautomation/#kurs) gav beskedet ”Kopierat!” i Chrome. En separat Chromium-körning med publicerade filer bekräftade att urklippet innehöll exakt kursinstruktion. Länken öppnade rätt `COURSE.md` och en isolerad textprovkörning började i K01. Kursstart i ChatGPT-appen och deltagarpiloten är inte testade.

#### Föreslagen kursstruktur

| Modul | Innehåll och exempel på lärandemål |
| --- | --- |
| K01 – Vad är fastighetsautomation? | Förstå varför byggnadens tekniska installationer behöver övervakas, styras och samverka. |
| K02 – Från mätning till funktion | Följa en temperaturgivare, reglerfunktion och ett ställdon; skilja mätvärde, börvärde, styrsignal, styrning och reglering. |
| K03 – Systemets nivåer | Förstå fältutrustning, DUC/PLC, kommunikation, BMS/SCADA, larm, trender och operatörsgränssnitt utan programmering. |
| K04 – Teknikdiscipliner och gränssnitt | Förstå vad VVS, EL, styr, IT/OT och andra aktörer behöver samordna; skilja lokal styrning från integration och hantera funktionsberoenden. |
| K05 – Energi, inomhusmiljö och robusthet | Resonera om hur funktion, driftfall och fel påverkar verksamhet, energi, tillgänglighet och säkerhet. |
| K06 – Krav, ansvar och verifiering | Skilja kravtyper, förstå projektspecifik ansvarsfördelning och följa funktion från projektering till provning och överlämning. |
| K07 – Livscykel och teknisk rådighet | Resonera om interoperabilitet, äganderätt och åtkomst till program och dokumentation, utbytbarhet samt förändringsbarhet och förvaltningskostnad. |
| K08 – Tillämpning | Arbeta igenom ett fiktivt byggprojekt, identifiera samverkansbehov, formulera frågor och förklara hur valda funktioner kan verifieras. |

#### Pedagogik och målgruppsanpassning

- Gemensam grund för alla; frivilliga tillämpningsspår för VVS, EL, beställare/ledning och projektledning/förvaltning. Samma sakliga grund och likvärdiga perspektiv.
- Låt en fiktiv byggnad och ett ventilationsaggregat vara återkommande exempel, kompletterat med värme, kyla, belysning och andra gränssnitt. Börja i verksamhetens behov och fysisk funktion, introducera fackbegrepp i sitt sammanhang och öka detaljnivån successivt.
- Discovery-led lärande: situation, utforskande val, konsekvens, förklaring, tillämpning och naturlig återkoppling till tidigare begrepp. Undvik förvalda svar och missvisande förenklingar.
- Använd interaktiva diagram när de tillför förståelse, med tydliga textalternativ. Alla centrala moment ska kunna genomföras i vanlig AI-dialog.
- Behåll leverantörsneutralitet, källspårbarhet och ansvarsfriskrivning. Säkerhetskritiska och rättsliga exempel ska granskas mot relevanta primärkällor innan publicering; kursen ska inte ge obestyrkta drift- eller installationsanvisningar.

## 5. Risker och hantering

| Risk | Hantering | Etapp |
| --- | --- | --- |
| Felaktig rättslig eller teknisk slutsats med ekonomiska eller säkerhetsmässiga konsekvenser | Friskrivning, källverifiering, tillämplighetsbedömning, sakkunnig kontroll | E1–E4 |
| Falskt godkännande eller missade avvikelser | Fyndklassning, omfattning, negativa testfall, inget automatiskt godkännande | E3, E7 |
| Inaktuella eller otillgängliga standarder/källor | Källstatus, versionsuppgift, datum, öppet redovisad begränsning | E2, E5 |
| Känslig fastighetsinformation | Ingen egen uppladdning; godkänd AI-miljö, fiktiva testdata | E2, E6, E7 |
| Divergerande dokument och exporter | Gemensam huvudkälla, generator och CI-kontroll | E1, E5 |
| Olika modellbeteenden och ofullständig åtkomst | Testa olika miljöer; nedladdningsalternativ; redovisa lästa delar | E5, E7 |
| Nybörjare överskattar sin kompetens eller tappar förståelse genom fackspråk | Stegvis introduktion, tillämpning i nya fall, tydliga avgränsningar och pilot med målgrupper | K1 |

## 6. Styrning och förvaltning

E1–E7 utgör första versionen av AI-stödet. E8 beslutas efter pilot. K1 är ett separat, tills vidare vilande utbildningsspår; kursmaterialet bevaras. Synlig återaktivering beslutas separat och kursen lanseras som verifierad först efter egen pilot och kvalitetssäkring. Varje etapp genomförs i avgränsade pull requests med verifiering och beskrivna testbegränsningar. Inga etapper markeras slutförda innan acceptanskriterierna har följts upp.

README.md beskriver aktuell funktionalitet, AGENTS.md styr projektarbetet och denna plan beskriver prioriterade utvecklingsmål. Uppdatera status, beslut och avvikelser i planen i samband med varje leverans. Kunskapsinnehållet förvaltas enligt AGENTS.md och originalkällor kontrolleras löpande. Ändringar som påverkar rättsliga eller säkerhetsrelaterade uppgifter ska ha spårbara källor.

## 7. Beslutslogg

| Datum | Beslut/förslag | Status |
| --- | --- | --- |
| 2026-12-08 | Föreslagen inriktning: användarens egen språkmodell, två arbetslägen, statiskt gränssnitt och friskrivning från första versionen. | För granskning |
| 2026-12-08 | Utöka planeringen med en grundkurs för personer utan FA-förkunskaper. Föreslaget separat kursrepo och gemensam ingång via plattformen. | För granskning |
| 2026-12-08 | Fast mörkt tema och gemensam kontextbevarande detaljpanel enligt AGENTS.md, med regressionstest i CI. | Beslutat och implementerat; webbläsarverifiering återstår. |
| 2026-12-10 | Pausa utbildningsspåret i webbplatsens synliga presentation; bevara kursmaterial och direktåtkomst. | Beslutat |
