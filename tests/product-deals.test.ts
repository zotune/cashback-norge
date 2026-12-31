import assert from "node:assert/strict";
import { test } from "node:test";
import { createServer } from "node:http";
import { mkdtemp, rm } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { readKlarnaDealCandidates, readKlarnaDeal } from "../src/shared/klarna-deals.js";
import { readKlarnaOffers } from "../src/shared/klarna-price-match.js";
import { readOtherDealPage, fetchProductDealSource } from "../src/backend/product-deal-sources.js";
import { collectProductDeals } from "../src/backend/product-deals.js";
import { isProductDealsCatalog, isSameDealProduct, rankProductDeals, type ProductDeal, type ProductDealsCatalog } from "../src/shared/product-deals.js";
import { readLdJsonScripts, selectProductLdJson } from "../src/shared/product-data.js";
import { TEK_DEAL_ROWS } from "../src/shared/tek-deal-rows.js";
import { confirmTekStock, isMobileOperatorShop, readTekDeals, readTekRow } from "../src/shared/tek-deals.js";

const now = "2026-11-07T12:00:00Z";
const product = { id: "12345", name: "Sony WH-1000XM6 Black", url: "/pl/cl94/12345/Hodetelefoner/Sony-WH-1000XM6-Black/", condition: "NEW", lowestPrice: { amount: "2990.00", currency: "NOK" }, priceDrop: { oldPrice: { amount: "3990.00", currency: "NOK" } }, category: { name: "Hodetelefoner" } };
const rawOffer = { merchantId: "1", name: product.name, price: { amount: "2990.00", currency: "NOK" }, shippingCost: { amount: "49.00", currency: "NOK" }, availability: "AVAILABLE", stockStatus: "IN_STOCK", campaignMembership: null, url: "https://clk.klarna.com/no/gotostore/v1/abc" };
const offers = (rows: unknown[]) => ({ offers: rows, merchants: { "1": { name: "Butikk", url: "/ri/1/Butikk/" } } });
const candidate = readKlarnaDealCandidates({ products: [product] })[0]!;
const ld = (value: unknown) => `<script type="application/ld+json">${JSON.stringify(value)}</script>`;
const flight = (value: unknown) => `<script>self.__next_f.push([1,${JSON.stringify(`0:${JSON.stringify(value)}\n`)}])</script>`;
const godUrl = "https://godpris.no/produkt/12345";
const godCandidate = { id: "12345", name: product.name, productUrl: godUrl, sourceRank: 1, advertisedPrice: 2990, priceDrop: 25 };
const godProduct = (rows: unknown[]) => ({ "@type": "Product", name: product.name, gtin: "4548736161153", offers: { "@type": "AggregateOffer", lowPrice: 1, priceCurrency: "NOK", offers: rows } });
const godOffer = { "@type": "Offer", seller: { name: "Butikk" }, price: 2990, priceCurrency: "NOK", availability: "InStock" };
const radarUrl = "https://prisradar.no/produkter/sony-wh-1000xm6-black";
const radar = { url: radarUrl, title: product.name, discount: { oldPrice: 3990 }, category: { title: "Hodetelefoner" }, offers: [{ title: product.name, shop: { title: "Butikk" }, price: 2990, availability: "in_stock", isUsed: false, isInactive: false }] };
const radarSchema = { "@type": "Product", name: product.name, url: radarUrl, offers: { "@type": "AggregateOffer", lowPrice: 1, priceCurrency: "NOK", itemCondition: "NewCondition" } };
const nextSchema = (value: unknown) => `<script>(self.__next_s=self.__next_s||[]).push(${JSON.stringify([0, { type: "application/ld+json", children: JSON.stringify(value) }])})</script>`;
const base: ProductDeal = { source: "prisjakt", sourceRank: 1, updatedAt: now, id: "12345", name: product.name, store: "Butikk", price: 2990, currency: "NOK", productUrl: "https://www.prisjakt.no/product.php?p=12345", category: "Hodetelefoner" };

