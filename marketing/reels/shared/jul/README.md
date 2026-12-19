# Julefilmene 97–109

| Episode | Historie | Omslag i sekunder |
|---|---|---|
| [97](../../videos/97-julefly-bagasje/) | Innsjekket koffert på juleflyet | 0,51 |
| [98](../../videos/98-prismatch-julegave/) | Prismatch på hodetelefoner med frakt | 0,48 |
| [99](../../videos/99-romjulsfly/) | Fleksible reisedatoer i romjula | 0,50 |
| [100](../../videos/100-julekoder/) | Prosentkode eller fast rabatt | 0,86 |
| [101](../../videos/101-julesalg-lavpris/) | Juletog og tidligere lavpris | 1,15 |
| [102](../../videos/102-juleslede-frakt/) | Juleslede, sjokolade og grensen for fri frakt | 0,53 |
| [103](../../videos/103-julehotell/) | Prismatch på hotell og frokost for to | 1,69 |
| [104](../../videos/104-julevask-anmeldelser/) | Robotstøvsuger, anmeldelser og «Kopier til AI» | 0,73 |
| [105](../../videos/105-klementiner-juletilbud/) | Klementiner og startdato for tilbud | 0,63 |
| [106](../../videos/106-juleski-cashback/) | Skihopp og pris etter cashback | 0,74 |
| [107](../../videos/107-mobil-cashback/) | Sammenlign cashback med Sum på mobilen | 0,60 |
| [108](../../videos/108-pc-rabattkode/) | Kopier en rabattkode på PC | 0,69 |
| [109](../../videos/109-prismatch-hoyttaler/) | Sammenlign totalpris i Prismatch | 0,45 |

Følg [byggeoppsettet for Kveldstur](../kveldstur/README.md). Velg episodens mappenavn i stedet for `96-blaabaer`. Manus og kildehenvisninger ligger i `script.json`, publiseringstekst i `caption.txt` og handlingen i `scene.js`.

## Nye episoder

- `christmas.js` bruker replikkene `hook`, `first`, `second`, `turn`, `answer`, `tip` og `end`. Hver replikk har en overskrift, en uthevet linje og en valgfri presisering. Ved manusendringer må ordnumrene i `changes` og tidspunktene i `effects` kontrolleres.
- `mascot.js` bruker ansiktet fra [avatar.png](../../../../assets/brand/avatar.png) og de bevegelige lemmene og hettegenseren fra Kveldstur. `hat` kan være `red` for nisselue, `music` for hodetelefoner eller `none`. Pilotens opprinnelige figur er beholdt i sin egen mal.
- `props.js` tegner blant annet koffert, julegaver, fly og tog. `stue.png` og `flyplass.png` er KI-genererte bakgrunner laget til serien. Gatemiljøet ligger i Kveldstur.
- Fra episode 102 laster `romjul.js` inn to nye KI-genererte bakgrunner. Bruk `alpine(t,pan)` til skibakken og fjellhotellet med panorering fra 0 til 1800 i `fjell.png`. Bruk `bakery(t,act)` til kjøkkenet i `kjokken.png`. Funksjonen tegner figuren bak kjøkkenbenken.
- `music.py` lager tretten arrangementer med tangenter, bjeller og klokkespill. Velg med `song` fra 0 til 12. Begge MP4-versjonene beholder stemme og lydeffekter.

## Mobil og PC i episode 107–109

Kjør `node shared/jul/skjermbilder.mjs` fra `marketing/reels` før første gjengivelse. Oppgi eventuelt episodenummer som argument. 108 og 109 krever `dist/extension/assets/content.js`, som bygges med `pnpm run build:extension` fra roten. Opptaket bruker Playwright med lokale filer, fiktive butikker og demodata. Nettverkskall og utklippstavle er simulert. Utsnitt og mål for trykk og klikk lagres i episodens ignorerte `assets/`-mappe. Sjekk utsnitt og musepeker på nytt etter endringer i grensesnittet.

`skjerm.js` tegner mobil, trykk og poter. `pc.js` tegner den bærbare PC-en. Søkeresultater, Sum, kodeliste og prissammenligning viser det faktiske grensesnittet. Nettbutikken og kassen er illustrasjoner. Bruk merkingen «Regneeksempel» ved illustrerende priser. Kontroller tall og forutsetninger i manus, animasjon og publiseringstekst ved endring.
