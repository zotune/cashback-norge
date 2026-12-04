import assert from "node:assert/strict";
import { createServer, type ServerResponse } from "node:http";
import { test } from "node:test";
import { crawlVebl, extractDiscountCodes, extractVeblReward } from "../src/backend/providers/vebl.js";
import type { ProviderOverrides } from "../src/backend/provider-overrides.js";

test("Vebl: a lowest-price guarantee with a free inspection is a member price, not a free product", () => {
  // Former BOB text for Fasadeprodukter (2026-11-12)
  assert.equal(
    extractVeblReward("Fasadeprodukter\nSom BOB-medlem er du alltid garantert laveste pris på innvendig og utvendig solskjerming, gardinlengder, garasjeporter, pergola og tilbehør hos Fasadeprodukter. Du får også gratis befaring."),
    "Medlemspris",
  );
});

test("Vebl: free entry stays free, two-for-one stays a two-for-one and percentages win", () => {
  assert.equal(
    extractVeblReward("Vebl-medlemmer får gratis inngang på Førde Volleyballs hjemmekamper."),
    "0 kr totalsum",
  );
  assert.equal(
    extractVeblReward("Få to billetter til prisen av én på Førde ILs hjemmekamper i Hafstadparken."),
    "2 for 1",
  );
  assert.equal(extractVeblReward("To for én i badeland\nTo for én på bowling"), "2 for 1");
  assert.equal(
    extractVeblReward("Få 30 minutters gratis vurdering og 15 prosent rabatt på advokathjelp hos Kyrre."),
    "15 %",
  );
});

test("Vebl: every line of the benefit list counts, also without the word rabatt", () => {
  // vebl.no/medlemsfordeler/bohus (2026-12-02)
  const bohus = "Du får 15 prosent på alle ordinære varer.\nDu får 5 prosent ekstra rabatt på interiør og 2,5 prosent ekstra rabatt på møbler (gjelder kampanje-, tilbuds- og bestillingsvarer).";
  assert.equal(extractVeblReward(bohus, { benefitList: true }), "2,5-15 %");
  // Free text only counts clauses about the discount.
  assert.equal(extractVeblReward(bohus), "2,5-5 %");
});

test("Vebl: a member price without an amount is a member price, and a monthly fee is not a discount", () => {
  // vebl.no/medlemsfordeler/fjordkraft (2026-12-02)
  assert.equal(
    extractVeblReward("Spotpris time for time, med et fastbeløp på 39 kroner per måned og et påslag på 4,49 øre per kWh.\nIngen bindingstid eller bruddgebyr.", { benefitList: true }),
    "",
  );
  assert.equal(extractVeblReward("Som Vebl-medlem får du medlemspris på strømavtale hos Fjordkraft."), "Medlemspris");
});

test("Vebl: codes are read from badges and quoted text", () => {
  assert.deepEqual(extractDiscountCodes("Bruk rabattkoden: VEBL526").map((code) => code.code), ["VEBL526"]);
  assert.deepEqual(
    extractDiscountCodes("20 prosent rabatt på ordinære forestillinger med koden \"Vebl20\"").map((code) => code.code),
    ["Vebl20"],
  );
});

const silentLogger = { info() {}, warn() {}, error() {} };
const overrides = { vebl: { flipzone: ["flipzone.no", "sportzone.no"] } } as unknown as ProviderOverrides;
const generatedAt = "2026-12-02T12:00:00.000Z";

// Excerpts of vebl.no (HubSpot CMS, 2026-12-02): list cards link detail pages
// on www.vebl.no or the partner directly.
function card(href: string, name: string, description: string): string {
  return `<a class="member-benefits__card" href="${href}" data-member-benefit-card data-category="Kultur og opplevelser">
    <div class="member-benefits__card-body"><h3 class="member-benefits__card-title">${name}</h3>
    <p class="member-benefits__description">${description}</p></div></a>`;
}

const LIST_PAGE = `<!doctype html><html><body><main><div data-member-benefits>
  ${card("https://www.vebl.no/medlemsfordeler/bergenkino?hsLang=no", "Bergen Kino", "Som Vebl-medlem får du 20 prosent rabatt på ordinære kinoforestillinger.")}
  ${card("https://www.vebl.no/medlemsfordeler/flipzone?hsLang=no", "Flipzone", "Få rabatt på hopping og bursdager hos FlipZone og på show hos SportZone.")}
  ${card("https://www.vebl.no/medlemsfordeler/teatervestland?hsLang=no", "Teater Vestland", "Som Vebl-medlem får du 20 prosent rabatt på billetter hos Teater Vestland.")}
  ${card("https://www.fordeidrettslag.no/", "Førde fotball", "Få to billetter til prisen av én på Førde ILs hjemmekamper i Hafstadparken.")}
  ${card("https://www.fanasparebank.no/privat/vebl/", "Fana Sparebank", "Vebl-medlemmer får svært gode rentebetingelser hos Fana Sparebank.")}
</div></main></body></html>`;

