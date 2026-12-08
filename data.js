// Pedagogiska sammanfattningar; inte återgivning av standardernas fulltext.
window.FA = {
  topics: [
    {id:'epbd',name:'EPBD',title:'Byggnaders energiprestanda',type:'Direktiv',area:'Energi',target:'Byggnaden',why:'Minska byggnaders energianvändning och utsläpp.',what:'Artikel 13 behandlar bland annat automationsfunktioner, energiuppföljning och interoperabilitet. För berörda lokalbyggnader anges effektgränser över 290 kW respektive över 70 kW med olika tidsfrister.',who:'Medlemsstater genomför direktivet; byggnadsägare och byggherrar omfattas av tillämpliga svenska regler.',practice:'Mät energianvändning, identifiera effektivitetsförluster och möjliggör anpassning. Nyttan beror på verklig funktion, inte enbart installerad utrustning.',verify:'Kontrollera svenska genomföranderegler, systemeffekt, byggnadstyp, undantag och provade funktioner.',links:['bfs','iso52120','iso50001','bacnet'],source:'https://eur-lex.europa.eu/eli/dir/2024/1275'},
    {id:'bfs',name:'PBL · PBF · BFS',title:'Byggnadens tekniska egenskaper',type:'Lag och föreskrifter',area:'Byggnad',target:'Byggnaden',why:'Byggnader ska vara säkra, hälsosamma och funktionella.',what:'Plan- och byggregler anger krav som bland annat rör energi, ventilation, hygien och brandskydd. Val av föreskrifter påverkas av projektets tidpunkt och övergångsbestämmelser.',who:'Byggherre och andra ansvariga enligt tillämpligt regelverk.',practice:'Styrsystemet behöver bidra till att de projekterade funktionerna uppnås, exempelvis ventilationsflöden och branddrift.',verify:'Kontrollplan, projekterade funktioner, samordnad provning och relevanta mätningar.',links:['epbd','afs','brand','iso52120'],source:'https://www.boverket.se/sv/PBL-kunskapsbanken/regler-om-byggande/nya-byggregler/'},
    {id:'iso52120',name:'SS-EN ISO 52120-1',title:'Automationens energifunktioner',type:'Standard',area:'Energi',target:'Automationssystemet',why:'Göra automationens bidrag till energiprestanda bedömbart.',what:'Struktur för automations- och förvaltningsfunktioner som påverkar byggnadens energiprestanda.',who:'Beställare, projektörer och förvaltare som använder standarden för kravställning.',practice:'Välj funktioner för behovsstyrning, återvinning, samordning och energiuppföljning utifrån byggnadens behov.',verify:'Jämför valda funktionsnivåer med projektering och verifiera dem i anläggningen.',links:['epbd','iso50001','bacnet','afs'],source:'https://www.iso.org/standard/65883.html'},
    {id:'iso50001',name:'ISO 50001',title:'Energiledningssystem',type:'Standard',area:'Energi',target:'Organisationen',why:'Göra energiprestanda till ett systematiskt förbättringsarbete.',what:'Ledning, mål, energibaslinjer, uppföljning och ständig förbättring.',who:'Organisationer som tillämpar standarden.',practice:'Automationssystemet levererar tillförlitliga energidata som underlag för beslut och uppföljning.',verify:'Kontrollera mätkvalitet, baslinjer, mål och dokumenterad uppföljning.',links:['epbd','iso52120'],source:'https://www.iso.org/'},
    {id:'bacnet',name:'SS-EN ISO 16484-5:2026',title:'BACnet – datakommunikation',type:'Standard',area:'Interoperabilitet',target:'Automationssystemet',why:'Möjliggöra standardiserat informationsutbyte mellan byggnadssystem.',what:'BACnet-protokollet definierar kommunikationstjänster och objektorienterad information. Utgåva 8 publicerades 2026 och ersätter 2022-utgåvan.',who:'Tillverkare, projektörer och integratörer när BACnet används eller kravställs.',practice:'Specificera objekt, tjänster, enheter, tillstånd, larm, trend, skrivprioritet och kompatibilitet. BTL-listning kan vara ett beställarkrav men ersätter inte integrationstest.',verify:'Granska PICS och produktprofil; prova avtalade läs-, skriv-, larm- och trendfunktioner.',links:['iec62443','iso52120','epbd','contract'],source:'https://www.sis.se/produkter/informationsteknik-kontorsutrustning/ittillampningar/ovrigt/ss-en-iso-16484-52026/'},
    {id:'iec62443',name:'IEC 62443',title:'Industriell cybersäkerhet',type:'Standardserie',area:'Cybersäkerhet',target:'Automationssystemet',why:'Skydda styrsystem utan att förlora deras tillgänglighet och förutsägbarhet.',what:'Säkerhetsprogram, riskanalys, zoner, kommunikationsvägar, system- och komponentkrav samt utvecklingslivscykel.',who:'Anläggningsägare, tjänsteleverantörer, integratörer och produktutvecklare enligt respektive del.',practice:'Separera nät, begränsa trafik och rättigheter, skydda loggar, testa återställning. Säkerhetsnivå härleds ur riskanalysen.',verify:'Granska riskbedömning (3-2), prova systemkrav (3-3) och bedöm komponenter och utvecklingsprocess (4-2/4-1).',links:['nis2','iso27001','cra','bacnet','cer'],source:'https://www.isa.org/standards-and-publications/isa-standards/isa-iec-62443-series-of-standards'},
    {id:'nis2',name:'NIS2 · Cybersäkerhetslagen',title:'Verksamhetens cybersäkerhet',type:'Lag och direktiv',area:'Cybersäkerhet',target:'Verksamheten',why:'Minska samhällskonsekvenser av cyberincidenter.',what:'Riskbaserad säkerhet, kontinuitet, leverantörskedja och incidentrapportering. Svensk cybersäkerhetslag (2025:1506) gäller från 15 januari 2026.',who:'Verksamhetsutövare inom lagens tillämpningsområde.',practice:'Fastighetsautomation måste ingå i verksamhetens riskarbete om den stöder berörda tjänster.',verify:'Inventering, riskhantering, incidentrutiner, övningar och leverantörsuppföljning.',links:['iec62443','iso27001','cra','cer'],source:'https://www.riksdagen.se/sv/dokument-och-lagar/dokument/svensk-forfattningssamling/cybersakerhetslag-20251506_sfs-2025-1506/'},
    {id:'iso27001',name:'ISO/IEC 27001',title:'Informationssäkerhetsledning',type:'Standard',area:'Cybersäkerhet',target:'Organisationen',why:'Skapa systematik och ansvar i informationssäkerhetsarbetet.',what:'Ledningssystem för riskhantering, styrning, uppföljning och förbättring.',who:'Organisationen inom definierat omfång.',practice:'Informationsklassning, riskägare, behörighetsrutiner och kontroll av leverantörer.',verify:'Dokumenterat ledningssystem, riskbehandling, kontroller och revision.',links:['nis2','iec62443','gdpr','ai'],source:'https://www.iso.org/standard/27001'},
    {id:'cra',name:'CRA',title:'Cybersäkerhet i digitala produkter',type:'EU-förordning',area:'Cybersäkerhet',target:'Produkten',why:'Förbättra digitala produkters säkerhet under livscykeln.',what:'Produktkrav, sårbarhetshantering, dokumentation och uppdateringar. Rapporteringskrav för berörda tillverkare från 11 september 2026; huvudsaklig tillämpning 11 december 2027.',who:'Berörda tillverkare, importörer, distributörer och andra aktörer; särskilda regler gäller öppen källkod.',practice:'Kravställ supportperiod, säkerhetsuppdateringar och information om sårbarheter för berörda produkter.',verify:'Kontrollera roll, omfattning, dokumentation och tillämplig överensstämmelsebedömning.',links:['iec62443','nis2','electric'],source:'https://eur-lex.europa.eu/eli/reg/2024/2847'},
    {id:'ai',name:'AI Act',title:'Säker och ansvarsfull AI',type:'EU-förordning',area:'AI och data',target:'AI-funktionen',why:'Hantera AI-risker för hälsa, säkerhet och grundläggande rättigheter.',what:'Skyldigheter skiljer sig efter avsedd användning, riskklass och aktörsroll; FA är inte automatiskt högrisk-AI.',who:'Berörda leverantörer och användarorganisationer.',practice:'Separera analys och styrning, bedöm felkonsekvenser, inför mänsklig kontroll där relevant och begränsa automatiserade åtgärder.',verify:'Dokumentera klassificering, riskanalys, tester och tillämpliga krav. ISO/IEC 42001 och 23894 kan ge stöd.',links:['iec62443','iso27001','gdpr','cer'],source:'https://eur-lex.europa.eu/eli/reg/2024/1689'},
    {id:'gdpr',name:'GDPR',title:'Personuppgiftsskydd',type:'EU-förordning',area:'AI och data',target:'Organisationen',why:'Skydda människor vid behandling av personuppgifter.',what:'Rättslig grund, ändamål, uppgiftsminimering, lagringstid och säkerhet.',who:'Personuppgiftsansvariga och biträden där personuppgifter behandlas.',practice:'Närvaro, passageloggar, konton och driftloggar kan innehålla personuppgifter. Samla inte in mer än nödvändigt.',verify:'Kartlägg behandling, åtkomst, ändamål, gallring och eventuell konsekvensbedömning.',links:['iso27001','ai','iec62443'],source:'https://eur-lex.europa.eu/eli/reg/2016/679'},
    {id:'afs',name:'AFS 2023:12 · Miljöbalken',title:'Luftkvalitet och termiskt klimat',type:'Lag och föreskrifter',area:'Byggnad',target:'Byggnaden',why:'Förebygga hälsoproblem och skapa en fungerande arbetsmiljö.',what:'Krav på ventilation och klimat i tillämpliga lokaler. Miljöbalken och allmänna råd kan aktualiseras vid hälsoskydd.',who:'Arbetsgivare och ansvariga verksamhetsutövare inom respektive regelverk.',practice:'Behovsstyrning får inte underskrida nödvändiga uteluftsflöden eller äventyra luftkvalitet och tryckförhållanden.',verify:'Mät flöden och klimat vid relevanta driftsituationer; följ upp klagomål.',links:['bfs','iso52120','epbd'],source:'https://www.av.se/arbetsmiljoarbete-och-inspektioner/publikationer/foreskrifter/afs-202312/'},
    {id:'brand',name:'LSO · Brandskyddsföreskrifter',title:'Brand- och personsäkerhet',type:'Lag och föreskrifter',area:'Byggnad',target:'Byggnaden',why:'Begränsa risken för brand och skador.',what:'Brandskyddsansvar och krav på projekterade byggnadsfunktioner.',who:'Ägare, nyttjanderättshavare och ansvariga i byggprojekt enligt relevant regelverk.',practice:'Brandfunktionsmatris avgör exempelvis spjäll, fläktdrift och återkoppling; normal energioptimering får inte åsidosätta skyddsfunktioner.',verify:'Samordnad brandfunktionsprovning, inklusive fel och återställning enligt projektering.',links:['bfs','electric','cer','contract'],source:'https://www.boverket.se/sv/PBL-kunskapsbanken/regler-om-byggande/'},
    {id:'electric',name:'Elsäkerhet · EMC · LVD',title:'Elektrisk säkerhet och produktkrav',type:'Lag och direktiv',area:'Produkter',target:'Produkten',why:'Förebygga elrisker och elektromagnetiska störningar.',what:'Krav på installation och produkter inom respektive regelverks omfattning.',who:'Elinstallationsföretag, anläggningsinnehavare och berörda produktaktörer.',practice:'Korrekt dimensionering, apparatskåp, skydd, installation och kontroll. CE-märkning betyder inte att hela anläggningen är verifierad.',verify:'Kontroll före idrifttagning och relevant produktdokumentation.',links:['brand','cra','contract'],source:'https://www.elsakerhetsverket.se/yrkespersoner/'},
    {id:'cer',name:'CER · ISO 22301',title:'Motståndskraft och kontinuitet',type:'Direktiv och standard',area:'Kontinuitet',target:'Verksamheten',why:'Samhällsviktiga funktioner behöver tåla störningar.',what:'CER avser berörda kritiska verksamheter; ISO 22301 ger stöd för kontinuitetsledning.',who:'Berörda verksamheter respektive organisationer som tillämpar standarden.',practice:'Definiera reservdrift, lokal reglering, avbrottstolerans och prioriterade funktioner.',verify:'Kontrollerat bortfallsprov, återställningsövning och dokumenterade kontinuitetsmål.',links:['nis2','iec62443','brand','ai'],source:'https://eur-lex.europa.eu/eli/dir/2022/2557'},
    {id:'contract',name:'AB 04 · ABT 06 · AMA',title:'Entreprenad och kravställning',type:'Avtal och branschregler',area:'Genomförande',target:'Projektet',why:'Göra ansvar, leverans och verifiering tydliga.',what:'Avtalade standardvillkor samt tekniska och administrativa beskrivningar.',who:'Avtalsparterna när reglerna har åberopats.',practice:'Fördela ansvar för projektering, programmering, systemintegration, provning och överlämning.',verify:'Kontrakt, gränsdragningslista, egenkontroller, samordnad provning och besiktning.',links:['bacnet','iec62443','brand','electric'],source:'https://www.svenskbyggtjanst.se/'}
  ],
  relations:[
    ['nis2','iec62443','bidrar till','IEC 62443 ger riskbaserade tekniska och organisatoriska OT-kontroller som kan stödja verksamhetens säkerhetsarbete. Det är inte en automatisk garanti för laguppfyllelse.'],
    ['nis2','iso27001','organiserar','Ledningssystemet kan samla riskägare, policyer och uppföljning för att stödja lagkrav.'],
    ['cra','iec62443','kompletterar','Produktutveckling och komponentkrav i 62443 kan stödja CRA-arbetet; produktens rättsliga krav bedöms separat.'],
    ['epbd','iso52120','konkretiserar','EPBD beskriver vilka förmågor som eftersträvas. ISO 52120-1 hjälper beställaren välja och bedöma automationsfunktioner.'],
    ['epbd','bacnet','möjliggör','Standardiserad kommunikation stödjer samverkan mellan fabrikat; EPBD föreskriver inte BACnet specifikt.'],
    ['iso52120','iso50001','ger underlag','Verifierade energifunktioner och mätdata kan stödja energiledning och uppföljning.'],
    ['iso52120','afs','målkonflikt','Minskade luftflöden kan spara energi, men måste respektera byggnadens och verksamhetens luftkvalitetskrav.'],
    ['bacnet','iec62443','målkonflikt','Interoperabilitet kräver informationsutbyte; cybersäkerhet kräver att bara avsedda flöden tillåts.'],
    ['ai','cer','målkonflikt','Optimering ska inte göra kritisk drift beroende av att en AI-tjänst fungerar.'],
    ['bfs','brand','samordnar','Byggnadens brandskyddsprojektering bestämmer hur berörda automationsfunktioner agerar.'],
    ['nis2','cer','kompletterar','Cyberrisker och andra störningar behöver hanteras samordnat där respektive regelverk gäller.'],
    ['contract','bacnet','verifierar','Avtalet preciserar vilka BACnet-funktioner som ska levereras och provas.']
  ],
  cases:[
    {title:'Nytt luftbehandlingsaggregat',intro:'Ett aggregat ansluts till ett befintligt BMS i en lokalbyggnad. Målet är energieffektiv ventilation utan att förlora kontroll över klimat och säkerhet.',steps:[['bfs','Fastställ projekterade luftflöden och byggnadens funktionskrav.'],['afs','Kontrollera arbetsmiljö och luftkvalitet vid olika belastningar.'],['epbd','Bedöm om regler om BACS är tillämpliga på byggnaden.'],['iso52120','Välj behovsstyrning, återvinning och energiuppföljning.'],['bacnet','Specificera objekt och integration med BMS.'],['iec62443','Avgränsa nätverksåtkomst och skrivbehörigheter.'],['brand','Prova brandfunktioner enligt brandfunktionsmatrisen.'],['contract','Tilldela ansvar och dokumentera samordnat prov.']],q:'En energibesparingsfunktion sänker flödet under den projekterade miniminivån. Hur bör du hantera det?',answers:[['Acceptera eftersom energimålet uppnås.','Nej. Tillämpliga ventilations- och hälsokrav behöver fortfarande uppfyllas.'],['Begränsa funktionen och verifiera luftkvalitet och energiprestanda.','Rätt. Optimera inom verifierade verksamhets- och säkerhetsgränser.'],['Avaktivera all automation permanent.','Inte nödvändigt. Utforma och prova funktionen så att kraven uppfylls tillsammans.']]},
    {title:'Fjärråtkomst för leverantör',intro:'En integratör behöver ändra ett styrprogram på distans, men anläggningen har kritiska funktioner.',steps:[['nis2','Bedöm verksamhetsrisker och leverantörsansvar.'],['iso27001','Fastställ behörighetsprocess och spårbarhet.'],['iec62443','Begränsa anslutning till avsedda system och tider.'],['cer','Säkerställ återställning och lokal drift vid fel.'],['contract','Avtala ändringsrutin, ansvar och provning.']],q:'Vilken åtkomst bör leverantören få?',answers:[['Permanent administratörsåtkomst till hela nätet.','Nej. Det ökar angreppsytan utan att vara nödvändigt.'],['Avgränsad åtkomst för ett godkänt uppdrag, med loggning och återställning.','Rätt. Det förenar servicebehov med riskbaserad åtkomst.'],['Ingen åtkomst i något läge.','Inte alltid lämpligt. Risken ska hanteras utifrån det faktiska servicebehovet.']]},
    {title:'AI-baserad energioptimering',intro:'En analysfunktion föreslår nya börvärden. Byggnaden måste fortsätta fungera när analysservern är otillgänglig.',steps:[['ai','Definiera avsedd användning och bedöm riskklass.'],['iso52120','Verifiera att energifunktionen är relevant.'],['afs','Skydda klimat och luftkvalitet.'],['iec62443','Avgränsa skrivåtkomst och lokala gränser.'],['cer','Prova bortfall och återgång till normal reglering.']],q:'Vad bör hända när analysservern försvinner?',answers:[['All lokal reglering stoppas.','Nej. Det skapar ett onödigt beroende av analystjänsten.'],['Lokala styrsystem fortsätter enligt en verifierad reservstrategi.','Rätt. Kritisk styrning ska fungera enligt definierade förutsättningar.'],['Senaste AI-värde ska alltid hållas obegränsat.','Inte generellt. Värdets giltighet och reservstrategi måste bedömas.']]}
  ]
};

