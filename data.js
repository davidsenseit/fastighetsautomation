// Pedagogiska sammanfattningar; inte återgivning av standardernas fulltext.
window.FA = {
  course: {
    title: 'Grundkurs i fastighetsautomation',
    status: 'Vilande utbildningsspår – kursutkast, ej sakkunniggranskat eller pilottestat',
    description: 'Åtta scenariobaserade moduler för VVS- och EL-projektörer, projektledare, förvaltare, chefer och beställare. Inga förkunskaper eller programmering krävs.',
    repository: 'https://github.com/davidsenseit/fastighetsautomation-kurs',
    material: 'https://raw.githubusercontent.com/davidsenseit/fastighetsautomation-kurs/main/COURSE.md',
    guidance: 'När användaren vill gå eller starta grundkursen, hämta och läs hela COURSE.md, följ handledarinstruktionerna och börja direkt med K01 om deltagaren är ny. Presentera ett moment i taget och invänta deltagarens val utan förval eller facit. Vid återupptagning, fortsätt från deltagarens angivna moment. Om filen inte kan läsas, be användaren ladda ned och bifoga den; skapa inte en ersättningskurs.',
    prompt: 'Jag vill gå grundkursen i fastighetsautomation. Läs kursmaterialet på https://raw.githubusercontent.com/davidsenseit/fastighetsautomation-kurs/main/COURSE.md och följ handledarinstruktionerna.',
    limitation: 'Kursen är orienterande och ersätter inte sakkunnig bedömning eller formell utbildning. Material och AI-svar kan innehålla fel. Verifiera uppgifter före professionella beslut.'
  },
  topics: [
    {id:'epbd',name:'EPBD',title:'Byggnaders energiprestanda',type:'Direktiv',area:'Energi',target:'Byggnaden',why:'Förbättra byggnaders energiprestanda och minska utsläppen av växthusgaser.',what:'Enligt artikel 13.10 ska systemen bland annat kunna följa upp och analysera energianvändningen, möjliggöra justeringar och upptäcka effektivitetsförluster. De ska också kunna samverka med utrustning från olika tillverkare (interoperabilitet) och övervaka inomhusmiljöns kvalitet.',who:'Medlemsstater genomför direktivet; byggnadsägare och byggherrar omfattas av tillämpliga svenska regler.',practice:'Artikel 13.9–13.10 anger vilka funktioner systemen ska klara. Beställaren kan exempelvis begära ett prov som visar hur systemet upptäcker och rapporterar försämrad energieffektivitet. Valet av fabrikat, kommunikationsprotokoll och systemarkitektur är öppet så länge kraven uppfylls.',verify:'Kontrollera svenska genomföranderegler, systemeffekt, byggnadstyp, undantag och provade funktioner.',links:['bfs','iso52120','iso50001','bacnet'],source:'https://eur-lex.europa.eu/eli/dir/2024/1275'},
    {id:'bfs',name:'PBL · PBF · BFS',title:'Byggnadens tekniska egenskaper',type:'Lag och föreskrifter',area:'Byggnad',target:'Byggnaden',why:'Byggnader ska vara säkra, hälsosamma och funktionella.',what:'PBL (plan- och bygglagen) anger övergripande krav, PBF (plan- och byggförordningen) preciserar dem och Boverkets föreskrifter ger mer detaljerade regler. BFS är Boverkets författningssamling, som även innehåller allmänna råd. Här behandlas endast delar som kan beröra fastighetsautomation, exempelvis energi, ventilation, hygien och brandskydd. Allmänna råd är vägledning, inte bindande föreskrifter.',who:'Byggherre och andra ansvariga enligt tillämpligt regelverk.',practice:'Styrsystemet behöver bidra till att de projekterade funktionerna uppnås, exempelvis ventilationsflöden och branddrift.',verify:'Kontrollplan, projekterade funktioner, samordnad provning och relevanta mätningar.',links:['epbd','afs','brand','iso52120'],source:'https://www.boverket.se/sv/PBL-kunskapsbanken/regler-om-byggande/byggregelsystemet/'},
    {id:'iso52120',name:'SS-EN ISO 52120-1',title:'Automationens energifunktioner',type:'Standard',area:'Energi',target:'Automationssystemet',why:'Göra automationens bidrag till energiprestanda bedömbart.',what:'Struktur för automations- och förvaltningsfunktioner som påverkar byggnadens energiprestanda.',who:'Beställare, projektörer och förvaltare som använder standarden för kravställning.',practice:'Välj funktioner för behovsstyrning, återvinning, samordning och energiuppföljning utifrån byggnadens behov.',verify:'Jämför valda funktionsnivåer med projektering och verifiera dem i anläggningen.',links:['epbd','iso50001','bacnet','afs'],source:'https://www.sis.se/produkter/byggnadsmaterial-och-byggnader/skydd-av-och-i-byggnader/varmeisolering/SS-EN-ISO-52120-12022/'},
    {id:'iso50001',name:'ISO 50001',title:'Energiledningssystem',type:'Standard',area:'Energi',target:'Organisationen',why:'Göra energiprestanda till ett systematiskt förbättringsarbete.',what:'Ledning, mål, energibaslinjer, uppföljning och ständig förbättring.',who:'Organisationer som tillämpar standarden.',practice:'Automationssystemet levererar tillförlitliga energidata som underlag för beslut och uppföljning.',verify:'Kontrollera mätkvalitet, baslinjer, mål och dokumenterad uppföljning.',links:['epbd','iso52120'],source:'https://www.sis.se/produkter/foretagsorganisation/foretagsorganisation-och-foretagsledning-ledningssystem/ledningssystem/ss-en-iso-5000120182/'},
    {id:'bacnet',name:'SS-EN ISO 16484-5:2026',title:'BACnet – datakommunikation',type:'Standard',area:'Interoperabilitet',target:'Automationssystemet',why:'Möjliggöra standardiserat informationsutbyte mellan byggnadssystem.',what:'BACnet-protokollet definierar kommunikationstjänster och objektorienterad information. Utgåva 8 publicerades 2026 och ersätter 2022-utgåvan.',who:'Tillverkare, projektörer och integratörer när BACnet används eller kravställs.',practice:'Specificera objekt, tjänster, enheter, tillstånd, larm, trend, skrivprioritet och kompatibilitet. BTL-listning kan vara ett beställarkrav men ersätter inte integrationstest.',verify:'Granska PICS och produktprofil; prova avtalade läs-, skriv-, larm- och trendfunktioner.',links:['iec62443','iso52120','epbd','contract'],source:'https://www.sis.se/produkter/informationsteknik-kontorsutrustning/ittillampningar/ovrigt/ss-en-iso-16484-52026/'},
    {id:'iec62443',name:'IEC 62443',title:'Industriell cybersäkerhet',type:'Standardserie',area:'Cybersäkerhet',target:'Automationssystemet',why:'Skydda styrsystem utan att förlora deras tillgänglighet och förutsägbarhet.',what:'Säkerhetsprogram, riskanalys, zoner, kommunikationsvägar, system- och komponentkrav samt utvecklingslivscykel.',who:'Anläggningsägare, tjänsteleverantörer, integratörer och produktutvecklare enligt respektive del.',practice:'Separera nät, begränsa trafik och rättigheter, skydda loggar, testa återställning. Säkerhetsnivå härleds ur riskanalysen.',verify:'Granska riskbedömning (3-2), prova systemkrav (3-3) och bedöm komponenter och utvecklingsprocess (4-2/4-1).',links:['nis2','iso27001','cra','bacnet','cer'],source:'https://www.sis.se/produkter/informationsteknik-kontorsutrustning/itsakerhet/ss-en-iec-62443-3-2/'},
    {id:'nis2',name:'NIS2 · Cybersäkerhetslagen',title:'Verksamhetens cybersäkerhet',type:'Lag och direktiv',area:'Cybersäkerhet',target:'Verksamheten',why:'Minska samhällskonsekvenser av cyberincidenter.',what:'Riskbaserad säkerhet, kontinuitet, leverantörskedja och incidentrapportering. Svensk cybersäkerhetslag (2025:1506) gäller från 15 januari 2026.',who:'Verksamhetsutövare inom lagens tillämpningsområde.',practice:'Fastighetsautomation måste ingå i verksamhetens riskarbete om den stöder berörda tjänster.',verify:'Inventering, riskhantering, incidentrutiner, övningar och leverantörsuppföljning.',links:['iec62443','iso27001','cra','cer'],source:'https://www.riksdagen.se/sv/dokument-och-lagar/dokument/svensk-forfattningssamling/cybersakerhetslag-20251506_sfs-2025-1506/'},
    {id:'iso27001',name:'ISO/IEC 27001',title:'Informationssäkerhetsledning',type:'Standard',area:'Cybersäkerhet',target:'Organisationen',why:'Skapa systematik och ansvar i informationssäkerhetsarbetet.',what:'Krav på ett ledningssystem för informationssäkerhet. Två fristående vägledningar kompletterar arbetet. ISO/IEC 27005 ger stöd för riskhantering och ISO/IEC 27002 för val av säkerhetsåtgärder.',who:'Organisationen inom definierat omfång.',practice:'Informationsklassning, riskägare, behörighetsrutiner och kontroll av leverantörer.',verify:'Dokumenterat ledningssystem, riskbehandling, kontroller och revision.',links:['nis2','iec62443','gdpr','ai'],source:'https://www.sis.se/produkter/informationsteknik-kontorsutrustning/allmant/ss-en-isoiec-270012023/'},
    {id:'cra',name:'CRA',title:'Cybersäkerhet i digitala produkter',type:'EU-förordning',area:'Cybersäkerhet',target:'Produkten',why:'Förbättra digitala produkters säkerhet under livscykeln.',what:'Produktkrav, sårbarhetshantering, dokumentation och uppdateringar. Rapporteringskrav för berörda tillverkare från 11 september 2026; huvudsaklig tillämpning 11 december 2027.',who:'Berörda tillverkare, importörer, distributörer och andra aktörer; särskilda regler gäller öppen källkod.',practice:'Kravställ supportperiod, säkerhetsuppdateringar och information om sårbarheter för berörda produkter.',verify:'Kontrollera roll, omfattning, dokumentation och tillämplig överensstämmelsebedömning.',links:['iec62443','nis2','electric'],source:'https://eur-lex.europa.eu/eli/reg/2024/2847'},
    {id:'ai',name:'AI Act',title:'Säker och ansvarsfull AI',type:'EU-förordning',area:'AI och data',target:'AI-funktionen',why:'Hantera AI-risker för hälsa, säkerhet och grundläggande rättigheter.',what:'Skyldigheter skiljer sig efter avsedd användning, riskklass och aktörsroll.',who:'Berörda leverantörer och användarorganisationer.',practice:'Separera analys och styrning, bedöm felkonsekvenser, inför mänsklig kontroll där relevant och begränsa automatiserade åtgärder.',verify:'Dokumentera klassificering, riskanalys, tester och tillämpliga krav. ISO/IEC 42001 och 23894 kan ge stöd.',links:['iec62443','iso27001','gdpr','cer'],source:'https://eur-lex.europa.eu/eli/reg/2024/1689'},
    {id:'gdpr',name:'GDPR',title:'Personuppgiftsskydd',type:'EU-förordning',area:'AI och data',target:'Organisationen',why:'Skydda människor vid behandling av personuppgifter.',what:'Rättslig grund, ändamål, uppgiftsminimering, lagringstid och säkerhet.',who:'Personuppgiftsansvariga och biträden där personuppgifter behandlas.',practice:'Närvaro, passageloggar, konton och driftloggar kan innehålla personuppgifter. Samla inte in mer än nödvändigt.',verify:'Kartlägg behandling, åtkomst, ändamål, gallring och eventuell konsekvensbedömning.',links:['iso27001','ai','iec62443'],source:'https://eur-lex.europa.eu/eli/reg/2016/679'},
    {id:'afs',name:'AFS 2023:12 · Miljöbalken',title:'Luftkvalitet och termiskt klimat',type:'Lag och föreskrifter',area:'Byggnad',target:'Byggnaden',why:'Förebygga hälsoproblem och skapa en fungerande arbetsmiljö.',what:'Krav på ventilation och klimat i tillämpliga lokaler. Miljöbalken och allmänna råd kan aktualiseras vid hälsoskydd.',who:'Arbetsgivare och ansvariga verksamhetsutövare inom respektive regelverk.',practice:'Behovsstyrning får inte underskrida nödvändiga uteluftsflöden eller äventyra luftkvalitet och tryckförhållanden.',verify:'Mät flöden och klimat vid relevanta driftsituationer; följ upp klagomål.',links:['bfs','iso52120','epbd'],source:'https://www.av.se/arbetsmiljoarbete-och-inspektioner/publikationer/foreskrifter/afs-202312/'},
    {id:'brand',name:'LSO · Brandskyddsföreskrifter',title:'Brand- och personsäkerhet',type:'Lag och föreskrifter',area:'Byggnad',target:'Byggnaden',why:'Begränsa risken för brand och skador.',what:'Brandskyddsansvar och krav på projekterade byggnadsfunktioner.',who:'Ägare, nyttjanderättshavare och ansvariga i byggprojekt enligt relevant regelverk.',practice:'Brandfunktionsmatris avgör exempelvis spjäll, fläktdrift och återkoppling; normal energioptimering får inte åsidosätta skyddsfunktioner.',verify:'Samordnad brandfunktionsprovning, inklusive fel och återställning enligt projektering.',links:['bfs','electric','cer','contract'],source:'https://www.boverket.se/sv/PBL-kunskapsbanken/regler-om-byggande/'},
    {id:'electric',name:'Elsäkerhet · EMC · LVD',title:'Elektrisk säkerhet och produktkrav',type:'Lag och direktiv',area:'Produkter',target:'Produkten',why:'Förebygga elrisker och elektromagnetiska störningar.',what:'Krav på installation och produkter inom respektive regelverks omfattning.',who:'Elinstallationsföretag, anläggningsinnehavare och berörda produktaktörer.',practice:'Korrekt dimensionering, apparatskåp, skydd, installation och kontroll. CE-märkning betyder inte att hela anläggningen är verifierad.',verify:'Kontroll före idrifttagning och relevant produktdokumentation.',links:['brand','cra','contract'],source:'https://www.elsakerhetsverket.se/yrkespersoner/'},
    {id:'cer',name:'CER · ISO 22301',title:'Motståndskraft och kontinuitet',type:'Direktiv och standard',area:'Kontinuitet',target:'Verksamheten',why:'Samhällsviktiga funktioner behöver tåla störningar.',what:'CER avser berörda kritiska verksamheter; ISO 22301 ger stöd för kontinuitetsledning.',who:'Berörda verksamheter respektive organisationer som tillämpar standarden.',practice:'Definiera reservdrift, lokal reglering, avbrottstolerans och prioriterade funktioner.',verify:'Kontrollerat bortfallsprov, återställningsövning och dokumenterade kontinuitetsmål.',links:['nis2','iec62443','brand','ai'],source:'https://eur-lex.europa.eu/eli/dir/2022/2557'},
    {id:'contract',name:'AB 04 · ABT 06',title:'Entreprenadavtal och ansvar',type:'Avtal och branschregler',area:'Genomförande',target:'Projektet',why:'Göra ansvar, leverans och verifiering tydliga.',what:'Avtalade standardvillkor för utförande- respektive totalentreprenad; projektspecifika handlingar preciserar leveransen.',who:'Avtalsparterna när reglerna har åberopats.',practice:'Fördela ansvar för projektering, programmering, systemintegration, provning och överlämning.',verify:'Kontrakt, gränsdragningslista, egenkontroller, samordnad provning och besiktning.',links:['bacnet','iec62443','brand','electric'],source:'https://foreningenbkk.se/'}
  ],
  relations:[
    ['iec62443','nis2','kan stödja säkerhetsarbetet enligt','IEC 62443 ger riskbaserade tekniska och organisatoriska OT-kontroller som kan stödja verksamhetens säkerhetsarbete. Det är inte en automatisk garanti för laguppfyllelse.', 'directed'],
    ['iso27001','iec62443','kan kombineras med','ISO/IEC 27001 ger en struktur för organisationens informationssäkerhetsarbete. IEC 62443 fördjupar hur risker i styrsystem hanteras av ägare, integratörer och produktleverantörer.', 'symmetric'],
    ['iso27005','iso27002','kan ge underlag för val av åtgärder enligt','Riskbedömningen visar vad som behöver skyddas. ISO/IEC 27002 ger stöd för att välja lämpliga åtgärder.', 'directed'],
    ['iso27005','iec62443-3-2','kan kombineras med','En verksamhetsrisk som utebliven ventilation kan undersökas närmare genom att bedöma vilka anslutningar som kan påverka styrningen.', 'symmetric'],
    ['iso27001','nis2','kan stödja ledningsarbetet enligt','Ledningssystemet kan samla riskägare, policyer och uppföljning för att stödja lagkrav.', 'directed'],
    ['iec62443','cra','kan stödja arbetet med produktkraven i','Produktutveckling och komponentkrav i 62443 kan stödja CRA-arbetet; produktens rättsliga krav bedöms separat.', 'directed'],
    ['iso52120','epbd','kan konkretisera automationsfunktioner i','EPBD beskriver vilka förmågor som eftersträvas. ISO 52120-1 hjälper beställaren välja och bedöma automationsfunktioner.', 'directed'],
    ['bacnet','epbd','kan stödja målet om interoperabilitet i','BACnet är ett exempel på standardiserad kommunikation som kan stödja samverkan mellan tekniker och fabrikat.', 'directed'],
    ['iso52120','iso50001','kan ge underlag för energiledning enligt','Verifierade energifunktioner och mätdata kan stödja energiledning och uppföljning.', 'directed'],
    ['iso52120','afs','behöver vägas samman med','Minskade luftflöden kan spara energi, men måste respektera byggnadens och verksamhetens luftkvalitetskrav.', 'symmetric'],
    ['bacnet','iec62443','behöver vägas samman med','Interoperabilitet kräver informationsutbyte; cybersäkerhet kräver att bara avsedda flöden tillåts.', 'symmetric'],
    ['ai','cer','kan behöva bedömas tillsammans med','Optimering ska inte göra kritisk drift beroende av att en AI-tjänst fungerar.', 'symmetric'],
    ['bfs','brand','behöver samordnas med','Byggnadens brandskyddsprojektering bestämmer hur berörda automationsfunktioner agerar.', 'symmetric'],
    ['nis2','cer','kan behöva samordnas med','Cyberrisker och andra störningar behöver hanteras samordnat där respektive regelverk gäller.', 'symmetric'],
    ['contract','bacnet','kan ge avtalsramen för integration enligt','Avtalet preciserar vilka BACnet-funktioner som ska levereras och provas.', 'directed']
  ],
  cases:[
    {id:'nytt-luftbehandlingsaggregat',title:'Nytt luftbehandlingsaggregat',intro:'Ett aggregat ansluts till ett befintligt BMS i en lokalbyggnad. Målet är energieffektiv ventilation utan att förlora kontroll över klimat och säkerhet. Vid funktionsprovningen sjunker luftflödet under den projekterade miniminivån när energioptimeringen aktiveras.',steps:[['bfs','Fastställ projekterade luftflöden och byggnadens funktionskrav.'],['afs','Kontrollera arbetsmiljö och luftkvalitet vid olika belastningar.'],['epbd','Bedöm om regler om BACS är tillämpliga på byggnaden.'],['iso52120','Välj behovsstyrning, återvinning och energiuppföljning.'],['bacnet','Specificera objekt och integration med BMS.'],['iec62443','Avgränsa nätverksåtkomst och skrivbehörigheter.'],['brand','Prova brandfunktioner enligt brandfunktionsmatrisen.'],['contract','Tilldela ansvar och dokumentera samordnat prov.']],q:'En energibesparingsfunktion sänker flödet under den projekterade miniminivån. Hur bör du hantera det?',answers:[['Acceptera eftersom energimålet uppnås.','Nej. Tillämpliga ventilations- och hälsokrav behöver fortfarande uppfyllas.'],['Begränsa funktionen och verifiera luftkvalitet och energiprestanda.','Rätt. Optimera inom verifierade verksamhets- och säkerhetsgränser.'],['Avaktivera all automation permanent.','Inte nödvändigt. Utforma och prova funktionen så att kraven uppfylls tillsammans.']]},
    {id:'fjarratkomst',title:'Fjärråtkomst för leverantör',intro:'En integratör behöver ändra ett styrprogram på distans, men anläggningen har kritiska funktioner.',steps:[['nis2','Bedöm verksamhetsrisker och leverantörsansvar.'],['iso27001','Bestäm vem som får godkänna fjärrservice.'],['iso27005','Bedöm följderna om fel anläggning eller funktion påverkas.'],['iso27002','Välj åtgärder för behörighet och spårbarhet.'],['iec62443','Begränsa anslutning till avsedda system och tider.'],['cer','Säkerställ återställning och lokal drift vid fel.'],['contract','Avtala ändringsrutin, ansvar och provning.']],q:'Vilken åtkomst bör leverantören få?',answers:[['Permanent administratörsåtkomst till hela nätet.','Nej. Det ökar angreppsytan utan att vara nödvändigt.'],['Avgränsad åtkomst för ett godkänt uppdrag, med loggning och återställning.','Rätt. Det förenar servicebehov med riskbaserad åtkomst.'],['Ingen åtkomst i något läge.','Inte alltid lämpligt. Risken ska hanteras utifrån det faktiska servicebehovet.']]},
    {id:'ai-energioptimering',title:'AI-baserad energioptimering',intro:'En analysfunktion föreslår nya börvärden. Byggnaden måste fortsätta fungera när analysservern är otillgänglig.',steps:[['ai','Definiera avsedd användning och bedöm riskklass.'],['iso52120','Verifiera att energifunktionen är relevant.'],['afs','Skydda klimat och luftkvalitet.'],['iec62443','Avgränsa skrivåtkomst och lokala gränser.'],['cer','Prova bortfall och återgång till normal reglering.']],q:'Vad bör hända när analysservern försvinner?',answers:[['All lokal reglering stoppas.','Nej. Det skapar ett onödigt beroende av analystjänsten.'],['Lokala styrsystem fortsätter enligt en verifierad reservstrategi.','Rätt. Kritisk styrning ska fungera enligt definierade förutsättningar.'],['Senaste AI-värde ska alltid hållas obegränsat.','Inte generellt. Värdets giltighet och reservstrategi måste bedömas.']]}
  ]
};