function detailPage(hero: string, after = ""): string {
  return `<!doctype html><html><body><main>
  <nav class="breadcrumbs"><a href="https://vebl.no/medlemsfordeler?hsLang=no">Medlemsfordeler</a></nav>
  <section class="member-benefits-hero module-spacer-small"><div class="member-benefits-hero__inner">${hero}</div></section>
  ${after}
  <div class="split-media-and-text module-theme-tertiary"><div class="text"><span>Ikke medlem enda?</span>
    <span>Våre medlemmer får fordeler som gjør det enklere og rimeligere å kjøpe, eie eller leie bolig.</span>
    <a class="btn" href="https://vebl.no/bli-medlem?hsLang=no">Bli medlem</a></div></div>
  <section class="member-benefits-list"><div class="member-benefits-list__cards">
    <a class="member-benefits-list__card" href="https://www.vebl.no/medlemsfordeler/power?hsLang=no">
      <h3 class="member-benefits-list__card-title">Power</h3>
      <p class="member-benefits-list__description">Få 5 prosent rabatt på alle lagerførte varer.</p>
      <span>Rabattkode: VEBL526</span></a>
  </div><h3>Relaterte fordeler</h3></section>
  </main></body></html>`;
}

const BERGEN_KINO = detailPage(`
  <div class="member-benefits-hero__intro"><h1>Bergen Kino</h1>
    <p><span>Som Vebl-medlem får du rabatt på kinobilletter hos Bergen Kino.</span></p>
    <a href="https://www.bergenkino.no/">Kjøp billetter her</a></div>
  <div class="member-benefits-hero__content">
    <div class="member-benefits-hero__body-text"><h3><strong>Medlemsfordel</strong></h3>
      <ul><li><p>20 prosent rabatt på ordinære forestillinger på Bergen Kino med koden «Vebl20»</p></li></ul></div>
    <aside class="member-benefits-hero__box"><div class="member-benefits-hero__box-text"><h4>Slik bruker du rabatten</h4>
      <p>Legg inn rabattkoden i feltet for gavekort og verdikoder.</p></div>
      <div class="member-benefits-hero__badges"><span class="member-benefits-hero__badge">Bruk rabattkoden: Vebl20</span></div></aside>
  </div>`, `
  <div class="split-media-and-text module-theme-none"><div class="text"><div class="supporting-text">
    <h3><span>Rabatten gjelder i følgende kinoer</span></h3>
    <ul><li><p><span>Magnus Barfot</span></p></li><li><p><span>Kinoteket</span></p></li></ul>
    <p>Opplev de største filmene på det største lerretet i byen.</p></div></div></div>
  <div class="rich-text-editor__inner"><p>Kinosjef</p><p>Ola Nordmann</p><p>ola.nordmann@bergenkino.no</p></div>`);

const FLIPZONE = detailPage(`
  <div class="member-benefits-hero__intro"><h1>Flipzone</h1>
    <p><span>Som Vebl-medlem får du rabatt på hopping og bursdager hos FlipZone.</span></p></div>
  <div class="member-benefits-hero__content">
    <div class="member-benefits-hero__body-text"><h3><strong>Medlemsfordeler</strong></h3>
      <ul><li><p><span>20 prosent rabatt på hoppebilletter</span></p></li>
      <li><p><span>10 prosent rabatt på bursdagspakker</span></p></li>
      <li><p><span>15 prosent rabatt på show hos SportZone&nbsp;</span></p></li></ul></div>
    <aside class="member-benefits-hero__box"><div class="member-benefits-hero__box-text"><h4>Slik bruker du rabatten</h4>
      <p><span>Bestill billetter til hopping og bursdag </span><span><a href="https://flipzone.no/bobvelkommen/">her.</a></span>
      <span>For show hos SportZone brukes rabattkoden ved bestilling.</span></p></div>
      <div class="member-benefits-hero__badges"><span class="member-benefits-hero__badge">Bruk rabattkoden: SPORTZONEBOB2025</span></div></aside>
  </div>`);

async function withVebl(
  routes: Record<string, (response: ServerResponse) => void>,
  run: (startUrl: string, requests: string[]) => Promise<void>,
): Promise<void> {
  const requests: string[] = [];
  const server = createServer((request, response) => {
    const path = request.url ?? "/";
    requests.push(path);
    const route = routes[path];
    if (route === undefined) {
      response.writeHead(404, { "content-type": "text/html" });
      response.end("<html><body>Not found</body></html>");
      return;
    }
    route(response);
  });
  await new Promise<void>((resolve) => server.listen(0, "127.0.0.1", resolve));
  try {
    const address = server.address();
    if (address === null || typeof address === "string") throw new Error("no test server port");
    await run(`http://127.0.0.1:${address.port}/medlemsfordeler`, requests);
  } finally {
    await new Promise<void>((resolve) => server.close(() => resolve()));
  }
}

function html(body: string): (response: ServerResponse) => void {
  return (response) => {
    response.writeHead(200, { "content-type": "text/html; charset=utf-8" });
    response.end(body);
  };
}

