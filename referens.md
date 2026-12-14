# Generella krav för fastighetsautomation

| Dokumentuppgift | Värde |
| --- | --- |
| Dokumenttyp | Beskrivning och referensunderlag |
| Revision | 23 |
| Datum | 2026-12-14 |
| Geografisk tillämpning | Sverige och EU |
| Status | Vägledande underlag för kravställning |

## 1. Syfte och omfattning

Förstå vilka regelverk och standarder som är relevanta inom fastighetsautomation, varför de finns, hur de samverkar och vad de innebär för tekniska system över hela livscykeln. Plattformen ger en första orientering och vägleder till officiella källor. Den ersätter inte originaldokument eller projektspecifik utredning. Biblioteket består av egna pedagogiska sammanfattningar och officiella källhänvisningar, inte licensierade standarders fulltext. Kunskapen ska stödja välgrundade beslut, inte föreskriva en viss teknik.

Dokumentet beskriver de regelverk, standarder och avtalskrav som kan påverka projektering, installation, integration, driftsättning, förvaltning och avveckling av fastighetsautomation (FA). Det omfattar fältutrustning, DUC/PLC, nätverk, överordnade system (BMS), datahantering och eventuella AI-funktioner.

Dokumentet är leverantörsneutralt och riktar sig främst till offentliga fastighetsägare, exempelvis kommuner och regioner, samt deras samarbetspartner. Endast kravområden som kan vara relevanta för fastighetsautomation behandlas; översikten är inte uttömmande. Det utgör inte en uttömmande juridisk bedömning, certifiering, färdig kravspecifikation eller kontraktshandling.

Plattformen behandlar krav som påverkar fastighetsautomationens funktion, konstruktion, integration, säkerhet och förvaltning. Angränsande tekniska system beskrivs genom relevanta gränssnitt, ansvar och funktionsberoenden. Krav på angränsande systems interna konstruktion och installation ligger utanför omfattningen.

### 1.1 Kravens status

| Typ | Betydelse |
| --- | --- |
| Lag, förordning, myndighetsföreskrift | Bindande inom sitt tillämpningsområde. |
| EU-direktiv | Genomförs normalt i nationell rätt; kontrollera svensk genomförandelagstiftning. |
| Standard | Normalt frivillig; kan bli avtalskrav eller ge stöd för att visa överensstämmelse. |
| Allmänt råd och branschregel | Vägledning; inte i sig likvärdig med lagkrav. |
| Verksamhets- och beställarkrav | Internt styrande enligt organisationens beslut; bindande för externa leverantörer enligt kontraktet. Kan inte sätta tvingande rätt ur spel. |

