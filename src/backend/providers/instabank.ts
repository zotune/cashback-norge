import { Configuration, ErrorTracker, HttpCrawler, MemoryStorage } from "crawlee";
import { load, type CheerioAPI } from "cheerio";
import { type CashbackOffer, isRecord, stripHtml } from "../../shared/cashback.js";
import { extractPercentageReward, extractUpToPercentageReward } from "../../shared/reward.js";
import { INSTABANK_CARD_URL, INSTABANK_DISCOUNTS_URL, INSTABANK_INTEREST_NOTICE, INSTABANK_PREPAYMENT_NOTICE, osloDate } from "../../shared/card-benefits.js";
import type { Logger } from "../logger.js";

// Public rel="alternate" application/json links on the two product pages.
// WordPress supplies rendered HTML, not structured rates. Validate the page
// identity and use the same parser for the API and its canonical HTML fallback.
const DISCOUNTS_API = "https://instabank.no/wp-json/wp/v2/pages/7608";
const CARD_API = "https://instabank.no/wp-json/wp/v2/pages/2222";
const MONTHS = ["januar", "februar", "mars", "april", "mai", "juni", "juli", "august", "september", "oktober", "november", "desember"];
type CalendarMonth = { year: number; month: number; reward: string; category: string; mcc: string };
type Calendar = { months: CalendarMonth[]; green: string; terms: string[] };

export type FetchInstabankInput = {
  generatedAt: string;
  logger: Logger;
  startUrl?: string;
  cardUrl?: string;
  discountsApiUrl?: string;
  cardApiUrl?: string;
};

function renderedPage(body: string, expectedUrl: string): string {
  const page: unknown = JSON.parse(body);
  if (!isRecord(page) || page.status !== "publish" || page.type !== "page" ||
    typeof page.link !== "string" || page.link.replace(/\/$/, "") !== expectedUrl.replace(/\/$/, "") ||
    !isRecord(page.content) || page.content.protected === true ||
    typeof page.content.rendered !== "string" || !page.content.rendered.trim()) {
    throw new Error(`Instabank: expected public WordPress page for ${expectedUrl} with content.rendered`);
  }
  return page.content.rendered;
}

