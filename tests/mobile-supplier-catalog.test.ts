import assert from "node:assert/strict";
import { mkdtemp, readFile, rm, writeFile } from "node:fs/promises";
import { createServer } from "node:http";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { test } from "node:test";
import { collectMobileSupplierCatalog, fetchMobileSupplierCatalog } from "../src/backend/mobile-supplier-catalog.js";
import { findMobileSupplier, isMobileSupplierCatalog, type MobileSupplier } from "../src/shared/mobile-suppliers.js";
import { TEK_MOBILE_API } from "../src/shared/tek-mobile-api.js";

// Selected fields from Tek's anonymous 1 GB plan listing, 2026-11-28.
const row = (id: number, slug: string, name: string, affiliateSignupUrl: string | null) =>
  ({ type: "mobile-plan", operator: { id, slug, name }, affiliateSignupUrl });
const rows = [
  [row(24, "plussmobil", "PlussMobil", "https://bestilling.plussmobil.no/bestill-mobilabonnement/plussmobil-1gb/?utm_source=tek.no"),
    row(11, "xplora", "Xplora", null)],
  [row(6, "fjordkraft-mobil", "Fjordkraft Mobil", "https://linkfusion.no/linkfusion/tekmobil/url?url=https%3A%2F%2Fwww.fjordkraft.no%2Fmobil%2Fmobilabonnement%2F2gb%2F"),
    row(5, "chilimobil", "Chilimobil", "https://www.chilimobil.no/mobilabonnement/1-gb/?utm_source=tek.no")],
  [row(7, "ice", "Ice", "https://www.ice.no/mobilabonnement/")],
];
const tekPage = (page: number, lastPage = rows.length) => ({ data: rows[page - 1] ?? [], meta: { last_page: lastPage } });
const at = new Date().toISOString();
const logger = { info() {}, warn() {}, error() {} };
const xplora: MobileSupplier = { id: 11, name: "Xplora", hostname: "xplora.no", path: "/", evidence: "verified-site", supplierUrl: "https://xplora.no/" };

async function withTek(respond: (page: number, count: number) => unknown | number | "drop", run: (pageUrl: (page: number) => string, requested: () => number[]) => Promise<void>) {
  const pages: number[] = [];
  const server = createServer((request, response) => {
    assert.equal(request.headers.cookie, undefined);
    const page = Number(new URL(request.url!, "http://127.0.0.1").searchParams.get("page"));
    pages.push(page);
    const value = respond(page, pages.length);
    if (value === "drop") { request.socket.destroy(); return; }
    if (typeof value === "number") { response.writeHead(value).end("unavailable"); return; }
    response.writeHead(200, { "Content-Type": "application/json" }).end(typeof value === "string" ? value : JSON.stringify(value));
  });
  await new Promise<void>((resolve) => server.listen(0, "127.0.0.1", resolve));
  const address = server.address();
  assert.ok(address && typeof address === "object");
  try { await run((page) => `http://127.0.0.1:${address.port}/plans?page=${page}`, () => pages); }
  finally { await new Promise<void>((resolve, reject) => server.close((error) => error ? reject(error) : resolve())); }
}

test("mobile supplier crawler: reads every Tek page once and keeps only explicit first-party destinations", async () => {
  await withTek((page) => tekPage(page), async (pageUrl, requested) => {
    const catalog = await fetchMobileSupplierCatalog({ generatedAt: at, pageUrl, verified: [xplora] });
    assert.ok(isMobileSupplierCatalog(catalog));
    assert.equal(catalog.source, TEK_MOBILE_API);
    assert.equal(catalog.generatedAt, at);
    assert.deepEqual(requested(), [1, 2, 3]);
    assert.deepEqual(catalog.suppliers.map((s) => `${s.hostname}${s.path}:${s.evidence}`),
      ["chilimobil.no/:tek-destination", "fjordkraft.no/mobil:tek-destination", "ice.no/:tek-destination", "plussmobil.no/:tek-destination", "xplora.no/:verified-site"]);
    assert.equal(findMobileSupplier("https://www.ice.no/", catalog)?.name, "Ice");
    assert.equal(findMobileSupplier("https://www.fjordkraft.no/strom/", catalog), undefined);
    assert.equal(catalog.suppliers.some((s) => s.hostname === "linkfusion.no"), false);
  });
});