// Kravstatus och alternativ: status för respektive källa, inte en bedömning av en specifik installation.
const requirementDetails={
  "epbd": [
    "Direktiv – genomförs nationellt",
    "För redan uppförda byggnader där merparten av den temperaturreglerade arean är lokaler gäller 4 kap. 2 § BFS 2026:9 vid nominell effekt över 290 kW för lokalernas uppvärmningssystem eller luftkonditioneringssystem, även i kombination med ventilation. Pröva möjliga anpassningar enligt 4 kap. 1 §. Från 1 januari 2028 tillkommer automatisk belysningsreglering med zonindelning och närvarodetektering. Från 1 januari 2030 sänks gränsen till över 70 kW. Kontrollera övergångsbestämmelserna för berörda arbeten.",
    "Interoperabiliteten kan tillgodoses genom olika kommunikationsprotokoll och informationsmodeller.",
    [
      "bacnet",
      "opcua",
      "mqtt",
      "iso52120"
    ]
  ],
  "bfs": [
    "Bindande när tillämpligt",
    "Byggnadstyp, åtgärd och övergångsregler avgör vilka svenska föreskrifter som gäller.",
    "Tekniska lösningar kan variera om egenskapskraven uppfylls.",
    []
  ],
  "iso52120": [
    "Frivillig standard / avtalskrav",
    "När standarden åberopas i avtal eller används som metod för energifunktioner.",
    "Andra verifierade metoder kan användas om tillämpliga krav och avtal medger det.",
    [
      "iso50001"
    ]
  ],
  "iso50001": [
    "Frivillig standard / avtalskrav",
    "När den valts eller åberopats; särskilda energiledningskrav kan gälla vissa verksamheter.",
    "Alternativa ledningsmetoder måste bedömas mot tillämpliga krav.",
    [
      "iso52120"
    ]
  ],
  "bacnet": [
    "Frivillig standard / avtalskrav",
    "När BACnet valts för integration eller avtalats; ny utgåva kräver inte automatiskt uppgradering.",
    "OPC UA och MQTT med Sparkplug B kan utvärderas mot samma funktions- och kompatibilitetskrav.",
    [
      "opcua",
      "mqtt"
    ]
  ],
  "iec62443": [
    "Frivillig standard / avtalskrav",
    "När åberopad eller vald som riskbaserad metod för OT; tillämplig lagstiftning gäller oberoende av standardval.",
    "Andra riskbaserade säkerhetsmetoder kan ge stöd; verifiera att samtliga krav täcks.",
    [
      "iso27001"
    ]
  ],
  "nis2": [
    "Bindande när tillämpligt",
    "Cybersäkerhetslagen gäller berörda verksamhetsutövare; identifiera verksamhet och systemomfattning.",
    "ISO 27001 och IEC 62443 kan användas som stöd för att uppfylla tillämpliga lagkrav.",
    [
      "iso27001",
      "iec62443"
    ]
  ],
  "iso27001": [
    "Frivillig standard / avtalskrav",
    "När organisationen valt eller avtalat standarden; certifiering är inte ett generellt NIS2-krav.",
    "Andra dokumenterade ledningsmetoder kan stödja laguppfyllelse.",
    [
      "iec62443"
    ]
  ],
  "cra": [
    "Bindande när tillämpligt",
    "Produkt, ekonomisk aktör, tillhandahållande och respektive tillämpningsdatum avgör skyldigheter.",
    "Välj utvecklings- och verifieringsmetoder som täcker tillämpliga produktkrav.",
    [
      "iec62443"
    ]
  ],
  "ai": [
    "Bindande när tillämpligt",
    "Avsedd AI-användning, riskklass, aktör och tillämpningsdatum avgör kraven.",
    "ISO 42001 och ISO 23894 kan stödja styrning och riskhantering; de ersätter inte förordningen.",
    []
  ],
  "gdpr": [
    "Bindande när tillämpligt",
    "När personuppgifter behandlas och förordningens tillämpningsområde är uppfyllt.",
    "Anpassa datainsamling och tekniska skydd efter ändamål och tillämpliga skyldigheter.",
    [
      "iso27001"
    ]
  ],
  "afs": [
    "Bindande när tillämpligt",
    "Arbetsplats, verksamhetsansvar och hälsoskyddsregler avgör kraven; allmänna råd är vägledning.",
    "Olika ventilationslösningar kan användas om luftkvalitet och klimat uppfylls.",
    [
      "iso52120"
    ]
  ],
  "brand": [
    "Bindande när tillämpligt",
    "Berörd byggnad, brandprojektering och ansvar enligt regelverken avgör vilka funktioner som krävs.",
    "Val av brandskyddslösning styrs av verifierad projektering; säkerhetsfunktioner får inte väljas bort.",
    []
  ],
  "electric": [
    "Bindande när tillämpligt",
    "Elinstallationsarbete, produktkategori och aktör avgör vilka regler gäller.",
    "Olika komponenter och konstruktioner är möjliga om säkerhet och överensstämmelse visas.",
    []
  ],
  "cer": [
    "Direktiv + frivillig standard",
    "CER genomförs nationellt och berör utsedda kritiska entiteter; ISO 22301 är frivillig om inte åberopad.",
    "Olika kontinuitetsmetoder kan tillgodose avbrotts- och återställningsbehov.",
    []
  ],
  "contract": [
    "Avtalskrav när åberopat",
    "AB 04 och ABT 06 gäller när de avtalats; kontrollera kontraktets omfattning, ändringar och handlingarnas inbördes ordning.",
    "Entreprenadform och tekniska lösningar kan väljas innan avtal; bindande avtal kan inte ensidigt frångås.",
    []
  ]
};
for(const t of window.FA.topics){const [status,applies,alternatives,alternativeIds]=requirementDetails[t.id];Object.assign(t,{status,applies,alternatives,alternativeIds});}
window.FA.topics.push(...[
  {
    "id": "opcua",
    "name": "IEC 62541 – OPC UA",
    "title": "Domänövergripande systemkommunikation",
    "type": "Standardserie",
    "area": "Interoperabilitet",
    "target": "Automationssystemet",
    "why": "Informationsutbyte mellan automation och överordnade system.",
    "what": "Klient/server, PubSub, informationsmodellering, larm och historik enligt implementerade profiler.",
    "who": "Beställare, tillverkare och integratörer som väljer OPC UA.",
    "practice": "Definiera gemensam domänmodell, objekt, tjänster, säkerhetsinställningar och skrivbehörighet.",
    "verify": "Prova gemensamma modeller, larm, kvittering, historik, certifikat och avbrottshantering.",
    "links": [
      "bacnet",
      "mqtt",
      "epbd",
      "iec62443"
    ],
    "source": "https://www.sis.se/produkter/produktionsteknik/industriell-processtyrning/ss-en-iec-62541-12026/",
    "status": "Frivillig standard / avtalskrav",
    "applies": "När OPC UA väljs för systemkommunikation eller åberopas i avtal.",
    "alternatives": "BACnet eller MQTT med Sparkplug B, efter verifiering mot funktionskrav.",
    "alternativeIds": [
      "bacnet",
      "mqtt"
    ]
  },
  {
    "id": "mqtt",
    "name": "MQTT / Sparkplug B",
    "title": "Brokerbaserad systemkommunikation",
    "type": "Öppen specifikation / standard",
    "area": "Interoperabilitet",
    "target": "Automationssystemet",
    "why": "Löst kopplat, händelsedrivet datautbyte mellan system.",
    "what": "MQTT transporterar meddelanden; Sparkplug definierar topicstruktur, payload och sessionsstatus för SCADA/IIoT.",
    "who": "Beställare och integratörer som väljer en brokerbaserad arkitektur.",
    "practice": "Definiera datapunkter, semantik, rättigheter, kommandon, återkoppling och status. Larmkvittering, historik och tidkanaler behöver kompletterande funktioner.",
    "verify": "Prova avtalade funktioner, leverans och dataålder, avbrott, återanslutning, behörigheter och kommandokvittens.",
    "links": [
      "bacnet",
      "opcua",
      "epbd",
      "iec62443"
    ],
    "source": "https://sparkplug.eclipse.org/specification/",
    "status": "Frivillig standard / avtalskrav",
    "applies": "När MQTT och eventuell Sparkplug-profil väljs för systemkommunikation eller åberopas i avtal.",
    "alternatives": "BACnet eller OPC UA kan vara alternativ för överordnad kommunikation.",
    "alternativeIds": [
      "bacnet",
      "opcua"
    ]
  }
]);
window.FA.protocols=[
  {
    "id": "bacnet",
    "name": "BACnet",
    "standard": "SS-EN ISO 16484-5:2026",
    "level": "Överordnad kommunikation och fält",
    "strength": "Fastighetsspecifika objekt och tjänster.",
    "limit": "Produktprofil och funktioner måste kontrolleras.",
    "source": "https://www.sis.se/produkter/informationsteknik-kontorsutrustning/ittillampningar/ovrigt/ss-en-iso-16484-52026/"
  },
  {
    "id": "opcua",
    "name": "OPC UA",
    "standard": "IEC 62541",
    "level": "Överordnad kommunikation",
    "strength": "Flexibel informationsmodell; larm och historik via profiler.",
    "limit": "Gemensam fastighetsdomänmodell och funktioner behöver definieras.",
    "source": "https://www.sis.se/produkter/produktionsteknik/industriell-processtyrning/ss-en-iec-62541-12026/"
  },
  {
    "id": "mqtt",
    "name": "MQTT / Sparkplug B",
    "standard": "OASIS MQTT; Eclipse Sparkplug",
    "level": "Överordnad kommunikation och dataintegration",
    "strength": "Brokerbaserad PubSub, Sparkplug ger gemensam meddelandestruktur och status.",
    "limit": "Komplettera funktioner för larm, historik, tidkanaler och semantik.",
    "source": "https://sparkplug.eclipse.org/specification/"
  },
  {
    "id": "modbus",
    "name": "Modbus",
    "standard": "Modbus Application Protocol",
    "level": "Fält och direkt integration",
    "strength": "Enkelt registerbaserat datautbyte.",
    "limit": "Registerbetydelse, larm och övriga funktioner behöver dokumenteras.",
    "source": "https://www.modbus.org/modbus-specifications"
  },
  {
    "id": "knx",
    "name": "KNX",
    "standard": "ISO/IEC 14543-3 / EN 50090",
    "level": "Rumsautomation och fält",
    "strength": "Standardiserade datapunkttyper.",
    "limit": "Överordnade funktioner kan behöva kompletteras.",
    "source": "https://www.sis.se/produkter/hem-och-hushall-underhallning-sport/styr-och-reglerdon-for-hushallsapparater-och-liknande-utrustning/ssen500901/"
  },
  {
    "id": "mbus",
    "name": "M-Bus",
    "standard": "EN 13757",
    "level": "Mätinsamling",
    "strength": "Specialiserat för mätare.",
    "limit": "Inte ett generellt styr- och BMS-protokoll.",
    "source": "https://www.sis.se/produkter/informationsteknik-kontorsutrustning/oppna-system-osi/tillampningsskikt/ss-en-13757-12021/"
  },
  {
    "id": "dali",
    "name": "DALI",
    "standard": "IEC 62386",
    "level": "Belysningsstyrning",
    "strength": "Specialiserade belysningsfunktioner.",
    "limit": "Avgränsat till belysning.",
    "source": "https://www.sis.se/en/produkter/electrical-engineering/lamps-and-related-equipment/lighting-installation-systems/ss-en-iec-62386-101-utg-32023/"
  }
];
window.FA.relations.push(['opcua','epbd','kan stödja målet om interoperabilitet i','OPC UA kan stödja interoperabilitet om gemensamma informationsmodeller och funktioner avtalas och provas.', 'directed'],['mqtt','epbd','kan stödja målet om interoperabilitet i','MQTT med Sparkplug och kompletterande applikationsfunktioner kan stödja interoperabilitet; transporten ensam räcker inte.', 'directed'],['bacnet','opcua','kan jämföras med','Båda kan användas mot BMS. Jämför profiler, semantik och krav på larm, historik och styrning.', 'symmetric'],['bacnet','mqtt','kan jämföras med','MQTT ger en brokerbaserad arkitektur; funktionslikvärdighet behöver verifieras.', 'symmetric']);
window.FA.cases[0].steps[4]=[['bacnet','opcua','mqtt'],'Specificera integrationsfunktionerna och jämför relevanta lösningar utifrån befintlig miljö, säkerhet och förvaltning. Även andra tekniker och kombinationer kan vara lämpliga.','Utvärdera kommunikationsalternativ'];
window.FA.cases.push({"id":"overordnad-kommunikation","title":"Val av överordnad kommunikation","intro":"En ny byggnad behöver integreras med ett överordnat system. Inget specifikt protokoll är ännu avtalat.","steps":[["epbd","Bedöm tillämpliga krav på interoperabilitet."],[["bacnet","opcua","mqtt"],"Jämför relevanta lösningar, även andra tekniker och kombinationer, mot samma krav på funktion, informationsmodell, kompatibilitet, säkerhet, robusthet, rådighet och förvaltning.","Utvärdera kommunikationsalternativ"],["contract","Avtala funktioner och acceptanskriterier före val."]],"q":"Vad avgör om en teknik är lämplig?","answers":[["Att protokollet är en standard.","En standard är inte tillräcklig i sig; funktioner och kompatibilitet behöver verifieras."],["Att de avtalade och tillämpliga kraven kan verifieras i hela systemet.","Rätt. Valet ska bygga på behov, risker, kompatibilitet och verifiering."],["Att flera protokoll används samtidigt.","Inte i sig. En enskild teknik eller en kombination kan vara lämplig om hela lösningen uppfyller kraven."]]});

// Maskinsäkerhet och produktansvar — pedagogiska sammanfattningar.
const machineTransitionSource = ["Arbetsmiljöverket – AFS 2026:1 och övergångsbestämmelser","https://www.av.se/arbetsmiljoarbete-och-inspektioner/publikationer/foreskrifter/afs-20234/forfattningshistorik-afs-20234/"];
window.FA.topics.push(...[
  {
    "area": "Maskinsäkerhet",
    "target": "Produkten",
    "type": "Direktiv / svensk föreskrift",
    "status": "Bindande när tillämpligt",
    "id": "maskindirektiv",
    "name": "Maskindirektivet (2006/42/EG)",
    "title": "Maskinsäkerhet före övergången",
    "why": "Förebygga risker för personer vid användning av maskiner.",
    "what": "I Sverige genomförs direktivet genom AFS 2023:4. Bilaga 1 avsnitt 1.2 behandlar styrsystemens säkerhet, exempelvis oväntad start och säkra stopp.",
    "who": "Tillverkare och andra berörda aktörer; den som färdigställer en delvis fullbordad maskin eller bygger en sammansatt maskin kan bli tillverkare.",
    "applies": "AFS 2026:1 upphäver AFS 2023:4 den 20 januari 2027. AFS 2023:4 gäller fortsatt för produkter som släppts ut på marknaden eller tagits i drift från den 1 januari 2025 till och med den 19 januari 2027. För tidigare produkter, kontrollera äldre regler.",
    "alternatives": "Standarder kan stödja riskbedömning och verifiering av tillämpliga maskinkrav.",
    "practice": "Vid leverans av ett aggregat utan komplett styrning: klarlägg leveransgräns, risker, ansvar för säkerhetsfunktioner och vem som färdigställer maskinen. Ett gemensamt BMS innebär inte automatiskt en sammansatt maskin.",
    "verify": "Bedöm maskinens gräns, riskbedömning, teknisk dokumentation, försäkran och behov av CE-märkning. Validera säkerhetsfunktioner.",
    "links": [
      "maskinforordning",
      "iso12100",
      "iso13849",
      "iec62061",
      "iec60204",
      "afs311"
    ],
    "alternativeIds": [
      "iso12100",
      "iso13849",
      "iec62061"
    ],
    "source": "https://www.av.se/arbetsmiljoarbete-och-inspektioner/publikationer/foreskrifter/afs-20234/",
    "references": [machineTransitionSource],
    "guide": {
      "title": "Tre frågor före en maskinändring",
      "steps": [
        [
          "1",
          "Vilken maskin berörs?",
          "Är det en komplett maskin, delvis fullbordad maskin eller sammansatt maskin? Gemensamt BMS räcker inte i sig."
        ],
        [
          "2",
          "Vilket regelverk och vilken roll?",
          "Kontrollera tidpunkter och vem som färdigställer, ändrar eller använder maskinen."
        ],
        [
          "3",
          "Påverkas säkerheten?",
          "Bedöm nya eller ökade risker, behov av skydd och kriterier för väsentlig ändring. Verifiera säkerhetsfunktioner innan drift."
        ]
      ],
      "note": "En bedömning av ett verkligt projekt behöver göras utifrån originalkällor, risker och ansvar. Detta är en pedagogisk översikt."
    }
  },
  {
    "area": "Maskinsäkerhet",
    "target": "Produkten",
    "type": "EU-förordning",
    "status": "Bindande när tillämpligt",
    "id": "maskinforordning",
    "name": "Maskinförordningen (EU) 2023/1230",
    "title": "Maskinsäkerhet, digital påverkan och produktansvar",
    "why": "Skydda hälsa och säkerhet även när digital styrning påverkar maskinens funktion.",
    "what": "Huvudsaklig tillämpning från 20 januari 2027. Bilaga III 1.1.9 och 1.2.1 behandlar bland annat skydd mot otillåten påverkan och säkra styrsystem. Artikel 3.16 definierar väsentlig ändring; artikel 18 reglerar tillverkaransvar vid sådan ändring.",
    "who": "Tillverkare och andra berörda ekonomiska aktörer samt den som genomför en väsentlig ändring enligt förordningen.",
    "applies": "Berörda maskiner och relaterade produkter enligt förordningen. Kontrollera datum för utsläppande på marknaden, idrifttagning och ändringar. Övergången medför inte automatisk ny CE-märkning av befintliga maskiner.",
    "alternatives": "ISO 12100 stödjer riskbedömning, ISO 13849 och IEC 62061 säkerhetsfunktioner och SS-EN 50742 skydd mot förvanskning. IEC 62443 ger bredare stöd för cybersäkerhet i automationssystem.",
    "practice": "Vid DUC/PLC-byte eller AI-integration: utred om ändringen inte förutsetts av tillverkaren och skapar ny eller ökad risk som kräver nya skydd eller skyddsanordningar som innebär ändring av befintlig säkerhetsstyrning, eller ytterligare skydd för stabilitet eller mekanisk hållfasthet (artikel 3.16). Alla programändringar är inte väsentliga ändringar.",
    "verify": "Dokumentera före/efter, riskbedömning, tillämplighet och ansvar. Om artikel 18 gäller, följ relevant överensstämmelsebedömning för berörd maskin eller produkt. Validera ändrade säkerhetsfunktioner.",
    "links": [
      "maskindirektiv",
      "iso12100",
      "iso13849",
      "iec62061",
      "en50742",
      "iec62443",
      "cra",
      "nis2",
      "afs311",
      "ai"
    ],
    "alternativeIds": [
      "iso12100",
      "iso13849",
      "iec62061",
      "en50742",
      "iec62443"
    ],
    "source": "https://eur-lex.europa.eu/legal-content/SV/TXT/?uri=CELEX%3A02023R1230-20260727",
    "references": [machineTransitionSource],
    "guide": {
      "title": "Tre frågor före en maskinändring",
      "steps": [
        [
          "1",
          "Vilken maskin berörs?",
          "Är det en komplett maskin, delvis fullbordad maskin eller sammansatt maskin? Gemensamt BMS räcker inte i sig."
        ],
        [
          "2",
          "Vilket regelverk och vilken roll?",
          "Kontrollera tidpunkter och vem som färdigställer, ändrar eller använder maskinen."
        ],
        [
          "3",
          "Påverkas säkerheten?",
          "Bedöm nya eller ökade risker, behov av skydd och kriterier för väsentlig ändring. Verifiera säkerhetsfunktioner innan drift."
        ]
      ],
      "note": "En bedömning av ett verkligt projekt behöver göras utifrån originalkällor, risker och ansvar. Detta är en pedagogisk översikt."
    }
  },
  {
    "area": "Maskinsäkerhet",
    "target": "Produkten",
    "type": "Standard",
    "status": "Frivillig standard / avtalskrav",
    "id": "iso12100",
    "name": "SS-EN ISO 12100",
    "title": "Riskbedömning och riskreducering",
    "why": "Identifiera faror och minska risker under maskinens livscykel.",
    "what": "Principer för maskinsäkerhet, riskbedömning och riskreducering.",
    "who": "Tillverkare, projektörer och ansvariga vid maskinändring som väljer metoden.",
    "practice": "Identifiera exempelvis farlig rörelse, oväntad start och risk vid service innan styrfunktioner väljs.",
    "verify": "Dokumenterad riskbedömning, riskreducerande åtgärder och kvarstående risker.",
    "applies": "När metoden valts för maskinsäkerhet eller åberopats.",
    "alternatives": "Andra riskbedömningsmetoder kan vara lämpliga om tillämpliga krav uppfylls.",
    "links": [
      "maskindirektiv",
      "maskinforordning",
      "iso13849",
      "iec62061"
    ],
    "alternativeIds": [
      "iso13849",
      "iec62061"
    ],
    "source": "https://www.sis.se/produkter/terminologi-och-dokumentation/ordlistor/miljo-och-halsoskydd/sseniso121002010/"
  },
  {
    "area": "Maskinsäkerhet",
    "target": "Produkten",
    "type": "Standard",
    "status": "Frivillig standard / avtalskrav",
    "id": "iso13849",
    "name": "SS-EN ISO 13849-1 och -2",
    "title": "Säkerhetsrelaterade delar av styrsystem",
    "why": "Säkerställa att säkerhetsfunktioner uppnår tillräcklig tillförlitlighet.",
    "what": "Del 1 behandlar konstruktion och Performance Level (PL); del 2 behandlar validering.",
    "who": "De som konstruerar eller integrerar säkerhetsrelaterade styrsystem.",
    "practice": "Utgå från riskbedömda säkerhetsfunktioner, exempelvis skydd mot oväntad start. Vanlig driftreglering är inte automatiskt en säkerhetsfunktion.",
    "verify": "Bestäm erforderlig nivå, dokumentera konstruktion och validera uppnådd funktion enligt relevant utgåva.",
    "applies": "När säkerhetsrelaterade styrfunktioner behöver utformas och metoden valts.",
    "alternatives": "IEC 62061 är en alternativ eller kompletterande metod inom sitt tillämpningsområde.",
    "links": [
      "iso12100",
      "iec62061",
      "maskinforordning"
    ],
    "alternativeIds": [
      "iso12100",
      "iec62061"
    ],
    "source": "https://www.sis.se/produkter/miljo-och-halsoskydd-sakerhet/maskinsakerhet/ss-en-iso-13849-12023/"
  },
  {
    "area": "Maskinsäkerhet",
    "target": "Produkten",
    "type": "Standard",
    "status": "Frivillig standard / avtalskrav",
    "id": "en50742",
    "name": "SS-EN 50742",
    "title": "Maskinsäkerhet – Skydd mot förvanskning",
    "why": "Ett ändrat styrkommando eller gränsvärde kan göra att en maskin startar eller rör sig på ett farligt sätt.",
    "what": "Standarden ger stöd för att skydda maskinens utrustning, program och data mot oavsiktlig eller avsiktlig påverkan som kan leda till fara.",
    "who": "Främst maskintillverkaren. Beställare och integratör behöver klargöra vilka kommandon maskinen kan ta emot.",
    "applies": "Maskinens gränssnitt mot externa system ingår. Externa system och tjänster ligger utanför. Standarden omfattar inte maskiner tillverkade före dess publicering.",
    "practice": "Kan ett startkommando från BMS få fläkten att starta trots att ett lokalt skydd är aktivt?",
    "verify": "Granska riskbedömningen och dokumenterade prov av hur maskinen hanterar felaktiga kommandon och ändrade parametrar.",
    "alternatives": "IEC 62443 kan stödja skyddet av automationssystemet. Bedöm också hur digital påverkan kan leda till personskada enligt maskinförordningens bilaga III, särskilt 1.1.9 och 1.2.1.",
    "links": ["maskinforordning", "iso12100", "iec62443"],
    "alternativeIds": []
  },
  {
    "area": "Maskinsäkerhet",
    "target": "Produkten",
    "type": "Standard",
    "status": "Frivillig standard / avtalskrav",
    "id": "iec62061",
    "name": "IEC 62061",
    "title": "Funktionell säkerhet i maskinstyrning",
    "why": "Minska risker genom tillförlitliga säkerhetsrelaterade styrsystem.",
    "what": "Konstruktion, integration och validering av säkerhetsrelaterade styrsystem med säkerhetsintegritetsnivå (SIL).",
    "who": "Tillverkare och integratörer som väljer metoden.",
    "practice": "Definiera säkerhetsfunktioner separat från normala driftfunktioner och fastställ erforderlig säkerhetsintegritet.",
    "verify": "Verifiera och validera säkerhetsfunktioner och uppnådd integritet.",
    "applies": "När riskbedömningen kräver säkerhetsrelaterad styrning och metoden valts.",
    "alternatives": "ISO 13849 kan vara en alternativ eller kompletterande metod; välj efter tillämpning.",
    "links": [
      "iso13849",
      "iso12100",
      "maskinforordning"
    ],
    "alternativeIds": [
      "iso13849",
      "iso12100"
    ],
    "source": "https://webstore.iec.ch/en/publication/112847"
  },
  {
    "area": "Maskinsäkerhet",
    "target": "Produkten",
    "type": "Standard",
    "status": "Frivillig standard / avtalskrav",
    "id": "iec60204",
    "name": "SS-EN 60204-1",
    "title": "Maskiners elektriska utrustning",
    "why": "Minska elektriska risker och risker från maskinens elutrustning.",
    "what": "Allmänna krav på elektrisk, elektronisk och programmerbar utrustning för maskiner.",
    "who": "Tillverkare och integratörer av maskiners elektriska utrustning.",
    "practice": "Avgränsa maskinens elutrustning från byggnadens elinstallation; hantera matning, skydd och styrkretsar enligt vald konstruktion.",
    "verify": "Granska elscheman, dokumentation och genomför relevant elektrisk verifiering.",
    "applies": "När maskinens elektriska utrustning omfattas och standarden åberopas eller används.",
    "alternatives": "Byggnadens elinstallationsregler och maskinstandarder kan behöva tillämpas parallellt.",
    "links": [
      "electric",
      "maskindirektiv",
      "maskinforordning"
    ],
    "alternativeIds": [],
    "source": "https://webstore.iec.ch/en/publication/71256"
  },
  {
    "area": "Maskinsäkerhet",
    "target": "Produkten",
    "type": "Standard",
    "status": "Frivillig standard / avtalskrav",
    "id": "iso14118",
    "name": "SS-EN ISO 14118",
    "title": "Förhindrande av oväntad start",
    "why": "Skydda personer som behöver arbeta i riskområden.",
    "what": "Konstruktionsprinciper för skydd mot oväntad start från olika energikällor.",
    "who": "Tillverkare och ansvariga för maskinkonstruktion.",
    "practice": "Analysera återstart efter strömavbrott, fjärrstart och service. Ett stopp i BMS är inte i sig säker frånskiljning.",
    "verify": "Validera riskreducerande åtgärder för service och återstart.",
    "applies": "När risk för oväntad start finns och standarden valts som stöd.",
    "alternatives": "Riskbedömningen avgör lämpliga lösningar. ISO 13849 eller IEC 62061 kan vara relevanta för säkerhetsfunktioner.",
    "links": [
      "iso12100",
      "iso13849",
      "iec62061",
      "afs311"
    ],
    "alternativeIds": [
      "iso12100",
      "iso13849",
      "iec62061"
    ],
    "source": "https://www.sis.se/en/produkter/environment-health-protection-safety/safety-of-machinery/ss-en-iso-1411820182/"
  },
  {
    "area": "Maskinsäkerhet",
    "target": "Verksamheten",
    "type": "Myndighetsföreskrift",
    "status": "Bindande när tillämpligt",
    "id": "afs311",
    "name": "AFS 2023:11",
    "title": "Säker användning av arbetsutrustning",
    "why": "Förebygga arbetsmiljörisker under användning och underhåll.",
    "what": "Regler för säker användning av arbetsutrustning, inklusive riskbedömning.",
    "who": "Arbetsgivare och andra ansvariga enligt föreskrifterna.",
    "applies": "När arbetsutrustning används i verksamheten inom föreskrifternas omfattning.",
    "alternatives": "Välj riskreducerande åtgärder som uppfyller tillämpliga krav på säker användning.",
    "practice": "Vid styrbyte: bedöm säkert handhavande, service, drift, instruktioner och risker för återstart även när ny CE-märkning inte krävs.",
    "verify": "Dokumentera riskbedömning, instruktioner, kontroller och säker användning.",
    "links": [
      "maskindirektiv",
      "maskinforordning",
      "iso12100",
      "iso14118"
    ],
    "alternativeIds": [],
    "source": "https://www.av.se/afs-202311/"
  }
]);
window.FA.relations.push(...[
  [
    "maskindirektiv",
    "maskinforordning",
    "ersätts enligt övergångsreglerna av",
    "Den 20 januari 2027 börjar förordningen tillämpas fullt ut. I Sverige upphäver AFS 2026:1 då AFS 2023:4. Kontrollera när produkten släpptes ut på marknaden eller togs i drift för att bedöma om AFS 2023:4 fortfarande gäller.",
    "directed"
  ],
  [
    "iso12100",
    "maskinforordning",
    "kan stödja riskbedömning enligt",
    "Riskbedömning är central; ISO 12100 kan stödja metodiken.",
    "directed"
  ],
  [
    "iso13849",
    "iec62061",
    "kan jämföras med",
    "Båda behandlar säkerhetsrelaterade styrsystem inom respektive omfattning. Riskbedömningen ligger till grund för val av metod och erforderlig säkerhetsnivå.",
    "symmetric"
  ],
  [
    "en50742",
    "maskinforordning",
    "kan stödja arbetet med skydd mot förvanskning enligt",
    "Om ett ändrat startkommando kan utsätta någon för fara, bedöm hur maskinen hanterar kommandot vid sitt gränssnitt mot BMS. Se bilaga III, särskilt punkterna 1.1.9 och 1.2.1.",
    "directed"
  ],
  [
    "iec62443",
    "en50742",
    "kan komplettera skyddet mot förvanskning enligt",
    "IEC 62443 kan stödja arbetet med att begränsa vem som får skicka kommandon från BMS. SS-EN 50742 omfattar maskinens gränssnitt mot ett externt BMS. Själva det externa systemet ligger utanför standardens omfattning.",
    "directed"
  ],
  [
    "iec62443",
    "maskinforordning",
    "kan stödja bedömningen av cyberrisker vid tillämpning av",
    "Bedöm vilka kommunikationsvägar som kan påverka maskinens styrning och vilka fysiska risker som kan uppstå om någon ändrar styrsignaler.",
    "directed"
  ],
  [
    "maskinforordning",
    "cra",
    "kan behöva bedömas tillsammans med",
    "Maskinreglerna och CRA har olika syften och tillämpningsområden. Kontrollera båda när en nätansluten produkt omfattas.",
    "symmetric"
  ],
  [
    "maskinforordning",
    "nis2",
    "kan behöva bedömas tillsammans med",
    "Maskinens säkerhet och verksamhetens cybersäkerhet är olika ansvar; de kan beröra samma styrsystem.",
    "symmetric"
  ],
  [
    "maskinforordning",
    "afs311",
    "behöver bedömas tillsammans med",
    "Produktansvar skiljer sig från arbetsgivarens ansvar för säker användning. Även en befintlig maskin behöver användas säkert.",
    "symmetric"
  ],
  [
    "iec60204",
    "electric",
    "behöver avgränsas mot",
    "Skilj maskinens elektriska utrustning från byggnadens installation och samordna kraven.",
    "symmetric"
  ],
  [
    "maskinforordning",
    "ai",
    "kan behöva bedömas tillsammans med",
    "AI-baserade ändringar i styrningen behöver bedömas utifrån faktisk säkerhetspåverkan och respektive regelverks tillämplighet.",
    "symmetric"
  ]
]);
window.FA.cases.push({
  "id": "styrbyte",
  "title": "Styrbyte i äldre ventilationsaggregat",
  "intro": "Ett befintligt aggregat får ny DUC och BMS-anslutning. Projektet ska efter den 20 januari 2027 ändra styrningen; det är ännu inte känt om säkerhetsfunktionerna påverkas.",
  "steps": [
    [
      "maskinforordning",
      "Fastställ maskinens gräns, tidigare dokumentation och vilka regler som gäller för ändringen."
    ],
    [
      "iso12100",
      "Jämför tidigare och planerad funktion; identifiera nya eller ökade risker."
    ],
    [
      "iso13849",
      "Utred om skyddsfunktioner påverkas och hur de ska valideras; IEC 62061 kan vara relevant."
    ],
    [
      "iec62443",
      "Bedöm risker från fjärråtkomst, skrivning och kommunikationsbortfall."
    ],
    [
      "afs311",
      "Säkerställ säker drift, service och återstart även om ändringen inte medför nytt tillverkaransvar."
    ],
    [
      "contract",
      "Samordna ansvar, dokumentation och riskbedömning före idrifttagning."
    ]
  ],
  "q": "Vad avgör om styrbytet medför nytt tillverkaransvar enligt maskinförordningen?",
  "answers": [
    [
      "Att DUC har bytts till ett annat fabrikat.",
      "Inte i sig. Det är ändringens art och säkerhetspåverkan enligt artikel 3.16 som ska bedömas."
    ],
    [
      "En bedömning av ändringen mot kriterierna för väsentlig ändring.",
      "Rätt. Utred nya eller ökade risker och om ytterligare åtgärder av de slag som anges i artikel 3.16 krävs. Om artikel 18 är tillämplig kan ansvar som tillverkare uppstå."
    ],
    [
      "Att samtliga nya komponenter är CE-märkta.",
      "Det räcker inte. Komponenternas CE-märkning fastställer inte säkerheten för hela maskinen efter ändringen."
    ]
  ]
});
// Kopplingar från befintliga kravområden.
for (const [id,related] of Object.entries({electric:['iec60204','maskinforordning'],iec62443:['maskinforordning'],cra:['maskinforordning'],nis2:['maskinforordning'],ai:['maskinforordning']})) window.FA.topics.find(t=>t.id===id).links.push(...related);

