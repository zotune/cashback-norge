// One page per shop at /butikk/<domain>/, with the offers already in the HTML so
// search engines and link previews see them. Built from the daily index by
// src/scripts/build-shop-pages.ts; the rows and rules are the same as on the front page.
import type { CashbackIndex, CashbackOffer } from "../shared/cashback";
import { applyProviderMeta, getCodeSourceProvider, getVisibleShopOffers, groupByMerchant, isSpennExtensionOffer, pickBestDomain, type MerchantGroup } from "../shared/merchant-groups";
import { PROVIDER_NAMES, PROVIDER_TIPS } from "../shared/provider-data";
import { formatTooltipHtml } from "../shared/tooltip-content";
import { escapeHtml as esc, merchantIconHtml, offerClickKey, offerRowHtml, providerChipHtml } from "./offer-row";

export const SITE_ORIGIN = "https://cashbacknorge.no";

export type ShopPage = { domain: string; name: string };

/** Well-known shops, shown first and linked from every page. All other shops in the index get a page too. */
export const SHOP_PAGES: readonly ShopPage[] = [
  { domain: "talkmore.no", name: "Talkmore" },
  { domain: "hellofresh.no", name: "HelloFresh" },
  { domain: "wolt.com", name: "Wolt" },
  { domain: "aliexpress.com", name: "AliExpress" },
  { domain: "samsung.com", name: "Samsung" },
  { domain: "dyson.no", name: "Dyson" },
  { domain: "nespresso.com", name: "Nespresso" },
  { domain: "nordvpn.com", name: "NordVPN" },
  { domain: "lampegiganten.no", name: "Lampegiganten" },
  { domain: "vidaxl.no", name: "vidaXL" },
  { domain: "autodoc.co.no", name: "Autodoc" },
  { domain: "fotoknudsen.no", name: "Fotoknudsen" },
  { domain: "strawberry.no", name: "Strawberry" },
  { domain: "euroflorist.no", name: "Euroflorist" },
  { domain: "elektroimportoren.no", name: "Elektroimportøren" },
  { domain: "philips-hue.com", name: "Philips Hue" },
  { domain: "lenson.no", name: "Lenson" },
  { domain: "temu.com", name: "Temu" },
  { domain: "komplett.no", name: "Komplett" },
  { domain: "zalando.no", name: "Zalando" },
];

// Norway bans advertising alcohol (alkoholloven § 9-2), so these get no page of their own.
const NO_PAGE_DOMAINS = new Set(["8wines.com", "whiskywithus.com"]);

export type ShopData = ShopPage & {
  /** One of SHOP_PAGES. */
  known: boolean;
  /** Benefits for the visitor; our own support link is kept apart because it gives them nothing back. */
  benefits: CashbackOffer[];
  support: CashbackOffer | undefined;
  codes: CashbackOffer[];
  curve: boolean;
};

export function getShopData(index: Pick<CashbackIndex, "offers">, pages: readonly ShopPage[] = SHOP_PAGES): ShopData[] {
  const groups = groupByMerchant(index.offers.filter((offer) => !offer.cardBenefit));
  const curveDomains = new Set(index.offers.filter((offer) => offer.provider === "curve").flatMap((offer) => offer.domains));
  const toShop = (page: ShopPage, group: MerchantGroup | undefined, known: boolean): ShopData => {
    const { cashbackOffers, codeOffers } = getVisibleShopOffers(group?.offers ?? []);
    return {
      ...page,
      known,
      benefits: cashbackOffers.filter((offer) => offer.provider !== "cbn"),
      support: cashbackOffers.find((offer) => offer.provider === "cbn"),
      codes: codeOffers,
      curve: (group?.domains ?? [page.domain]).some((domain) => curveDomains.has(domain)),
    };
  };
  const taken = new Set<MerchantGroup>();
  const shops = pages.map((page) => {
    const group = groups.find((candidate) => candidate.domains.includes(page.domain));
    if (group) taken.add(group);
    return toShop(page, group, true);
  });
  // Sixteen hotels can share one chain's domain; the page goes to the group named like the domain.
  const byDomain = new Map<string, MerchantGroup>();
  const nameKey = (value: string): string => value.toLowerCase().replace(/[^a-z0-9]/g, "");
  const namedLikeDomain = (group: MerchantGroup, domain: string): boolean => nameKey(group.name).startsWith(nameKey(domain.split(".").at(-2) ?? domain));
  for (const group of groups) {
    const domain = pickBestDomain(group.domains);
    if (taken.has(group) || NO_PAGE_DOMAINS.has(domain) || !/^[a-z0-9-]+(\.[a-z0-9-]+)+$/.test(domain) || pages.some((page) => page.domain === domain)) continue;
    const current = byDomain.get(domain);
    if (!current || (!namedLikeDomain(current, domain) && namedLikeDomain(group, domain))) byDomain.set(domain, group);
  }
  for (const [domain, group] of byDomain) {
    const shop = toShop({ domain, name: group.name.replace(/[®™]|\p{Extended_Pictographic}/gu, "").replace(/\s+/g, " ").trim() }, group, false);
    if (hasOffers(shop)) shops.push(shop);
  }
  return shops;
}

