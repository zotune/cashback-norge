import assert from "node:assert/strict";
import { createServer } from "node:http";
import { test } from "node:test";
import { log, LogLevel } from "crawlee";
import { fetchGratisbursdag } from "../src/backend/providers/gratisbursdag.js";
import { readProviderOverrides } from "../src/backend/provider-overrides.js";
import { buildCashbackIndex, findOffersForHostname, isCashbackIndex, isCashbackOffer } from "../src/shared/cashback.js";
import { buildProviderMeta } from "../src/shared/provider-data.js";
import { calculateCashback, calculateCashbackMaxKr, formatCompactRewardLabel } from "../src/shared/reward-calculation.js";

const generatedAt = "2026-10-19T12:00:00.000Z";
const logger = { info() {}, warn() {}, error() {} };
type Row = Record<string, unknown>;
// The source's current shape (gratisbursdag.no, Dec. 2026): validity and place live in `terms`.
const entry: Row = {
  id: "1", slug: "example", company: "Example", title: "Gratis kaffe", description: "Hent gaven i appen.",
  type: "free_gift", category: "mat-drikke", value: "Gratis kaffe", requirements: ["Kundeklubb", "Registrert fødselsdato"],
  terms: "Gyldighet: 5 dager fra bursdagen. Gjelder: Fysiske butikker. Sjekk alltid vilkårene hos kjeden før du bruker tilbudet.",
  externalUrl: "https://shop.example/", status: "active", titleEn: "Free coffee",
};

// Test rows use short names (brandName, offer, offerType, place, verified); map them to source fields.
function row(overrides: Row): Row {
  const { brandName, offer, offerType, place, verified, ...rest } = overrides;
  return {
    ...entry,
    ...(typeof brandName === "string"
      ? { company: brandName, slug: brandName.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "") }
      : {}),
    ...(offer === undefined ? {} : { title: offer }),
    ...(offerType === undefined ? {} : { type: offerType === "gratis" ? "free_gift" : "discount" }),
    ...(place === undefined ? {} : { terms: `Gyldighet: Bursdagen din. Gjelder: ${String(place)}. Sjekk alltid vilkårene.` }),
    ...(verified === true ? { lastVerified: "2026-08-22" } : {}),
    ...rest,
  };
}

// Writes rows like the minified chunk: backtick strings and an imported logo reference.
const BACKTICK = String.fromCharCode(96);
function literal(rows: Row[]): string {
  const value = (item: unknown): string =>
    Array.isArray(item) ? `[${item.map(value).join(",")}]` : BACKTICK + String(item) + BACKTICK;
  const object = (item: Row) => `{${Object.entries(item).map(([key, v]) => `${key}:${value(v)}`).join(",")},logo:fi.url}`;
  return `[${rows.map(object).join(",")}]`;
}

async function withCatalogue(
  entries: Row[],
  run: (startUrl: string, requests: string[]) => Promise<void>,
  options: { status?: number; script?: string; filename?: string; disconnectOnce?: "page" | "script" | "chunk"; longErrors?: boolean } = {},
) {
  const requests: string[] = [];
  const filename = options.filename ?? "index-new-hash.js";
  let disconnected = false;
  let moduleRequests = 0;
  const server = createServer((request, response) => {
    requests.push(request.url!);
    const kind = request.url === "/" ? "page" : request.url!.includes("offers-") ? "chunk" : "script";
    if (!disconnected && options.disconnectOnce === kind) {
      disconnected = true;
      request.socket.destroy();
      return;
    }
    if (request.url === "/") {
      response.setHeader("Content-Type", "text/html");
      response.end(`<script src="https://unrelated.invalid/analytics.js"></script><script type="module" src="/assets/${filename}"></script>`);
    } else if (request.url === `/assets/${filename}`) {
      moduleRequests++;
      if (options.longErrors && moduleRequests < 3) {
        response.writeHead(503, { "Content-Type": "application/json" });
        response.end(JSON.stringify({ message: `Upstream ${"temporarily unavailable ".repeat(1500)} retry ${moduleRequests}` }));
        return;
      }
      response.writeHead(options.status ?? 200, { "Content-Type": "text/javascript" });
      // If any third-party code is evaluated, the crawler test must fail.
      // Only the same-origin offers chunk is followed, not other origins.
      response.end('throw new Error("must not execute");import{a as b}from"./offers-chunk-hash.js";import{c}from"https://unrelated.invalid/offers-x.js";');
    } else if (request.url === "/assets/offers-chunk-hash.js") {
      response.writeHead(200, { "Content-Type": "text/javascript" });
      response.end(options.script ?? `throw new Error("must not execute");var Si=${literal(entries)};function Ci(e){return Si.find(t=>t.slug===e)}`);
    } else {
      response.writeHead(404).end();
    }
  });
  await new Promise<void>((resolve) => server.listen(0, "127.0.0.1", resolve));
  const address = server.address();
  assert.ok(address && typeof address === "object");
  try {
    await run(`http://127.0.0.1:${address.port}/`, requests);
  } finally {
    server.closeAllConnections();
    await new Promise<void>((resolve, reject) => server.close((error) => error ? reject(error) : resolve()));
  }
}

