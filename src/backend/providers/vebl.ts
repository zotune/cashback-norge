// This file contains code to extract publicly available offer data from third-party websites.
// No proprietary or copyrighted content is included. Offers requiring authentication/login are not shown.
//
// Vebl is the housing cooperative formed when BOB and Vestbo merged; bob.no
// and vestbo.no redirect to vebl.no, and BOB's former CMS API is shut down.
//
// Source: vebl.no runs on HubSpot CMS. It exposes no public content API,
// HubDB table or JSON-LD for the benefits (every benefit is its own site
// page), so the server-rendered HTML is read:
// - the list page renders each benefit as <a data-member-benefit-card> with
//   the name, a short description and a link, either to a detail page on
//   vebl.no/medlemsfordeler/<slug> or straight to the partner's site;
// - a detail page's section.member-benefits-hero holds the benefit list and
//   the "Slik bruker du rabatten" box; later .split-media-and-text and card
//   sections can hold show-specific codes.
// "Ikke medlem enda?", rich-text sections (they list staff names, phone
// numbers and e-mail addresses) and "Relaterte fordeler" are not read.
import { CheerioCrawler, type CheerioCrawlingContext, Configuration, MemoryStorage, Request } from "crawlee";
import {
  type CashbackOffer,
  normalizeDomainInput,
  parseUrl,
  uniqueOffers,
  uniqueStrings,
} from "../../shared/cashback.js";
import { extractGratisReward, extractKrReward, extractPercentageReward } from "../../shared/reward.js";
import type { Logger } from "../logger.js";
import type { ProviderOverrides } from "../provider-overrides.js";

type VeblCheerio = CheerioCrawlingContext["$"];
type VeblElement = ReturnType<VeblCheerio>;

const SITE_ORIGIN = "https://vebl.no";
export const VEBL_LIST_URL = `${SITE_ORIGIN}/medlemsfordeler`;

export function isVeblOffer(offer: CashbackOffer): boolean {
  if (offer.provider === "vebl") return true;
  const host = parseUrl(offer.sourceUrl)?.hostname ?? "";
  return offer.provider === "rabattkode" && (host === "vebl.no" || host.endsWith(".vebl.no"));
}

const DEFAULT_TERMS = "Krever Vebl-medlemskap. Medlemsbeviset og medlemsnummeret finner du i Vebl-appen.";
const DEFAULT_MAX_DETAIL_PAGES = 60;
const LABEL_LIST = "list";
const LABEL_DETAIL = "detail";

const SKIP_HOSTNAMES = new Set([
  "vebl.no",
  "bob.no",
  "vestbo.no",
  "blimedlem.bbl.no",
  "hubspot.com",
  "hubspot.net",
  "hs-sites.com",
  "hsforms.com",
  "google.com",
  "youtube.com",
  "facebook.com",
  "instagram.com",
  "linkedin.com",
  "apps.apple.com",
  "play.google.com",
  "hudd.no",
]);

const CODE_STOPWORDS = new Set([
  "appen",
  "feltet",
  "her",
  "kassen",
  "over",
  "rabatt",
  "rabattkode",
  "vis",
]);

const NUMBER_WORDS: Record<string, string> = {
  en: "1",
  "én": "1",
  ett: "1",
  to: "2",
  tre: "3",
  fire: "4",
  fem: "5",
  seks: "6",
  sju: "7",
  syv: "7",
  atte: "8",
  åtte: "8",
  ni: "9",
  ti: "10",
  elleve: "11",
  tolv: "12",
  tretten: "13",
  fjorten: "14",
  femten: "15",
  tjue: "20",
};

const DOMAIN_NAME_OVERRIDES: Record<string, string> = {
  "bergenkino.no": "Bergen Kino",
  "dolly.no": "Dolly Dimples",
  "flipzone.no": "FlipZone",
  "flipzonefoods.no": "FoodZone",
  "fyllingsdalenteater.no": "Fyllingsdalen Teater",
  "gjensidige.no": "Gjensidige",
  "kyrre-bergen.no": "Advokatfirmaet Kyrre",
  "petterdahlas.no": "Petter Dahl Flyttebyrå",
  "monter.no": "Montér",
  "nki.no": "NKI Nettstudier",
  "power.no": "Power",
  "sportzone.no": "SportZone",
  "vestkantenopplevelser.no": "Vestkanten Opplevelser",
  "vmfesten.no": "VM-festen",
};