test("Vebl: list cards and detail pages give member benefits and codes; related benefits, staff contacts and 'Ikke medlem enda?' are not read", async () => {
  const warnings: string[] = [];
  await withVebl({
    "/medlemsfordeler": html(LIST_PAGE),
    "/medlemsfordeler/bergenkino": html(BERGEN_KINO),
    "/medlemsfordeler/flipzone": html(FLIPZONE),
  }, async (startUrl, requests) => {
    const offers = await crawlVebl({ generatedAt, overrides, startUrl, logger: { ...silentLogger, warn: (message) => warnings.push(message) } });

    // Detail pages are read from the list's origin, not from www.vebl.no.
    assert.deepEqual(requests.sort(), ["/medlemsfordeler", "/medlemsfordeler/bergenkino", "/medlemsfordeler/flipzone", "/medlemsfordeler/teatervestland"]);
    assert.deepEqual(offers.map((offer) => [offer.provider, offer.merchantName, offer.reward, offer.domains.join(","), offer.discountCode ?? ""]).sort(), [
      ["rabattkode", "Bergen Kino", "20 %", "bergenkino.no", "Vebl20"],
      ["rabattkode", "SportZone", "15 %", "sportzone.no", "SPORTZONEBOB2025"],
      ["vebl", "FlipZone", "10-20 %", "flipzone.no", ""],
      ["vebl", "Førde fotball", "2 for 1", "fordeidrettslag.no", ""],
    ]);

    const kino = offers.find((offer) => offer.discountCode === "Vebl20");
    assert.equal(kino?.sourceUrl, "https://vebl.no/medlemsfordeler/bergenkino");
    assert.equal(kino?.activationUrl, "https://www.bergenkino.no/");
    assert.match(kino?.terms ?? "", /Legg inn rabattkoden/);
    assert.match(kino?.terms ?? "", /Krever Vebl-medlemskap/);
    // Where the benefit applies is kept; marketing copy is not.
    assert.match(kino?.terms ?? "", /Rabatten gjelder i følgende kinoer\nMagnus Barfot\nKinoteket/);
    for (const excluded of [/ola\.nordmann/i, /Kinosjef/, /Ikke medlem enda/, /Power/, /VEBL526/, /Kjøp billetter her/, /største lerretet/]) {
      assert.doesNotMatch(kino?.terms ?? "", excluded);
    }

    // SportZone's code must not open FlipZone's link.
    const sportzone = offers.find((offer) => offer.discountCode === "SPORTZONEBOB2025");
    assert.equal(sportzone?.activationUrl, "https://sportzone.no");
    const flipzone = offers.find((offer) => offer.provider === "vebl" && offer.merchantName === "FlipZone");
    assert.equal(flipzone?.activationUrl, "https://flipzone.no/bobvelkommen/");

    const fotball = offers.find((offer) => offer.merchantName === "Førde fotball");
    assert.equal(fotball?.sourceUrl, "https://vebl.no/medlemsfordeler");
    assert.equal(fotball?.activationUrl, "https://www.fordeidrettslag.no/");
    assert.equal(fotball?.updatedAt, generatedAt);
  });

  // Teater Vestland's detail page answered 404: its card has no partner link,
  // so it has no domain. Fana Sparebank states no amount.
  assert.ok(warnings.some((message) => /detail page .*teatervestland failed \(HTTP 404\)/.test(message)), warnings.join("\n"));
  assert.ok(warnings.some((message) => /no domain: Teater Vestland/.test(message)), warnings.join("\n"));
});

test("Vebl: a failing list page is retried twice and named with its URL and status", async () => {
  await withVebl({
    "/medlemsfordeler": (response) => {
      response.writeHead(503, { "content-type": "text/html" });
      response.end("unavailable");
    },
  }, async (startUrl, requests) => {
    await assert.rejects(
      crawlVebl({ generatedAt, overrides, startUrl, logger: silentLogger }),
      (error: Error) => error.message.startsWith(`Vebl: ${startUrl} failed`) && /503/.test(error.message),
    );
    assert.equal(requests.length, 3);
  });
});

test("Vebl: a changed list page without benefit cards fails without retries", async () => {
  await withVebl({
    "/medlemsfordeler": html("<html><body><main><h1>Medlemsfordeler</h1></main></body></html>"),
  }, async (startUrl, requests) => {
    await assert.rejects(
      crawlVebl({ generatedAt, overrides, startUrl, logger: silentLogger }),
      /Vebl: .*no benefit cards/,
    );
    assert.equal(requests.length, 1);
  });
});

test("Vebl: detail pages stop at the limit", async () => {
  await withVebl({
    "/medlemsfordeler": html(LIST_PAGE),
    "/medlemsfordeler/bergenkino": html(BERGEN_KINO),
    "/medlemsfordeler/flipzone": html(FLIPZONE),
  }, async (startUrl, requests) => {
    await crawlVebl({ generatedAt, overrides, startUrl, logger: silentLogger, maxDetailPages: 1 });
    assert.deepEqual(requests, ["/medlemsfordeler", "/medlemsfordeler/bergenkino"]);
  });
});