async function input(startUrl: string) {
  return {
    startUrl, generatedAt, logger,
    overrides: await readProviderOverrides("data/provider-overrides.json"),
    domainLookup: new Map([["example", ["shop.example"]]]),
  };
}

test("discovers the current bundle safely and carries useful birthday terms through the index", async () => {
  await withCatalogue([entry], async (startUrl, requests) => {
    const offers = await fetchGratisbursdag(await input(startUrl));
    const offer = offers[0]!;
    assert.deepEqual(requests, ["/", "/assets/index-new-hash.js", "/assets/offers-chunk-hash.js"]);
    assert.equal(offers.length, 1);
    assert.equal(offer.reward, "0 kr totalsum");
    assert.equal(formatCompactRewardLabel(offer), "Gratis");
    assert.equal(calculateCashback(offer, 1000), "");
    assert.equal(offer.discountCode, undefined);
    for (const detail of [
      "Gratis kaffe", "Hent gaven i appen", "Kundeklubb", "Registrert fødselsdato", "Gyldighet: 5 dager fra bursdagen",
      "Hvor: Fysiske butikker", "oppgir ikke når tilbudet sist ble kontrollert", "ikke cashback",
    ]) {
      assert.ok(offer.terms.includes(detail), detail);
    }
    assert.doesNotMatch(offer.terms, /Sjekk alltid/);
    assert.equal(offer.sourceUrl, "https://gratisbursdag.no/tilbud/example");
    assert.equal(offer.activationUrl, "https://gratisbursdag.no/tilbud/example");
    const index = buildCashbackIndex(offers, generatedAt, {}, buildProviderMeta());
    assert.equal(isCashbackIndex(index), true);
    assert.deepEqual(findOffersForHostname(index, "www.shop.example"), offers);
    assert.deepEqual(index.providers?.gratisbursdag, {
      name: "Gratis bursdag", tip: buildProviderMeta().gratisbursdag!.tip, bg: "#7c3aed", fg: "#ffffff",
    });
  });
});