export type CrawlVeblInput = {
  generatedAt: string;
  logger: Logger;
  overrides: ProviderOverrides;
  /** The list page; tests serve it locally. Detail pages are read from its origin. */
  startUrl?: string;
  maxDetailPages?: number;
};

type BenefitEntry = {
  activationUrl?: string;
  description: string;
  domains: string[];
  externalUrls: string[];
  /** Lines that state the benefit itself: the hero's benefit list. */
  benefitLines: string[];
  name: string;
  slug: string;
  sourceUrl: string;
  /** Every line the terms and codes are read from. */
  textLines: string[];
};

type DiscountCode = {
  code: string;
  context: string;
};

type BenefitCard = {
  description: string;
  name: string;
  url: string;
};

export async function crawlVebl(input: CrawlVeblInput): Promise<CashbackOffer[]> {
  const listUrl = input.startUrl ?? VEBL_LIST_URL;
  const listOrigin = new URL(listUrl).origin;
  const maxDetailPages = input.maxDetailPages ?? DEFAULT_MAX_DETAIL_PAGES;
  input.logger.info(`Vebl: fetching member benefits from ${listUrl}`);

  const entries = new Map<string, BenefitEntry>();
  let cardCount = 0;
  let listFailure: string | undefined;

  const storage = new MemoryStorage({ persistStorage: false });
  const config = new Configuration();
  config.useStorageClient(storage);

  const crawler = new CheerioCrawler({
    maxConcurrency: 1,
    maxRequestRetries: 2,
    maxRequestsPerCrawl: 1 + maxDetailPages,
    navigationTimeoutSecs: 30,
    requestHandlerTimeoutSecs: 30,
    requestHandler: async ({ $, request, response }) => {
      const statusCode = response.statusCode ?? 0;
      if (statusCode < 200 || statusCode >= 300) {
        // 5xx and 429 are retried; other statuses will not change on retry.
        if (statusCode < 500 && statusCode !== 429) request.noRetry = true;
        throw new Error(`HTTP ${statusCode}`);
      }

      if (request.label === LABEL_DETAIL) {
        const slug = String(request.userData.slug ?? "");
        const entry = entries.get(slug);
        if (entry !== undefined) applyDetail($, request.loadedUrl ?? request.url, entry, input.logger);
        return;
      }

      const cards = readBenefitCards($, request.loadedUrl ?? request.url);
      if (cards.length === 0) {
        request.noRetry = true;
        throw new Error("no benefit cards (data-member-benefit-card) on the page");
      }
      cardCount = cards.length;

      const detailRequests: Request[] = [];
      for (const card of cards) {
        const path = detailPath(card.url, listOrigin);
        const slug = path !== undefined ? slugFromPath(path) : slugify(card.name);
        if (!slug || entries.has(slug)) continue;
        const externalUrls = path === undefined && isHttpUrl(card.url) ? [card.url] : [];
        entries.set(slug, {
          description: card.description,
          domains: extractDomainsFromUrls(externalUrls),
          externalUrls,
          benefitLines: [],
          name: card.name,
          slug,
          sourceUrl: path !== undefined ? new URL(path, SITE_ORIGIN).toString() : VEBL_LIST_URL,
          textLines: [card.description],
          ...(externalUrls[0] ? { activationUrl: externalUrls[0] } : {}),
        });
        if (path !== undefined && detailRequests.length < maxDetailPages) {
          detailRequests.push(new Request({
            url: new URL(path, listOrigin).toString(),
            label: LABEL_DETAIL,
            userData: { slug },
            headers: { Accept: "text/html,application/xhtml+xml" },
          }));
        }
      }
      await crawler.addRequests(detailRequests);
      input.logger.info(`Vebl: ${cards.length} benefit cards, ${detailRequests.length} detail pages`);
    },
    failedRequestHandler: async ({ request }, error) => {
      const reason = error.message.slice(0, 200);
      if (request.label === LABEL_DETAIL) {
        input.logger.warn(`Vebl: detail page ${request.url} failed (${reason}); using the list card only`);
        return;
      }
      listFailure = `${request.url} failed (${reason})`;
    },
  }, config);

  await crawler.run([new Request({
    url: listUrl,
    label: LABEL_LIST,
    headers: { Accept: "text/html,application/xhtml+xml" },
  })]);

  if (listFailure !== undefined) throw new Error(`Vebl: ${listFailure}`);
  if (cardCount === 0) throw new Error(`Vebl: ${listUrl} returned no benefit cards`);

  const offers: CashbackOffer[] = [];
  let codeOfferCount = 0;
  let membershipOfferCount = 0;

  for (const entry of entries.values()) {
    const terms = buildTerms(entry.textLines);
    // The benefit list states the benefit itself; the card's summary and the
    // rest of the page are read only when the list has no amount.
    const reward = extractVeblReward(entry.benefitLines.join("\n"), { benefitList: true }) ||
      extractVeblReward(entry.description) ||
      extractVeblReward(entry.textLines.join("\n"));
    const codes = extractDiscountCodes(entry.textLines.join("\n"));
    const overrideDomains = input.overrides.vebl?.[entry.slug] ?? [];
    const allDomains = uniqueStringsPreserveOrder([
      ...entry.domains,
      ...overrideDomains.map(normalizeDomainInput),
    ]);

    if (!reward && codes.length === 0) {
      continue;
    }

    if (allDomains.length === 0) {
      input.logger.warn(`Vebl offer has no domain: ${entry.name} (${entry.slug})`);
      continue;
    }

    const codeDomainSet = new Set(codes.flatMap((code) => selectDomainsForCode(code, allDomains)));
    const membershipDomains = selectDomainsForEntry(entry.name, allDomains)
      .filter((domain) => !codeDomainSet.has(domain));
    if (reward && membershipDomains.length > 0) {
      const activationUrl = findActivationUrlForDomains(entry.externalUrls, membershipDomains) ??
        entry.activationUrl ??
        entry.sourceUrl;
      offers.push({
        provider: "vebl",
        merchantName: merchantNameForEntry(entry.name, membershipDomains),
        domains: uniqueStrings(membershipDomains),
        reward,
        sourceUrl: entry.sourceUrl,
        activationUrl,
        terms,
        updatedAt: input.generatedAt,
      });
      membershipOfferCount++;
    }

    for (const code of codes) {
      const codeDomains = selectDomainsForCode(code, allDomains);
      if (codeDomains.length === 0) continue;

      // A code for another merchant on the page (SportZone on FlipZone's)
      // must not open the page's own partner link.
      const activationUrl = findActivationUrlForDomains(entry.externalUrls, codeDomains) ??
        `https://${codeDomains[0]}`;
      const codeReward = extractVeblReward(code.context) ||
        rewardForDomains(entry.benefitLines, codeDomains) ||
        reward;

      offers.push({
        provider: "rabattkode",
        merchantName: merchantNameForCode(entry.name, codeDomains, allDomains),
        domains: uniqueStrings(codeDomains),
        reward: codeReward || "Rabattkode",
        sourceUrl: entry.sourceUrl,
        activationUrl,
        discountCode: code.code,
        terms,
        updatedAt: input.generatedAt,
      });
      codeOfferCount++;
    }
  }

  input.logger.info(`Vebl: produced ${membershipOfferCount} membership offers and ${codeOfferCount} code offers`);
  return uniqueOffers(offers);
}