export async function fetchInstabank(input: FetchInstabankInput): Promise<CashbackOffer[]> {
  const startUrl = input.startUrl ?? INSTABANK_DISCOUNTS_URL;
  const cardUrl = input.cardUrl ?? INSTABANK_CARD_URL;
  // CLI overrides and local fixtures must never also contact the live bank.
  const sources = [
    { kind: "discounts", url: startUrl, api: input.discountsApiUrl ?? (startUrl === INSTABANK_DISCOUNTS_URL ? DISCOUNTS_API : undefined) },
    { kind: "card", url: cardUrl, api: input.cardApiUrl ?? (cardUrl === INSTABANK_CARD_URL ? CARD_API : undefined) },
  ];
  const config = new Configuration();
  config.useStorageClient(new MemoryStorage({ persistStorage: false }));
  let calendar: Calendar | undefined;
  let costs: string | undefined;
  const failures: string[] = [];
  const crawler = new HttpCrawler({
    maxConcurrency: 1, maxRequestsPerCrawl: 4, maxRequestRetries: 2,
    additionalMimeTypes: ["application/json"],
    useSessionPool: false, ignoreSslErrors: false,
    navigationTimeoutSecs: 30, requestHandlerTimeoutSecs: 30,
    requestHandler: async ({ body, request, response }) => {
      const status = response.statusCode ?? 0;
      if (status < 200 || status >= 300) {
        if ([401, 403, 404].includes(status)) request.noRetry = true;
        // A redirect that is not followed names its target, so a block page
        // or region redirect in GitHub Actions can be told apart.
        const location = response.headers.location;
        throw new Error(`Instabank: HTTP ${status} for ${request.url}${location ? ` (Location: ${String(location).slice(0, 200)})` : ""}`);
      }
      const { kind, fallback } = request.userData;
      const text = body.toString();
      const $ = load(fallback ? renderedPage(text, fallback) : text);
      $("script, style, nav, header, footer").remove();
      if (kind === "discounts") calendar = readCalendar($, input.generatedAt, Boolean(fallback));
      else costs = readCosts($, input.logger);
      input.logger.info(`Instabank: parsed ${kind} from ${fallback ? "WordPress API" : "HTML"} ${request.url}`);
    },
    failedRequestHandler: async ({ request, crawler: queue }, error) => {
      const message = `Instabank: ${request.url} failed after retries (${error.message.slice(0, 500)})`;
      const { kind, fallback } = request.userData;
      if (fallback) {
        input.logger.warn(`${message}; trying HTML ${fallback}`);
        await queue.addRequests([{ url: fallback, userData: { kind } }]);
        return;
      }
      failures.push(message);
      input.logger.warn(message);
    },
  }, config);
  crawler.stats.errorTracker = new ErrorTracker({ showErrorMessage: false });
  crawler.stats.errorTrackerRetry = new ErrorTracker({ showErrorMessage: false });
  input.logger.info(`Instabank: fetching public discount calendar and card costs from ${startUrl}`);
  await crawler.run(sources.map(({ kind, url, api }) => ({ url: api ?? url, userData: { kind, fallback: api ? url : undefined } })));
  if (calendar === undefined || costs === undefined) throw new Error(`Instabank: incomplete calendar or card terms; ${failures.join("; ")}`);
  const commonTerms = [
    "Betal med Instabank kredittkort. Rabatten trekkes automatisk fra neste faktura.",
    "MCC/bransjekoden som betalingsmottakeren er registrert med avgjør om et kjøp kvalifiserer. Vi kjenner ikke butikkens faktiske MCC-kode.",
    ...calendar.terms, costs, INSTABANK_INTEREST_NOTICE, INSTABANK_PREPAYMENT_NOTICE,
    `Kilde: ${INSTABANK_DISCOUNTS_URL}\nKort og priser: ${INSTABANK_CARD_URL}`,
  ].join("\n");
  const base = {
    provider: "instabank", domains: [], activationUrl: INSTABANK_CARD_URL,
    sourceUrl: INSTABANK_DISCOUNTS_URL, updatedAt: input.generatedAt,
  };
  const offers: CashbackOffer[] = calendar.months.map((month) => {
    const period = `${month.year}-${String(month.month).padStart(2, "0")}`;
    const validFrom = `${period}-01`;
    const lastDay = new Date(Date.UTC(month.year, month.month, 0)).getUTCDate();
    const validUntil = `${period}-${lastDay}`;
    return {
      ...base, merchantName: `Instabank · ${MONTHS[month.month - 1]} ${month.year}`, reward: month.reward,
      cardBenefit: { kind: "monthly", category: month.category, validFrom, validUntil },
      terms: [`${month.reward} · ${month.category}`, `Gyldig ${validFrom} til ${validUntil}.`,
        month.mcc ? `Bransjevilkår/MCC: ${month.mcc}` : "Se bankens kategori- og MCC-vilkår.", commonTerms].join("\n"),
    };
  });
  offers.push({
    ...base, merchantName: "Instabank · fast grønn rabatt", reward: calendar.green,
    cardBenefit: { kind: "ongoing", category: "kollektivtransport og elbillading" },
    terms: [`${calendar.green} på kollektivtransport eller elbillading, etter bankens vilkår. Dette er en egen kategori; ikke ekstra rabatt på sportsutstyr eller andre månedsvarer.`, commonTerms].join("\n"),
  });
  input.logger.info(`Instabank: ${offers.length} card benefits (${calendar.months.length} calendar months and 1 ongoing benefit), no inferred merchant domains`);
  return offers;
}

