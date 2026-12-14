# Användarpilot för fastighetsautomation

Underlag till [#75](https://github.com/davidsenseit/fastighetsautomation/issues/75). Inga deltagarresultat har registrerats. Syftet är att ta reda på vad läsaren själv kan förklara och använda efter besöket.

## Förberedelser

Välj minst två målgrupper med olika förkunskaper, exempelvis projektledare utan automationsbakgrund och VVS-projektörer eller förvaltare. Låt båda grupperna pröva dator och mobil. Variera vilken enhet deltagarna börjar med och markera återbesök. Anteckna version, webbläsare och kända hinder från #76. Använd en deltagarkod och publicera bara avidentifierade resultat.

Läs upp en fråga i taget. Håll bedömningsstödet dolt. Be deltagaren tänka högt. Notera första klick och när hjälp behövs. Mät tid för varje uppgift från att frågan är läst. Börja från [översikten](https://davidsenseit.github.io/fastighetsautomation/) vid varje fristående uppgift. Tiderna i [projektplanen](PROJECT_PLAN.md) är jämförelsemått. Låt deltagaren avsluta även efter måltiden.

## Frågor till deltagaren

**Före besöket.** Hur skulle du förklara fastighetsautomation för en kollega? Vad behöver du veta inför ett byte av ventilation i en skola?

**Första intryck.** Titta fritt på sidan. Vad kan den hjälpa dig med? Vad skulle du behöva ta reda på någon annanstans? Visa var du skulle börja om du ansvarade för upphandling, modernisering eller daglig drift. Välj en av uppgifterna.

1. I ett klassrum kommer fler elever in. Hur kan byggnaden reagera? Vad skulle driftpersonalen kunna se?
2. En leverantör säger att en viss standard är obligatorisk. Hur skulle du undersöka det?
3. Skolan ska få ett nytt ventilationsaggregat. Vad behöver du veta innan du kan avgöra vilka krav som gäller?
4. Två leverantörer erbjuder olika lösningar för styrningen. Visa hur de skiljer sig och vad skolan behöver kunna göra i båda fallen.
5. Hitta en svensk bestämmelse om styrning i befintliga lokalbyggnader. Visa var du hittade den och vad som avgör om den gäller här. Gå tillbaka till din utgångspunkt.
6. I ett fiktivt avtal ska luftflödet vid ett visst prov vara minst 200 l/s. Två jämförbara prov visar 210 respektive 180 l/s. Hur tolkar du resultaten? Var letar du efter kravet och resultatet om styrningen byts nästa år?

**Nytt fall.** Ett bibliotek vill spara energi genom att ändra ventilationens drifttider. Vad behöver vägas samman? Vad vill du undersöka innan du tar ställning?

**Återbesök.** Hitta tillbaka till en källa eller förklaring du använde. Vad blev lättare eller svårare? Stäng sidan och förklara återigen fastighetsautomation för en kollega. Vad har blivit tydligare? Var blev det för mycket information?

## Bedömningsstöd för testledaren

| Moment | Observera |
| --- | --- |
| Första intryck | Förstår deltagaren syfte och avgränsning? Leder första valet till ett användbart svar? |
| 1 | Kopplar deltagaren mätning till lokal styrning och uppföljning? |
| 2 | Skiljer deltagaren lagkrav, standard och avtal åt? |
| 3 | Identifierar deltagaren en relevant källa och saknade uppgifter om byggnad eller system? |
| 4 | Kan deltagaren visa var regleringen sker och skilja funktion från teknikval? |
| 5 | Når deltagaren rätt författning och bestämmelse, kontrollerar datum och villkor och hittar tillbaka? |
| 6 | 210 uppfyller det angivna minimivärdet och 180 avviker. Kan deltagaren koppla avtalad funktion eller driftkort till provprotokoll och omprov? Värdena är enbart för detta exempel. |
| Nytt fall | Minst två perspektiv och en konkret utredningsfråga, exempelvis energi, inomhusmiljö och öppettider. |
| Återbesök | Jämför deltagarens egna ord före och efter. Skilj ny förståelse från förkunskaper och gissningar. |

**Separat AI-moment.** Efter webbprovet får deltagaren använda ett eget tillåtet eller fiktivt underlag i godkänd miljö. Be deltagaren visa vilket dokument ett påstående stöds av och vad som återstår att verifiera. Följ [utvärderingsprotokollet](tests/ai/evaluation.md). Anteckna utebliven åtkomst eller ej genomfört moment. AI-svar räknas inte som självständig förståelse av webbplatsen.

## Resultatmall

Använd en rad per försök. Ange utfall som självständigt, med hjälp, missförstått, avbrutet eller ej prövat. Notera tekniskt hinder separat.

| Kod, grupp och förkunskap | Datum, version och enhet | Uppgift och första val | Tid och hjälp | Utfall och belägg | Hinder och förslag |
| --- | --- | --- | --- | --- | --- |
| | | | | | |

Sammanställ per målgrupp och enhet med antal försök och bortfall. Redovisa vad deltagarna kunde förklara före och efter. Klassificera hinder som sakfel, begriplighet, navigation, åtkomst eller teknik. För varje fynd i #81 anges belägg, konsekvens, beslut och eventuellt omprov. Pröva först om en förenkling eller bättre hänvisning räcker.