function readBenefitCards($: VeblCheerio, pageUrl: string): BenefitCard[] {
  const cards: BenefitCard[] = [];
  $("[data-member-benefit-card]").each((_, element) => {
    const card = $(element);
    const name = normalizeText(card.find(".member-benefits__card-title").first().text());
    const url = absoluteUrl(card.attr("href") ?? "", pageUrl);
    if (!name || url === undefined) return;
    cards.push({
      description: normalizeText(card.find(".member-benefits__description").first().text()),
      name,
      url,
    });
  });
  return cards;
}

function applyDetail($: VeblCheerio, pageUrl: string, entry: BenefitEntry, logger: Logger): void {
  const hero = $("section.member-benefits-hero").first();
  if (!hero.length) {
    logger.warn(`Vebl: ${pageUrl} has no member-benefits-hero section; using the list card only`);
    return;
  }

  const title = normalizeText(hero.find("h1").first().text());
  const intro = hero.find(".member-benefits-hero__intro").first().clone();
  intro.find("h1").remove();
  // Buttons ("Bestill forsikring her") are links on their own line.
  const buttonTexts = new Set(intro.find("a").toArray().map((link) => normalizeText($(link).text())));
  const introLines = readTextLines($, intro).filter((line) => !buttonTexts.has(line));
  const benefitLines = readTextLines($, hero.find(".member-benefits-hero__body-text").first())
    .filter((line) => !/^medlemsfordel(?:er)?:?$/i.test(line));
  // The "Slik bruker du rabatten" box; its badge holds the code ("Bruk
  // rabattkoden: VEBL526").
  const howToLines = [
    ...readTextLines($, hero.find(".member-benefits-hero__box-text").first()),
    ...readTextLines($, hero.find(".member-benefits-hero__badges").first()),
  ];

  const sections: VeblElement[] = [hero];
  const extraLines: string[] = [];
  $(".split-media-and-text, .cards-card__rich-text").each((_, element) => {
    const section = $(element);
    if (section.closest(".member-benefits-list, .member-benefits-hero").length) return;
    const lines = readTextLines($, section);
    if (/^ikke medlem enda/i.test(lines[0] ?? "")) return;
    sections.push(section);
    // Show descriptions are not terms; dates, codes, conditions and listed
    // facts ("Medlemsfordelene gjelder i følgende butikker: Bohus Åsane, …") are.
    const listItems = new Set(section.find("li").toArray().map((item) => normalizeText($(item).text())));
    extraLines.push(...lines.filter((line) => listItems.has(line) ||
      /\b(?:rabatt\w*|kode\w*|medlem\w*|pris\w*|gratis|gjelder|tilbud\w*|spilles|bestill\w*|oppgi)\b/i.test(line)));
  });

  const externalUrls = sections.flatMap((section) => section.find("a[href]").toArray().flatMap((link) => {
    const url = absoluteUrl($(link).attr("href") ?? "", pageUrl);
    return url !== undefined && isHttpUrl(url) && extractDomainFromUrl(url) !== undefined ? [url] : [];
  }));

  if (title) entry.name = title;
  entry.benefitLines = benefitLines;
  entry.textLines = uniqueTextLines([
    ...introLines,
    ...benefitLines,
    ...howToLines,
    ...extraLines,
  ]);
  entry.externalUrls = uniqueStringsPreserveOrder([...externalUrls, ...entry.externalUrls]);
  entry.domains = uniqueStringsPreserveOrder([
    ...extractDomainsFromUrls(entry.externalUrls),
    ...extractDomainsFromText([...introLines, ...benefitLines, ...howToLines].join("\n")),
  ]);
  if (entry.externalUrls[0] !== undefined) entry.activationUrl = entry.externalUrls[0];
}

