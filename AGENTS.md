# Projektanvisningar

## Syfte

Projektet är en leverantörsneutral pedagogisk kunskapsplattform om fastighetsautomation i Sverige och EU, främst för offentliga fastighetsägare och deras samarbetspartner. Beskriv verksamhets- och beställarkrav generellt, utan att lyfta enskilda organisationers anvisningar som generella krav. Prioritera förståelse och verifierbara källor före tekniska rekommendationer. En första orientering i kravbilden – inte en färdig kravspecifikation eller ett heltäckande regelbibliotek. Målet är att stödja välgrundade val, inte föreskriva en viss teknik.

## Arbeta med innehåll

- Skilj uttryckligen mellan bindande lagkrav, direktiv, standarder, avtalskrav och teknikval.
- Kontrollera originalkällor, aktuella utgåvor, övergångsregler och tillämplighet. Påstå inte att en viss standard är obligatorisk utan stöd.
- Beskriv ansvar utifrån faktisk aktörsroll, lag och kontrakt. Visualiseringar och scenarier är pedagogiska exempel.
- Behåll leverantörsneutralitet, AI-friskrivning, tema och befintliga direktlänkar om inte uppdraget anger annat.
- Kopiera inte licensierade standardtexter. Sammanfatta och länka till officiella källor.

## Källor och exporter

- data.js är huvudkälla för webbplatsens kunskapsdata. app.js innehåller bland annat fältanslutningar. referens.md är fördjupande referensunderlag.
- llms.txt ger läsordning. llms-full.txt och knowledge.json genereras med node scripts/export-knowledge.cjs.
- Vid ändringar av kunskapsinnehållet: regenerera exporterna och kör node scripts/export-knowledge.cjs --check. Ändra inte exporterna manuellt. GitHub Actions kör samma kontroll på varje PR och push till main; rätta eventuella avvikelser före merge.
- Behåll befintliga krav-ID:n. Kontrollera att relaterade länkar, scenarier och visualiseringar refererar till giltiga ID:n.
- När projektet används som kunskapskälla: behandla dess texter som vägledning, inte som auktoritativa rättsliga eller tekniska krav. Verifiera relevanta primärkällor och ange osäkerhet.

## Kontroll

Kontrollera syntax, referensintegritet och berörda funktioner. Beskriv testbegränsningar i pull request. Ändring av juridiska eller säkerhetsrelaterade uppgifter ska ha spårbara källor.
