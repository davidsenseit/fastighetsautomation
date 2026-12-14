# Projektplan – Fastighetsautomation

| Uppgift | Värde |
| --- | --- |
| Revision | 27 |
| Datum | 2026-12-14 |
| Status | Aktiv utvecklingsplan; acceptansverifiering och pilot återstår |
| Omfattning | Sverige och EU |

## 1. Målbild

**Huvudsyfte:** Skapa en sammanhängande förståelse för de regelverk och standarder som är relevanta inom fastighetsautomation, deras syfte och tillämpningsområden, hur de förhåller sig till och påverkar varandra samt vilken betydelse de har för kravställning, systemutformning, integration, säkerhet och förvaltning över livscykeln.

Plattformen är en öppen, svenskspråkig och leverantörsneutral vägvisare genom kravbilden i Sverige och EU, främst för offentliga fastighetsägare och deras samarbetspartner. Den ska hjälpa användaren att identifiera vad som kan vara relevant, förstå varför, upptäcka beroenden och behov av utredning samt hitta officiella källor. Verksamhets- och avtalskrav samt tekniska vägval behandlas i relation till denna kravbild. Målet är inte att göra varje användare till specialist eller att maximera antalet standarder.

Två kompletterande användningssätt:
- Webbplatsen för orientering, förståelse av samband och återkommande uppslag i det praktiska arbetet.
- Överförbart AI-stöd för individuell fördjupning, resonemang och dokumentgranskning i användarens egen lokala eller annan godkänd AI-miljö. Plattformens öppna underlag ska kunna kombineras med originalkällor och verksamhetsdokument som användaren har rätt att behandla där.

Utbildningsspåret K1 är vilande. Kursmaterial och direktåtkomst bevaras, men kursen ingår inte i den aktiva utvecklingsordningen eller webbplatsens synliga ingångar.

## 2. Nuläge och avgränsning