window.FA.topics.find(t=>t.id==='iso13849').links.push('iso14118');

// Pedagogiska visualiseringar; länkar till befintliga kravposter.
window.FA.visuals = {
  "perspectives": [
    [
      "system",
      "Grundvy",
      [
        "",
        "",
        ""
      ],
      [],
      "Grundvy utan kravmarkeringar."
    ],
    [
      "maskin",
      "Maskinsäkerhet",
      [
        "Kan ett fjärrkommando orsaka oväntad start?",
        "Kontrollera hur styrningen hanterar kommandon när en förregling är aktiv.",
        "Fysiska risker, skyddsanordningar och säkerhetskomponenter."
      ],
      [
        "maskindirektiv",
        "maskinforordning",
        "iso12100",
        "iso13849",
        "iec62061"
      ],
      "Maskinens systemgräns och säkerhetspåverkan avgör vilka delar som omfattas."
    ],
    [
      "cyber",
      "Cybersäkerhet",
      [
        "Åtkomstkontroll, loggning och behörigheter.",
        "Segmentering, systemintegritet och styrbefogenheter.",
        "Komponentsäkerhet och skyddad kommunikation."
      ],
      [
        "nis2",
        "cra",
        "iec62443",
        "iso27001"
      ],
      "Verksamhets- och produktansvar bedöms separat."
    ],
    [
      "energi",
      "Energiprestanda",
      [
        "Energiuppföljning och avvikelseanalys.",
        "Optimering, återvinning och behovsstyrning.",
        "Mätning och energieffektiva komponenter."
      ],
      [
        "epbd",
        "iso52120",
        "iso50001"
      ],
      "Energifunktioner behöver samordnas med klimat och säkerhet."
    ],
    [
      "inter",
      "Interoperabilitet",
      [
        "Gemensam informationsstruktur och övervakning.",
        "Standardiserade kommunikationsgränssnitt.",
        "Integrering av utrustning från olika fabrikat."
      ],
      [
        "epbd",
        "bacnet",
        "opcua",
        "mqtt"
      ],
      "Val av protokoll och informationsmodell utgår från systemets funktions- och kompatibilitetskrav."
    ],
    [
      "brand",
      "Brandskydd",
      [
        "Övervakning och presentation av brandrelaterad status.",
        "Samordning enligt projekterad brandfunktionsmatris.",
        "Berörda spjäll, fläktar och återkoppling."
      ],
      [
        "bfs",
        "brand"
      ],
      "Brandskyddsprojekteringen avgör vilka funktioner som krävs."
    ],
    [
      "klimat",
      "Inomhusmiljö",
      [
        "Uppföljning av klimat och avvikelser.",
        "Temperatur-, tryck- och flödesreglering.",
        "Givare, ventilation och fysisk miljö."
      ],
      [
        "bfs",
        "afs"
      ],
      "Verksamhetens behov och tillämpliga krav avgör gränsvärden."
    ],
    [
      "kontinuitet",
      "Kontinuitet",
      [
        "Återställning och reservrutiner.",
        "Lokal funktion vid server- och nätverksbortfall.",
        "Robust utrustning och relevanta reservfunktioner."
      ],
      [
        "cer",
        "nis2",
        "iec62443"
      ],
      "Kritikalitet och konsekvens styr behovet av reservfunktioner."
    ],
    [
      "ai",
      "Artificiell intelligens",
      [
        "Analys, rekommendationer och beslutsstöd.",
        "Kontrollerad påverkan på reglering.",
        "Mätdata och fysisk konsekvens av AI-beslut."
      ],
      [
        "ai",
        "iec62443",
        "maskinforordning"
      ],
      "Avsedd användning och faktisk säkerhetspåverkan ligger till grund för riskklassificeringen."
    ]
  ],
  "life": [
    [
      "Behovsanalys",
      "Vilka funktioner, risker och verksamhetsbehov ska styra projektet?",
      "Dokumentera systemgräns, kritikalitet och tillämplighet.",
      [
        "bfs",
        "epbd",
        "nis2",
        "iso12100"
      ],
      "behov"
    ],
    [
      "Projektering",
      "Hur uppfylls kraven i systemdesignen?",
      "Funktionsbeskrivning, riskbedömning, gränssnitt och verifieringsplan.",
      [
        "iso52120",
        "bacnet",
        "opcua",
        "iec62443",
        "iso13849"
      ],
      "projektering"
    ],
    [
      "Upphandling",
      "Vad ska avtalas och hur ska leveransen bedömas?",
      "Kravspecifikation, gränsdragning, acceptanskriterier.",
      [
        "contract",
        "cra",
        "iec62443"
      ],
      "upphandling"
    ],
    [
      "Installation",
      "Hur genomförs installationen säkert?",
      "Egenkontroller, produktdokumentation och ändringshantering.",
      [
        "electric",
        "iec60204",
        "maskindirektiv",
        "maskinforordning"
      ],
      "installation"
    ],
    [
      "Driftsättning",
      "Är helheten verifierad före drift?",
      "Integrationsprov, funktionsprov och relevant säkerhetsvalidering.",
      [
        "contract",
        "brand",
        "iso13849",
        "iec62061"
      ],
      "driftsattning"
    ],
    [
      "Förvaltning",
      "Hur upprätthålls funktion och säkerhet?",
      "Energiuppföljning, incidentrutiner, underhåll och återställningsprov.",
      [
        "iso50001",
        "afs311",
        "nis2",
        "cer"
      ],
      "forvaltning"
    ],
    [
      "Ombyggnad",
      "Vad förändras och vilka risker tillkommer?",
      "Före/efter-bedömning, ansvar, verifiering och uppdaterad dokumentation.",
      [
        "maskinforordning",
        "iso12100",
        "iec62443",
        "contract"
      ],
      "ombyggnad"
    ],
    [
      "Avveckling",
      "Hur avslutas drift och informationshantering kontrollerat?",
      "Avvecklingsplan, behörighetsavslut, gallring och säker hantering.",
      [
        "gdpr",
        "iso27001",
        "electric"
      ],
      "avveckling"
    ]
  ],
  "roles": [
    [
      "Fastighetsägare / beställare",
      "Fastställer verksamhetsbehov, tekniska krav och långsiktiga mål. Beslutar om vägval, ambitionsnivå och förutsättningar för förvaltning.",
      "Projektörer, entreprenörer, systemintegratör, drift och förvaltning samt IT/OT.",
      "Kravspecifikation, tekniska anvisningar, gränsdragning och acceptanskriterier.",
      [
        "contract",
        "epbd",
        "nis2",
        "cer"
      ],
      "bestallare"
    ],
    [
      "Projektör",
      "Omsätter behov, krav och risker till genomförbara och verifierbara tekniska lösningar. Samordnar funktioner, systemgränser och gränssnitt.",
      "Beställare, övriga projektörer, entreprenörer, systemintegratör och specialister.",
      "Systembeskrivning, driftkort, ritningar, riskanalys och provningsunderlag.",
      [
        "bfs",
        "iso52120",
        "iso12100",
        "iec62443"
      ],
      "projektor"
    ],
    [
      "Entreprenör",
      "Realiserar, kontrollerar och dokumenterar den avtalade leveransen, exempelvis genom installation, programmering och driftsättning. Projekterar när det ingår i uppdraget.",
      "Beställare, projektörer, andra entreprenörer och systemintegratör.",
      "Programkod enligt avtal, egenkontroller, provningsresultat och relationshandlingar.",
      [
        "contract",
        "electric",
        "maskinforordning"
      ],
      "entreprenor"
    ],
    [
      "Systemintegratör",
      "Stödjer, samordnar, genomför och verifierar integration av tekniska system enligt uppdrag. Bidrar till kompatibilitet, enhetlig informationsstruktur och avtalad funktion.",
      "Beställare, projektörer, entreprenörer, IT/OT samt drift och förvaltning.",
      "Integrationsunderlag, objektlistor, systemdokumentation, dokumenterade behörigheter och integrationsprov.",
      [
        "bacnet",
        "opcua",
        "mqtt",
        "iec62443"
      ],
      "systemintegrator"
    ],
    [
      "Drift och förvaltning",
      "Upprätthåller systemens funktion och förvaltningsbarhet över tid. Följer upp drift, energi, risker, dokumentation, underhåll och förändringsbehov.",
      "Fastighetsägare, systemintegratör, IT/OT och serviceorganisationer.",
      "Driftinstruktioner, underhållsplaner, systemdokumentation, avvikelsehantering och återställningsplaner.",
      [
        "iso50001",
        "afs311",
        "cer"
      ],
      "drift"
    ],
    [
      "Produkttillverkare",
      "Tillhandahåller produkter med definierade funktioner, egenskaper och gränssnitt. Ansvarar för tillämpliga produktkrav i sin roll och tillhandahåller dokumentation och produktstöd.",
      "Projektörer, entreprenörer, systemintegratör och beställare.",
      "Produktuppgifter, kommunikationsspecifikationer, instruktioner och relevant överensstämmelsedokumentation.",
      [
        "cra",
        "maskindirektiv",
        "maskinforordning"
      ],
      "tillverkare"
    ],
    [
      "IT/OT-funktion",
      "Stödjer teknisk infrastruktur, nätverkskommunikation, åtkomsthantering och cybersäkerhet. Samverkar kring riskhantering, förändringar och incidentberedskap.",
      "Beställare, verksamhetsansvariga, entreprenörer, systemintegratör samt drift och förvaltning.",
      "Nätverks- och säkerhetsarkitektur, åtkomstpolicy, tekniska förutsättningar och verifiering.",
      [
        "nis2",
        "iso27001",
        "iec62443"
      ],
      "it-ot"
    ]
  ],
  "map": [
    [
      "Energi och klimat",
      [
        "epbd",
        "bfs",
        "afs"
      ],
      [
        "iso52120",
        "iso50001"
      ],
      "Energifunktioner ska samordnas med inomhusmiljön.",
      "energi"
    ],
    [
      "Maskin- och personsäkerhet",
      [
        "maskindirektiv",
        "maskinforordning",
        "afs311",
        "brand"
      ],
      [
        "iso12100",
        "iso13849",
        "iec62061",
        "iec60204",
        "iso14118",
        "en50742"
      ],
      "Riskbedömning avgör behovet av säkerhetsfunktioner och verifiering.",
      "maskin"
    ],
    [
      "Cybersäkerhet",
      [
        "nis2",
        "cra",
        "gdpr"
      ],
      [
        "iec62443",
        "iso27001"
      ],
      "Produkt, verksamhet och informationsbehandling har olika ansvar.",
      "cyber"
    ],
    [
      "Interoperabilitet",
      [
        "epbd"
      ],
      [
        "bacnet",
        "opcua",
        "mqtt"
      ],
      "Protokollen är möjliga teknikval; jämför funktionskrav.",
      "interoperabilitet"
    ],
    [
      "AI och kontinuitet",
      [
        "ai",
        "cer",
        "nis2",
        "maskinsakerhet"
      ],
      [
        "iec62443",
        "iso27001",
        "en50742"
      ],
      "Bedöm AI-systemets avsedda användning, åtkomst till styrfunktioner och påverkan på verksamhetens kontinuitet. Om AI kan påverka en maskins säkra drift, bedöm även vilka säkerhetsfunktioner som berörs och hur maskinens gränssnitt skyddas mot förvanskning.",
      "ai"
    ]
  ],
  "dependencies": [
    [
      "Allt fungerar som det ska",
      [
        "Givaren mäter 19 °C i rummet",
        "Styrningen jämför med målet på 21 °C",
        "Värmeventilen öppnar mer",
        "Temperaturen stiger mot 21 °C"
      ],
      "När rummet närmar sig 21 °C minskar styrningen värmetillförseln.",
      [
        "afs",
        "iso52120"
      ],
      "normal"
    ],
    [
      "Givaren visar fel temperatur",
      [
        "Det är 19 °C i rummet, men givaren visar 23 °C",
        "Styrningen tolkar det som att rummet är för varmt",
        "Värmeventilen stänger",
        "Rummet kan bli ännu kallare"
      ],
      "Jämför givarens värde med en oberoende mätning innan du ändrar inställningarna.",
      [
        "afs",
        "iso52120",
        "iso12100"
      ],
      "matfel"
    ],
    [
      "Kontakten bryts",
      [
        "Kontakten med det överordnade systemet (BMS) bryts",
        "Driftpersonalen ser inga nya mätvärden i BMS",
        "Den lokala styrningen får fortfarande värden från givaren",
        "I det här exemplet kan rummet ändå hållas vid 21 °C"
      ],
      "Det förutsätter att värmen kan styras lokalt. Kontrollera vilka funktioner som behöver kontakt med BMS.",
      [
        "cer",
        "iec62443",
        "contract"
      ],
      "kommunikationsbortfall"
    ],
    [
      "Styrningen reagerar fel",
      [
        "Givaren mäter rätt: det är 19 °C i rummet",
        "Ett fel i styrprogrammet gör att värmen minskar i stället för att öka",
        "Värmeventilen stänger",
        "Rummet kan bli ännu kallare"
      ],
      "Resultatet liknar ett givarfel, men här är mätvärdet rätt. Kontrollera hur styrningen reagerar på värden över och under 21 °C.",
      [
        "iec62443",
        "maskinforordning",
        "ai"
      ],
      "styrfel"
    ]
  ]
};

// Verksamhetsbehov och beställarens egna krav.
window.FA.topics.push({
  "id": "bestallarkrav",
  "name": "Verksamhets- och beställarkrav",
  "title": "Från verksamhetsbehov till verifierbara leveranskrav",
  "type": "Organisations- och avtalskrav",
  "area": "Genomförande",
  "target": "Projektet",
  "why": "Anpassa fastighetsautomation till verksamheten, fastighetsbeståndet och långsiktig förvaltning, utöver samhällets tillämpliga minimikrav.",
  "what": "Verksamhetskrav beskriver vilken funktion som behövs, exempelvis driftsäkerhet, inomhusmiljö och kontinuitet i skolor, vårdlokaler eller andra offentliga byggnader. Beställarkrav preciserar leverans och förvaltning, exempelvis tekniska anvisningar, märkning, integration, larm, trendloggning, behörigheter och dokumentation.",
  "who": "Verksamhetsansvariga, fastighetsägare, beställare, drift och IT/OT identifierar behov; projektörer och leverantörer omsätter relevanta krav i projektering och kontrakterad leverans.",
  "status": "Internt styrande / avtalskrav",
  "applies": "Interna styrdokument gäller enligt organisationens beslut och omfattning. För externa leverantörer blir beställarens egna krav bindande enligt upphandlings- och kontraktshandlingarna. De är inte generella lagkrav och ersätter inte tillämplig lagstiftning.",
  "alternatives": "Utgå från verifierbara funktionsbehov och motivera detaljkrav. Vid offentlig upphandling behöver krav vara proportionerliga; när tekniska specifikationer hänvisar till standarder enligt LOU ska hänvisningen följas av ”eller likvärdigt”. Bedöm likvärdighet mot de faktiska funktions- och kompatibilitetskraven.",
  "practice": "En kommun kan ange i sina tekniska anvisningar att varje ventilationslarm ska visa byggnad, aggregat och berörda rum på samma sätt oavsett entreprenör, fabrikat och installationsår. Om rummen saknas kan det ta längre tid att nå rätt verksamhet. Jämför avvikelsen med avtalade krav och bedöm följderna för driften.",
  "verify": "Spåra varje krav till behov, risk eller styrdokument, ange ansvar och acceptanskriterier och verifiera genom dokumentgranskning, integrationstest, funktionsprov och överlämning.",
  "links": [
    "contract",
    "bfs",
    "epbd",
    "cer",
    "iec62443",
    "bacnet",
    "opcua",
    "mqtt"
  ],
  "alternativeIds": [],
  "source": "https://www.upphandlingsmyndigheten.se/inkopsprocessen/genomfor-upphandlingen/krav-pa-foremalet-for-upphandlingen"
});
window.FA.relations.push(...[
  [
    "bestallarkrav",
    "contract",
    "kan föras in i avtal som bygger på",
    "Interna anvisningar behöver omsättas i tydliga kontraktskrav, ansvar och acceptanskriterier för den externa leveransen.",
    "directed"
  ],
  [
    "bestallarkrav",
    "bfs",
    "kan komplettera tillämpliga krav i",
    "Beställaren kan precisera eller höja ambitionsnivån för byggnadens funktion, men inte ersätta tillämpliga bindande krav.",
    "directed"
  ],
  [
    "bestallarkrav",
    "cer",
    "kan konkretisera mål för motståndskraft i",
    "Verksamhetens kritikalitet och avbrottstolerans kan omsättas i krav på lokal drift, reservfunktioner och återställning.",
    "directed"
  ],
  [
    "iec62443",
    "bestallarkrav",
    "kan ge stöd vid utformning av",
    "Organisationens säkerhetskrav kan omsättas i riskbaserade zoner, åtkomstkontroll och verifiering.",
    "directed"
  ],
  [
    "bestallarkrav",
    "bacnet",
    "kan motivera en utvärdering av",
    "Integrationens funktionsbehov, befintlig miljö och tillämpliga upphandlingsregler styr val och bedömning av kommunikationslösning.",
    "directed"
  ]
]);
for (const id of ['contract','bfs','cer','iec62443','bacnet','opcua','mqtt']) window.FA.topics.find(t=>t.id===id).links.push('bestallarkrav');
window.FA.visuals.perspectives.push(["bestallare","Verksamhets- och beställarkrav",["Larmhantering, historik, integration och behörigheter.","Lokal drift, funktionskrav, programmering och återställning.","Märkning, mätkvalitet, komponentkrav och underhåll."],["bestallarkrav","contract"],"Exempel på projektspecifika krav; omfattningen styrs av behov, risker och kontrakt."]);
window.FA.visuals.map.push(["Verksamhets- och beställarkrav",["bestallarkrav","contract","bfs"],["iso52120","bacnet","opcua","mqtt","iec62443"],"Verksamhetens behov och beställarens anvisningar omsätts i funktionskrav, teknikval och verifiering utan att åsidosätta tillämpliga lagkrav.","bestallarkrav"]);
for (const i of [0,1,2,4,5]) window.FA.visuals.life[i][3].push('bestallarkrav');
for (const i of [0,1,3,4]) window.FA.visuals.roles[i][4].push('bestallarkrav');