/** Pages with a single benefit work and are linked, but are too thin to ask search engines to show. */
export const isSearchable = (shop: ShopData): boolean => hasOffers(shop) && (shop.known || shop.codes.length > 0 || shop.benefits.length >= 2);

const hasOffers = (shop: ShopData): boolean => shop.benefits.length > 0 || shop.codes.length > 0;
const shopPath = (shop: ShopPage): string => `/butikk/${shop.domain}/`;
const count = (n: number, one: string, many: string): string => `${n} ${n === 1 ? one : many}`;
const osloDate = (date: Date, options: Intl.DateTimeFormatOptions): string => new Intl.DateTimeFormat("nb-NO", { ...options, timeZone: "Europe/Oslo" }).format(date);

/** "11 fordeler og 2 rabattkoder"; empty when the shop has neither. */
export function describeShopOffers(shop: ShopData): string {
  return [
    shop.benefits.length ? count(shop.benefits.length, "fordel", "fordeler") : "",
    shop.codes.length ? count(shop.codes.length, "rabattkode", "rabattkoder") : "",
  ].filter(Boolean).join(" og ");
}

function headHtml(options: { title: string; description: string; path: string; index: boolean; css?: string }): string {
  return `<!DOCTYPE html>
<html lang="nb">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(options.title)}</title>
<script src="/theme.js?v=11"></script>
<script>if (/Android|iPhone|iPad|iPod|Mobile/i.test(navigator.userAgent) || (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1)) document.documentElement.classList.add("is-mobile");</script>
<link rel="stylesheet" href="/site.css?v=10">
<link rel="stylesheet" href="/merchants.css?v=1">
<link rel="stylesheet" href="/shop-page.css?v=2">
<meta name="description" content="${esc(options.description)}">
<link rel="canonical" href="${SITE_ORIGIN}${options.path}">
${options.index ? "" : '<meta name="robots" content="noindex">\n'}<meta property="og:title" content="${esc(options.title)}">
<meta property="og:description" content="${esc(options.description)}">
<meta property="og:url" content="${SITE_ORIGIN}${options.path}">
<meta property="og:image" content="${SITE_ORIGIN}/logo.png">
<link rel="apple-touch-icon" href="/apple-touch-icon.png?v=quokka-1">
<link rel="icon" type="image/png" href="/favicon.png?v=quokka-1">
${options.css ? `<style>\n${options.css}\n</style>\n` : ""}<script data-goatcounter="https://cashbacknorge.goatcounter.com/count" async src="//gc.zgo.at/count.js"></script>
</head>
<body>
<div class="container shop-page">
  <nav class="site-tabs" aria-label="Velg seksjon"><a href="/" aria-current="page">Cashback</a><a href="/tilbud/">Tilbud</a><a href="/dagligvarer/">Dagligvarer</a></nav>
`;
}

const FOOTER_HTML = `  <footer class="footer">
    <nav><a href="/butikk/">Butikker</a> · <a href="/om-oss/">Om oss</a> · <a href="/informasjonskapsler/">Informasjonskapsler</a></nav>
    <div>© 2026 Cashback Norge · Uavhengig oversikt, ikke tilknyttet butikkene</div>
  </footer>
</div>
<script src="/shop-page.js?v=1"></script>
</body>
</html>
`;

