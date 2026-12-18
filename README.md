# Kravbilden inom fastighetsautomation

En öppen, svenskspråkig och leverantörsneutral kunskapsplattform för fastighetsautomation i Sverige och EU, främst för offentliga fastighetsägare och deras samarbetspartner.

Förstå vilka regelverk och standarder som är relevanta inom fastighetsautomation, varför de finns, hur de samverkar och vad de innebär för tekniska system över hela livscykeln. Kunskapen ska stödja välgrundade beslut om kravställning, systemutformning och förvaltning utan att föreskriva en viss teknik.

Plattformen ger en första orientering och vägleder till officiella källor. Den ersätter inte originaldokument eller projektspecifik utredning. Biblioteket innehåller egna pedagogiska sammanfattningar, inte licensierade standarders fulltext. Använd det för återkommande uppslag och fördjupning utifrån din aktuella frågeställning.

[Öppna webbplatsen](https://davidsenseit.github.io/fastighetsautomation/)

Plattformen behandlar krav som påverkar fastighetsautomationens funktion, konstruktion, integration, säkerhet och förvaltning. Angränsande tekniska system beskrivs genom relevanta gränssnitt, ansvar och funktionsberoenden.

## Kunskapsplattformen

Ett exempel från en skola visar hur ett ventilationslarm kan kopplas till berörda lokaler, driftbilder och behörigheter. Välj **BMS / SCADA** i systembilden för att läsa om driftbilder. I distribuerad och kombinerad systemuppbyggnad kan du även välja **Energimätare** för att följa mätvärdena till BMS.

Huvudmenyn och fördjupningskorten på översikten följer den pedagogiska ordningen nedan. Användaren kan gå direkt till det område som behövs.

- [Översikt](https://davidsenseit.github.io/fastighetsautomation/#oversikt): se fastighetsautomationens tre nivåer och hur tre kravperspektiv samverkar.
- [Samband och tillämpning](https://davidsenseit.github.io/fastighetsautomation/#samband): kravkarta, livscykel med ansvar och praktiska exempel. Under kravkartan finns två kort för fördjupning: Enskilda samband och Funktionella beroenden. I Enskilda samband öppnar du en fråga för att läsa ett kort svar, följa källänkar eller visa sambanden i detalj. Kunskapsfrågor skiljs från villkorade vägval; svarsalternativen slumpas utan förval och utredningsgången öppnas vid behov.
  - Funktionella beroenden visar hur värmen i ett rum påverkas av mätfel, avbrott och fel i styrningen. Båda fördjupningarna länkar tillbaka till kravkartan. Fliken minns valt kravområde, men en direktlänk med eget val har företräde.
  - Följ **Nästa steg** från kravkartan via livscykel och praktiska exempel till de fem avsnitten i System och teknik och vidare till kravbiblioteket.
- [System och teknik](https://davidsenseit.github.io/fastighetsautomation/#arkitektur): direkt styrning som utgångspunkt, fem exempel på systemuppbyggnad med utfällbara kravperspektiv, systemgränser, livscykel och teknisk rådighet, lokal/distribuerad I/O, kommunikationsalternativ samt IT, OT och systemmiljöer med fyra valbara placeringar för analysfunktioner, tre valbara kommunikationsbehov och sex jämförbara anslutningsprinciper, inklusive fjärrservice via mobilnät.
- [Regelverk och standarder](https://davidsenseit.github.io/fastighetsautomation/#bibliotek): sökbart kravbibliotek med syfte, tillämplighet, kravstatus, samband, officiella källor och uppgifter om åtkomst och utgåva. Sök även efter förklaringar, systemlösningar, protokoll och scenarier med exempelvis HMI eller ventilationsaggregat. Filtren avgränsar kravposterna. Fördjupningar grupperas efter ämne och öppnas vid sökning. Bakåt återställer sökord och filter.
- [Använd med AI](https://davidsenseit.github.io/fastighetsautomation/#ai): kompletterande funktion utanför huvudmenyn; nås från översikten eller direktlänken. Två arbetslägen med startpromptar för online- respektive offlineanvändning.
- Om projektet: syfte, avgränsning, friskrivning och öppen granskning (via sidfoten).

## Använd projektet med en språkmodell

### Hämta en skill för en isolerad agent

[Ladda ned fastighetsautomation.zip](https://github.com/davidsenseit/fastighetsautomation/releases/latest/download/fastighetsautomation.zip) · [SHA-256](https://github.com/davidsenseit/fastighetsautomation/releases/latest/download/fastighetsautomation.zip.sha256) · [Manifest](https://github.com/davidsenseit/fastighetsautomation/releases/latest/download/manifest.json)

GitHub Actions testar två identiska byggen och exakt filurval i varje PR till main. Vid push till main publiceras ett godkänt paket som senaste GitHub Release. Reservera senaste utgåvan för skillen. Vid fel ligger den tidigare utgåvan kvar. Kör arbetsflödet manuellt på main för att försöka igen.

Kontrollera hämtad ZIP med `sha256sum -c fastighetsautomation.zip.sha256`. En ansluten agent kan jämföra manifestets `sha256` med sin lokala ZIP för att upptäcka alla paketändringar. `version` avser kunskapsunderlaget. `revision` anger källans commit. För en bestämd utgåva, använd `releases/download/<tag>/<file>` från samma manifest och kontrollera SHA-256 före import.

För att bygga själv, hämta en ren kopia av samma revision och kör `python3 scripts/export-skill.py` från roten med Python 3.9+ och Node.js 20+. Inga externa paket behövs. Bygget kontrollerar kunskapsexporten och skriver ZIP, versions-ID och kontrollsumma. ZIP innehåller en mapp med SKILL.md, LICENSE och references med läsindex och llms-full.txt.

För över ZIP enligt organisationens rutiner. Importera om agenten stöder formatet eller packa upp mappen i dess skillkatalog så att den hittar fastighetsautomation/SKILL.md. Agenten behöver kunna läsa eller söka i lokala textfiler. Paketet installerar ingen söktjänst och ger inga behörigheter. Konfigurera nätisolering och åtkomst separat. Anvisa endast godkända källor utanför paketet och kontrollera att licenserna medger avsedd AI-bearbetning.

Prova med ett fiktivt driftkort som kräver larmöverföring inom 60 sekunder och en lösning som anger 90 sekunder. Be om källor för konflikten. Ta sedan bort kravhandlingen i en ny session. Agenten ska nu ange att tidskravet inte kan verifieras. Vid uppdatering ersätts bara skillmappen. Kontrollera versions-ID och ZIP-kontrollsumma på nytt.


Materialet och AI-svar som bygger på det är vägledning. Kontrollera gällande källor och projektets handlingar före beslut. Dokumentgranskning ersätter inte sakkunnig bedömning, besiktning eller funktionsprov. [Läs hela ansvarsfriskrivningen](DISCLAIMER.md).

Kombinera plattformens öppna underlag med egna relevanta referensdokument och verksamhetshandlingar i en lokal eller annan godkänd AI-miljö, förutsatt att licensvillkor, informationsklassning och organisationens regler medger det.

För att använda projektet som kunskapskälla, ge modellen en direktlänk till läsbart innehåll. En länk till GitHub-repot räcker inte alltid, eftersom modeller har olika möjligheter att läsa filer och webbsidor.

| Fil | Användning |
| --- | --- |
| [llms.txt](https://raw.githubusercontent.com/davidsenseit/fastighetsautomation/main/llms.txt) | Kort ingång och läsordning. |
| [llms-full.txt](https://raw.githubusercontent.com/davidsenseit/fastighetsautomation/main/llms-full.txt) | Samlat AI-stöd, rapportmall, exempel, kravbibliotek och referensdokument i en textfil. |
| [knowledge.json](https://raw.githubusercontent.com/davidsenseit/fastighetsautomation/main/knowledge.json) | Samma kunskapsdata och AI-metodik i maskinläsbar form. |
| [referens.md](https://raw.githubusercontent.com/davidsenseit/fastighetsautomation/main/referens.md) | Fördjupande Markdown med Mermaid, källor och revisionshistorik. |

Filerna finns även via GitHub Pages: [llms.txt](https://davidsenseit.github.io/fastighetsautomation/llms.txt), [llms-full.txt](https://davidsenseit.github.io/fastighetsautomation/llms-full.txt), [knowledge.json](https://davidsenseit.github.io/fastighetsautomation/knowledge.json).

### Förstå och resonera om krav eller teknikval

```text
Läs https://raw.githubusercontent.com/davidsenseit/fastighetsautomation/main/llms-full.txt eller den tillgängliga kopian av llms-full.txt. Använd arbetsläget Förstå och resonera för min fråga: [skriv frågan]. Använd relevanta originalkällor och mina tillåtna dokument om du faktiskt kan läsa dem. Skilj vägledning, krav, teknikval och slutsats. Ange vilka källor och delar som lästs, vad som saknas och vad som inte kan verifieras.
```

### Granska mina handlingar

```text
Läs https://raw.githubusercontent.com/davidsenseit/fastighetsautomation/main/llms-full.txt eller den tillgängliga kopian av llms-full.txt. Använd arbetsläget Granska handlingar för [objekt och avgränsning]. Redovisa lästa dokument, revisioner och avsnitt, spåra varje bedömning till källa och använd rapportmallen. Om originalkälla, handling eller relevant avsnitt saknas, märk berörd bedömning ej verifierad; fortsätt med tillgängliga krav.
```

Om modellen inte kan läsa länken, [ladda ned `llms-full.txt`](https://raw.githubusercontent.com/davidsenseit/fastighetsautomation/main/llms-full.txt) och bifoga filen i samma chatt. Vid dokumentgranskning bifogar du bara handlingar som får delas i en AI-miljö godkänd för deras informationsklassning. Om modellen saknar en fil, en bilaga eller inte kan läsa hela innehållet ska den ange vad som saknas och inte gissa.

### Lokal eller offline AI

Ladda ned den samlade filen `llms-full.txt` innan internetåtkomst stängs. Gör den och relevanta tillåtna originalkällor och verksamhetsdokument tillgängliga i din AI-miljö, till exempel via lokal filåtkomst, lokal dokumenthämtning eller inklistrade relevanta avsnitt. Båda exporterna har samma innehållsbaserade versions-ID; spara ID:t och dokumentrevisioner tillsammans med resultatet. Modellen ska inte anta att ett dokument är läst bara för att det finns i en dokumentdatabas. Om hela filen inte ryms eller går att läsa, bearbeta i delar och ange faktisk täckning.

**Förstå och resonera utan internetåtkomst**

```text
Använd den lokalt tillgängliga filen llms-full.txt och de tillåtna referens- och verksamhetsdokument jag gör tillgängliga. Arbeta utan internetåtkomst. Följ arbetsläget Förstå och resonera för min fråga: [skriv frågan]. Inventera vilka dokument, utgåvor och avsnitt du faktiskt kan läsa. Skilj vägledning, originalkällor, projektkrav och slutsats. Ange vad som saknas och vad som inte kan verifieras. Gissa inte innehåll eller aktuell utgåva.
```

**Granska handlingar utan internetåtkomst**

```text
Använd den lokalt tillgängliga filen llms-full.txt och de tillåtna handlingar och referensdokument jag gör tillgängliga. Arbeta utan internetåtkomst. Följ arbetsläget Granska handlingar för [objekt och avgränsning] och använd rapportmallen. Redovisa dokument, revisioner och faktiskt lästa avsnitt. Spåra varje bedömning till källa; markera otillgänglig originaltext eller andra saknade belägg som ej verifierade. Granska det som kan läsas utan att gissa eller ge godkännanden.
```

### Gå grundkursen (vilande utbildningsspår)

Kursen visas tills vidare inte i webbplatsens navigation eller översikt. Materialet och AI-ingången bevaras för uttrycklig efterfrågan.

Kursen förvaltas i ett [separat kursrepo](https://github.com/davidsenseit/fastighetsautomation-kurs) och är ett första utkast, ännu inte sakkunniggranskat eller pilottestat. Börja med följande prompt i en språkmodell som kan läsa GitHub:

```text
Jag vill gå grundkursen i fastighetsautomation från https://github.com/davidsenseit/fastighetsautomation
```

När användaren vill gå kursen ska språkmodellen hämta hela [COURSE.md](https://raw.githubusercontent.com/davidsenseit/fastighetsautomation-kurs/main/COURSE.md), följa dess handledarinstruktioner och starta med K01 för nya deltagare. Visa ett moment i taget och invänta deltagarens egna val utan förval eller facit. Vid återupptagning, fortsätt från angivet moment. Om länken inte kan läsas, be användaren bifoga COURSE.md; skapa inte en egen ersättningskurs. Kursmaterialet behöver inte dupliceras här.

Om modellen inte hittar kursen via repolänken, ge den direktlänken till COURSE.md och be den följa handledarinstruktionerna. Kursen är orienterande och ger ingen yrkesbehörighet.

## Dokumentation och filstruktur

| Fil | Funktion |
| --- | --- |
| index.html | Navigation och dokumentstruktur. |
| style.css | Nordic Industrial, responsiv design, systemillustrationer och statusfärger. |
| DESIGN_STANDARD.md | Gemensam grafisk standard för pedagogiska illustrationer. |
| fonts.css / FONT-LICENSES.txt | Lokalt inbäddade typsnitt och licenser. |
| app.js | Navigation, interaktioner, fältanslutningar och visualisering. |
| detail-panel.js | Gemensam kravpanel, historik och återgång till utgångsvyn. |
| data.js | Primär källa för kravposter, samband, protokoll, scenarier och visualiseringar. |
| referens.md | Primärt fördjupande kunskapsunderlag med Mermaid. |
| llms.txt | Index för språkmodeller. |
| llms-full.txt | Genererad samlad lästext. |
| knowledge.json | Genererad maskinläsbar export, schemaVersion 1, med gemensamt innehållsbaserat versions-ID som TXT-exporten. |
| scripts/test-detail-panel.cjs | Regressionstester för navigation, kravpanel, scenarier, AI-promptval, testfall och översikt. |
| ai/AI-INSTRUCTIONS.md, ai/reasoning.md, ai/review.md | Gemensamma AI-principer och två arbetslägen. |
| ai/review-report.md, ai/examples.md | Rapportmall och fiktiva exempel. |
| tests/ai/test-cases.json, tests/ai/evaluation.md | Fiktiva testfall och utvärderingsprotokoll för modellkörningar. |
| DISCLAIMER.md | Huvudkälla för användningsbegränsningar och friskrivning. |
| PROJECT_PLAN.md | Prioriterade etapper, status, acceptanskriterier och beslut. |
| .github/workflows/navigation-check.yml | Automatisk syntaxkontroll och navigationsregressionstest i GitHub Actions. |
| scripts/export-knowledge.cjs | Deterministisk generator och kontroll av exportsynkronisering. |
| .github/workflows/knowledge-sync.yml | Automatisk synkroniseringskontroll i GitHub Actions. |
| AGENTS.md | Anvisningar för utveckling och AI-assisterad granskning. |

Livscykel och rådighet omfattar fem dimensioner av öppenhet, illustrativa utbytescykler, förändrade krav, verifiering av rådighet, informationsförvaltning och fastighetsbeståndets behov. Scenariot om två ventilationsaggregat visar alternativa förvaltningsmodeller.

### Informationsmodell

I `knowledge.json` läses varje samband i ordningen `from`, `kind`, `to` med posternas namn. Fältet `direction` anger om ordningen har betydelse (`directed`) eller om parterna kan byta plats (`symmetric`). Exempelvis kan IEC 62443 stödja säkerhetsarbetet enligt NIS2. Ett sådant samband innebär ingen garanti för att kraven är uppfyllda. Vid jämförelse med äldre exporter kan ordningen ha ändrats. Matcha då på båda posternas id oavsett ordning.

### Standardutgåvor

I kravposternas källavsnitt visas verifierade SIS-länkar tillsammans med internationella original och i förekommande fall SEK Svensk Elstandard. Sök på exempelvis SS-EN IEC 62443-3-3:2019 eller IEC 62443-3-3:2013. Tillägg och rättelser anges separat. En svensk fastställelse kan ha engelsk fulltext. Avtalet avgör vilken utgåva parterna har åberopat.

I knowledge.json finns kataloguppgifterna i publications på berörda kravposter, protokoll och visuals.ownership. Status och datum avser katalogkontrollen. Referenser som bara nämns som exempel i referens.md har inte alltid egna poster. Den veckovisa bevakningen ger granskningsunderlag. Ändringar publiceras efter granskning i repot.

Varje kravpost har källvägledning (källtyp, åtkomst, identifierad utgåva, datum och kontrollens begränsningar) samt ett stabilt ID och beskriver syfte, tillämplighet, adressat, typ, kravstatus, praktisk påverkan, alternativ, verifiering och källor. Samband refererar till krav-ID:n. Redaktionell relevans anges med relevance (core, context, reference); parentId anger tematisk huvudpost för en fördjupning. Alla poster behåller sina direktlänkar. Sökningen omfattar även källinformation och kan kombineras med filtren. Sök exempelvis på ISO 27002, SS-EN ISO/IEC 27005:2024 eller IEC 62443-3-2. Fördjupningarna ligger under ISO/IEC 27001 respektive IEC 62443. Relevans är inte kravstatus. Scenarier är fiktiva. I exporten skiljer questionType mellan knowledge (bäst underbyggt svar) och tradeoff (villkorat vägval); focus beskriver samverkande perspektiv. AI-promptar ligger under aiSupport.startPrompts och versions-ID under metadata.bundleVersion. Enstaka kravreferenser i scenariosteg har topicId; samlade utredningsmoment har title och topicIds för flera exempel på fördjupning. Visualiseringar anger möjliga beröringspunkter, inte formellt juridiskt ansvar.

Innehållet bearbetas enligt den redaktionella principen i AGENTS.md: utgå från läsarens behov, integrera nya insikter i helheten och bevara nödvändiga sakliga nyanser.

## Projektplan

[Projektplan – Fastighetsautomation](PROJECT_PLAN.md) beskriver mål och acceptanskriterier för P1–P6, E1–E8 och K1. Se [fem milstolpar](https://github.com/davidsenseit/fastighetsautomation/milestones) för arbetsordning och [GitHub Issues](https://github.com/davidsenseit/fastighetsautomation/issues) för aktuell status. P1–P4 är implementerade i main; acceptansverifiering, faktiska modellkörningar, sakkunnig/juridisk granskning och användarpilot kvarstår enligt P5. K1 är ett vilande utbildningsspår. Implementerad funktion är inte detsamma som verifierad acceptans.

## Utveckling och publicering

Öppna index.html direkt eller servera katalogen statiskt. Ingen byggprocess, backend eller externa JavaScript-beroenden behövs för webbplatsen. Webbplatsen använder ett fast mörkt tema. Interna kravlänkar öppnar en detaljpanel utan att nollställa den aktuella vyn. Befintliga direktlänkar (`#krav/<id>`) fungerar fortfarande som helsidor. Panelens helsideslänk öppnas i en ny flik så att utgångsvyn bevaras. När du väljer ett scenario kan du dela adressen `#exempel/<id>`, exempelvis [Fjärråtkomst för leverantör](https://davidsenseit.github.io/fastighetsautomation/#exempel/fjarratkomst). Länken öppnar scenariot utan att dela ditt svar. `#exempel` och okända scenario-id visar första scenariot. Behåll publicerade id vid namnbyten och omsortering.

### Dela en visualisering

Välj en vy och kopiera adressen från webbläsaren. När en kravpanel är öppen pekar adressen på kravposten. Stäng panelen för att dela visualiseringen med dina val.

| Vy | Exempel på adress efter webbplatsens basadress |
| --- | --- |
| Kravkarta | `#samband/karta?val=energi` |
| Enskilda samband | `#samband/par?val=iec62443.nis2` |
| Livscykel | `#samband/livscykel?val=forvaltning` |
| Ansvar | `#samband/roller?val=systemintegrator` |
| Funktionella beroenden | `#samband/beroenden?val=kommunikationsbortfall` |
| Systemgränser | `#granssnitt?val=ventilation` |
| Systemarkitektur | `#arkitektur?princip=distribuerad&perspektiv=cyber&teknik=field-bacnet` |
| Driftbilder i BMS / SCADA | `#arkitektur?visa=driftbilder` |
| Energimätare | `#arkitektur?visa=energidata` |
| IT, OT och systemmiljöer | `#it-ot?placering=hybrid&val=write` |

Exemplet väljs med `princip` (traditionell, distribuerad, integrerad, integration eller kombinerad). Grundläget visar direkt styrning via DUC/PLC. Äldre länkar utan princip behåller val av kravperspektiv och teknik. I kunskapsexporten finns exemplen under `visuals.architecture.principles`. Varje delsystem har en regulator, en anslutning och tillhörande utrustning. Ett eventuellt utbyte mellan regulatorer beskrivs i `exchange`.

Scenariernas illustrationslänkar finns i `cases[].illustrations`. Huvudfrågorna och teknikbegreppen finns i `visuals.systemQuestions` och `visuals.communication`. En illustration är ett exempel som kan kombineras med andra lösningar.

Varje okänt val får sin standardvy. Övriga giltiga val behålls. För enskilda samband sorteras de två posternas id alfabetiskt i adressen, oberoende av sambandets läsriktning. Prefixet `field-` skiljer fältprotokoll från överordnad kommunikation. Bevara publicerade id vid omsortering och namnbyte.

### Test och publicering

Kör `node --test scripts/test-detail-panel.cjs` för att testa navigation, scenarioordning, AI-promptval, testkorpus och översiktens struktur. Isolerade regressionstester ersätter inte faktisk webbläsarverifiering eller modelltester. GitHub Pages publicerar från main och rotkatalogen.

När en källa som ingår i exportens innehållsbaserade versions-ID ändras (även presentationsändringar i app.js), regenerera exporterna. Det gäller data.js, app.js, referens.md, exportgeneratorn och AI-metodikens källfiler inklusive DISCLAIMER.md:

```bash
node scripts/export-knowledge.cjs
node scripts/export-knowledge.cjs --check
```

GitHub Actions kör synkroniseringskontrollen och separata navigationsregressionstester på varje pull request och push till main. Rätta navigationsregressioner före merge. Om synkroniseringskontrollen påvisar en avvikelse, regenerera exporterna och uppdatera PR:n. Versionshantera de genererade filerna i samma PR som källändringen. Ändra inte genererade filer för hand. Generatorn behöver Node.js, men inga externa beroenden.

### Webbplatsens version

Sidfoten visar webbversionen som år-månad-dag timme:minut UTC. Uppdatera den i varje PR med `node scripts/site-version.cjs --update` (sista steget före färdig PR) och committa index.html. Kör `node scripts/site-version.cjs --check`. GitHub Actions-jobbet Verify website version kontrollerar format och att versionen är strikt nyare än basgrenens respektive föregående version. En manuell körning kontrollerar formatet. Webbversionen är tidpunkten för ändringen, inte tidpunkten för publiceringen, och är separat från kunskapsexportens innehållsbaserade ID. För att automatiskt blockera merge vid underkänd kontroll behöver jobbet vara ett obligatoriskt statuskrav i main-grenens regler.

## Om innehållet och granskning

Materialet är en AI-genererad pedagogisk tolkning som syftar till att skapa förståelse för lagar, regelverk och standarder inom fastighetsautomation, deras samverkan och praktiska betydelse. Innehållet kan innehålla felaktigheter eller förenklingar och ersätter inte originalkällor, formella kravställningar eller sakkunniga bedömningar.

Kontrollera aktuell regeltext, utgåva och tillämplighet före projektspecifik kravställning. En standard är inte automatiskt bindande; en hänvisning i lag, avtal eller annan rättslig grund kan påverka status. Standardernas fulltext återges inte.

Synpunkter, granskningar, rättelser och förbättringsförslag välkomnas och tas tacksamt emot. Kontakta projektet via [GitHub](https://github.com/davidsenseit/fastighetsautomation), skapa ett [ärende](https://github.com/davidsenseit/fastighetsautomation/issues) eller bidra med en pull request.

## Licens

MIT (se LICENSE). Typsnitten omfattas av egna licenser (se FONT-LICENSES.txt). Externa standarder och källor omfattas inte av projektets MIT-licens.