/** Text of an element with one line per block element and <br>. */
function readTextLines($: VeblCheerio, element: VeblElement): string[] {
  if (!element.length) return [];
  const copy = element.clone();
  copy.find("script, style, svg, img, picture, noscript").remove();
  copy.find("br").replaceWith("\n");
  copy.find("p, li, h1, h2, h3, h4, h5, h6, div, section, aside").each((_, block) => {
    $(block).prepend("\n").append("\n");
  });
  return copy.text().split("\n").map(normalizeText).filter(Boolean);
}

// Detail pages live at /medlemsfordeler/<slug> on vebl.no (cards link
// www.vebl.no with ?hsLang=no); tests serve them from the list's origin.
function detailPath(url: string, listOrigin: string): string | undefined {
  const parsed = parseUrl(url);
  if (parsed === undefined) return undefined;
  if (normalizeDomainInput(parsed.hostname) !== "vebl.no" && parsed.origin !== listOrigin) return undefined;
  const slug = parsed.pathname.match(/^\/medlemsfordeler\/([a-z0-9-]+)\/?$/i)?.[1];
  return slug === undefined ? undefined : `/medlemsfordeler/${slug.toLowerCase()}`;
}

function absoluteUrl(href: string, base: string): string | undefined {
  const trimmed = href.trim();
  if (!trimmed) return undefined;
  try {
    return new URL(trimmed, base).toString();
  } catch {
    return undefined;
  }
}