En svensk utgåva kan vara på engelska. Exempelvis fastställdes [SS-EN IEC 62443-3-3:2019](https://www.sis.se/produkter/informationsteknik-kontorsutrustning/natarkitekturer/ss-en-iec-62443-3-3/) i Sverige 2019 medan [IEC 62443-3-3:2013](https://webstore.iec.ch/en/publication/7033) publicerades internationellt 2013. Årtalen avser olika publiceringar. Kontrollera även [den svenska rättelsen AC 1](https://www.sis.se/produkter/produktionsteknik/industriell-processtyrning/matning-och-styrning-av-industriella-processer/ss-en-iec-62443-3-3-ac-1/) och vilket underlag som ingår i avtalet. En ny utgåva ändrar inte automatiskt befintliga avtal.

Standarden ska anges med relevant utgåva i kontrakt och verifieringsplan. Att en produkt följer en standard innebär inte att hela installationen uppfyller den.

```mermaid
flowchart TD
    A["Lagstiftning och föreskrifter"] --> E["Projektspecifik kravbild"]
    B["Standarder och branschregler"] --> E
    C["Verksamhetens behov och risker"] --> E
    D["Avtal och tekniska anvisningar"] --> E
    E --> F["Projektering och systemdesign"]
    F --> G["Installation och integration"]
    G --> H["Provning och verifiering"]
    H --> I["Förvaltning och uppföljning"]
    I --> E
```

## 2. Övergripande kravstruktur

Redaktionellt skiljs centrala kravkällor och metoder från tillämpningsberoende områden och fördjupande referenser. Indelningen beskriver närhet till fastighetsautomation, inte juridisk betydelse eller en komplett kravlista. Även en specialiserad referens kan vara avgörande i ett specifikt projekt.

```mermaid
flowchart TD
    FA["Fastighetsautomation"]
    FA --> A["Byggnad och installation"]
    FA --> B["Digitala system"]
    FA --> C["Genomförande och förvaltning"]
    A --> A1["Energi och inomhusmiljö"]
    A --> A2["Brand och personsäkerhet"]
    A --> A3["Elsäkerhet och produktkrav"]
    B --> B1["Interoperabilitet och data"]
    B --> B2["IT- och OT-säkerhet"]
    B --> B3["AI och integritet"]
    C --> C1["Kontinuitet och robusthet"]
    C --> C2["Entreprenad och kvalitet"]
    C --> C3["Provning och dokumentation"]
```

## 3. Byggnad, energi och inomhusmiljö

### 3.1 Regelverk

PBL är plan- och bygglagen, PBF är plan- och byggförordningen och BFS är Boverkets författningssamling. PBL anger övergripande krav, PBF preciserar dem och Boverkets föreskrifter ger detaljerade regler. BFS innehåller även allmänna råd, som är vägledning. Här behandlas inte hela författningsmassan, utan endast exempel på områden som kan beröra fastighetsautomation.

| Referens | Tillämpning på FA |
| --- | --- |
| PBL (2010:900), PBF (2011:338) | Tekniska egenskaper, byggprocess och kontroll. |
| Boverkets föreskrifter (BFS) | Byggnadens funktioner avseende energi, hälsa, brand, säkerhet och buller. |
| EPBD, direktiv (EU) 2024/1275 | Energiprestanda, fastighetsautomation och styrning. |
| EED, direktiv (EU) 2023/1791 | Energieffektivisering och, där tillämpligt, energikartläggning och energiledning. |
| Lag (2006:985) om energideklaration för byggnader | Energiprestanda och uppföljning enligt gällande regler. |
| Miljöbalken (1998:808) | Hälsoskydd, egenkontroll och förebyggande av olägenheter. |
| Arbetsmiljölagen (1977:1160), AFS 2023:12 | Arbetsplatsens ventilation, luftkvalitet, klimat samt relevanta gränssnitt för utrymning och larm. |
| OVK enligt PBL/PBF och tillämpliga föreskrifter | Funktionskontroll av ventilationssystem; automationen ska möjliggöra relevant provning enligt projektkraven. |
| HSLF-FS 2024:10, FoHMFS 2014:18 | Allmänna råd om temperatur respektive ventilation; stöd i hälsoskyddsbedömningar. |

### 3.2 EPBD och fastighetsautomation

Artikel 13.9–13.10 i omarbetade EPBD anger att medlemsstater ska ställa krav på BACS i lokalbyggnader när det är tekniskt och ekonomiskt genomförbart:

| Nominell systemeffekt | Tidpunkt enligt direktivet |
| --- | --- |
| Över 290 kW | 31 december 2024 |
| Över 70 kW | 31 december 2029 |

Gränserna avser den nominella effekten för uppvärmningssystem eller luftkonditioneringssystem, även när respektive system kombineras med ventilation. Artikel 13.10 omfattar kontinuerlig observation och analys av energianvändning, möjlighet till anpassning, jämförelse och identifiering av effektivitetsförluster, kommunikation över fabrikatsgränser samt övervakning av inomhusmiljön (med datum 29 maj 2026 för sistnämnda funktion i direktivet).

Artikel 13 innehåller även bestämmelser om vissa bostadsbyggnader och automatisk belysningsstyrning. Kontrollera byggnadstyp, systemeffekt, undantag och svensk genomförandereglering innan konkreta krav tillämpas.

**Svensk övergång:** Boverkets nya byggregler tillämpas fullt ut för nya ärenden från 1 juli 2026, med förbehåll för äldre ärenden. Nya energihushållningsföreskrifter BFS 2026:9 gäller från 1 oktober 2026, med särskild övergångstid till 30 september 2027 och vissa undantag. Avgör författningsval separat för varje projekt.

### 3.3 Standarder och vägledning

| Standard | Område |
| --- | --- |
| [SS-EN ISO 52120-1:2022](https://www.sis.se/produkter/byggnadsmaterial-och-byggnader/skydd-av-och-i-byggnader/varmeisolering/SS-EN-ISO-52120-12022/) | Automationsfunktioners bidrag till energiprestanda; stöd för kravspecifikation. |
| [SS-EN ISO 50001:2018](https://www.sis.se/produkter/foretagsorganisation/foretagsorganisation-och-foretagsledning-ledningssystem/ledningssystem/ss-en-iso-5000120182/) med [A1:2024](https://www.sis.se/produkter/foretagsorganisation/foretagsorganisation-och-foretagsledning-ledningssystem/ledningssystem/SS-EN-ISO-500012018A12024/), ISO 50006 | Energiledning, energibaslinjer och indikatorer. |
| SS-EN 16798-serien, exempelvis [SS-EN 16798-1:2019](https://www.sis.se/produkter/byggnadsmaterial-och-byggnader/bygginstallationer/allmant/ss-en-16798-12019/) | Ventilation och inomhusmiljö. |
| [SS-EN ISO 7730:2025](https://www.sis.se/produkter/miljo-och-halsoskydd-sakerhet/ergonomi/ss-en-iso-77302025/) | Termisk komfort, PMV och PPD. |
| [SS-EN 12599:2026](https://www.sis.se/produkter/byggnadsmaterial-och-byggnader/bygginstallationer/ventilation-och-luftkonditionering/ss-en-125992026/) | Provning och mätning vid överlämnande av ventilationssystem. |
| SS-EN 1434, exempelvis [SS-EN 1434-1:2022](https://www.sis.se/produkter/metrologi-och-matning-fysikaliska-fenomen/termodynamik-och-temperaturmatningar/instrument-for-temperaturmatning/SS-EN-1434-12022/) | Värmeenergimätare. |
| MID 2014/32/EU | Mätinstrument för reglerad användning, när instrumentet och användningen omfattas. |

### 3.4 Exempel på projektspecifika funktioner

- Tidstyrning, behovsstyrning, återvinning och samordning av värme, kyla och ventilation.
- Mätning, trendloggning, energinyckeltal, avvikelselarm och dokumenterade beräkningsgrunder.
- Verifierade gränsvärden för temperatur, luftflöde, CO₂, tryck och fukt där relevant.
- Övervakning av mätkvalitet och felaktiga eller uteblivna värden.
- Energioptimering underordnad avsedda verksamhets-, hygien- och säkerhetsfunktioner.
- Tappvarmvatten- och VVC-funktioner utifrån hygienkrav och risk för skållning och mikrobiell tillväxt.
- Mätpunkter och funktioner för OVK, injustering och uppföljning.

## 4. Brand, funktionell säkerhet och kritiska installationer

| Referens | Tillämpning |
| --- | --- |
| LSO (2003:778) | Ägares och nyttjanderättshavares brandskyddsansvar. |
| Boverkets tillämpliga brandskyddsföreskrifter, exempelvis BFS 2024:7 | Projekterade brandfunktioner som påverkar FA. |
| SS-EN 54-serien | Branddetekterings- och brandlarmsystem. |
| SS-EN 12101-serien | Brandgas- och rökkontrollsystem. |
| SBF 110 och SBF 120 | Branschregler för angränsande brandlarm respektive vattensprinklersystem; relevanta som referenser vid gränssnitt och samordning. |
| LBE (2010:1011), MSBFS 2020:1 och MSBFS 2023:2 | Vid tillämplig hantering av brandfarlig gas eller vätska: ventilationsfunktion och övervakning enligt projektering och riskbedömning. |
| IEC 61508, exempelvis [SS-EN 61508-1:2011](https://www.sis.se/produkter/miljo-och-halsoskydd-sakerhet/maskinsakerhet/ssen6150812/) | Funktionell säkerhet för elektriska/elektroniska/programmerbara säkerhetsrelaterade system, när tillämpligt. |
| SS-EN ISO 13849-1 och IEC 62061 | Maskiners säkerhetsrelaterade styrsystem, när tillämpligt. |

Brandskyddsbeskrivning och brandfunktionsmatris bestämmer vilka funktioner som berör FA. Brandlarmscentral och sprinklersystem kan vara separata system; exempel på FA-gränssnitt är styrsignal från brandlarmscentral för aggregatstopp samt summalarm från sprinkler. SBF 110 och SBF 120 behandlas här som referenser till angränsande system. Säkerhetsfunktioner får inte göras beroende av ospecificerade BMS-, nätverks- eller AI-funktioner. Avgränsa ansvar mellan brandlarm, ventilation, brandgasstyrning, kraft, hiss och styrentreprenad.

Exempel på verifiering: spjällposition, återkoppling, aggregatstopp, fläktar i branddrift, felindikering, spänningsbortfall och återställning. Provning ska utgå från godkänd brandskyddsprojektering, inte en generisk funktionslista.

### 4.1 Systemgräns och samverkan

```mermaid
flowchart TD
    subgraph FA["Fastighetsautomation"]
        B["BMS: driftinformation"]
        A["DUC / PLC: tilldelad styrning"]
        A --- B
    end
    subgraph T["Angränsande system"]
        F["Brandlarmscentral"]
        S["Sprinklersystem"]
    end
    F -->|Exempel på projekterad styrsignal| A
    S -->|Exempel på summalarm| A
```

Illustrativt exempel på separata system. Brandskyddsprojekteringen avgör signalväg, funktion, prioritet, felhantering och ansvar.

## 5. Elsäkerhet och produktkrav

| Referens | Område |
| --- | --- |
| Elsäkerhetslagen (2016:732), Elsäkerhetsverkets föreskrifter | Säkert elinstallationsarbete, kompetens och kontroll. |
| ELSÄK-FS 2017:3 | Elinstallationsföretagens egenkontroll. |
| [SS 436 40 00:2023](https://www.sis.se/produkter/elektroteknik-24c2329a/elinstallatorer-el/ss-436-40-00-utg-42023/) med [R1:2024](https://www.sis.se/produkter/byggnadsmaterial-och-byggnader/bygginstallationer/elinstallationer/ss-436-40-00-utg-42023r12024/) / IEC 60364-serien | Lågspänningsinstallationer. |
| SS-EN IEC 61439-serien, exempelvis [del 1:2021](https://www.sis.se/produkter/elektroteknik-24c2329a/kopplingsapparater-och-kopplingsutrustning/kopplingsutrustningar-och-elkopplare-for-lagspanning/ss-en-iec-61439-1-utg-32021/) med [AC1:2022](https://www.sis.se/produkter/elektroteknik-24c2329a/kopplingsapparater-och-kopplingsutrustning/kopplingsutrustningar-och-elkopplare-for-lagspanning/ss-en-iec-61439-1-utg-32021ac12022/) | Kopplingsutrustning för lågspänning, där aktuell skåptyp omfattas. |
| SS-EN 60204-1 | Maskiners elutrustning, när tillämpligt. |
| [SS-EN 60529](https://www.sis.se/produkter/miljo-och-halsoskydd-sakerhet/skydd-mot-elchock/ssen605292/) med [AC 1](https://www.sis.se/produkter/miljo-och-halsoskydd-sakerhet/skydd-mot-elchock/ssen60529ac1/) och [AC 2](https://www.sis.se/produkter/miljo-och-halsoskydd-sakerhet/skydd-mot-elchock/ss-en-60529-ac-2/) | Kapslingsklasser (IP). |
| EMC-direktivet 2014/30/EU | Elektromagnetisk kompatibilitet. |
| Lågspänningsdirektivet 2014/35/EU | Elektrisk utrustning inom angivna spänningsgränser. |
| Radioutrustningsdirektivet 2014/53/EU | Radioutrustning, där tillämpligt. |
| Maskindirektivet 2006/42/EG respektive maskinförordningen (EU) 2023/1230 | Maskiners säkerhet; kontrollera övergången till förordningens huvudsakliga tillämpning 20 januari 2027. |
| RoHS 2011/65/EU, WEEE 2012/19/EU | Materialbegränsningar och avfallshantering, för berörda produktkategorier. |

Avgör vem som är tillverkare, installatör respektive integratör och om ändringar påverkar produktens överensstämmelse. CE-märkning är inte ett allmänt bevis på hela anläggningens säkerhet. Kontrollera eventuella krav på försäkran om överensstämmelse och teknisk dokumentation.


### 5.1 Maskinsäkerhet och produktansvar

Utgångspunkten är vilka maskinfunktioner och gränssnitt FA faktiskt påverkar. Normal styrning och övervakning innebär inte automatiskt att FA utför en maskins säkerhetsfunktion. Specialiststandarderna nedan används som fördjupning där riskbedömning och systemgränser motiverar det.

Maskinreglerna avser maskinens säkerhet. De kan beröra både fältutrustning (exempelvis aggregat, pumpar och fläktar), styrsystem och överordnad kommunikation när denna påverkar säkerhetsfunktioner. Anslutning till samma BMS innebär inte automatiskt att en sammansatt maskin uppstår.

| Regelverk | Status och tillämpning |
| --- | --- |
| Maskindirektivet 2006/42/EG / AFS 2023:4 | Bindande inom tillämpningsområdet före övergången 20 januari 2027. |
| Maskinförordningen (EU) 2023/1230 | Huvudsaklig tillämpning från 20 januari 2027. Kontrollera övergångsbestämmelser och datum. |
| AFS 2023:11 | Säker användning av arbetsutrustning; arbetsgivaransvar som skiljer sig från tillverkaransvar. |
| SS-EN ISO 12100 | Frivillig standard för riskbedömning och riskreducering, om inte åberopad. |
| SS-EN ISO 13849-1 och -2 | Konstruktion och validering av säkerhetsrelaterade styrsystem, inklusive Performance Level (PL). |
| IEC 62061 | Alternativ eller kompletterande metod för funktionell säkerhet inom sitt tillämpningsområde, inklusive SIL. |
| SS-EN 60204-1 | Maskiners elektriska utrustning. |
| SS-EN ISO 14118 | Förhindrande av oväntad start. |

Val av standard styrs av riskbedömning, tillämpningsområde, aktuella utgåvor och kontrakt. Harmoniserade standarder kan ge presumtion om överensstämmelse endast i den omfattning de täcker tillämpliga krav och är offentliggjorda för rätt regelverk. Standardhänvisning eller CE-märkning av enskilda komponenter garanterar inte att hela maskinen uppfyller kraven.

```mermaid
flowchart TD
    A["Identifiera maskin och systemgräns"] --> B["Bedöm tillämpligt regelverk och ansvar"]
    B --> C["Riskbedömning: före och efter ändring"]
    C --> D{"Uppfylls kriterier för väsentlig ändring enligt artikel 3.16?"}
    D -->|Ja, när förordningen gäller| E["Tillverkaransvar enligt artikel 18"]
    D -->|Nej| F["Fortsatt ansvar för säker användning och ändring"]
    E --> G["Verifiera och validera säkerhetsfunktioner"]
    F --> G
```

Flödet är en pedagogisk förenkling för ändringar där maskinförordningen är tillämplig. Vid en förändring som inte förutsetts av tillverkaren måste de exakta kriterierna i artikel 3.16 bedömas, inklusive nya eller ökade risker som kräver tillkommande skydd med ändring av befintligt säkerhetsstyrsystem, eller extra skyddsåtgärder för stabilitet eller mekanisk hållfasthet. Ett styrbyte, en digital ändring eller ett nytt BMS innebär inte automatiskt en väsentlig ändring. Utred ansvar, risker och verifiering även när artikel 18 inte är tillämplig. 

Maskinförordningens bilaga III 1.1.9 och 1.2.1 behandlar skydd mot otillåten påverkan och säkra styrsystem. IEC 62443 kan stödja hantering av digitala hot; CRA reglerar berörda digitala produkter och NIS2 verksamhetens cybersäkerhet. Dessa ersätter inte maskinens säkerhetsbedömning.

Källor:
- [Arbetsmiljöverket – AFS 2023:4](https://www.av.se/arbetsmiljoarbete-och-inspektioner/publikationer/foreskrifter/afs-20234/)
- [Arbetsmiljöverket – den nya maskinförordningen](https://www.av.se/arbetsmiljoarbete-och-inspektioner/inspektioner-utredningar-och-kontroller/produktregler-och-marknadskontroll/produktregler/krav-pa-maskiner/den-nya-maskinforordningen/)
- [EUR-Lex – maskinförordningen](https://eur-lex.europa.eu/legal-content/SV/TXT/?uri=CELEX%3A02023R1230-20260727)
- [Arbetsmiljöverket – sammansatta maskiner](https://www.av.se/arbetsmiljoarbete-och-inspektioner/inspektioner-utredningar-och-kontroller/produktregler-och-marknadskontroll/produktregler/krav-pa-maskiner/sakra-sammansatta-maskiner-och-ce-markning/)
- [AFS 2023:11](https://www.av.se/afs-202311/)
- [ISO 12100](https://committee.iso.org/cms/live/live/en/sites/isoorg/contents/data/standard/05/15/51528.html), [ISO 13849-1](https://www.iso.org/standard/73481.html), [ISO 13849-2](https://www.iso.org/standard/53640.html), [IEC 62061](https://webstore.iec.ch/en/publication/112847), [IEC 60204-1](https://webstore.iec.ch/en/publication/71256), [ISO 14118](https://www.iso.org/standard/66460.html).

## 6. Systemdesign, kommunikation och informationsmodeller

Översiktens förenklade systembild visar typiska roller: BMS (överordnad övervakning och manövrering, ofta på server), DUC/PLC (lokal styrning och reglering, ofta i apparatskåp) och fältutrustning (givare och styrd utrustning i byggnaden). Nätverket och elektriska signaler eller digital kommunikation förbinder nivåerna; de är inte separata funktionsnivåer. System som utformats för självständig lokal drift kan fortsätta med tilldelade lokala funktioner även när kommunikationen med BMS försvinner. Placering, funktion och ansvar varierar med faktisk systemdesign. Den interaktiva systemarkitekturen på webbplatsen finns under System och teknik.

**Fem exempel på hur styrningen kan fördelas**

| Exempel på systemuppbyggnad | Exempel | Fråga för beställaren |
| --- | --- | --- |
| Direkt styrning via DUC/PLC | En DUC reglerar ventilationen via lokal I/O. | Vem kan ändra regleringen? |
| Distribuerad styrning | Ventilation och värme har egna styrenheter som utbyter värmebehov. | Vad fungerar om förbindelsen bryts? |
| Utrustning med inbyggd styrning | Aggregatets regulator sköter driften och kommunicerar med BMS. | Vilka inställningar är åtkomliga lokalt och via BMS? |
| Integration av självständiga delsystem | Ventilation och belysning har egna styrsystem som ansluts till gemensam övervakning. | Vem verifierar gränssnitten? |
| Kombinerad systemuppbyggnad | Värmens DUC förmedlar även värden från aggregatets regulator till BMS. | Vad berörs om DUC byts? |

Exemplen kan kombineras. Distribuerad I/O beskriver var signaler ansluts. Distribuerad styrning beskriver hur styrfunktioner fördelas mellan flera styrenheter. En lokal operatörspanel kan finnas på aggregatet eller vid ett apparatskåp. Separera fysisk placering, funktionsansvar, kommunikation och rätt att ändra lösningen.

ISO 16484-serien behandlar BACS ur flera perspektiv. Del 1–3 är centrala referenser för projekt, utrustning och funktion, medan del 5–6 behandlar en specifik kommunikationsteknik och dess provning. Välj relevanta delar och utgåvor; det är inte en generell föreskrift om en viss arkitektur eller ett visst protokoll.

| Standard/specifikation | Område |
| --- | --- |
| [SS-EN ISO 16484-1:2024](https://www.sis.se/produkter/informationsteknik-kontorsutrustning/ittillampningar/ovrigt/ss-en-iso-16484-12024/) · [ISO 16484-1:2024](https://www.iso.org/standard/84890.html) | Projektspecifikation, genomförande och överlämning. |
| [SS-EN ISO 16484-2:2025](https://www.sis.se/produkter/byggnadsmaterial-och-byggnader/bygginstallationer/allmant/ss-en-iso-16484-22025/) · [ISO 16484-2:2025](https://www.iso.org/standard/86354.html) | Hårdvara. |
| [SS-EN ISO 16484-3:2005](https://www.sis.se/produkter/informationsteknik-kontorsutrustning/ittillampningar/ittillampningar-inom-bygg-och-anlaggningsindustri/sseniso1648432005/) · [ISO 16484-3:2005](https://www.iso.org/standard/37205.html) | Automationsfunktioner. En [revision](https://www.iso.org/standard/91799.html) är under utveckling. |
| [SS-EN ISO 16484-5:2026](https://www.sis.se/produkter/informationsteknik-kontorsutrustning/ittillampningar/ovrigt/ss-en-iso-16484-52026/) | BACnet – datakommunikationsprotokoll; svensk fastställelse av den internationella utgåvan från augusti 2026 (utgåva 8), som ersätter 2022-utgåvan. |
| [SS-EN ISO 16484-6:2026](https://www.sis.se/produkter/informationsteknik-kontorsutrustning/ittillampningar/ittillampningar-inom-bygg-och-anlaggningsindustri/ss-en-iso-16484-62026/) · [ISO 16484-6:2026](https://www.iso.org/standard/93006.html) | Provning av kommunikationsöverensstämmelse. |
| [IEC 61131-3:2025](https://www.sis.se/produkter/produktionsteknik/industriell-processtyrning/matning-och-styrning-av-industriella-processer/iec-61131-32025/) | Programmeringsspråk för programmerbara styrsystem. |
| IEC 81346-serien, exempelvis [SS-EN IEC 81346-1:2023](https://www.sis.se/produkter/elektroteknik-24c2329a/allmant/ss-en-iec-81346-1-utg-22023/) | Strukturering och referensbeteckningar. |
| Modbus Application Protocol | Registerbaserad kommunikation. |
| EN 13757-serien | M-Bus och mätarkommunikation. |
| EN 50090 / ISO/IEC 14543-3 | KNX. |
| IEC 62386-serien | DALI. |
| IEC 62541-serien | OPC UA. |
| OASIS MQTT | Meddelandekommunikation. |
| IEEE 802.1Q, IEEE 802.3 | VLAN och Ethernet. |
| ISO/IEC 11801-serien, EN 50173/50174, exempelvis [SS-EN 50173-1](https://www.sis.se/produkter/telecom/telefoni/linjer-forbindelser-och-kretsar/ss-en-50173-1/) och [SS-EN 50174-1](https://www.sis.se/produkter/informationsteknik-kontorsutrustning/natarkitekturer/ss-en-50174-1/) | Generella kabelsystem och installation. |
| ISO 19650-serien, exempelvis [SS-EN ISO 19650-1:2019](https://www.sis.se/produkter/informationsteknik-kontorsutrustning/ittillampningar/ittillampningar-inom-bygg-och-anlaggningsindustri/ss-en-iso-19650-12019/) | Informationshantering med BIM. |
| Brick Schema, Project Haystack | Öppna specifikationer för semantiska metadata. |

### 6.1 SS-EN ISO 16484-5:2026 – BACnet

Den svenska beteckningen är SS-EN ISO 16484-5:2026, Styr-, regler- och övervakningssystem i byggnader (BACS) – Del 5: Datakommunikationsprotokoll. ISO-utgåvan publicerades i augusti 2026 och är den åttonde utgåvan. Standarden definierar tjänster, kommunikationsprotokoll och objektorienterad representation av information. Den är en central referens vid kravställning av BACnet-kommunikation mellan DUC/PLC, överordnade system och andra byggnadssystem.

För nya projekt rekommenderas 2026-utgåvan som referens, med uttryckligt definierad kompatibilitet mot befintlig anläggning. Krav på protokollrevision, produktprofil, stöd för objekt och tjänster samt BACnet/SC där relevant måste härledas från projektets system- och säkerhetskrav; standardhänvisningen ensam specificerar inte allt detta. Den nya utgåvan innebär inte automatiskt att befintliga installationer måste uppgraderas.

Beställaren definierar krav på interoperabilitet, protokoll och versioner i projektet. Exempel på kompletterande BACnet-krav är BTL-listning för avsedda produktprofiler, PICS, BIBB, objektlista, enheter, tillståndstexter, larm, COV, trendfunktioner och prioritetshantering. BTL-listning ersätter inte samordnad funktionsprovning.

```mermaid
flowchart BT
    F["Fält: givare, ställdon, mätare"] --> C["Styrnivå: DUC och PLC"]
    C --> N["Kommunikation och integration"]
    N --> B["Överordnat system: larm, trend och HMI"]
    B --> D["Data, analys och förvaltning"]
    S["Lokala skydd och förreglingar"] --> C
```


### 6.2 Kommunikationsalternativ mellan automationsnivå och överordnat system

Interoperabilitet är ett funktionsbehov och, där EPBD:s bestämmelser är tillämpliga, ett regulatoriskt krav. Kommunikationsprotokoll och informationsmodell väljs utifrån systemets krav och kan regleras i avtal. Likvärdighet bedöms mot faktiska funktionskrav och, vid offentlig upphandling, tillämpliga upphandlingsregler.

```mermaid
flowchart TD
    B["Överordnat system, exempelvis BMS"]
    B <--> P1["BACnet"]
    B <--> P2["OPC UA"]
    B <--> P3["MQTT / Sparkplug B"]
    B <--> P4["Modbus"]
    P1 <--> A["Automationsnivå: DUC / PLC / Edge"]
    P2 <--> A
    P3 <--> A
    P4 <--> A
    A <--> L["Lokal I/O"]
    A <--> D["Distribuerad I/O"]
    A <--> F["Fältkommunikation"]
    L <--> G["Fältutrustning"]
    D <--> G
    F <--> G
```

Protokollet beskriver reglerna för kommunikationen. Informationsmodellen ger data en gemensam betydelse. Kommunikationsmönstret kan exempelvis vara klient/server eller publicering och prenumeration. Ett API beskriver vilka funktioner ett program erbjuder andra program och kan använda flera protokoll. En gateway kan översätta mellan protokoll. Verifiera även enheter, felstatus och behörigheter vid varje övergång.

Diagrammet visar exempel på typiska användningsområden. Andra kommunikationslösningar och kombinationer kan vara lämpliga utifrån projektets krav. MQTT-kommunikation är normalt brokerbaserad.

| Fältanslutning | Princip och exempel |
| --- | --- |
| Lokal I/O | Givare och ställdon ansluts direkt till DUC/PLC:s in- och utgångar, exempelvis Pt1000, 0–10 V, 4–20 mA eller digitala signaler. |
| Distribuerad I/O | Samma typer av fältsignaler kan anslutas till separata I/O-moduler, som kommunicerar med DUC/PLC via exempelvis PROFINET, EtherCAT eller en I/O-buss. |
| Fältkommunikation | En utrustning med kommunikationsgränssnitt utbyter data direkt eller via gateway, exempelvis Modbus, KNX, M-Bus, DALI eller BACnet. |

Anslutningsprinciperna kan kombineras. En Pt1000-givare behöver exempelvis inte ha ett eget protokoll för att anslutas till en distribuerad I/O-modul. Valet styrs av funktion, kompatibilitet, installation och projektspecifika krav.

| Funktion | BACnet | OPC UA | MQTT + Sparkplug B |
| --- | --- | --- | --- |
| Informationsmodell | Fastighetsspecifika objekt | Flexibel modell; domänmodell behövs | Mätvärdesstruktur; domänmodell behövs |
| Larm och kvittering | Standardiserade tjänster | Alarms & Conditions | Kompletterande applikationsfunktion |
| Historik | Trendobjekt | Historical Access | Kompletterande funktion |
| Tidkanaler | Schedule och Calendar | Scheduler (IEC 62541-24) | Kompletterande funktion |
| Arkitektur | Objekt och tjänster | Klient/server och PubSub | Brokerbaserad PubSub |

Verifiera funktionsstödet i de valda produkterna. Sparkplug kompletterar MQTT med gemensamma meddelandestrukturer och sessionsstatus; en fastighetsmodell kan behöva tillföras. Tabellen jämför exempel på kommunikationsalternativ. Utvärdera relevanta lösningar mot samma kriterier för funktion, kompatibilitet, säkerhet, robusthet, rådighet, förvaltning och livscykelkostnad.

Källor: [OPC UA Alarms & Conditions](https://reference.opcfoundation.org/specs/OPC-10000-9/4), [IEC 62541-24](https://webstore.iec.ch/en/publication/81523), [OASIS MQTT 5.0](https://docs.oasis-open.org/mqtt/mqtt/v5.0/mqtt-v5.0.html), [Sparkplug](https://sparkplug.eclipse.org/specification/), [Upphandlingsmyndigheten – standard och likvärdigt](https://www.upphandlingsmyndigheten.se/frageportalen/1498597/hanvisa-till-svensk-standard/).

### 6.3 Gränssnitt mot andra teknikdiscipliner

Fastighetsautomation kan omfatta direkt styrning och reglering av tekniska installationer, integration av system med egen styrutrustning eller en kombination. Systemgräns och rådighet bestäms av funktion, risk, tillämpliga krav och avtal.

| Teknikdisciplin | Exempel på FA-funktion och samverkan | Verifiering |
| --- | --- | --- |
| Ventilation | Reglering av luftflöde, tryck, temperatur och återvinning. Börvärden och driftkommandon där funktionerna ingår i FA; mätvärden, driftstatus och fel. | Prova reglering, mätvärden, driftlägen och avvikande förhållanden mot projekterade värden. |
| Värme och sanitet | Värmereglering, tappvarmvatten och VVC där övervakning eller reglering ingår. Temperaturer, flöden, ventillägen, pumpstatus och larm. | Prova temperaturhållning, pump- och ventilfunktion samt larm mot projekterade gränser. |
| Kyla | Samordning av kylproduktion, distribution och behovsstyrning. Börvärden, driftfrigivning och kapacitetsbehov enligt avtalat gränssnitt; mätvärden, driftstatus och larm. | Prova kylbehov, gränssnitt, driftlägen och avbrott enligt funktionsbeskrivningen. |
| Elkraft och reservkraft | Energi- och effektuppföljning samt samordning vid kraftbortfall. Mätvärden, brytar- och kraftstatus, summalarm; laststyrning endast där den projekterats. | Prova mätvärden, status, signalbortfall och projekterade funktioner vid reservdrift. |
| Belysning | Samordning av närvaro-, dagsljus- och tidstyrning där det ingår i FA. Närvaro, ljusnivå, driftstatus och styrkommandon enligt gränssnittet. | Prova styrning, återkoppling och samverkan med övriga funktioner. |
| Brandskydd | Samordning med byggnadens projekterade brandfunktioner. Exempel: signal från brandlarmscentral för aggregatstopp och summalarm från sprinkler; återkoppling där den föreskrivs i projekteringen. | Samordnad provning av signalväg, avsedd åtgärd, återkoppling, fel och återställning enligt brandfunktionsmatrisen. |
| Övriga tekniska system | Informationsutbyte med exempelvis hissar, passersystem och medicinska gaser. Avtalade larm, status och eventuella samordnade funktioner. | Prova avtalade signaler, betydelse, felhantering och ansvar vid avvikelse. |
| IT och OT | Kommunikation, tillgänglighet och säker integration. Nätverksanslutning, behörigheter, loggning, tidsynkronisering och status enligt avtalade gränssnitt. | Prova kommunikation, behörigheter, nätbortfall och återställning enligt riskbedömning. |

Gränsdragningen fastställs i projekteringen och kontraktet. Respektive teknikdisciplin ansvarar för sin tilldelade konstruktion och sina skydd; FA:s funktioner och gränssnitt provas tillsammans med berörda system.

### 6.4 Livscykel och teknisk rådighet

Varken en separat DUC eller en inbyggd regulator avgör vem som får ändra programmet. Interoperabilitet möjliggör informationsutbyte. Teknisk rådighet beskriver beställarens faktiska och avtalade möjlighet att förvalta, ändra och ersätta systemets delar under livslängden. Ägande, nyttjanderätt, åtkomst och teknisk ändringsmöjlighet behöver bedömas var för sig.

```mermaid
flowchart TD
    A["Styrning i beställarens automationssystem"] --> B["DUC/PLC: applikationslogik"]
    B --> C["Lokal eller distribuerad I/O"]
    D["Utrustning med inbyggd styrning"] --> E["Avtalat gränssnitt"]
    E --> F["Eget styrsystem och I/O"]
```

- **Styrning i beställarens automationssystem:** Exempel: ett ventilationsaggregats styrning byggs i beställarens automationsmiljö. Rådighet förutsätter avtalade rättigheter, redigerbara program, dokumentation, verktyg och kompetens.
- **Utrustning med inbyggd styrning:** Exempel: ett aggregat levereras med inbyggd styrning. Omfattningen av tillgång till program, dokumentation och ändringsrätt avgörs av produkt och avtal.

Stomme, värmeväxlare, fläktar, givare, DUC/PLC och digitala plattformar kan behöva underhållas eller bytas vid olika tidpunkter. Fysisk livslängd, reservdelstillgång och supportperiod är skilda förutsättningar. Exempelvis kan ett styrsystem ersättas medan fungerande mekaniska delar behålls, om det är lämpligt enligt projektering, riskbedömning och tillämpliga krav. Säkerhetsfunktioner, ändringsansvar och dokumentation behöver verifieras vid förändring.

| Kravområde | Praktisk innebörd |
| --- | --- |
| Program och dokumentation | Redigerbara projektfiler, versionshistorik, funktionsbeskrivningar och rätt att använda och ändra dem; avtalad tillgång även vid leverantörsbyte. |
| Verktyg och licenser | Tillgång till programmeringsmiljö, nödvändiga licenser, behörigheter, kompatibla versioner och fungerande återställning. |
| Modularitet och utbytbarhet | Definierade signal- och kommunikationsgränssnitt, reservdelar, ersättningsprodukter och möjlighet att byta delsystem utan onödigt utbyte av fungerande delar. |
| Robusthet och kontinuitet | Riskbaserad lokal drift, avbrottstolerans, reservdelshållning, backup och återställningsprov; planera även för bortfall av leverantör eller support. |
| Förändringsbarhet | Bedöm nya externa regelkrav och interna verksamhetsbehov; dokumentera, riskbedöm, prova och versionshantera ändringar inklusive säkerhetsfunktioner. |
| Livscykelkostnad | Jämför investering, energi, licenser, service, reservdelar, migration, avbrott och avveckling över samma analysperiod. |

Svenska utgåvor hos SIS för tillgångsförvaltning, livslängd, kostnader, utfasning och anpassningsbarhet omfattar [SS-ISO 55000:2024](https://www.sis.se/produkter/terminologi-och-dokumentation/ordlistor/tjanster/ss-iso-550002024/), [SS-ISO 55001:2024](https://www.sis.se/produkter/foretagsorganisation/foretagsorganisation-och-foretagsledning-ledningssystem/ledningssystem/ss-iso-550012024/), [SS-ISO 15686-1:2019](https://www.sis.se/produkter/byggnadsmaterial-och-byggnader/byggnader/allmant/ss-iso-15686-12019/), [SS-ISO 15686-5:2022](https://www.sis.se/produkter/byggnadsmaterial-och-byggnader/byggnader/allmant/ss-iso-15686-52022/), [SS-EN IEC 62402:2019](https://www.sis.se/produkter/mekaniska-system-och-komponenter/egenskaper-och-utformning-av-maskiner-apparater-och-utrustningar/ss-en-iec-62402/), [SS-ISO 20887:2021](https://www.sis.se/produkter/byggnadsmaterial-och-byggnader/byggnader/allmant/ss-iso-208872021/).

- [ISO 55000:2024](https://www.iso.org/standard/83053.html) och [ISO 55001:2024](https://www.iso.org/standard/83054.html): Tillgångsförvaltning: balansera funktion, risk, kostnad och värde under livscykeln.
- [ISO 15686-serien](https://www.iso.org/standard/45798.html): Planering av byggnaders och delsystems livslängd, inklusive underhåll och utbyte. Kontrollera aktuell utgåva.
- [ISO 15686-5:2017](https://www.iso.org/standard/61148.html): Livscykelkostnader och jämförelse av alternativ.
- [IEC 62402:2019](https://webstore.iec.ch/en/publication/59531): Hantering av obsolescens, till exempel komponenter eller teknik som inte längre tillhandahålls, och planering av åtgärder.
- [ISO 20887:2020](https://www.iso.org/standard/69370.html): Utformning för demontering och anpassningsbarhet, relevant för utbytbara delar i byggnadssystem.
- [CRA (EU) 2024/2847](https://eur-lex.europa.eu/eli/reg/2024/2847/oj?locale=sv): Stödperiod och sårbarhetshantering för produkter med digitala element inom förordningens omfattning. Kontrollera tillämpningsdatum.
- [Upphandlingsmyndigheten – LCC](https://www.upphandlingsmyndigheten.se/om-hallbar-upphandling/ekonomiskt-hallbar-upphandling/lcc-for-langsiktigt-hallbara-inkop/arbeta-strategiskt-med-lcc/): Stöd för livscykelkostnader i offentlig upphandling.

Standarderna är stöd för kravställning och förvaltning. Avtalade rättigheter och tekniska förutsättningar avgör rådighet; inget av alternativen är generellt att föredra.

## 7. Informationssäkerhet och OT-cybersäkerhet

### 7.1 Styrande regelverk

| Referens | Ansvarsområde |
| --- | --- |
| [SS-EN ISO/IEC 27001:2023](https://www.sis.se/produkter/informationsteknik-kontorsutrustning/allmant/ss-en-isoiec-270012023/) | Organisationens informationssäkerhetsledning. |
| [SS-EN ISO/IEC 27005:2024](https://www.sis.se/produkter/informationsteknik-kontorsutrustning/itsakerhet/ss-en-isoiec-270052024/) | Vägledning för att bedöma och hantera informationssäkerhetsrisker. |
| [SS-EN ISO/IEC 27002:2022](https://www.sis.se/produkter/informationsteknik-kontorsutrustning/allmant/ss-en-isoiec-270022022/) | Vägledning för att välja och tillämpa säkerhetsåtgärder. |
| IEC 62443-serien | Anläggningsägare, integratör, system och produktutveckling inom OT. |
| NIS2 (EU) 2022/2555 och cybersäkerhetslag (2025:1506) | Verksamhetsutövarens cybersäkerhet; svensk lag gäller från 15 januari 2026. |
| CRA (EU) 2024/2847 | Tillverkare och andra berörda aktörers ansvar för produkter med digitala element. |
| GDPR (EU) 2016/679 | Behandling av personuppgifter, t.ex. passersystem, loggar och närvarodata. |
| Säkerhetsskyddslagen (2018:585) | Säkerhetskänslig verksamhet, om tillämpligt. |
| Offentlighets- och sekretesslagen (2009:400), arkivlagen (1990:782) | Informationshantering hos offentliga aktörer, där tillämpligt. |

NIS2-ansvaret ligger i första hand hos verksamhetsutövaren. Betydande incidenter rapporteras enligt svensk lag stegvis: normalt tidig upplysning inom 24 timmar, incidentanmälan inom 72 timmar och slutrapport inom en månad; särskilda regler och förutsättningar kan gälla.

CRA:s rapporteringskrav för berörda tillverkare gäller från 11 september 2026 och huvuddelen från 11 december 2027. Icke-kommersiell öppen källkod kan vara undantagen; bedöm produktens distributionsform och aktörens roll. En känd sårbarhet är inte i sig lika med en rapporteringspliktig aktivt utnyttjad sårbarhet.

**Exempel på fjärrservice.** Organisationen kan använda ISO/IEC 27001 för att fördela ansvar och följa upp beslut. ISO/IEC 27005 ger stöd för att bedöma hur en felaktig ändring kan påverka verksamheten. Med stöd av ISO/IEC 27002 kan beställaren välja exempelvis tidsbegränsad åtkomst och loggning. IEC 62443-3-2 och 3-3 kan sedan användas för att avgränsa berörda system och formulera provbara krav. Kombinationen är ett exempel. Valet styrs av risker, tillämpliga regler och avtal.

### 7.2 IEC 62443

| Del | Innehåll |
| --- | --- |
| TS 1-1 | Begrepp och modeller. |
| 2-1 | Anläggningsägarens säkerhetsprogram. |
| TR 2-3 | Uppdateringshantering i OT. |
| 2-4 | Säkerhetsprogram för tjänsteleverantörer. |
| 3-2 | Riskbedömning, zoner, kommunikationsvägar och målsatta säkerhetsnivåer. |
| 3-3 | Systemkrav och säkerhetsnivåer. |
| 4-1 | Säker produktutvecklingsprocess. |
| 4-2 | Komponentkrav. |

| Grundkrav (FR) | Område |
| --- | --- |
| FR 1 | Identifiering och autentisering. |
| FR 2 | Användningskontroll. |
| FR 3 | Systemintegritet. |
| FR 4 | Datakonfidentialitet. |
| FR 5 | Begränsade dataflöden. |
| FR 6 | Snabb hantering av säkerhetshändelser. |
| FR 7 | Resurstillgänglighet. |

Säkerhetsnivåer ska härledas genom riskbedömning per zon och kommunikationsväg, inte fastställas generellt för samtliga byggnader. En VLAN-indelning i sig etablerar inte en verifierad säkerhetsnivå.

### 7.3 Exempel på projektspecifika kontroller

- Tillgångsinventering, klassning, riskanalys och dokumenterad nätverkstopologi.
- Segmentering med explicit tillåtna trafikflöden och separerade administrativa åtkomstvägar.
- Individuella konton, minsta privilegium, MFA där relevant och styrd fjärråtkomst.
- Loggning med tidssynkronisering, loggskydd och bestämd retention.
- Kontrollerad uppdatering, versionshantering, sårbarhetsbevakning och återställning.
- Säkerhetskopior och testad återläsning.
- Leverantörskrav, supportperioder och komponentförteckningar (SBOM, t.ex. SPDX eller CycloneDX).
- Styrd skrivåtkomst med lokala gränser och förreglingar.
- Felsäkert beteende vid kommunikationsbortfall, felaktig tid, otillgänglig server eller ogiltig mätdata.

```mermaid
flowchart TD
    IT["IT och verksamhetsnät"] --> DMZ["Kontrollerad integrationszon"]
    DMZ --> MG["OT-managementzon"]
    DMZ --> OT["OT-driftzon"]
    MG --> OT
    OT --> F["Lokala fält- och styrsystem"]
    OT --> L["Separat logg- och övervakningsfunktion"]
    MG --> L
```

Diagrammet är en principiell zonmodell, inte en färdig brandväggsdesign. Varje kommunikationsväg måste motiveras och verifieras.

### IT, OT och systemmiljöer

Skilj funktion från placering. IT och OT beskriver vad systemen gör; moln, interna servrar och edge beskriver var beräkning och lagring sker. En BMS-server kan exempelvis köras på en intern virtualiseringsplattform och ändå funktionellt tillhöra OT.

| Miljö | Funktion |
| --- | --- |
| Moln | Externa applikationer, lagring och beräkning för IT- eller OT-relaterade funktioner. |
| IT | Arbetsstationer, verksamhetssystem och fastighetsförvaltning. |
| Intern servermiljö | Applikationer, databaser, virtualisering och integrationer; kan omfatta IT- och OT-zoner. |
| Nätverksinfrastruktur | Förbindelser och avgränsningar, exempelvis switchar, routrar, brandväggar och gateways. |
| OT | Överordnat BMS/SCADA, DUC/PLC, inbyggd styrning, I/O och fältutrustning. |
| Edge | Databehandling nära den fysiska processen, exempelvis i en lokal gateway eller styrenhet. |

Energioptimering, dataanalys och AI-tjänster kan placeras i molnet, i en intern servermiljö, nära processen (edge) eller fördelas i en hybridlösning, beroende på kapacitet och funktionskrav. Bedöm robusthet, externa beroenden, teknisk rådighet, risk och förvaltningsansvar. Placeringen avgör inte i sig systemets säkerhetszon eller kommunikationsväg.

IT hanterar digitala arbetsprocesser och information, medan OT övervakar och styr fysisk funktion. Fastighetsautomation kan behöva utbyta information med IT-system och externa tjänster, men de är separata möjliga kommunikationsparter. Segmentering, kontrollerade trafikflöden och vid behov mellanliggande zoner (DMZ) eller gateways är exempel på riskbaserade säkerhetsåtgärder, inte en generell projekteringslösning.

```mermaid
flowchart TD
    C["Extern molntjänst eller servicepartner"] <--> G["Kontrollerad nätverksgräns"]
    I["IT-system"] <--> G
    G <--> B["OT: BMS och integrationsfunktion"]
    B <--> A["OT: DUC/PLC, lokal styrning"]
    A <--> F["Fältutrustning"]
```

Pilarna visar möjliga informationsvägar, inte vem som initierar en anslutning. En anslutning som initieras inifrån kan bära data eller kommandon tillbaka. Utgående anslutning, informationsflödets riktning och applikationens läs-/skrivbehörigheter ska därför bedömas separat.

| Kommunikationsbehov | Utredning och verifiering |
| --- | --- |
| Dataöverföring | Avgränsa datamängd, mottagare och läsbehörighet; verifiera att oavsedd skrivning nekas och att bortfall hanteras. |
| Extern optimering | Skilj förslag från tillåten skrivning. Verifiera lokala gränser, giltighet, förreglingar, reservstrategi och återgång. |
| Fjärrservice | Avgränsa godkänt uppdrag, identitet, tid, autentisering, loggning och återkallande; bedöm alternativa servicevägar. |

Diagrammet är principiellt och förutsätter inte direkt internetexponering av OT. Bedöm tillämpliga krav på cybersäkerhet, kontinuitet, databehandling, produkt- och AI-krav samt avtal och faktisk systemgräns. Teknisk vägledning: [NIST SP 800-82 Rev. 3](https://csrc.nist.gov/pubs/sp/800/82/r3/final) och [CISA m.fl., Primary Mitigations to Reduce Cyber Threats to Operational Technology](https://www.cisa.gov/sites/default/files/2025-05/fact-sheet-primary-mitigations-to-reduce-cyber-threats-to-operational-technology-508c.pdf). Webbplatsens interaktiva fördjupning finns under System och teknik → IT, OT och systemmiljöer; tillämpningsscenario under Samband och tillämpning.

#### Jämför anslutningsprinciper

Samma behov kan lösas på olika sätt. Jämför vägen in och ut, vad en ansluten enhet kan nå och vad som kan hända om den tas över. Pilarna visar exempel på informationsvägar; de är inte i sig bevis på behörighet eller angrepp.

| Princip | Nätverksräckvidd och möjlig påverkan |
| --- | --- |
| 1. Anslutning utifrån | Avgörs av var anslutningen slutar och vilka andra system den lokala mottagaren når. Om den exponerade tjänsten eller ett konto tas över kan angriparen få åtkomst till det som tjänsten och kontot når. |
| 2. Utgående anslutning med bred OT-åtkomst | Servern har i detta exempel nätverksåtkomst till många OT-enheter. Det är inte samma sak som att den har behörighet att styra dem. Om en obehörig tar kontroll över integrationsservern kan den användas för att försöka nå andra system. En utgående anslutning är inte i sig ett skydd mot detta. |
| 3. Utgående anslutning via en avskild integrationsserver | Servern hos fastighetsägaren initierar molnanslutningen och skickar respektive hämtar information.  Servern saknar direkt anslutning till OT-nätet. Brandväggen tillåter endast kommunikation till BMS-serverns bestämda nätverksadress och port. En krypterad förbindelse med certifikat kontrollerar identiteten. BMS erbjuder ett API (ett gränssnitt för informationsutbyte mellan program) där ett särskilt konto eller en systemidentitet bara får läsa och skriva avtalade värden, exempelvis läsa temperaturer och ändra vissa börvärden. Certifikatet i sig ger inga sådana behörigheter. Om en obehörig tar kontroll över integrationsservern kan den inte direkt kontakta DUC/PLC eller andra OT-enheter när avgränsningen fungerar som avsett. Detta begränsar risken jämfört med exempel 2. BMS-gränssnittet kan fortfarande missbrukas inom tillåtna rättigheter eller genom säkerhetsbrister. Lokala driftgränser och skydd behövs därför fortfarande. |
| 4. Enkelriktad överföring | Ingen returtrafik genom den enkelriktade förbindelsen. Läsbehörighet via vanlig dubbelriktad kommunikation är inte samma sak. Denna väg begränsar möjligheten att påverka OT utifrån, men andra anslutningar, lokal utrustning och dataläckage måste fortfarande bedömas. |
| 5. Leverantörens egen anslutning via mobilnät | Om utrustningen inte har någon anslutning till OT-nätet saknar den en direkt väg till övriga OT-enheter. Om den är ansluten både via mobilnätet och till OT-nätet finns en möjlig väg vidare. Om en obehörig tar kontroll över utrustningen kan den användas för att försöka nå andra enheter i OT-nätet, exempelvis BMS eller DUC/PLC. Det kan ske även om utrustningen inte är avsedd att förmedla trafik mellan näten. Vilka system som kan nås och påverkas beror på hur nätet och behörigheterna är utformade. |
| 6. Gemensamt kontrollerad fjärrservice | Åtkomsten avgränsas till de system, funktioner och tider som uppdraget behöver. Även en kontrollerad åtkomsttjänst kan bli en angreppspunkt. Skillnaden är att åtkomsten kan avgränsas, övervakas och återkallas centralt. |

Exemplen kan kombineras. De visar olika kommunikationsvägar och möjliga konsekvenser, inte en säkerhetsklassning eller färdig projekteringslösning. Bedöm hela lösningen utifrån funktion, risk, tillämpliga krav och avtal.

Vem startar anslutningen – och kan svar eller kommandon komma tillbaka? Vilka nätverk och enheter går faktiskt att nå, även via mobilnät eller andra separata vägar? Vem får läsa eller ändra vad, och hur kontrolleras identiteten? Vad kan påverkas om en enhet tas över eller kommunikationen försvinner? Vem ansvarar för att övervaka, begränsa, prova och återkalla åtkomsten?

Begrepp och hotbild: [MITRE ATT&CK for ICS – Lateral Movement](https://attack.mitre.org/tactics/TA0109/).

## 8. AI och automatiserad beslutsfunktion

Detta avsnitt tillämpas om systemet innehåller AI-funktioner.

| Referens | Område |
| --- | --- |
| AI Act (EU) 2024/1689 | Riskklassificering och krav på aktörer, AI-system och AI-modeller. |
| [SS-EN ISO/IEC 42001:2026](https://www.sis.se/produkter/foretagsorganisation/foretagsorganisation-och-foretagsledning-ledningssystem/ledningssystem/ss-en-isoiec-420012026/) | Ledningssystem för AI. |
| [SS-EN ISO/IEC 23894:2024](https://www.sis.se/produkter/informationsteknik-kontorsutrustning/allmant/ss-en-isoiec-238942024/) | AI-riskhantering. |
| [SS-ISO/IEC 42005:2025](https://www.sis.se/produkter/informationsteknik-kontorsutrustning/allmant/ss-isoiec-420052025/) | Bedömning av AI-systems påverkan. |

Bedöm avsedd användning, aktörsroll och om AI påverkar säkerhetskritiska funktioner. Om högriskkrav är tillämpliga behöver bland annat riskhantering, dokumentation, data, loggning, mänsklig kontroll, robusthet och cybersäkerhet hanteras.

Rekommenderade beställarkrav: separera analys från exekvering, begränsa verktygsbehörigheter, validera resultat och källor, hantera manipulerade instruktioner, testa modellförändringar, spara beslutsunderlag i lämplig omfattning och säkerställ att kritisk styrning inte förutsätter AI-tjänstens tillgänglighet.

## 9. Kontinuitet och verksamhetsspecifika krav

| Referens | Område |
| --- | --- |
| CER-direktivet (EU) 2022/2557 och lag (2026:2139) | Kritiska verksamheters motståndskraft. Den svenska lagen träder i kraft 1 januari 2027; kontrollera omfattning och kompletterande regler. |
| [SS-EN ISO 22301:2019](https://www.sis.se/produkter/foretagsorganisation/foretagsorganisation-och-foretagsledning-ledningssystem/foretagsorganisation/ss-en-iso-223012019/) | Kontinuitetsledning. |
| [SS-ISO 31000:2018](https://www.sis.se/produkter/byggnadsmaterial-och-byggnader/bygginstallationer/elinstallationer/ss-436-40-00-utg-42023r12024/) | Generella principer för riskhantering. |
| [SS-ISO 55001:2024](https://www.sis.se/produkter/foretagsorganisation/foretagsorganisation-och-foretagsledning-ledningssystem/ledningssystem/ss-iso-550012024/) | Tillgångsförvaltning. |
| EN 50600-serien, exempelvis [SS-EN 50600-1:2019](https://www.sis.se/produkter/informationsteknik-kontorsutrustning/mikroprocessorsystem/ss-en-50600-1/) | Datacenter, när tillämpligt. |

För exempelvis sjukvård, laboratorier, läkemedelsproduktion, säkerhetskänsliga lokaler och datacenter krävs särskild verksamhetsanalys. Möjliga kravområden är tryckkaskader, hygien, renrum, reservkraft, kyla, kontinuerlig drift och återställningstid. ISO 14644-serien och andra sektorspecifika krav kan bli relevanta; tillämpa dem inte generellt på alla byggnader.

Fastställ kritikalitet, tolererbar avbrottstid, återställningsmål, reservdriftsfunktioner, lokalt handhavande och eskalering vid fel. Verifiera återstart, nätverksavbrott och återställning i kontrollerad miljö.

## 10. Upphandling, entreprenad och kvalitet

| Referens | Område |
| --- | --- |
| LOU (2016:1145), LUF (2016:1146) | Offentlig upphandling, beroende på upphandlande organisation och verksamhet. |
| AB 04 | Utförandeentreprenad, när avtalad. |
| ABT 06 | Totalentreprenad, när avtalad. |
| ABK 09 | Konsultuppdrag, när avtalad. |
| AMA EL, AMA VVS & Kyla, AMA AF | Teknisk och administrativ kravstruktur, när åberopade. |
| RA | Råd och anvisningar för att upprätta beskrivningar. |
| MER | Mät- och ersättningsregler när avtalade. |
| [SS-EN ISO 9001:2026](https://www.sis.se/produkter/foretagsorganisation/kvalitet/kvalitetsledning-och-kvalitetssakring/ss-en-iso-90012026/) | Kvalitetsledning. |

Kravställ ansvar för projektering, installation, programmering, kommunikation, integration, provning, dokumentation och förvaltning. Gränssnitt mellan EL, VS, ventilation, kyla, brand, IT, styr och systemintegration behöver vara entydiga.

Ange krav på leverantörsoberoende, livscykelkostnad, tillgång till källkod eller redigerbara projektfiler enligt avtal, licenser, utbildning, support, reservdelar, dataexport och dokumenterade gränssnitt. Leverantörsneutralitet innebär inte att samtliga tekniker måste tillåtas.

### 10.1 Verksamhets- och beställarkrav

Verksamhetskrav beskriver vad lokalerna behöver klara, exempelvis inomhusmiljö i skolor, kontinuerlig drift i kritiska vårdlokaler eller återställning efter avbrott. Beställarkrav omsätter behov och förvaltningsstrategi i exempelvis tekniska anvisningar, märkning, objektstruktur, integration, larm, historik, åtkomst och dokumentation.

Interna anvisningar styr enligt organisationens beslut och blir externa leveranskrav enligt upphandlings- och kontraktshandlingarna. De utgör inte generella lagkrav. Vid offentlig upphandling behöver kraven vara proportionerliga. Vid hänvisning till standarder i tekniska specifikationer enligt LOU anges ”eller likvärdigt”; bedöm och verifiera likvärdighet mot de faktiska funktionskraven.

```mermaid
flowchart TD
    A["Tillämpliga lagkrav"] --> D["Projektspecifika krav"]
    B["Verksamhetsbehov och risker"] --> D
    C["Beställarens anvisningar"] --> D
    L["LOU – reglerar kravställning och anskaffning"] --> D
    L --> E
    D --> E["Upphandling och kontrakt"]
    E --> F["Teknikval och projektering"]
    F --> G["Funktionsprov och överlämning"]
```

Exempel: En fastighetsägare behöver enhetlig larmhantering i sitt bestånd. Kravställ vilka larm, prioriteringar, kvitteringar och återkopplingar som ska fungera och hur de provas. Utvärdera kommunikationsalternativen mot behovet och den befintliga miljön.

### 10.2 LOU – offentlig upphandling

LOU (2016:1145) reglerar anskaffningen, inte den tekniska konstruktionen av fastighetsautomation. Kontrollera tillämpligt upphandlingsregelverk, värde och förfarande; exempelvis kan LUF gälla inom försörjningssektorerna.

| Bestämmelse i LOU | Praktisk betydelse |
| --- | --- |
| 4 kap. 1 § | Kraven behöver vara sakliga, tydliga och proportionerliga samt följa övriga upphandlingsprinciper. |
| 9 kap. 3–5 §§ | Ange verifierbara funktions- och prestandakrav, standardhänvisningar eller en kombination. Vid hänvisning enligt 4 § ska likvärdighet medges. |
| 9 kap. 6 § | Fabrikats- och varumärkeshänvisningar som påverkar konkurrensen är begränsade; undantagen måste bedömas i det enskilda fallet. |
| 9 kap. 7–8 §§ | Bedöm hur anbudsgivaren visar att de angivna kraven uppfylls, även med en alternativ standard eller likvärdig lösning där reglerna gäller. |

Bestämmelsernas tillämplighet beror på upphandlingen. Nödvändig kompatibilitet med befintligt BMS kan motivera krav; utred hur funktionen kan uppnås med så få konkurrensbegränsningar som möjligt. Dokumentera behov, marknadsanalys, risker, kostnader och hur likvärdighet ska bedömas innan upphandlingen; skilj bevisning i anbud från kontraktets senare acceptansprov.

**Exempel:** En kommun behöver integrera nya DUC/PLC med befintligt BMS. BACnet ger en möjlig lösning; andra tekniker, exempelvis OPC UA eller MQTT med kompletterande funktioner, och kombinationer kan vara alternativ om de faktiskt tillgodoser larm, historik, manövrering, säkerhet och förvaltning. Bedöm likvärdighet för varje lösning mot tydligt angivna krav.

### 10.3 AMA – från kravkälla till projekthandling

AMA är en branschgemensam referens för tekniska och administrativa beskrivningar. AMA VVS & Kyla och AMA EL omfattar bland annat styr- och övervakningssystem; i 2025 års utgåvor finns systemavsnitt 8 och 81. AMA AF används som stöd för administrativa föreskrifter. Välj relevanta fackområden och utgåvor i projektet; RA är stöd för beskrivningsförfattaren och MER reglerar mätning och ersättning när avtalat.

| Tillämpningsprincip | Praktisk betydelse |
| --- | --- |
| Samband | Ange vilken AMA och generation handlingen ansluter till. |
| Pyramid | Krav under angiven kod läses tillsammans med relevanta överordnade koder. |
| Företräde | Projektspecifik avvikande beskrivningstext går före motsvarande AMA-text enligt AMA-systemets regler. Kontrollera separat avtalets inbördes ordning. |

```mermaid
flowchart TD
    A["Tillämpliga regler"] --> D["Projektspecifika handlingar"]
    B["Standarder och beställarbehov"] --> D
    C["AMA referenskrav och RA stöd"] --> D
    D --> E["Upphandling och kontrakt"]
    E --> F["Genomförande och verifiering"]
```

Figuren visar en process, inte en juridisk rangordning. AMA är inte lag. Referenskrav blir avtalskrav genom relevanta hänvisningar i gällande handlingar; RA:s råd blir inte automatiskt krav.

Exempel: vid ett nytt ventilationsaggregat preciseras systemgräns, kommunikation, larm, historik, programmeringsansvar och provning i samordnade handlingar. När verksamheten behöver teknisk rådighet behöver även dokumentationsformat, redigerbara original, licenser, ändringsrätt och återställning avtalas och verifieras. Integrerad leverantörsstyrning, direkt styrning eller en kombination kan vara lämplig beroende på behov och risk.

Källor: [Svensk Byggtjänst – upprätta teknisk beskrivning](https://byggtjanst.se/kunskapsbank/guider/hur-gor-jag-en-teknisk-beskrivning), [läsa teknisk beskrivning](https://byggtjanst.se/kunskapsbank/guider/hur-laser-jag-en-teknisk-beskrivning), [AMA VVS & Kyla 25 – provläsning](https://byggtjanstcms.byggtjanst.se/globalassets/bokhandeln/provlas/ama-vvs-kyla-25_6361461.pdf), [AMA EL 25](https://byggtjanst.se/bokhandel/ama/ama-el/ama-el/ama-el-25). Kontrollera den utgåva och de koder projektet faktiskt åberopar; licensierad kravtext återges inte här.

## 11. Verifiering och överlämning

```mermaid
flowchart TD
    A["Identifiera kravkälla och tillämplighet"] --> B["Formulera verifierbart krav"]
    B --> C["Tilldela ansvar och kontrollmetod"]
    C --> D["Projektera och genomför"]
    D --> E["Egenkontroll och integreringsprov"]
    E --> F["Samordnad funktionsprovning"]
    F --> G{"Krav uppfyllt?"}
    G -->|Nej| H["Avvikelse och rättelse"]
    H --> E
    G -->|Ja| I["Överlämning och förvaltning"]
    I --> J["Återkommande uppföljning"]
```

Exempel på kravleveranser, vilka ska avtalas och anpassas:

- Systembeskrivning, driftkort, funktionsmatriser och gränsdragningslista.
- I/O-listor, apparatskåpsscheman, nätverkstopologi och kommunikationsparametrar.
- Objektlistor, integrationsunderlag och dokumenterad larm- och trendkonfiguration.
- Program, konfigurationer, säkerhetskopior, versionshistorik och återställningsanvisning.
- Egenkontrollplaner, provningsprotokoll och dokumenterade avvikelser.
- Drift- och underhållsinstruktioner, behörighetsmodell, licens- och supportinformation.

### 11.1 Exempel på kravmatris

Nedanstående är exempel på beställarkrav, inte ordagranna standardkrav. Status är inte bedömd.

| ID | Kravkälla | Exempel på krav | Verifiering | Ansvar | Status |
| --- | --- | --- | --- | --- | --- |
| FA-01 | EPBD / ISO 52120-1 | Avtalade energimätvärden ska trendloggas med dokumenterad upplösning. | Prov av insamling och export. | Utses i projekt | Ej bedömt |
| FA-02 | ISO 16484-5 / avtal | Avtalade BACnet-objekt ska kunna integreras med rätt enheter och tillstånd. | Integrationsprov mot objektlista. | Utses i projekt | Ej bedömt |
| FA-03 | IEC 62443-3-2 | Tillåtna trafikflöden ska dokumenteras per zon. | Granskning och nätverksprov. | Utses i projekt | Ej bedömt |
| FA-04 | IEC 62443-3-3 / riskanalys | Otillåten skrivning ska blockeras och felhanteras enligt fastställd policy. | Negativt behörighetsprov. | Utses i projekt | Ej bedömt |
| FA-05 | Brandskyddsbeskrivning | Berörda ventilationssystem ska följa godkänd brandfunktionsmatris. | Samordnad brandfunktionsprovning. | Utses i projekt | Ej bedömt |
| FA-06 | Kontinuitetsanalys | Avtalad lokal reglering ska upprätthållas vid bortfall av överordnad kommunikation. | Kontrollerat bortfallsprov. | Utses i projekt | Ej bedömt |
| FA-07 | Avtal | Program och konfiguration ska lämnas i avtalat format och verifieras genom återläsning. | Dokumentgranskning och återställningsprov. | Utses i projekt | Ej bedömt |

För varje skarpt krav registreras exakt källhänvisning, utgåva, tillämplighet, ansvarig part, acceptanskriterium, bevis och verifieringsstatus.

### 11.2 Pedagogiska visualiseringar

Webbplattformen kompletterar referensunderlaget med valbara perspektiv på systemarkitekturen (maskinsäkerhet, cybersäkerhet, energi, interoperabilitet, brandskydd, inomhusmiljö, kontinuitet och AI). Grundvyn beskriver tekniska nivåer; perspektiven visar beröringspunkter, inte en juridisk tillämplighetsbedömning.

```mermaid
flowchart LR
    A["Behovsanalys"] --> B["Projektering"]
    B --> C["Upphandling"]
    C --> D["Installation"]
    D --> E["Driftsättning"]
    E --> F["Förvaltning"]
    F --> G["Ombyggnad"]
    G --> F
    F --> H["Avveckling"]
```

Krav kan beröra flera faser. Ansvar och samverkan ska bedömas utifrån lag, faktisk aktörsroll, entreprenadform och avtal.

```mermaid
flowchart TD
    A["Temperaturgivare"] --> B["Mätvärde"]
    B --> C["Lokal reglering"]
    B --> D["Övervakning och historik"]
    C --> E["Ventil eller fläkt"]
    E --> F["Klimat och energianvändning"]
    D --> G["Avvikelsedetektering"]
```

Mätfel, kommunikationsbortfall eller felaktiga styrbeslut kan påverka olika funktioner. Verifiering ska utgå från verklig konstruktion, avsedda skydd och projektspecifika krav. Kravkartan visar standarder och teknikval som kan stödja kravuppfyllelse.

### 11.3 Teknisk rådighet och successiv modernisering

Kommunikationsmässig, informationsmässig, programmässig och teknisk öppenhet samt leverantörsoberoende bedöms var för sig. En fungerande integration visar inte ensam att beställaren kan ändra applikationsprogram eller ersätta interna komponenter. Avtalade rättigheter, kompetens och verktyg behöver motsvara förvaltningsbehovet.

Stomme, mekanik, fältutrustning, styrsystem och programvara kan ha olika underhålls-, utbytes- och stödperioder. Planera successiva delutbyten och behåll fungerande delar där det är lämpligt; jämför kostnad, resursanvändning, avbrottsrisk och funktion. ISO 55000/55001, ISO 15686-serien, IEC 62402 och ISO 20887 ger stöd för tillgångsförvaltning, livslängdsplanering, obsolescenshantering och anpassningsbarhet.

```mermaid
flowchart TD
    A["Externa krav"] --> C["Förändrade funktionsbehov"]
    B["Interna krav"] --> C
    C --> D["Bedöm funktion, risk och ändringsrätt"]
    D --> E["Parameterändring"]
    D --> F["Programändring"]
    D --> G["Delutbyte"]
    E --> H["Verifiera funktion och uppdatera information"]
    F --> H
    G --> H
```

Verifiera avtalad rådighet vid överlämning: redigerbara filer och rättigheter, verktyg och licenser, återställning i lämplig testmiljö, ersättningsalternativ och möjlighet till leverantörsbyte. Förvalta program, konfiguration, driftkort, elscheman och objektlistor synkroniserat med anläggningen. Bedöm även hela fastighetsbeståndets behov av kompetens, informationsstruktur, reservdelsstrategi och samordnade utbyten.

## 12. Källor och vidare kontroll

Följande offentliga källor har använts för översikten. Fulltext för standarder är ofta licensierad och har inte granskats i detalj. Övriga standardbeteckningar i dokumentet är en orienterande lista som ska utgåve- och tillämplighetskontrolleras före kontraktsanvändning.

- [EPBD – direktiv (EU) 2024/1275, konsoliderad text](https://eur-lex.europa.eu/eli/dir/2024/1275)
- [Boverket – byggregelsystemet och sambandet mellan PBL, PBF och föreskrifter](https://www.boverket.se/sv/PBL-kunskapsbanken/regler-om-byggande/byggregelsystemet/)
- [LOU – lag (2016:1145)](https://www.riksdagen.se/sv/dokument-och-lagar/dokument/svensk-forfattningssamling/lag-20161145-om-offentlig-upphandling_sfs-2016-1145/)
- [Upphandlingsmyndigheten – kompatibilitet med befintligt system](https://www.upphandlingsmyndigheten.se/frageportalen/1985446/generell-fraga/)
- [Upphandlingsmyndigheten – krav på föremålet för upphandlingen](https://www.upphandlingsmyndigheten.se/inkopsprocessen/genomfor-upphandlingen/krav-pa-foremalet-for-upphandlingen)
- [Boverket – BFS 2024:7](https://rinfo.boverket.se/BFS2024-7/pdf/BFS2024-7.pdf)
- [LBE (2010:1011)](https://rkrattsbaser.gov.se/sfst?bet=2010%3A1011)
- [MSBFS 2020:1](https://www.mcf.se/sv/regler/gallande-regler/msbfs-202012/)
- [MSBFS 2023:2](https://www.mcf.se/sv/regler/gallande-regler/msbfs-20232/)
- [Brandskyddsföreningen – SBF 110 och SBF 120](https://www.brandskyddsforeningen.se/normer-och-regelverk/enorm/regelverk-anvisningar-normer/)
- [Boverket – nya byggregler](https://www.boverket.se/sv/PBL-kunskapsbanken/regler-om-byggande/nya-byggregler/)
- [Boverket – energihushållning och övergångsbestämmelser](https://www.boverket.se/sv/PBL-kunskapsbanken/regler-om-byggande/energihushallning/)
- [Arbetsmiljöverket – AFS 2023:12](https://www.av.se/arbetsmiljoarbete-och-inspektioner/publikationer/foreskrifter/afs-202312/)
- [Folkhälsomyndigheten – HSLF-FS 2024:10](https://www.folkhalsomyndigheten.se/publikationer-och-material/publikationsarkiv/f/folkhalsomyndighetens-allmanna-rad-hslf-fs-2024-10/)
- [Elsäkerhetsverket – egenkontrollprogram](https://www.elsakerhetsverket.se/yrkespersoner/krav-for-elinstallationsforetag/egenkontrollprogram/)
- [Cybersäkerhetslag (2025:1506)](https://www.riksdagen.se/sv/dokument-och-lagar/dokument/svensk-forfattningssamling/cybersakerhetslag-20251506_sfs-2025-1506/)
- [CRA – förordning (EU) 2024/2847](https://eur-lex.europa.eu/eli/reg/2024/2847)
- [EU-kommissionen – CRA rapporteringskrav](https://digital-strategy.ec.europa.eu/en/policies/cra-reporting)
- [AI Act – förordning (EU) 2024/1689](https://eur-lex.europa.eu/eli/reg/2024/1689)
- [CER – direktiv (EU) 2022/2557](https://eur-lex.europa.eu/eli/dir/2022/2557)
- [SFS 2026:2139 – motståndskraft hos kritiska verksamhetsutövare](https://www.svenskforfattningssamling.se/doc/20262139.html)
- [Riksdagens beslut om ikraftträdande](https://www.riksdagen.se/sv/dokument-och-lagar/dokument/betankande/en-ny-lag-for-okad-motstandskraft-hos-kritiska_he01f%C3%B6u4/)
- [Boverket – retroaktiva krav på styr- och reglersystem](https://www.boverket.se/sv/PBL-kunskapsbanken/regler-om-byggande/krav-pa-byggnadsverk-tomter-mm/retroaktiva/)
- [ISO 50001:2018 – energiledning](https://www.iso.org/standard/69426.html)
- [Byggandets Kontraktskommitté – AB 04 och ABT 06](https://foreningenbkk.se/)
- [OASIS – MQTT 5.0](https://docs.oasis-open.org/mqtt/mqtt/v5.0/mqtt-v5.0.html)
- [ISO 13849-2:2012 – validering](https://www.iso.org/standard/53640.html)
- [ISA – IEC 62443-seriens struktur](https://www.isa.org/standards/isa-62443-series-of-standards)
- [SIS – SS-EN ISO/IEC 27002:2022](https://www.sis.se/produkter/informationsteknik-kontorsutrustning/allmant/ss-en-isoiec-270022022/)
- [SIS – SS-EN ISO/IEC 27005:2024](https://www.sis.se/produkter/informationsteknik-kontorsutrustning/itsakerhet/ss-en-isoiec-270052024/)
- [ISO – ISO/IEC 27001](https://www.iso.org/standard/27001)
- [SIS – SS-EN ISO 16484-5:2026](https://www.sis.se/produkter/informationsteknik-kontorsutrustning/ittillampningar/ovrigt/ss-en-iso-16484-52026/)
- [ISO – ISO 16484-5:2026](https://www.iso.org/standard/92057.html)
- [ISO – ISO 52120-1](https://www.iso.org/standard/65883.html)
- [ISO – ISO/IEC 42001](https://www.iso.org/standard/42001)
- [ISO – ISO/IEC 23894](https://www.iso.org/standard/77304.html)

Kataloglänkarna kontrollerades 2026-12-14. En länk till en del av en serie är ett exempel. SIS förmedlar även internationella publikationer utan svensk fastställelse. Kontrollera särskilt tillägg och rättelser på aktuell produktsida.

Källvägledningen för varje kravpost finns i data.js och återges i kravbiblioteket samt knowledge.json och llms-full.txt. Den anger källtyp, åtkomstvillkor på övergripande nivå, identifierad utgåva och källkontrollens begränsningar. En identifierad katalogpost eller öppen författning innebär inte att fulltext, aktuella ändringar eller projektspecifik tillämplighet är verifierade.

Scenarierna på webbplatsen skiljer kunskapsfrågor från villkorade vägval: flera lösningar kan vara lämpliga när förutsättningar och avtalade funktioner avgör. Utredningsgången kopplar respektive fall till samverkande kravområden och kan öppnas för fördjupning. Svaren är pedagogiska resonemang, inte ett projektspecifikt godkännande.

## 13. Revisionshistorik

| Revision | Datum | Ändring |
| --- | --- | --- |
| 01 | 2026-12-08 | Första leverantörsneutrala översikt över generella kravområden. |
| 02 | 2026-12-08 | Kommunikation, kravstatus och alternativa tekniker förtydligade. |
| 03 | 2026-12-08 | Maskinsäkerhet, produktansvar och samband med cybersäkerhet. |
| 04 | 2026-12-08 | Visualiseringar av kravperspektiv, livscykel, ansvar och funktionsberoenden. |
| 05 | 2026-12-08 | Målgrupp, avgränsning av byggregler, verksamhets- och beställarkrav samt LOU förtydligade. |
| 06 | 2026-12-08 | Det pedagogiska syftet och avgränsningen förtydligade. |
| 07 | 2026-12-08 | Redaktionell bearbetning för koncentrerad och neutral vägledning. |
| 08 | 2026-12-08 | Systemgränser, gränssnitt, livscykel och teknisk rådighet. |
| 09 | 2026-12-08 | Öppenhet, förändringsförmåga, verifierbar rådighet och beståndsperspektiv. |
| 10 | 2026-12-09 | AMA-systemet, projektspecifika beskrivningar och verifiering. |
| 11 | 2026-12-09 | Samlad bedömning av relevanta kommunikationsalternativ. |
| 12 | 2026-12-09 | Redaktionell relevans, samlad maskinsäkerhet och ISO 16484-serien. |
| 13 | 2026-12-10 | Samordnat syfte och avgränsning med kunskapsplattformen. |
| 14 | 2026-12-10 | Källvägledning, direkta officiella hänvisningar och uppdaterad svensk CER-lag. |
| 15 | 2026-12-10 | Samordnad scenariopedagogik och progressiv fördjupning. |
| 16 | 2026-12-10 | Samordnad förenklad systembild med översikten och hänvisning till teknisk fördjupning. |
| 17 | 2026-12-10 | IT, OT, molntjänster och kommunikationsperspektiv. |
| 21 | 2026-12-14 | Svenska katalogposter, internationella referenser och separata ändringar. |
| 22 | 2026-12-14 | Fem exempel på fördelning av styrning och kommunikation. |
| 23 | 2026-12-14 | Gemensamma begrepp för systemuppbyggnad, informationsutbyte och rådighet. |
