import assert from "node:assert/strict";
import { test } from "node:test";
import type { CashbackIndex, CashbackOffer } from "../src/shared/cashback.js";
import { groupByMerchant, pickBestDomain } from "../src/shared/merchant-groups.js";
import { getClickPath } from "../src/site/click-count.js";
import { buildShopFiles, describeShopOffers, getShopData, SHOP_PAGES } from "../src/site/shop-pages.js";

const offer = (provider: string, merchantName: string, domain: string, reward: string, extra: Partial<CashbackOffer> = {}): CashbackOffer => ({
  provider, merchantName, domains: [domain], reward, terms: "", updatedAt: "2026-03-01T10:00:00.000Z",
  sourceUrl: `https://${provider}.example/${domain}`, activationUrl: `https://${provider}.example/go/${domain}`, ...extra,
});
const index = (offers: CashbackOffer[], generatedAt = "2026-03-01T10:00:00.000Z"): CashbackIndex => ({
  version: 1, generatedAt, offers, domainIndex: {}, providers: { newclub: { name: "Nyklubben", bg: "#112233", fg: "#ffffff" }, unused: { name: "Ubrukt", bg: "#000000" } },
});
const pages = [{ domain: "butikk.no", name: "Butikk" }, { domain: "kode.no", name: "Kode & Co" }, { domain: "tom.no", name: "Tom" }];
const offers = [
  offer("newclub", "Butikk", "butikk.no", "5 %", { terms: 'Gjelder <b>nye</b> kunder "nå"' }),
  offer("newclub", "Butikk", "butikk.no", "4 %"),
  offer("cbn", "Butikk NO", "butikk.no", "9 %", { terms: "Dette er ikke cashback utbetalt til deg." }),
  offer("rabattkode", "Kode & Co", "kode.no", "opptil 150 kr", { discountCode: "SPAR<150>" }),
  offer("rabattkode", "Kode & Co", "kode.no", "Rabattkode", { discountCode: "UKJENT" }),
];

