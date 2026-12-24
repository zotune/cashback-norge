# Kveldstur

En stående animasjonsmal for Cashback Norge. Første episode er [96 · Blåbær](../../videos/96-blaabaer/). Formatet er 1080 × 1920, 30 bilder i sekundet, med norsk fortellerstemme. De store tekstlinjene forteller historien også når lyden er av.

## Lag neste episode

1. Kopier hele mappen `videos/96-blaabaer` til et ledig navn under `videos/`.
2. Skriv nytt manus i `script.json`. Behold segmentnavnene hvis handlingen følger samme rytme. Skriptet `tts.py` leser inn replikkene med Microsofts taletjeneste og finner tidspunktene til ordene.
3. Rediger `scene.js`. Her står overskriftene, teksten under dem, lydeffektene og tidspunktet for hvert klipp. `at.save` er starten av replikken med ID `save`. `word('pair', -1)` er siste ord i `pair`. Kontroller ordnumrene etter manusendringer.
4. Bytt ut `berries.js` og skriptreferansen i `index.html` ved behov. Denne filen inneholder varen, de to butikkbildene, vektene og prisene. `load(t)` i `scene.js` tegner varen i vogna på hjemveien. Bytt også ut pilotens sammenligning hvis varen selges i andre mengdeforhold.
5. Oppdater `caption.txt`. Sjekk at priser, regnestykke, vilkår og ordlyd stemmer mellom tale, bilder og tekst. Behold «Regneeksempel» ved illustrerende priser. For reelle tilbud dokumenteres dato og kilder.

## Bygg og sjekk

Kjør fra `marketing/reels` etter [oppsett](../../README.md#oppsett). FFmpeg og FFprobe må være i PATH. På Windows-maskinen der piloten ble laget ligger Python i `.venv/bin/python.exe`. Et vanlig Windows-miljø har `.venv/Scripts/python.exe`.

```powershell
$navn = "96-blaabaer"
$env:PYTHONUTF8 = "1"
$env:Path = "$PWD\build\tools\encoder;$PWD\build\tools\node_modules\@ffprobe-installer\win32-x64;$env:Path"
.venv/bin/python.exe tts.py "videos/$navn"
node render.mjs $navn --still 0.47,3.1,5.1,8.6,10.2,13,17
node render.mjs $navn
ffmpeg -ss 0.47 -i "out/$navn.mp4" -frames:v 1 -q:v 1 -update 1 "out/$navn-cover.jpg"
Copy-Item -LiteralPath "videos/$navn/caption.txt" -Destination "out/$navn.txt"
```

Stemme og tidslinje i `build/<navn>/` kan gjenbrukes når bare illustrasjoner eller tekstplassering endres. Stillbilder havner i samme mappe. Filmen i `out/` har fortellerstemme og lydeffekter. Legg til `--uten-musikk` for å få en versjon uten musikk også. Filen med `-uten-musikk` er klar for et eget musikkvalg.

## Hva som er felles

- `template.js` styrer rekkefølgen, den tomme og fulle vogna, overskrifter og videre henvisning. Velg butikkbilder og tidspunkt med `shots`. Bilder og titler legges i stigende tidsrekkefølge.
- `quokka.js` tegner en bevegelig 2D-versjon av [originalavataren](../../../../assets/brand/avatar.png). Hodet har eget blikk, smil, ørebevegelser og blunk. Albuene følger potene. Føtter og hjul bruker stegrytmen i `market.js`.
- `studio.js` tegner snø, lys, typografi og bakgrunn. `vintergate.png` er et KI-generert bakgrunnsmaleri for serien. Figuren og rekvisittene tegnes i Canvas for hvert bilde.
- `market.js` har handlevogna, prislappene, disken og lyslenka. `score.py` lager elektrisk piano, klokkespill og trinn i snøen lokalt.
