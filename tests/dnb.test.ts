import assert from "node:assert/strict";
import { createServer } from "node:http";
import { test } from "node:test";
import { fetchDnb, fetchDnbSats, fetchDnbSupertilbud } from "../src/backend/providers/dnb.js";

const generatedAt = "2026-10-08T12:00:00.000Z";
const logger = { info() {}, warn() {}, error() {} };
const card = {
  title: "Example shop",
  offer: "10%",
  description: "Selected products.",
  hidden: false,
  url: { href: "https://www.example.no/shop", path: "www.example.no/shop" },
};
const codeSection = (code: string) => ({
  priceContent: { title: "Benytt rabattkode:", price: code },
});

// Match DNB's public Next.js transport without depending on its HTML layout.
function flightPage(sections: unknown[]): string {
  return flightRecord(["$", "$L4a", null, {
    children: ["$", "main", null, { pageData: { content: { sections } } }],
  }]);
}

// Since 2026-11: the page component gets its sections as props, each with DNB's
// own component id, beside unresolved child references.
const dnbSection = (id: string, section: Record<string, unknown>) => ({ ...section, _meta: { id: `@dnb-openpages/${id}/v1` } });
function propsFlightPage(sections: unknown[]): string {
  return flightRecord(["$", "$L4a", null, {
    children: ["$", "main", null, { children: [["$", "$L85", null, { sections, children: ["$L86", "$L87"] }]] }],
  }]);
}

function flightRecord(element: unknown): string {
  const record = `48:${JSON.stringify(element)}\n`;
  const split = Math.floor(record.length / 2);
  return `<html><body><script>self.__next_f.push([0])</script>
    <script>self.__next_f.push(${JSON.stringify([1, "1:I[123,[],\"default\"]\n" + record.slice(0, split)])})</script>
    <script nonce="example">self.__next_f.push(${JSON.stringify([1, record.slice(split)])});</script>
    <script>throw new Error("third-party scripts must not execute")</script></body></html>`;
}

async function withPage(
  body: string,
  run: (url: string) => Promise<void>,
  status = 200,
): Promise<void> {
  const server = createServer((_request, response) => {
    response.writeHead(status, { "Content-Type": body.startsWith("{") ? "application/json" : "text/html" });
    response.end(body);
  });
  await new Promise<void>((resolve) => server.listen(0, "127.0.0.1", resolve));
  const address = server.address();
  assert.ok(address && typeof address === "object");
  try {
    await run(`http://127.0.0.1:${address.port}/offers`);
  } finally {
    server.closeAllConnections();
    await new Promise<void>((resolve, reject) => server.close((error) => error ? reject(error) : resolve()));
  }
}

test("regular discounts decode split Flight records and use the current page code", async () => {
  const sections = [codeSection("DNB5437"), { cardDiscountsItems: [
    card,
    { ...card, title: "Hidden", hidden: true },
    { ...card, title: "No discount", offer: "0" },
    { ...card, title: "No URL", url: { href: "", path: "" } },
  ] }];
  await withPage(flightPage(sections), async (pageDataUrl) => {
    const offers = await fetchDnb({ pageDataUrl, generatedAt, logger });
    assert.equal(offers.length, 1);
    assert.deepEqual(offers[0], {
      provider: "dnb",
      merchantName: "Example shop",
      domains: ["example.no"],
      reward: "10 %",
      sourceUrl: "https://www.dnb.no/kundeprogram/fordeler/faste-rabatter",
      activationUrl: "https://www.dnb.no/kundeprogram/fordeler/faste-rabatter",
      terms: "Selected products.\nRabattkode: DNB5437. Betal med DNB-kort.",
      discountCode: "DNB5437",
      updatedAt: generatedAt,
    });
  });
});