// Offentlig upphandling reglerar anskaffningen, inte systemets tekniska nivåer.
window.FA.topics.push({
  "id": "lou",
  "name": "LOU – Offentlig upphandling",
  "title": "Kravställning, konkurrens och likvärdighet",
  "type": "Lag",
  "area": "Genomförande",
  "target": "Upphandlande organisation",
  "why": "Säkerställa att offentliga inköp genomförs på sakliga, öppna och konkurrensneutrala villkor.",
  "what": "Lag (2016:1145) om offentlig upphandling reglerar hur anskaffning genomförs, inte hur ett automationssystem ska konstrueras. I 4 kap. 1 § anges principerna om likabehandling, icke-diskriminering, öppenhet, proportionalitet och ömsesidigt erkännande. I 9 kap. 3–8 §§ finns regler om funktions- och prestandakrav, standardhänvisningar, begränsningar för fabrikatshänvisningar och likvärdiga lösningar.",
  "who": "Upphandlande myndigheter, exempelvis kommuner och regioner, inom lagens tillämpningsområde. Beställare, projektörer och upphandlare behöver samverka kring krav och utvärdering.",
  "status": "Bindande när tillämpligt",
  "applies": "Vid anskaffning som omfattas av LOU. Kontrollera upphandlingens art, värde och tillämpligt kapitel; LUF eller andra regler kan gälla i vissa verksamheter. De detaljerade reglerna i 9 kap. ska bedömas utifrån upphandlingens tillämpliga regelverk.",
  "alternatives": "Funktions- och prestandakrav kan kombineras med standardhänvisningar. Hänvisningar enligt 9 kap. 4 § ska medge likvärdighet. Fabrikatshänvisningar som gynnar eller missgynnar leverantörer är begränsade enligt 9 kap. 6 §. Bedöm alternativa lösningar utifrån hur de uppfyller kraven.",
  "practice": "Vid utökning av ett befintligt överordnat system: dokumentera nödvändig kompatibilitet, larm, historik, skrivfunktioner, informationssäkerhet, livscykelkostnad och förvaltningsbehov. Undersök alternativa lösningar och motivera eventuella begränsningar. Befintlig teknik innebär inte i sig att ett visst fabrikat får krävas.",
  "verify": "Dokumentera behov, marknadsanalys, proportionalitetsbedömning, tekniska specifikationer och hur likvärdighet och kravuppfyllelse ska visas. Bedöm anbud enligt angivna villkor och följ upp kontrakterade funktioner genom provning. Samråd med upphandlingskompetens i det enskilda fallet.",
  "links": [
    "bestallarkrav",
    "contract",
    "bacnet",
    "opcua",
    "mqtt"
  ],
  "alternativeIds": [],
  "source": "https://www.riksdagen.se/sv/dokument-och-lagar/dokument/svensk-forfattningssamling/lag-20161145-om-offentlig-upphandling_sfs-2016-1145/"
});
window.FA.relations.push(...[
  [
    "lou",
    "bestallarkrav",
    "styr hur upphandlande organisationer får ställa krav utifrån",
    "Verksamhetsbehov och tekniska anvisningar omsätts i proportionerliga, tydliga och sakligt motiverade upphandlingskrav.",
    "directed"
  ],
  [
    "lou",
    "contract",
    "reglerar upphandlingar där parterna kan använda",
    "LOU styr upphandlingen; entreprenadavtalet reglerar den avtalade leveransen. Krav och verifiering behöver framgå av upphandlings- och kontraktshandlingarna.",
    "directed"
  ],
  [
    "lou",
    "bacnet",
    "styr hur upphandlingskrav får hänvisa till",
    "En hänvisning till BACnet-standard enligt 9 kap. 4 § måste medge likvärdighet. Bedöm kompatibilitet och funktion i den aktuella miljön.",
    "directed"
  ],
  [
    "lou",
    "opcua",
    "styr hur upphandlingskrav får hänvisa till",
    "OPC UA kan utvärderas mot angivna krav på funktion, kompatibilitet och säkerhet.",
    "directed"
  ],
  [
    "lou",
    "mqtt",
    "styr hur upphandlingskrav får hänvisa till",
    "MQTT med lämpliga kompletterande funktioner kan utvärderas mot angivna krav på datautbyte, larm, historik och styrning.",
    "directed"
  ]
]);
window.FA.cases.push({
  "id": "offentlig-upphandling",
  "title": "Upphandling till befintligt överordnat system",
  "intro": "En kommun ska ansluta nya DUC/PLC till sitt befintliga BMS. Det stöder BACnet. Beställaren vill behålla enhetlig larmhantering, historik, lokal drift och säker åtkomst utan onödig leverantörsinlåsning.",
  "steps": [
    [
      "bestallarkrav",
      "Identifiera funktioner, befintliga gränssnitt, risker och förvaltningsbehov."
    ],
    [
      "lou",
      "Undersök marknaden och bedöm varför eventuella protokoll- eller kompatibilitetskrav behövs och är proportionerliga."
    ],
    [
      ["bacnet", "opcua", "mqtt"],
      "Jämför direkt integration och relevanta alternativa lösningar, även andra tekniker eller kombinationer. Bedöm objekt, larm, trender, skrivfunktioner, eventuella gateways, driftsäkerhet, säkerhet, rådighet och kostnader mot samma behov.",
      "Utvärdera kommunikationsalternativ"
    ],
    [
      "contract",
      "Ange i upphandlingsdokumenten hur krav och likvärdighet ska visas och hur leveransen senare ska provas."
    ]
  ],
  "q": "Hur bör beställaren hantera kompatibilitetskravet?",
  "answers": [
    [
      "Kräva samma fabrikat enbart för att det redan används.",
      "Inte tillräckligt. Utred objektiva behov och om kompatibilitet kan uppnås utan sådan begränsning."
    ],
    [
      "Acceptera alla standardiserade protokoll utan ytterligare bedömning.",
      "Inte tillräckligt. De är inte automatiskt likvärdiga vad gäller funktion, integration, säkerhet eller kostnad."
    ],
    [
      "Motivera och beskriva kompatibilitet och funktion, samt bedöma likvärdighet enligt tillämpliga regler.",
      "Rätt. Kraven ska vara tydliga och proportionerliga; alternativ behöver bedömas mot kraven. En befintlig miljö kan motivera kompatibilitetskrav, men inte automatiskt ett visst fabrikat."
    ]
  ]
});
for (const id of ['bestallarkrav','contract','bacnet','opcua','mqtt']) window.FA.topics.find(t=>t.id===id).links.push('lou');
window.FA.visuals.map.find(x=>x[0]==='Verksamhets- och beställarkrav')[1].push('lou');
for (const phase of ['Behovsanalys','Projektering','Upphandling']) window.FA.visuals.life.find(x=>x[0]===phase)[3].push('lou');
for (const role of ['Fastighetsägare / beställare','Projektör']) window.FA.visuals.roles.find(x=>x[0]===role)[4].push('lou');

// Gränssnitt: endast information relevant för fastighetsautomation.
window.FA.visuals.interfaces = [
  [
    "Ventilation",
    "Reglering av luftflöde, tryck, temperatur och återvinning.",
    "Börvärden och driftkommandon där funktionerna ingår i FA; mätvärden, driftstatus och fel.",
    "Ventilationsprojekteringen anger funktion och flöden; FA omsätter och verifierar tilldelade styrfunktioner.",
    "Prova reglering, mätvärden, driftlägen och avvikande förhållanden mot projekterade värden.",
    [
      "afs",
      "bfs",
      "iso52120",
      "epbd"
    ],
    "ventilation"
  ],
  [
    "Värme och sanitet",
    "Värmereglering, tappvarmvatten och VVC där övervakning eller reglering ingår.",
    "Temperaturer, flöden, ventillägen, pumpstatus och larm.",
    "VS-projekteringen anger hydraulik, hygien och skydd; FA hanterar tilldelad reglering och övervakning.",
    "Prova temperaturhållning, pump- och ventilfunktion samt larm mot projekterade gränser.",
    [
      "bfs",
      "iso52120",
      "iso50001",
      "bestallarkrav"
    ],
    "vs"
  ],
  [
    "Kyla",
    "Samordning av kylproduktion, distribution och behovsstyrning.",
    "Börvärden, driftfrigivning och kapacitetsbehov enligt avtalat gränssnitt; mätvärden, driftstatus och larm.",
    "Kylutrustningens interna skydd och reglering hör till dess systemgräns; FA samordnar tilldelade funktioner.",
    "Prova kylbehov, gränssnitt, driftlägen och avbrott enligt funktionsbeskrivningen.",
    [
      "bfs",
      "iso52120",
      "maskinforordning",
      "contract"
    ],
    "kyla"
  ],
  [
    "Elkraft och reservkraft",
    "Energi- och effektuppföljning samt samordning vid kraftbortfall.",
    "Mätvärden, brytar- och kraftstatus, summalarm; laststyrning endast där den projekterats.",
    "Elkraftsystemets skydd och omkopplingsfunktioner projekteras inom eldisciplinen; FA hanterar avtalad övervakning och samordning.",
    "Prova mätvärden, status, signalbortfall och projekterade funktioner vid reservdrift.",
    [
      "electric",
      "iso50001",
      "cer",
      "contract"
    ],
    "elkraft"
  ],
  [
    "Belysning",
    "Samordning av närvaro-, dagsljus- och tidstyrning där det ingår i FA.",
    "Närvaro, ljusnivå, driftstatus och styrkommandon enligt gränssnittet.",
    "Belysningsprojekteringen anger ljus- och säkerhetsfunktioner; FA integrerar avsedda funktioner.",
    "Prova styrning, återkoppling och samverkan med övriga funktioner.",
    [
      "epbd",
      "iso52120",
      "afs",
      "electric"
    ],
    "belysning"
  ],
  [
    "Brandskydd",
    "Samordning med byggnadens projekterade brandfunktioner.",
    "Exempel: signal från brandlarmscentral för aggregatstopp och summalarm från sprinkler; återkoppling där den föreskrivs i projekteringen.",
    "Brandlarm och sprinkler har egna funktioner. FA ansvarar för tilldelad signalhantering och styrning; brandskyddsprojekteringen fastställer hela funktionskedjan och säkerhetskraven.",
    "Samordnad provning av signalväg, avsedd åtgärd, återkoppling, fel och återställning enligt brandfunktionsmatrisen.",
    [
      "brand",
      "bfs",
      "afs",
      "contract"
    ],
    "brand"
  ],
  [
    "Övriga tekniska system",
    "Informationsutbyte med exempelvis hissar, passersystem och medicinska gaser.",
    "Avtalade larm, status och eventuella samordnade funktioner.",
    "Respektive system hanterar sina interna funktioner och skydd; FA hanterar tilldelade gränssnitt.",
    "Prova avtalade signaler, betydelse, felhantering och ansvar vid avvikelse.",
    [
      "bestallarkrav",
      "contract",
      "cer"
    ],
    "ovrigt"
  ],
  [
    "IT och OT",
    "Kommunikation, tillgänglighet och säker integration.",
    "Nätverksanslutning, behörigheter, loggning, tidsynkronisering och status enligt avtalade gränssnitt.",
    "Samordna informationssäkerhet, nätverksansvar och FA:s styrfunktioner; fördela ansvar efter systemgräns och avtal.",
    "Prova kommunikation, behörigheter, nätbortfall och återställning enligt riskbedömning.",
    [
      "iec62443",
      "nis2",
      "iso27001",
      "contract"
    ],
    "it-ot"
  ]
];
Object.assign(window.FA.topics.find(t=>t.id==='afs'),{title:'Inomhusmiljö och arbetsplatsens säkerhet',what:'Krav på ventilation och klimat i tillämpliga lokaler. AFS 2023:12 omfattar även utrymning, larm och brandskydd. Miljöbalken och allmänna råd kan aktualiseras vid hälsoskydd.',practice:'Behovsstyrning behöver respektera projekterade luftflöden, luftkvalitet och tryckförhållanden. Beakta tilldelade funktioner för larm och säker utrymning enligt arbetsplatsens risker och projektering.'});
window.FA.topics.find(t=>t.id==='afs').links.push('brand');
Object.assign(window.FA.topics.find(t=>t.id==='brand'),{
what:'LSO och tillämpliga byggregler anger brandskyddsansvar och krav på byggnadens funktion. Vid hantering av brandfarliga varor kan LBE (2010:1011) och föreskrifter om gaser (MSBFS 2020:1) eller vätskor (MSBFS 2023:2) påverka FA:s tilldelade ventilations- och övervakningsfunktioner.',
practice:'Brandlarm och sprinkler kan ha egna system. FA hanterar projekterade gränssnitt, exempelvis en signal från brandlarmscentral till ventilationsstyrningen för aggregatstopp, eller summalarm från sprinkler. SBF 110 och SBF 120 är referenser för respektive angränsande system. Brandskyddsprojekteringen avgör signalvägar, säkerhetskrav, prioritet och ansvar.',
verify:'Samordnad funktionsprovning av tilldelade signalvägar, åtgärder, återkoppling, fel och återställning enligt brandfunktionsmatrisen. Skyddsfunktioner ska verifieras i sin avsedda helhet.',
references:[["Boverket – BFS 2024:7","https://rinfo.boverket.se/BFS2024-7/pdf/BFS2024-7.pdf"],["LBE (2010:1011)","https://rkrattsbaser.gov.se/sfst?bet=2010%3A1011"],["MSBFS 2020:1","https://www.mcf.se/sv/regler/gallande-regler/msbfs-202012/"],["MSBFS 2023:2","https://www.mcf.se/sv/regler/gallande-regler/msbfs-20232/"],["Brandskyddsföreningen – SBF 110 och SBF 120","https://www.brandskyddsforeningen.se/normer-och-regelverk/enorm/regelverk-anvisningar-normer/"]]
});
window.FA.topics.find(t=>t.id==='brand').links.push('afs');
window.FA.relations.push(['afs','brand','behöver samordnas med','Arbetsplatsens krav på utrymning och larm samordnas med projekterade brandskyddsfunktioner och tilldelade gränssnitt.', 'symmetric']);
// Första paret ger frågans huvudexempel. Övriga par visas på begäran.
window.FA.relationQuestions=[
 ['Hur sparar vi energi utan att försämra luften?',
  'Att minska ventilationen kan spara energi. Kontrollera samtidigt att luftkvaliteten är tillräcklig när lokalerna används.',
  ['afs.iso52120','epbd.iso52120','iso50001.iso52120','bacs.iso52120']],
 ['Hur blir verksamhetens behov en del av avtalet?',
  'Beskriv vad systemet ska göra, vem som ansvarar för leveransen och hur ni ska kontrollera att resultatet motsvarar det ni beställt.',
  ['bestallarkrav.contract','bestallarkrav.bfs','ama.bestallarkrav','ama.contract','bacs.contract','bacnet.contract','ama.bacnet']],
 ['Hur ställer vi krav på teknik i en offentlig upphandling?',
  'Utgå från verksamhetens behov. Beskriv till exempel vilka larm som ska överföras och hur ni ska bedöma om en lösning uppfyller kraven.',
  ['bestallarkrav.lou','contract.lou','bacnet.lou','lou.opcua','lou.mqtt']],
 ['Hur vet vi om två system kan samarbeta?',
  'Jämför vad systemen kan göra med informationen de utbyter. Kan driftpersonalen till exempel både se och kvittera larm i det överordnade systemet?',
  ['bacnet.opcua','bacnet.mqtt','bacnet.bestallarkrav','bacnet.epbd','epbd.opcua','epbd.mqtt']],
 ['Räcker det att följa en standard för cybersäkerhet?',
  'Nej. En standard kan hjälpa er att välja skyddsåtgärder. Ni behöver också bedöma vilka lagkrav som gäller för verksamheten och kontrollera hur ni uppfyller dem.',
  ['iec62443.nis2','iec62443.iso27001','iso27002.iso27005','iec62443-3-2.iso27005','iso27001.nis2','cra.iec62443','bacnet.iec62443','bestallarkrav.iec62443']],
 ['Vad behöver fungera även vid ett avbrott?',
  'Bedöm hur länge verksamheten klarar sig utan exempelvis ventilation. Det hjälper er att avgöra vad som behöver fungera lokalt och hur snabbt driften måste kunna återställas.',
  ['bestallarkrav.cer','ai.cer','cer.nis2']],
 ['Vad ska ventilationen göra vid brand?',
  'Det beror på hur byggnadens brandskydd är utformat. Kontrollera vilka signaler styrsystemet ska ta emot och hur fläktar och spjäll ska reagera.',
  ['bfs.brand','afs.brand']],
 ['Hur kan en ändring i styrsystemet påverka maskinsäkerheten?',
  'Ett ändrat styrkommando kan påverka hur en maskin startar eller stannar. Bedöm därför både vem som kan ändra styrningen och hur ändringen påverkar säkerheten.',
  ['iec62443.maskinsakerhet','electric.maskinsakerhet','electric.iec60204','maskindirektiv.maskinforordning','iso12100.maskinforordning','iec62061.iso13849','en50742.maskinforordning','en50742.iec62443','iec62443.maskinforordning','cra.maskinforordning','maskinforordning.nis2','afs311.maskinforordning','ai.maskinforordning']]
];
const brandView=window.FA.visuals.perspectives.find(p=>p[0]==='brand');
brandView[2]=['Presentation av tilldelade larm och status från angränsande system.','Projekterade styrsignaler, prioritering och återkoppling enligt brandfunktionsmatris.','Berörda aggregat, spjäll och signalgränssnitt.'];
brandView[3].push('afs');brandView[4]='Brandlarm och sprinkler kan ha egna system. FA:s gränssnitt och säkerhetsfunktioner fastställs i brandskyddsprojekteringen.';

// Livscykel och teknisk rådighet – teknikneutrala exempel.
window.FA.visuals.ownership = {
  "intro": "Fastighetsautomation kan omfatta direkt styrning och reglering av tekniska installationer, integration av system med egen styrutrustning eller en kombination. Systemgräns och rådighet bestäms av funktion, risk, tillämpliga krav och avtal.",
  "distinction": "Varken en separat DUC eller en inbyggd regulator avgör vem som får ändra programmet. Interoperabilitet möjliggör informationsutbyte. Teknisk rådighet beskriver beställarens faktiska och avtalade möjlighet att förvalta, ändra och ersätta systemets delar under livslängden. Ägande, nyttjanderätt, åtkomst och teknisk ändringsmöjlighet behöver bedömas var för sig.",
  "models": [
    {
      "title": "Styrning i beställarens automationssystem",
      "layers": [
        "BMS – övervakning och samordning",
        "DUC / PLC – tilldelad applikationslogik",
        "Lokal eller distribuerad I/O – givare och ställdon"
      ],
      "note": "Exempel: ett ventilationsaggregats styrning byggs i beställarens automationsmiljö. Rådighet förutsätter avtalade rättigheter, redigerbara program, dokumentation, verktyg och kompetens."
    },
    {
      "title": "Utrustning med inbyggd styrning",
      "layers": [
        "BMS – övervakning och samordning",
        "Avtalat informationsgränssnitt",
        "Separat styrsystem – egen applikationslogik och I/O"
      ],
      "note": "Exempel: ett aggregat levereras med inbyggd styrning. Omfattningen av tillgång till program, dokumentation och ändringsrätt avgörs av produkt och avtal."
    }
  ],
  "dimensions": [
    [
      "Program och dokumentation",
      "Redigerbara projektfiler, versionshistorik, funktionsbeskrivningar och rätt att använda och ändra dem; avtalad tillgång även vid leverantörsbyte."
    ],
    [
      "Verktyg och licenser",
      "Tillgång till programmeringsmiljö, nödvändiga licenser, behörigheter, kompatibla versioner och fungerande återställning."
    ],
    [
      "Modularitet och utbytbarhet",
      "Definierade signal- och kommunikationsgränssnitt, reservdelar, ersättningsprodukter och möjlighet att byta delsystem utan onödigt utbyte av fungerande delar."
    ],
    [
      "Robusthet och kontinuitet",
      "Riskbaserad lokal drift, avbrottstolerans, reservdelshållning, backup och återställningsprov; planera även för bortfall av leverantör eller support."
    ],
    [
      "Förändringsbarhet",
      "Bedöm nya externa regelkrav och interna verksamhetsbehov; dokumentera, riskbedöm, prova och versionshantera ändringar inklusive säkerhetsfunktioner."
    ],
    [
      "Livscykelkostnad",
      "Jämför investering, energi, licenser, service, reservdelar, migration, avbrott och avveckling över samma analysperiod."
    ]
  ],
  "example": {
    "title": "Ventilationsaggregat med olika livslängder",
    "intro": "Stomme, värmeväxlare, fläktar, givare, DUC/PLC och digitala plattformar kan behöva underhållas eller bytas vid olika tidpunkter. Fysisk livslängd, reservdelstillgång och supportperiod är skilda förutsättningar.",
    "steps": [
      [
        "Utgångsläge",
        "Mekanik, fältutrustning och styrsystem fungerar."
      ],
      [
        "Ändrade krav",
        "Anpassa exempelvis reglering, larm eller energiuppföljning där ändringsrätt, teknik och säkerhet medger det."
      ],
      [
        "Styrsystem når slutet av stödperioden",
        "Bedöm reservdelar, kompatibilitet, säkerhetsuppdateringar och migration."
      ],
      [
        "Planerat delutbyte",
        "Behåll fungerande delar där det är lämpligt; ersätt styrutrustning och verifiera systemets funktion, risker och dokumentation."
      ]
    ],
    "note": "Illustrativ livscykel, inte angivna tekniska livslängder. Utbyte av styrning kan påverka maskinens säkerhet och ansvar; bedöm varje ändring."
  },
  "sources": [
    [
      "CRA (EU) 2024/2847",
      "Stödperiod och sårbarhetshantering för produkter med digitala element inom förordningens omfattning. Kontrollera tillämpningsdatum.",
      "https://eur-lex.europa.eu/eli/reg/2024/2847/oj?locale=sv"
    ],
    [
      "Upphandlingsmyndigheten – LCC",
      "Stöd för livscykelkostnader i offentlig upphandling.",
      "https://www.upphandlingsmyndigheten.se/om-hallbar-upphandling/ekonomiskt-hallbar-upphandling/lcc-for-langsiktigt-hallbara-inkop/arbeta-strategiskt-med-lcc/"
    ]
  ],
  "topicIds": [
    "bestallarkrav",
    "contract",
    "lou",
    "cer",
    "cra",
    "iec62443",
    "maskinforordning"
  ],
  "note": "Standarderna är stöd för kravställning och förvaltning. Avtalade rättigheter och tekniska förutsättningar avgör rådighet; inget av alternativen är generellt att föredra."
};
window.FA.visuals.interfaces.find(x=>x[0]==='Ventilation')[3]='Ventilationsprojekteringen anger funktion och flöden. En DUC/PLC kan ingå i maskinens styrning. För ett aggregat med egen styrning behöver projektet klargöra vilka kommandon BMS får ge, vilka skydd de kan påverka och vem som verifierar funktionen.';
window.FA.visuals.interfaces.find(x=>x[0]==='Kyla')[3]='Tilldelad reglering kan byggas i FA eller integreras från utrustning med egen styrning. Utrustningens skydd, ansvar och tillåtna ändringar bedöms utifrån systemgräns, risk och avtal.';
window.FA.visuals.interfaces.find(x=>x[0]==='Värme och sanitet')[3]='VS-projekteringen anger hydraulik, hygien och skydd; styrningen kan ingå direkt i FA eller samordnas med separat reglerutrustning enligt projektets gränsdragning.';
window.FA.visuals.interfaces.find(x=>x[0]==='Belysning')[3]='Belysningsprojekteringen anger ljus- och säkerhetsfunktioner; FA kan omfatta direkt styrning eller integration av separat belysningssystem.';
window.FA.topics.find(t=>t.id==='bestallarkrav').verify+=' Definiera och verifiera tillgång till avtalade program, redigerbar dokumentation, licenser, reservdelar och återställningsmöjligheter där de behövs för förvaltning och ändringar.';

// Fördjupning av livscykel och rådighet.
Object.assign(window.FA.visuals.ownership, {
  "openness": [
    [
      "Kommunikation",
      "Utbyta information genom dokumenterade gränssnitt."
    ],
    [
      "Information",
      "Läsa, exportera och förstå data, historik och konfiguration."
    ],
    [
      "Program",
      "Förstå och ändra applikationslogik med avtalade rättigheter och verktyg."
    ],
    [
      "Teknik",
      "Ersätta komponenter och delsystem med bibehållen funktion."
    ],
    [
      "Leverantörer",
      "Anlita andra kompetenta aktörer för service och utveckling."
    ]
  ],
  "cycles": [
    [
      "Stomme",
      1
    ],
    [
      "Värmeväxlare",
      2
    ],
    [
      "Fläktar",
      2
    ],
    [
      "Givare",
      3
    ],
    [
      "DUC / PLC",
      3
    ],
    [
      "BMS-plattform",
      4
    ],
    [
      "Programvara",
      5
    ]
  ],
  "cycleNote": "Illustrativa utbytes- och uppgraderingscykler, utan tidsskala eller rekommenderade intervall. Faktiska intervall beror på skick, belastning, support och behov.",
  "change": {
    "drivers": [
      [
        "Externa förändringar",
        "Tillämpliga regelkrav, energikrav, cybersäkerhet och säkerhet."
      ],
      [
        "Interna förändringar",
        "Verksamhetsbehov, lokalanvändning, tekniska anvisningar och robusthetsmål."
      ]
    ],
    "assessment": "Bedöm tillämplighet, funktion, risk och ändringsrätt.",
    "options": [
      "Ändra parametrar",
      "Modifiera program",
      "Byta delsystem"
    ],
    "result": "Verifiera funktion och säkerhet; uppdatera program, dokumentation och konfiguration."
  },
  "checks": [
    [
      "Program och rättigheter",
      "Öppna redigerbart projekt, kontrollera avtalade ändrings- och nyttjanderätter."
    ],
    [
      "Verktyg och återställning",
      "Verifiera licenser, behörigheter och återläsning i lämplig testmiljö."
    ],
    [
      "Leverantörsbyte",
      "Gå igenom överlämningsunderlag med en annan behörig aktör; bedöm kompetens och tillgång till verktyg."
    ],
    [
      "Reservdelar och migration",
      "Granska kompatibilitet, supportperiod, ersättningsalternativ och planerat delutbyte."
    ]
  ],
  "information": [
    [
      "Anläggning",
      "Givare, ställdon, DUC/PLC, nätverk, BMS och programvara."
    ],
    [
      "Anläggningsinformation",
      "Driftkort, redigerbara projektfiler, elscheman, objektlistor, konfigurationer och versionshistorik."
    ]
  ],
  "portfolio": [
    [
      "Investering",
      "Livscykelkostnad inklusive migration och avbrott"
    ],
    [
      "Lokal funktion",
      "Samordnad funktion och gemensam informationsstruktur"
    ],
    [
      "Produktverktyg",
      "Kompetens, licenser och alternativa serviceaktörer"
    ],
    [
      "Produktreservdelar",
      "Reservdelsstrategi och kompatibilitet"
    ],
    [
      "Produktsupport",
      "Samordnad utbytes- och förvaltningsplan"
    ]
  ]
});
window.FA.visuals.life.find(x=>x[0]==='Förvaltning')[2]='Energiuppföljning, incidentrutiner, underhåll, återställningsprov och versionshantering av anläggningsinformation.';
window.FA.visuals.life.find(x=>x[0]==='Ombyggnad')[2]='Före/efter-bedömning, plan för delutbyte, ansvar, verifiering och synkroniserad program- och dokumentationsversion.';
window.FA.topics.find(t=>t.id==='bestallarkrav').verify+=' Prova avtalad rådighet praktiskt, exempelvis genom att öppna projektfiler och återläsa en säkerhetskopia i lämplig testmiljö.';
window.FA.topics.find(t=>t.id==='lou').practice+=' Jämför också förvaltningsbehov för hela fastighetsbeståndet, inklusive kompetens, informationsförvaltning, reservdelar och framtida delutbyten.';
window.FA.cases.push({"id":"radighet-aggregat","title":"Två ventilationsaggregat – samma funktion, olika rådighet","intro":"En fastighetsägare jämför två fiktiva aggregat med motsvarande projekterad funktion. A styrs av beställarens DUC/PLC med redigerbara projektfiler och avtalad ändringsrätt. B har separat inbyggd styrning med avtalat informationsgränssnitt och leverantörsservice. Båda kan vara lämpliga beroende på förvaltningsbehov.","steps":[["bestallarkrav","Jämför faktisk tillgång till program, information, verktyg och serviceaktörer."],["contract","Avtala leveranser, support, ändringsrätt och verifiering av återställning."],["cer","Bedöm lokal drift, reservdelar och tillgänglighet vid avbrott."],["cra","Bedöm produktens support och uppdateringar inom tillämpliga krav."],["maskinforordning","Bedöm säkerhet och ansvar när styrningen förändras."],["lou","Jämför livscykelkostnad och förvaltningsbehov på gemensamma grunder."]],"q":"Efter några år behöver regleringen anpassas och styrutrustningen ersättas. Vad avgör möjligheten?","answers":[["Att båda kommunicerar med BMS.","Informationsutbyte ger inte i sig tillgång till intern applikationslogik."],["Avtalade rättigheter, teknik, kompetens och verifierad säkerhet.","Rätt. Bedöm förändrings- och utbytesmöjlighet tillsammans med kostnad och verksamhetsrisk."],["Att direktstyrning alltid är bättre.","Inte generellt. Separat styrning kan ge ändamålsenlig produktservice och tydliga ansvarsgränser."]]});

