# Projektanvisningar

## Syfte

Projektets huvudsyfte är att skapa en sammanhängande förståelse för relevanta regelverk och standarder inom fastighetsautomation, deras syfte, tillämplighet, inbördes samband och konsekvenser för tekniska system över livscykeln. Plattformen är en öppen, svenskspråkig och leverantörsneutral vägvisare för svenska förhållanden och tillämplig EU-rätt, främst för offentliga fastighetsägare och deras samarbetspartner. Beskriv verksamhets- och beställarkrav generellt, utan att lyfta enskilda organisationers anvisningar som generella krav. Prioritera förståelse och verifierbara källor före tekniska rekommendationer. En första orientering i kravbilden – inte en färdig kravspecifikation eller ett heltäckande regelbibliotek. Målet är att stödja välgrundade val, inte föreskriva en viss teknik.

## Projektstyrning

### Export på begäran

Vid ”Skapa skill från repot fastighetsautomation” eller motsvarande, använd davidsenseit/fastighetsautomation på angiven revision, annars senaste main. Hämta först https://github.com/davidsenseit/fastighetsautomation/releases/latest/download/manifest.json. Om revision matchar, hämta fastighetsautomation.zip från samma repos releases/download/skill-<revision>/ och kontrollera SHA-256 mot manifestet. Vid avvikande kontrollsumma, avbryt och rapportera felet. Om publicerat paket saknas, är otillgängligt eller gäller annan revision, bygg från en ren kopia av önskad revision. Kör då `python3 scripts/export-skill.py` från roten. Leverera fastighetsautomation.zip med källrevision, underlagets versions-ID och ZIP-filens SHA-256. Ändra inte repot vid export. Vid fel, redovisa hindret utan att leverera ett äldre paket.

Byggskriptets fasta fillista styr innehållet. Hämta aldrig lokala verksamhetshandlingar, licensmaterial eller externa länkmål för exporten. Interna källor ansluts separat hos mottagaren. Testa två identiska byggen och exakt filurval när exporten ändras.


- Läs PROJECT_PLAN.md och det aktuella ärendet. Följ ett uttryckligt uppdrag först. Vid fritt val av nästa uppgift, läs den aktuella arbetslistan i #96 och öppna GitHub Issues. Välj den lägsta numrerade milstolpen med en genomförbar aktiv uppgift. Ärenden med rubriken Vilande kräver uttryckligt återupptagande. Hoppa över översikter, pågående PR:er och uppgifter som väntar på beslut eller underlag. Välj hög, medel och sedan låg prioritet. Vid lika prioritet väljs lägsta ärendenummer. Redovisa blockerande beroenden.
- Sök efter befintligt arbete innan du skapar ett ärende. Ange syfte, berört spår, avgränsning, beroenden, acceptanskriterier och verifiering. Sätt milstolpe, ämne och prioritetslabel. Länka återkommande granskningar till berörda ärenden i en egen översikt.
- Koppla avgränsade PR:er till rätt ärende. Använd automatisk stängning endast när samtliga kriterier uppfylls vid merge. Dokumentera resultat och testluckor i ärendet eller PR:en. För in ändrade mål, beslut och övergripande status i projektplanen. Synkronisera README.md vid ändrad funktion.
- Bevara P5:s pilotkrav. Utvärdera E8 efter pilotbeslut och håll K1 vilande tills separat beslut fattats.

## Prioritera förståelse och kvalitet

- Före pilotbeslutet prioriteras kvalitetssäkring, återkoppling och förvaltning. Motivera varje ändring med sakfel, ändrade relevanta krav, dokumenterad kunskapslucka, pedagogiskt hinder, användbarhet, tillgänglighet, spårbarhet eller underhåll.
- För synliga tillägg, ange vilken konkret fråga läsaren har svårt att besvara och hur förbättringen ska prövas. Börja med att förenkla, ersätta, ta bort eller länka befintligt innehåll. Undvik parallella exempel, fler teknikval och nya standardposter utan belagt behov.
- Använd #75 och PILOT.md för läsarproven. Samla resultaten i #81. Redovisa tekniska kontroller, läsarprov, AI-prov och extern granskning separat. Vid ändrad prioritering, håll #96 och projektplanen samordnade.

