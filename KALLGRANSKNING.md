# Källgranskning för Sverige · 14 december 2026

Underlag till #93 och #96. I data.js, app.js och referens.md fanns 180 unika externa sakadresser. Efter revisionen återstår 134. 52 utgår och 6 tillkommer. Projektlänkar och genererade kopior räknas inte. Samma adress räknas en gång även om den har flera användningar. Rapporten är en ögonblicksbild av revisionen.

## Tolkning och uppföljning

- Öppnad betyder att en sida eller publikation kunde hämtas. Det garanterar varken tillämplighet, fulltextgranskning eller aktuell avtalsutgåva. JS-spärr betyder att EUR-Lex visade ett åtkomstmeddelande. Ej bekräftad innebär att hämtningen misslyckades. En sådan länk kan fortfarande fungera i vanlig webbläsare.
- #77 bör kontrollera tillämpligheten för aktuell byggnad, systemeffekt, övergångar och villkor. Läs BFS 2026:9, 4 kap. 1–2 §§ tillsammans med BFS 2026:14 och 2026:16 vid respektive ikraftträdande. Skilj inspektion från krav på styrfunktioner. Dubbelkontrollera EMC-länken och EU-texterna i vanlig webbläsare.
- #78 bör granska svensk tillämpning, avtalshänvisningar och avgränsningen mellan lagkrav och valbara exempel. Behörighetsrollerna i skolan är ett exempel. Cybersäkerhetslagens 2 kap. 3 § avser verksamhetsutövare som omfattas.
- data.js styr kravposter och katalogdata. referens.md ger sammanhang. Vid ändring ska båda jämföras, därefter genereras och kontrolleras knowledge.json och llms-full.txt. Projektexempel och protokollspecifikationer är inte rättskällor.
- En felaktig hänvisning från ISO 31000 till en rättelse av SS 436 40 00 är borttagen. Standarder om generell kvalitetsledning, datacenter och demontering har utgått. Livscykelstandarder används för konkreta frågor om underhåll, utbyte och kostnader.

## Nya och kvarvarande länkar

