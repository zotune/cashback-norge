# [Cashback Norge](https://cashbacknorge.no)

> **Source available, not open source**
>
> This repository is public for transparency and review only.
> You may not copy, modify, redistribute, publish, sell, or use the code
> without prior written permission from the copyright holder.
> See [LICENSE](./LICENSE).

Viser cashback-tilbud automatisk når du handler på nett i Norge.

## iPhone / iPad

1. Installer **[Stay for Safari](https://apps.apple.com/no/app/stay-for-safari/id1591620171)** fra App Store
2. Åpne [guiden](https://cashbacknorge.no/iphone/) på iPhonen og trykk **Legg til i Stay** → bekreft i Stay. I Stay: **Settings** → slå på **Silent Userscript Update**.
   Åpnet ikke Stay? **Userscripts** → **+** → **Link** → lim inn lenken og trykk **Continue**:
   ```
   https://cashbacknorge.no/cashback-varsler.user.js
   ```
3. **Innstillinger** → **Apper** → **Safari** → **Utvidelser** → **Stay** (iOS 17 og eldre: **Innstillinger** → **Safari** → **Utvidelser** → **Stay**) → slå på **Tillat utvidelse** → **Andre nettsteder** → **Tillat**
4. Besøk en butikk fra oversikten i **Safari** — Cashback Norge dukker opp nederst til venstre på skjermen.

Se den [visuelle guiden med animasjoner](https://cashbacknorge.no/iphone/). Guiden finnes på norsk og engelsk. Menynavnene i Stay er på engelsk; Innstillinger følger språket på enheten.

## Android (Firefox)

Chrome på Android støtter ikke Chrome Web Store-utvidelser. Automatiske varsler på Android krever en nettleser som støtter userscripts, som Firefox.

1. Installer [Firefox](https://play.google.com/store/apps/details?id=org.mozilla.firefox) og åpne [Android-guiden](https://cashbacknorge.no/android/) i Firefox.
2. Legg til [Tampermonkey](https://addons.mozilla.org/android/addon/tampermonkey/) i Firefox.
3. Åpne [Cashback Norge-scriptet](https://cashbacknorge.no/cashback-varsler.user.js) i Firefox og trykk **Installer / Install**.
4. Automatiske oppdateringer er på som standard i Tampermonkey 5.5: **Settings → Script Update → Check Interval: Every Day**, **Automatic installation** på. Scriptet har både `@updateURL`, `@downloadURL` og en versjon som oppdateres ved bygging.
5. Besøk en nettbutikk i Firefox. Firefox kan også settes som standardnettleser; varslene kjører fortsatt bare i nettleseren der scriptet er installert.

Oppsettet er kontrollert mot [Mozilla](https://support.mozilla.org/en-US/kb/find-and-install-add-ons-firefox-android), [Tampermonkeys installasjonsguide](https://www.tampermonkey.net/faq.php?q=Q102) og den offisielle Tampermonkey 5.5-pakken fra Mozilla Add-ons. Installasjonsguidene har ikke butikkindeksen og deler en lett karusell.

## Chrome / Firefox (desktop)

Last ned og installer extensionen manuelt fra `dist/extension/` etter bygging.

For Chrome Web Store:

```bash
pnpm run build:store
```

Kommandoen bygger extensionen og lager en opplastbar zip i `dist/` med versjonen fra `src/extension/public/manifest.json`.

Butikkikonet i Chrome Web Store oppdateres separat under **Store listing** i Developer Dashboard. Last opp `src/extension/public/icons/store_icon_128.png` der. Ikonene i manifestet styrer ikonet i selve utvidelsen; en ny zip erstatter ikke butikkikonet.

## License

Source available for transparency. Not open source.

This repository is public so users can inspect the extension and report issues.
The code is not licensed for reuse, copying, redistribution, or commercial use.
See [LICENSE](LICENSE).

## Disclaimer on crawlers

`gratisbursdag` henter den offentlige katalogen fra gratisbursdag.no. Nettstedet
har for tiden ikke et separat API i bruk; tilbudene ligger som JSON i en
JavaScript-modul. Crawlee `HttpCrawler` henter forsiden og gjeldende modul med
nettlesertransport, inntil to nye forsøk og sertifikatkontroll. Den leser bare
dataene, uten å kjøre tredjepartskode. Domenekoblinger vedlikeholdes i
`data/provider-overrides.json`. Nye butikker uten kjent domene vises på nettsiden
til domenet er kartlagt. Tilbudene vises som «Gratis bursdag» med lilla chip og hvit
tekst i nettsiden, extensionen og userscriptet.

Tooltipene beholder gave/rabatt, beskrivelse, medlemskrav, gyldighet,
brukssted, unntak og kildens bekreftelsesstatus. Personlige koder hentes ikke.
Prosent og kronebeløp bruker de delte rabattfunksjonene. Minstekjøp begrenser
beregningen, og rabatter på én vare beregnes ikke fra en hel handlekurv.
Gratisvarer følger standardformatet `0 kr totalsum`; ukjent gaveverdi og «2 for 1»
gjøres ikke om til cashback. Ved kildefeil gjenbrukes tidligere data i maksimalt
14 dager. Bruk `--skip-gratisbursdag` for å hoppe over kilden ved lokal crawling.

`gratis` (Gratis.no) og `gjerrigknark` henter publiserte tilbud fra kildenes
offentlige Sanity-JSON-API. Bare aktive oppføringer med kjent tilbyder tas med;
utløpte tilbud og fremtidig publisering utelates. `sparelosen` følger
mobilkampanjesidens lenke til kalkulatoren og leser JSON-katalogen i den aktuelle
Astro-komponenten, uten å kjøre tredjepartskode. Sparelosen har ikke et eget
offentlig JSON-API for kampanjeartikkelen. Bare abonnementer merket som
prøvekjøp/kampanje tas med, ikke ordinære mobilpriser.

Tilbudene bruker samme indeks, kildechips, vilkår og domenekoblinger på nettsiden,
i extensionen og userscriptet. Filteret **Gratis** inkluderer dokumenterte
gratisperioder og gratis bursdagsgaver; betalt porto, kjøpskrav, ukjente kostnader
og betalte introduksjonspriser blir ikke gratispriser. Gaver får ingen oppdiktet
kroneverdi, og abonnementspriser regnes ikke som cashback. Kildens status er
oppgitt i tooltipen, ikke fremstilt som bekreftelse fra Cashback Norge.
Ukjent butikkdomene gir visning på nettsiden uten extension-varsel. Kildene
bruker den vanlige fallbacken på høyst 14 dager, med opprinnelige tidsstempler.
CLI-valg: `--skip-gratis`, `--skip-gjerrigknark`, `--skip-sparelosen` og `--skip-babypakker`.

`babypakker` (Babypakker.no) har ikke et offentlig API; `/api/` og annonselenkene
under `/link/` er lukket i robots.txt. Listen gir butikk, gave, frakt og krav, og hver
gaves egen side gir vilkår, bindingstid og sist oppdatert. Bilder hentes ikke, og
lenkene går til gavens side hos kilden. Gaver som krever kjøp eller starter et
abonnement, vises som «Betinget tilbud», ikke «Gratis».

`rabatta` (Rabatta-poeng) og kodene fra Rabatta leses fra de åpne sidene under
`rabatta.app/no/shops` med Crawlee: listen sier hvilke butikker som har koder eller
poeng, og bare de sidene åpnes. Antall poeng er ikke oppgitt åpent og vises derfor
ikke. Listen bak innlogging (`/app/shops`) hentes ikke. Rabatta forbeholder seg
rettighetene til datautvinning i robots.txt; fjern kilden hvis de ber om det.
CLI-valg: `--skip-rabatta` og `--rabatta-shops fjellsport.no,2020`.

The crawlers only extract publicly available information. No proprietary or copyrighted content from third parties is included in this repository. Offers requiring authentication/login are not shown. If a discount code is shown, it is because it is available without login.