## Urval för svenska förhållanden

- Börja med frågan som en svensk beställare behöver besvara. Ange vilken byggnad, aktör, funktion eller avtalssituation som gör källan relevant. Använd samma urval för webb, referensmaterial, AI-underlag, veckobevakning och eventuell framtida kurssamordning.
- Länka direkt till svensk författning eller tillämplig EU-rätt för bindande krav. För direktiv, visa svenskt genomförande, datum och övergångar separat. Redovisa luckor. Skilj föreskrifter från allmänna råd och vägledning.
- Förklara när en standard, branschregel eller teknisk anvisning får betydelse genom hänvisning eller avtal. En svensk fastställelse räcker inte för att motivera en egen post. Visa protokoll som teknikval.
- Utelämna andra länders nationella vägledningar som huvudregel. Motivera undantag med ett konkret svenskt behov och ange källans status. Vid borttagning ska kvarvarande sakpåståenden ha stöd eller omformuleras.
- Pröva först om ett befintligt exempel kan förbättras. Ange vilken ny fråga ett tillägg besvarar, var det ska visas, vilken källa som ska underhållas och vilken dubblering som kan tas bort. Håll grundförklaringen begriplig utan fördjupningar.

## Arbeta med innehåll

- Skilj uttryckligen mellan bindande lagkrav, direktiv, standarder, avtalskrav och teknikval.
- Kontrollera originalkällor, aktuella utgåvor, övergångsregler och tillämplighet. Påstå inte att en viss standard är obligatorisk utan stöd.
- Beskriv ansvar utifrån faktisk aktörsroll, lag och kontrakt. Visualiseringar och scenarier är pedagogiska exempel.
- Behåll leverantörsneutralitet, AI-friskrivning och befintliga direktlänkar om inte uppdraget anger annat.
- För varje kravpost: underhåll sourceInfo med källtyp, övergripande åtkomst, identifierad utgåva eller referens, datum för källkontroll och begränsningar. Källidentifiering innebär inte fulltextgranskning eller verifierad tillämplighet. Ge egna pedagogiska sammanfattningar och länka till officiella källor. Återge inte licensierade standarders fulltext. Skilj öppet orienteringsunderlag från originalkällor och redovisa när tillgång eller verifiering saknas.
- Håll online- och offlinepromptarna synkroniserade med README.md, llms.txt och genererade exporter. Offlineinstruktionerna får inte kräva internet; redovisa faktisk dokumenttäckning, utgåvor och version på kunskapsunderlaget. Utforma AI-stödet så att användaren kan kombinera plattformens öppna underlag med egna relevanta referens- och verksamhetsdokument i lokal eller annan godkänd AI-miljö, där licensvillkor och informationssäkerhetskrav medger det.

## Systemgräns och urval

- Plattformen behandlar krav som påverkar fastighetsautomationens funktion, konstruktion, integration, säkerhet och förvaltning. Angränsande tekniska system beskrivs genom relevanta gränssnitt, ansvar och funktionsberoenden.
- Lägg till en kravpost när en direkt påverkan på FA motiverar det. När påverkan begränsas till ett gränssnitt, beskriv den relevanta delen och referera till angränsande regelverk. Krav på angränsande systems interna konstruktion och installation ligger utanför omfattningen.
- Fastighetsautomationens funktion, konstruktion, integration och förvaltning utgör kärnan. Dela in innehållet i centrala, tillämpningsberoende och fördjupande referenser; indelningen är redaktionell och får aldrig ersätta faktisk kravstatus eller riskbedömning. Samla specialistområden under tematisk huvudpost och bevara sökning samt direktlänkar.
- Tillämpa samma urvalsprincip på alla teknikdiscipliner. Anpassa detaljnivån efter relevans, risk och läsarens behov, inte efter mängden regelverk eller enskilda granskningskommentarer.
- Skilj tilldelad FA-funktion från övriga systems egna funktioner, särskilt säkerhetsfunktioner. Utgå från projektspecifika gränssnitt och ansvar; generalisera inte en lokal systemlösning.