const INSTALL_HTML = `<nav class="shop-install" aria-label="Installer Cashback Norge">
      <a class="cbn-button cbn-button--primary" href="https://chromewebstore.google.com/detail/jlephlinnjimkglbodkelonjohanlbmh" data-click="installer/chrome" target="_blank" rel="noopener noreferrer">Chrome på PC og Mac</a>
      <a class="cbn-button" href="/iphone/">iPhone</a>
      <a class="cbn-button" href="/android/">Android</a>
    </nav>`;

const providerHref = (provider: string): string => `/?provider=${encodeURIComponent(provider)}`;

function rowHtml(offer: CashbackOffer, best: boolean, shop: ShopPage): string {
  const row = (mobile: boolean): string => offerRowHtml(offer, { best, mobile, shop: shop.domain, providerHref });
  // Spenn needs its extension on a computer and its app on a phone, so both rows are in the page.
  return isSpennExtensionOffer(offer)
    ? `<div class="for-desktop">${row(false)}</div><div class="for-mobile">${row(true)}</div>`
    : row(false);
}

function codeHtml(offer: CashbackOffer, shop: ShopPage): string {
  const code = offer.discountCode ?? "";
  const numeric = /^(?:opptil\s+)?\d[\d,.\s–-]*(?:%|kr)/i.test(offer.reward.trim());
  const tip = numeric ? offer.terms : offer.terms || offer.reward;
  const source = getCodeSourceProvider(offer);
  return `<div class="code-item-row offer-wrap">${tip ? `<span class="offer-tooltip">${formatTooltipHtml(tip)}</span>` : ""}<div class="cbn-row code-item"><a class="code-reward" href="${esc(offer.sourceUrl || offer.activationUrl)}" data-click="${esc(offerClickKey(offer.provider, shop.domain))}" target="_blank" rel="noreferrer" title="Åpne tilbudet">${esc(numeric ? offer.reward : "Kode")}</a><span class="code-copy-group"><span class="code-value">${esc(code)}</span><button class="cbn-button cbn-button--quiet shop-copy" type="button" data-code="${esc(code)}">Kopier</button></span>${source ? providerChipHtml(source, providerHref(source)) : ""}</div></div>`;
}

/** Straight to the shop with our own link, for visitors who use a code or want no membership. */
function directHtml(shop: ShopData): string {
  if (!shop.support) return "";
  return `<div class="shop-direct">
      <a class="cbn-button cbn-button--primary" href="${esc(shop.support.activationUrl)}" data-click="${esc(offerClickKey("cbn", shop.domain))}" target="_blank" rel="sponsored noopener noreferrer">Gå til ${esc(shop.name)}</a>
      <p><span class="cbn-chip cbn-chip--muted">Annonse</span> ${shop.codes.length ? "Kopier koden først." : "Uten å registrere deg noe sted."} Vi kan få provisjon av kjøpet, og 10 % av den går til veldedighet. Du får ikke cashback denne veien.</p>
    </div>`;
}

function curveHtml(shop: ShopPage): string {
  const tip = `Curve Pro/Pro+.\nVelg ${shop.name} i Curve-appen.\nMaks 6 butikker (Pro, €9,99/mnd)\neller 12 (Pro+, €17,99/mnd).\nKombineres med annen cashback.`;
  return `<span class="offer-wrap"><span class="offer-tooltip">${formatTooltipHtml(tip)}</span><span class="cbn-row offer"><a class="offer-action" href="https://www.curve.com/join#D5GXXJJD" data-click="${esc(offerClickKey("curve", shop.domain))}" target="_blank" rel="sponsored noopener noreferrer"><span class="offer-reward">+1 %</span><span class="cbn-chip cbn-chip--muted ad-chip">Annonse</span></a>${providerChipHtml("curve", providerHref("curve"))}</span></span>`;
}