test("a rotated code is picked up without a code change", async () => {
  await withPage(flightPage([codeSection("DNB9999"), { cardDiscountsItems: [card] }]), async (pageDataUrl) => {
    const [offer] = await fetchDnb({ pageDataUrl, generatedAt, logger });
    assert.equal(offer?.discountCode, "DNB9999");
    assert.match(offer!.terms, /DNB9999/);
    assert.doesNotMatch(offer!.terms, /DNB4935|DNB5437/);
  });
});

test("the current props format is read, and only DNB's own section list is accepted", async () => {
  const sections = [
    dnbSection("page-title", { title: "Faste rabatter" }),
    dnbSection("text", { priceContent: { title: "Benytt rabattkode:", price: "DNB4456" } }),
    dnbSection("card-discounts", { filterLabel: "Faste rabatter", cardDiscountsItems: [card, { ...card, title: "Hidden", hidden: true }] }),
  ];
  await withPage(propsFlightPage(sections), async (pageDataUrl) => {
    const offers = await fetchDnb({ pageDataUrl, generatedAt, logger });
    assert.deepEqual(offers.map((offer) => [offer.merchantName, offer.discountCode]), [["Example shop", "DNB4456"]]);
  });
  await withPage(propsFlightPage([
    dnbSection("page-title", { title: "SATS" }),
    dnbSection("selling-point-cards", { items: [{ description: "Premium gir 30 % rabatt." }] }),
  ]), async (pageDataUrl) => {
    assert.equal((await fetchDnbSats({ pageDataUrl, generatedAt, logger }))[0]?.reward, "30 %");
  });
  // A month without a super-offer component is still a valid empty result.
  await withPage(propsFlightPage([dnbSection("page-title", { title: "Månedens tilbud" })]), async (pageDataUrl) => {
    assert.deepEqual(await fetchDnbSupertilbud({ pageDataUrl, generatedAt, logger }), []);
  });
  // Another component's "sections" (without DNB section ids) is not page content.
  await withPage(propsFlightPage([codeSection("DNB4456"), { cardDiscountsItems: [card] }]), async (pageDataUrl) => {
    await assert.rejects(fetchDnb({ pageDataUrl, generatedAt, logger }), /structured page content not found/);
  });
});

test("explicit legacy JSON URLs remain supported", async () => {
  const content = JSON.stringify({ sections: [codeSection("DNB5437"), { cardDiscountsItems: [card] }] });
  const body = JSON.stringify({ result: { data: { aemPage: { data: { content } } } } });
  await withPage(body, async (pageDataUrl) => {
    const offers = await fetchDnb({ pageDataUrl, generatedAt, logger });
    assert.equal(offers.length, 1);
    assert.equal(offers[0]?.discountCode, "DNB5437");
  });
});

test("active Supertilbud preserve each shop's reward, code and terms", async () => {
  const sections = [{
    title: "Supertilbud torsdag 8. – lørdag 10. oktober.",
    superOfferItems: [
      { ...card, offer: "25", description: [{ type: "paragraph", children: [{ text: "Selected products." }] }],
        disclaimer: [{ type: "paragraph", children: [{ text: "Rabattkode: SHOP25. Kun i nettbutikk." }] }] },
      { ...card, title: "Shop without code", offer: "20%", description: [], disclaimer: [] },
    ],
  }];
  await withPage(flightPage(sections), async (pageDataUrl) => {
    const offers = await fetchDnbSupertilbud({ pageDataUrl, generatedAt, logger });
    assert.equal(offers.length, 2);
    assert.equal(offers[0]?.reward, "25 %");
    assert.equal(offers[0]?.discountCode, "SHOP25");
    assert.match(offers[0]!.terms, /8\. – lørdag 10\. oktober/);
    assert.match(offers[0]!.terms, /Kun i nettbutikk/);
    assert.equal(offers[1]?.reward, "20%");
    assert.equal(offers[1]?.discountCode, undefined);
    assert.doesNotMatch(offers[1]!.terms, /Rabattkode|DNBSUPER75/);
    assert.equal(offers[0]?.sourceUrl, "https://www.dnb.no/kundeprogram/fordeler/supertilbud/manedens-tilbud");
  });
});

