import assert from "node:assert/strict";
import { createServer } from "node:http";
import { test } from "node:test";
import { fetchRabatta, readRabattaShop, readRabattaShopList } from "../src/backend/providers/rabatta.js";
import { isCashbackOffer } from "../src/shared/cashback.js";
import { formatRewardLabel } from "../src/shared/reward-calculation.js";
import { PROVIDER_COLORS, PROVIDER_NAMES, PROVIDER_TIPS } from "../src/shared/provider-data.js";

type Shop = { id: number; domain: string; heading: string; codes?: string[]; points?: boolean; identifiers?: string[]; status?: number; body?: string };

// Shaped like the live pages from December 2026: serialized data with a $R table, never run.
const shops: Shop[] = [
  { id: 1413, domain: "fjellsport.no", heading: "Fjellsport-rabattkode 2026", codes: ["geit15", "Hei20", "GEIT15", "unique", "A B C"] },
  { id: 2020, domain: "jackjones.com", heading: "Jack &amp; Jones rabattkode 2026: Automatisk testet", points: true },
  { id: 7433, domain: "nelly.com", heading: "Nelly rabattkode 2026", codes: ["VIP}10"], points: true, identifiers: ["/no"] },
  { id: 4851, domain: "zara.com", heading: "Zara rabattkode 2026" },
];
const bool = (value: boolean | undefined): string => value ? "!0" : "!1";
const list = (rows: Shop[]): string => `<h1>Butikker</h1><script>x={shops:$R[23]=[${rows.map((shop, index) =>
  `$R[${index + 30}]={id:${shop.id},domain:"${shop.domain}",identifiers:$R[25]=[],estimatedSaving:$R[26]={month:$R[27]={saving:9.4,userCount:40}},couponCount:${shop.codes?.length ?? 0},pointsAvailable:${bool(shop.points)},categories:$R[28]=[290],logoUrl:"https://r2.rabatta.app/webshop-logo/${shop.id}.png"}`).join(",")}]}</script>`;
const page = (shop: Shop, canonicalId = shop.id, linkId = shop.id): string => shop.body ?? `<html><head>
  <link rel="canonical" href="https://rabatta.app/no/shops/${canonicalId}"/></head><body><h1>${shop.heading}</h1>
  <a href="https://r.rabatta.app/webshop/v1?webshopId=${linkId}&amp;surface=website">Gå til nettbutikken</a>
  <script>x={l:$R[22]={domain:"${shop.domain}",identifiers:$R[23]=[${(shop.identifiers ?? []).map((value) => `"${value}"`).join(",")}],coupons:$R[25]=[${(shop.codes ?? []).map((code, index) =>
    `$R[${index + 40}]={id:${index + 1},code:"${code}",saving:${code === "Hei20" ? "20" : "null"}}`).join(",")}],pointsAvailable:${bool(shop.points)},estimatedSaving:null}}</script></body></html>`;

const logger = { info: () => undefined, warn: () => undefined, error: () => undefined };
const input = { generatedAt: "2026-12-31T12:00:00.000Z", logger };

async function withSite<T>(rows: Shop[], run: (startUrl: string, asked: string[]) => Promise<T>, listBody = list(rows)): Promise<T> {
  const asked: string[] = [];
  const server = createServer((request, response) => {
    asked.push(request.url ?? "");
    const shop = rows.find(({ id }) => request.url === `/no/shops/${id}`);
    response.writeHead(shop?.status ?? 200, { "Content-Type": "text/html; charset=utf-8" });
    response.end(shop ? page(shop) : listBody);
  });
  await new Promise<void>((resolve) => server.listen(0, "127.0.0.1", resolve));
  const address = server.address();
  assert.ok(address && typeof address === "object");
  try { return await run(`http://127.0.0.1:${address.port}/no/shops`, asked); }
  finally { server.closeAllConnections(); await new Promise<void>((resolve) => server.close(() => resolve())); }
}