export function renderShopPage(shop: ShopData, all: readonly ShopData[], generatedAt: Date, providerCss = ""): string {
  const month = osloDate(generatedAt, { month: "long", year: "numeric" });
  const day = osloDate(generatedAt, { day: "numeric", month: "long", year: "numeric" });
  const topic = shop.codes.length ? "rabattkode og cashback" : "rabatt og cashback";
  const summary = describeShopOffers(shop);
  const programmes = [...new Set(shop.benefits.map((offer) => PROVIDER_NAMES[offer.provider] || offer.provider))];
  const from = programmes.length ? `, ${programmes.length > 3 ? "blant annet " : ""}fra ${new Intl.ListFormat("nb-NO").format(programmes.slice(0, 3))}` : "";
  const description = summary
    ? `Se ${summary} hos ${shop.name}${from}. Gratis oversikt, oppdatert ${day}.`
    : `Se om det finnes cashback eller rabatt hos ${shop.name}. Gratis oversikt som oppdateres hver dag.`;
  const others = all.filter((other) => other.known && other.domain !== shop.domain && hasOffers(other));
  return `${headHtml({ title: `${shop.name} ${topic} – ${month} | Cashback Norge`, description, path: shopPath(shop), index: isSearchable(shop), css: providerCss })}  <main>
  <a class="shop-back" href="/butikk/">← Alle butikker</a>
  <h1>${esc(shop.name)}: ${esc(topic)}</h1>
  <p class="subtitle">${summary ? `${esc(summary)} akkurat nå.` : "Vi har ingen fordeler her akkurat nå."}</p>
  <div class="update-row"><span>Oppdatert <time datetime="${generatedAt.toISOString()}">${esc(day)}</time></span><span data-theme-control></span></div>
  <section class="cbn-card merchant" aria-label="Fordeler hos ${esc(shop.name)}">
    <div class="merchant-header">${merchantIconHtml(shop.name, shop.domain)}<a class="merchant-name" href="https://${esc(shop.domain)}" data-click="${esc(offerClickKey("direkte", shop.domain))}" target="_blank" rel="noreferrer">${esc(shop.name)}</a></div>
    ${shop.codes.length ? `<div class="shop-codes"><h2>Rabattkoder</h2>${shop.codes.map((offer) => codeHtml(offer, shop)).join("")}</div>${directHtml(shop)}` : ""}
    ${shop.benefits.length ? `<h2 class="shop-card-heading">Cashback, poeng og medlemsrabatt</h2><div class="offers">${shop.benefits.map((offer, index) => rowHtml(offer, index === 0, shop)).join("")}</div>` : ""}
    ${shop.curve ? `<div class="selected-retailers"><span class="selected-label">Premium for enkelte butikker</span><div class="selected-items">${curveHtml(shop)}</div></div>` : ""}
    ${shop.codes.length ? "" : directHtml(shop)}
    ${hasOffers(shop) ? "" : `<p class="shop-empty">Prøv <a href="/">hele oversikten</a>. Vi sjekker på nytt hver dag.</p>`}
  </section>
  <section class="shop-section">
    <h2>Slik får du cashback eller medlemsrabatt</h2>
    <ol>
      <li>Velg en fordel over. Trykk på raden for å åpne den.</li>
      <li>Logg inn eller registrer deg der, og gå videre til ${esc(shop.name)} derfra.</li>
      <li>Fullfør kjøpet med en gang, i samme nettleser.</li>
    </ol>
    <p>Sjekk vilkårene før du kjøper. Noen programmer gir ikke cashback hvis du bruker en rabattkode fra et annet sted.</p>
  </section>
  <section class="shop-section">
    <h2>Få beskjed når du handler</h2>
    <p>Med Cashback Norge i nettleseren ser du fordelene mens du er inne hos ${esc(shop.name)} og andre butikker. Det er gratis.</p>
    ${INSTALL_HTML}
  </section>
  ${others.length ? `<section class="shop-section"><h2>Andre butikker</h2><nav class="shop-links" aria-label="Andre butikker">${others.map((other) => `<a class="cbn-chip cbn-chip--muted" href="${shopPath(other)}">${esc(other.name)}</a>`).join("")}<a class="cbn-chip cbn-chip--highlight" href="/butikk/">Se alle butikker</a></nav></section>` : ""}
  </main>
${FOOTER_HTML}`;
}

const letterId = (letter: string): string => (letter === "#" ? "tall" : `bokstav-${letter.toLowerCase()}`);

