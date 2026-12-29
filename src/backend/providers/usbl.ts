// This file contains code to extract publicly available offer data from third-party websites.
// No proprietary or copyrighted content is included. Offers requiring authentication/login are not shown.
//
// usbl.no renders its benefits on the server and offers no JSON or API for them
// (checked 2026-12-29: no data calls in its script, no list in its JSON-LD). The
// benefits are therefore found by their addresses, headings and paragraphs, not by
// the class names or page framework, which have changed before.
import { CheerioCrawler, type CheerioCrawlingContext, Configuration, MemoryStorage } from "crawlee";
import {
  type CashbackOffer,
  normalizeDomainInput,
  parseUrl,
  stripHtml,
  uniqueOffers,
  uniqueStrings,
} from "../../shared/cashback.js";
import { extractKrReward, formatPercentageReward } from "../../shared/reward.js";
import { lookupDomains, type DomainLookup } from "../domain-lookup.js";
import type { Logger } from "../logger.js";
import type { ProviderOverrides } from "../provider-overrides.js";

type UsblCheerio = CheerioCrawlingContext["$"];

const SITE_ORIGIN = "https://www.usbl.no";
const DEFAULT_TERMS = "Krever USBL-medlemskap og eventuell Bonabo-aktivering.";
const DETAIL_CONCURRENCY = 4;
const MAX_BENEFIT_PAGES = 200;

const SKIP_HOSTNAMES = new Set([
  "usbl.no",
  "bonabo.no",
  "bbl.no",
  "forkjop.bbl.no",
  "b2clogin.com",
  "colibri.no",
  "hoopla.no",
  "google.com",
  "youtube.com",
  "facebook.com",
  "instagram.com",
  "linkedin.com",
  "adtraction.com",
  // Ticket sellers serve many organisers; they are not the merchant's domain.
  "ticketmaster.no",
  "ticketmaster.com",
  "policy.app.cookieinformation.com",
  "iplookup.services.relatude.com",
  "magicwidget.socialboards.com",
  "apps.apple.com",
  "play.google.com",
]);

const EXCLUDED_NAME_FRAGMENTS = [
  "forkjøpsrett",
  "bli medlem",
];

const DOMAIN_NAME_OVERRIDES: Record<string, string> = {
  "polarkraft.no": "Polar Kraft",
  "monter.no": "Montér",
  "sommarland.no": "Bø Sommarland",
  "munkstore.com": "Munk Store",
  "skogstadsport.no": "Skogstad Sport",
};

export type CrawlUsblInput = {
  startUrl: string;
  overrides: ProviderOverrides;
  domainLookup: DomainLookup;
  generatedAt: string;
  logger: Logger;
};

type BenefitEntry = {
  domains: string[];
  name: string;
  reward: string;
  slug: string;
  sourceUrl: string;
  summary: string;
  terms: string;
  // The page title can carry the benefit ("TusenFryd - Opptil 25 % rabatt")
  // that is stripped from the merchant name.
  title: string;
};

type ListItem = {
  name: string;
  title: string;
  slug: string;
  sourceUrl: string;
  summary: string;
};

export async function crawlUsbl(input: CrawlUsblInput): Promise<CashbackOffer[]> {
  const entries = await crawlUsblBenefits(input.startUrl, input.logger);

  const offers: CashbackOffer[] = [];
  let lookupCount = 0;
  let overrideCount = 0;
  let urlCount = 0;

  for (const entry of entries) {
    const overrideDomains = input.overrides.usbl[entry.slug] ?? [];
    let domains = overrideDomains.map(normalizeDomainInput);
    if (domains.length > 0) {
      overrideCount++;
    }

    if (domains.length === 0) {
      domains = selectDomainsForEntry(entry.name, uniqueStrings([
        ...entry.domains,
        ...extractDomainsFromText(`${entry.name}\n${entry.summary}\n${entry.terms}`),
      ]));
      if (domains.length > 0) urlCount++;
    }

    if (domains.length === 0) {
      for (const lookupName of lookupNamesForEntry(entry)) {
        domains = selectDomainsForEntry(
          entry.name,
          lookupDomains(input.domainLookup, lookupName).filter((domain) => !isSkippedHostname(domain)),
        );
        if (domains.length > 0) {
          lookupCount++;
          break;
        }
      }
    }

    if (domains.length === 0) {
      input.logger.warn(`USBL offer has no exact domain: ${entry.name} (${entry.slug})`);
      continue;
    }

    offers.push({
      provider: "usbl",
      merchantName: merchantNameForEntry(entry.name, domains),
      domains: uniqueStrings(domains),
      reward: entry.reward || extractUsblReward(entry.terms) || "?",
      sourceUrl: entry.sourceUrl,
      activationUrl: entry.sourceUrl,
      terms: entry.terms,
      updatedAt: input.generatedAt,
    });
  }

  input.logger.info(`USBL: resolved ${urlCount} via page URLs/text, ${lookupCount} via lookup, ${overrideCount} via overrides`);
  input.logger.info(`USBL: produced ${offers.length} offers`);
  return uniqueOffers(offers);
}