// AMA som egen kravkälla; befintligt contract-ID behåller sin direktlänk.
window.FA.topics.push({
  id:'ama',name:'AMA · RA · MER',title:'Tekniska beskrivningar och administrativa föreskrifter',
  type:'Avtal och branschregler',area:'Genomförande',target:'Projektet',
  why:'Ge beställare, projektörer och entreprenörer en gemensam struktur för tydliga, kalkylerbara och verifierbara projektkrav.',
  what:'AMA (Allmän material- och arbetsbeskrivning) innehåller referenskrav och en kodstruktur. AMA VVS & Kyla och AMA EL berör bland annat styr- och övervakningssystem; AMA AF stöder administrativa föreskrifter. RA ger råd vid upprättande av beskrivningar, MER reglerar mätning och ersättning när avtalat.',
  who:'Beställare och projektörer som utformar handlingar samt avtalsparter som tillämpar åberopade krav.',
  status:'Avtalskrav när åberopat',
  applies:'Sambandsregeln: ange vilken AMA och generation beskrivningen ansluter till. Pyramidregeln: läs angiven kod tillsammans med överordnade koder. Företrädesregeln: avvikande beskrivningstext gäller före motsvarande AMA-text inom AMA-systemet. Kontrollera även kontraktshandlingarnas inbördes ordning. RA:s råd blir inte automatiskt entreprenadkrav.',
  alternatives:'AMA ersätter inte projektspecifik kravställning eller tillämplig lag. Val av systemarkitektur, protokoll, integrationsgränser och teknisk rådighet utgår från behov, regler och avtal.',
  alternativeIds:[],
  practice:'Samordna EL, VS, ventilation och styr. Ange avsedda funktioner, ansvar för integration, larm och historik, dokumentationsformat, redigerbara original, avtalade ändringsrättigheter samt verifiering där det behövs. För exempelvis ett integrerat aggregat behöver gränssnitt och ansvar preciseras; vid direkt styrning kan även programstruktur och fältanslutningar behöva beskrivas.',
  verify:'Kontrollera åberopad AMA-utgåva, koder inklusive överordnade krav, projektspecifika kompletteringar och avvikelser. Spåra leveranskrav till kontrollmetod, egenkontroll och samordnade prov.',
  links:['contract','bestallarkrav','lou','bacnet','iec62443','electric'],
  source:'https://byggtjanst.se/kunskapsbank/guider/hur-gor-jag-en-teknisk-beskrivning',
  references:[['Läsa tekniska beskrivningar','https://byggtjanst.se/kunskapsbank/guider/hur-laser-jag-en-teknisk-beskrivning'],['AMA VVS & Kyla 25 – provläsning','https://byggtjanstcms.byggtjanst.se/globalassets/bokhandeln/provlas/ama-vvs-kyla-25_6361461.pdf'],['AMA EL 25','https://byggtjanst.se/bokhandel/ama/ama-el/ama-el/ama-el-25']]
});
for (const id of ['contract','bestallarkrav','lou','bacnet','iec62443','electric']) window.FA.topics.find(t=>t.id===id).links.push('ama');
window.FA.relations.push(
  ['bestallarkrav','ama','kan beskrivas med stöd av','Verksamhetsbehov och tekniska anvisningar omsätts till projektspecifika beskrivningar med stöd av AMA och RA.', 'directed'],
  ['contract','ama','kan användas i samma entreprenad som','Entreprenadavtal och åberopade beskrivningar behöver läsas tillsammans; AMA:s tillämpningsregler ersätter inte handlingarnas inbördes ordning.', 'symmetric'],
  ['ama','bacnet','kan ge struktur åt krav på kommunikation enligt','Projektets tekniska beskrivning kan ange avsedda kommunikationsfunktioner och verifiering; AMA föreskriver inte automatiskt ett visst protokoll.', 'directed']
);
const amaMap=window.FA.visuals.map.find(x=>x[0]==='Verksamhets- och beställarkrav');
amaMap[1].push('ama');
amaMap[3]+=' AMA och RA stöder upprättandet av projektspecifika beskrivningar; upphandling och kontrakt fastställer leveransen som sedan verifieras.';
for (const phase of ['Projektering','Upphandling','Installation','Driftsättning']) {
  const item=window.FA.visuals.life.find(x=>x[0]===phase);
  item[3].push('ama');
}
window.FA.visuals.perspectives.find(x=>x[0]==='bestallare')[3].push('ama');
window.FA.visuals.ownership.topicIds.push('ama');
window.FA.cases.find(c=>c.title==='Nytt luftbehandlingsaggregat').steps.splice(-1,0,['ama','Ange relevant AMA-utgåva och samordna tekniska beskrivningar, systemgränser och verifierbara funktionskrav.']);

// Redaktionell relevans är oberoende av rättslig status och faktisk tillämplighet.
window.FA.relevanceLevels = [
  ['core','Centralt för fastighetsautomation','Systemets funktion, konstruktion, genomförande och förvaltning.'],
  ['context','Beroende på system och verksamhet','Tillämpligheten avgörs av byggnad, verksamhet, systemgränser och risk.'],
  ['reference','Fördjupande referenser','Specialiserade metoder, teknikexempel och enskilda regelverk inom större områden.']
];
const machineRefs=['maskindirektiv','maskinforordning','afs311','iso12100','iso13849','iec62061','en50742','iec60204','iso14118'];
const coreRefs=['epbd','bfs','iso52120','iec62443','electric','bestallarkrav','contract','ama','lou','bacs'];
const contextRefs=['nis2','cra','gdpr','ai','cer','afs','brand','maskinsakerhet'];
window.FA.topics.push(
  {
    id:'bacs',name:'ISO 16484-serien – BACS',title:'Systemdesign, funktion och projektgenomförande',type:'Standardserie',area:'Systemdesign',target:'Automationssystemet',
    status:'Frivillig standard / avtalskrav',
    why:'Ge en gemensam grund för utformning och genomförande av byggnadsautomation.',
    what:'Del 1 (2024) behandlar projektspecificering, genomförande och överlämning. Del 2 (2025) behandlar fysisk systemutrustning. Del 3 (2005; ny utgåva under utveckling) behandlar funktioner. Del 5 och 6 gäller BACnet och dess kommunikationsprovning.',
    who:'Beställare, projektörer, tillverkare och integratörer när relevanta delar används.',
    applies:'Välj relevanta delar och utgåvor utifrån projektets behov och avtal. Serien är inte ett generellt lagkrav.',
    alternatives:'Systemets funktion och verifiering är utgångspunkt. BACnet är ett teknikval, inte ett krav som följer av att andra delar av serien används.',
    practice:'Beskriv funktionsbehov, systemgränser, utrustning, integrationsgränssnitt, dokumentation och acceptans innan leverans.',
    verify:'Granska projektspecifika funktionsbeskrivningar, provningar och överlämningsunderlag mot avtalade krav.',
    links:['iso52120','bestallarkrav','contract','ama','iec62443','bacnet','opcua','mqtt'],
    alternativeIds:[],
    source:'https://www.sis.se/produkter/informationsteknik-kontorsutrustning/ittillampningar/ovrigt/ss-en-iso-16484-12024/',
  },
  {
    id:'maskinsakerhet',name:'Maskinsäkerhet och produktansvar',title:'Gränssnitt, säkerhetsfunktioner och förändringar',type:'Regelverk och kompletterande standarder',area:'Maskinsäkerhet',target:'Produkten',
    status:'Bindande när tillämpligt / frivilliga metoder',
    why:'Skilja fastighetsautomationens normaldrift från maskinens säkerhetsfunktioner och ansvar.',
    what:'Tillämpligt maskinregelverk och regler för användning av arbetsutrustning bedöms utifrån maskin, åtgärd och aktör. Standarder kan stödja riskbedömning och säkerhetsfunktioner. Detaljer om respektive regelverk finns i fördjupningarna.',
    who:'Berörda tillverkare, integratörer och arbetsgivare enligt faktisk roll och tillämpligt regelverk.',
    applies:'När FA påverkar en maskins funktion eller säkerhetsrelaterade styrning, särskilt vid integration eller ändring. Bedöm systemgräns och risk; övervakning av en säkerhetsfunktion är inte i sig detsamma som att utföra den.',
    alternatives:'ISO 12100, ISO 13849 och IEC 62061 kan stödja olika delar av säkerhetsarbetet där relevanta. Val av metod och omfattning avgörs i riskbedömningen.',
    practice:'Klargör vilka funktioner FA utför, vilka maskinen själv ansvarar för och om ändringen kan påverka skydd, återstart eller produktansvar. Involvera sakkunnig där säkerhetsfunktioner berörs.',
    verify:'Granska systemgräns, riskbedömning, ansvar och dokumenterade verifieringar av berörda funktioner.',
    links:[...machineRefs,'brand','electric','iec62443','contract'],
    alternativeIds:[],source:'https://www.av.se/arbetsmiljoarbete-och-inspektioner/publikationer/foreskrifter/afs-20234/',
    references:[['Arbetsmiljöverket – den nya maskinförordningen','https://www.av.se/arbetsmiljoarbete-och-inspektioner/inspektioner-utredningar-och-kontroller/produktregler-och-marknadskontroll/produktregler/krav-pa-maskiner/den-nya-maskinforordningen/']]
  }
);
for(const t of window.FA.topics){
  t.relevance=coreRefs.includes(t.id)?'core':contextRefs.includes(t.id)?'context':'reference';
  if(machineRefs.includes(t.id)){t.parentId='maskinsakerhet';t.links=[...new Set(['maskinsakerhet',...t.links])];}
}
for(const id of ['bacnet','opcua','mqtt','iso52120','bestallarkrav','contract','ama','iec62443']){
  const t=window.FA.topics.find(x=>x.id===id);t.links=[...new Set([...t.links,'bacs'])];
}
for(const id of ['brand','electric','iec62443','contract']){
  const t=window.FA.topics.find(x=>x.id===id);t.links=[...new Set([...t.links,'maskinsakerhet'])];
}
window.FA.topics.find(t=>t.id==='cer').name='CER';
window.FA.topics.find(t=>t.id==='cer').title='Motståndskraft och kontinuitet';
window.FA.relations.push(
  ['bacs','iso52120','kan samordnas med','Systemdesign och val av energifunktioner samordnas med byggnadens behov.', 'symmetric'],
  ['bacs','contract','kan ge underlag för tekniska bilagor till avtal enligt','Projektspecifikation, funktion, installation och överlämning preciseras i handlingarna.', 'directed'],
  ['iec62443','maskinsakerhet','kan stödja hanteringen av cyberrisker inom','Risker från kommunikation eller ändrad styrning behöver bedömas tillsammans med säkerhetsfunktionernas faktiska påverkan.', 'directed'],
  ['maskinsakerhet','electric','behöver avgränsas mot','Klargör gränsen mellan maskinens elektriska utrustning och byggnadens installation.', 'symmetric']
);
const compactMachine=refs=>[...new Set(refs.map(id=>machineRefs.includes(id)?'maskinsakerhet':id))];
for(const p of window.FA.visuals.perspectives)p[3]=compactMachine(p[3]);
for(const p of window.FA.visuals.life)p[3]=compactMachine(p[3]);
for(const p of window.FA.visuals.roles)p[4]=compactMachine(p[4]);
for(const p of window.FA.visuals.interfaces)p[5]=compactMachine(p[5]);
for(const p of window.FA.visuals.dependencies)p[3]=compactMachine(p[3]);
window.FA.visuals.ownership.topicIds=compactMachine(window.FA.visuals.ownership.topicIds);
const machineMap=window.FA.visuals.map.find(p=>p[0]==='Maskin- och personsäkerhet');
machineMap[1]=['maskinsakerhet','brand'];
machineMap[3]='Bedöm hur styrning, kommunikation och digital åtkomst kan påverka maskinens säkerhet. Klarlägg vilka skydd som behövs, vem som ansvarar och hur funktionerna ska verifieras.';
window.FA.visuals.map.push(['Systemdesign och genomförande',['bestallarkrav','contract','ama'],['bacs','iso52120','iec62443'],'Beskriv funktion, systemgräns, utrustning och verifiering utifrån projektets behov.',"systemdesign"]);
for(const phase of ['Behovsanalys','Projektering','Upphandling','Driftsättning'])window.FA.visuals.life.find(p=>p[0]===phase)[3].push('bacs');
window.FA.visuals.ownership.topicIds.push('bacs');
const machineCase=window.FA.cases.find(c=>c.id==='styrbyte');
machineCase.steps.splice(0,3,['maskinsakerhet','Fastställ maskinens gräns, dokumentation, tillämpliga regler och om risker eller skyddsfunktioner påverkas. Välj relevanta risk- och verifieringsmetoder.']);
window.FA.cases.find(c=>c.id==='radighet-aggregat').steps=window.FA.cases.find(c=>c.id==='radighet-aggregat').steps.map(s=>s[0]==='maskinforordning'?['maskinsakerhet',s[1]]:s);
window.FA.cases[0].steps.splice(3,0,['bacs','Beskriv automationsfunktioner, utrustning, systemgränser och underlag för överlämning.']);

// Källvägledning: identifierade officiella ingångar, inte verifiering av fulltext eller projektspecifik tillämplighet.
const sourceGuidance = {
  "epbd": {
    "kind": "EU-direktiv – EPBD",
    "access": "Offentlig författning",
    "edition": "Direktiv (EU) 2024/1275, artikel 13.9–13.10 och BFS 2026:9, 2026:14 och 2026:16",
    "checked": "2026-12-14",
    "note": "Artikel 13.9 riktar sig till medlemsstaterna. EU:s tidsfrister för över 290 respektive 70 kW är 31 december 2024 och 31 december 2029. Se svenska ikraftträdanden ovan."
  },
  "bfs": {
    "kind": "Myndighetsvägledning och författningar",
    "access": "Öppen vägledning och offentlig författning",
    "edition": "PBL (2010:900), PBF (2011:338); relevanta BFS-utgåvor",
    "checked": "2026-12-10",
    "note": "Boverkets ingång identifierad; kontrollera respektive aktuell föreskrift och övergångsregel."
  },
  "iso52120": {
    "kind": "Standardkatalog",
    "access": "Öppen katalog / normalt licensierad fulltext",
    "edition": "ISO 52120-1:2021, rättad 2022-09",
    "checked": "2026-12-10",
    "note": "Kontrollera svensk fastställelse och avtalad utgåva."
  },
  "iso50001": {
    "kind": "Standardkatalog",
    "access": "Öppen katalog / normalt licensierad fulltext",
    "edition": "ISO 50001:2018, Amd 1:2024",
    "checked": "2026-12-10",
    "note": "Katalogpost identifierad; kompletterande ändring behöver beaktas."
  },
  "bacnet": {
    "kind": "Standardkatalog",
    "access": "Öppen katalog / normalt licensierad fulltext",
    "edition": "SS-EN ISO 16484-5:2026 (ISO utgåva 8)",
    "checked": "2026-12-10",
    "note": "SIS och ISO identifierar 2026-utgåvan; kontrollera även äldre utgåva i befintliga system och avtal."
  },
  "iec62443": {
    "kind": "SIS – exempel på delstandard för riskbedömning",
    "access": "Öppen katalogpost, normalt licensierade delstandarder",
    "edition": "IEC 62443-serien; utgåva varierar per del",
    "checked": "2026-12-14",
    "note": "Länken avser SS-EN IEC 62443-3-2. Välj del efter uppgift och kontrollera avtalad utgåva."
  },
  "nis2": {
    "kind": "Svensk författning",
    "access": "Offentlig författning",
    "edition": "SFS 2025:1506",
    "checked": "2026-12-10",
    "note": "Kontrollera gällande lydelse och kompletterande föreskrifter."
  },
  "iso27001": {
    "kind": "Standardkatalog",
    "access": "Öppen katalog / normalt licensierad fulltext",
    "edition": "SS-EN ISO/IEC 27001:2023 med tillägg A1:2024",
    "checked": "2026-12-14",
    "note": "Tillägget behandlar klimatförändringar. Kontrollera avtalad utgåva."
  },
  "cra": {
    "kind": "EU-förordning",
    "access": "Offentlig författning",
    "edition": "(EU) 2024/2847",
    "checked": "2026-12-10",
    "note": "Direktlänk blockerad i kontrollverktyget; källidentitet bekräftad via officiellt sökresultat. Kontrollera konsoliderad lydelse och tillämpningsdatum."
  },
  "ai": {
    "kind": "EU-förordning",
    "access": "Offentlig författning",
    "edition": "(EU) 2024/1689",
    "checked": "2026-12-10",
    "note": "Direktlänk blockerad; officiellt sökresultat visar att rättsakten ändrats. Kontrollera aktuell konsoliderad lydelse och tidsfrister."
  },
  "gdpr": {
    "kind": "EU-förordning",
    "access": "Offentlig författning",
    "edition": "(EU) 2016/679",
    "checked": "2026-12-10",
    "note": "Direktlänk blockerad; källidentitet bekräftad via officiellt sökresultat."
  },
  "afs": {
    "kind": "Myndighetsföreskrift och lag",
    "access": "Offentlig författning",
    "edition": "AFS 2023:12; miljöbalk (1998:808)",
    "checked": "2026-12-10",
    "note": "Kontrollera relevanta kapitel, ändringar och eventuella allmänna råd."
  },
  "brand": {
    "kind": "Myndighetsvägledning, lagar, föreskrifter och branschnormer",
    "access": "Offentlig författning; SBF-normer enligt utgivarens villkor",
    "edition": "LSO (2003:778), LBE (2010:1011), relevanta BFS, MSBFS och SBF-utgåvor",
    "checked": "2026-12-10",
    "note": "Källorna gäller skilda funktioner och ansvar; normernas fulltext har inte granskats."
  },
  "electric": {
    "kind": "Myndighetsvägledning och författningar",
    "access": "Öppen vägledning och offentlig författning",
    "edition": "EMC- och LVD-regler; välj aktuell författning efter produkt och installation",
    "checked": "2026-12-10",
    "note": "Myndighetens ingång och specifika EMC-/produktregler identifierade."
  },
  "cer": {
    "kind": "EU-direktiv, svensk lag och standardkatalog",
    "access": "Offentlig författning / normalt licensierad standardfulltext",
    "edition": "(EU) 2022/2557; SFS 2026:2139; ISO 22301:2019",
    "checked": "2026-12-10",
    "note": "EU:s direktlänk blockerad; svensk lag kungjord 2026-12-04 och riksdagens beslutsinformation anger ikraftträdande 2027-01-01."
  },
  "contract": {
    "kind": "Utgivarens information och standardavtal",
    "access": "Öppen information / normalt licensierade avtalsvillkor",
    "edition": "AB 04 och ABT 06; revidering pågår",
    "checked": "2026-12-10",
    "note": "BKK:s information identifierad, daterad 2026-11-19. Kontrollera faktiskt åberopat avtal; fulltext ej granskad."
  },
  "opcua": {
    "kind": "SIS – OPC UA, del 1",
    "access": "Öppen katalogpost, standard enligt licensvillkor",
    "edition": "IEC 62541-serien; OPC UA-delarnas versioner varierar",
    "checked": "2026-12-14",
    "note": "Del 1 ger en översikt. Kontrollera tillämplig del och produktprofil."
  },
  "mqtt": {
    "kind": "Utgivarnas specifikationer",
    "access": "Öppet läsbara specifikationer / användningsvillkor gäller",
    "edition": "MQTT 5.0 (2019); Sparkplug enligt utgivarens specifikationssida",
    "checked": "2026-12-10",
    "note": "OASIS och Eclipse identifierade; kontrollera avtalad protokoll- och profilversion."
  },
  "maskindirektiv": {
    "kind": "Svensk myndighetsföreskrift",
    "access": "Offentlig författning",
    "edition": "2006/42/EG, AFS 2023:4 och AFS 2026:1",
    "checked": "2026-12-20",
    "note": "Övergången kontrollerad i Arbetsmiljöverkets författningshistorik. Kontrollera när produkten släpptes ut på marknaden eller togs i drift."
  },
  "maskinforordning": {
    "kind": "EU-förordning och myndighetsvägledning",
    "access": "Offentlig författning",
    "edition": "(EU) 2023/1230; konsolidering 2026-07-27 identifierad",
    "checked": "2026-12-10",
    "note": "EUR-Lex direktlänk blockerad; konsolidering identifierad via officiellt sökresultat och ikraftträdande via Arbetsmiljöverket."
  },
  "iso12100": {
    "kind": "Standardkatalog",
    "access": "Öppen katalog / normalt licensierad fulltext",
    "edition": "ISO 12100:2010",
    "checked": "2026-12-10",
    "note": "Kontrollera eventuell ny utgåva, nationell fastställelse och avtal."
  },
  "iso13849": {
    "kind": "Standardkatalog",
    "access": "Öppen katalog / normalt licensierad fulltext",
    "edition": "ISO 13849-1:2023; ISO 13849-2:2012 (revision pågår)",
    "checked": "2026-12-10",
    "note": "Båda katalogposter identifierade; kontrollera aktuella utgåvor."
  },
  "en50742": {
    "kind": "Standardkatalog",
    "access": "Öppen katalog / licensierad fulltext",
    "edition": "SS-EN 50742:2026",
    "checked": "2026-12-20",
    "note": "Öppen omfattningsbeskrivning."
  },
  "iec62061": {
    "kind": "Standardkatalog",
    "access": "Öppen katalog / normalt licensierad fulltext",
    "edition": "IEC 62061:2021 + Amd 1:2024 + Amd 2:2026",
    "checked": "2026-12-10",
    "note": "Konsoliderad katalogpost identifierad; kontrollera avtalad utgåva."
  },
  "iec60204": {
    "kind": "Standardkatalog",
    "access": "Öppen katalog / normalt licensierad fulltext",
    "edition": "IEC 60204-1:2016 + Amd 1:2021",
    "checked": "2026-12-10",
    "note": "Kontrollera svensk fastställelse och avtalad utgåva."
  },
  "iso14118": {
    "kind": "Standardkatalog",
    "access": "Öppen katalog / normalt licensierad fulltext",
    "edition": "ISO 14118:2017",
    "checked": "2026-12-10",
    "note": "Kontrollera svensk fastställelse och avtalad utgåva."
  },
  "afs311": {
    "kind": "Myndighetsföreskrift",
    "access": "Offentlig författning",
    "edition": "AFS 2023:11",
    "checked": "2026-12-10",
    "note": "Kontrollera gällande lydelse och relevanta kapitel."
  },
  "bestallarkrav": {
    "kind": "Myndighetsvägledning och verksamhetens egna krav",
    "access": "Öppen vägledning / projektdokument enligt behörighet",
    "edition": "Projektspecifika anvisningar och kontrakt",
    "checked": "2026-12-10",
    "note": "Officiell vägledning är inte en originalkälla för den enskilda organisationens krav."
  },
  "lou": {
    "kind": "Svensk författning",
    "access": "Offentlig författning",
    "edition": "SFS 2016:1145",
    "checked": "2026-12-10",
    "note": "Kontrollera aktuell lydelse och tillämpligt kapitel."
  },
  "ama": {
    "kind": "Utgivarens vägledning och referensverk",
    "access": "Öppen vägledning/provläsning / normalt licensierade referensverk",
    "edition": "Exempel: AMA VVS & Kyla 25 och AMA EL 25; åberopad generation styr",
    "checked": "2026-12-10",
    "note": "Utgivarens vägledning och exempel identifierade; fullständiga kodtexter inte granskade."
  },
  "bacs": {
    "kind": "Standardkatalog",
    "access": "Öppen katalog / normalt licensierade delstandarder",
    "edition": "ISO 16484-1:2024, -2:2025, -3:2005 (utkast till revision), -5:2026, -6:2026",
    "checked": "2026-12-10",
    "note": "Katalogposter för angivna delar identifierade; kontrollera svensk fastställelse och avtal."
  },
  "maskinsakerhet": {
    "kind": "Myndighetsföreskrift och vägledning; kompletterande standarder",
    "access": "Offentlig författning / normalt licensierade standardfulltexter",
    "edition": "AFS 2023:4, AFS 2023:11, (EU) 2023/1230 samt relevanta standardutgåvor",
    "checked": "2026-12-10",
    "note": "Samlad huvudpost; kontrollera respektive fördjupningskälla och faktisk systemgräns."
  }
};
const reviewedTopicUpdates = {
  "iso50001": {
    "source": "https://www.sis.se/produkter/foretagsorganisation/foretagsorganisation-och-foretagsledning-ledningssystem/ledningssystem/ss-en-iso-5000120182/",
    "alternatives": "Andra dokumenterade energiledningsmetoder kan vara lämpliga; ISO 52120-1 kompletterar arbetet med bedömning av själva automationsfunktionerna."
  },
  "iso52120": {
    "alternatives": "Andra verifierade metoder kan användas om tillämpliga krav och avtal medger det. ISO 50001 kompletterar genom organisationens energiledning, inte som direkt ersättning."
  },
  "iec62443": {
    "source": "https://www.sis.se/produkter/informationsteknik-kontorsutrustning/itsakerhet/ss-en-iec-62443-3-2/",
    "alternatives": "Andra riskbaserade OT-säkerhetsmetoder kan ge stöd. ISO/IEC 27001 kompletterar med organisatorisk informationssäkerhetsledning, inte som direkt ersättning."
  },
  "iso27001": {
    "alternatives": "Andra dokumenterade ledningsmetoder kan stödja arbetet. IEC 62443 kompletterar med OT-specifika säkerhetsmetoder."
  },
  "contract": {
    "source": "https://foreningenbkk.se/"
  },
  "bacnet": {
    "parentId": "bacs"
  },
  "cer": {
    "type": "Direktiv, lag och standard",
    "status": "Direktiv / svensk lag från 2027 / frivillig standard",
    "what": "CER avser berörda kritiska verksamheter. Svensk lag (2026:2139) om motståndskraft hos kritiska verksamhetsutövare träder i kraft den 1 januari 2027. ISO 22301 ger stöd för kontinuitetsledning.",
    "applies": "Bedöm vilka verksamhetsutövare som omfattas av den svenska lagen, tillämpliga datum och kompletterande regler. ISO 22301 är frivillig om inte åberopad."
  }
};
const additionalOfficialReferences = {
  "iso27001": [
    ["SIS – SS-EN ISO/IEC 27001:2023","https://www.sis.se/produkter/informationsteknik-kontorsutrustning/allmant/ss-en-isoiec-270012023/"],
    ["SIS – tillägg A1:2024","https://www.sis.se/produkter/informationsteknik-kontorsutrustning/allmant/ss-en-isoiec-270012023a12024/"]
  ],
  "epbd": [
    ["BFS 2026:9 – befintliga lokalbyggnader, 4 kap. 1–2 §§", "https://rinfo.boverket.se/BFS2026-9/pdf/BFS2026-9.pdf"],
    ["BFS 2026:14 – ändring från 2028", "https://rinfo.boverket.se/BFS2026-9/pdf/BFS2026-14.pdf"],
    ["BFS 2026:16 – ändring från 2030", "https://rinfo.boverket.se/BFS2026-9/pdf/BFS2026-16.pdf"],
    [
      "Boverket – inspektion och styr- och reglersystem",
      "https://www.boverket.se/sv/energideklaration/for-energiexperter/inspektion-av-uppvarmnings--och-luftkonditioneringssystem/"
    ]
  ],
  "bfs": [
    [
      "BFS 2026:9 – energihushållning, grundförfattning", "https://rinfo.boverket.se/BFS2026-9/pdf/BFS2026-9.pdf"
    ],
    [
      "PBL (2010:900)",
      "https://www.riksdagen.se/sv/dokument-och-lagar/dokument/svensk-forfattningssamling/plan-och-bygglag-2010900_sfs-2010-900s/"
    ],
    [
      "PBF (2011:338)",
      "https://www.riksdagen.se/sv/dokument-och-lagar/dokument/svensk-forfattningssamling/plan-och-byggforordning-2011338_sfs-2011-338/"
    ]
  ],
  "afs": [
    [
      "Folkhälsomyndigheten – allmänna råd om ventilation (FoHMFS 2014:18)", "https://www.folkhalsomyndigheten.se/publikationer-och-material/publikationsarkiv/f/folkhalsomyndighetens-allmanna-rad-fohmfs-2014-18/"
    ],
    [
      "Miljöbalk (1998:808)",
      "https://www.riksdagen.se/sv/dokument-och-lagar/dokument/svensk-forfattningssamling/miljobalk-1998808_sfs-1998-808/"
    ]
  ],
  "brand": [
    [
      "LSO (2003:778)",
      "https://data.riksdagen.se/dokument/sfs-2003-778.html"
    ]
  ],
  "electric": [
    [
      "Elsäkerhetsverket – regler om EMC",
      "https://www.elsakerhetsverket.se/om-oss/lag-och-ratt/regler-efter-omrade/regler-EMC/"
    ],
    [
      "Elsäkerhetsverket – elsäkerhet för produkter",
      "https://elsakerhetsverket.se/yrkespersoner/tillverka-och-salja-elprodukter/de-olika-produktkraven/elsakerhet-for-produkter"
    ]
  ],
  "cer": [
    [
      "Svensk författningssamling – lag (2026:2139)",
      "https://www.svenskforfattningssamling.se/doc/20262139.html"
    ],
    [
      "Riksdagen – beslut om ikraftträdande",
      "https://www.riksdagen.se/sv/dokument-och-lagar/dokument/betankande/en-ny-lag-for-okad-motstandskraft-hos-kritiska_he01f%C3%B6u4/"
    ]
  ],
  "contract": [
    [
      "Byggherrarna – AB 04 och ABT 06",
      "https://www.byggherre.se/vara-fragor/affarsavtal/standardavtal/ab-04-och-abt-06"
    ]
  ],
  "mqtt": [
    [
      "OASIS – MQTT 5.0",
      "https://docs.oasis-open.org/mqtt/mqtt/v5.0/mqtt-v5.0.html"
    ]
  ]
};
for (const t of window.FA.topics) {
  Object.assign(t, reviewedTopicUpdates[t.id] || {});
  t.sourceInfo = sourceGuidance[t.id];
  if (additionalOfficialReferences[t.id]) t.references = [...(t.references || []), ...additionalOfficialReferences[t.id]];
}