test("Klarna daily offers require concrete stock, correct variant/currency, and distinguish unknown shipping", () => {
  assert.equal(readKlarnaDeal(candidate, offers([rawOffer]), now)?.price, 2990);
  assert.equal(readKlarnaDeal(candidate, offers([rawOffer]), now)?.shippingAmount, 49);
  for (const change of [{ stockStatus: "UNKNOWN" }, { availability: "UNAVAILABLE" }, { stockStatus: "OUT_OF_STOCK" }, { availability: "PREORDER" }, { name: "Sony WH-1000XM5 Black" }, { name: "Sony WH-1000XM6 White" }, { condition: "USED" }, { campaignMembership: { paid: true } }, { price: { amount: "0", currency: "NOK" } }, { price: { amount: "2990", currency: "SEK" } }]) {
    assert.equal(readKlarnaDeal(candidate, offers([{ ...rawOffer, ...change }]), now), undefined, JSON.stringify(change));
  }
  const unknownShipping = readKlarnaOffers(offers([{ ...rawOffer, shippingCost: undefined }]))[0]!;
  assert.equal(unknownShipping.shippingAmount, undefined);
  assert.equal(unknownShipping.sortAmount, 2990);
  assert.deepEqual(readKlarnaDealCandidates({ products: [{ ...product, condition: "USED" }, { ...product, outOfStock: true }, { ...product, lowestPrice: { currency: "SEK" } }] }), []);
  assert.throws(() => readKlarnaDealCandidates({ results: [] }), /products array/);
  assert.equal(readKlarnaDeal(candidate, offers([{ ...rawOffer, price: { amount: "4000", currency: "NOK" } }]), now), undefined);
});

test("Godpris uses concrete seller offers, never the aggregate minimum or unavailable advertised price", () => {
  const page = ld(godProduct([{ ...godOffer, price: 1, availability: "OutOfStock" }, godOffer]));
  assert.equal(readOtherDealPage("godpris", page, godCandidate, now)?.price, 2990);
  assert.equal(readOtherDealPage("godpris", ld(godProduct([{ ...godOffer, price: 3490 }])), godCandidate, now), undefined);
  for (const change of [{ availability: "PreOrder" }, { availability: "Unknown" }, { price: null }, { priceCurrency: "EUR" }, { itemCondition: "https://schema.org/UsedCondition" }]) {
    assert.equal(readOtherDealPage("godpris", ld(godProduct([{ ...godOffer, ...change }])), godCandidate, now), undefined);
  }
  assert.equal(readOtherDealPage("godpris", ld({ ...godProduct([]), offers: { lowPrice: 1, priceCurrency: "NOK" } }), godCandidate, now), undefined);
});

test("Prisradar parses Next JSON-LD safely and verifies concrete stock, variant, currency and shipping", () => {
  const schema = nextSchema(radarSchema);
  assert.equal(selectProductLdJson(readLdJsonScripts(schema))?.name, product.name);
  const read = (value = radar, metadata = radarSchema) => readOtherDealPage("prisradar", nextSchema(metadata) + flight(value), { id: "12345", name: product.name, productUrl: radarUrl, sourceRank: 1 }, now);
  assert.equal(read()?.price, 2990);
  assert.equal(read()?.shippingAmount, undefined);
  assert.equal(read({ ...radar, offers: [{ ...radar.offers[0]!, shippingPrice: 79 }] } as typeof radar)?.shippingAmount, 79);
  for (const change of [{ availability: "unknown" }, { availability: "preorder" }, { title: "Sony WH-1000XM6 White" }, { isUsed: true }, { isInactive: true }, { price: 0 }]) assert.equal(read({ ...radar, offers: [{ ...radar.offers[0]!, ...change }] }), undefined);
  assert.equal(read(radar, { ...radarSchema, offers: { ...radarSchema.offers, priceCurrency: "SEK" } }), undefined);
  assert.deepEqual(readLdJsonScripts('<script>(self.__next_s=self.__next_s||[]).push([0,{type:"application/ld+json",children:window.secret}])</script>'), []);
});