async function crawlUsblBenefits(startUrl: string, logger: Logger): Promise<BenefitEntry[]> {
  const storage = new MemoryStorage({ persistStorage: false });
  const config = new Configuration();
  config.useStorageClient(storage);
  const entries = new Map<string, BenefitEntry>();
  let listFailure = "";

  const crawler = new CheerioCrawler({
    maxConcurrency: DETAIL_CONCURRENCY,
    maxRequestRetries: 2,
    maxRequestsPerCrawl: MAX_BENEFIT_PAGES,
    requestHandlerTimeoutSecs: 30,
    requestHandler: async ({ $, request, crawler: running }) => {
      const slug = request.userData.slug as string | undefined;
      const entry = slug === undefined ? undefined : entries.get(slug);
      if (entry !== undefined) {
        applyUsblDetail(entry, $, new Date());
        return;
      }
      for (const item of readUsblBenefitList($, startUrl)) {
        entries.set(item.slug, {
          ...item,
          domains: [],
          reward: extractUsblReward(`${item.title}\n${item.summary}`),
          terms: buildTerms(item.summary, [item.summary]),
        });
      }
      logger.info(`USBL: found ${entries.size} benefits on ${request.url}`);
      await running.addRequests([...entries.values()].map((item) => ({
        url: item.sourceUrl,
        userData: { slug: item.slug },
      })));
    },
    failedRequestHandler: ({ request }, error) => {
      if (request.userData.slug === undefined) listFailure = `${request.url}: ${error.message}`;
      logger.warn(`USBL: ${request.url} failed (${error.message})`);
    },
  }, config);

  await crawler.run([startUrl]);
  if (listFailure) throw new Error(`USBL benefits page failed (${listFailure})`);
  if (entries.size === 0) throw new Error(`USBL: no benefits found on ${startUrl}`);
  return [...entries.values()];
}

/** The benefits linked from the list page: every card links to /medlemskap/medlemsfordeler/<slug>. */
export function readUsblBenefitList($: UsblCheerio, startUrl: string): ListItem[] {
  const bySlug = new Map<string, ListItem>();

  for (const element of $("main a[href], [role=main] a[href]").toArray()) {
    const link = $(element);
    const path = contentPathFromUrl(link.attr("href") ?? "");
    if (path === undefined || !isUsblBenefitPath(path)) continue;

    const slug = slugFromPath(path);
    const title = normalizeText(link.find("h1,h2,h3,h4").first().text()) || normalizeText(link.find("img").first().attr("alt") ?? "");
    const name = normalizeBenefitName(title);
    if (!slug || !name || isExcluded(name)) continue;

    const summary = normalizeText(link.find("p").first().text());
    const known = bySlug.get(slug);
    if (known !== undefined && (known.summary !== "" || summary === "")) continue;
    bySlug.set(slug, { name, title, slug, sourceUrl: absoluteUsblUrl(path, startUrl), summary });
  }

  return [...bySlug.values()];
}

/** Adds what the benefit's own page says: its heading, intro, terms and links to the shop. */
export function applyUsblDetail(
  entry: Pick<BenefitEntry, "domains" | "name" | "reward" | "summary" | "terms" | "title">,
  $: UsblCheerio,
  now: Date,
): void {
  const article = $("main article, main").first().clone();
  const heading = article.find("h1").first();
  const rawTitle = normalizeText(heading.text()) || entry.title;
  const ingress = normalizeText(heading.nextAll("p").first().text()) || entry.summary;
  // Sign-up dialogs and buttons are not part of the benefit.
  article.find("dialog,script,style,svg,nav,button").remove();
  // Above the heading: category labels.
  heading.prevAll().remove();
  heading.remove();

  const textLines = htmlToLines(article.html() ?? "").filter((line) => !isPastCampaignLine(line, now));
  const urls = article.find("a[href]").toArray().map((link) => $(link).attr("href") ?? "");
  const domains = uniqueStrings([
    ...extractDomainsFromUrls(urls),
    ...extractDomainsFromText(`${ingress}\n${textLines.join("\n")}`),
  ]);

  entry.name = normalizeBenefitName(rawTitle) || entry.name;
  entry.summary = ingress;
  entry.domains = uniqueStrings([...entry.domains, ...domains]);
  entry.terms = buildTerms(ingress, textLines);
  entry.title = rawTitle;
  entry.reward = bestReward(entry.reward, extractUsblReward(`${rawTitle}\n${ingress}\n${entry.terms}`));
}