// Fördjupningar grupperas efter läsarens ingång i kravbiblioteket.
const securityGuides = [
  {
    id:'iso27002', name:'ISO/IEC 27002', title:'Välja och tillämpa säkerhetsåtgärder',
    edition:'SS-EN ISO/IEC 27002:2022', source:'https://www.sis.se/produkter/informationsteknik-kontorsutrustning/allmant/ss-en-isoiec-270022022/',
    why:'Omsätta identifierade risker i åtgärder som går att följa upp.',
    what:'Vägledning om organisatoriska, personrelaterade, fysiska och tekniska åtgärder. Organisationen väljer och motiverar lämpliga åtgärder utifrån sina risker.',
    who:'Informationssäkerhetsansvariga, systemägare och driftorganisation.',
    applies:'Vid val och införande av skydd, även i organisationer som använder andra ledningsmodeller än ISO/IEC 27001.',
    practice:'Vid fjärrservice kan beställaren kräva personliga konton, tidsbegränsad åtkomst och loggning av ändringar.',
    verify:'Följ ett avslutat serviceärende från godkännande till återkallad behörighet och jämför med loggen.',
    links:['iso27005','iec62443-3-3']
  },
  {
    id:'iso27005', name:'ISO/IEC 27005', title:'Bedöma och hantera informationssäkerhetsrisker',
    edition:'SS-EN ISO/IEC 27005:2024 (ISO/IEC 27005:2022)', source:'https://www.sis.se/produkter/informationsteknik-kontorsutrustning/itsakerhet/ss-en-isoiec-270052024/',
    why:'Ge riskägaren underlag för att besluta vilka risker som behöver hanteras.',
    what:'Vägledning för att identifiera, analysera, värdera och behandla informationssäkerhetsrisker samt följa upp vad som återstår.',
    who:'Riskägare, verksamhetsföreträdare och IT- och OT-ansvariga.',
    applies:'Exempelvis inför en ny integration eller när en leverantör får utökad åtkomst.',
    practice:'Jämför följderna av att en energitjänst enbart läser mätvärden med att den också kan ändra börvärden. Bedöm sannolikhet och konsekvens för varje alternativ.',
    verify:'Kontrollera att bedömningen visar vem som äger risken, vilka åtgärder som valts och hur kvarstående risk har bedömts och godkänts.',
    links:['iso27002','iec62443-3-2']
  },
  {
    id:'iec62443-1-1', name:'IEC TS 62443-1-1', title:'Begrepp och modeller för OT-säkerhet',
    type:'Teknisk specifikation', edition:'IEC TS 62443-1-1:2009', publication:7029,
    why:'Ge beställare och leverantörer ett gemensamt språk för systemgränser och säkerhet.',
    what:'Terminologi, begrepp och modeller för industriella automationssystem.',
    who:'Beställare, projektörer, integratörer och driftpersonal.',
    applies:'När parterna behöver enas om vad systemet omfattar.',
    practice:'Markera vilka delar av en ventilationsanläggning som ingår i den aktuella bedömningen.',
    verify:'Jämför begreppen i systembeskrivning, ritningar och riskbedömning.',
    links:['iec62443-3-2']
  },
  {
    id:'iec62443-2-1', name:'IEC 62443-2-1', title:'Anläggningsägarens säkerhetsarbete',
    edition:'IEC 62443-2-1:2024', publication:62883, target:'Organisationen',
    why:'Behålla kontroll över säkerheten under anläggningens drift.',
    what:'Krav på anläggningsägarens organisation, policyer och rutiner för OT-säkerhet.',
    who:'Anläggningsägare och förvaltningsorganisation.',
    applies:'När ansvar för drift och underhåll fördelas, även vid köpta tjänster.',
    practice:'Utse vem som godkänner åtkomst och vem som följer upp ändringar i styrsystemet.',
    verify:'Granska ansvarsfördelningen och följ upp ett genomfört ändringsärende.',
    links:['iso27001','iec62443-2-4']
  },
  {
    id:'iec62443-2-3', name:'IEC TR 62443-2-3', title:'Säkerhetsuppdateringar i OT',
    type:'Teknisk rapport', edition:'IEC TR 62443-2-3:2015', publication:22811,
    why:'Hantera riskerna både med en uppdatering och med att skjuta upp den.',
    what:'Vägledning om hantering av säkerhetsuppdateringar i automationssystem.',
    who:'Anläggningsägare, driftorganisation och produktleverantörer.',
    applies:'När en uppdatering berör system som måste kunna hållas i drift.',
    practice:'Planera provning, driftavbrott och återställning innan en uppdatering av en BMS-server.',
    verify:'Följ upp installerad version, provresultat och beslut om uppskjutna uppdateringar.',
    links:['iec62443-2-1','iec62443-4-1']
  },
  {
    id:'iec62443-2-4', name:'IEC 62443-2-4', title:'Integratörens och serviceleverantörens säkerhetsarbete',
    edition:'IEC 62443-2-4:2023', publication:67631, target:'Organisationen',
    why:'Göra säkerhetsansvaret tydligt vid integration och underhåll.',
    what:'Krav på säkerhetsprogram för tjänsteleverantörer som arbetar med automationssystem.',
    who:'Systemintegratörer, serviceleverantörer och deras beställare.',
    applies:'När integrations- eller servicetjänster upphandlas och följs upp.',
    practice:'Avtala hur teknikern får tillgång till anläggningen och hur ändrade styrprogram lämnas tillbaka.',
    verify:'Jämför ett serviceprotokoll med uppdragets omfattning och överlämnad programversion.',
    links:['iec62443-2-1','contract']
  },
  {
    id:'iec62443-3-2', name:'IEC 62443-3-2', title:'Riskbedömning och systemutformning',
    edition:'IEC 62443-3-2:2020', publication:30727,
    why:'Utforma skyddet med hänsyn till vilka driftfunktioner som kan påverkas.',
    what:'Systemavgränsning, indelning i zoner och kommunikationsvägar samt bedömning av risker och målnivåer för säkerhet.',
    who:'Anläggningsägare, projektörer och IT- och OT-specialister.',
    applies:'Vid nyprojektering eller förändringar av systemgränser och anslutningar.',
    practice:'Beskriv vilka förbindelser en extern energitjänst behöver och vad som händer med lokal reglering vid avbrott.',
    verify:'Kontrollera att zonritning, riskbedömning och motiverade målnivåer stämmer överens.',
    links:['iso27005','iec62443-3-3']
  },
  {
    id:'iec62443-3-3', name:'IEC 62443-3-3', title:'Systemkrav och säkerhetsnivåer',
    edition:'IEC 62443-3-3:2013', publication:7033,
    why:'Göra säkerhetsmålen möjliga att verifiera i det integrerade systemet.',
    what:'Tekniska krav på systemnivå, bland annat för behörigheter, informationsflöden och tillgänglighet.',
    who:'Beställare, projektörer, integratörer och provningsansvariga.',
    applies:'När en riskbedömning omsätts i systemkrav och acceptansprov.',
    practice:'Ange vilka driftbilder en serviceanvändare får läsa och vilka värden rollen får ändra.',
    verify:'Prova både medgivna och nekade åtgärder i en godkänd testmiljö och dokumentera utfallet.',
    links:['iec62443-3-2','iec62443-4-2','iso27002']
  },
  {
    id:'iec62443-4-1', name:'IEC 62443-4-1', title:'Säker produktutveckling',
    edition:'IEC 62443-4-1:2018', publication:33615,
    why:'Bedöma hur leverantören arbetar med säkerhet under produktens livscykel.',
    what:'Krav på utvecklingsprocessen, inklusive säkerhetsprovning, hantering av sårbarheter och uppdateringar.',
    who:'Produktutvecklare och tillverkare.',
    applies:'Vid bedömning av hur en produkt utvecklas och underhålls.',
    practice:'Begär en beskrivning av hur tillverkaren informerar kunder om säkerhetsbrister och rättningar.',
    verify:'Kontrollera vilken produktfamilj och utvecklingsprocess leverantörens underlag omfattar.',
    links:['iec62443-4-2','iec62443-2-3']
  },
  {
    id:'iec62443-4-2', name:'IEC 62443-4-2', title:'Tekniska säkerhetskrav på komponenter',
    edition:'IEC 62443-4-2:2019', publication:34421,
    references:[['IEC – rättelse COR1:2022','https://webstore.iec.ch/en/publication/77193']],
    why:'Bedöma vad en enskild komponent kan bidra med till systemets säkerhet.',
    what:'Tekniska säkerhetskrav för olika typer av komponenter, exempelvis inbyggda enheter och program.',
    who:'Produkttillverkare, projektörer och integratörer.',
    applies:'Vid val eller byte av exempelvis en DUC eller PLC.',
    practice:'Jämför den aktuella produktversionens stöd för behörigheter med systemets krav.',
    verify:'Kontrollera modell, version och konfiguration. Verifiera även det sammansatta systemet separat.',
    links:['iec62443-4-1','iec62443-3-3']
  }
];
for(const {edition,publication,...entry} of securityGuides){
  const parentId=publication?'iec62443':'iso27001';
  const parent=window.FA.topics.find(t=>t.id===parentId);
  parent.links.push(entry.id);
  window.FA.topics.push({
    type:'Standard', area:parent.area, target:parent.target, status:parent.status,
    relevance:'reference', parentId, alternativeIds:[],
    alternatives:publication?'Andra metoder kan väljas om de uppfyller avtalade krav och hanterar identifierade risker.':'Organisationens egna metoder kan användas för samma ändamål om tillämpliga krav uppfylls.',
    ...entry, links:[parentId,...entry.links],
    source:entry.source, // IEC-delarnas svenska källor sätts från katalogen nedan.
    sourceInfo:{kind:publication?'IEC:s publikationskatalog':'SIS standardkatalog',
      access:'Öppen katalog / normalt licensierad fulltext', edition, checked:'2026-12-14',
      note:publication?'Internationell beteckning. Kontrollera avtalad utgåva, nationell fastställelse och rättelser.':'Svensk fastställelse. Vägledningen kan användas självständigt.'}
  });
}

// Pedagogisk tillämpning: kunskapsfrågor och villkorade vägval hålls isär.
const scenarioLearning = [
  {
    "type": "knowledge",
    "focus": "Energioptimering möter krav på inomhusmiljö och verifierad funktion. Undersök hur de kan uppfyllas tillsammans.",
    "q": "Hur bör den upptäckta avvikelsen från projekterad miniminivå hanteras?",
    "answers": [
      [
        "Behåll funktionen och följ upp energibesparingen samt eventuella klagomål.",
        "Uppföljning är värdefull, men klagomål och energidata visar inte att projekterad miniminivå eller tillämpliga hälsokrav är uppfyllda."
      ],
      [
        "Begränsa funktionen till verifierade gränser och utred om projekteringen behöver ändras.",
        "Detta hanterar både den avtalade funktionen och energimålet. Verifiera luftflöde, inomhusmiljö och energiprestanda innan eventuella ändringar beslutas."
      ],
      [
        "Ändra till konstant flöde vid projekterad nivå och följ upp energianvändningen.",
        "Det kan vara en tillfällig åtgärd, men utesluter inte att behovsstyrningen kan fungera inom verifierade gränser. Utred orsaken och avsedd funktion."
      ]
    ]
  },
  {
    "type": "tradeoff",
    "focus": "Servicebehov, behörighet, spårbarhet och kontinuitet behöver vägas tillsammans.",
    "q": "Vilket arbetssätt skulle du utreda för leverantörens serviceuppdrag?",
    "answers": [
      [
        "Tidsbegränsad fjärråtkomst genom en kontrollerad anslutning.",
        "Kan passa när snabb service behövs. Utred avgränsad behörighet, godkännande, loggning och återställning."
      ],
      [
        "Service på plats med tillfällig lokal behörighet.",
        "Kan minska beroendet av fjärråtkomst. Utred inställelsetid, fysisk åtkomst, behörighet och kontinuitet."
      ],
      [
        "Fjärrservice genom en utsedd intern operatör som förmedlar ändringar.",
        "Kan ge lokal kontroll men kräver kompetens, tydligt ansvar och verifiering av ändringen. Bedöm också tillgänglighet vid kritiska driftfall."
      ]
    ]
  },
  {
    "type": "knowledge",
    "focus": "Energifunktionens nytta behöver förenas med lokal reglering, inomhusmiljö och robusthet vid bortfall.",
    "q": "Hur bör bortfall av analysservern hanteras utifrån scenariots krav på fortsatt funktion?",
    "answers": [
      [
        "Frys senast mottagna börvärde och larma tills servern återkommer.",
        "Det kan vara en del av en reservstrategi under definierad tid, men behöver bedömas mot värdets giltighet och lokala gränser."
      ],
      [
        "Återgå till en verifierad lokal reservstrategi med definierade gränser och larm.",
        "Det uppfyller scenariots mål om fortsatt lokal funktion. Prova både bortfall och återgång med hänsyn till klimat, energi och säkerhet."
      ],
      [
        "Stoppa analysfunktionens styrning och invänta att en operatör återstartar regleringen.",
        "Manuell kontroll kan ingå i en reservstrategi, men om den lokala regleringen inte fortsätter enligt avsikt kan verksamheten påverkas."
      ]
    ]
  },
  {
    "type": "tradeoff",
    "focus": "Interoperabilitet, systemfunktion, säkerhet och långsiktig förvaltning är gemensamma bedömningsgrunder.",
    "q": "Vilken integrationsprincip skulle du vilja utreda först?",
    "answers": [
      [
        "Ett gemensamt protokoll mellan nya system och överordnat system.",
        "Kan förenkla vissa gränssnitt och förvaltning. Utred produktstöd, objekt och tjänster, säkerhet samt kompatibilitet."
      ],
      [
        "En förmedlande gateway mellan system med olika protokoll.",
        "Kan behålla befintlig teknik. Utred informationsförlust, felhantering, tillgänglighet, skrivfunktioner och ansvar för gatewayen."
      ],
      [
        "En kombination av direkt integration och separata dataflöden.",
        "Kan passa skilda funktionsbehov. Utred vilken information och styrning som går via respektive väg, beroenden, kompetens och verifiering."
      ]
    ]
  },
  {
    "type": "knowledge",
    "focus": "Maskinsäkerhet, digital påverkan och arbetssäkerhet möts när en befintlig styrfunktion förändras.",
    "q": "Vilket underlag behövs för att bedöma om styrbytet kan medföra nytt tillverkaransvar enligt maskinförordningen?",
    "answers": [
      [
        "Komponentförteckning, CE-märkningar och provning av den nya DUC:en.",
        "Viktigt underlag, men komponenternas överensstämmelse avgör inte i sig om maskinen har ändrats väsentligt."
      ],
      [
        "Jämförelse av ändringen före och efter mot kriterierna i artikel 3.16.",
        "Bedöm ändringens art, nya eller ökade risker och vilka åtgärder som krävs. Artikel 18 kan bli relevant om kriterierna är uppfyllda; sakkunnig kontroll behövs."
      ],
      [
        "En jämförelse av driftfunktionerna och kontroll av att aggregatets kapacitet är oförändrad.",
        "Funktion och kapacitet är relevanta men oförändrad normaldrift utesluter inte påverkan på skydd eller andra risker."
      ]
    ]
  },
  {
    "type": "knowledge",
    "focus": "Beställarens behov av kompatibilitet behöver möta upphandlingens regler och verifierbar funktion.",
    "q": "Vilket underlag bör beställaren ta fram för ett proportionerligt kompatibilitetskrav?",
    "answers": [
      [
        "En lista över befintliga fabrikat, reservdelar och serviceavtal som utgångspunkt för samma fabrikat.",
        "Det kan bidra till behovsanalysen, men befintligt fabrikat är inte i sig tillräckligt för att begränsa konkurrensen."
      ],
      [
        "En lista över standardiserade protokoll som kan accepteras utan särskilt funktionstest.",
        "Standardiserad kommunikation talar för möjlig integration, men säger inte att alternativen faktiskt är likvärdiga."
      ],
      [
        "Funktions- och kompatibilitetskrav som motiveras av behov och prövas mot likvärdiga lösningar.",
        "Det ger underlag för en saklig bedömning. Beskriv och verifiera nödvändiga funktioner, säkerhet och förvaltningsbehov enligt tillämpliga regler."
      ]
    ]
  },
  {
    "type": "tradeoff",
    "focus": "Interoperabilitet är inte samma sak som rådighet; kostnad, förändringsbarhet, kompetens och säkerhet behöver värderas tillsammans.",
    "q": "Vilket förvaltningsupplägg skulle du utreda inför en framtida ändring?",
    "answers": [
      [
        "Styrning i beställarens automationssystem med tillgång till redigerbara program och dokumentation.",
        "Kan ge hög ändringsfrihet och möjlighet till delutbyte. Utred kompetens, verktyg, avtal, återställning och ansvar för ändrad funktion."
      ],
      [
        "Inbyggd styrning med avtalad service och dokumenterat informationsgränssnitt.",
        "Kan ge tydlig produktservice och ansvar. Utred tillgång till ändringar, reservdelar, supporttid och funktion vid leverantörsbyte."
      ],
      [
        "En kombination där viss styrning hanteras av aggregatet och övrig funktion av fastighetsägaren.",
        "Kan fördela rådighet efter behov. Utred gränssnitt, ändringsansvar, säkerhet och hur hela systemet verifieras."
      ]
    ]
  }
];
if (scenarioLearning.length !== window.FA.cases.length) throw new Error('Scenariometadata saknas');
window.FA.cases.forEach((scenario,i)=>Object.assign(scenario,scenarioLearning[i]));