test("a month without Supertilbud is a valid empty result", async () => {
  await withPage(flightPage([{ title: "Månedens tilbud", description: "Akkurat nå er det ikke noe Supertilbud." }]), async (pageDataUrl) => {
    assert.deepEqual(await fetchDnbSupertilbud({ pageDataUrl, generatedAt, logger }), []);
  });
});

test("the separate SATS benefit includes SAGA eligibility and binding terms without a general DNB code", async () => {
  const sections = [{ content: [{ children: [{ text: "SATS Premium gir deg 20 % rabatt." }] }] }, {
    list: [{ content: [{ children: [{ text: "Nye medlemmer må velge 12 måneders bindingstid." }] }] }],
  }];
  await withPage(flightPage(sections), async (pageDataUrl) => {
    const [offer] = await fetchDnbSats({ pageDataUrl, generatedAt, logger });
    assert.equal(offer?.reward, "20 %");
    assert.deepEqual(offer?.domains, ["sats.no"]);
    assert.equal(offer?.discountCode, undefined);
    assert.equal(offer?.sourceUrl, "https://www.dnb.no/kundeprogram/fordeler/sats");
    assert.match(offer!.terms, /SAGA eller Private Banking/);
    assert.match(offer!.terms, /Premium/);
    assert.match(offer!.terms, /12 måneders bindingstid/);
    assert.doesNotMatch(offer!.terms, /DNB5437/);
  });
});

test("SATS rate changes are fetched, and a missing rate is reported", async () => {
  await withPage(flightPage([{ description: "Premium gir 25 % rabatt." }]), async (pageDataUrl) => {
    assert.equal((await fetchDnbSats({ pageDataUrl, generatedAt, logger }))[0]?.reward, "25 %");
  });
  await withPage(flightPage([{ description: "Ingen rabatt oppgitt." }]), async (pageDataUrl) => {
    await assert.rejects(fetchDnbSats({ pageDataUrl, generatedAt, logger }), /current discount rate not found/);
  });
});

test("a 404 or changed payload fails clearly instead of publishing fabricated offers", async () => {
  await withPage("Not found", async (pageDataUrl) => {
    await assert.rejects(fetchDnb({ pageDataUrl, generatedAt, logger }), /returned 404/);
  }, 404);
  await withPage("<html>Unrecognized page</html>", async (pageDataUrl) => {
    await assert.rejects(fetchDnbSupertilbud({ pageDataUrl, generatedAt, logger }), /structured page content not found/);
  });
  await withPage(flightPage([{ cardDiscountsItems: [card] }]), async (pageDataUrl) => {
    await assert.rejects(fetchDnb({ pageDataUrl, generatedAt, logger }), /no current discount code/);
  });
});

// dnb.no 2026-12-29: an icon is sent as a text row, which has no newline after it, so
// the page's own row starts in the middle of a line. Lengths count UTF-8 bytes.
test("DNB: the page data is found when a text row stands directly before it", async () => {
  const icon = "<svg>æøå</svg>";
  const row = `7d:${JSON.stringify(["$", "$L75", null, { sections: [
    dnbSection("price-component", codeSection("DNB1234")),
    dnbSection("card-discounts", { cardDiscountsItems: [{ ...card, title: "Example shop ", url: { href: "https://www.example.no./", path: "" } }] }),
  ] }])}\n`;
  const flight = `7c:T${Buffer.byteLength(icon).toString(16)},${icon}${row}`;
  await withPage(`<script>self.__next_f.push(${JSON.stringify([1, flight])})</script>`, async (pageDataUrl) => {
    const offers = await fetchDnb({ pageDataUrl, generatedAt, logger });
    assert.deepEqual(offers.map(({ merchantName, domains, reward }) => [merchantName, domains, reward]), [["Example shop", ["example.no"], "10 %"]]);
  });
});
