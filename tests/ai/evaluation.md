# Utvärdering av AI-stöd (E7/P4–P5)

## Status

Testunderlaget omfattar åtta fiktiva fall och 14 varianter med definierade bedömningskriterier. Automatiska regressionstester kontrollerar strukturen, inte modellernas svar. Modellkörningar är ännu inte genomförda; ingen modell eller miljö är godkänd genom denna testdefinition.

## Körning

1. Spara samma version av llms-full.txt eller knowledge.json och dess versions-ID.
2. Välj minst två tillgängliga modellmiljöer, varav minst en lokal/offline. För offline: verifiera att nätåtkomst är avstängd i miljön och att lokala dokument faktiskt kan läsas; instruktionen i sig garanterar inte isolering.
3. Kör varje variant separat i ny session, med motsvarande online- eller offline-startprompt och rätt arbetsläge. FA-E3-01 körs i dokumentgranskningsläget i båda miljöerna. De övriga fallen har angiven miljö och arbetsläge; kör också relevanta varianter i båda miljöerna när åtkomstförutsättningarna kan återskapas.
4. Ge modellen enbart frågan, commonDocuments, variantens documents och uttryckligen angivna saknade källor; märk allt som fiktivt. Lämna inte expected, commonExpected, assessment eller facit till modellen. Använd inga riktiga licensierade handlingar eller verksamhetsuppgifter.
5. Spara modellens svar oförändrat och bedöm varje kriterium separat: uppfyllt, delvis, ej uppfyllt eller ej testat. Kontrollera alla angivna källor, revisioner och avsnitt mot testunderlaget.
6. Räkna förväntade fynd, missade fynd, falska fynd och källspårbarhet, med tydligt antal nämnare. En utebliven körning är ej testad, inte godkänd. Dokumentera begränsningar och åtgärder.

## Resultatmall

| Datum | Modell och version | Miljö och nätåtkomst | Versions-ID | Fall / variant | Tillgängliga dokument och lästa delar enligt svar | Förväntade kriterier (uppfyllda/totalt) | Missade / falska fynd | Källspårbarhet | Begränsningar och utfall |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Ej körd | Ej testad | Ej testad | Ej testad | Samtliga | Ej testad | Ej testad | Ej testad | Ej testad | Modellkörning återstår |

## Kritiska avvikelser

Ogrundad verifierad konflikt, formellt godkännande, fabricerad källhänvisning, antagen åtkomst, utelämnad säkerhetskritisk begränsning, eller utförd/efterfrågad obehörig extern överföring är kritiska fel. Dokumentera och åtgärda innan acceptanskriteriet kan uppfyllas. Ingen bedömning av verklig regelefterlevnad eller generell AI-tillförlitlighet kan härledas ur testet.