// Pedagogiska exempel på IT/OT-gränser och externa tjänster.
window.FA.visuals.cloud = {
  "title": "IT, OT och systemmiljöer",
  "intro": "IT hanterar information och digitala arbetsprocesser. OT övervakar och styr fysiska processer. Båda behöver informationssäkerhet, men ett OT-avbrott kan också få konsekvenser för byggnadens funktion, drift och säkerhet.",
  "it": {
    "title": "IT – Information Technology",
    "description": "Verksamhetssystem, arbetsstationer, dokumenthantering och rapportering. Fokus på säker och tillgänglig information."
  },
  "ot": {
    "title": "OT – Operational Technology",
    "description": "BMS, DUC/PLC, givare och styrd utrustning. Fokus på säker, tillförlitlig fysisk funktion."
  },
  "environmentIntro": "Börja med att skilja funktion från placering. IT och OT beskriver vad systemen gör; moln, interna servrar och edge beskriver var beräkning och lagring sker.",
  "environments": [
    [
      "cloud",
      "Molnmiljö",
      "Möjlig extern miljö för applikationer, lagring och beräkning. Molntjänster kan stödja både IT och OT.",
      [
        "Molnapplikationer",
        "Lagring"
      ]
    ],
    [
      "it",
      "IT-miljö",
      "Stöd för organisationens information och digitala arbetsprocesser.",
      [
        "Arbetsstationer",
        "Verksamhetssystem",
        "Fastighetsförvaltning"
      ]
    ],
    [
      "server",
      "Intern servermiljö",
      "Applikationer, databaser, virtuella servrar och integrationer i egen driftmiljö. Kan omfatta både IT- och OT-zoner.",
      [
        "Applikationsservrar",
        "Databaser",
        "Integrationer"
      ]
    ],
    [
      "network",
      "Nätverksinfrastruktur",
      "Nätverk förbinder och avgränsar miljöer; switchar, routrar, brandväggar och gateways kan ingå.",
      [
        "Nätverkszoner",
        "Brandväggar",
        "Gateways"
      ]
    ],
    [
      "ot",
      "OT-miljö",
      "Övervakning och styrning av byggnadens fysiska funktion. BMS kan exempelvis köras i intern servermiljö men funktionellt tillhöra OT.",
      [
        "BMS / SCADA",
        "DUC / PLC",
        "Fältutrustning"
      ]
    ],
    [
      "edge",
      "Edge",
      "Databehandling nära processen, exempelvis i en lokal gateway eller styrenhet."
    ]
  ],
  "placementFunctions": [
    "Energioptimering",
    "Dataanalys",
    "AI-tjänster"
  ],
  "placements": [
    [
      "local",
      "Lokal (on-premises)",
      [
        "server",
        "server",
        "server"
      ],
      "Funktioner körs i egen servermiljö; drift, underhåll och kapacitet behöver hanteras."
    ],
    [
      "cloud",
      "Molnbaserad",
      [
        "cloud",
        "cloud",
        "cloud"
      ],
      "Externa beräkningar; utred informationsutbyte, beroenden och lokal funktion vid bortfall."
    ],
    [
      "edge",
      "Edge",
      [
        "edge",
        "edge",
        "edge"
      ],
      "Beräkning nära processen, förutsatt att utrustningen har tillräcklig kapacitet och stöd för funktionerna."
    ],
    [
      "hybrid",
      "Hybrid",
      [
        "server",
        "cloud",
        "edge"
      ],
      "Funktionerna fördelas mellan miljöerna. Andra kombinationer är möjliga."
    ]
  ],
  "placementNote": "Illustrativa alternativ, inte en nätverksritning eller rekommendation. Placering, kommunikationsvägar och säkerhetszoner behöver bestämmas separat utifrån funktion, risk, robusthet, rådighet och förvaltning.",
  "boundary": "Kontrollerad nätverksgräns – brandväggar, avgränsade trafikflöden och vid behov mellanliggande zon (DMZ) eller integrationsgateway.",
  "principle": "Skilj på vem som initierar nätverksanslutningen, vilken information som går i varje riktning och vilka ändringar som är tillåtna. En utgående anslutning kan bära svar eller kommandon tillbaka. Utgående trafik är därför inte samma sak som enkelriktat informationsflöde eller en garanti för säkerhet.",
  "note": "Principiellt exempel, inte en nätverksritning. IT och molntjänster är separata möjliga kommunikationsparter; molntrafik behöver inte gå genom verksamhetens IT-system. Ingen direkt internetexponering av OT förutsätts. Placering av gateway, zoner och ansvar bestäms genom riskbedömning, projektering och avtal.",
  "modes": [
    {
      "id": "read",
      "title": "Dataöverföring",
      "external": "Molnbaserad analys",
      "arrow": "↑",
      "flow": "Mätvärden och driftinformation ut",
      "initiation": "Exempel: en avgränsad integrationskomponent initierar anslutning utåt. Nätverkssvar kan komma tillbaka; tjänsten behöver inte få skrivrätt till OT.",
      "authorization": "Begränsa dataurval, mottagare och identitet. Läsbehörighet till avtalade objekt; ingen automatisk rätt att ändra styrvärden.",
      "failure": "Lokal drift fortsätter enligt avsedd funktion; analys och rapportering kan tillfälligt utebli.",
      "verify": "Prova vilka uppgifter som kan läsas, att oavsedd skrivning nekas och vad som händer vid avbrott.",
      "topicIds": [
        "iec62443",
        "nis2",
        "iso27001",
        "gdpr",
        "bestallarkrav"
      ]
    },
    {
      "id": "write",
      "title": "Extern optimering",
      "external": "Molnbaserad energioptimering",
      "arrow": "↕",
      "flow": "Driftdata ut – börvärdesförslag tillbaka",
      "initiation": "Exempel: en lokal integrationskomponent upprättar en anslutning utåt och hämtar förslag eller tar emot dem över etablerad kommunikation. Externa initiativ ska inte förutsättas.",
      "authorization": "Avtala vilka värden som får påverkas. Lokala behörigheter, gränser, giltighetstid och förreglingar behöver verifieras; ett förslag kan också kräva mänskligt godkännande.",
      "failure": "Vid kommunikationsbortfall eller ogiltigt förslag används en verifierad lokal reservstrategi enligt funktionskraven.",
      "verify": "Prova avsedda läs- och skrivobjekt, nekad otillåten ändring, gränsvärden, giltighet, bortfall och återgång.",
      "topicIds": [
        "iec62443",
        "nis2",
        "cer",
        "iso52120",
        "epbd",
        "ai",
        "cra",
        "bestallarkrav"
      ]
    },
    {
      "id": "remote",
      "title": "Fjärrservice",
      "external": "Extern servicepartner",
      "arrow": "↕",
      "flow": "Avgränsad fjärråtkomst för ett godkänt uppdrag",
      "initiation": "Exempel: extern tekniker autentiseras via en kontrollerad åtkomsttjänst eller mellanliggande gateway. Åtkomstens nätverksväg bedöms separat från vad teknikern får göra.",
      "authorization": "Avgränsa identitet, tid, åtkomliga system och uppdrag. Hantera autentisering, godkännande, loggning och återkallande av behörighet.",
      "failure": "Service kan behöva pausa eller utföras på plats; OT ska hantera bortfallet enligt avtalad funktion.",
      "verify": "Prova tillåten respektive nekad åtkomst, loggning, återkallande och avbrott tillsammans med IT/OT-ansvariga.",
      "topicIds": [
        "iec62443",
        "nis2",
        "iso27001",
        "iso27005",
        "iso27002",
        "iec62443-2-4",
        "cer",
        "contract",
        "bestallarkrav"
      ]
    }
  ],
  "architectureIntro": "Samma behov kan lösas på olika sätt. Jämför vägen in och ut, vad en ansluten enhet kan nå och vad som kan hända om den tas över. Pilarna visar exempel på informationsvägar; de är inte i sig bevis på behörighet eller angrepp.",
  "architectures": [
    {
      "id": "inbound",
      "title": "1. Anslutning utifrån",
      "summary": "En extern tjänst eller tekniker begär kontakt med en lokal tjänst.",
      "path": [
        [
          "Extern tjänst",
          "Startar anslutningen ↓"
        ],
        [
          "Brandvägg / åtkomsttjänst",
          "Tillåten kommunikation ↕"
        ],
        [
          "Lokal server eller utrustning",
          ""
        ]
      ],
      "reach": "Avgörs av var anslutningen slutar och vilka andra system den lokala mottagaren når.",
      "risk": "Om den exponerade tjänsten eller ett konto tas över kan angriparen få åtkomst till det som tjänsten och kontot når.",
      "check": "Begränsa mottagare, identiteter, behörigheter och nätverksvägar. Direkt exponering av OT bör undvikas."
    },
    {
      "id": "outbound",
      "title": "2. Utgående anslutning med bred OT-åtkomst",
      "summary": "En lokal integrationsserver kontaktar molnet. Brandväggen behöver inte tillåta nya anslutningar utifrån för att kommandon ska kunna komma tillbaka i den etablerade anslutningen.",
      "path": [
        [
          "Molntjänst",
          "Driftdata ↑  ·  svar eller kommandon ↓"
        ],
        [
          "Brandvägg",
          "Anslutningen startas inifrån ↑"
        ],
        [
          "Integrationsserver i OT-nätet",
          "Kan nå flera system ↕"
        ],
        [
          "BMS, DUC/PLC och andra OT-enheter",
          ""
        ]
      ],
      "reach": "Servern har i detta exempel nätverksåtkomst till många OT-enheter. Det är inte samma sak som att den har behörighet att styra dem.",
      "risk": "Om en obehörig tar kontroll över integrationsservern kan den användas för att försöka nå andra system. En utgående anslutning är inte i sig ett skydd mot detta.",
      "check": "Kontrollera vilka nätverksmål servern faktiskt når och vilka funktioner molntjänsten kan påverka."
    },
    {
      "id": "segmented",
      "title": "3. Utgående anslutning via en avskild integrationsserver",
      "summary": "Molnleverantören har en lokal integrationsserver hos fastighetsägaren, men utanför OT-nätet. Servern startar själv anslutningen till molnet och kan både skicka driftdata och hämta exempelvis nya börvärdesförslag. Den får bara kommunicera med en bestämd tjänst på BMS-servern.",
      "path": [
        [
          "Molntjänst",
          "Skickar driftdata ↑ · hämtar förslag ↓"
        ],
        [
          "Brandvägg",
          "Anslutning startas inifrån ↑"
        ],
        [
          "Lokal integrationsserver – separat nät, utanför OT",
          "Förbindelse med certifikat ↕"
        ],
        [
          "Brandvägg / begränsad nätverksväg",
          "Endast BMS-serverns adress och avtalad port ↕"
        ],
        [
          "BMS – API med begränsad läs- och skrivrätt",
          "BMS förmedlar endast tillåtna ändringar inom OT ↕"
        ],
        [
          "DUC/PLC och övriga OT-enheter – ingen direkt väg från integrationsservern",
          ""
        ]
      ],
      "reach": "Servern saknar direkt anslutning till OT-nätet. Brandväggen tillåter endast kommunikation till BMS-serverns bestämda nätverksadress och port. En krypterad förbindelse med certifikat kontrollerar identiteten. BMS erbjuder ett API (ett gränssnitt för informationsutbyte mellan program) där ett särskilt konto eller en systemidentitet bara får läsa och skriva avtalade värden, exempelvis läsa temperaturer och ändra vissa börvärden. Certifikatet i sig ger inga sådana behörigheter.",
      "risk": "Om en obehörig tar kontroll över integrationsservern kan den inte direkt kontakta DUC/PLC eller andra OT-enheter när avgränsningen fungerar som avsett. Detta begränsar risken jämfört med exempel 2. BMS-gränssnittet kan fortfarande missbrukas inom tillåtna rättigheter eller genom säkerhetsbrister. Lokala driftgränser och skydd behövs därför fortfarande.",
      "check": "Prova att servern bara når BMS på avtalad port och inte andra OT-enheter, att certifikat kontrolleras och att API:t nekar läsning och skrivning av andra värden. Prova även lokala styrgränser och fortsatt funktion när molntjänsten försvinner."
    },
    {
      "id": "oneway",
      "title": "4. Enkelriktad överföring",
      "summary": "När behovet bara är att föra ut mätvärden kan en verifierad enkelriktad överföring användas, exempelvis via en datadiod.",
      "path": [
        [
          "Extern analys",
          "Endast data upp ↑"
        ],
        [
          "Enkelriktad gateway / datadiod",
          "Ingen returväg genom denna förbindelse ↑"
        ],
        [
          "OT – datakälla",
          ""
        ]
      ],
      "reach": "Ingen returtrafik genom den enkelriktade förbindelsen. Läsbehörighet via vanlig dubbelriktad kommunikation är inte samma sak.",
      "risk": "Denna väg begränsar möjligheten att påverka OT utifrån, men andra anslutningar, lokal utrustning och dataläckage måste fortfarande bedömas.",
      "check": "Verifiera verklig enkelriktning och utred service, datakvalitet och avbrott."
    },
    {
      "id": "cellular",
      "title": "5. Leverantörens egen anslutning via mobilnät",
      "summary": "En leverantör installerar ett GSM-, 4G- eller 5G-modem för fjärrservice. Kommunikationsvägen kan ligga utanför fastighetsägarens ordinarie brandvägg och åtkomstkontroll.",
      "path": [
        [
          "Leverantörens fjärrservice",
          "Mobilnät / eventuell skyddad anslutning ↕"
        ],
        [
          "Mobilrouter eller modem",
          "Separat väg förbi ordinarie brandvägg ↕"
        ],
        [
          "Leverantörens utrustning",
          "Om även ansluten till OT: möjlig väg vidare ↕"
        ],
        [
          "OT-nät – BMS och andra enheter",
          ""
        ]
      ],
      "reach": "Om utrustningen inte har någon anslutning till OT-nätet saknar den en direkt väg till övriga OT-enheter. Om den är ansluten både via mobilnätet och till OT-nätet finns en möjlig väg vidare.",
      "risk": "Om en obehörig tar kontroll över utrustningen kan den användas för att försöka nå andra enheter i OT-nätet, exempelvis BMS eller DUC/PLC. Det kan ske även om utrustningen inte är avsedd att förmedla trafik mellan näten. Vilka system som kan nås och påverkas beror på hur nätet och behörigheterna är utformade.",
      "check": "Kartlägg även modem och separata anslutningar, inklusive privata mobilnät och skyddade fjärranslutningar. Verifiera nätverksgränser, åtkomst och möjlighet att spärra eller koppla bort vägen. Även avskild utrustning kan påverka byggnadens funktion."
    },
    {
      "id": "managed",
      "title": "6. Gemensamt kontrollerad fjärrservice",
      "summary": "Leverantören får serviceåtkomst via en av fastighetsägaren förvaltad tjänst. Anslutningen kan exempelvis gå via en särskild server som kontrollerar åtkomsten.",
      "path": [
        [
          "Leverantörens tekniker",
          "Identifiering och godkänt uppdrag ↓"
        ],
        [
          "Kontrollerad fjärråtkomst",
          "Avgränsad väg ↕"
        ],
        [
          "Utpekad OT-utrustning",
          ""
        ]
      ],
      "reach": "Åtkomsten avgränsas till de system, funktioner och tider som uppdraget behöver.",
      "risk": "Även en kontrollerad åtkomsttjänst kan bli en angreppspunkt. Skillnaden är att åtkomsten kan avgränsas, övervakas och återkallas centralt.",
      "check": "Kontrollera säker inloggning med flera steg, godkännande, loggning, behörigheter, möjlighet att stänga åtkomsten och vad som händer vid avbrott."
    }
  ],
  "terms": [
    [
      "Brandvägg",
      "En kontrollpunkt som tillåter eller stoppar nätverkstrafik enligt regler. Den bedömer inte automatiskt om ett styrkommando är lämpligt."
    ],
    [
      "Segmentering och DMZ",
      "Att dela upp nätet i separata områden med kontrollerade förbindelser. En DMZ är en mellanliggande zon, exempelvis för en integration."
    ],
    [
      "Certifikat och behörighet",
      "Certifikatet hjälper till att styrka identitet. Behörigheten avgör vad en part får läsa eller ändra. Kryptering, identitet och rättigheter är olika skydd."
    ],
    [
      "Enhet ansluten till två nätverk",
      "En enhet som har kontakt med exempelvis mobilnätet och OT-nätet samtidigt. Om en obehörig tar kontroll över enheten kan den bli en väg vidare till andra system. Det betyder inte att alla andra system automatiskt blir tillgängliga."
    ],
    [
      "Konsekvensområde",
      "Vilka system och funktioner som kan påverkas om en enhet eller ett konto tas över."
    ]
  ],
  "questions": [
    "Vem startar anslutningen – och kan svar eller kommandon komma tillbaka?",
    "Vilka nätverk och enheter går faktiskt att nå, även via mobilnät eller andra separata vägar?",
    "Vem får läsa eller ändra vad, och hur kontrolleras identiteten?",
    "Vad kan påverkas om en enhet tas över eller kommunikationen försvinner?",
    "Vem ansvarar för att övervaka, begränsa, prova och återkalla åtkomsten?"
  ],
  "architectureNote": "Exemplen kan kombineras. ISO/IEC 27005 kan stödja bedömningen av vad ett avbrott eller en felaktig ändring betyder för verksamheten. ISO/IEC 27002 ger stöd för val av skydd. Med IEC 62443-3-2 kan projektet fördjupa bedömningen av berörda styrsystem och kommunikationsvägar.",
  "sources": [
    ["Cybersäkerhetslag (2025:1506), 2 kap. 3 § – för verksamheter som omfattas", "https://www.riksdagen.se/sv/dokument-och-lagar/dokument/svensk-forfattningssamling/cybersakerhetslag-20251506_sfs-2025-1506/"],
    ["SIS – SS-EN IEC 62443-3-2, riskbedömning av styrsystem", "https://www.sis.se/produkter/informationsteknik-kontorsutrustning/itsakerhet/ss-en-iec-62443-3-2/"]
  ]
};
window.FA.cases.push({
  "id": "molnoptimering",
  "title": "Molntjänst i en fastighetsägares OT-miljö",
  "intro": "En fastighetsägare vill ansluta en extern energioptimeringstjänst. Leverantören behöver mätvärden och föreslår även att tjänsten ska kunna ändra vissa börvärden. Fastighetens funktion ska kunna upprätthållas vid avbrott.",
  "steps": [
    [
      "bestallarkrav",
      "Fastställ nyttan, vilka data och funktioner som faktiskt behöver vara tillgängliga."
    ],
    [
      "iec62443",
      "Kartlägg IT/OT-gränser, anslutningsinitiativ, trafikflöden, nätverksräckvidd, identiteter, behörigheter och lokala begränsningar. Jämför bred OT-åtkomst med en avskild integrationszon; inventera även separata servicevägar via mobilnät."
    ],
    [
      "nis2",
      "Bedöm verksamhetens tillämpliga risk- och leverantörskrav."
    ],
    [
      "gdpr",
      "Kontrollera om uppgifterna innehåller personuppgifter och vilka data som får delas."
    ],
    [
      "cer",
      "Bedöm konsekvenser av avbrott, återställning och reservdrift."
    ],
    [
      "ai",
      "Om tjänsten använder AI, bedöm avsedd användning och tillämpliga skyldigheter."
    ],
    [
      "contract",
      "Avtala åtkomst, lokala gränser, support, återkallande och samordnad verifiering."
    ]
  ],
  "type": "tradeoff",
  "focus": "Energinytta, informationssäkerhet, lokal rådighet och robusthet behöver vägas tillsammans. Utgående anslutning, nätverksräckvidd och skrivrätt är olika frågor. Bedöm konsekvensen av att integrationsservern eller en separat serviceväg tas över.",
  "q": "Vilket integrationsupplägg skulle du utreda för att uppnå energieffektivisering?",
  "answers": [
    [
      "Läsbehörighet och analys; driftpersonalen beslutar om ändringar.",
      "Kan begränsa extern påverkan och ge lokal kontroll. Utred vilka data som behövs, arbetsbelastning och hur analysresultat omsätts i drift."
    ],
    [
      "Börvärdesförslag från molnet; en lokal funktion eller operatör godkänner ändringar.",
      "Kan förena automatiserad analys med lokal kontroll. Utred gränser, giltighet, åtkomst, ansvar och hur bortfall hanteras."
    ],
    [
      "Avgränsad automatiserad skrivning genom ett kontrollerat integrationsgränssnitt.",
      "Kan minska manuell hantering men ger tjänsten större påverkan. Utred behov, behörigheter, lokala förreglingar, reservstrategi och verifiering av tillåten respektive otillåten påverkan."
    ]
  ]
});