test("combined ranking is deterministic, favours source agreement and keeps variants/code conflicts separate", () => {
  const klarna = { ...base, source: "klarna" as const, id: "kl", productUrl: "https://www.klarna.com/no/shopping/pl/12345/", price: 2890 };
  assert.equal(isSameDealProduct(base, klarna), true);
  assert.equal(isSameDealProduct(base, { ...klarna, name: "Sony WH-1000XM6 White" }), false);
  assert.equal(isSameDealProduct({ ...base, name: "Valentino Donna Born In Roma edp 30ml", category: "Parfymer" }, { ...klarna, name: "Valentino Born in Roma Donna EdP 30ml", category: "Parfymer" }), true);
  assert.equal(isSameDealProduct({ ...base, name: "Roborock Qrevo Edge 2 Pro", category: "Robotstøvsugere" }, { ...klarna, name: "Roborock Qrevo Edge 2 Pro Robotstøvsuger", category: "Robotstøvsugere" }), true);
  assert.equal(isSameDealProduct({ ...base, name: "Roborock Qrevo Edge 2 Pro", category: "Robotstøvsugere" }, { ...klarna, name: "Roborock Qrevo S Pro robotstøvsuger, svart", category: "Robotstøvsugere" }), false);
  assert.equal(isSameDealProduct({ ...base, codes: ["4006381333931"] }, { ...klarna, codes: ["5901234123457"] }), false);
  assert.equal(isSameDealProduct({ ...base, productUrl: `${base.productUrl}&a-color=Black` }, klarna), false);
  const ranked = rankProductDeals([base, klarna, { ...base, id: "other", name: "Sony WH-1000XM5 Black", sourceRank: 2 }], now);
  assert.equal(ranked.length, 2);
  assert.equal(ranked[0]?.sources.length, 2);
  assert.equal(ranked[0]?.price, 2890);
  assert.equal(ranked[0]?.rank, 1);
  assert.deepEqual(rankProductDeals([klarna, base, { ...base, id: "other", name: "Sony WH-1000XM5 Black", sourceRank: 2 }], now), ranked);
  assert.deepEqual(rankProductDeals([{ ...base, updatedAt: "2026-10-01T00:00:00Z" }], now), []);
});

test("bounded Crawlee source failures retry, preserve fallback timestamps, and let other sources finish", async () => {
  const hits = new Map<string, number>();
  const warnings: string[] = [];
  const server = createServer((req, res) => {
    const target = new URL(new URL(req.url!, "http://localhost").searchParams.get("url")!);
    hits.set(target.pathname, (hits.get(target.pathname) ?? 0) + 1);
    if (target.hostname === "www.klarna.com") { res.writeHead(503).end("unavailable"); return; }
    res.setHeader("Content-Type", "text/html");
    if (target.pathname === "/tilbud") res.end(`<div class="search-item-wrapper"><h3><a href="${godUrl}" title="${product.name}">${product.name}</a></h3><a data-price="2990"></a><div class="app-offer-badge"><span aria-hidden="true">25%</span></div></div>`);
    else if (target.pathname === "/beste-tilbud") res.end(`<a href="${new URL(radarUrl).pathname}">${product.name}</a>`);
    else if (target.hostname === "godpris.no") res.end(ld(godProduct([godOffer])));
    else res.end(nextSchema(radarSchema) + flight(radar));
  });
  await new Promise<void>(resolve => server.listen(0, "127.0.0.1", resolve));
  const address = server.address(); assert.ok(address && typeof address === "object");
  const directory = await mkdtemp(join(tmpdir(), "cbn-feed-test-"));
  const old = { ...base, source: "klarna" as const, productUrl: "https://www.klarna.com/no/shopping/pl/12345/", updatedAt: "2026-11-05T12:00:00Z" };
  const previous: ProductDealsCatalog = { version: 1, generatedAt: old.updatedAt, sources: [], deals: rankProductDeals([old], old.updatedAt) };
  try {
    const result = await collectProductDeals({ generatedAt: now, previous, logger: { info() {}, error() {}, warn: value => warnings.push(value) }, imageDirectory: directory,
      sourceOptions: { maxProducts: 1, maxPages: 1, timeoutSecs: 1, requestUrl: url => `http://127.0.0.1:${address.port}/?url=${encodeURIComponent(url)}` },
    });
    assert.equal(result.sources.find(source => source.source === "klarna")?.reused, true);
    assert.equal(result.sources.find(source => source.source === "klarna")?.updatedAt, old.updatedAt);
    assert.ok(result.sources.some(source => source.source === "godpris" && !source.reused));
    assert.ok(result.sources.some(source => source.source === "prisradar" && !source.reused));
    assert.equal(hits.get("/no/api/deals-edge-rest/public/search/deals/products/v3/NO"), 3);
    assert.ok(warnings.some(value => value.includes("503") && value.includes("klarna")));
    assert.equal(result.deals[0]?.sources.length, 3);
  } finally { server.closeAllConnections(); await new Promise<void>(resolve => server.close(() => resolve())); await rm(directory, { recursive: true, force: true }); }
});