test("normalizes percentages, vouchers, points and free gifts without using purchase thresholds as rewards", async () => {
  const rows = [
    row({ brandName: "Boots Apotek", offerType: "rabatt", offer: "30% rabatt på kjøp over 300 kr", value: "30% rabatt", description: "Gjelder ordinære varer, ikke legemidler.", verified: true }),
    row({ id: "2", brandName: "Mester Grønn", offer: "Kupong", value: "Kupong", description: "Få kupong på 50kr på bursdagen." }),
    row({ id: "3", brandName: "XXL", offerType: "rabatt", offer: "1000 poeng (30 kr)", value: "1000 poeng (30 kr)" }),
    row({ id: "4", brandName: "Blivakker", offerType: "rabatt", offer: "10% rabatt ved kjøp over 799 kr", value: "10% rabatt", description: "Personlig kode. Gyldig i fire dager. Gjelder ikke salgsvarer." }),
    row({ id: "5", brandName: "Sabrura", offerType: "rabatt", offer: "2 for 1 på buffet", value: "2 for 1" }),
    row({ id: "6", brandName: "Ringo", offerType: "rabatt", offer: "20% rabatt på en valgfri leke", value: "20% rabatt" }),
  ];
  await withCatalogue(rows, async (startUrl) => {
    const offers = await fetchGratisbursdag(await input(startUrl));
    const get = (name: string) => offers.find((offer) => offer.merchantName === name)!;
    assert.equal(get("Boots Apotek").reward, "30 %");
    assert.equal(calculateCashback(get("Boots Apotek"), 299), "");
    assert.equal(calculateCashback(get("Boots Apotek"), 300), "");
    assert.equal(calculateCashbackMaxKr(get("Boots Apotek"), 300), 0);
    assert.equal(calculateCashback(get("Boots Apotek"), 1000), "300 kr");
    assert.equal(calculateCashbackMaxKr(get("Boots Apotek"), 1000), 300);
    assert.match(get("Boots Apotek").terms, /Sist kontrollert av gratisbursdag\.no: 22\.08\.2026\./);
    assert.equal(get("Mester Grønn").reward, "50 kr");
    assert.equal(get("XXL").reward, "30 kr");
    assert.equal(get("Blivakker").reward, "10 %");
    assert.equal(calculateCashback(get("Blivakker"), 799), "");
    assert.equal(calculateCashback(get("Blivakker"), 1000), "100 kr");
    assert.match(get("Blivakker").terms, /Gjelder ikke salgsvarer/);
    assert.equal(get("Sabrura").reward, "2 for 1");
    assert.equal(calculateCashback(get("Sabrura"), 1000), "");
    assert.equal(get("Ringo").reward, "20 %");
    assert.equal(calculateCashback(get("Ringo"), 1000), "");
    assert.equal(calculateCashbackMaxKr(get("Ringo"), 1000), 0);
    assert.equal(get("Blivakker").discountCode, undefined);
    assert.ok(offers.every(isCashbackOffer));
  });
});

test("item gifts labelled rabatt stay free, unvalued vouchers stay discounts, and rows naming another store are skipped", async () => {
  const warnings: string[] = [];
  const rows = [
    row({ brandName: "Meny", offerType: "rabatt", offer: "Is", value: "Is", description: "Er du MENY MER-kunde, får du valgfri is på bursdagen din.", place: "Alle Meny-butikker" }),
    row({ id: "2", brandName: "Carlings", offerType: "rabatt", offer: "Verdikupong", value: "Verdikupong", description: "Kundeklubb - få verdikupong på bursdagen din." }),
    row({ id: "3", brandName: "Gnist", offer: "Siderett eller dessert", value: "Siderett eller dessert", description: "En valgfri premium glid eller rens 50ml", place: "Alle Glid-butikker" }),
    row({ id: "4", brandName: "DNA", offerType: "rabatt", offer: "Verdikupong 100 kr", value: "100 kr", place: "Alle Eurosko/DNA/Shoeday-butikker" }),
    row({ id: "5", brandName: "McDonalds", offer: "Softis", value: "Softis", place: "Alle McDonald's-restauranter" }),
    row({ id: "6", brandName: "Ukjent", offerType: "rabatt", offer: "Overraskelse", value: "Overraskelse", description: "Se e-posten din." }),
  ];
  await withCatalogue(rows, async (startUrl) => {
    const offers = await fetchGratisbursdag({ ...await input(startUrl), logger: { ...logger, warn: (message: string) => { warnings.push(message); } } });
    const get = (name: string) => offers.find((offer) => offer.merchantName === name);
    assert.equal(get("Meny")?.reward, "0 kr totalsum");
    assert.equal(get("Meny")?.rewardCalculation, undefined, "a free gift has no purchase rules");
    assert.equal(formatCompactRewardLabel(get("Meny")!), "Gratis");
    assert.equal(get("Carlings")?.reward, "Rabatt");
    assert.equal(calculateCashback(get("Carlings")!, 1000), "");
    assert.equal(get("Ukjent")?.reward, "Rabatt", "an unexplained rabatt row is not presented as free");
    assert.equal(get("Gnist"), undefined);
    assert.ok(warnings.some((message) => /Gnist.*Alle Glid-butikker/.test(message)));
    assert.equal(get("DNA")?.reward, "100 kr");
    assert.equal(get("McDonalds")?.reward, "0 kr totalsum");
    assert.ok(offers.every(isCashbackOffer));
  });
});

