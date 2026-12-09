// Extracts public birthday offers without executing third-party JavaScript.
import { Configuration, ErrorTracker, HttpCrawler, MemoryStorage } from "crawlee";
import {
  type CashbackOffer,
  type RewardCalculationRules,
  isRecord,
  normalizeDomainInput,
  stripHtml,
  uniqueOffers,
} from "../../shared/cashback.js";
import { extractKrReward, extractPercentageReward } from "../../shared/reward.js";
import { lookupDomains, type DomainLookup } from "../domain-lookup.js";
import { readJavaScriptLiteral } from "../js-literal.js";
import type { Logger } from "../logger.js";
import type { ProviderOverrides } from "../provider-overrides.js";

const PAGE_URL = "https://gratisbursdag.no/";

// Source: gratisbursdag.no is a TanStack app without a public API. Its offer
// catalogue is a plain array literal in a lazily loaded `offers-<hash>.js`
// chunk, imported by the page's main module. Each entry has its own page at
// /tilbud/<slug>, with the same data as JSON-LD and serialized router state.
// The chunk is read as data; no third-party code is executed.
type SourceOffer = {
  id: string;
  slug: string;
  company: string;
  title: string;
  description: string;
  type: "free_gift" | "discount";
  value: string;
  requirements: string[];
  terms: string;
  lastVerified?: string;
  status: string;
};

// The statuses gratisbursdag.no itself lists; other statuses are hidden there.
const LISTED_STATUSES = new Set(["active", "requires_membership", "requires_signup"]);

type BirthdayOffer = {
  slug: string;
  brandName: string;
  offer: string;
  description: string;
  requirements: string[];
  locations: string[];
  validity: string;
  lastVerified: string | undefined;
  value: string;
  offerType: "gratis" | "rabatt";
};

export type FetchGratisbursdagInput = {
  generatedAt: string;
  logger: Logger;
  overrides: ProviderOverrides;
  domainLookup: DomainLookup;
  startUrl?: string;
};