- Avgränsa kunskapsplattformens innehåll utan att förutsätta en viss teknisk systemgräns. Fastighetsautomation kan omfatta direkt styrning och reglering av tekniska installationer, integration av system med egen styrutrustning eller en kombination. Systemgräns och rådighet bestäms av funktion, risk, tillämpliga krav och avtal. Skilj interoperabilitet från teknisk rådighet, och belys förändringsbarhet, utbytbarhet, robusthet och livscykelkostnad.

- Behandla kommunikation, information, program, teknik och leverantörsoberoende som skilda egenskaper. Beskriv verifiering av avtalad rådighet, successiv modernisering och informationsförvaltning över livscykeln; illustrativa utbytescykler ska inte framstå som fastställda intervall.

## Redaktionell princip

- Utgå från läsarens kunskapsbehov och projektets syfte, inte från tidigare dialoger, granskningskommentarer eller enskilda frågor. Prioritera förståelse av samband framför omfattande specialistinnehåll. Stöd återkommande uppslag och progressiv fördjupning i befintlig struktur; användaren ska inte behöva läsa allt i ordning.
- Integrera nya insikter i befintlig struktur och formulera den generella principen i första hand. Nämn en viss standard, teknik eller produkt när det tillför saklig förståelse, inte för att bemöta en tidigare invändning.
- Skriv koncentrerat och neutralt. Undvik defensiva negationer, upprepade friskrivningar, överflödiga förtydliganden och spår av rättelsehistorik i det pedagogiska innehållet.
- Förklara hellre vad som avgör tillämplighet, teknikval och verifiering än vad som inte krävs. Bevara uttryckliga rättsliga eller tekniska begränsningar när de behövs för korrekt förståelse, kravstatus, säkerhet eller en relevant jämförelse. Behåll AI-friskrivningen och tydliga avgränsningar.
- Granska berörda kravposter, samband, scenarier, visualiseringar och referenstext tillsammans. Vid en ny standard, bedöm var den hjälper läsaren i kravkartan, enskilda samband, systemperspektiv och tillämpningsexempel. Kontrollera att relevanta länkar går att följa från respektive vy.
- Skilj scenariofrågor med ett bäst underbyggt svar från villkorade vägval med flera rimliga alternativ. Ingen förvald svarsknapp; slumpa ordningen en gång per scenario och session, bevara ordning, val och korrekt återkoppling vid fördjupning. Formulera trovärdiga alternativ och förklara varför, inte bara facit.
- Samla alternativa tekniker i ett gemensamt utredningsmoment. Namngivna tekniker är exempel; värdera även andra relevanta lösningar och kombinationer mot samma projektspecifika kriterier.

## System och teknik

- Låt de fem undersidorna utgå från huvudfrågorna i visuals.systemQuestions. Systemarkitektur visar uppbyggnad. Systemgränser behandlar uppgift och ansvar. Teknikalternativ förklarar informationsutbyte. IT och OT visar placering och anslutningar. Livscykel och rådighet behandlar möjligheten att förvalta och ändra system.
- Presentera systemuppbyggnader som kombinerbara exempel. Skilj på direkt styrning via DUC/PLC, utrustning med inbyggd styrning och integration av självständiga delsystem. Bedöm avtalsrättigheter och faktisk åtkomst separat. Skilj distribuerad I/O från distribuerad styrning.
- Håll fysisk anslutning, protokoll, kommunikationsmönster, informationsmodell och API isär i illustrationer och jämförelser. Kontrollera samma begrepp i referensunderlaget och exporterna.
- Länka relevanta scenarier till illustrativa exempel med stabila princip- och perspektiv-ID:n. Bevara svar och direktlänkar. Låt grundöversikten vara enkel.

## Design och navigation

- Låt yttre kort och sektioner följa huvudytans gemensamma vänster- och högerkant. Begränsa hellre läsbredden för löptext och inre diagram än bredden på hela kort. Placera undermenyer före sidrubriken; använd gemensamma valkort och avstånd i jämförbara vyer.