test("Godpris and Prisradar list pages are followed with ?page=N up to the limit, with ranks continuing across pages", async () => {
  const listed: string[] = [];
  const server = createServer((req, res) => {
    const target = new URL(new URL(req.url!, "http://localhost").searchParams.get("url")!);
    res.setHeader("Content-Type", "text/html");
    if (target.pathname === "/tilbud") {
      const page = Number(target.searchParams.get("page") ?? "1");
      listed.push(target.search);
      const id = 12345 + page;
      res.end(`<div class="search-item-wrapper"><h3><a href="https://godpris.no/produkt/${id}" title="${product.name}">${product.name}</a></h3><a data-price="2990"></a><div class="app-offer-badge"><span aria-hidden="true">25%</span></div></div>`);
    } else res.end(ld(godProduct([godOffer])));
  });
  await new Promise<void>(resolve => server.listen(0, "127.0.0.1", resolve));
  const address = server.address(); assert.ok(address && typeof address === "object");
  try {
    const deals = await fetchProductDealSource({ source: "godpris", generatedAt: now, logger: { info() {}, warn() {}, error() {} }, maxPages: 3, timeoutSecs: 5,
      requestUrl: url => `http://127.0.0.1:${address.port}/?url=${encodeURIComponent(url)}` });
    // Godpris is read in its "Mest populære" order.
    assert.deepEqual(listed.sort(), ["?s=popularity", "?s=popularity&page=2", "?s=popularity&page=3"]);
    assert.deepEqual(deals.map(deal => deal.sourceRank), [1, 2, 3]);
  } finally { server.closeAllConnections(); await new Promise<void>(resolve => server.close(() => resolve())); }
});

test("Godpris goes on with another key when the first one runs out in the middle", async () => {
  const calls: string[] = [];
  const server = createServer((req, res) => {
    const parameters = new URL(req.url!, "http://localhost").searchParams;
    const key = parameters.get("api_key")!;
    const target = new URL(parameters.get("url")!);
    calls.push(key);
    // Key "a" has two calls left: the list and the first product.
    if (key === "a" && calls.filter(call => call === "a").length > 2) { res.writeHead(403).end("credits used up"); return; }
    res.setHeader("Content-Type", "text/html");
    if (target.pathname === "/tilbud") res.end([1, 2, 3].map(id => `<div class="search-item-wrapper"><h3><a href="https://godpris.no/produkt/1234${id}" title="${product.name}">${product.name}</a></h3><a data-price="2990"></a><div class="app-offer-badge"><span aria-hidden="true">25%</span></div></div>`).join(""));
    else res.end(ld(godProduct([godOffer])));
  });
  await new Promise<void>(resolve => server.listen(0, "127.0.0.1", resolve));
  const address = server.address(); assert.ok(address && typeof address === "object");
  const forward = (url: string, key: string) => `http://127.0.0.1:${address.port}/?api_key=${key}&url=${encodeURIComponent(url)}`;
  const read = (nextRequestUrl: (refusedUrl: string) => string | undefined) => {
    calls.length = 0;
    return fetchProductDealSource({ source: "godpris", generatedAt: now, logger: { info() {}, warn() {}, error() {} }, maxPages: 1, timeoutSecs: 5, requestUrl: url => forward(url, "a"), nextRequestUrl });
  };
  try {
    const rotated = await read(refusedUrl => { const parameters = new URL(refusedUrl).searchParams; return parameters.get("api_key") === "a" ? forward(parameters.get("url")!, "b") : undefined; });
    assert.deepEqual(rotated.map(deal => deal.id).sort(), ["12341", "12342", "12343"]);
    assert.ok(calls.includes("b"));
    // With no key left, the pages already read are kept and nothing is asked again and again.
    assert.equal((await read(() => undefined)).length, 1);
    assert.ok(calls.length < 10);
  } finally { server.closeAllConnections(); await new Promise<void>(resolve => server.close(() => resolve())); }
});