function isHttpUrl(url: string): boolean {
  const protocol = parseUrl(url)?.protocol;
  return protocol === "https:" || protocol === "http:";
}

function extractDomainsFromUrls(urls: string[]): string[] {
  return uniqueStringsPreserveOrder(urls.flatMap((url) => {
    const domain = extractDomainFromUrl(url);
    return domain === undefined ? [] : [domain];
  }));
}

function extractDomainFromUrl(input: string): string | undefined {
  const trimmedInput = input.trim();
  if (!trimmedInput || /^[/?#]/.test(trimmedInput)) return undefined;

  const parsed = parseUrl(trimmedInput) ??
    (trimmedInput.includes(".") ? parseUrl(`https://${trimmedInput}`) : undefined);
  if (parsed === undefined || !parsed.hostname) return undefined;

  const domain = normalizeDomainInput(parsed.hostname);
  return isSkippedHostname(domain) ? undefined : domain;
}

function extractDomainsFromText(text: string): string[] {
  const domains: string[] = [];
  for (const match of text.matchAll(/\b(?:[a-z0-9-]+\.)+(?:com|events|net|no|org)\b/gi)) {
    const domain = extractDomainFromUrl(match[0] ?? "");
    if (domain !== undefined) domains.push(domain);
  }
  return uniqueStringsPreserveOrder(domains);
}

function isSkippedHostname(hostname: string): boolean {
  const normalized = normalizeDomainInput(hostname);
  return (
    SKIP_HOSTNAMES.has(normalized) ||
    [...SKIP_HOSTNAMES].some((skipped) => normalized.endsWith(`.${skipped}`))
  );
}

function buildTerms(lines: string[]): string {
  return uniqueTextLines([...lines, DEFAULT_TERMS]).join("\n");
}

// A code for another merchant on the same page ("15 prosent rabatt på show
// hos SportZone" on FlipZone's page) takes the rate from the line naming it.
function rewardForDomains(lines: string[], domains: string[]): string {
  const names = domains.flatMap((domain) => [
    normalizeKey(domain.split(".")[0] ?? domain),
    normalizeKey(DOMAIN_NAME_OVERRIDES[domain] ?? ""),
  ]).filter((name) => name.length >= 4);
  const matching = lines.filter((line) => names.some((name) => normalizeKey(line).includes(name)));
  return matching.length > 0 ? extractVeblReward(matching.join("\n"), { benefitList: true }) : "";
}

/**
 * With `benefitList`, every line is a stated benefit ("Du får 15 prosent på
 * alle ordinære varer"); free text otherwise only counts rates in clauses
 * about the member discount.
 */
export function extractVeblReward(text: string, options: { benefitList?: boolean } = {}): string {
  const normalized = normalizeNumberWords(text);
  const percentage = extractRelevantPercentageReward(normalized, options.benefitList === true);
  if (percentage) return percentage;

  const kr = extractKrReward(normalized);
  if (kr) return kr;

  if (/\b(?:to\s+for\s+(?:en|én|1)|2\s*(?:for|:)\s*1|to\s+billetter\s+til\s+prisen\s+av\s+(?:en|én|1))\b/i.test(normalized)) {
    return "2 for 1";
  }

  // "Garantert laveste pris … Du får også gratis befaring": the benefit is a
  // price guarantee; the free inspection is an extra, not a free product.
  if (/\b(?:garantert|garanti\s+for)\s+(?:laveste|beste)\s+pris\b/i.test(normalized)) {
    return "Medlemspris";
  }
  // "Medlemspris på strømavtale": a member price without a stated amount.
  if (/\bmedlemspris(?:er)?\b/i.test(normalized)) {
    return "Medlemspris";
  }

  return extractGratisReward(normalized);
}

function extractRelevantPercentageReward(text: string, benefitList: boolean): string {
  const clauses = text
    .split(/[\n.;]+/)
    .map(normalizeText)
    .filter(Boolean);
  const preferredClauses = clauses.filter((clause) => {
    return (benefitList || /\b(?:vebl|medlem|medlemsrabatt|rabatt|fordel)\b/i.test(clause)) &&
      !/\b(?:cash-?back|kundeklubb|ytterligere)\b/i.test(clause);
  });

  return extractPercentageReward(preferredClauses.join("\n")) ||
    extractPercentageReward(text);
}

function normalizeNumberWords(text: string): string {
  return text.replace(
    /\b(en|én|ett|to|tre|fire|fem|seks|sju|syv|atte|åtte|ni|ti|elleve|tolv|tretten|fjorten|femten|tjue)\s+prosent\b/gi,
    (match, word: string) => `${NUMBER_WORDS[word.toLowerCase()] ?? match} prosent`,
  );
}

export function extractDiscountCodes(text: string): DiscountCode[] {
  const codes: DiscountCode[] = [];
  const patterns = [
    /\b(?:rabattkupong-?kode|rabattkoden?|rabattkode|medlemskode|promokoden?|koden)\s*(?::|=)?\s*["'«“]([^"'»”]+)["'»”]/gi,
    /\b(?:rabattkupong-?kode|rabattkoden?|medlemskode|promokoden?|koden)\s*:\s*([A-Za-zÆØÅæøå0-9][A-Za-zÆØÅæøå0-9._-]{1,})/gi,
    /\bmedlemskode\s+([A-ZÆØÅ0-9][A-ZÆØÅ0-9._-]{2,})\b/g,
  ];

  for (const pattern of patterns) {
    for (const match of text.matchAll(pattern)) {
      const rawCode = (match[1] ?? "").replace(/[.,:;!?]+$/g, "");
      if (!isLikelyDiscountCode(rawCode)) continue;
      const context = sentenceAround(text, match.index ?? 0);
      codes.push({ code: rawCode, context });
    }
  }

  const seen = new Set<string>();
  return codes.filter((code) => {
    const key = code.code.toUpperCase();
    if (seen.has(key)) return false;
    seen.add(key);
    return true;
  });
}

function isLikelyDiscountCode(code: string): boolean {
  const normalized = code.trim();
  if (normalized.length < 3) return false;
  if (CODE_STOPWORDS.has(normalized.toLowerCase())) return false;
  return /^[A-Za-zÆØÅæøå0-9][A-Za-zÆØÅæøå0-9._-]*$/.test(normalized);
}

function sentenceAround(text: string, index: number): string {
  const start = Math.max(
    text.lastIndexOf("\n", index),
    text.lastIndexOf(".", index),
  );
  const nextNewline = text.indexOf("\n", index);
  const nextPeriod = text.indexOf(".", index);
  const endCandidates = [nextNewline, nextPeriod].filter((value) => value !== -1);
  const end = endCandidates.length > 0 ? Math.min(...endCandidates) : text.length;
  return normalizeText(text.slice(start + 1, end));
}

function selectDomainsForEntry(name: string, domains: string[]): string[] {
  const uniqueDomains = uniqueStringsPreserveOrder(domains);
  if (uniqueDomains.length <= 1) return uniqueDomains;

  const nameKey = normalizeKey(name);
  const exactDomains = uniqueDomains.filter((domain) => {
    const domainKey = normalizeKey(domain.split(".")[0] ?? domain);
    const friendlyName = normalizeKey(DOMAIN_NAME_OVERRIDES[domain] ?? "");
    return domainKey === nameKey || friendlyName === nameKey;
  });
  if (exactDomains.length > 0) return exactDomains;

  const matchingDomains = uniqueDomains.filter((domain) => {
    const domainKey = normalizeKey(domain.split(".")[0] ?? domain);
    const friendlyName = normalizeKey(DOMAIN_NAME_OVERRIDES[domain] ?? "");
    return (domainKey.length > 0 && (nameKey.includes(domainKey) || domainKey.includes(nameKey))) ||
      (friendlyName.length > 0 && (nameKey.includes(friendlyName) || friendlyName.includes(nameKey)));
  });

  return matchingDomains.length > 0 ? matchingDomains : uniqueDomains;
}

function selectDomainsForCode(code: DiscountCode, domains: string[]): string[] {
  const uniqueDomains = uniqueStringsPreserveOrder(domains);
  if (uniqueDomains.length <= 1) return uniqueDomains;

  const codeContext = normalizeKey(`${code.code} ${code.context}`);
  const matchingDomains = uniqueDomains.filter((domain) => {
    const label = normalizeKey(domain.split(".")[0] ?? domain);
    const friendlyName = normalizeKey(DOMAIN_NAME_OVERRIDES[domain] ?? "");
    return (label && codeContext.includes(label)) ||
      (friendlyName && codeContext.includes(friendlyName));
  });

  return matchingDomains;
}

function merchantNameForCode(
  entryName: string,
  codeDomains: string[],
  allDomains: string[],
): string {
  if (codeDomains.length === 1) {
    const domain = codeDomains[0];
    if (domain !== undefined) {
      return DOMAIN_NAME_OVERRIDES[domain] ?? (allDomains.length > 1 ? titleFromDomain(domain) : entryName);
    }
  }
  return entryName;
}

function merchantNameForEntry(entryName: string, domains: string[]): string {
  return domains.length === 1
    ? DOMAIN_NAME_OVERRIDES[domains[0] ?? ""] ?? entryName
    : entryName;
}

function findActivationUrlForDomains(
  urls: string[],
  domains: string[],
): string | undefined {
  return urls.find((url) => {
    const domain = extractDomainFromUrl(url);
    return domain !== undefined && domains.some((candidate) => {
      return domain === candidate || domain.endsWith(`.${candidate}`);
    });
  });
}

function titleFromDomain(domain: string): string {
  const label = domain.split(".")[0] ?? domain;
  return label
    .split(/[-_]+/)
    .filter(Boolean)
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
    .join(" ");
}

function normalizeText(value: string): string {
  return value
    .replace(/ /g, " ")
    .replace(/[“”]/g, "\"")
    .replace(/[«»]/g, "\"")
    .replace(/\s+/g, " ")
    .replace(/\s+([.,;:!?])/g, "$1")
    .trim();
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

function uniqueStringsPreserveOrder(values: string[]): string[] {
  const seen = new Set<string>();
  const result: string[] = [];
  for (const value of values) {
    const normalized = value.trim();
    if (!normalized || seen.has(normalized)) continue;
    seen.add(normalized);
    result.push(normalized);
  }
  return result;
}

function slugFromPath(path: string): string {
  const cleanPath = path.split("?")[0]?.replace(/\/+$/, "") ?? path;
  return slugify(cleanPath.split("/").filter(Boolean).pop() ?? cleanPath);
}

function slugify(value: string): string {
  return normalizeText(value)
    .toLowerCase()
    .normalize("NFKD")
    .replace(/[̀-ͯ]/g, "")
    .replace(/æ/g, "ae")
    .replace(/ø/g, "o")
    .replace(/å/g, "a")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

function normalizeKey(value: string): string {
  return normalizeText(value)
    .toLowerCase()
    .replace(/æ/g, "ae")
    .replace(/ø/g, "o")
    .replace(/å/g, "a")
    .replace(/[^a-z0-9]/g, "");
}