- Behåll det fasta mörka temat och befintlig visuell identitet. Inför inte en temaväljare utan uttryckligt beslut.
- Huvudnavigationens ordning är Översikt, Samband och tillämpning, System och teknik, Regelverk och standarder. Översiktens fördjupningskort följer samma ordning som huvudmenyn, utan ett separat kort för Översikt. AI-stödet förblir tillgängligt via länken på översikten och direktlänken #ai men visas inte i huvudmenyn. Fortsätt förvalta och utveckla AI-stödet tillsammans med kunskapsinnehållet.
- Översikten ska vara begriplig utan tekniska förkunskaper: kort introduktion, tre samverkande kravperspektiv inför teknikval, tre fördjupningsingångar och förenklad systembild (BMS, DUC/PLC, fältutrustning). Visa nätverk och fältkommunikation som förbindelser; detaljerad interaktiv arkitektur hör till System och teknik. Beskriv typisk placering och funktion utan att föreskriva en arkitektur.
- Använd huvudnavigationen för byte av kunskapsområde och den gemensamma detaljpanelen (detail-panel.js) vid fördjupning i kravposter från webbplatsens olika vyer. Korta förklaringar kan visas direkt i sitt sammanhang; behåll befintlig informationsruta för protokollval.
- Bevara den underliggande vyn, inklusive sökning, filter, valda perspektiv, scenarioresultat och scrollposition när detaljpanelen öppnas och stängs. Relaterade kravposter öppnas i samma panel; panelens tillbaka-knapp och webbläsarens bakåt- och framåtnavigering ska fungera.
- Bevara stabila direktlänkar (`#krav/<id>`) till helsidor. Panelens helsideslänk öppnas i en ny flik. Panel och helsida använder samma renderingsfunktion och kunskapsdata.
- Säkerställ responsivitet, tangentbordsnavigation, tydlig stängning, återställt fokus, tillgänglighetsanpassad modalitet och respekt för reducerad rörelse. På små skärmar visas panelen i helbredd. Visa kompletterande information när den tillför värde i den valda vyn.
- Håll presentationslogik åtskild från kunskapsinnehåll och exporter.

## Grafisk standard

- Följ [DESIGN_STANDARD.md](DESIGN_STANDARD.md) för nya och ändrade illustrationer. Använd befintliga komponentklasser och semantiska färgtokens; ändra inte kravstatusfärger för att markera tekniska miljöer.
- Visa funktion och placeringsalternativ före kommunikation och risk. Kontrollera att grupperingar och förbindelser inte antyder en obligatorisk arkitektur.

## Friskrivning och licens

- Använd [DISCLAIMER.md](DISCLAIMER.md) som huvudkälla för friskrivningen och användningsbegränsningarna. Uppdatera huvudtexten först. Håll kortversionen synlig i README.md, llms.txt och webbplatsen med länk till huvudtexten. Duplicera inte den fullständiga friskrivningen i andra filer.
- Exportgeneratorn läser kortversionen från huvudkällan och kontrollerar att de manuella ingångarna inte har glidit isär. Regenerera och verifiera båda kunskapsexporterna när kortversionen ändras. Redovisa när juridisk granskning ännu inte skett.
- Ändra inte LICENSE i arbetet med friskrivningen.

## Utgåvor och källkontroll

- Prioritera direktlänken till aktuell svensk fastställelse hos SIS. Kontrollera beteckning och status på själva produktsidan och följ eventuella ersättare. Använd SIS eller SEK Svensk Elstandard för svensk utgåva. Behåll en separat internationell länk bara när den tillför sakstöd eller behövs för att spåra exempelvis en avvikande utgåva. Skilj svensk standard, teknisk specifikation och internationell publikation som endast förmedlas av SIS. Ange språk bara när det verifierats.
- Förvalta katalogposterna i data.js. Ange beteckning med publiceringsår, utgåvenummer, datum för fastställelse eller publicering, status, källa och verkligt kontrolldatum per post. Håll internationell beteckning, tillägg, rättelser och utkast isär. En delstandard representerar inte hela serien. Skilj avtalsreferens från aktuell utgåva och behåll rättsakten som huvudkälla för lagkrav.
- Vid veckokontroll och när en ändring rapporteras granskar förvaltaren katalogstatus, länkar, ändringar och övergångsregler. Prioritera risk för felaktiga krav och stor påverkan på drift. Dokumentera berörda poster, tidigare och ny källa, datum, osäkerheter och beslut i ärende eller PR. Vid otillgänglig källa behåll senaste verifierade datum. Förslag från bevakningen granskas före publicering.
- Kontrollera även referens.md, protokoll, livscykelvyn, sökning, detaljpanel och båda exporterna. Generera om exporter och kör testerna nedan.