test("Rabatta: codes and points come from the open pages, and shops without either are not opened", async () => {
  await withSite(shops, async (startUrl, asked) => {
    const offers = await fetchRabatta({ ...input, startUrl });
    assert.ok(offers.every(isCashbackOffer));
    assert.deepEqual(offers.map((offer) => [offer.provider, offer.merchantName, offer.reward, offer.discountCode, offer.activationUrl]), [
      ["rabattkode", "Fjellsport", "Rabattkode", "GEIT15", "https://fjellsport.no"],
      ["rabattkode", "Fjellsport", "20 %", "Hei20", "https://fjellsport.no"],
      ["rabattkode", "Nelly", "Rabattkode", "VIP}10", "https://nelly.com/no"],
      ["rabatta", "Jack & Jones", "Poeng", undefined, "https://rabatta.app/no/shops/2020"],
      ["rabatta", "Nelly", "Poeng", undefined, "https://rabatta.app/no/shops/7433"],
    ]);
    assert.deepEqual(asked, ["/no/shops", "/no/shops/1413", "/no/shops/2020", "/no/shops/7433"]);
  });
});

test("Rabatta: points never get an amount, and the tooltip says what is unknown", async () => {
  await withSite(shops, async (startUrl) => {
    const offer = (await fetchRabatta({ ...input, startUrl, shops: ["jackjones"] }))[0]!;
    assert.equal(formatRewardLabel(offer.reward, offer.provider), "Poeng");
    assert.match(offer.terms, /ikke åpent hvor mange poeng[\s\S]*ikke byttes i penger[\s\S]*24 måneder/);
    assert.ok(PROVIDER_NAMES.rabatta && PROVIDER_COLORS.rabatta && PROVIDER_TIPS.rabatta);
  });
});

test("Rabatta: a test run can pick shops by id or domain, and an unknown one is an error", async () => {
  await withSite(shops, async (startUrl, asked) => {
    await fetchRabatta({ ...input, startUrl, shops: ["1413", "nelly.com"] });
    assert.deepEqual(asked, ["/no/shops", "/no/shops/1413", "/no/shops/7433"]);
    await assert.rejects(fetchRabatta({ ...input, startUrl, shops: ["finnesikke"] }), /finnesikke/);
  });
});

test("Rabatta: one broken page is left out, but a blocked or changed site is an error and is not hammered", async () => {
  const many: Shop[] = Array.from({ length: 20 }, (_, index) => ({ id: 100 + index, domain: `butikk${index}.no`, heading: `Butikk ${index} rabattkode`, codes: [`KODE${index}`] }));
  await withSite(many.map((shop, index) => index === 3 ? { ...shop, status: 404 } : shop), async (startUrl) => {
    assert.equal((await fetchRabatta({ ...input, startUrl })).length, 19);
  });
  await withSite(many.map((shop) => ({ ...shop, status: 429 })), async (startUrl, asked) => {
    await assert.rejects(fetchRabatta({ ...input, startUrl }), /Rabatta: stopped after 5 failed attempts in a row.*429/);
    assert.ok(asked.length <= 7, `${asked.length} requests`);
  });
  await withSite(many.map((shop) => ({ ...shop, body: "<h1>Ny side</h1>" })), async (startUrl) => {
    await assert.rejects(fetchRabatta({ ...input, startUrl }), /only 0 of 20 shop pages could be read/);
  });
  await withSite([], async (startUrl) => {
    await assert.rejects(fetchRabatta({ ...input, startUrl }), /0 of 0 shops/);
  }, "<h1>Ny side</h1>");
  assert.throws(() => readRabattaShopList(list(many).replaceAll("couponCount", "codes")), /only 0 of 20 shops/);
});

test("Rabatta: a page that does not confirm the shop itself is rejected", () => {
  const shop = shops[1]!;
  assert.equal(readRabattaShop(page(shop), 2020)?.name, "Jack & Jones");
  assert.equal(readRabattaShop(page({ ...shop, heading: "aim&#x27;n rabattkode 2026" }), 2020)?.name, "aim'n");
  assert.equal(readRabattaShop(page({ ...shop, heading: "" }), 2020)?.name, "jackjones.com");
  assert.equal(readRabattaShop(page(shop, 1413), 2020), undefined);
  assert.equal(readRabattaShop(page(shop, 2020, 1413), 2020), undefined);
});