test("a slow source is stopped after its time limit and keeps the deals it has read", async () => {
  // The limit leaves room for a slow start when the whole suite runs at once.
  let products = 0;
  const server = createServer((req, res) => {
    const target = new URL(new URL(req.url!, "http://localhost").searchParams.get("url")!);
    res.setHeader("Content-Type", "text/html");
    if (target.pathname === "/tilbud") res.end(Array.from({ length: 40 }, (_, id) => `<div class="search-item-wrapper"><h3><a href="https://godpris.no/produkt/1234${id}" title="${product.name}">${product.name}</a></h3><a data-price="2990"></a><div class="app-offer-badge"><span aria-hidden="true">25%</span></div></div>`).join(""));
    else { products++; setTimeout(() => res.end(ld(godProduct([godOffer]))), 700); }
  });
  await new Promise<void>(resolve => server.listen(0, "127.0.0.1", resolve));
  const address = server.address(); assert.ok(address && typeof address === "object");
  try {
    const deals = await fetchProductDealSource({ source: "godpris", generatedAt: now, logger: { info() {}, warn() {}, error() {} }, maxPages: 1, maxRunSecs: 8, requestUrl: url => `http://127.0.0.1:${address.port}/?url=${encodeURIComponent(url)}` });
    assert.ok(deals.length > 0 && deals.length < 40, String(deals.length));
    assert.ok(products < 40);
  } finally { server.closeAllConnections(); await new Promise<void>(resolve => server.close(() => resolve())); }
});

test("lowest prices come from each source's own history: Klarna two years, Godpris three months, Prisradar all", async () => {
  const { readKlarnaPriceHistory, readGodprisHistorySection, readPrisradarPriceHistory, prisradarHistoryRequest } = await import("../src/shared/deal-price-history.js");
  const klarna = { productId: "5051454", lowest: 600, highest: 900, currencyCode: "NOK", history: [
    { merchantId: "1", timestamp: "2024-11-07T01:00:00.000+01:00", price: 750 }, { merchantId: "2", timestamp: "2026-11-01T01:00:00.000+01:00", price: 600 }] };
  assert.deepEqual(readKlarnaPriceHistory(klarna, "5051454"), { lowestPriceEver: 600, historyRange: "2y", historyScope: "product", historyStartedAt: "2024-11-07T00:00:00.000Z", historyUpdatedAt: "2026-11-01T00:00:00.000Z" });
  // Another product's history, another currency or an empty series is never used.
  assert.equal(readKlarnaPriceHistory(klarna, "999"), undefined);
  assert.equal(readKlarnaPriceHistory({ ...klarna, currencyCode: "SEK" }, "5051454"), undefined);
  assert.equal(readKlarnaPriceHistory({ ...klarna, history: [] }, "5051454"), undefined);
  assert.deepEqual(readGodprisHistorySection('<p>Billigste pris de siste tre månedene er kr <span class="font-semibold">1 409</span></p>'), { lowestPriceEver: 1409, historyRange: "3m", historyScope: "product" });
  assert.equal(readGodprisHistorySection("<p>Ingen historikk</p>"), undefined);
  const radar = { data: { ProductPriceHistory: [{ price: 469, date: { iso: "2026-10-23T00:00:00+02:00" } }, { price: 279, date: { iso: "2026-11-06T00:00:00+01:00" } }, { price: null, date: { iso: "2026-11-07T00:00:00+01:00" } }] } };
  assert.equal(readPrisradarPriceHistory(radar)?.lowestPriceEver, 279);
  assert.equal(readPrisradarPriceHistory(radar)?.historyRange, "all");
  assert.equal(readPrisradarPriceHistory({ errors: [{ message: "x" }] }), undefined);
  assert.match(prisradarHistoryRequest("https://prisradar.no/produkter/sony-wh-1000xm6-black")!.body, /"slug":"sony-wh-1000xm6-black"/);
  assert.equal(prisradarHistoryRequest("https://prisradar.no/kategori/x"), undefined);
});