// Kravstatus och alternativ: status för respektive källa, inte en bedömning av en specifik installation.
const requirementDetails={
  "epbd": [
    "Direktiv – genomförs nationellt",
    "Svenska genomföranderegler avgör vilka byggnader och funktioner som omfattas.",
    "Interoperabiliteten kan tillgodoses genom olika protokoll och informationsmodeller; BACnet är inte föreskrivet.",
    [
      "bacnet",
      "opcua",
      "mqtt",
      "iso52120"
    ]
  ],
  "bfs": [
    "Bindande när tillämpligt",
    "Byggnadstyp, åtgärd och övergångsregler avgör vilka svenska föreskrifter gäller.",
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
    "OPC UA och MQTT med Sparkplug B kan utvärderas mot samma funktionskrav. Inte automatiskt likvärdiga.",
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
    "Lagkraven kan inte väljas bort; ISO 27001 och IEC 62443 är möjliga stöd, inte automatiska krav.",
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
    "Välj lämpliga utvecklings- och verifieringsmetoder; lagkraven kan inte väljas bort.",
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
    "Välj exempelvis dataminimering och lämpliga tekniska skydd; skyldigheterna kvarstår.",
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
    "AB 04, ABT 06 och AMA gäller enligt kontraktets hänvisningar och omfattning.",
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
    "source": "https://reference.opcfoundation.org/",
    "status": "Frivillig standard / avtalskrav",
    "applies": "När OPC UA väljs eller avtalas; inget generellt lagkrav.",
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
    "applies": "När MQTT och eventuell Sparkplug-profil väljs eller avtalas; inget generellt lagkrav.",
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
    "source": "https://www.iso.org/standard/92057.html"
  },
  {
    "id": "opcua",
    "name": "OPC UA",
    "standard": "IEC 62541",
    "level": "Överordnad kommunikation",
    "strength": "Flexibel informationsmodell; larm och historik via profiler.",
    "limit": "Gemensam fastighetsdomänmodell och funktioner behöver definieras.",
    "source": "https://reference.opcfoundation.org/"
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
    "source": "https://www.knx.org/"
  },
  {
    "id": "mbus",
    "name": "M-Bus",
    "standard": "EN 13757",
    "level": "Mätinsamling",
    "strength": "Specialiserat för mätare.",
    "limit": "Inte ett generellt styr- och BMS-protokoll.",
    "source": "https://www.sis.se/"
  },
  {
    "id": "dali",
    "name": "DALI",
    "standard": "IEC 62386",
    "level": "Belysningsstyrning",
    "strength": "Specialiserade belysningsfunktioner.",
    "limit": "Avgränsat till belysning.",
    "source": "https://www.dali-alliance.org/"
  }
];
window.FA.relations.push(['epbd','opcua','möjlig lösning','OPC UA kan stödja interoperabilitet om gemensamma informationsmodeller och funktioner avtalas och provas.'],['epbd','mqtt','möjlig lösning','MQTT med Sparkplug och kompletterande applikationsfunktioner kan stödja interoperabilitet; transporten ensam räcker inte.'],['bacnet','opcua','teknikalternativ','Båda kan användas mot BMS. Jämför profiler, semantik och krav på larm, historik och styrning.'],['bacnet','mqtt','teknikalternativ','MQTT ger en brokerbaserad arkitektur; funktionslikvärdighet behöver verifieras.']);
window.FA.cases[0].steps[4]=['epbd','Specificera funktionskrav på integration och jämför BACnet, OPC UA och MQTT/Sparkplug utifrån befintlig miljö.'];
window.FA.cases.push({"title":"Val av överordnad kommunikation","intro":"En ny byggnad behöver integreras med ett överordnat system. Inget specifikt protokoll är ännu avtalat.","steps":[["epbd","Bedöm tillämpliga krav på interoperabilitet."],["bacnet","Jämför fastighetsspecifika objekt och tjänster."],["opcua","Jämför informationsmodell och tjänsteprofiler."],["mqtt","Jämför brokerarkitektur och kompletterande funktioner."],["contract","Avtala funktioner och acceptanskriterier före val."]],"q":"Vad avgör om en teknik är lämplig?","answers":[["Att protokollet är en standard.","En standard är inte tillräcklig i sig; funktioner och kompatibilitet behöver verifieras."],["Att de avtalade och tillämpliga kraven kan verifieras i hela systemet.","Rätt. Valet ska bygga på behov, risker, kompatibilitet och verifiering."],["Att alla tre används samtidigt.","Nej. Välj de tekniker som behövs; kombination är möjlig men inte ett krav."]]});
