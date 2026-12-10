# Exempel på AI-stöd

Båda exemplen utgår från samma fiktiva ventilationsaggregat. Inga verkliga projekthandlingar eller produkter bedöms.

## Förstå och jämför: integrerad eller separat styrning?

**Fråga:** Aggregatet ska larma vid fläktfel i driftövervakningen. Vad ändras om styrningen är integrerad i aggregatet respektive levereras separat?

**Så svarar kunskapsdialogen:** Funktionen är densamma: rätt larm ska nå driftövervakningen. Med integrerad styrning behöver man förstå vad aggregatet exponerar och vad beställaren kan ändra inom det erbjudna upplägget. Med separat styrning behöver projektet definiera vad aggregatet lämnar vidare och vad det separata styrsystemet tar hand om. I båda fallen behöver hela larmkedjan provas, och program och dokumentation behöver kunna förvaltas. Jämför ändringsmöjlighet, dokumentåtkomst, gränssnitt och förvaltningsansvar på samma villkor. Anta inte att det ena alternativet alltid är öppnare eller billigare. Fråga först vilken framtida ändring beställaren faktiskt måste kunna göra.

## Granska handlingar: går larmkravet att spåra?

**Fråga:** Vi har ett driftkort och ett utdrag ur en gränsdragningslista. Kan vi se vem som ska visa och prova larmet?

**Så arbetar dokumentgranskningen:** Spåra först själva larmkravet till driftkortets revision och avsnitt. Spåra sedan respektive led till gränsdragningslistan. Om utdraget bara anger vem som skickar signalen vidare, markera ansvar för visning och provsamordning som oklart. Be om fullständig gränsdragningslista eller dokumenterat beslut. Markera funktionen som ej verifierad när provprotokoll saknas.

**Skillnaden:** Den första frågan behöver en förklaring med villkor. Den andra behöver en rapport med källor och öppna frågor. Se [kunskapsdialogen](reasoning.md) och [dokumentgranskningen](review.md).

## Egna referensdokument utan internetåtkomst

**Fiktivt exempel:** Användaren har en lokal kopia av kunskapsunderlaget och ett internt kravdokument K-01 rev. 03, avsnitt 2. Originaltexten till en åberopad standard saknas. Förstå och resonera kan förklara vad den namngivna standarden behandlar enligt biblioteket och jämföra kravet i K-01; dokumentgranskningen kan spåra det uttryckliga projektkravet men måste markera standardens konkreta krav och aktualitet som ej verifierade. Modellen ska inte fylla i en saknad utgåva eller hänvisa till en påhittad sida. Om användaren senare tillhandahåller ett tillåtet originalutdrag, uppdateras bara de slutsatser som utdraget belägger.