// Trimmed from tek.no's GraphQL answer 2026-12-25.
const nok = (value: number) => ({ value, currency: "NOK" });
const tekOffer = { type: "PRISJAKT", shopName: "Soundgarden", name: "Sonos Ace", stockStatus: "in_stock", prisjaktId: 13584258, price: nok(2390), priceWithoutDiscount: nok(4390) };
const tekItem = (affiliates: unknown[], name = "Sonos Ace", category = "Hodetelefoner") => ({ name, category: { name: category }, affiliates });
const tekAnswer = (items: unknown[]) => ({ data: { products: { items } } });

test("Tek.no deals need a Prisjakt offer in stock with a pre-price, and never a price tied to a mobile subscription", () => {
  const read = (...affiliates: unknown[]) => readTekDeals(tekAnswer([tekItem(affiliates)]), now).deals;
  assert.deepEqual(read(tekOffer), [{
    id: "13584258", name: "Sonos Ace", store: "Soundgarden", price: 2390, originalPrice: 4390, source: "tek", sourceRank: 1, updatedAt: now, currency: "NOK",
    productUrl: "https://www.prisjakt.no/product.php?p=13584258", imageUrl: "https://pricespy-75b8.kxcdn.com/product/standard/280/13584258.jpg", category: "Hodetelefoner",
  }]);
  // Pixel 10a: 3 790 kr at Telia needs a subscription; the shops' own price is 7 490 kr without a discount.
  const pixel = { ...tekOffer, shopName: "Telia", name: "Google Pixel 10a 5G 8GB RAM 128GB", prisjaktId: 16169314, price: nok(3790), priceWithoutDiscount: nok(7490) };
  const komplett = { ...pixel, type: "IMPORTED", shopName: "Komplett", prisjaktId: null, price: nok(7490), priceWithoutDiscount: null };
  assert.deepEqual(readTekDeals(tekAnswer([tekItem([pixel, komplett], "Google Pixel 10a 5G 8GB RAM 128GB", "Mobiltelefon")]), now), { listed: 1, deals: [] });
  for (const change of [
    { stockStatus: "out_of_stock" }, { stockStatus: null }, { stockStatus: "preorder" }, { type: "IMPORTED" }, { prisjaktId: null }, { shopName: "" },
    { price: null }, { price: nok(0) }, { price: { value: 239, currency: "EUR" } }, { priceWithoutDiscount: null }, { priceWithoutDiscount: nok(2390) }, { name: "" },
  ]) assert.deepEqual(read({ ...tekOffer, ...change }), [], JSON.stringify(change));
  assert.equal(read({ ...tekOffer, shopName: "Telia", price: nok(990) }, tekOffer)[0]?.store, "Soundgarden");
  for (const shop of ["Telia", "Telenor.no", "ice", "OneCall", "Talkmore"]) assert.equal(isMobileOperatorShop(shop), true, shop);
  for (const shop of ["Komplett", "Icebug", "Iceland Sport", "NetOnNet", "Power"]) assert.equal(isMobileOperatorShop(shop), false, shop);
  assert.throws(() => readTekDeals({ errors: [{ message: "Unknown field" }] }, now), /Unknown field/);
  assert.throws(() => readTekDeals({ data: {} }, now), /no products array/);
});