test("mobile supplier crawler: retries a dropped connection or 5xx, and never publishes a partial list", async () => {
  await withTek((page, count) => count === 1 ? "drop" : tekPage(page), async (pageUrl, requested) => {
    assert.equal((await fetchMobileSupplierCatalog({ generatedAt: at, pageUrl })).suppliers.length, 4);
    assert.deepEqual(requested(), [1, 1, 2, 3]);
  });
  await withTek((page) => page === 2 ? 503 : tekPage(page), async (pageUrl, requested) => {
    await assert.rejects(fetchMobileSupplierCatalog({ generatedAt: at, pageUrl }), /Tek operatører: .*page=2.*503/);
    assert.deepEqual(requested().sort(), [1, 2, 2, 2, 3]);
  });
});

test("mobile supplier crawler: stops on blocking, a changed format and an oversized list", async () => {
  for (const status of [403, 429]) await withTek(() => status, async (pageUrl, requested) => {
    await assert.rejects(fetchMobileSupplierCatalog({ generatedAt: at, pageUrl }), new RegExp(`page=1.*HTTP ${status}`));
    assert.deepEqual(requested(), [1]);
  });
  for (const [body, error] of [[{ data: [] }, /ugyldig plansvar/], ["<html>Just a moment</html>", /ugyldig JSON/], [tekPage(1, 9), /overstiger 8 sider/]] as const) {
    await withTek(() => body, async (pageUrl, requested) => {
      await assert.rejects(fetchMobileSupplierCatalog({ generatedAt: at, pageUrl }), error);
      assert.deepEqual(requested(), [1]);
    });
  }
});

test("mobile supplier crawler: fallback keeps the original timestamp for at most 14 days, and a collapsed list is refused", async () => {
  const dir = await mkdtemp(join(tmpdir(), "cbn-mobile-test-"));
  const previousPath = join(dir, "mobile-suppliers.json");
  try {
    await withTek((page) => tekPage(page), async (pageUrl) => {
      await writeFile(previousPath, JSON.stringify(await fetchMobileSupplierCatalog({ generatedAt: new Date(Date.now() - 7 * 86_400_000).toISOString(), pageUrl, verified: [xplora] })));
    });
    const previous = JSON.parse(await readFile(previousPath, "utf8"));
    await withTek(() => 503, async (pageUrl) => {
      assert.deepEqual(await collectMobileSupplierCatalog({ generatedAt: at, pageUrl, previousPath, logger }), previous);
    });
    // Without the explicit Tek destination, the previous manually verified site is kept.
    await withTek((page) => tekPage(page), async (pageUrl) => {
      const catalog = await collectMobileSupplierCatalog({ generatedAt: at, pageUrl, previousPath, logger });
      assert.equal(catalog?.generatedAt, at);
      assert.equal(findMobileSupplier("https://xplora.no/", catalog)?.evidence, "verified-site");
    });
    const many = { ...previous, suppliers: Array.from({ length: 12 }, (_, i) => ({ ...xplora, id: 100 + i, hostname: `operator${i}.no`, supplierUrl: `https://operator${i}.no/` })) };
    await writeFile(previousPath, JSON.stringify(many));
    const warnings: string[] = [];
    await withTek((page) => tekPage(page), async (pageUrl) => {
      assert.deepEqual(await collectMobileSupplierCatalog({ generatedAt: at, pageUrl, previousPath, logger: { ...logger, warn: (m: string) => warnings.push(m) } }), many);
    });
    assert.match(warnings[0]!, /falt fra 12 til 4/);
    await writeFile(previousPath, JSON.stringify({ ...previous, generatedAt: new Date(Date.now() - 15 * 86_400_000).toISOString() }));
    await withTek(() => 503, async (pageUrl) => {
      assert.equal(await collectMobileSupplierCatalog({ generatedAt: at, pageUrl, previousPath, logger }), undefined);
    });
  } finally { await rm(dir, { recursive: true, force: true }); }
});