test("a shop page has its offers, name and address in the HTML itself", () => {
  const html = buildShopFiles(index(offers), pages).get("butikk/butikk.no/index.html")!;
  assert.match(html, /<title>Butikk rabatt og cashback – mars 2026 \| Cashback Norge<\/title>/);
  assert.match(html, /<link rel="canonical" href="https:\/\/cashbacknorge\.no\/butikk\/butikk\.no\/">/);
  assert.match(html, /<h1>Butikk: rabatt og cashback<\/h1>/);
  assert.match(html, /Se 1 fordel hos Butikk, fra Nyklubben\./);
  assert.match(html, /href="https:\/\/newclub\.example\/go\/butikk\.no" data-click="newclub\/butikk\.no"/);
  assert.match(html, /\.badge-newclub \{ background: #112233; color: #ffffff; \}/);
  assert.doesNotMatch(html, /badge-unused|noindex/);
  assert.doesNotMatch(html, /<b>nye<\/b>/);
});

test("our own link is a marked button and never counted or shown as a benefit", () => {
  const [shop] = getShopData(index(offers), pages);
  assert.equal(shop!.benefits.length, 1);
  assert.equal(describeShopOffers(shop!), "1 fordel");
  const html = buildShopFiles(index(offers), pages).get("butikk/butikk.no/index.html")!;
  assert.match(html, /href="https:\/\/cbn\.example\/go\/butikk\.no" data-click="cbn\/butikk\.no" target="_blank" rel="sponsored noopener noreferrer">Gå til Butikk<\/a>\s*<p><span class="cbn-chip cbn-chip--muted">Annonse<\/span>/);
  assert.doesNotMatch(html, /9 %/);
});

test("codes come first, are escaped, and an unknown value is not made up", () => {
  const html = buildShopFiles(index(offers), pages).get("butikk/kode.no/index.html")!;
  assert.match(html, /<h1>Kode &amp; Co: rabattkode og cashback<\/h1>/);
  assert.match(html, /2 rabattkoder akkurat nå/);
  assert.match(html, /title="Åpne tilbudet">opptil 150 kr<\/a>/);
  assert.match(html, /data-code="SPAR&lt;150&gt;"/);
  assert.match(html, /title="Åpne tilbudet">Kode<\/a><span class="code-copy-group"><span class="code-value">UKJENT/);
  assert.doesNotMatch(html, /Gå til Kode/);
});

test("a shop without offers keeps its address but stays out of search and the lists", () => {
  const files = buildShopFiles(index(offers), pages);
  assert.match(files.get("butikk/tom.no/index.html")!, /<meta name="robots" content="noindex">/);
  assert.doesNotMatch(files.get("butikk/index.html")!, /tom\.no/);
  const sitemap = files.get("sitemap.xml")!;
  assert.match(sitemap, /<loc>https:\/\/cashbacknorge\.no\/butikk\/butikk\.no\/<\/loc><lastmod>2026-03-01<\/lastmod>/);
  assert.doesNotMatch(sitemap, /tom\.no/);
  assert.throws(() => buildShopFiles(index(offers, "ikke en dato"), pages), /invalid generatedAt/);
});

test("Spenn needs its extension on a computer and its app on a phone", () => {
  const spenn = offer("spenn", "Butikk", "butikk.no", "2 %", { activationUrl: "https://spenn.refunder.com/no/extension", terms: "Krever Spenns egen nettleserutvidelse." });
  const html = buildShopFiles(index([spenn]), pages).get("butikk/butikk.no/index.html")!;
  assert.match(html, /class="for-desktop">.*?href="https:\/\/spenn\.refunder\.com\/no\/extension"/s);
  assert.match(html, /class="for-mobile">.*?href="https:\/\/app\.spenngroup\.com\/home"/s);
});

test("every other shop gets a page too; only those with enough offers go to search engines", () => {
  const extra = [
    offer("a", "Liten®", "liten.no", "5 %"),
    offer("a", "Stor", "stor.no", "5 %"), offer("b", "Stor", "stor.no", "6 %"),
    offer("a", "Angvik", "kjede.no", "5 %"), offer("rabattkode", "Kjede Hoteller", "x.sjv.io", "5 %", { domains: ["kjede.no", "x.sjv.io"], discountCode: "K" }),
    offer("cbn", "Bare Oss", "bareoss.no", "5 %"), offer("a", "8Wines", "8wines.com", "5 %"),
  ];
  const files = buildShopFiles(index([...offers, ...extra]), pages);
  const sitemap = files.get("sitemap.xml")!, list = files.get("butikk/index.html")!;
  assert.match(files.get("butikk/liten.no/index.html")!, /<h1>Liten: rabatt og cashback<\/h1>/);
  assert.match(files.get("butikk/liten.no/index.html")!, /noindex/);
  assert.match(list, /<a href="\/butikk\/liten\.no\/">Liten<\/a>/);
  assert.doesNotMatch(sitemap, /liten\.no/);
  assert.doesNotMatch(files.get("butikk/stor.no/index.html")!, /noindex/);
  assert.match(sitemap, /butikk\/stor\.no\//);
  assert.equal(files.has("butikk/bareoss.no/index.html"), false);
  assert.equal(files.has("butikk/8wines.com/index.html"), false);
});

test("shops sharing a chain's domain give one page, named like the domain", () => {
  const many = Array.from({ length: 9 }, (_, i) => offer("a", `Hotell ${"ABCDEFGHI"[i]}`, "kjede.no", "5 %"));
  const shops = getShopData(index([...many, offer("a", "Kjede Hoteller", "kjede.no", "5 %")]), []);
  assert.deepEqual(shops.map((shop) => [shop.domain, shop.name]), [["kjede.no", "Kjede Hoteller"]]);
});

test("the page list has unique, plain domains", () => {
  assert.equal(new Set(SHOP_PAGES.map((page) => page.domain)).size, SHOP_PAGES.length);
  for (const { domain } of SHOP_PAGES) assert.match(domain, /^[a-z0-9-]+(\.[a-z0-9-]+)+$/);
});

test("offers join one shop by domain or name, and multi-chain offers do not merge chains", () => {
  const groups = groupByMerchant([
    offer("a", "Thon", "thon.no", "1 %"), offer("b", "Scandic", "scandic.no", "1 %"),
    offer("c", "Hotellavtaler", "thon.no", "1 %", { domains: ["thon.no", "scandic.no", "strawberry.no"] }),
    offer("d", "Thon NO", "thonhotels.com", "2 %"), offer("curve", "Thon", "thon.no", "1 %"),
  ]);
  assert.deepEqual(groups.map((group) => [group.name, group.offers.length]), [["Scandic", 1], ["Thon", 3]]);
  assert.equal(pickBestDomain(["no.shop.com", "shop.sjv.io", "shop.no"]), "shop.no");
  assert.equal(pickBestDomain(["shop.sjv.io"]), "");
});

test("only marked links are counted", () => {
  const link = (click?: string) => ({ closest: () => (click === undefined ? null : { dataset: { click } }) }) as unknown as EventTarget;
  assert.equal(getClickPath(link("Tilbud/Komplett")), "klikk/tilbud/komplett");
  assert.equal(getClickPath(link()), undefined);
  assert.equal(getClickPath(null), undefined);
});