export async function fetchGratisbursdag(input: FetchGratisbursdagInput): Promise<CashbackOffer[]> {
  const pageUrl = input.startUrl ?? PAGE_URL;
  input.logger.info("Gratis Bursdag: fetching public offer catalogue...");
  const storage = new MemoryStorage({ persistStorage: false });
  const config = new Configuration();
  config.useStorageClient(storage);
  let catalogue: BirthdayOffer[] | undefined;
  let requestFailure: Error | undefined;
  const crawler = new HttpCrawler({
    maxConcurrency: 1,
    maxRequestsPerCrawl: 9,
    maxRequestRetries: 2,
    useSessionPool: false,
    ignoreSslErrors: false,
    navigationTimeoutSecs: 30,
    requestHandlerTimeoutSecs: 30,
    additionalMimeTypes: ["application/javascript", "text/javascript", "application/ecmascript"],
    requestHandler: async ({ body, request, response }) => {
      if (catalogue !== undefined) return;
      const statusCode = response.statusCode ?? 0;
      if (statusCode < 200 || statusCode >= 300) {
        throw new Error(`Gratis Bursdag: request returned ${statusCode} for ${request.url}`);
      }
      const source = Buffer.isBuffer(body) ? body.toString("utf8") : body;
      catalogue = parseCatalogue(source);
      if (catalogue !== undefined || request.userData.kind === "chunk") return;
      // Discover the current Vite modules instead of pinning deploy hashes.
      // Only enqueue scripts from the page's own origin; scripts never execute.
      const base = new URL(request.loadedUrl ?? request.url);
      const references = request.userData.kind === "page"
        ? [...source.matchAll(/<script\b[^>]*\bsrc=["']([^"']+)["'][^>]*>/gi)].map((match) => match[1]!)
        : [...source.matchAll(/["'`](\.{0,2}\/[\w./-]*offers-[\w-]+\.js)["'`]/g)].map((match) => match[1]!);
      const scripts = [...new Set(references.map((reference) => new URL(reference, base).href))]
        .map((href) => new URL(href))
        .filter((url) => url.origin === base.origin && /\.m?js$/.test(url.pathname));
      const kind = request.userData.kind === "page" ? "script" : "chunk";
      await crawler.addRequests(scripts.slice(0, kind === "script" ? 5 : 2).map((url) => ({ url: url.href, userData: { kind } })));
    },
    failedRequestHandler: async ({ request }, error) => {
      requestFailure = new Error(`Gratis Bursdag: ${request.url} failed after retries (${error.message.slice(0, 500)})`, { cause: error });
      input.logger.warn(requestFailure.message);
    },
  }, config);
  // Crawlee 3.16 recursively merges similar error messages. Long, one-line
  // upstream responses can overflow that tracker before retries are recorded.
  // Keep request errors in the normal logs and group statistics by name/code.
  crawler.stats.errorTracker = new ErrorTracker({ showErrorMessage: false });
  crawler.stats.errorTrackerRetry = new ErrorTracker({ showErrorMessage: false });
  await crawler.run([{ url: pageUrl, userData: { kind: "page" } }]);
  if (catalogue === undefined || catalogue.length === 0) {
    throw requestFailure ?? new Error("Gratis Bursdag: public offer catalogue not found or empty");
  }

  const offers = catalogue.flatMap((entry): CashbackOffer[] => {
    const merchantName = clean(entry.brandName);
    const otherStore = foreignLocation(entry);
    if (otherStore !== undefined) {
      // The source sometimes pastes another shop's text into an entry (Gnist
      // listed "Alle Glid-butikker"). Such a row cannot be attributed reliably.
      input.logger.warn(`Gratis Bursdag: skipping ${merchantName} (${entry.slug}): source location names another store (${otherStore})`);
      return [];
    }
    // Explicit mappings take priority: a shared logo CDN or a fuzzy brand
    // match is not evidence that an offer applies to a merchant domain.
    const mappedDomains = input.overrides.gratisbursdag?.[merchantName.toLowerCase()];
    const domains = (mappedDomains ?? lookupDomains(input.domainLookup, merchantName))
      .map(normalizeDomainInput);
    if (domains.length === 0) {
      input.logger.warn(`Gratis Bursdag: no verified domain for ${merchantName}; keeping site listing only`);
    }
    const reward = birthdayReward(entry);
    // Purchase conditions only apply to discounts, not to a free gift.
    const rules = reward === "0 kr totalsum" ? undefined : calculationRules(entry);
    const offerUrl = new URL(`tilbud/${entry.slug}`, PAGE_URL).href;
    return [{
      provider: "gratisbursdag",
      merchantName,
      domains,
      reward,
      ...(rules === undefined ? {} : { rewardCalculation: rules }),
      sourceUrl: offerUrl,
      activationUrl: offerUrl,
      terms: birthdayTerms(entry),
      updatedAt: input.generatedAt,
    }];
  });
  input.logger.info(`Gratis Bursdag: ${offers.length} birthday offers`);
  return uniqueOffers(offers);
}

function parseCatalogue(source: string): BirthdayOffer[] | undefined {
  for (const match of source.matchAll(/\[\s*\{\s*id\s*:/g)) {
    const data = readJavaScriptLiteral(source, match.index)?.value;
    if (!Array.isArray(data) || !data.some((entry) => isRecord(entry) && "company" in entry && "slug" in entry)) continue;
    // A schema change must activate the normal bounded provider fallback,
    // rather than silently publishing incomplete or incorrectly typed offers.
    if (!data.every(isSourceOffer)) throw new Error("Gratis Bursdag: invalid offer catalogue");
    return data.filter((entry) => LISTED_STATUSES.has(entry.status)).map(toBirthdayOffer);
  }
  return undefined;
}

function isSourceOffer(value: unknown): value is SourceOffer {
  return isRecord(value) && typeof value.id === "string" &&
    typeof value.slug === "string" && /^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(value.slug) &&
    typeof value.company === "string" && clean(value.company).length > 0 &&
    ["title", "description", "value", "terms", "status"].every((key) => typeof value[key] === "string") &&
    (value.lastVerified === undefined || typeof value.lastVerified === "string") &&
    Array.isArray(value.requirements) && value.requirements.every((item: unknown) => typeof item === "string") &&
    (value.type === "free_gift" || value.type === "discount");
}

// The source keeps validity and location in its terms:
// "Gyldighet: Bursdagen din. Gjelder: Alle Meny-butikker. Sjekk alltid …"
function toBirthdayOffer(entry: SourceOffer): BirthdayOffer {
  const terms = clean(entry.terms);
  const sentences = terms.split(/\.\s+/).map((sentence) => sentence.replace(/\.$/, ""));
  const field = (name: string) => sentences.find((sentence) => sentence.startsWith(`${name}:`))?.slice(name.length + 1).trim() ?? "";
  const location = field("Gjelder");
  return {
    slug: entry.slug,
    brandName: entry.company,
    offer: entry.title,
    description: entry.description,
    requirements: entry.requirements,
    locations: location ? [location] : [],
    validity: field("Gyldighet"),
    lastVerified: /^\d{4}-\d{2}-\d{2}$/.test(entry.lastVerified ?? "") ? entry.lastVerified : undefined,
    value: entry.value,
    offerType: entry.type === "free_gift" ? "gratis" : "rabatt",
  };
}

function birthdayReward(entry: BirthdayOffer): string {
  // Read the benefit before the description, which may contain min. purchase,
  // validity, point balances, product sizes and other non-discount numbers.
  const benefit = `${clean(entry.offer)}\n${clean(entry.value)}`;
  const percentage = extractPercentageReward(benefit);
  if (percentage) return percentage;
  if (/\b2\s+for\s+1\b/i.test(benefit)) return "2 for 1";
  const fixed = extractKrReward(`Rabatt: ${benefit}`, { totalsum: false });
  if (fixed) return fixed;
  // Some coupon values only appear in the public description (Mester Grønn).
  if (/kupong|gavekort/i.test(benefit)) {
    const coupon = extractKrReward(`Rabatt: ${clean(entry.description)}`, { totalsum: false });
    if (coupon) return coupon;
  }
  // A voucher or discount without a stated amount stays a generic discount;
  // never show the source's headline ("Verdikupong") as if it were a value.
  if (/rabatt|avslag|kupong|gavekort|bonus|poeng|kode/i.test(benefit)) return "Rabatt";
  // A named item without discount wording is a free gift, also when the source
  // labels it "rabatt" (Meny: "får du valgfri is på bursdagen din").
  if (entry.offerType === "gratis" || /\b(?:gratis|får du|mottar du)\b/i.test(clean(entry.description))) return "0 kr totalsum";
  return "Rabatt";
}

// "Alle X-butikker" must name this brand; DNA's "Eurosko/DNA/Shoeday" is fine.
function foreignLocation(entry: BirthdayOffer): string | undefined {
  const brand = normalizeName(entry.brandName);
  for (const location of entry.locations) {
    const store = clean(location).match(/^alle\s+(.+?)(?:-|\s+)(?:butikker|restauranter|kafeer|sentre|klubber|kunder|apotek)$/i)?.[1];
    if (store === undefined) continue;
    const names = store.split("/").map(normalizeName).filter(Boolean);
    if (names.length > 0 && !names.some((name) => name.includes(brand) || brand.includes(name))) return clean(location);
  }
  return undefined;
}

function normalizeName(value: string): string {
  return clean(value).toLowerCase().replace(/[^a-z0-9æøå]/g, "");
}

function calculationRules(entry: BirthdayOffer): RewardCalculationRules | undefined {
  const text = `${clean(entry.offer)}\n${clean(entry.description)}`;
  const minimum = text.match(/\b(over|minst|minimum)\s+(\d+(?:[,.]\d+)?)\s*(?:kr|kroner)\b/i);
  const singleItemOnly = /\b(?:et|ett|én|en|valgfri(?:tt)?)\s+(?:(?:valgfri(?:tt)?|ordinær(?:e)?)\s+)?(?:produkt|vare|leke|is)\b|\bdyreste\s+(?:ordinære\s+)?vare\b/i.test(text);
  if (minimum === null && !singleItemOnly) return undefined;
  return {
    ...(minimum === null ? {} : {
      minimumPurchaseNok: Number(minimum[2]!.replace(",", ".")),
      minimumPurchaseExclusive: minimum[1]!.toLowerCase() === "over",
    }),
    ...(singleItemOnly ? { singleItemOnly: true } : {}),
  };
}

function birthdayTerms(entry: BirthdayOffer): string {
  return [
    `Bursdagstilbud: ${clean(entry.offer)}`,
    clean(entry.description),
    ...(entry.requirements.length > 0 ? [`Krav: ${entry.requirements.map(clean).join(", ")}`] : []),
    ...(entry.validity ? [`Gyldighet: ${clean(entry.validity)}`] : []),
    ...(entry.locations.length > 0 ? [`Hvor: ${entry.locations.map(clean).join(", ")}`] : []),
    entry.lastVerified
      ? `Sist kontrollert av gratisbursdag.no: ${entry.lastVerified.split("-").reverse().join(".")}.`
      : "gratisbursdag.no oppgir ikke når tilbudet sist ble kontrollert.",
    "Bursdagsfordel, ikke cashback. Se butikkens vilkår og eventuell personlig kupong i app eller e-post.",
    "Kilde: gratisbursdag.no.",
  ].filter(Boolean).join("\n");
}

function clean(value: string): string {
  return stripHtml(value).replace(/\s+/g, " ").trim();
}