const MONTHS = ["januar", "februar", "mars", "april", "mai", "juni", "juli", "august", "september", "oktober", "november", "desember"];

/** "Fra 10.–13. desember får du 10 % bonus" after the 13th: a campaign rate that no longer applies. */
function isPastCampaignLine(line: string, now: Date): boolean {
  const match = line.match(/\bfra\s+\d{1,2}\.\s*(?:\p{L}+\s*)?(?:[-–]|til)\s*(\d{1,2})\.\s*(\p{L}+)/iu);
  const month = MONTHS.indexOf(match?.[2]?.toLowerCase() ?? "");
  if (match === null || month < 0) return false;
  const end = Date.UTC(now.getUTCFullYear(), month, Number(match[1]) + 1);
  // No year is stated: a date more than half a year ahead was last year's.
  return end < now.getTime() || end - now.getTime() > 183 * 24 * 60 * 60 * 1000;
}

function buildTerms(summary: string, lines: string[]): string {
  const cleanedLines = trimBenefitLines(lines);
  return uniqueTextLines([
    summary,
    ...cleanedLines,
    DEFAULT_TERMS,
  ]).join("\n");
}

function trimBenefitLines(lines: string[]): string[] {
  const allLines = uniqueTextLines(lines);
  // Cut the closing membership text first: it has its own "Som medlem får du:".
  const stopIndex = allLines.findIndex((line) => {
    // "Se alle medlemsfordeler" opens the carousel of other benefits
    // ("TusenFryd - Opptil 25 % rabatt"), whose rates are not this offer's.
    return /^(relaterte artikler|et medlemskap som gir tilbake|se alle medlemsfordeler)$/i.test(line);
  });
  const ownLines = stopIndex === -1 ? allLines : allLines.slice(0, stopIndex);
  const startIndex = ownLines.findIndex((line) => {
    return /^(fordeler|som medlem får du:?|i tillegg får du også:?|om usbl strøm:?)/i.test(line);
  });
  const benefitLines = startIndex === -1 ? ownLines : ownLines.slice(startIndex);

  return benefitLines.filter((line) => {
    return !/^(relaterte lenker|kundesenter|våre åpningstider|e-post|følg oss på|bli medlem(?: i dag)?(?:chat)?|chat|viktig informasjon|slik får du bonus!?)$/i.test(line) &&
      !/^les mer og bestill/i.test(line);
  });
}

export function extractUsblReward(text: string): string {
  if (/\bhalv\s+pris\b/i.test(text)) return "50 %";

  const percentage = extractUsblPercentageReward(text);
  if (percentage) {
    // "Opptil 25 % rabatt" with no other rate states a maximum.
    const upTo = text.match(/\b(?:opptil|inntil)\s+(\d{1,3}(?:[,.]\d+)?)\s*(?:%|prosent)/i);
    return upTo !== null && percentage === `${upTo[1]?.replace(".", ",")} %`
      ? `opptil ${percentage}`
      : percentage;
  }

  // "Spar 59,- i månedsabonnement" is a monthly saving, not the one-off amount.
  const krText = text.replace(
    /\bspar\s+(?:kr\.?\s*)?\d[\d\s.]*(?:,-|kr|kroner)?\s*(?:i\s+månedsabonnement\w*|(?:i|per|pr\.?|\/)\s*(?:mnd|måned(?:en)?)\b)/gi,
    " ",
  );
  const kr = extractKrReward(krText, { totalsum: false }) || extractUsblKrReward(krText);
  if (kr) {
    // "spar opptil 1299 kr" / "Spar opptil 1309,-" state a maximum saving.
    const upToKr = /\b(?:spar\s+)?(?:opptil|inntil)\s+(?:kr\.?\s*)?\d/i.test(krText);
    const max = kr.match(/(?:^|-)([\d ]+) kr$/)?.[1];
    return upToKr && max !== undefined ? `opptil ${max} kr` : kr;
  }

  // A waived fee with a stated value ("Gratis tinglysningsgebyr, til en verdi
  // av 545 kr") is a saving of that amount; the product itself is not free.
  const waivedValue = text.match(/\bgratis\b[^.\n]{0,80}?\bverdi\s+(?:av|på)\s+(?:kr\.?\s*)?(\d[\d\s.]*\d|\d)\s*(?:kr|kroner|,-)/i);
  if (waivedValue !== null) {
    const amount = Number.parseInt((waivedValue[1] ?? "").replace(/[\s.]/g, ""), 10);
    if (Number.isFinite(amount) && amount > 0) return `${formatKrNumber(amount)} kr`;
  }

  return "";
}