export function renderShopIndex(all: readonly ShopData[], generatedAt: Date): string {
  const day = osloDate(generatedAt, { day: "numeric", month: "long", year: "numeric" });
  const shops = all.filter(hasOffers).sort((a, b) => a.name.localeCompare(b.name, "nb"));
  const known = shops.filter((shop) => shop.known);
  const letters = new Map<string, ShopData[]>();
  for (const shop of shops) {
    const letter = /^[A-ZÆØÅ]/i.test(shop.name) ? shop.name.charAt(0).toUpperCase() : "#";
    letters.set(letter, [...(letters.get(letter) ?? []), shop]);
  }
  return `${headHtml({ title: "Rabattkoder og cashback hos alle butikker | Cashback Norge", description: `Rabattkoder, cashback og medlemsrabatter hos ${new Intl.ListFormat("nb-NO").format(known.slice(0, 4).map((shop) => shop.name))} og ${shops.length - Math.min(4, known.length)} andre butikker. Oppdatert hver dag.`, path: "/butikk/", index: true })}  <main>
  <h1>Alle butikker</h1>
  <p class="subtitle">Velg en av ${new Intl.NumberFormat("nb-NO").format(shops.length)} butikker og se fordelene i dag.</p>
  <div class="update-row"><span>Oppdatert <time datetime="${generatedAt.toISOString()}">${esc(day)}</time></span><span data-theme-control></span></div>
  ${known.length ? `<h2 class="shop-list-heading">Kjente butikker</h2>` : ""}
  <div class="shop-list">${known.map((shop) => `<a class="cbn-card shop-card" href="${shopPath(shop)}">${merchantIconHtml(shop.name, shop.domain)}<span><strong>${esc(shop.name)}</strong><small>${esc(describeShopOffers(shop))}</small></span></a>`).join("")}</div>
  <nav class="shop-letters" aria-label="Hopp til bokstav">${[...letters.keys()].map((letter) => `<a class="cbn-chip cbn-chip--muted" href="#${letterId(letter)}">${esc(letter)}</a>`).join("")}</nav>
  ${[...letters].map(([letter, group]) => `<section class="shop-letter" id="${letterId(letter)}"><h2>${esc(letter)}</h2><ul>${group.map((shop) => `<li><a href="${shopPath(shop)}">${esc(shop.name)}</a></li>`).join("")}</ul></section>`).join("\n  ")}
  <p class="shop-note">Vil du søke eller filtrere? <a href="/">Gå til hele oversikten</a>.</p>
  </main>
${FOOTER_HTML}`;
}

export function renderSitemap(all: readonly ShopData[], generatedAt: Date): string {
  const today = generatedAt.toISOString().slice(0, 10);
  const daily = ["/", "/tilbud/", "/dagligvarer/", "/butikk/", ...all.filter(isSearchable).map(shopPath)];
  const fixed = ["/om-oss/", "/iphone/", "/android/"];
  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${[...daily.map((path) => `  <url><loc>${SITE_ORIGIN}${path}</loc><lastmod>${today}</lastmod></url>`), ...fixed.map((path) => `  <url><loc>${SITE_ORIGIN}${path}</loc></url>`)].join("\n")}
</urlset>
`;
}

/** Every generated file, by path under site/. */
export function buildShopFiles(index: CashbackIndex, pages: readonly ShopPage[] = SHOP_PAGES): Map<string, string> {
  const generatedAt = new Date(index.generatedAt);
  if (Number.isNaN(generatedAt.getTime())) throw new Error(`Shop pages: invalid generatedAt in the index: ${index.generatedAt}`);
  const css = applyProviderMeta(index.providers, PROVIDER_TIPS);
  const shops = getShopData(index, pages);
  const files = new Map<string, string>([
    ["butikk/index.html", renderShopIndex(shops, generatedAt)],
    ["sitemap.xml", renderSitemap(shops, generatedAt)],
  ]);
  for (const shop of shops) {
    const used = new Set([...shop.benefits, ...shop.codes].flatMap((offer) => [offer.provider, getCodeSourceProvider(offer)]));
    const ownCss = css.split("\n").filter((rule) => used.has(/^\.badge-([a-z0-9-]+) /.exec(rule)?.[1] ?? "")).join("\n");
    files.set(`butikk/${shop.domain}/index.html`, renderShopPage(shop, shops, generatedAt, ownCss));
  }
  return files;
}