function readCalendar($: CheerioAPI, generatedAt: string, fromApi: boolean): Calendar {
  const today = osloDate(new Date(generatedAt));
  const year = Number(today.slice(0, 4));
  const months = new Map<number, CalendarMonth>();
  // Elementor's public semantic icon boxes contain the complete calendar,
  // including hidden calendar rows. No deploy-specific ids or script execution.
  $(".elementor-icon-box-content").each((_index, element) => {
    const heading = clean($(element).find("h3").text()).toLowerCase().replace(/:$/, "");
    const month = MONTHS.indexOf(heading) + 1;
    if (!month) return;
    const description = clean($(element).find(".elementor-icon-box-description").text());
    const reward = extractUpToPercentageReward(description);
    const category = description.replace(/^(?:(?:opptil|inntil)\s+)?\d+(?:[.,]\d+)?\s*%\s*(?:rabatt\s*)?(?:på\s*)?(?:alt\s+av\s*)?/i, "").trim();
    if (!reward || !category) throw new Error(`Instabank: invalid calendar benefit for ${heading}`);
    const existing = months.get(month);
    if (existing && (existing.reward !== reward || existing.category !== category)) throw new Error(`Instabank: conflicting calendar entries for ${heading}`);
    months.set(month, { year, month, reward, category, mcc: "" });
  });
  if (months.size !== 12) throw new Error(`Instabank: expected 12 calendar months, found ${months.size}`);
  // The dated announcement is updated before the annual calendar. In November
  // 2026 it says 3 % on online shopping while the calendar still says 5 %.
  // Read only that sentence, so the separate green 5 % benefit cannot take over.
  const announcements = new Map<number, { year: number; month: number; reward: string; category: string | undefined }>();
  const dated = new RegExp(`^I\\s+(${MONTHS.join("|")})\\s+(20\\d{2})\\s+gir vi deg\\s+(.+?)(?:[.!?](?:\\s|$)|$)`, "i");
  $("p").each((_index, element) => {
    const line = clean($(element).text());
    const match = line.match(dated);
    if (!match) return;
    const announcedYear = Number(match[2]);
    if (announcedYear !== year && announcedYear !== year + 1) return;
    const month = MONTHS.indexOf(match[1]!.toLowerCase()) + 1;
    const period = announcedYear * 100 + month;
    const description = match[3]!.split(/\s+når du betaler\b/i)[0]!;
    const reward = extractUpToPercentageReward(description);
    if (!reward || reward.includes("-")) throw new Error(`Instabank: invalid dated announcement for ${match[1]}`);
    const category = description.match(/%\s*(?:rabatt\s*)?på\s+(.+)$/i)?.[1]?.trim();
    const existing = announcements.get(period);
    if (existing && (existing.reward !== reward || existing.category !== category)) {
      throw new Error(`Instabank: conflicting dated announcements for ${match[1]}`);
    }
    announcements.set(period, { year: announcedYear, month, reward, category });
  });
  if (![...announcements.values()].some((entry) => entry.year === year)) {
    throw new Error("Instabank: current calendar year could not be verified from the monthly announcement");
  }
  // The WordPress response may still be cached across midnight. Check the
  // canonical page for a dated correction before relying on its annual table.
  if (fromApi && !announcements.has(year * 100 + Number(today.slice(5, 7)))) {
    throw new Error(`Instabank: API has no dated announcement for ${today.slice(0, 7)}`);
  }
  // The calendar and MCC table have no year of their own. A preview for next
  // year must provide its own dated rate AND category, even for a familiar month.
  const previews: CalendarMonth[] = [];
  for (const announcement of announcements.values()) {
    if (announcement.year !== year) {
      if (announcement.category) previews.push({ ...announcement, category: announcement.category, mcc: "" });
      continue;
    }
    const entry = months.get(announcement.month)!;
    entry.reward = announcement.reward;
    if (announcement.category) entry.category = announcement.category;
  }
  $(".elementor-widget-text-editor").each((_index, element) => {
    const description = clean($(element).html() ?? "");
    const heading = description.match(new RegExp(`^(${MONTHS.join("|")}):`, "i"));
    if (!heading) return;
    const entry = months.get(MONTHS.indexOf(heading[1]!.toLowerCase()) + 1);
    if (entry) entry.mcc = description;
  });
  const greenDescription = $("p").toArray().map((element) => clean($(element).text()))
    .find((line) => /fast.*rabatt/i.test(line) && /kollektiv/i.test(line) && /elbillading/i.test(line));
  const green = extractPercentageReward(greenDescription ?? "");
  if (!green) throw new Error("Instabank: current ongoing green benefit not found");
  const terms = [...new Set($("li").toArray().map((element) => clean($(element).text()))
    .filter((line) => /maks rabatt pr (?:måned|år)|retur av kjøp|ikke rabatt ved|feil MCC|annen MCC/i.test(line)))];
  if (!terms.some((line) => /maks rabatt pr måned/i.test(line)) || !terms.some((line) => /maks rabatt pr år/i.test(line))) {
    throw new Error("Instabank: monthly or yearly rebate cap missing");
  }
  return { months: [...months.values(), ...previews].sort((a, b) => a.year - b.year || a.month - b.month), green, terms };
}

function readCosts($: CheerioAPI, logger: Logger): string {
  const text = clean($("body").html() ?? "");
  const fee = text.match(/Termingebyr\s+(\d+(?:[.,]\d+)?)\s*kr/i)?.[1];
  const rate = text.match(/Nominell rente\s+(\d+(?:[.,]\d+)?)\s*%/i)?.[1];
  const fx = text.match(/Valutapåslag\s+(\d+(?:[.,]\d+)?)\s*%/i)?.[1];
  if (!fee || !rate || !/ikke har en rentefri periode|ingen rentefri periode/i.test(text)) {
    throw new Error("Instabank: current interest-free-period statement, interest rate or term fee missing");
  }
  // The ad must show the bank's current example, so it is its own line (getInstabankExample).
  const example = text.match(/effektiv rente\s*(\d+(?:[.,]\d+)?)\s*%,?\s*(\d[\d ]*)\s*kr,?\s*o\/\s*(\d+)\s*år,?\s*kostnad:?\s*\d[\d ]*\s*kr,?\s*totalt:?\s*(\d[\d ]*)\s*kr/i);
  if (!example) logger.warn("Instabank: the card page has no loan example in the known form; the ad uses the built-in one");
  const exampleLine = example ? `\nEff. rente ${example[1]} %, ${example[2]!.trim()} kr/${example[3]} år, totalt ${example[4]!.trim()} kr.` : "";
  return `${rate} % nominell rente. Termingebyr ${fee} kr.${fx ? ` Valutapåslag ${fx} %.` : ""} Rabattgrenser gjelder samlet, ikke per kjøp. Renter og gebyrer kan spise opp rabatten.${exampleLine}`;
}

function clean(text: string): string { return stripHtml(text).replace(/\s+/g, " ").trim(); }