// Trimmed from tek.no's best-offers and Prisjakt's product data 2026-12-28.
const tekRowItem = { prisjaktId: "13584258", name: "Sonos Ace", storeName: "Soundgarden", price: 2390, originalPrice: 4390, discount: 46, rating: 9, category: { id: "94", name: "Hodetelefoner", rank: 1 },
  images: [{ url: "https://media.pji.nu/ace.webp?height=280" }], url: "https://www.prisjakt.no/product.php?p=13584258&ref=61963" };
const stockOffer = { condition: "NEW", stock: { status: "in_stock" }, shop: { name: "Soundgarden", currency: "NOK" }, price: { exclShipping: 2390 } };
const stockAnswer = (offers: unknown[], id = "13584258") => ({ data: { [`p${id}`]: { offers } } });

test("a row on Tek.no's deal page counts only with a pre-price, and with the same offer new and in stock at Prisjakt", () => {
  const read = (change: object, row = 0) => readTekRow({ transformedResponse: [{ ...tekRowItem, ...change }] }, now, row).deals;
  const [ace] = read({});
  assert.deepEqual(ace, { id: "13584258", name: "Sonos Ace", store: "Soundgarden", price: 2390, originalPrice: 4390, source: "tek", sourceRank: 1, updatedAt: now, currency: "NOK",
    productUrl: "https://www.prisjakt.no/product.php?p=13584258", imageUrl: "https://media.pji.nu/ace.webp?height=280", category: "Hodetelefoner" });
  assert.equal(read({}, 3)[0]?.sourceRank, 31);
  for (const change of [{ storeName: "Telia" }, { originalPrice: null }, { originalPrice: 2390 }, { price: 0 }, { price: "2390" }, { prisjaktId: null }, { name: "" }, { storeName: "" }]) assert.deepEqual(read(change), [], JSON.stringify(change));
  assert.throws(() => readTekRow({ products: [] }, now, 0), /no transformedResponse array/);

  assert.deepEqual(confirmTekStock([ace!], stockAnswer([stockOffer])), [ace]);
  for (const change of [{ condition: "USED" }, { condition: undefined }, { stock: { status: "not_in_stock" } }, { stock: null }, { stock: { status: "preorder" } }, { price: { exclShipping: 2490 } },
    { shop: { name: "Komplett", currency: "NOK" } }, { shop: { name: "Soundgarden", currency: "SEK" } }]) assert.deepEqual(confirmTekStock([ace!], stockAnswer([{ ...stockOffer, ...change }])), [], JSON.stringify(change));
  assert.deepEqual(confirmTekStock([ace!], stockAnswer([stockOffer], "999")), []);
  assert.deepEqual(confirmTekStock([ace!], { data: { p13584258: null } }), []);
  // Prisjakt's product data has whole kroner.
  assert.equal(confirmTekStock([{ ...ace!, price: 199.9 }], stockAnswer([{ ...stockOffer, price: { exclShipping: 200 } }])).length, 1);
  assert.throws(() => confirmTekStock([ace!], { errors: [{ message: "Unknown field" }] }), /Unknown field/);
});

