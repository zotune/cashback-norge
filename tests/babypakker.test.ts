import assert from "node:assert/strict";
import { createServer } from "node:http";
import { test } from "node:test";
import { fetchBabypakker, readBabyGifts } from "../src/backend/providers/babypakker.js";
import type { FreeOffersInput } from "../src/backend/providers/free-offers.js";
import { readProviderOverrides } from "../src/backend/provider-overrides.js";
import { isCashbackOffer } from "../src/shared/cashback.js";
import { matchesOfferQuickFilter } from "../src/shared/offer-filters.js";

const logger = { info() {}, warn() {}, error() {} };
const input: FreeOffersInput = {
  generatedAt: "2026-12-29T12:00:00.000Z", logger, domainLookup: new Map(),
  overrides: await readProviderOverrides("data/provider-overrides.json"),
};
type Card = { slug: string; shop: string; title: string; facts: string[]; condition?: string; lead?: string; terms?: string; ended?: boolean; status?: number };
const card = ({ slug, shop, title, facts, condition }: Card): string => `<article class="product-card"><span class="product-card__tag">Babypakke</span>
  <span class="product-card__company">${shop}</span><h2 class="product-card__title"><a href="/babypakker/${slug}" class="product-card__link">${title}</a></h2>
  <p class="product-card__desc">Kort om gaven.</p>${condition ? `<p class="product-card__condition"><svg></svg> ${condition} </p>` : ""}
  <ul class="product-card__facts">${facts.map((fact) => `<li><svg></svg>${fact}</li>`).join("")}</ul>
  <a href="/link/${slug}?src=card" class="product-card__cta">Se babypakken</a></article>`;
const page = ({ title, lead = "", terms = "", ended }: Card): string => `<script type="application/ld+json">{"@type":"Article",
  "dateModified": "2026-12-14T15:41:08+01:00"}</script><div class="product-page${ended ? " product-page--ended" : ""}"><h1 class="product-page__title">${title}</h1>
  <p class="product-page__lead">${lead}</p><p class="product-page__terms-short">${terms}</p></div>`;

const cards: Card[] = [
  { slug: "kiwi", shop: "KIWI", title: "Babypakke fra KIWI", facts: ["Gratis"], lead: "Du må være KIWI PLUSS-kunde." },
  { slug: "bamse", shop: "Barnas Bokverden", title: "Babypakke med bamse", facts: ["Gratis", "Frakt 179&nbsp;kr", "Verdi 1 245 kr"], condition: "Krever medlemskap", terms: "12 måneders bindingstid. Hovedboken sendes ca. 21 ganger i året om du ikke avbestiller." },
  { slug: "botte", shop: "Barnas Hus", title: "Bleiebøtte", facts: ["0&nbsp;kr"], condition: "Krever kjøp" },
  { slug: "leselove", shop: "Leseløveklubben", title: "Velkomstpakke", facts: ["0&nbsp;kr", "Frakt 79&nbsp;kr"], condition: "Starter et abonnement", terms: "Deretter en bokpakke for 308 kr i måneden. Kjøpeplikt på 1 bokpakke." },
  { slug: "navnelapper", shop: "Ikast Etikett", title: "Babypakke med navnelapper", facts: ["Gratis", "Frakt 59&nbsp;kr"], terms: "Ikke noe abonnement. Ingen kjøpeplikt." },
  { slug: "ukjent", shop: "Ukjent Butikk", title: "Smekke", facts: ["Gratis"] },
  { slug: "rabatt", shop: "Jollyroom", title: "150 kr rabatt", facts: [] },
];

async function withSite<T>(rows: Card[], run: (startUrl: string, asked: string[]) => Promise<T>): Promise<T> {
  const asked: string[] = [];
  const server = createServer((request, response) => {
    asked.push(request.url!);
    const row = rows.find(({ slug }) => request.url === `/babypakker/${slug}`);
    response.writeHead(row?.status ?? 200, { "Content-Type": "text/html; charset=utf-8" });
    response.end(row ? page(row) : `<h1>Gratis babypakker</h1>${rows.map(card).join("")}`);
  });
  await new Promise<void>((resolve) => server.listen(0, "127.0.0.1", resolve));
  const address = server.address();
  assert.ok(address && typeof address === "object");
  try { return await run(`http://127.0.0.1:${address.port}/babypakker`, asked); }
  finally { server.closeAllConnections(); await new Promise<void>((resolve) => server.close(() => resolve())); }
}

test("Babypakker: only gifts without postage, purchase or subscription are free, and lock-in is shown", async () => {
  await withSite(cards, async (startUrl, asked) => {
    const offers = await fetchBabypakker({ ...input, startUrl });
    assert.ok(offers.every(isCashbackOffer));
    const rows = Object.fromEntries(offers.map((offer) => [offer.merchantName, offer]));
    assert.deepEqual(Object.fromEntries(offers.map((offer) => [offer.merchantName, [offer.promotion?.label, offer.reward, offer.domains[0]]])), {
      "KIWI": ["Gratis", "0 kr totalsum", "kiwi.no"],
      "Barnas Bokverden": ["179 kr i porto", "Gave", "barnasbokverden.no"],
      "Barnas Hus": ["Betinget tilbud", "Gave", "barnashus.no"],
      "Leseløveklubben": ["Betinget tilbud", "Gave", "barnasbokverden.no"],
      "Ikast Etikett": ["59 kr i porto", "Gave", "ikastetikett.no"],
      "Ukjent Butikk": ["Gratis", "0 kr totalsum", undefined],
    });
    assert.deepEqual(offers.filter((offer) => matchesOfferQuickFilter(offer, "gratis")).map((offer) => offer.merchantName).sort(), ["KIWI", "Ukjent Butikk"]);
    assert.match(rows["Barnas Bokverden"]!.terms, /Krever medlemskap\.\nVilkår: 12 måneders bindingstid[\s\S]*Frakt: 179 kr\nOppgitt verdi: 1 245 kr\nSist oppdatert hos kilden: 14\.12\.2026/);
    assert.match(rows["Leseløveklubben"]!.terms, /308 kr i måneden[\s\S]*Frakt: 79 kr/);
    // The gift's page, never the affiliate link that robots.txt closes.
    assert.ok(offers.every((offer) => /\/babypakker\/[a-z]+$/.test(offer.activationUrl)));
    assert.ok(asked.every((url) => !url.startsWith("/link/")));
  });
});

test("Babypakker: ended gifts and gifts whose conditions cannot be read are left out; a changed page is an error", async () => {
  const rows = cards.map((row) => row.slug === "kiwi" ? { ...row, ended: true } : row.slug === "bamse" ? { ...row, status: 404 } : row);
  await withSite(rows, async (startUrl) => {
    const shops = (await fetchBabypakker({ ...input, startUrl })).map((offer) => offer.merchantName);
    assert.ok(!shops.includes("KIWI") && !shops.includes("Barnas Bokverden") && shops.includes("Barnas Hus"));
  });
  await withSite(cards.map((row) => ({ ...row, status: 404 })), async (startUrl) => {
    await assert.rejects(fetchBabypakker({ ...input, startUrl }), /Babypakker: .*failed after retries/);
  });
  assert.throws(() => readBabyGifts("<h1>Ny side</h1>", "https://babypakker.no/babypakker"), /0 of 0 cards/);
  assert.throws(() => readBabyGifts(cards.map((row) => card({ ...row, facts: [] })).join(""), "https://babypakker.no/babypakker"), /0 of 7 cards/);
});