function bestReward(currentReward: string, nextReward: string): string {
  if (!currentReward) return nextReward;
  if (!nextReward) return currentReward;
  return rewardSpecificity(nextReward) >= rewardSpecificity(currentReward) ? nextReward : currentReward;
}

function rewardSpecificity(reward: string): number {
  if (/\d/.test(reward) && /%/.test(reward)) return 4;
  if (/\d/.test(reward) && /\bkr\b/i.test(reward)) return 3;
  if (/\d/.test(reward)) return 2;
  if (/^(?:\?|medlemsfordel|medlemspris)$/i.test(reward.trim())) return 0;
  return 1;
}

function extractUsblPercentageReward(text: string): string {
  const values: number[] = [];
  const percentagePattern = /(\d{1,3}(?:[,.]\d+)?)\s*(?:[-\u2013\u2014]\s*(\d{1,3}(?:[,.]\d+)?)\s*)?(?:%|prosent)(?![a-zA-ZæøåÆØÅ])/gi;

  // "15 - % rabatt" is written with a stray dash on some pages.
  for (const clause of text.replace(/(\d)\s+-\s+%/g, "$1 %").split(/[\n.;]+/).map(normalizeText)) {
    if (!isRelevantPercentageClause(clause)) continue;

    for (const match of clause.matchAll(percentagePattern)) {
      const matchedText = match[0] ?? "";
      const matchIndex = match.index ?? 0;
      if (isNoisyPercentageMatch(clause, matchIndex, matchedText)) continue;

      addPercentageValue(values, match[1]);
      addPercentageValue(values, match[2]);
    }
  }

  return formatPercentageReward(values);
}

function isRelevantPercentageClause(clause: string): boolean {
  return /\b(?:rabatt|bonus|avslag|spar|medlem|medlemspris|medlemsrabatt|fordel)\b/i.test(clause) ||
    /\bfå(?:r\s+du)?\s+(?:opptil\s+|inntil\s+)?\d{1,3}\s*%/i.test(clause);
}

function isNoisyPercentageMatch(clause: string, matchIndex: number, matchedText: string): boolean {
  const afterMatch = clause.slice(matchIndex + matchedText.length);
  const aroundMatch = clause.slice(Math.max(0, matchIndex - 24), matchIndex + matchedText.length + 48);
  return (
    /^\s+(?:mer\s+enn|mer\b|bomull|polyester|lin|ull|nylon|akryl|viskose|elastan|silke|modal|lyocell|tencel|fleece|lær|skinn|rayon|spandex|denim)\b/i.test(afterMatch) ||
    /\b(?:startbonus|bonustap|egenandel|mva|merverdiavgift|standard)\b/i.test(aroundMatch)
  );
}

function addPercentageValue(values: number[], rawValue: string | undefined): void {
  if (rawValue === undefined) return;
  const value = Number.parseFloat(rawValue.replace(",", "."));
  if (Number.isFinite(value) && value > 0 && value <= 100 && !values.includes(value)) {
    values.push(value);
  }
}

function extractUsblKrReward(text: string): string {
  const values: number[] = [];
  const patterns = [
    /\bspare?\s+(?:opptil\s+)?(?:kr\.?\s*)?(\d[\d\s.]*)\s*(?:kr|kroner)?\s*(?:[,.-]\s*[-–]?)?/gi,
    /\bkr\.?\s*(\d[\d\s]*)\s*(?:[,.-]\s*[-–]?)?\s+(?:i\s+)?(?:rabatt|avslag)\b/gi,
  ];

  for (const pattern of patterns) {
    for (const match of text.matchAll(pattern)) {
      const value = Number.parseInt((match[1] ?? "").replace(/[\s.]+/g, ""), 10);
      if (Number.isFinite(value) && value > 0) values.push(value);
    }
  }

  if (values.length === 0) return "";
  const min = Math.min(...values);
  const max = Math.max(...values);
  // "Spar 2990,-" / "kr 500 i rabatt" are savings, never a price paid.
  return min === max
    ? `${formatKrNumber(max)} kr`
    : `${formatKrNumber(min)}-${formatKrNumber(max)} kr`;
}