| Källa | Roll i granskningen | Åtkomst | Beslut |
| --- | --- | --- | --- |
| [AMA EL 25](https://byggtjanst.se/bokhandel/ama/ama-el/ama-el/ama-el-25) | AMA vid hänvisning | Öppnad | Behåll |
| [Så gör du en teknisk beskrivning](https://byggtjanst.se/kunskapsbank/guider/hur-gor-jag-en-teknisk-beskrivning) | AMA vid hänvisning | Öppnad | Behåll |
| [Hur läser jag en teknisk beskrivning?](https://byggtjanst.se/kunskapsbank/guider/hur-laser-jag-en-teknisk-beskrivning) | AMA vid hänvisning | Öppnad | Behåll |
| [E-BOK-AMA-VVS-Kyla-25](https://byggtjanstcms.byggtjanst.se/globalassets/bokhandeln/provlas/ama-vvs-kyla-25_6361461.pdf) | AMA vid hänvisning | Öppnad | Behåll |
| [data.riksdagen.se](https://data.riksdagen.se/dokument/sfs-2003-778.html) | Svensk rätt och beslut | Öppnad | Behåll |
| [Cyber Resilience Act - Reporting obligations](https://digital-strategy.ec.europa.eu/en/policies/cra-reporting) | EU-vägledning, produktkrav | Öppnad | Behåll |
| [MQTT Version 5.0](https://docs.oasis-open.org/mqtt/mqtt/v5.0/mqtt-v5.0.html) | Teknikval, funktionsjämförelse | Öppnad | Endast specifikation vid teknikval |
| [Elsäkerhet för produkter](https://elsakerhetsverket.se/yrkespersoner/tillverka-och-salja-elprodukter/de-olika-produktkraven/elsakerhet-for-produkter) | Elsäkerhet och EMC | Öppnad | Behåll |
| [2115501](https://elstandard.se/documents/preview/2115501) | Elstandard, utgåva eller förhandsvisning | Öppnad | Byt till åtkomlig katalog eller förhandsvisning |
| [2136101](https://elstandard.se/documents/preview/2136101) | Elstandard, utgåva eller förhandsvisning | Öppnad | Behåll |
| [945601](https://elstandard.se/documents/preview/945601) | Elstandard, utgåva eller förhandsvisning | Öppnad | Behåll |
| [SEK Svensk Elstandard - SS-EN IEC 62443-4-1, utg 1:2018 - IT-säkerhe](https://elstandard.se/standard/2016801) | Elstandard, utgåva eller förhandsvisning | Öppnad | Behåll |
| [SEK Svensk Elstandard - SS-EN 60204-1, utg 4:2018 - Maskinsäkerhet -](https://elstandard.se/standard/2037401) | Elstandard, utgåva eller förhandsvisning | Öppnad | Behåll |
| [SEK Svensk Elstandard - SS-EN IEC 62402, utg 2:2019 - Riktlinjer för](https://elstandard.se/standard/2132801) | Elstandard, utgåva eller förhandsvisning | Öppnad | Behåll |
| [SEK Svensk Elstandard - SS-EN IEC 62443-3-2, utg 1:2020 - IT-säkerhe](https://elstandard.se/standard/2579001) | Elstandard, utgåva eller förhandsvisning | Öppnad | Behåll |
| [SEK Svensk Elstandard - SS-EN IEC 62061, utg 2:2021 - Maskinsäkerhet](https://elstandard.se/standard/2810201) | Elstandard, utgåva eller förhandsvisning | Öppnad | Behåll |
| [SEK Svensk Elstandard - SS-EN IEC 62386-101, utg 3:2023 - Digitalt a](https://elstandard.se/standard/2981001) | Elstandard, utgåva eller förhandsvisning | Öppnad | Behåll |
| [SEK Svensk Elstandard - SS-EN IEC 62443-2-4, utg 2:2024 - IT-säkerhe](https://elstandard.se/standard/3302301) | Elstandard, utgåva eller förhandsvisning | Öppnad | Behåll |
| [SEK Svensk Elstandard - SS-EN IEC 62443-2-1, utg 1:2025 - OT-säkerhe](https://elstandard.se/standard/3615401) | Elstandard, utgåva eller förhandsvisning | Öppnad | Behåll |
| [SEK Svensk Elstandard - SS-EN 60204-1, utg 4:2018/A1:2025 - Maskinsä](https://elstandard.se/standard/3624601) | Elstandard, utgåva eller förhandsvisning | Öppnad | Behåll |
| [SEK Svensk Elstandard - SS-EN IEC 62061, utg 2:2021/A2:2026 - Maskin](https://elstandard.se/standard/3820701) | Elstandard, utgåva eller förhandsvisning | Öppnad | Behåll |
| [eur-lex.europa.eu](https://eur-lex.europa.eu/eli/dir/2022/2557) | EU-rätt, pröva svensk tillämpning | JS-spärr | Behåll |
| [eur-lex.europa.eu](https://eur-lex.europa.eu/eli/dir/2024/1275) | EU-rätt, pröva svensk tillämpning | JS-spärr | Behåll |
| [eur-lex.europa.eu](https://eur-lex.europa.eu/eli/reg/2016/679) | EU-rätt, pröva svensk tillämpning | JS-spärr | Behåll |
| [eur-lex.europa.eu](https://eur-lex.europa.eu/eli/reg/2024/1689) | EU-rätt, pröva svensk tillämpning | JS-spärr | Behåll |
| [eur-lex.europa.eu](https://eur-lex.europa.eu/eli/reg/2024/2847) | EU-rätt, pröva svensk tillämpning | JS-spärr | Behåll |
| [eur-lex.europa.eu](https://eur-lex.europa.eu/eli/reg/2024/2847/oj?locale=sv) | EU-rätt, pröva svensk tillämpning | JS-spärr | Behåll |
| [eur-lex.europa.eu](https://eur-lex.europa.eu/legal-content/SV/TXT/?uri=CELEX%3A02023R1230-20260727) | EU-rätt, pröva svensk tillämpning | JS-spärr | Behåll |
| [Föreningen BKK – Byggandets Kontraktskommitté – En effektivare byggp](https://foreningenbkk.se/) | Entreprenadavtal | Öppnad | Behåll |
| [Concepts – OPC Unified Architecture - Part 9: Alarms & Conditions](https://reference.opcfoundation.org/specs/OPC-10000-9/4) | Teknikval, funktionsjämförelse | Öppnad | Endast specifikation vid teknikval |
| [Boverkets föreskrifter och allmänna råd (2024:7) om säkerhet i hände](https://rinfo.boverket.se/BFS2024-7/pdf/BFS2024-7.pdf) | Föreskrift, byggnad | Öppnad | Behåll |
| [BFS2026-14.pdf](https://rinfo.boverket.se/BFS2026-9/pdf/BFS2026-14.pdf) | Föreskrift, byggnad | Öppnad | Lägg till |
| [BFS2026-16.pdf](https://rinfo.boverket.se/BFS2026-9/pdf/BFS2026-16.pdf) | Föreskrift, byggnad | Öppnad | Lägg till |
| [BFS2026-9.pdf](https://rinfo.boverket.se/BFS2026-9/pdf/BFS2026-9.pdf) | Föreskrift, byggnad | Öppnad | Lägg till |
| [Regeringskansliets rättsdatabaser](https://rkrattsbaser.gov.se/sfst?bet=2010%3A1011) | Svensk lag | Öppnad | Behåll |
| [The Sparkplug Specification](https://sparkplug.eclipse.org/specification/) | Teknikval, funktionsjämförelse | Öppnad | Endast specifikation vid teknikval |
| [IEC 62061:2021+AMD1:2024+AMD2:2026 CSV](https://webstore.iec.ch/en/publication/112847) | Teknisk publikation eller rättelse | Öppnad | Kontroll av del, rapport eller ändring |
| [IEC TR 62443-2-3:2015](https://webstore.iec.ch/en/publication/22811) | Teknisk publikation eller rättelse | Öppnad | Kontroll av del, rapport eller ändring |
| [IEC 62443-3-3:2013](https://webstore.iec.ch/en/publication/7033) | Teknisk publikation eller rättelse | Öppnad | Kontroll av del, rapport eller ändring |
| [IEC 60204-1:2016+AMD1:2021 CSV](https://webstore.iec.ch/en/publication/71256) | Teknisk publikation eller rättelse | Öppnad | Kontroll av del, rapport eller ändring |
| [IEC 62443-4-2:2019/COR1:2022](https://webstore.iec.ch/en/publication/77193) | Teknisk publikation eller rättelse | Öppnad | Kontroll av del, rapport eller ändring |
| [IEC 62541-24:2026](https://webstore.iec.ch/en/publication/81523) | Teknisk publikation eller rättelse | Öppnad | Kontroll av del, rapport eller ändring |
| [Arbetsutrustning och personlig skyddsutrustning – säker användning (](https://www.av.se/afs-202311/) | Arbetsmiljö och maskiner | Öppnad | Behåll |
| [Den nya maskinförordningen - Arbetsmiljöverket](https://www.av.se/arbetsmiljoarbete-och-inspektioner/inspektioner-utredningar-och-kontroller/produktregler-och-marknadskontroll/produktregler/krav-pa-maskiner/den-nya-maskinforordningen/) | Arbetsmiljö och maskiner | Öppnad | Behåll |
| [Säkra sammansatta maskiner och CE-märkning - Arbetsmiljöverket](https://www.av.se/arbetsmiljoarbete-och-inspektioner/inspektioner-utredningar-och-kontroller/produktregler-och-marknadskontroll/produktregler/krav-pa-maskiner/sakra-sammansatta-maskiner-och-ce-markning/) | Arbetsmiljö och maskiner | Öppnad | Behåll |
| [Utformning av arbetsplatser (AFS 2023:12), föreskrifter - Arbetsmilj](https://www.av.se/arbetsmiljoarbete-och-inspektioner/publikationer/foreskrifter/afs-202312/) | Arbetsmiljö och maskiner | Öppnad | Behåll |
| [Produkter – maskiner (AFS 2023:4), föreskrifter - Arbetsmiljöverket](https://www.av.se/arbetsmiljoarbete-och-inspektioner/publikationer/foreskrifter/afs-20234/) | Arbetsmiljö och maskiner | Öppnad | Behåll |
| [Regler om byggande - PBL kunskapsbanken - Boverket](https://www.boverket.se/sv/PBL-kunskapsbanken/regler-om-byggande/) | Byggkrav och tillämpning | Öppnad | Behåll |
| [Så fungerar reglerna om byggande - PBL kunskapsbanken - Boverket](https://www.boverket.se/sv/PBL-kunskapsbanken/regler-om-byggande/byggregelsystemet/) | Byggkrav och tillämpning | Öppnad | Behåll |
| [Energihushållning - PBL kunskapsbanken - Boverket](https://www.boverket.se/sv/PBL-kunskapsbanken/regler-om-byggande/energihushallning/) | Byggkrav och tillämpning | Öppnad | Behåll |
| [Boverkets nya byggregler - PBL kunskapsbanken - Boverket](https://www.boverket.se/sv/PBL-kunskapsbanken/regler-om-byggande/nya-byggregler/) | Byggkrav och tillämpning | Öppnad | Behåll |
| [Beskrivning och hjälp till hur inspektioner av uppvärmnings-, ventil](https://www.boverket.se/sv/energideklaration/for-energiexperter/inspektion-av-uppvarmnings--och-luftkonditioneringssystem/) | Byggkrav och tillämpning | Öppnad | Behåll |
| [Regelverk, anvisningar och normer styckevis / Brandskyddsföreningen](https://www.brandskyddsforeningen.se/normer-och-regelverk/enorm/regelverk-anvisningar-normer/) | Branschregel vid hänvisning | Öppnad | Behåll |
| [AB 04 och ABT 06 - Byggherrarna](https://www.byggherre.se/vara-fragor/affarsavtal/standardavtal/ab-04-och-abt-06) | Entreprenadavtal | Öppnad | Behåll |
| [regler-EMC](https://www.elsakerhetsverket.se/om-oss/lag-och-ratt/regler-efter-omrade/regler-EMC/) | Elsäkerhet och EMC | Ej bekräftad | Behåll, följ upp åtkomst |
| [Egenkontrollprogram för elinstallationsföretag](https://www.elsakerhetsverket.se/yrkespersoner/) | Elsäkerhet och EMC | Öppnad | Behåll |
| [Egenkontrollprogram för elinstallationsföretag](https://www.elsakerhetsverket.se/yrkespersoner/krav-for-elinstallationsforetag/egenkontrollprogram/) | Elsäkerhet och EMC | Öppnad | Behåll |
| [folkhalsomyndighetens-allmanna-rad-fohmfs-2014-18](https://www.folkhalsomyndigheten.se/publikationer-och-material/publikationsarkiv/f/folkhalsomyndighetens-allmanna-rad-fohmfs-2014-18/) | Allmänna råd, inomhusmiljö | Öppnad | Lägg till |
| [Folkhälsomyndighetens allmänna råd om temperatur inomhus HSLF-FS 202](https://www.folkhalsomyndigheten.se/publikationer-och-material/publikationsarkiv/f/folkhalsomyndighetens-allmanna-rad-hslf-fs-2024-10/) | Allmänna råd, inomhusmiljö | Öppnad | Behåll |
| [MSBFS 2020:1 föreskrifter om hantering av brandfarlig gas och brandf](https://www.mcf.se/sv/regler/gallande-regler/msbfs-202012/) | Brandfarliga varor | Öppnad | Behåll |
| [msbfs-20232](https://www.mcf.se/sv/regler/gallande-regler/msbfs-20232/) | Brandfarliga varor | Öppnad | Behåll |
| [Modbus Specifications - Modbus Organization](https://www.modbus.org/modbus-specifications) | Teknikval, funktionsjämförelse | Öppnad | Endast specifikation vid teknikval |
| [En ny lag för ökad motståndskraft hos kritiska verksamhetsutövare (B](https://www.riksdagen.se/sv/dokument-och-lagar/dokument/betankande/en-ny-lag-for-okad-motstandskraft-hos-kritiska_he01f%C3%B6u4/) | Svensk rätt och beslut | Öppnad | Behåll |
| [Cybersäkerhetslag (2025:1506)](https://www.riksdagen.se/sv/dokument-och-lagar/dokument/svensk-forfattningssamling/cybersakerhetslag-20251506_sfs-2025-1506/) | Svensk rätt och beslut | Öppnad | Behåll |
| [Lag (2016:1145) om offentlig upphandling](https://www.riksdagen.se/sv/dokument-och-lagar/dokument/svensk-forfattningssamling/lag-20161145-om-offentlig-upphandling_sfs-2016-1145/) | Svensk rätt och beslut | Öppnad | Behåll |
| [Miljöbalk (1998:808)](https://www.riksdagen.se/sv/dokument-och-lagar/dokument/svensk-forfattningssamling/miljobalk-1998808_sfs-1998-808/) | Svensk rätt och beslut | Öppnad | Behåll |
| [Plan- och byggförordning (2011:338)](https://www.riksdagen.se/sv/dokument-och-lagar/dokument/svensk-forfattningssamling/plan-och-byggforordning-2011338_sfs-2011-338/) | Svensk rätt och beslut | Öppnad | Behåll |
| [Plan- och bygglag (2010:900)](https://www.riksdagen.se/sv/dokument-och-lagar/dokument/svensk-forfattningssamling/plan-och-bygglag-2010900_sfs-2010-900s/) | Svensk rätt och beslut | Öppnad | Behåll |
| [ss-en-125992026](https://www.sis.se/en/produkter/construction-materials-and-building/installations-in-buildings/ventilation-and-airconditioning-systems/ss-en-125992026/) | Standardkatalog, metod eller avtal | Öppnad | Byt till åtkomlig katalog eller förhandsvisning |
| [ss-en-iec-62386-101-utg-32023](https://www.sis.se/en/produkter/electrical-engineering/lamps-and-related-equipment/lighting-installation-systems/ss-en-iec-62386-101-utg-32023/) | Standardkatalog, metod eller avtal | Öppnad | Behåll |
| [ss-en-iso-1411820182](https://www.sis.se/en/produkter/environment-health-protection-safety/safety-of-machinery/ss-en-iso-1411820182/) | Standardkatalog, metod eller avtal | Öppnad | Behåll |
| [ss-en-16798-12019](https://www.sis.se/produkter/byggnadsmaterial-och-byggnader/bygginstallationer/allmant/ss-en-16798-12019/) | Standardkatalog, metod eller avtal | Öppnad | Behåll |
| [ss-en-iso-16484-22025](https://www.sis.se/produkter/byggnadsmaterial-och-byggnader/bygginstallationer/allmant/ss-en-iso-16484-22025/) | Standardkatalog, metod eller avtal | Öppnad | Behåll |
| [ss-436-40-00-utg-42023r12024](https://www.sis.se/produkter/byggnadsmaterial-och-byggnader/bygginstallationer/elinstallationer/ss-436-40-00-utg-42023r12024/) | Standardkatalog, metod eller avtal | Öppnad | Endast el, felkoppling till ISO 31000 borttagen |
| [ss-iso-15686-12019](https://www.sis.se/produkter/byggnadsmaterial-och-byggnader/byggnader/allmant/ss-iso-15686-12019/) | Standardkatalog, metod eller avtal | Öppnad | Behåll |
| [ss-iso-15686-52022](https://www.sis.se/produkter/byggnadsmaterial-och-byggnader/byggnader/allmant/ss-iso-15686-52022/) | Standardkatalog, metod eller avtal | Öppnad | Behåll |
| [SS-EN-ISO-52120-12022](https://www.sis.se/produkter/byggnadsmaterial-och-byggnader/skydd-av-och-i-byggnader/varmeisolering/SS-EN-ISO-52120-12022/) | Standardkatalog, metod eller avtal | Öppnad | Behåll |
| [ss-en-60204-1-elektroniskt-format](https://www.sis.se/produkter/elektroteknik-24c2329a/allmant/ss-en-60204-1-elektroniskt-format/) | Standardkatalog, metod eller avtal | Öppnad | Behåll |
| [ss-en-60204-1-utg-42018a12025](https://www.sis.se/produkter/elektroteknik-24c2329a/allmant/ss-en-60204-1-utg-42018a12025/) | Standardkatalog, metod eller avtal | Öppnad | Behåll |
| [ss-en-iec-81346-1-utg-22023](https://www.sis.se/produkter/elektroteknik-24c2329a/allmant/ss-en-iec-81346-1-utg-22023/) | Standardkatalog, metod eller avtal | Öppnad | Behåll |
| [ss-436-40-00-utg-42023](https://www.sis.se/produkter/elektroteknik-24c2329a/elinstallatorer-el/ss-436-40-00-utg-42023/) | Standardkatalog, metod eller avtal | Öppnad | Behåll |
| [ss-en-iec-61439-1-utg-32021](https://www.sis.se/produkter/elektroteknik-24c2329a/kopplingsapparater-och-kopplingsutrustning/kopplingsutrustningar-och-elkopplare-for-lagspanning/ss-en-iec-61439-1-utg-32021/) | Standardkatalog, metod eller avtal | Öppnad | Behåll |
| [ss-en-iec-61439-1-utg-32021ac12022](https://www.sis.se/produkter/elektroteknik-24c2329a/kopplingsapparater-och-kopplingsutrustning/kopplingsutrustningar-och-elkopplare-for-lagspanning/ss-en-iec-61439-1-utg-32021ac12022/) | Standardkatalog, metod eller avtal | Öppnad | Behåll |
| [ss-en-iso-223012019](https://www.sis.se/produkter/foretagsorganisation/foretagsorganisation-och-foretagsledning-ledningssystem/foretagsorganisation/ss-en-iso-223012019/) | Standardkatalog, metod eller avtal | Öppnad | Behåll |
| [SS-EN-ISO-500012018A12024](https://www.sis.se/produkter/foretagsorganisation/foretagsorganisation-och-foretagsledning-ledningssystem/ledningssystem/SS-EN-ISO-500012018A12024/) | Standardkatalog, metod eller avtal | Öppnad | Behåll |
| [ss-en-iso-5000120182](https://www.sis.se/produkter/foretagsorganisation/foretagsorganisation-och-foretagsledning-ledningssystem/ledningssystem/ss-en-iso-5000120182/) | Standardkatalog, metod eller avtal | Öppnad | Behåll |
| [ss-en-isoiec-420012026](https://www.sis.se/produkter/foretagsorganisation/foretagsorganisation-och-foretagsledning-ledningssystem/ledningssystem/ss-en-isoiec-420012026/) | Standardkatalog, metod eller avtal | Öppnad | Behåll |
| [ss-iso-550012024](https://www.sis.se/produkter/foretagsorganisation/foretagsorganisation-och-foretagsledning-ledningssystem/ledningssystem/ss-iso-550012024/) | Standardkatalog, metod eller avtal | Öppnad | Behåll |
| [ssen500901](https://www.sis.se/produkter/hem-och-hushall-underhallning-sport/styr-och-reglerdon-for-hushallsapparater-och-liknande-utrustning/ssen500901/) | Standardkatalog, metod eller avtal | Öppnad | Behåll |
| [ss-en-isoiec-238942024](https://www.sis.se/produkter/informationsteknik-kontorsutrustning/allmant/ss-en-isoiec-238942024/) | Standardkatalog, metod eller avtal | Öppnad | Behåll |
| [ss-en-isoiec-270012023](https://www.sis.se/produkter/informationsteknik-kontorsutrustning/allmant/ss-en-isoiec-270012023/) | Standardkatalog, metod eller avtal | Öppnad | Behåll |
| [ss-en-isoiec-270012023a12024](https://www.sis.se/produkter/informationsteknik-kontorsutrustning/allmant/ss-en-isoiec-270012023a12024/) | Standardkatalog, metod eller avtal | Öppnad | Behåll |
| [ss-en-isoiec-270022022](https://www.sis.se/produkter/informationsteknik-kontorsutrustning/allmant/ss-en-isoiec-270022022/) | Standardkatalog, metod eller avtal | Öppnad | Behåll |
| [ss-isoiec-420052025](https://www.sis.se/produkter/informationsteknik-kontorsutrustning/allmant/ss-isoiec-420052025/) | Standardkatalog, metod eller avtal | Öppnad | Behåll |
| [ss-en-iec-62443-3-2](https://www.sis.se/produkter/informationsteknik-kontorsutrustning/itsakerhet/ss-en-iec-62443-3-2/) | Standardkatalog, metod eller avtal | Öppnad | Behåll |
| [ss-en-isoiec-270052024](https://www.sis.se/produkter/informationsteknik-kontorsutrustning/itsakerhet/ss-en-isoiec-270052024/) | Standardkatalog, metod eller avtal | Öppnad | Behåll |
| [ss-en-iso-16484-62026](https://www.sis.se/produkter/informationsteknik-kontorsutrustning/ittillampningar/ittillampningar-inom-bygg-och-anlaggningsindustri/ss-en-iso-16484-62026/) | Standardkatalog, metod eller avtal | Öppnad | Behåll |
| [ss-en-iso-19650-12019](https://www.sis.se/produkter/informationsteknik-kontorsutrustning/ittillampningar/ittillampningar-inom-bygg-och-anlaggningsindustri/ss-en-iso-19650-12019/) | Standardkatalog, metod eller avtal | Öppnad | Behåll |
| [sseniso1648432005](https://www.sis.se/produkter/informationsteknik-kontorsutrustning/ittillampningar/ittillampningar-inom-bygg-och-anlaggningsindustri/sseniso1648432005/) | Standardkatalog, metod eller avtal | Öppnad | Behåll |
| [ss-en-iso-16484-12024](https://www.sis.se/produkter/informationsteknik-kontorsutrustning/ittillampningar/ovrigt/ss-en-iso-16484-12024/) | Standardkatalog, metod eller avtal | Öppnad | Behåll |
| [ss-en-iso-16484-52026](https://www.sis.se/produkter/informationsteknik-kontorsutrustning/ittillampningar/ovrigt/ss-en-iso-16484-52026/) | Standardkatalog, metod eller avtal | Öppnad | Behåll |
| [ss-en-50174-1](https://www.sis.se/produkter/informationsteknik-kontorsutrustning/natarkitekturer/ss-en-50174-1/) | Standardkatalog, metod eller avtal | Öppnad | Behåll |
| [ss-en-iec-62443-3-3](https://www.sis.se/produkter/informationsteknik-kontorsutrustning/natarkitekturer/ss-en-iec-62443-3-3/) | Standardkatalog, metod eller avtal | Öppnad | Behåll |
| [ss-en-13757-12021](https://www.sis.se/produkter/informationsteknik-kontorsutrustning/oppna-system-osi/tillampningsskikt/ss-en-13757-12021/) | Standardkatalog, metod eller avtal | Öppnad | Behåll |
| [ss-en-iso-223012019a12024](https://www.sis.se/produkter/ledningssystem-e07b0fe8/samhallssakerhet/ss-en-iso-223012019a12024/) | Standardkatalog, metod eller avtal | Öppnad | Behåll |
| [ss-en-iso-13849-22012](https://www.sis.se/produkter/maskinsakerhet-3f1691ec/sakerhetsaspekter-skyddsanordningar/ss-en-iso-13849-22012/) | Standardkatalog, metod eller avtal | Öppnad | Behåll |
| [ss-en-iec-62402](https://www.sis.se/produkter/mekaniska-system-och-komponenter/egenskaper-och-utformning-av-maskiner-apparater-och-utrustningar/ss-en-iec-62402/) | Standardkatalog, metod eller avtal | Öppnad | Behåll |
| [SS-EN-1434-12022](https://www.sis.se/produkter/metrologi-och-matning-fysikaliska-fenomen/termodynamik-och-temperaturmatningar/instrument-for-temperaturmatning/SS-EN-1434-12022/) | Standardkatalog, metod eller avtal | Öppnad | Behåll |
| [ss-en-iso-77302025](https://www.sis.se/produkter/miljo-och-halsoskydd-sakerhet/ergonomi/ss-en-iso-77302025/) | Standardkatalog, metod eller avtal | Öppnad | Behåll |
| [ss-en-iec-62061-utg-22021a12024](https://www.sis.se/produkter/miljo-och-halsoskydd-sakerhet/maskinsakerhet/ss-en-iec-62061-utg-22021a12024/) | Standardkatalog, metod eller avtal | Öppnad | Behåll |
| [ss-en-iso-13849-12023](https://www.sis.se/produkter/miljo-och-halsoskydd-sakerhet/maskinsakerhet/ss-en-iso-13849-12023/) | Standardkatalog, metod eller avtal | Öppnad | Behåll |
| [ssen6150812](https://www.sis.se/produkter/miljo-och-halsoskydd-sakerhet/maskinsakerhet/ssen6150812/) | Standardkatalog, metod eller avtal | Öppnad | Behåll |
| [ss-en-60529-ac-2](https://www.sis.se/produkter/miljo-och-halsoskydd-sakerhet/skydd-mot-elchock/ss-en-60529-ac-2/) | Standardkatalog, metod eller avtal | Öppnad | Behåll |
| [ssen605292](https://www.sis.se/produkter/miljo-och-halsoskydd-sakerhet/skydd-mot-elchock/ssen605292/) | Standardkatalog, metod eller avtal | Öppnad | Behåll |
| [ssen60529ac1](https://www.sis.se/produkter/miljo-och-halsoskydd-sakerhet/skydd-mot-elchock/ssen60529ac1/) | Standardkatalog, metod eller avtal | Öppnad | Behåll |
| [iec-61131-32025](https://www.sis.se/produkter/produktionsteknik/industriell-processtyrning/matning-och-styrning-av-industriella-processer/iec-61131-32025/) | Standardkatalog, metod eller avtal | Öppnad | Behåll |
| [iectr62443232015](https://www.sis.se/produkter/produktionsteknik/industriell-processtyrning/matning-och-styrning-av-industriella-processer/iectr62443232015/) | Standardkatalog, metod eller avtal | Öppnad | Behåll |
| [sek-ts-62443-1-1](https://www.sis.se/produkter/produktionsteknik/industriell-processtyrning/matning-och-styrning-av-industriella-processer/sek-ts-62443-1-1/) | Standardkatalog, metod eller avtal | Öppnad | Behåll |
| [ss-en-iec-62061-utg-22021](https://www.sis.se/produkter/produktionsteknik/industriell-processtyrning/matning-och-styrning-av-industriella-processer/ss-en-iec-62061-utg-22021/) | Standardkatalog, metod eller avtal | Öppnad | Behåll |
| [ss-en-iec-62443-2-12025](https://www.sis.se/produkter/produktionsteknik/industriell-processtyrning/matning-och-styrning-av-industriella-processer/ss-en-iec-62443-2-12025/) | Standardkatalog, metod eller avtal | Öppnad | Behåll |
| [ss-en-iec-62443-2-4-utg-22024](https://www.sis.se/produkter/produktionsteknik/industriell-processtyrning/matning-och-styrning-av-industriella-processer/ss-en-iec-62443-2-4-utg-22024/) | Standardkatalog, metod eller avtal | Öppnad | Behåll |
| [ss-en-iec-62443-3-3-ac-1](https://www.sis.se/produkter/produktionsteknik/industriell-processtyrning/matning-och-styrning-av-industriella-processer/ss-en-iec-62443-3-3-ac-1/) | Standardkatalog, metod eller avtal | Öppnad | Behåll |
| [ss-en-iec-62443-4-1](https://www.sis.se/produkter/produktionsteknik/industriell-processtyrning/matning-och-styrning-av-industriella-processer/ss-en-iec-62443-4-1/) | Standardkatalog, metod eller avtal | Öppnad | Behåll |
| [ss-en-iec-62443-4-2](https://www.sis.se/produkter/produktionsteknik/industriell-processtyrning/matning-och-styrning-av-industriella-processer/ss-en-iec-62443-4-2/) | Standardkatalog, metod eller avtal | Öppnad | Behåll |
| [ss-en-iec-620612021a22026](https://www.sis.se/produkter/produktionsteknik/industriell-processtyrning/ovriga-system/ss-en-iec-620612021a22026/) | Standardkatalog, metod eller avtal | Öppnad | Behåll |
| [ss-en-iec-62541-12026](https://www.sis.se/produkter/produktionsteknik/industriell-processtyrning/ss-en-iec-62541-12026/) | Standardkatalog, metod eller avtal | Öppnad | Behåll |
| [ss-en-50173-1](https://www.sis.se/produkter/telecom/telefoni/linjer-forbindelser-och-kretsar/ss-en-50173-1/) | Standardkatalog, metod eller avtal | Öppnad | Behåll |
| [sseniso121002010](https://www.sis.se/produkter/terminologi-och-dokumentation/ordlistor/miljo-och-halsoskydd/sseniso121002010/) | Standardkatalog, metod eller avtal | Öppnad | Behåll |
| [ss-iso-550002024](https://www.sis.se/produkter/terminologi-och-dokumentation/ordlistor/tjanster/ss-iso-550002024/) | Standardkatalog, metod eller avtal | Öppnad | Behåll |
| [Lag om motståndskraft hos kritiska verksamhetsutövare](https://www.svenskforfattningssamling.se/doc/20262139.html) | Svensk lag | Öppnad | Behåll |
| [Får man ställa krav på en svensk standard?](https://www.upphandlingsmyndigheten.se/frageportalen/1498597/hanvisa-till-svensk-standard/) | Offentlig upphandling | Öppnad | Behåll |
| [Kan en upphandlande organisation låsa sig själv till en befintlig le](https://www.upphandlingsmyndigheten.se/frageportalen/1985446/generell-fraga/) | Offentlig upphandling | Öppnad | Behåll |
| [Krav på varan eller tjänsten vid upphandling](https://www.upphandlingsmyndigheten.se/inkopsprocessen/genomfor-upphandlingen/krav-pa-foremalet-for-upphandlingen) | Offentlig upphandling | Öppnad | Behåll |
| [Arbeta strategiskt med livscykelkostnader (LCC)](https://www.upphandlingsmyndigheten.se/om-hallbar-upphandling/ekonomiskt-hallbar-upphandling/lcc-for-langsiktigt-hallbara-inkop/arbeta-strategiskt-med-lcc/) | Offentlig upphandling | Öppnad | Behåll |

## Tidigare länkar för spårbarhet

| Källa | Roll i granskningen | Åtkomst | Beslut |
| --- | --- | --- | --- |
| [Lateral Movement, Tactic TA0109 - ICS](https://attack.mitre.org/tactics/TA0109/) | Hotkatalog | Öppnad | Utgår, saknar svensk kravfunktion |
| [ISO 12100:2010 - Safety of machinery — General principles for design](https://committee.iso.org/cms/live/live/en/sites/isoorg/contents/data/standard/05/15/51528.html) | Internationell katalog | Öppnad | Prioritera svensk katalog eller behåll endast beteckning |
| [ISO 22301:2019/Amd 1:2024 - Security and resilience — Business conti](https://committee.iso.org/standard/88412.html) | Internationell katalog | Öppnad | Prioritera svensk katalog eller behåll endast beteckning |
| [SP 800-82 Rev. 3, Guide to Operational Technology (OT) Security](https://csrc.nist.gov/pubs/sp/800/82/r3/final) | Utländskt OT-stöd | Öppnad | Utgår, saknar svensk kravfunktion |
| [2115501](https://elstandard.se/standard/2115501) | Elstandard, utgåva eller förhandsvisning | Ej bekräftad | Ersätt med alternativ hos samma utgivare |
| [Concepts – OPC Unified Architecture - Part 9: Alarms & Conditions](https://reference.opcfoundation.org/) | Teknikval, funktionsjämförelse | Öppnad | Prioritera svensk katalog eller behåll endast beteckning |
| [IEC 62443-3-2:2020](https://webstore.iec.ch/en/publication/30727) | Teknisk publikation eller rättelse | Öppnad | Prioritera svensk katalog eller behåll endast beteckning |
| [IEC 62443-4-1:2018](https://webstore.iec.ch/en/publication/33615) | Teknisk publikation eller rättelse | Öppnad | Prioritera svensk katalog eller behåll endast beteckning |
| [IEC 62443-4-2:2019](https://webstore.iec.ch/en/publication/34421) | Teknisk publikation eller rättelse | Öppnad | Prioritera svensk katalog eller behåll endast beteckning |
| [IEC 62402:2019](https://webstore.iec.ch/en/publication/59531) | Teknisk publikation eller rättelse | Öppnad | Prioritera svensk katalog eller behåll endast beteckning |
| [IEC 62443-2-1:2024](https://webstore.iec.ch/en/publication/62883) | Teknisk publikation eller rättelse | Öppnad | Prioritera svensk katalog eller behåll endast beteckning |
| [IEC 62443-2-4:2023](https://webstore.iec.ch/en/publication/67631) | Teknisk publikation eller rättelse | Öppnad | Prioritera svensk katalog eller behåll endast beteckning |
| [IEC 62386-101:2022](https://webstore.iec.ch/en/publication/67777) | Teknisk publikation eller rättelse | Öppnad | Prioritera svensk katalog eller behåll endast beteckning |
| [IEC TS 62443-1-1:2009](https://webstore.iec.ch/en/publication/7029) | Teknisk publikation eller rättelse | Öppnad | Prioritera svensk katalog eller behåll endast beteckning |
| [IEC 62541-1:2025](https://webstore.iec.ch/en/publication/81513) | Teknisk publikation eller rättelse | Öppnad | Prioritera svensk katalog eller behåll endast beteckning |
| [Retroaktiva krav - PBL kunskapsbanken - Boverket](https://www.boverket.se/sv/PBL-kunskapsbanken/regler-om-byggande/krav-pa-byggnadsverk-tomter-mm/retroaktiva/) | Byggkrav och tillämpning | Öppnad | Ersätt med BFS 2026:9 och ändringar |
| [fact-sheet-primary-mitigations-to-reduce-cyber-threats-to-op](https://www.cisa.gov/sites/default/files/2025-05/fact-sheet-primary-mitigations-to-reduce-cyber-threats-to-operational-technology-508c.pdf) | Utländskt OT-stöd | Ej bekräftad | Utgår, saknar svensk kravfunktion |
| [Home - Digital Illumination Interface Alliance](https://www.dali-alliance.org/) | Teknikval, funktionsjämförelse | Öppnad | Prioritera svensk katalog eller behåll endast beteckning |
| [ISA/IEC 62443 Standards for Industrial Cybersecurity](https://www.isa.org/standards-and-publications/isa-standards/isa-iec-62443-series-of-standards) | Serieöversikt, OT | Öppnad | Prioritera svensk katalog eller behåll endast beteckning |
| [ISA/IEC 62443 Standards for Industrial Cybersecurity](https://www.isa.org/standards/isa-62443-series-of-standards) | Serieöversikt, OT | Öppnad | Prioritera svensk katalog eller behåll endast beteckning |
| [www.iso.org](https://www.iso.org/) | Internationell katalog | Ej bekräftad | Prioritera svensk katalog eller behåll endast beteckning |
| [12100](https://www.iso.org/standard/12100) | Internationell katalog | Ej bekräftad | Prioritera svensk katalog eller behåll endast beteckning |
| [27001](https://www.iso.org/standard/27001) | Internationell katalog | Ej bekräftad | Prioritera svensk katalog eller behåll endast beteckning |
| [37205.html](https://www.iso.org/standard/37205.html) | Internationell katalog | Ej bekräftad | Prioritera svensk katalog eller behåll endast beteckning |
| [42001](https://www.iso.org/standard/42001) | Internationell katalog | Ej bekräftad | Prioritera svensk katalog eller behåll endast beteckning |
| [45798.html](https://www.iso.org/standard/45798.html) | Internationell katalog | Ej bekräftad | Prioritera svensk katalog eller behåll endast beteckning |
| [53640.html](https://www.iso.org/standard/53640.html) | Internationell katalog | Ej bekräftad | Prioritera svensk katalog eller behåll endast beteckning |
| [61148.html](https://www.iso.org/standard/61148.html) | Internationell katalog | Ej bekräftad | Prioritera svensk katalog eller behåll endast beteckning |
| [65883.html](https://www.iso.org/standard/65883.html) | Internationell katalog | Ej bekräftad | Prioritera svensk katalog eller behåll endast beteckning |
| [66460.html](https://www.iso.org/standard/66460.html) | Internationell katalog | Ej bekräftad | Prioritera svensk katalog eller behåll endast beteckning |
| [69370.html](https://www.iso.org/standard/69370.html) | Internationell katalog | Ej bekräftad | Utgår, perifert eller utkast |
| [69426.html](https://www.iso.org/standard/69426.html) | Internationell katalog | Ej bekräftad | Prioritera svensk katalog eller behåll endast beteckning |
| [73481.html](https://www.iso.org/standard/73481.html) | Internationell katalog | Ej bekräftad | Prioritera svensk katalog eller behåll endast beteckning |
| [75106.html](https://www.iso.org/standard/75106.html) | Internationell katalog | Ej bekräftad | Prioritera svensk katalog eller behåll endast beteckning |
| [75652.html](https://www.iso.org/standard/75652.html) | Internationell katalog | Ej bekräftad | Prioritera svensk katalog eller behåll endast beteckning |
| [77304.html](https://www.iso.org/standard/77304.html) | Internationell katalog | Ej bekräftad | Prioritera svensk katalog eller behåll endast beteckning |
| [80585.html](https://www.iso.org/standard/80585.html) | Internationell katalog | Ej bekräftad | Prioritera svensk katalog eller behåll endast beteckning |
| [83053.html](https://www.iso.org/standard/83053.html) | Internationell katalog | Ej bekräftad | Prioritera svensk katalog eller behåll endast beteckning |
| [83054.html](https://www.iso.org/standard/83054.html) | Internationell katalog | Ej bekräftad | Prioritera svensk katalog eller behåll endast beteckning |
| [84890.html](https://www.iso.org/standard/84890.html) | Internationell katalog | Ej bekräftad | Prioritera svensk katalog eller behåll endast beteckning |
| [86354.html](https://www.iso.org/standard/86354.html) | Internationell katalog | Ej bekräftad | Prioritera svensk katalog eller behåll endast beteckning |
| [88430.html](https://www.iso.org/standard/88430.html) | Internationell katalog | Ej bekräftad | Prioritera svensk katalog eller behåll endast beteckning |
| [88435.html](https://www.iso.org/standard/88435.html) | Internationell katalog | Ej bekräftad | Prioritera svensk katalog eller behåll endast beteckning |
| [91799.html](https://www.iso.org/standard/91799.html) | Internationell katalog | Ej bekräftad | Utgår, perifert eller utkast |
| [92057.html](https://www.iso.org/standard/92057.html) | Internationell katalog | Ej bekräftad | Prioritera svensk katalog eller behåll endast beteckning |
| [93006.html](https://www.iso.org/standard/93006.html) | Internationell katalog | Ej bekräftad | Prioritera svensk katalog eller behåll endast beteckning |
| [KNX: Smart home and building solutions](https://www.knx.org/) | Teknikval, funktionsjämförelse | Öppnad | Prioritera svensk katalog eller behåll endast beteckning |
| [ss-en-125992026](https://www.sis.se/produkter/byggnadsmaterial-och-byggnader/bygginstallationer/ventilation-och-luftkonditionering/ss-en-125992026/) | Standardkatalog, metod eller avtal | Ej bekräftad | Ersätt med alternativ hos samma utgivare |
| [ss-iso-208872021](https://www.sis.se/produkter/byggnadsmaterial-och-byggnader/byggnader/allmant/ss-iso-208872021/) | Standardkatalog, metod eller avtal | Öppnad | Utgår, perifert eller utkast |
| [ss-en-iso-90012026](https://www.sis.se/produkter/foretagsorganisation/kvalitet/kvalitetsledning-och-kvalitetssakring/ss-en-iso-90012026/) | Standardkatalog, metod eller avtal | Öppnad | Utgår, perifert eller utkast |
| [ss-en-50600-1](https://www.sis.se/produkter/informationsteknik-kontorsutrustning/mikroprocessorsystem/ss-en-50600-1/) | Standardkatalog, metod eller avtal | Öppnad | Utgår, perifert eller utkast |
| [Svensk Byggtjänst](https://www.svenskbyggtjanst.se/) | AMA vid hänvisning | Öppnad | Ersätt med BKK för avtalen |