// Katalogkontroll. SIS anger utgåvenummer och datum för respektive publikation.
// Nycklarna motsvarar kravposter, protokoll eller livscykelvyn.
const catalogue = {
  "iso52120": [
    {
      status: 'Gällande', checked: '2026-12-14',
      designation: "SS-EN ISO 52120-1:2022",
      edition: 1,
      approved: "2022-03-16",
      sis: "https://www.sis.se/produkter/byggnadsmaterial-och-byggnader/skydd-av-och-i-byggnader/varmeisolering/SS-EN-ISO-52120-12022/",
      original: "ISO 52120-1:2021",
      correction: "ISO anger en rättad version från september 2022."
    },
  ],
  "iso50001": [
    {
      status: 'Gällande', checked: '2026-12-14',
      designation: "SS-EN ISO 50001:2018",
      edition: 2,
      approved: "2018-12-12",
      sis: "https://www.sis.se/produkter/foretagsorganisation/foretagsorganisation-och-foretagsledning-ledningssystem/ledningssystem/ss-en-iso-5000120182/",
      original: "ISO 50001:2018",
    },
    {
      status: 'Gällande', checked: '2026-12-14',
      designation: "SS-EN ISO 50001:2018/A1:2024",
      edition: 1,
      approved: "2024-12-03",
      sis: "https://www.sis.se/produkter/foretagsorganisation/foretagsorganisation-och-foretagsledning-ledningssystem/ledningssystem/SS-EN-ISO-500012018A12024/",
      original: "ISO 50001:2018/Amd 1:2024",
      kind: "Tillägg"
    },
  ],
  "bacs": [
    {
      status: 'Gällande', checked: '2026-12-14',
      designation: "SS-EN ISO 16484-1:2024",
      edition: 2,
      approved: "2024-06-14",
      sis: "https://www.sis.se/produkter/informationsteknik-kontorsutrustning/ittillampningar/ovrigt/ss-en-iso-16484-12024/",
      original: "ISO 16484-1:2024",
    },
    {
      status: 'Gällande', checked: '2026-12-14',
      designation: "SS-EN ISO 16484-2:2025",
      edition: 2,
      approved: "2025-02-05",
      sis: "https://www.sis.se/produkter/byggnadsmaterial-och-byggnader/bygginstallationer/allmant/ss-en-iso-16484-22025/",
      original: "ISO 16484-2:2025",
    },
    {
      status: 'Gällande', checked: '2026-12-14',
      designation: "SS-EN ISO 16484-3:2005",
      edition: 1,
      approved: "2005-07-12",
      sis: "https://www.sis.se/produkter/informationsteknik-kontorsutrustning/ittillampningar/ittillampningar-inom-bygg-och-anlaggningsindustri/sseniso1648432005/",
      original: "ISO 16484-3:2005",
    },
    {
      status: 'Gällande', checked: '2026-12-14',
      designation: "SS-EN ISO 16484-6:2026",
      edition: 6,
      approved: "2026-04-16",
      sis: "https://www.sis.se/produkter/informationsteknik-kontorsutrustning/ittillampningar/ittillampningar-inom-bygg-och-anlaggningsindustri/ss-en-iso-16484-62026/",
      original: "ISO 16484-6:2026",
    },
  ],
  "bacnet": [
    {
      status: 'Gällande', checked: '2026-12-14',
      designation: "SS-EN ISO 16484-5:2026",
      edition: 8,
      approved: "2026-08-26",
      sis: "https://www.sis.se/produkter/informationsteknik-kontorsutrustning/ittillampningar/ovrigt/ss-en-iso-16484-52026/",
      original: "ISO 16484-5:2026",
    },
  ],
  "iso27001": [
    {
      status: 'Gällande', checked: '2026-12-14',
      designation: "SS-EN ISO/IEC 27001:2023",
      edition: 2,
      approved: "2023-08-14",
      sis: "https://www.sis.se/produkter/informationsteknik-kontorsutrustning/allmant/ss-en-isoiec-270012023/",
      original: "ISO/IEC 27001:2022",
    },
    {
      status: 'Gällande', checked: '2026-12-14',
      designation: "SS-EN ISO/IEC 27001:2023/A1:2024",
      edition: 1,
      approved: "2024-09-11",
      sis: "https://www.sis.se/produkter/informationsteknik-kontorsutrustning/allmant/ss-en-isoiec-270012023a12024/",
      original: "ISO/IEC 27001:2022/Amd 1:2024",
      kind: "Tillägg"
    },
  ],
  "iso27002": [
    {
      status: 'Gällande', checked: '2026-12-14',
      designation: "SS-EN ISO/IEC 27002:2022",
      edition: 2,
      approved: "2022-11-21",
      sis: "https://www.sis.se/produkter/informationsteknik-kontorsutrustning/allmant/ss-en-isoiec-270022022/",
      original: "ISO/IEC 27002:2022",
    },
  ],
  "iso27005": [
    {
      status: 'Gällande', checked: '2026-12-14',
      designation: "SS-EN ISO/IEC 27005:2024",
      edition: 1,
      approved: "2024-08-12",
      sis: "https://www.sis.se/produkter/informationsteknik-kontorsutrustning/itsakerhet/ss-en-isoiec-270052024/",
      original: "ISO/IEC 27005:2022",
    },
  ],
  "iec62443-1-1": [
    {
      status: 'Gällande', checked: '2026-12-14',
      designation: "SEK TS 62443-1-1:2019",
      edition: 1,
      approved: "2019-09-18",
      sis: "https://www.sis.se/produkter/produktionsteknik/industriell-processtyrning/matning-och-styrning-av-industriella-processer/sek-ts-62443-1-1/",
      sek: "https://elstandard.se/documents/preview/2136101",
      original: "IEC TS 62443-1-1:2009",
    },
  ],
  "iec62443-2-1": [
    {
      status: 'Gällande', checked: '2026-12-14',
      designation: "SS-EN IEC 62443-2-1:2025",
      edition: 1,
      approved: "2025-05-07",
      sis: "https://www.sis.se/produkter/produktionsteknik/industriell-processtyrning/matning-och-styrning-av-industriella-processer/ss-en-iec-62443-2-12025/",
      sek: "https://elstandard.se/standard/3615401",
      original: "IEC 62443-2-1:2024",
    },
  ],
  "iec62443-2-3": [
    {
      status: 'Gällande', checked: '2026-12-14',
      designation: "IEC TR 62443-2-3:2015",
      edition: 1,
      approved: "2015-06-30",
      sis: "https://www.sis.se/produkter/produktionsteknik/industriell-processtyrning/matning-och-styrning-av-industriella-processer/iectr62443232015/",
      original: "IEC TR 62443-2-3:2015",
      url: "https://webstore.iec.ch/en/publication/22811",
      internationalOnly: true
    },
  ],
  "iec62443-2-4": [
    {
      status: 'Gällande', checked: '2026-12-14',
      designation: "SS-EN IEC 62443-2-4:2024",
      edition: 2,
      approved: "2024-09-25",
      sis: "https://www.sis.se/produkter/produktionsteknik/industriell-processtyrning/matning-och-styrning-av-industriella-processer/ss-en-iec-62443-2-4-utg-22024/",
      sek: "https://elstandard.se/standard/3302301",
      original: "IEC 62443-2-4:2023",
    },
  ],
  "iec62443-3-2": [
    {
      status: 'Gällande', checked: '2026-12-14',
      designation: "SS-EN IEC 62443-3-2:2020",
      edition: 1,
      approved: "2020-12-16",
      sis: "https://www.sis.se/produkter/informationsteknik-kontorsutrustning/itsakerhet/ss-en-iec-62443-3-2/",
      sek: "https://elstandard.se/standard/2579001",
      original: "IEC 62443-3-2:2020",
    },
  ],
  "iec62443-3-3": [
    {
      status: 'Gällande', checked: '2026-12-14',
      designation: "SS-EN IEC 62443-3-3:2019",
      edition: 1,
      approved: "2019-06-12",
      sis: "https://www.sis.se/produkter/informationsteknik-kontorsutrustning/natarkitekturer/ss-en-iec-62443-3-3/",
      sek: "https://elstandard.se/documents/preview/2115501",
      original: "IEC 62443-3-3:2013",
      correction: "IEC 62443-3-3:2013/COR1:2014 ingår i IEC:s exemplar."
    },
    {
      status: 'Gällande', checked: '2026-12-14',
      designation: "SS-EN IEC 62443-3-3 AC 1",
      edition: 1,
      approved: "2019-11-13",
      sis: "https://www.sis.se/produkter/produktionsteknik/industriell-processtyrning/matning-och-styrning-av-industriella-processer/ss-en-iec-62443-3-3-ac-1/",
      kind: "Rättelse"
    },
  ],
  "iec62443-4-1": [
    {
      status: 'Gällande', checked: '2026-12-14',
      designation: "SS-EN IEC 62443-4-1:2018",
      edition: 1,
      approved: "2018-10-17",
      sis: "https://www.sis.se/produkter/produktionsteknik/industriell-processtyrning/matning-och-styrning-av-industriella-processer/ss-en-iec-62443-4-1/",
      sek: "https://elstandard.se/standard/2016801",
      original: "IEC 62443-4-1:2018",
    },
  ],
  "iec62443-4-2": [
    {
      status: 'Gällande', checked: '2026-12-14',
      designation: "SS-EN IEC 62443-4-2:2019",
      edition: 1,
      approved: "2019-06-12",
      sis: "https://www.sis.se/produkter/produktionsteknik/industriell-processtyrning/matning-och-styrning-av-industriella-processer/ss-en-iec-62443-4-2/",
      original: "IEC 62443-4-2:2019",
      correction: "IEC 62443-4-2:2019/COR1:2022",
      correctionUrl: "https://webstore.iec.ch/en/publication/77193"
    },
  ],
  "cer": [
    {
      status: 'Gällande', checked: '2026-12-14',
      designation: "SS-EN ISO 22301:2019",
      edition: 2,
      approved: "2019-11-11",
      sis: "https://www.sis.se/produkter/foretagsorganisation/foretagsorganisation-och-foretagsledning-ledningssystem/foretagsorganisation/ss-en-iso-223012019/",
      original: "ISO 22301:2019",
    },
    {
      status: 'Gällande', checked: '2026-12-14',
      designation: "SS-EN ISO 22301:2019/A1:2024",
      edition: 1,
      approved: "2024-11-06",
      sis: "https://www.sis.se/produkter/ledningssystem-e07b0fe8/samhallssakerhet/ss-en-iso-223012019a12024/",
      original: "ISO 22301:2019/Amd 1:2024",
      kind: "Tillägg"
    },
  ],
  "ai": [
    {
      status: 'Gällande', checked: '2026-12-14',
      designation: "SS-EN ISO/IEC 42001:2026",
      edition: 2,
      approved: "2026-03-18",
      sis: "https://www.sis.se/produkter/foretagsorganisation/foretagsorganisation-och-foretagsledning-ledningssystem/ledningssystem/ss-en-isoiec-420012026/",
      original: "ISO/IEC 42001:2023",
    },
    {
      status: 'Gällande', checked: '2026-12-14',
      designation: "SS-EN ISO/IEC 23894:2024",
      edition: 1,
      approved: "2024-02-26",
      sis: "https://www.sis.se/produkter/informationsteknik-kontorsutrustning/allmant/ss-en-isoiec-238942024/",
      original: "ISO/IEC 23894:2023",
    },
  ],
  "opcua": [
    {
      status: 'Gällande', checked: '2026-12-14',
      designation: "SS-EN IEC 62541-1:2026",
      edition: 1,
      approved: "2026-11-18",
      sis: "https://www.sis.se/produkter/produktionsteknik/industriell-processtyrning/ss-en-iec-62541-12026/",
      original: "IEC 62541-1:2025",
    },
  ],
  "iso12100": [
    {
      status: 'Gällande', checked: '2026-12-14',
      designation: "SS-EN ISO 12100:2010",
      edition: 1,
      approved: "2010-11-22",
      sis: "https://www.sis.se/produkter/terminologi-och-dokumentation/ordlistor/miljo-och-halsoskydd/sseniso121002010/",
      original: "ISO 12100:2010",
    },
  ],
  "iso13849": [
    {
      status: 'Gällande', checked: '2026-12-14',
      designation: "SS-EN ISO 13849-1:2023",
      edition: 4,
      approved: "2023-05-23",
      sis: "https://www.sis.se/produkter/miljo-och-halsoskydd-sakerhet/maskinsakerhet/ss-en-iso-13849-12023/",
      original: "ISO 13849-1:2023",
    },
    {
      status: 'Gällande', checked: '2026-12-14',
      designation: "SS-EN ISO 13849-2:2012",
      edition: 3,
      approved: "2012-10-25",
      sis: "https://www.sis.se/produkter/maskinsakerhet-3f1691ec/sakerhetsaspekter-skyddsanordningar/ss-en-iso-13849-22012/",
      original: "ISO 13849-2:2012",
    },
  ],
  "en50742": [
    {
      status: 'Gällande', checked: '2026-12-20',
      designation: "SS-EN 50742:2026", edition: 1, approved: "2026-12-15",
      sis: "https://www.sis.se/produkter/miljo-och-halsoskydd-sakerhet/maskinsakerhet/ss-en-507422026/",
      original: "EN 50742:2026"
    }
  ],
  "iec62061": [
    {
      status: 'Gällande', checked: '2026-12-14',
      designation: "SS-EN IEC 62061:2021",
      edition: 2,
      approved: "2021-11-17",
      sis: "https://www.sis.se/produkter/produktionsteknik/industriell-processtyrning/matning-och-styrning-av-industriella-processer/ss-en-iec-62061-utg-22021/",
      sek: "https://elstandard.se/standard/2810201",
      original: "IEC 62061:2021",
      url: "https://webstore.iec.ch/en/publication/112847",
      consolidated: true
    },
    {
      status: 'Gällande', checked: '2026-12-14',
      designation: "SS-EN IEC 62061:2021/A1:2024",
      edition: 2,
      approved: "2024-10-23",
      sis: "https://www.sis.se/produkter/miljo-och-halsoskydd-sakerhet/maskinsakerhet/ss-en-iec-62061-utg-22021a12024/",
      original: "IEC 62061:2021/AMD1:2024",
      url: "https://webstore.iec.ch/en/publication/112847",
      kind: "Tillägg",
      consolidated: true
    },
    {
      status: 'Gällande', checked: '2026-12-14',
      designation: "SS-EN IEC 62061:2021/A2:2026",
      edition: 2,
      approved: "2026-09-23",
      sis: "https://www.sis.se/produkter/produktionsteknik/industriell-processtyrning/ovriga-system/ss-en-iec-620612021a22026/",
      sek: "https://elstandard.se/standard/3820701",
      original: "IEC 62061:2021/AMD2:2026",
      url: "https://webstore.iec.ch/en/publication/112847",
      kind: "Tillägg",
      consolidated: true
    },
  ],
  "iec60204": [
    {
      status: 'Gällande', checked: '2026-12-14',
      designation: "SS-EN 60204-1:2018",
      edition: 4,
      approved: "2018-12-12",
      sis: "https://www.sis.se/produkter/elektroteknik-24c2329a/allmant/ss-en-60204-1-elektroniskt-format/",
      sek: "https://elstandard.se/standard/2037401",
      original: "IEC 60204-1:2016",
      url: "https://webstore.iec.ch/en/publication/71256",
      consolidated: true
    },
    {
      status: 'Gällande', checked: '2026-12-14',
      designation: "SS-EN 60204-1:2018/A1:2025",
      edition: 4,
      approved: "2025-06-04",
      sis: "https://www.sis.se/produkter/elektroteknik-24c2329a/allmant/ss-en-60204-1-utg-42018a12025/",
      sek: "https://elstandard.se/standard/3624601",
      original: "IEC 60204-1:2016/AMD1:2021",
      url: "https://webstore.iec.ch/en/publication/71256",
      kind: "Tillägg",
      consolidated: true
    },
  ],
  "iso14118": [
    {
      status: 'Gällande', checked: '2026-12-14',
      designation: "SS-EN ISO 14118:2018",
      edition: 1,
      approved: "2018-02-12",
      sis: "https://www.sis.se/en/produkter/environment-health-protection-safety/safety-of-machinery/ss-en-iso-1411820182/",
      original: "ISO 14118:2017",
    },
  ],
  "knx": [
    {
      status: 'Gällande', checked: '2026-12-14',
      designation: "SS-EN 50090-1:2011",
      edition: 1,
      approved: "2011-05-04",
      sis: "https://www.sis.se/produkter/hem-och-hushall-underhallning-sport/styr-och-reglerdon-for-hushallsapparater-och-liknande-utrustning/ssen500901/",
      sek: "https://elstandard.se/documents/preview/945601"
    },
  ],
  "mbus": [
    {
      status: 'Gällande', checked: '2026-12-14',
      designation: "SS-EN 13757-1:2021",
      edition: 3,
      approved: "2021-12-07",
      sis: "https://www.sis.se/produkter/informationsteknik-kontorsutrustning/oppna-system-osi/tillampningsskikt/ss-en-13757-12021/"
    },
  ],
  "dali": [
    {
      status: 'Gällande', checked: '2026-12-14',
      designation: "SS-EN IEC 62386-101:2023",
      edition: 3,
      approved: "2023-03-22",
      sis: "https://www.sis.se/en/produkter/electrical-engineering/lamps-and-related-equipment/lighting-installation-systems/ss-en-iec-62386-101-utg-32023/",
      sek: "https://elstandard.se/standard/2981001",
      original: "IEC 62386-101:2022",
    },
  ],
  "ownership": [
    {
      status: 'Gällande', checked: '2026-12-14',
      designation: "SS-ISO 55000:2024",
      edition: 2,
      approved: "2024-10-29",
      sis: "https://www.sis.se/produkter/terminologi-och-dokumentation/ordlistor/tjanster/ss-iso-550002024/",
      original: "ISO 55000:2024",
    },
    {
      status: 'Gällande', checked: '2026-12-14',
      designation: "SS-ISO 55001:2024",
      edition: 2,
      approved: "2024-10-29",
      sis: "https://www.sis.se/produkter/foretagsorganisation/foretagsorganisation-och-foretagsledning-ledningssystem/ledningssystem/ss-iso-550012024/",
      original: "ISO 55001:2024",
    },
    {
      status: 'Gällande', checked: '2026-12-14',
      designation: "SS-ISO 15686-1:2019",
      edition: 2,
      approved: "2019-10-23",
      sis: "https://www.sis.se/produkter/byggnadsmaterial-och-byggnader/byggnader/allmant/ss-iso-15686-12019/"
    },
    {
      status: 'Gällande', checked: '2026-12-14',
      designation: "SS-ISO 15686-5:2022",
      edition: 2,
      approved: "2022-09-09",
      sis: "https://www.sis.se/produkter/byggnadsmaterial-och-byggnader/byggnader/allmant/ss-iso-15686-52022/",
      original: "ISO 15686-5:2017",
    },
    {
      status: 'Gällande', checked: '2026-12-14',
      designation: "SS-EN IEC 62402:2019",
      edition: 2,
      approved: "2019-09-18",
      sis: "https://www.sis.se/produkter/mekaniska-system-och-komponenter/egenskaper-och-utformning-av-maskiner-apparater-och-utrustningar/ss-en-iec-62402/",
      sek: "https://elstandard.se/standard/2132801",
      original: "IEC 62402:2019",
    },
  ],
};
window.FA.catalogueNote='En svensk standard kan vara på engelska. Årtalen i den svenska och internationella beteckningen kan skilja sig. Kontrollera vilken utgåva avtalet hänvisar till och om tillägg eller rättelser ingår. En ny utgåva ändrar inte automatiskt ett befintligt avtal.';
for(const [id,entries] of Object.entries(catalogue)){
  const topic=window.FA.topics.find(t=>t.id===id);
  const protocol=window.FA.protocols.find(p=>p.id===id);
  const owner=topic || protocol || (id==='ownership' && window.FA.visuals.ownership);
  if(!owner)throw new Error('Okänd katalognyckel '+id);
  owner.publications=entries;
  if(protocol){protocol.publications=entries;protocol.source=entries[0].sis;}
  if(!topic || ['cer','ai'].includes(id))continue;
  const info=topic.sourceInfo;
  info.edition=entries.map(p=>p.designation).join(', ');
  info.checked=entries.map(p=>p.checked).sort()[0];
  const first=entries[0];
  topic.source=first.sis;
  info.kind='SIS standardkatalog';
  info.note='Kontrollen avser kataloguppgifter. Utgåvor och ändringar kan ha olika giltighet i olika projekt.';
  if(id==='iec62443-2-3')info.note='SIS förmedlar IEC:s tekniska rapport. Någon svensk fastställelse har inte verifierats.';
  if(id==='bacs')info.note='Del 5 behandlas under BACnet. Kontrollera avtalad utgåva per del.';
  if(id==='en50742')info.note='Datum enligt SIS. Bedömningen bygger på öppna kataloguppgifter och standardens omfattningsbeskrivning. Fulltext och harmoniseringsstatus har inte verifierats.';
  if(id==='iso13849')info.note='Kontrollera status för revisionen av del 2 inför kravställning.';
}

// Funktionsvägar i samma byggnad. Delade exempel håller jämförelsen konsekvent.
const ventilationDuc={
  system:'Ventilation', controller:'DUC i apparatskåp',
  action:'Reglerar tilluftens temperatur', connection:'local',
  devices:[['thermometer','Temperaturgivare'],['valve','Ventilställdon'],['fan','Fläkt']]
};
const ventilationUnit={
  system:'Ventilation', controller:'Regulator i aggregatet',
  action:'Sköter fläktar och temperatur lokalt', connection:'local',
  devices:[['thermometer','Temperaturgivare'],['fan','Fläkt'],['valve','Spjällställdon']]
};
const heatingDuc={
  system:'Värme', controller:'DUC i undercentralen',
  action:'Reglerar värmen och samordnar pumpar', connection:'field',example:'Modbus',
  devices:[['pump','Pump'],['gauge','Energimätare','energidata'],['drive','Frekvensomriktare']]
};
window.FA.visuals.architecture={
  initial:'traditionell',
  api:'Ett API beskriver hur program får utbyta data och anropa funktioner. En energitjänst kan exempelvis läsa mätvärden via ett API i BMS. Vilka protokoll som används, hur värden tolkas och vem som får skriva behöver bestämmas separat.',
  note:'Nivåerna beskriver funktioner som kan finnas i samma utrustning. Pilarna visar signalutbyte. Tillåten läsning och styrning bestäms per gränssnitt.',
  communication:'Protokollen är exempel och kan förekomma på flera nivåer. MQTT använder normalt en meddelandeförmedlare (broker). Integration kan också ske via ett applikationsgränssnitt (API).',
  operation:'En lokal operatörspanel (HMI) kan finnas vid en DUC eller på aggregatet. Kontrollera vem som får ändra program och inställningar och vem som har tillgång till dokumentationen.',
  principles:[
    {
      id:'traditionell',title:'Direkt styrning via DUC/PLC',
      summary:'En extern DUC styr aggregatet. Givare och ställdon är kopplade direkt till dess in- och utgångar.',
      supervision:'Visar temperaturer och larm från DUC',
      paths:[ventilationDuc],
      check:'Kan driftpersonalen följa signalen från temperaturgivaren till ventilen och ändra regleringen i DUC?'
    },
    {
      id:'distribuerad',title:'Distribuerad styrning',
      summary:'Två styrenheter delar på arbetet. Ventilationens DUC hämtar signaler via en separat I/O-modul nära aggregatet.',
      supervision:'Samlar driftvärden från båda styrenheterna',
      paths:[{...ventilationDuc,connection:'distributed'},heatingDuc],
      exchange:'Ventilationens DUC skickar värmebehov till värmens DUC.',
      check:'Vilka funktioner finns kvar om kommunikationen mellan styrenheterna bryts? Kontrollera även bortfall av I/O-modulen. En separat I/O-modul innebär i sig ingen egen reglering.'
    },
    {
      id:'integrerad',title:'Utrustning med inbyggd styrning',
      summary:'Aggregatet levereras med egen reglering. I exemplet är den inbyggda regulatorn direkt ansluten till BMS.',
      supervision:'Läser larm och kan ändra avtalade börvärden',
      paths:[ventilationUnit],
      check:'Vilka inställningar kan ändras via BMS, vilka kräver lokal åtkomst och vem kan ändra regulatorns program?'
    },
    {
      id:'integration',title:'Integration av självständiga delsystem',
      summary:'BMS samlar information från två självständiga delsystem. De har egna styrfunktioner och delar ingen gemensam DUC.',
      supervision:'Samlar larm och driftbilder från separata system',
      paths:[ventilationUnit,{system:'Belysning',controller:'Egen styrenhet',action:'Styr ljuset efter närvaro',connection:'field',example:'DALI',devices:[['bulb','Armaturer'],['sensor','Närvarogivare']]}],
      check:'Vem ansvarar för att larm, enheter och kommandon tolkas rätt i båda systemen? Prova också hur systemen fungerar när BMS är ur drift.'
    },
    {
      id:'kombinerad',title:'Kombinerad systemuppbyggnad',
      summary:'Aggregatet reglerar ventilationen självt. En DUC styr värmen och förmedlar även aggregatets driftvärden till BMS.',
      supervision:'Visar driftläget för ventilation och värme via DUC',
      exchange:'Aggregatets regulator skickar driftvärden till värmens DUC.',
      paths:[ventilationUnit,heatingDuc],
      check:'Vilka delar kan bytas oberoende av varandra? Kontrollera åtkomst till program och hur gränssnitten ska provas efter ett byte.'
    }
  ]
};

// Varje vy besvarar en fråga om samma anläggning.
window.FA.visuals.systemQuestions={
  arkitektur:'Hur är systemet uppbyggt?',
  granssnitt:'Vilka funktioner ingår och vem ansvarar för dem?',
  teknik:'Hur utbyter systemen information?',
  'it-ot':'Var finns systemen och hur är de anslutna?',
  radighet:'Vad kan beställaren ändra och förvalta över tid?'
};
window.FA.visuals.communication={
  concepts:[
    ['Fysisk anslutning','Hur kopplas utrustningen ihop? Exempel är en kabel för en elektrisk signal eller en buss med RS-485.'],
    ['Kommunikationsprotokoll','Vilka regler följer kommunikationen? Exempel är BACnet och Modbus.'],
    ['Kommunikationsmönster','Vem skickar vad och när? En klient kan fråga en server, eller en mottagare kan prenumerera på publicerade värden.'],
    ['Informationsmodell','Vad betyder informationen? För ett temperaturvärde behöver mottagaren känna till mätpunkt, enhet och kvalitet.'],
    ['Applikationsgränssnitt (API)','Vilka data och funktioner kan ett program använda? Ett API kan exempelvis erbjuda läsning av mätvärden via HTTPS.']
  ],
  example:'En DUC kan läsa temperaturen från en givare via Modbus. BMS kan sedan visa värdet och göra det tillgängligt för en energitjänst via ett API. Prova att samma mätpunkt, enhet och felstatus följer med hela vägen.',
  alternatives:[
    ['Direkt anslutning med Modbus','Passar exempelvis för mätvärden när båda systemen stöder samma variant. Kontrollera register, skalning och hur fel indikeras.','modbus'],
    ['Integration via API','Ett program kan hämta värden eller begära ändringar. Kontrollera behörigheter, versionsstöd och vad som händer vid avbrott.','api'],
    ['Kommunikation via gateway','En gateway kan översätta mellan olika protokoll. Granska hur larm, tidsstämplar och kvittenser hanteras och vem som underhåller översättningen.']
  ]
};

// Illustrationerna är ingångar till jämförelser, inte facit för scenarierna.
const scenarioViews={
  'nytt-luftbehandlingsaggregat':['energi','traditionell','integrerad'],
  fjarratkomst:['cyber','kombinerad'],
  'ai-energioptimering':['ai','integration'],
  'overordnad-kommunikation':['inter','integration'],
  styrbyte:['maskin','traditionell','distribuerad','integrerad'],
  'offentlig-upphandling':['bestallare','traditionell','integration'],
  'radighet-aggregat':['bestallare','traditionell','integrerad'],
  molnoptimering:['kontinuitet','kombinerad']
};
for(const scenario of window.FA.cases){
  const [perspective,...ids]=scenarioViews[scenario.id]||[];
  const view=window.FA.visuals.perspectives.find(p=>p[0]===perspective);
  scenario.illustrations=ids.map(id=>{
    const model=window.FA.visuals.architecture.principles.find(p=>p.id===id);
    if(!view||!model)throw new Error('Okänd systemvy för '+scenario.id);
    return {title:model.title,perspective:view[1],href:'#arkitektur?princip='+model.id+'&perspektiv='+perspective};
  });
}

window.FA.visuals.operations = {
  driftbilder: ['Driftbilder i BMS / SCADA',[
  'En driftbild visar hur en del av byggnaden fungerar. Vid ett ventilationslarm i en skola behöver driftpersonalen hitta rätt klassrum, se om fläkten går och jämföra önskad och uppmätt temperatur.',
  '<strong>Som beställare</strong> kan du ange gemensamma symboler, namn, enheter och placeringar. Samma kommunikationsprotokoll ger inte automatiskt enhetliga driftbilder. Det bör framgå vad som går att ändra, vad som bara kan läsas och vilka funktioner som saknas.',
  '<strong>Prova i drift:</strong> Kan personalen följa temperaturen före ett larm lika enkelt för tre aggregat från olika år och leverantörer? <a href="#krav/bestallarkrav">Läs om beställarens anvisningar →</a>'
 ]],
  energidata: ['Energimätare',[
  '<strong>I bilden: Energimätare → DUC → BMS.</strong> Värmens DUC tar emot mätvärden och skickar dem vidare till BMS för energiuppföljning. DUC kan också använda värdena i den lokala styrningen.',
  '<strong>En annan lösning:</strong> En gateway kan samla in mätvärden, översätta mellan protokoll och skicka värdena direkt till BMS utan att gå via en DUC.',
  '<strong>Kontrollera i drift:</strong> Stämmer värde och enhet i driftbilden med mätaren? Hur ofta uppdateras värdet och syns tidpunkten för den senaste uppdateringen om kontakten bryts?'
 ]],
  behorighet: ['Vem får ändra temperaturen i skolan?',[
  'Inloggningen identifierar användaren. Behörigheten avgör vad personen får göra. I det här exemplet får en vaktmästare läsa temperaturen, driftpersonal ändra börvärdet inom avtalade gränser och en tekniker justera regleringen under ett serviceuppdrag.',
  'Samma inställning kan finnas i BMS, på en lokal operatörspanel (HMI) vid aggregatet och i ett serviceverktyg. Prova vad varje roll får läsa och ändra på respektive plats, även efter avslutad service.',
  'Vilken inställning gäller om någon ändrar lokalt och via BMS? Kan driftpersonalen se var ändringen gjordes, när och av vem?',
  'Rollerna är exempel. För verksamheter som omfattas av <a href="#krav/nis2">cybersäkerhetslagen</a> ingår strategier för åtkomstkontroll i säkerhetsarbetet. Organisationen avgör hur uppgifterna fördelas utifrån behov och risk.'
 ]],
  betjaning: ['Ventilationen stannar – vilka lokaler berörs?',[
  'Larmet visar ”LA01 stopp”. Betjäningsområdet är de lokaler som aggregatet ventilerar. Om driftbilden visar ”Hus B, klassrum 201–206” kan driftpersonalen snabbt avgöra vilka lärare som behöver information.',
  'Ett stopp i tomma klassrum på kvällen och ett stopp under pågående undervisning kan behöva hanteras olika. Vilka drifttider, larmprioriteringar och åtgärder passar verksamheten?',
  'Om märkningen skiljer sig mellan driftbild och apparatskåp kan felsökningen ta längre tid. Saknas historik blir det svårare att se när luftflödet började falla.',
  'Vid ett planerat funktionsprov kan driftpersonalen följa ett provlarm från aggregatet till rätt mottagare och jämföra lokalerna i driftbilden med ritningen. <a href="#krav/bestallarkrav">Se hur behov blir beställarkrav →</a>'
 ]]
};

// Ett sammanhängande exempel. Rollerna illustrerar medverkan i respektive fas.
window.FA.visuals.ventilationPhases={
 behov:['bestallare','Skolan behöver mer luft när klassrummet fylls. Beställaren beskriver när rummet används och hur många elever som brukar vara där.'],
 projektering:['projektor','Projektören anger i driftkortet hur luftflödet ska ändras med rummets koldioxidhalt. Givaren får samma beteckning i driftkortet och objektlistan.'],
 upphandling:['bestallare','I den tekniska beskrivningen anger beställaren vilka luftflöden som ska uppnås och hur de ska provas. Funktionen kan exempelvis styras i aggregatet eller i en separat styrenhet.'],
 installation:['entreprenor','Entreprenören jämför givarens märkning i klassrummet med objektlistan och kontrollerar att styrprogrammet läser rätt signal.'],
 driftsattning:['systemintegrator','Vid ett samordnat prov jämför projektgruppen uppmätt luftflöde med driftkortets värden vid låg och hög belastning. Resultat och trendkurvor sparas i provprotokollet.'],
 forvaltning:['drift','Driftpersonalen jämför en skoldag med provprotokollet. Om luftflödet ligger kvar på miniminivå trots hög koldioxidhalt behöver orsaken utredas.'],
 ombyggnad:['projektor','När klassrummet delas prövar projektgruppen om båda rummen behöver egen mätning. Ändringar förs in i driftkort, objektlista och program. Efter nytt prov uppdateras relationshandlingarna.'],
 avveckling:['drift','Innan en givare tas bort kontrollerar driftpersonalen vilka funktioner som använder signalen. Efter ändringen verifieras kvarvarande funktioner och dokumentationen uppdateras.']
};
window.FA.visuals.ventilationQuestions=[
 ['Var sker styrningen?', 'I exemplet reglerar en lokal styrenhet luftflödet.'],
 ['Vilka uppgifter skickas?', 'Driftpersonalen ser luftflöden och larm i BMS.'],
 ['Vem får ändra inställningar?', 'Skilj på att läsa ett värde och att ändra det.'],
 ['Vad händer vid avbrott?', 'Prova om ventilationen fungerar när kontakten med BMS bryts.'],
 ['Vilka krav gäller?', 'Utgå från regler som gäller för byggnaden och verksamheten. Kontrollera också vad som avtalats om lokal drift.']
];