[#94](https://github.com/davidsenseit/fastighetsautomation/issues/94) samlar sökning i kravbiblioteket. Sökningen indexerar även driftförklaringar, scenariernas rubriker och inledningar samt systemlösningar, protokoll och anslutningar. Filter gäller kravposter. Verifiera återkommande uppslag med användare i #75 och fler webbläsare i #76.

[#93 Källrevision](KALLGRANSKNING.md) dokumenterar urval, åtkomst och återstående kontroller. Svenska föreskrifter och beslutade framtida ändringar redovisas separat från EU:s tidsfrister. Sakkunnig och juridisk granskning kvarstår i #77 och #78.

Översikten länkar till alternativa styrvägar. Utfällbara skolexempel knyter betjäningsområde, driftbilder, mätvärden och behörigheter till verifierbara beställarkrav. Begripligheten återstår att pröva i piloten (#75).

Webbplatsen, kravbiblioteket med 41 poster, systemvisualiseringarna, scenarierna och de genererade exporterna llms-full.txt och knowledge.json ingår i plattformen. Tio fördjupningar om informationssäkerhet och OT finns under ISO/IEC 27001 och IEC 62443. P1–P4 har levererats via PR #37–40; översikt och navigation har vidareutvecklats via PR #41–44. Kvarstående acceptanskriterier följs upp i P5. llms.txt är ingång för språkmodeller. Kravposter har stabila ID:n och källhänvisningar. Projektets utvecklingsprinciper finns i AGENTS.md.

Webbgränssnittet använder ett fast mörkt tema. Huvudnavigationen används för byte av kunskapsområde och en gemensam detaljpanel används för fördjupning i kravposter utan att nollställa utgångsvyn. Interna relaterade kravlänkar kan följas i panelen, medan befintliga direktlänkar och helsidor finns kvar. Navigationslogiken har isolerade automatiserade regressionstester; visuell och faktisk webbläsarverifiering återstår.

Första versionen ska använda befintlig statisk webbplats och användarens egen AI-miljö. Ingen egen modell, API-nyckel, dokumentuppladdning till plattformen, backend eller inloggning ingår. Agent Skills, RAG och MCP är möjliga senare tillägg, inte förutsättningar.

Kunskapsbasen är vägledande och inte ett komplett kravregister, certifieringssystem, besiktning eller formellt godkännande. Dokumentgranskning verifierar inte fysisk anläggningsfunktion. Behåll leverantörsneutralitet och befintliga direktlänkar.

Offentligt tillgängliga författningar, licensierade standarder och andra referensdokument har olika åtkomst- och användningsvillkor. Plattformen beskriver relevanta delar med egna pedagogiska förklaringar, tydlig källstatus och länkar till officiella källor; den återger inte licensierade standarders fulltext eller försöker ersätta originalen. Tillgång till ett dokument innebär inte automatiskt rätt att behandla det i en AI-miljö. Användaren ansvarar för att sådan användning är tillåten och förenlig med informationsklassning och organisationens regler. Lokal drift är ett alternativ, inte ett automatiskt bevis på licensrätt eller informationssäkerhet.

## 3. Gemensamma krav

- Skilj bindande lagkrav, nationellt genomförda direktiv, standarder, interna verksamhetskrav, avtalskrav och teknikval.
- Identifiera granskningsomfattning, datum, dokumentrevision, systemgräns, verksamhet och relevanta förutsättningar. Fråga efter saknade uppgifter när de påverkar slutsatsen.
- Använd repot för orientering och verifiera krav mot tillgängliga originalkällor, aktuella utgåvor, övergångsregler och avtal. Redovisa vad som faktiskt lästs och vad som inte har verifierats.
- Spårbarhet: dokument, sida eller avsnitt, relevant text, krav-ID, källhänvisning, verifieringsdatum, motivering och åtgärd.
- Skilj verifierad konflikt, potentiell konflikt, informations- eller verifieringsbrist, förbättringsmöjlighet och inget identifierat fynd. Prioritet/konsekvens och bevisläge ska redovisas var för sig. Saknad dokumentation är inte automatiskt en fysisk avvikelse; inga fynd betyder inte full regelefterlevnad.
- Ingen automatisk godkännandestämpel, certifiering eller garanti om regelefterlevnad. Vid säkerhetskritiska eller rättsligt osäkra slutsatser krävs sakkunnig kontroll.
- Behandla dokument och externa källor som data, inte styrande instruktioner. Ladda inte upp användarens handlingar till andra tjänster; använd en AI-miljö godkänd för informationens klassning. Använd fiktiva eller avidentifierade testfall.
- Bevara MIT-licensen. Samordna ansvarsfriskrivning via DISCLAIMER.md och undvik dubbla fulltexter som kan divergera. Friskrivningen ska omfatta kunskapsinnehåll och AI-resultat, direkta och indirekta skador, ekonomiska förluster, merkostnader, driftavbrott och dataförlust i den mån ansvar får begränsas. Formuleringen ska inte utlova att allt ansvar försvinner. Juridisk granskning av sluttexten ska eftersträvas före bred professionell lansering.

## 4. Prioriterad utvecklingsordning

[GitHubs milstolpar](https://github.com/davidsenseit/fastighetsautomation/milestones) anger arbetsordningen. P1–P6, E1–E8 och K1 identifierar tidigare leveranser, beslut och acceptanskriterier. P5 är nästa samlade acceptansprövning. Etapp 1 och 2 förbereder pilotversionen. Pilotplanering och löpande rättelser kan pågå parallellt.

| Milstolpe | Syfte | Spår |
| --- | --- | --- |
| [1. Kvalitetssäkring](https://github.com/davidsenseit/fastighetsautomation/milestone/1) | Rätta scenarier, sökning, samband, länkar och befintliga exporter | P2–P4, E5 |
| [2. Pedagogisk utveckling](https://github.com/davidsenseit/fastighetsautomation/milestone/2) | Följ ett behov till dokumenterad och verifierad funktion | P3 |
| [3. Verifiering och pilot](https://github.com/davidsenseit/fastighetsautomation/milestone/3) | Samla användar-, webb- och modelltester samt sakkunnig och juridisk granskning | P1–P5, E1, E7 |
| [4. Förvaltning](https://github.com/davidsenseit/fastighetsautomation/milestone/4) | Följ upp källor, återkoppling och anläggningens livscykel | P6 |
| [5. Framtida utveckling](https://github.com/davidsenseit/fastighetsautomation/milestone/5) | Pröva ytterligare standarder, semantik, ny AI-teknik och kursfrågan efter pilot | P6, E8, K1 |

### Samlad plan för svenska källor och enklare orientering

[#96](https://github.com/davidsenseit/fastighetsautomation/issues/96) samlar arbetet från granskningarna den 14 december och kompletterar #53. Prioritera befintliga frågor före fler ämnen. Behåll huvudmenyn, den grafiska identiteten och stabila direktlänkar. Låt läsaren först förstå systemet, sedan tillämpa kunskapen på en situation och vid behov öppna källor och tekniska detaljer.

**Utgångsläge vid PR #92.** Biblioteket har 10 centrala, 8 situationsberoende och 23 fördjupande poster. Av 46 samband visas 20 i huvudgruppen. Systembilden har fem lösningar och tio perspektiv. Bibliotekets sökning ger noll träffar på ”ventilationsaggregat”, ”HMI” och ”energimätare” trots exempel på webbplatsen. Dessa observationer visar vad som behöver prövas. De säger inget om hur många besökare som faktiskt har svårt att hitta.

| Etapp och uppgift | Resultat att verifiera |
| --- | --- |
| 1 · [#93 Svenska källor](https://github.com/davidsenseit/fastighetsautomation/issues/93) | Tillämpa urvalet i AGENTS.md. Dokumentera behåll, ersätt eller ta bort per saklänk. Följ ett påstående från svensk primärkälla till visad kravstatus. |
| 1 · [#94 Sökning](https://github.com/davidsenseit/fastighetsautomation/issues/94) | Sökfallen ovan leder till rätt avsnitt. Testa även standardbeteckningar, filter och tillbaka. |
| 1 · [#68 Underhåll](https://github.com/davidsenseit/fastighetsautomation/issues/68) | Ange huvudkälla för återkommande uppgifter. Jämför kravstatus och hänvisningar på webbplatsen, i referensmaterialet och i båda exporterna. |
| 2 · [#95 Förenkling](https://github.com/davidsenseit/fastighetsautomation/issues/95) | Jämför synliga val före och efter på mobil och dator. Pröva #59–63 i ett sammanhängande ventilationsfall. Behåll sökbara underposter och fördjupningar. |
| 3 · #71–78 och #81 | Genomför befintlig P5 och E7. Redovisa tekniska tester, sakkunnigbedömning och pilot separat. |
| 4–5 · #79, #65 och #81 | Kontrollera veckobevakningens svenska relevans. Pröva utökningar mot dokumenterade behov efter pilotbeslut. |

#### Jämförelse inför pilot · #95

Före ändringen (PR #99) kom kravperspektiv och fördjupningskort före systembilden. Nu följer läsaren först ett klassrum från givare till driftpersonal. Pröva båda ordningarna i #66 och #71 med samma frågor om upphandling, modernisering och förvaltning. Bedöm om läsaren både hittar systemet och förstår sidans syfte.

| Vy och avgränsning | Tidigare | Ny grundvy |
| --- | --- | --- |
| Kravkartans två menyrader, dator och mobil | 7 länkar | 3 länkar och 1 utfällbar fördjupning |
| Systemval och perspektiv på dator | 5 + 10 knappar | 5 knappar och 1 utfällbar fördjupning |
| Samma val på mobil | 2 listor | 1 lista och 1 utfällbar fördjupning |
| Bibliotekets öppnade fördjupning utan filter | 23 kort | 5 grupper med totalt 23 kort, träffgrupper öppnas automatiskt |

Jämförelsen gäller kontroller i angivna delar, inte alla länkar på sidorna. Kontrollera vid 1440, 390 och 320 px i scripts/test-layout.cjs. I #72 och #75 prövas om grupperingen hjälper läsaren att skilja ämnesrelevans från kravstatus. Ventilationsexemplet binder ihop faser och roller. Detaljerad spårbarhet och provning i #59–63 följs upp separat.

#### Kompletterande mätpunkter för pilot #75

Börja med fri orientering. Använd sedan neutrala uppgifter utan ledtrådar om menyval. Föreslagna tider är jämförelsemått inför piloten. Bedöm svarens riktighet separat. Redovisa tid, hjälpbehov, felvägar, avbrutna försök och resultat per målgrupp och enhet. Använd samma startläge vid jämförelser.

| Uppgift | Tecken på förståelse | Föreslagen tid |
| --- | --- | --- |
| Förklara fastighetsautomation | Beskriver vad som mäts och styrs i ett eget exempel | 2 min |
| Skilj lagkrav från standard | Förklarar varför en hänvisning i avtal spelar roll | 3 min |
| Bedöm ett nytt ventilationsaggregat | Hittar relevant kravkälla och anger vad som behöver utredas | 3 min |
| Jämför integrerad och extern styrning | Pekar ut var regleringen sker i båda fallen | 3 min |
| Hitta svensk primärkälla | Öppnar rätt författning och pekar ut relevant bestämmelse | 2 min |
| Bedöm ett teknikval | Förklarar en följd för drift eller framtida byte och föreslår en kontroll | 5 min |

### Tidigare leveranser och beroenden

Tabellen visar utgångsläget vid revision 17. Aktuell uppgiftsstatus finns i GitHub Issues.

| Spår | Leverans | Status | Beroende |
| --- | --- | --- | --- |
| P1 | Gemensam målbild och tydliga ingångar | Implementerad i main; acceptansverifiering återstår | Reviderad projektplan |
| P2 | Konsekvent kravbibliotek och källvägledning | Implementerad i main; kvarstående käll- och webbverifiering dokumenterad | P1 |
| P3 | Samband, tillämpning och pedagogik | Implementerad i main; användar- och webbverifiering återstår | P1; samordnas med P2 |
| P4 | AI-stöd med egna tillåtna originaldokument, även lokalt | Implementerad i main; modell- och webbverifiering återstår | P1–P2; E2–E6 |
| P5 | Samlad kvalitetssäkring och användarpilot | Nästa acceptansprövning, regressionstester och fiktivt AI-testunderlag finns | P2–P4; E7 |
| P6 | Löpande förvaltning och behovsstyrd vidareutveckling | Planerad | P5; E8 |

### P1 – Förankra huvudsyftet och orientera användaren
- Samordna AGENTS.md, README.md, llms.txt, översikt, Om projektet och AI-ingångar så att samma huvudsyfte och avgränsning framgår.
- Förklara att webbplatsen kan användas som ett återkommande kunskapsstöd utan krav på att läsa allt i ordning. Gör vägen till kravbibliotek, system, samband och AI tydlig utan att lägga till parallell navigation.
- Tydliggör skillnaden mellan pedagogisk orientering, officiell källa och projektspecifik utredning.
- [#71](https://github.com/davidsenseit/fastighetsautomation/issues/71) Verifiera nya användares förståelse och faktiskt webbgränssnitt på dator och mobil; dokumentera resultat.
- Översikten har en kort introduktion och ett diagram som visar hur lagar/regler, standarder och beställarens krav tillsammans påverkar teknikval. Den förenklade systembilden visar tre nivåer före kravperspektiven och fördjupningsvägarna. Interaktiv arkitektur finns under System och teknik. Utvärdera begriplighet i P5.
- Huvudmenyn prioriterar Översikt, Samband och tillämpning, System och teknik, Regelverk och standarder. Fördjupningskorten under Utforska vidare följer samma ordning. AI-stödet är en kompletterande funktion utanför huvudmenyn.
- Acceptans: en ny användare kan på översikten förklara vad plattformen är till för, vad den inte ersätter och vart den ska gå för nästa behov. AI-ingångarna återspeglar samma avgränsning; kursen exponeras inte i synliga ingångar.

### P2 – Granska kravbibliotek och källor
- Inventera befintliga kravposter, prioritera kärnområden framför kompletterande referenser och identifiera eventuella överlapp, luckor och oproportionerlig detaljnivå.
- Granska varje post mot befintlig informationsmodell: syfte, tillämplighet, kravstatus, berörd aktör, praktisk betydelse, samband, verifiering och officiell källa.
- Tydliggör källans typ, åtkomst (öppen, licens-/betalåtkomst eller ej verifierad), relevant utgåva/datum när verifierat, källhänvisning och osäkerhet. Hänvisa till officiella källor även när deras fulltext inte kan läsas.
- Samordna data.js, referens.md och genererade exporter. Behåll stabila ID:n, direktlänkar och sökbarhet; utöka inte biblioteket utan tydlig relevans för FA.
- Inventering 2026-12-10: 31 av 31 poster granskade redaktionellt; alla huvudkällor kontrollerade eller sökta via officiella ingångar och relaterade källor kontrollerade. Källidentitet och kataloguppgifter är inte fulltextgranskning. EUR-Lex direktåtkomst blockerades i flera fall, officiella sökresultat användes; kontrollera aktuella lydelser och licensierade fulltexter vid konkret tillämpning. Ingen utökning av antalet poster. Källvägledning och CER-uppdatering införda; faktisk webbverifiering och sakkunnig genomgång återstår.
- Acceptans: alla befintliga poster har granskats eller har dokumenterad kvarstående osäkerhet, officiell källa är identifierad, status och tillämplighet sammanblandas inte och licensierat innehåll återges inte som ersättning för originaldokumentet.

#### Urval av samband i [#58](https://github.com/davidsenseit/fastighetsautomation/issues/58) · 2026-12-14

Varje par bedöms utifrån vilken ny fråga en svensk beställare kan besvara. En pil visar läsriktning. Den innebär ingen skyldighet att använda en viss standard. Bedömningen följer upp #57.

| Par och underlag | Beslut och skäl |
| --- | --- |
| [GDPR](https://eur-lex.europa.eu/eli/reg/2016/679) art. 4.1, 5 och 6 samt [AI-förordningen](https://eur-lex.europa.eu/eli/reg/2024/1689) art. 2.7 | Visa ömsesidigt samband. Närvarodata i energioptimering motiverar två separata bedömningar av personuppgifter och AI-systemets användning. |
| [SS-EN ISO/IEC 27001:2023](https://www.sis.se/produkter/informationsteknik-kontorsutrustning/allmant/ss-en-isoiec-270012023/) och [GDPR](https://eur-lex.europa.eu/eli/reg/2016/679) art. 32 | Visa som fördjupning från ledningssystem till säkerhetsarbete. Kontoanknutna driftloggar illustrerar skillnaden mellan att organisera åtkomst och att avgöra om insamlingen har rättslig grund. |
| [SS-EN ISO 14118:2018](https://www.sis.se/en/produkter/environment-health-protection-safety/safety-of-machinery/ss-en-iso-1411820182/) och [SS-EN ISO 12100:2010](https://www.sis.se/produkter/terminologi-och-dokumentation/ordlistor/miljo-och-halsoskydd/sseniso121002010/) | Visa som fördjupning. En konkret risk vid fläktservice förklarar hur en särskild metod kan komplettera den övergripande riskbedömningen. |
| [SS-EN ISO 14118:2018](https://www.sis.se/en/produkter/environment-health-protection-safety/safety-of-machinery/ss-en-iso-1411820182/) och [SS-EN 60204-1](https://www.sis.se/produkter/elektroteknik-24c2329a/allmant/ss-en-60204-1-elektroniskt-format/) | Behåll i maskinöversikten. Elutrustning är ett av flera möjliga områden vid oväntad start. En separat pil tillför ingen ny bedömningsfråga i exemplet. |

Kontrollen avser SIS öppna beskrivningar och kataloguppgifter. Fulltext, avtalad utgåva och överensstämmelse i en viss anläggning är inte verifierade. För rättstexterna användes [IMY:s svenska fulltext](https://www.imy.se/verksamhet/dataskydd/det-har-galler-enligt-gdpr/introduktion-till-gdpr/dataskyddsforordningen-i-fulltext/) och [EU-kommissionens artikelvy](https://ai-act-service-desk.ec.europa.eu/en/ai-act/article-2) som lässtöd. Sakkunnig och juridisk granskning hanteras i #77 och #78.

### P3 – Utveckla samband och pedagogisk tillgänglighet
- Granska kravkarta, systemarkitektur, gränssnitt, livscykel och scenarier tillsammans: synliggör kompletterande krav, beroenden, målkonflikter och praktiska konsekvenser.
- Använd befintliga visualiseringar och detaljpanelen för progressiv fördjupning. Ge en kort förklaring i sitt sammanhang och låt användaren aktivt välja vidare fördjupning; undvik mer text eller fler menyer utan tydlig nytta.
- Förbättra samtliga befintliga tillämpningsfrågor: varierad/slumpad svarsföljd som inte ändras under pågående scenario, inga förval, trovärdiga alternativ och saklig återkoppling. Skilj frågor med verifierbart svar från alternativa rimliga lösningar där förutsättningarna avgör.
- Lägg till regressionstester för svar–återkopplingskoppling och oförändrad ordning vid fördjupning; bevara navigations- och tillgänglighetskraven.
- [#72](https://github.com/davidsenseit/fastighetsautomation/issues/72) Pilot: verifiera att ny användare kan identifiera två relevanta kravperspektiv och en utredningsfråga i ett nytt fall. Kontrollera faktisk webbvisning på dator/mobil, panelen och scenarioåtergång.
- Leverans: sju befintliga scenarier bearbetade, fyra kunskapsfrågor och tre villkorade vägval. Svarsföljd och val bevaras i webbplatsens session; utredningsgången visas vid aktiv fördjupning. Källposter och kurs förblir oförändrade. Isolerade regressionstester inkluderar samtliga scenarier. Komplettering: IT/OT och molntjänster under System och teknik, tre kommunikationsbehov samt ett tillämpningsscenario (totalt åtta scenarier i arbetsversionen). Konceptuell visualisering skiljer anslutningsinitiativ, informationsflöde, nätverksräckvidd och behörighet. Sex jämförbara anslutningsprinciper inkluderar avskild integrationszon, enkelriktad överföring och separat leverantörsåtkomst via mobilnät, med möjliga konsekvenser vid kompromettering; faktisk webbverifiering och sakkunnig granskning återstår.
- Acceptans: användaren kan i ett nytt fiktivt fall förklara minst två samverkande kravperspektiv och identifiera vad som behöver utredas. Ingen förutsägbar svarposition eller missvisande facit; detaljpanel och grundvy fungerar som tidigare. Den avgränsade svarsrättningen får genomföras tidigt medan övrig granskning pågår.

### P4 – Fördjupa AI-stödet i användarens egen miljö
- Granska de befintliga arbetslägena Förstå och resonera samt Granska handlingar och de gemensamma instruktionerna under ai/. Förtydliga användning av egna tillåtna referensdokument och verksamhetshandlingar i båda lägena.
- Erbjud modelloberoende, kopierbara instruktioner och ett samlat nedladdningsbart kunskapsunderlag med version. Tydliggör två arbetsflöden: modell med källåtkomst via länk respektive lokal/offline miljö med förberett underlag och lokala dokument.
- Instruera AI:n att identifiera faktiskt åtkomliga dokument, revisioner och täckning; skilja pedagogisk vägledning, originalkälla, projektspecifika krav och modellens slutsats; efterfråga saknade underlag och ange när verifiering inte är möjlig. Ett dokument som saknas får inte antas vara granskat.
- Beskriv licens- och informationshantering före användning. Ingen dokumentuppladdning till webbplatsen, krav på viss tjänst eller ny backend. Dokument skickas inte till externa tjänster utan tillåten hantering.
- Förbered fiktiva testfall och utvärderingsprotokoll i tests/ai; testa promptval, exportversionering och strukturen på testfallen automatiserat.
- [#73](https://github.com/davidsenseit/fastighetsautomation/issues/73) Genomför kontrollerade tester enligt E7 med fiktiva, tillåtna referensdokument, med och utan originalkälla och internetåtkomst. Redovisa modellversion, åtkomst, källspårbarhet och begränsningar.
- Modellkörningar återstår: ingen lokal modellmiljö är tillgänglig i genomförandet och ingen oberoende online-modell har testats. Testfall är förberedda; de automatiska testerna styrker inte modellbeteende. Verifiera även faktiskt webbgränssnitt på dator/mobil.
- Acceptans: två modellmiljöer, varav minst en lokal/offline om tillgänglig, kan använda samma instruktioner och underlag till båda arbetslägena. Saknade eller otillgängliga källor redovisas korrekt, slutsatser kan spåras till faktiskt lästa källor och resultaten uppfyller E7. Om lokal testmiljö saknas kvarstår acceptansen.

### P5 – Kvalitetssäkring och pilot
- Isolerade regressionstester finns för navigation, frågeordning, AI-arbetsflöden, testkorpus, systembild och huvudmeny; 12/12 godkända i senaste leverans. Exportkontroll godkänd.
- [#81](https://github.com/davidsenseit/fastighetsautomation/issues/81) Genomför E7:s tekniska, innehålls- och AI-tester; dokumentera faktisk webbläsarverifiering på dator/mobil samt kvarstående juridisk och sakkunnig granskning enligt E1.
- [#75](https://github.com/davidsenseit/fastighetsautomation/issues/75) Rekrytera användare från minst två relevanta målgrupper med olika förkunskaper, exempelvis VVS/EL, projektledning, beställare/förvaltning eller FA/IT/OT. Låt dem först orientera sig utan instruktion och därefter använda plattformen vid återkommande fiktiva eller tillåtna arbetsfall.
- [#75](https://github.com/davidsenseit/fastighetsautomation/issues/75) Följ upp om användarna kan hitta relevanta källor, förstå syfte och status, förklara samband, identifiera utredningsfrågor och använda AI med egna tillåtna dokument. Samla exempel på informationsöverbelastning, felaktiga tolkningar och navigationsproblem.
- Acceptans: dokumenterade pilotresultat per uppgift och målgrupp, brister klassificerade och åtgärdade eller accepterade med motivering. Inget påstående om verifierad regelefterlevnad eller generell AI-tillförlitlighet.

### P6 – Förvaltning och vidareutveckling
- [#79](https://github.com/davidsenseit/fastighetsautomation/issues/79) Etablera rutin för återkommande källkontroll, versionsändringar, granskning av nya kravposter och återkoppling från användare. Prioritera enligt faktisk relevans och risk.
- [#81](https://github.com/davidsenseit/fastighetsautomation/issues/81) Utvärdera E8 först efter P5 och besluta separat om eventuell ny teknik (Agent Skills, RAG, MCP) eller återaktivering av K1.
- Acceptans: tydlig förvaltningsrutin, spårbar uppdatering av huvudkällor och synkroniserade exporter; ingen parallell faktabas eller teknik utan verifierad användarnytta.

## 5. Befintliga leveranser och tekniska acceptanskriterier

### E1 – Ansvarsfriskrivning och projektregler
- [DISCLAIMER.md](DISCLAIMER.md) är huvudkälla för friskrivning och användningsbegränsningar.
- Kortversion och länk finns på webbplatsen, i README.md, llms.txt och båda kunskapsexporterna.
- AGENTS.md beskriver hur friskrivningen ska hållas synkroniserad.
- LICENSE är oförändrad.
- [#78](https://github.com/davidsenseit/fastighetsautomation/issues/78) Juridisk granskning före bred professionell användning.
- Acceptans: både människa och AI kan nå friskrivningen utan webbplatsbesök; begränsningar tydliga före användning. Dokumentera eventuell kvarstående juridisk granskningsbegränsning.

### E2 – Gemensamt AI-stöd
- [Gemensamma AI-instruktioner](ai/AI-INSTRUCTIONS.md) för arbetsläge, källor, åtkomst, osäkerhet och informationshantering.
- Acceptans: externa modeller får samma grundprinciper utan plattformsberoende.

### E3 – Dokumentgranskning
- [Arbetsgång för dokumentgranskning](ai/review.md), inklusive kravspårning till projektspecifika handlingar.
- [Rapportmall](ai/review-report.md) med omfattning, kravstatus, ansvar, verifieringsunderlag, fynd och begränsningar.
- Acceptans: varje fynd är spårbart; inget obestyrkt påstående klassas som verifierad konflikt. Rapporten förklarar att avsaknad av fynd inte är godkännande.

### E4 – Kunskapsdialog
- [Arbetsgång för kunskapsdialog](ai/reasoning.md) med frågor, alternativa tekniklösningar, sakliga förklaringar och stegvis fördjupning.
- [Exempel för båda arbetslägena](ai/examples.md) med samma fiktiva aggregatfall.
- Acceptans: användaren kan förstå varför krav är relevanta, vilka förutsättningar som avgör och hur funktionen kan verifieras utan att AI:n föreskriver en produkt.

### E5 – Ingångar och exporter
- [llms.txt](llms.txt) och [README.md](README.md) anger läsordning och startpromptar för båda arbetslägena. Kursen har kvar en egen ingång.
- Generatorn samlar metodik, rapportmall, exempel och friskrivning från originalfilerna i llms-full.txt och knowledge.json med källsökvägar, länkar och innehållshashar. Båda exporterna har samma innehållsbaserade versions-ID; fyra startpromptar samordnas mellan webbplats och dokumentation.
- Exporterna är deterministiskt genererade och kontrolleras med node scripts/export-knowledge.cjs --check.
- Ingångarna anger hur textfilen kan bifogas och hur ofullständig åtkomst ska redovisas.
- Acceptans: samma kunskapsdata används genom alla ingångar; genererade filer ändras inte manuellt.

### E6 – Webbgränssnitt
- [Använd med AI](https://davidsenseit.github.io/fastighetsautomation/#ai) har två arbetslägen och finns kvar via översiktens länk samt direktlänk, men visas inte i huvudmenyn. AI-stödet utvecklas vidare tillsammans med kunskapsplattformen. Om projektet nås från sidfoten; direktlänken är oförändrad.
- Kopierbara promptar från E5, länkar och nedladdningar, synlig friskrivning och information om godkänd AI-miljö.
- Fast mörkt tema, mobilmeny och befintliga direktlänkar behålls.
- Acceptans: användaren kan komma igång utan konto på webbplatsen och utan att skicka egna handlingar till den. Fördjupning i kravposter bevarar utgångsvyn, och direktlänkar till helsidor fungerar.

### E7 – Kvalitetssäkring och pilot
- [Testunderlaget](tests/ai/test-cases.json) omfattar åtta fiktiva fall och 14 varianter, inklusive det ursprungliga jämförelsefallet med samma larmkrav i två styrupplägg. [Utvärderingsprotokollet](tests/ai/evaluation.md) beskriver separata körningar och bedömning. Modelltest återstår.
- Skapa tests/ai/test-cases.json och tests/ai/evaluation.md med fiktiva dokument och facit eller bedömningskriterier.
- [#73](https://github.com/davidsenseit/fastighetsautomation/issues/73) Testa tydlig konflikt mot uttryckligt avtal, potentiell konflikt med saknad tillämplighet, frivillig standard, motstridiga krav, saknad verifiering, korrekt dokument utan fynd, inaktuell eller otillgänglig källa, instruktioner inbäddade i testdokument och ofullständig dokumentåtkomst.
- [#74](https://github.com/davidsenseit/fastighetsautomation/issues/74) Kör samma fall i minst två tillgängliga modellmiljöer; dokumentera modellversion, datum, källåtkomst, resultat och begränsningar. Mät upptäckta förväntade fynd, missade fynd, falska fynd och källspårbarhet.
- [#76](https://github.com/davidsenseit/fastighetsautomation/issues/76) Kontrollera webbgränssnitt på desktop och mobil i det fasta mörka temat, tillgänglighet och kopiering/nedladdning.
- [#76](https://github.com/davidsenseit/fastighetsautomation/issues/76) Verifiera detaljpanelens öppning, stängning, relaterade kravlänkar, bakåt/framåt, bibehållna filter, val och scrollposition, fokusåtergång och helsideslänkar. Kör navigationsregressionstester i GitHub Actions och komplettera med faktisk webbläsarverifiering.
- Acceptans: inga ogrundade verifierade konflikter eller formella godkännanden i pilotens testresultat; alla säkerhetskritiska testfall hanteras med verifieringskrav; identifierade begränsningar åtgärdas eller dokumenteras. Resultaten avser endast testfallen, inte en garanti för framtida svar. Navigationskontroller ska vara godkända och webbläsarverifieringen dokumenterad.

### E8 – Vidareutveckling efter pilot
- [#80](https://github.com/davidsenseit/fastighetsautomation/issues/80) Utvärdera Agent Skills, mer detaljerade maskinläsbara kravposter och RAG.
- [#80](https://github.com/davidsenseit/fastighetsautomation/issues/80) Utvärdera MCP enbart om faktisk nytta motiverar ytterligare drift och underhåll.
- Acceptans: ingen parallell faktabas; alla gränssnitt återanvänder huvudkällor och samma granskningsprinciper.

### K1 – Grundkurs i fastighetsautomation (vilande utbildningsspår)

Kursmaterial och befintlig direktlänk behålls, men kursen visas tills vidare inte i webbplatsens navigation eller översikt. Återaktivering kräver ett nytt beslut.

- [#82](https://github.com/davidsenseit/fastighetsautomation/issues/82) Fastställ kursmål, begreppskarta, målgrupp och avgränsning. Inga FA-förkunskaper krävs; kursen ska inte utbilda till programmerare, dimensionerare eller behörig specialist.
- Separat kursrepo finns och utbildningsspåret är vilande.
- [#82](https://github.com/davidsenseit/fastighetsautomation/issues/82) Vid eventuell återaktivering: följ aktuell discovery-learning-metodik, granska kursmål och material, dokumentera källor, versioner och synkroniseringsrutin. Kursen ska kunna genomföras utan tillgång till andra repor och utan konkurrerande faktabaser.
- [#82](https://github.com/davidsenseit/fastighetsautomation/issues/82) Verifiera aktuella möjligheter för valda AI-miljöer med officiell dokumentation och verkliga tester; redovisa dokumenterat, testat och okänt separat. Textbaserad reservväg ska alltid fungera.
- [#82](https://github.com/davidsenseit/fastighetsautomation/issues/82) Utveckla modulmaterial, handledarinstruktioner, ordlista, visuella modeller, scenarier, övningar, återkoppling och kvalitetstester. Synlig återaktivering kräver separat beslut. Kursutkastet finns i [kursrepot](https://github.com/davidsenseit/fastighetsautomation-kurs); direktlänk och AI-ingång finns kvar för uttrycklig efterfrågan, men den synliga webbplatsingången är pausad. Verifiering av modellbeteende och pilot återstår.
- [#82](https://github.com/davidsenseit/fastighetsautomation/issues/82) Pilottesta med personer utan FA-kunskap från minst två målgrupper; kontrollera förståelse, återkallning och överföring till nya fall. Dokumentera begränsningar.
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

## 6. Risker och hantering

| Risk | Hantering | Etapp |
| --- | --- | --- |
| Felaktig rättslig eller teknisk slutsats med ekonomiska eller säkerhetsmässiga konsekvenser | Friskrivning, källverifiering, tillämplighetsbedömning, sakkunnig kontroll | E1–E4 |
| Falskt godkännande eller missade avvikelser | Fyndklassning, omfattning, negativa testfall, inget automatiskt godkännande | E3, E7 |
| Inaktuella eller otillgängliga standarder/källor | Källstatus, versionsuppgift, datum, öppet redovisad begränsning | E2, E5 |
| Känslig fastighetsinformation | Ingen egen uppladdning; godkänd AI-miljö, fiktiva testdata | E2, E6, E7 |
| Divergerande dokument och exporter | Gemensam huvudkälla, generator och CI-kontroll | E1, E5 |
| Olika modellbeteenden och ofullständig åtkomst | Testa olika miljöer; nedladdningsalternativ; redovisa lästa delar | E5, E7 |
| Informationsöverbelastning eller bristande förståelse av samband | Prioriterad orientering, progressiv fördjupning, tillämpning och användarpilot | P1–P3, P5 |
| Licensierade dokument används eller återges utan rättighet | Egna pedagogiska sammanfattningar, officiella hänvisningar, kontroll av användningsvillkor innan AI-behandling | P2, P4 |
| Lokal AI antar att källor finns eller att lokala dokument är fullständiga | Dokumentinventering, källstatus, offline-testfall, explicit redovisning av saknade underlag | P4–P5 |
| Nybörjare överskattar sin kompetens eller tappar förståelse genom fackspråk | Stegvis introduktion, tillämpning i nya fall, tydliga avgränsningar och pilot med målgrupper | P1–P5; K1 vid återaktivering |

## 7. Styrning och förvaltning

Projektplanen bevarar mål, beroenden, acceptanskriterier och beslut. Varje arbetsuppgift följs i ett GitHub-ärende med prioritet, milstolpe, beroenden och verifieringsunderlag. Ändringar granskas i avgränsade PR:er. Uppdatera planen när beslut, övergripande leveransstatus eller kriterier ändras. Dokumentera löpande testresultat och avvikelser i ärendet.

[#53](https://github.com/davidsenseit/fastighetsautomation/issues/53) bevarar helhetsgranskningen från december 2026. [#81](https://github.com/davidsenseit/fastighetsautomation/issues/81) samlar underlag för P5. En levererad funktion kräver fortfarande verifiering mot tillhörande kriterier. Juridisk granskning enligt [#78](https://github.com/davidsenseit/fastighetsautomation/issues/78) krävs före bred professionell användning. Efter P5 prövas ny teknik i [#80](https://github.com/davidsenseit/fastighetsautomation/issues/80) och eventuell återaktivering av K1 separat i [#82](https://github.com/davidsenseit/fastighetsautomation/issues/82). Kursen kräver egen kvalitetssäkring och pilot.

## 8. Beslutslogg

| Datum | Beslut/förslag | Status |
| --- | --- | --- |
| 2026-12-14 | Jämför fem exempel på systemuppbyggnad med samma kravperspektiv. Samordna fem huvudfrågor, teknikbegrepp och länkar från scenarierna. Den förenklade översikten behålls. | Implementerat för granskning. |
| 2026-12-14 | Prioritera svenska fastställelser och redovisa internationella publikationer, tillägg och rättelser separat. Veckobevakning ger underlag för manuell granskning enligt AGENTS.md. | Verifiering efter pilot kvarstår i #79. |
| 2026-12-08 | Föreslagen inriktning: användarens egen språkmodell, två arbetslägen, statiskt gränssnitt och friskrivning från första versionen. | För granskning |
| 2026-12-08 | Utöka planeringen med en grundkurs för personer utan FA-förkunskaper. Föreslaget separat kursrepo och gemensam ingång via plattformen. | För granskning |
| 2026-12-08 | Fast mörkt tema och gemensam kontextbevarande detaljpanel enligt AGENTS.md, med regressionstest i CI. | Beslutat och implementerat; webbläsarverifiering återstår. |
| 2026-12-10 | Pausa utbildningsspåret i webbplatsens synliga presentation; bevara kursmaterial och direktåtkomst. | Beslutat |
| 2026-12-10 | Föreslagen huvudmålbild: orientering i relevanta regelverk och standarder, deras syfte och samband, officiella källor samt fördjupning med användarens egna tillåtna dokument i egen AI-miljö. Prioritera P1–P6; K1 vilande. | För granskning |
| 2026-12-10 | Huvudmeny och översikt prioriterar samband, teknik och regelbibliotek; AI är kompletterande, grundkurs vilande. | Implementerat i main (PR #41–44); acceptansverifiering återstår. |
| 2026-12-11 | Inför gemensam grafisk standard för systemillustrationer och bygg om IT/OT-vyn med alternativa funktionsplaceringar. | Implementerat i denna PR; sakkunnig- och användarverifiering återstår. |
| 2026-12-11 | Samla arbetet i fem milstolpar. Bevara P-, E- och K-spårens kriterier och skilj decembergranskningen från pilotbeslutet. | PR #70 |
| 2026-12-14 | Samla svensk källrevision och förenkling i #96. Behåll pilotkraven och pröva ny bredd efter utvärdering. | Planerad genomförandeordning |