test("Tek.no's rows and record-low list are fetched once each, with one stock request per row; a blocked source is not an empty list", async () => {
  const requests: string[] = [];
  let mode: "ok" | "row-down" | "challenge" | "stock-down" = "ok";
  const server = createServer((req, res) => {
    let body = "";
    req.on("data", chunk => { body += chunk; }).on("end", () => {
      const target = new URL(new URL(req.url!, "http://localhost").searchParams.get("url")!);
      const category = target.searchParams.get("category");
      const row = TEK_DEAL_ROWS.findIndex((item) => item.categories.replaceAll(" ", ",") === category);
      const kind = target.hostname === "www.tek.no" ? category === null ? "record" : `row ${row}` : "stock";
      requests.push(`${req.method} ${kind}`);
      // GitHub Actions has been met with HTTP 202 from Tek's firewall; that is not an empty list.
      if (mode === "challenge") { res.writeHead(202, { "Content-Type": "text/html" }).end(""); return; }
      if (mode === "row-down" && row === 1 || mode === "stock-down" && kind === "stock") { res.writeHead(403).end(); return; }
      res.setHeader("Content-Type", "application/json");
      if (kind === "record") res.end(JSON.stringify(tekAnswer([tekItem([{ ...tekOffer, prisjaktId: 5362895, name: "Sonos Five" }])])));
      // The same headphones are in the top row and in their category; the TV row has a product that is sold out.
      else if (kind !== "stock") res.end(JSON.stringify({ transformedResponse: row === 0 || row === 3 ? [tekRowItem] : row === 2 ? [{ ...tekRowItem, prisjaktId: "777", name: "Utsolgt TV" }] : [] }));
      else res.end(JSON.stringify(body.includes("p777") ? stockAnswer([{ ...stockOffer, stock: { status: "not_in_stock" } }], "777") : stockAnswer([stockOffer])));
    });
  });
  await new Promise<void>(resolve => server.listen(0, "127.0.0.1", resolve));
  const address = server.address(); assert.ok(address && typeof address === "object");
  const warnings: string[] = [];
  const fetchTek = () => { requests.length = warnings.length = 0; return fetchProductDealSource({ source: "tek", generatedAt: now, logger: { info() {}, warn: value => warnings.push(value), error() {} }, timeoutSecs: 5, requestUrl: url => `http://127.0.0.1:${address.port}/?url=${encodeURIComponent(url)}` }); };
  try {
    const deals = await fetchTek();
    assert.deepEqual(deals.map(deal => [deal.id, deal.sourceRank]).sort(), [["13584258", 1], ["5362895", 1]]);
    assert.deepEqual([...requests].sort(), [...TEK_DEAL_ROWS.map((_row, index) => `GET row ${index}`), "POST record", "POST stock", "POST stock"].sort());
    // Tek's rows are Prisjakt's deals: one product, and Tek does not lift it above Prisjakt's own order.
    const prisjakt = { ...base, id: "13584258", name: "Sonos Ace", store: "Soundgarden", price: 2390, sourceRank: 2, productUrl: "https://www.prisjakt.no/product.php?p=13584258" };
    const first = { ...base, id: "1", name: "Ninja Luxe Café Pro ES701EU", sourceRank: 1, productUrl: "https://www.prisjakt.no/product.php?p=1" };
    const ranked = rankProductDeals([prisjakt, first, deals.find(deal => deal.id === "13584258")!], now);
    assert.deepEqual(ranked.map(deal => [deal.key, deal.sources.map(source => source.source)]), [["pj1", ["prisjakt"]], ["pj13584258", ["prisjakt", "tek"]]]);
    assert.ok(isProductDealsCatalog({ version: 1, generatedAt: now, sources: [{ source: "tek", updatedAt: now, count: 2, reused: false }], deals: rankProductDeals(deals, now) }));
    mode = "row-down";
    assert.equal((await fetchTek()).length, 2);
    assert.match(warnings.join(), /liste «Mobiler og nettbrett»/);
    // Without any stock answer the caller reuses its previous offers.
    mode = "stock-down";
    await assert.rejects(fetchTek(), /tek deals: 17 listing pages/);
    assert.match(warnings.join(), /lager «Dagens gode kjøp».*403/);
    mode = "challenge";
    await assert.rejects(fetchTek(), /tek deals: 0 listing pages/);
  } finally { server.closeAllConnections(); await new Promise<void>(resolve => server.close(() => resolve())); }
});

test("an implausible all-time low (949 kr for a 4 990 kr monitor) is dropped, a plausible one kept", () => {
  const deal = { ...base, price: 4990, lowestPriceEver: 949, historyRange: "all" as const, historyScope: "product" as const };
  const ranked = rankProductDeals([deal], now);
  assert.equal(ranked[0]?.lowestPriceEver, undefined);
  assert.equal(rankProductDeals([{ ...deal, lowestPriceEver: 3990 }], now)[0]?.lowestPriceEver, 3990);
});