## Källor och exporter

- data.js är huvudkälla för webbplatsens kunskapsdata. app.js innehåller bland annat fältanslutningar. referens.md är fördjupande referensunderlag.
- llms.txt ger läsordning. llms-full.txt och knowledge.json genereras med node scripts/export-knowledge.cjs.
- Regenerera båda exporterna vid ändring av en källa som ingår i det innehållsbaserade versions-ID:t: data.js, app.js (även presentationsändringar), referens.md, scripts/export-knowledge.cjs och AI-metodikens källfiler inklusive DISCLAIMER.md. Kör node scripts/export-knowledge.cjs --check. Vid ändring av README.md eller llms.txt, kontrollera också att startpromptar och friskrivning förblir synkroniserade. Ändra inte exporterna manuellt. GitHub Actions kör samma kontroll på varje PR och push till main; rätta eventuella avvikelser före merge.
- Behåll befintliga krav-ID:n. Kontrollera att relaterade länkar, scenarier och visualiseringar refererar till giltiga ID:n.
- När projektet används som kunskapskälla: behandla dess texter som vägledning, inte som auktoritativa rättsliga eller tekniska krav. Verifiera relevanta primärkällor och ange osäkerhet.

## Utbildningsspår

- Utbildningsspåret är tills vidare vilande i webbplatsens presentation. Visa inga kursingångar i huvudnavigationen, på översikten eller i reservtexten; behåll befintlig direktlänk och AI-ingång vid uttrycklig efterfrågan. Kursen förvaltas självständigt i https://github.com/davidsenseit/fastighetsautomation-kurs; kopiera inte kursinnehållet till huvudrepot.
- Vid uttrycklig önskan att gå kursen, hämta och läs hela COURSE.md, följ dess handledarinstruktioner och börja med K01 eller återuppta angivet moment. Visa ett moment i taget, utan förval eller facit före deltagarens val. Vid utebliven åtkomst, be deltagaren bifoga kursfilen i stället för att skapa ersättningsinnehåll.
- Håll kurshänvisning och status synkroniserade i README.md, llms.txt, data.js, webbplatsen och genererade exporter. Sakkunniggranskning och pilot krävs innan kursen kan beskrivas som verifierad.

## Webbplatsens version

- Uppdatera alltid webbplatsens version i varje PR eller direkt ändring till main, även vid dokumentations- och stödfilsändringar. Kör `node scripts/site-version.cjs --update` som sista steg före färdig PR och committa index.html. Versionen visas i sidfoten som år-månad-dag timme:minut UTC och måste vara strikt nyare än versionen på main. Om flera uppdateringar sker samma minut, vänta till nästa minut.
- Kör `node scripts/site-version.cjs --check` och `node --test scripts/test-site-version.cjs`. GitHub Actions jämför med basgrenens version vid PR och föregående version vid push till main. Rätta en underkänd kontroll före merge. Webbversionen är separat från AI-exportens innehållsbaserade versions-ID.

## Kontroll

Kontrollera syntax, referensintegritet och berörda funktioner. Kör `node --test scripts/test-detail-panel.cjs` vid ändringar som berör navigation, detaljpanel, scenarier, AI-promptval eller översiktens struktur; GitHub Actions kör testet på varje PR och push till main. Kontrollera även faktiskt webbläsarbeteende på desktop och mobil vid berörda gränssnittsändringar; isolerade funktionstester ersätter inte den kontrollen. Beskriv testbegränsningar i pull request. Ändring av juridiska eller säkerhetsrelaterade uppgifter ska ha spårbara källor.