function extractDomainsFromUrls(urls: string[]): string[] {
  return uniqueStrings(urls.flatMap((url) => {
    const domain = extractDomainFromUrl(url);
    return domain === undefined ? [] : [domain];
  }));
}

function extractDomainFromUrl(input: string): string | undefined {
  const url = normalizeExternalUrl(input);
  if (url === undefined) return undefined;

  const parsed = parseUrl(url);
  if (parsed === undefined) return undefined;

  const domain = normalizeDomainInput(parsed.hostname);
  return isSkippedHostname(domain) ? undefined : domain;
}

function normalizeExternalUrl(input: string): string | undefined {
  const trimmedInput = input.trim();
  if (!trimmedInput || /^[/?#]/.test(trimmedInput)) return undefined;

  const parsed = parseUrl(trimmedInput) ??
    (trimmedInput.includes(".") ? parseUrl(`https://${trimmedInput}`) : undefined);
  if (parsed === undefined) return undefined;
  if (parsed.protocol !== "http:" && parsed.protocol !== "https:") return undefined;

  const domain = normalizeDomainInput(parsed.hostname);
  if (isSkippedHostname(domain)) return undefined;

  return parsed.toString();
}

export function extractDomainsFromText(text: string): string[] {
  const domains: string[] = [];
  // "Kärcher.no" is not the hostname "rcher.no": a domain must not start
  // inside a word with non-ASCII letters.
  for (const match of text.matchAll(/(?<![\p{L}\d.-])(?:[a-z0-9-]+\.)+(?:com|events|net|no|org)\b/giu)) {
    const domain = extractDomainFromUrl(match[0] ?? "");
    if (domain !== undefined) domains.push(domain);
  }
  return uniqueStrings(domains);
}

function lookupNamesForEntry(entry: BenefitEntry): string[] {
  const names = [
    entry.name,
    entry.name.replace(/\s+-\s+.*$/, ""),
    entry.name.replace(/\b(?:medlemsfordel|rabatt|bonus)\b/gi, ""),
    titleFromSlug(entry.slug),
  ];
  return uniqueTextLines(names);
}

function merchantNameForEntry(name: string, domains: string[]): string {
  if (domains.length === 1) {
    const domain = domains[0] ?? "";
    return DOMAIN_NAME_OVERRIDES[domain] ?? name;
  }
  return name;
}

function selectDomainsForEntry(name: string, domains: string[]): string[] {
  const uniqueDomains = uniqueStrings(domains);
  if (uniqueDomains.length <= 1) return uniqueDomains;

  const nameKey = normalizeKey(name);
  const matchingDomains = uniqueDomains.filter((domain) => {
    const label = normalizeKey(domain.split(".")[0] ?? domain);
    const friendlyName = normalizeKey(DOMAIN_NAME_OVERRIDES[domain] ?? "");
    return (label.length > 0 && (nameKey.includes(label) || label.includes(nameKey))) ||
      (friendlyName.length > 0 && (nameKey.includes(friendlyName) || friendlyName.includes(nameKey)));
  });

  return matchingDomains.length > 0 ? matchingDomains : uniqueDomains;
}

function htmlToLines(value: string): string[] {
  if (!value) return [];
  const normalizedHtml = value
    .replace(/<br\s*\/?>/gi, "\n")
    .replace(/<\/(?:div|h[1-6]|li|p)>/gi, "\n")
    .replace(/<(?:div|h[1-6]|li|p)\b[^>]*>/gi, "\n")
    .replace(/&quot;/g, "\"")
    .replace(/&ndash;|&mdash;/g, "-");

  return stripHtml(normalizedHtml)
    .split(/\n+/)
    .map(normalizeText)
    .filter(Boolean);
}

function contentPathFromUrl(url: string): string | undefined {
  if (!url) return undefined;
  if (url.startsWith("/")) return url.split(/[?#]/)[0] ?? url;

  const parsed = parseUrl(url);
  if (parsed === undefined) return undefined;
  const hostname = normalizeDomainInput(parsed.hostname);
  if (hostname !== "usbl.no") return undefined;
  return parsed.pathname;
}

function absoluteUsblUrl(path: string, fallbackBaseUrl: string): string {
  try {
    return new URL(path, fallbackBaseUrl || SITE_ORIGIN).toString();
  } catch {
    return `${SITE_ORIGIN}${path.startsWith("/") ? "" : "/"}${path}`;
  }
}

function isUsblBenefitPath(path: string): boolean {
  return /^\/medlemskap\/medlemsfordeler\/[^/?#]+\/?$/i.test(path);
}

function slugFromPath(path: string): string {
  return decodeURIComponent(path.replace(/\/+$/, "").split("/").pop() ?? "");
}

function titleFromSlug(slug: string): string {
  return slug
    .split(/[-_]+/)
    .filter(Boolean)
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
    .join(" ");
}

function isSkippedHostname(hostname: string): boolean {
  const normalized = normalizeDomainInput(hostname);
  return (
    SKIP_HOSTNAMES.has(normalized) ||
    normalized.endsWith(".usbl.no") ||
    [...SKIP_HOSTNAMES].some((skipped) => normalized.endsWith(`.${skipped}`))
  );
}

function isExcluded(name: string): boolean {
  const normalized = normalizeText(name).toLowerCase();
  return EXCLUDED_NAME_FRAGMENTS.some((fragment) => normalized.includes(fragment));
}

function normalizeBenefitName(value: string): string {
  return normalizeText(value)
    .replace(/^nyhet!\s*/i, "")
    .replace(/\s+[-–]\s+medlemsfordel$/i, "")
    .replace(/^\d+[\s]*%\s*rabatt\s+(?:på|hos)\s+/i, "")
    // "The Well Spa og Hotell - Få opptil 20 % rabatt" -> merchant name only.
    .replace(/\s+[-–]\s+(?:få\s+)?(?:opptil\s+|inntil\s+)?\d.*$/i, "")
    // "Nextory: strømmetjeneste for lyd- og e-bøker" -> "Nextory".
    .replace(/:\s+\p{Ll}.*$/u, "")
    .trim();
}

function normalizeText(value: string): string {
  return decodeHtmlEntities(value)
    .replace(/\u00a0/g, " ")
    .replace(/[“”]/g, "\"")
    .replace(/[«»]/g, "\"")
    .replace(/\s+/g, " ")
    .trim();
}

function normalizeKey(value: string): string {
  return normalizeText(value)
    .toLowerCase()
    .replace(/\.(?:com|no|se|dk|fi|eu|net|io|org)$/i, "")
    .replace(/[^a-z0-9æøåäöü]/g, "");
}

function decodeHtmlEntities(value: string): string {
  const namedEntities: Record<string, string> = {
    AElig: "Æ",
    Aring: "Å",
    Eacute: "É",
    Oslash: "Ø",
    aelig: "æ",
    amp: "&",
    apos: "'",
    aring: "å",
    bull: "•",
    copy: "©",
    eacute: "é",
    laquo: "«",
    mdash: "-",
    nbsp: " ",
    ndash: "-",
    oslash: "ø",
    oacute: "ó",
    quot: "\"",
    raquo: "»",
    reg: "®",
    uacute: "ú",
  };

  return value.replace(/&(#x[0-9a-f]+|#\d+|[a-zA-Z][a-zA-Z0-9]+);/g, (match, entity: string) => {
    if (entity.startsWith("#x")) {
      const codePoint = Number.parseInt(entity.slice(2), 16);
      return Number.isFinite(codePoint) ? String.fromCodePoint(codePoint) : match;
    }
    if (entity.startsWith("#")) {
      const codePoint = Number.parseInt(entity.slice(1), 10);
      return Number.isFinite(codePoint) ? String.fromCodePoint(codePoint) : match;
    }
    return namedEntities[entity] ?? match;
  });
}

function uniqueTextLines(lines: string[]): string[] {
  const seen = new Set<string>();
  const result: string[] = [];
  for (const line of lines) {
    const normalized = normalizeText(line);
    if (!normalized || seen.has(normalized)) continue;
    seen.add(normalized);
    result.push(normalized);
  }
  return result;
}

function formatKrNumber(value: number): string {
  return value.toLocaleString("nb-NO").replace(/[\u00a0\u202f]/g, " ");
}
