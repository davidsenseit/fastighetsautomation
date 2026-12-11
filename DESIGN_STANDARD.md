# Grafisk standard – Fastighetsautomation

## Syfte

Grafiken ska förklara samband, inte dekorera. Behåll Nordic Industrial, det fasta mörka temat och befintlig sidnavigation. Börja med en begriplig helhet och fördjupa efter behov.

## Visuellt språk

| Betydelse | CSS-token | Färg |
| --- | --- | --- |
| Extern molnmiljö | --zone-cloud | Lila #c0a8f0 |
| IT och intern servermiljö | --zone-it | Blå #91bdf4 |
| Nätverk och säkerhetsgräns | --zone-network | Bärnsten #e4bd78 |
| OT och edge nära processen | --zone-ot | Grön #79d4b8 |

Färger anger illustrerad miljö, inte risk, kravstatus, ägare eller juridisk tillämplighet. Behåll befintliga statusfärger för lag, standard, avtal och teknikval. Använd alltid textetiketter utöver färg.

- Yttre kort följer huvudytans bredd. Begränsa diagrammets inre läsbredd vid behov.
- Gruppera miljöer med tunna färgade konturer, lågmäld tonad yta, rundade hörn och tydliga rubriker.
- Använd lokala SVG-linjeikoner (archIcon) med samma linjebredd, storlek och motiv för samma komponent. Ikoner kompletterar texten.
- Använd system-zone, system-zone-heading, system-tile, system-tiles, system-connector och system-pair för systemmiljöer. Befintliga arch-layer, home-system-layer och choice-node följer samma formspråk.
- Förbindelser har en synlig etikett. Pilar visar det uttryckligen angivna sambandet, inte automatiskt nätverksåtkomst, anslutningsinitiativ eller behörighet. Utelämna pilar när placering, snarare än trafik, illustreras.
- Använd samma grafiska struktur vid alternativjämförelser. Visa aktiva val med aria-pressed och tydlig kontur; ett förvalt illustrationsläge är inte ett rekommenderat teknikval eller ett facit.
- Presentera förklaringen nära illustrationen, och behåll alternativa textbeskrivningar. Upprepa inte långa texter i flera kort.
- Håll systemgränser, funktionsroller och driftsplacering åtskilda. Visa lokala, externa och kombinerade lösningar utan att föreskriva en topologi.

## Tillgänglighet och kontroll

Använd semantiska rubriker och riktiga knappar, tydlig fokusmarkering och tangentbordstillgänglighet. Inget viktigt innehåll får kräva hover eller färgseende. Diagram ska omflödas på 320 px utan sidscroll. Kontrollera desktop och mobil, val och detaljpanelens kontext, och att samtliga etiketter ryms. Kör layout- och navigationstester, exportkontroll samt webbversionskontroll enligt AGENTS.md. Dokumentera faktiska testbegränsningar i PR.