test("explicit domains beat ambiguous cross-provider matches and unknown shops stay visible on the site", async () => {
  await withCatalogue([row({ brandName: "Talkmore" }), row({ id: "2", brandName: "Unknown shop" })], async (startUrl) => {
    const options = await input(startUrl);
    options.domainLookup.set("talkmore", ["cartrawler.com", "talkmore.no"]);
    const offers = await fetchGratisbursdag(options);
    const talkmore = offers.find((offer) => offer.merchantName === "Talkmore")!;
    assert.deepEqual(talkmore.domains, ["talkmore.no"]);
    assert.deepEqual(offers.find((offer) => offer.merchantName === "Unknown shop")!.domains, []);
    assert.equal(findOffersForHostname(buildCashbackIndex(offers, generatedAt), "cartrawler.com").length, 0);
  });
});

test("HTTP errors, changed schemas and missing catalogues fail for the bounded provider fallback", async () => {
  for (const options of [
    { status: 503 },
    { script: "const changed = [];" },
    // Missing fields, an unsafe slug, a placeholder or a call are a schema change, never partial data.
    { script: `var Si=${literal([{ id: "1", slug: "broken", company: "Broken" }])};` },
    { script: `var Si=${literal([{ ...entry, slug: "../admin" }])};` },
    { script: `var Si=${literal([entry]).replace("Gratis kaffe", "${price}")};` },
    { script: `var Si=${literal([entry]).replace("logo:fi.url", "logo:load()")};` },
  ]) {
    await withCatalogue([entry], async (startUrl) => {
      await assert.rejects(fetchGratisbursdag(await input(startUrl)), /Gratis Bursdag:/);
    }, options);
  }
});

test("rows gratisbursdag.no hides are left out, and the source verification date is shown", async () => {
  const rows = [
    row({ brandName: "Listed", status: "requires_membership", verified: true }),
    row({ brandName: "Signup", status: "requires_signup" }),
    row({ brandName: "Expired", status: "expired" }),
  ];
  await withCatalogue(rows, async (startUrl) => {
    const offers = await fetchGratisbursdag(await input(startUrl));
    assert.deepEqual(offers.map((offer) => offer.merchantName), ["Listed", "Signup"]);
    assert.match(offers[0]!.terms, /Sist kontrollert av gratisbursdag\.no: 22\.08\.2026\./);
  });
});

test("Crawlee retries a dropped page or JavaScript connection instead of losing all birthday offers", async () => {
  for (const disconnectOnce of ["page", "script", "chunk"] as const) {
    await withCatalogue([entry], async (startUrl, requests) => {
      const offers = await fetchGratisbursdag(await input(startUrl));
      assert.equal(offers.length, 1);
      assert.equal(offers[0]!.merchantName, "Example");
      const retriedUrl = { page: "/", script: "/assets/index-new-hash.js", chunk: "/assets/offers-chunk-hash.js" }[disconnectOnce];
      assert.equal(requests.filter((url) => url === retriedUrl).length, 2);
    }, { disconnectOnce });
  }
});

test("long upstream errors do not break Crawlee's error tracking before a successful retry", async (t) => {
  const previousLevel = log.getLevel();
  log.setLevel(LogLevel.OFF);
  t.after(() => log.setLevel(previousLevel));
  await withCatalogue([entry], async (startUrl, requests) => {
    const offers = await fetchGratisbursdag(await input(startUrl));
    assert.equal(offers.length, 1);
    assert.equal(requests.filter((url) => url.endsWith("index-new-hash.js")).length, 3);
  }, { longErrors: true });
});

test("new calculation rules validate persisted indexes and leave existing reward calculations intact", () => {
  const offer = {
    provider: "example", merchantName: "Example", domains: ["shop.example"], reward: "20 %",
    terms: "", sourceUrl: "https://shop.example", activationUrl: "https://shop.example", updatedAt: generatedAt,
  };
  assert.equal(calculateCashback(offer, 1000), "200 kr");
  assert.equal(calculateCashbackMaxKr(offer, 1000), 200);
  assert.equal(calculateCashback({ ...offer, rewardCalculation: { minimumPurchaseNok: 1000 } }, 1000), "200 kr");
  assert.equal(isCashbackOffer({ ...offer, rewardCalculation: { minimumPurchaseNok: -1 } }), false);
  assert.equal(isCashbackOffer({ ...offer, rewardCalculation: { singleItemOnly: "true" } }), false);
});
