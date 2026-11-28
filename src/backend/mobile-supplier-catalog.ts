import { Configuration, HttpCrawler, MemoryStorage, type HttpCrawlingContext } from "crawlee";
import { buildMobileSupplierCatalog, isMobileSupplierCatalog, type MobileSupplier, type MobileSupplierCatalog } from "../shared/mobile-suppliers.js";
import { isFreshPublicCatalog } from "../shared/public-catalog.js";
import { readTekPage, TEK_CATALOGUE_MAX_PAGES, tekPlansUrl } from "../shared/tek-mobile-api.js";
import { readJsonFile } from "./json-file.js";
import type { Logger } from "./logger.js";

// Tek's public plan API: the same anonymous 1 GB listing the clients refresh
// from (getTekCataloguePlans), not a cashback provider. Only operator identity
// from explicit first-party destinations is kept; plan prices stay live. The
// catalogue is bundled into the extension and userscript, so the daily crawl
// keeps the bundle inside the 14-day freshness limit.
export async function fetchMobileSupplierCatalog(input: {
  generatedAt: string; verified?: readonly MobileSupplier[]; pageUrl?: (page: number) => string;
}): Promise<MobileSupplierCatalog> {
  const pageUrl = input.pageUrl ?? ((page: number) => tekPlansUrl(1, page));
  const pages = new Map<number, Record<string, unknown>[]>();
  const failures: string[] = [];
  let lastPage: number | undefined;
  const crawler: HttpCrawler<HttpCrawlingContext> = new HttpCrawler({
    maxConcurrency: 1, maxRequestRetries: 2, maxRequestsPerCrawl: TEK_CATALOGUE_MAX_PAGES,
    navigationTimeoutSecs: 30, requestHandlerTimeoutSecs: 30,
    // Let a block page without a JSON content type reach the handler, so its
    // HTTP status is reported instead of a generic MIME-type rejection.
    additionalMimeTypes: ["application/octet-stream", "text/plain"],
    useSessionPool: false, persistCookiesPerSession: false, ignoreHttpErrorStatusCodes: [403, 429],
    async requestHandler({ body, response, request }) {
      if (response.statusCode === 403 || response.statusCode === 429) { request.noRetry = true; throw new Error(`HTTP ${response.statusCode}`); }
      if (response.statusCode !== 200) throw new Error(`HTTP ${response.statusCode}`);
      let page: ReturnType<typeof readTekPage>;
      try { page = readTekPage(JSON.parse(body.toString())); } catch (error) {
        // A changed response format is not fixed by asking again.
        request.noRetry = true;
        throw error instanceof SyntaxError ? new Error("ugyldig JSON") : error;
      }
      const number = request.userData.page as number;
      if (number === 1) {
        if (page.pages > TEK_CATALOGUE_MAX_PAGES) { request.noRetry = true; throw new Error(`listen overstiger ${TEK_CATALOGUE_MAX_PAGES} sider`); }
        lastPage = page.pages;
        await crawler.addRequests(Array.from({ length: page.pages - 1 }, (_, index) => ({ url: pageUrl(index + 2), userData: { page: index + 2 } })));
      }
      pages.set(number, page.rows);
    },
    failedRequestHandler({ request }, error) { failures.push(`${request.url}: ${error.message}`); },
  }, new Configuration({ persistStorage: false, storageClient: new MemoryStorage({ persistStorage: false }) }));
  await crawler.run([{ url: pageUrl(1), userData: { page: 1 } }]);
  // Every page or nothing: a partial list would drop operators from the bundle.
  if (lastPage === undefined || pages.size !== lastPage) {
    throw new Error(`Tek operatører: ${failures.join("; ") || `fikk ${pages.size} av ${lastPage ?? "?"} sider`}`);
  }
  const rows = [...pages.keys()].sort((a, b) => a - b).flatMap((number) => pages.get(number)!);
  return buildMobileSupplierCatalog(rows, input.generatedAt, input.verified);
}

export async function collectMobileSupplierCatalog(input: {
  generatedAt: string; previousPath: string; logger: Logger; pageUrl?: (page: number) => string;
}): Promise<MobileSupplierCatalog | undefined> {
  let previous: MobileSupplierCatalog | undefined;
  try { const value = await readJsonFile(input.previousPath); if (isMobileSupplierCatalog(value)) previous = value; } catch { /* First crawl. */ }
  try {
    // As in the clients' refresh: a manually verified site survives while Tek
    // still lists that operator without an explicit destination.
    const catalog = await fetchMobileSupplierCatalog({ ...input, verified: previous?.suppliers ?? [] });
    if (previous !== undefined && previous.suppliers.length >= 10 && catalog.suppliers.length < previous.suppliers.length / 2) {
      throw new Error(`leverandørlisten falt fra ${previous.suppliers.length} til ${catalog.suppliers.length}`);
    }
    input.logger.info(`Tek mobilleverandører: ${catalog.suppliers.length} domener`);
    return catalog;
  } catch (error) {
    input.logger.warn(`Tek mobilleverandører: ${error instanceof Error ? error.message : String(error)}`);
    // Keep the original generatedAt, just as the other 14-day fallbacks do.
    return previous !== undefined && isFreshPublicCatalog(previous, Date.parse(input.generatedAt)) ? previous : undefined;
  }
}
