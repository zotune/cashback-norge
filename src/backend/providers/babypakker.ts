import { load, type CheerioAPI } from "cheerio";
import { uniqueOffers, type CashbackOffer } from "../../shared/cashback.js";
import { cleanPromotionText as clean, readFreePromotion } from "../../shared/free-promotions.js";
import type { FreeOffersInput } from "./free-offers.js";
import { crawlPromotionDocuments } from "./promotion-crawler.js";
import { promotionDomains } from "./promotion-domains.js";

export const BABYPAKKER_LIST = "https://babypakker.no/babypakker";
const LIMIT = 60;

// Babypakker.no has no public API: /api/ and its affiliate links (/link/) are closed to
// crawlers in robots.txt, and JSON-LD only has the article's heading and dates. The list
// page gives shop, gift, postage and conditions; each gift's own page adds who can get it,
// lock-in and the date it was last updated. No images are used.
export type BabyGift = {
  merchantName: string;
  title: string;
  description: string;
  /** "Gratis" or "0 kr". Cards without it are discounts, not gifts. */
  price: string;
  postage: string;
  value: string;
  condition: string;
  url: string;
};

export async function fetchBabypakker(input: FreeOffersInput): Promise<CashbackOffer[]> {
  let gifts: BabyGift[] = [];
  const read = new Set<string>();
  const offers: CashbackOffer[] = [];
  try {
    await crawlPromotionDocuments({
      name: "Babypakker", startUrl: input.startUrl ?? BABYPAKKER_LIST, logger: input.logger, maxRequests: LIMIT + 1,
      ...(input.timeoutSecs === undefined ? {} : { timeoutSecs: input.timeoutSecs }),
      read: (body, url, kind) => {
        if (kind === "page") {
          gifts = readBabyGifts(body, url).slice(0, LIMIT);
          return { next: gifts.map((gift) => ({ url: gift.url, kind: "gift" })) };
        }
        const gift = gifts.find((candidate) => candidate.url === url);
        const offer = gift && readBabyOffer(body, gift, input);
        read.add(url);
        if (offer !== undefined) offers.push(offer);
        return undefined;
      },
    });
  } catch (error) {
    // The conditions are on the gift's own page, so a gift whose page failed is left out.
    if (read.size === 0 || read.size < gifts.length / 2) throw error;
    input.logger.warn(`Babypakker: ${gifts.length - read.size} of ${gifts.length} gift pages could not be read and are left out`);
  }
  if (offers.length === 0) throw new Error("Babypakker: no gifts found (page format changed?)");
  input.logger.info(`Babypakker: ${offers.length} gifts (${offers.filter((offer) => offer.promotion?.priceNok === 0).length} free, ${offers.filter((offer) => offer.domains.length > 0).length} with verified merchant domains)`);
  return uniqueOffers(offers);
}

export function readBabyGifts(html: string, pageUrl: string): BabyGift[] {
  const $ = load(html);
  const cards = $("article.product-card").toArray();
  const gifts = cards.flatMap((element): BabyGift[] => {
    const card = $(element);
    const text = (selector: string): string => clean(card.find(selector).first().text());
    const facts = card.find(".product-card__facts li").toArray().map((item) => clean($(item).text()));
    const fact = (label: string): string => facts.find((item) => item.startsWith(label))?.slice(label.length).trim() ?? "";
    const href = card.find("a.product-card__link").attr("href");
    const url = href === undefined ? undefined : giftUrl(href, pageUrl);
    const gift = {
      merchantName: text(".product-card__company"), title: text(".product-card__title"), description: text(".product-card__desc"),
      price: facts.find((item) => /^(?:gratis|0 kr)$/i.test(item)) ?? "",
      postage: fact("Frakt"), value: fact("Verdi"), condition: text(".product-card__condition"),
    };
    return url === undefined || !gift.merchantName || !gift.title || !gift.price ? [] : [{ ...gift, url }];
  });
  // Discounts without a free price are expected; most cards missing it means a changed page.
  if (gifts.length < cards.length / 2 || cards.length === 0) {
    throw new Error(`Babypakker: only ${gifts.length} of ${cards.length} cards had shop, gift and price (page format changed?)`);
  }
  return [...new Map(gifts.map((gift) => [gift.url, gift])).values()];
}

/** The gift's own page on the same site, never the affiliate link behind the button. */
function giftUrl(href: string, pageUrl: string): string | undefined {
  try {
    const url = new URL(href, pageUrl);
    return url.origin === new URL(pageUrl).origin && /^\/(?:[a-z0-9-]+)\/[a-z0-9-]+$/.test(url.pathname) && !url.pathname.startsWith("/link/")
      ? `${url.origin}${url.pathname}` : undefined;
  } catch { return undefined; }
}

export function readBabyOffer(html: string, gift: BabyGift, input: FreeOffersInput): CashbackOffer | undefined {
  const $ = load(html);
  if ($("h1").length === 0) throw new Error("gift page without a heading (page format changed?)");
  if ($(".product-page--ended, .product-page__ended").length > 0) return undefined;
  const lead = clean($(".product-page__lead").first().text());
  const conditions = clean($(".product-page__terms-short").first().text());

  const purchase = /krever kjøp/i.test(gift.condition) || /(?<!\b(?:ingen|uten)\s)kjøpe?s?plikt/i.test(conditions);
  const committed = /abonnement/i.test(gift.condition) || /(?<!\b(?:ingen|uten)\s)bindingstid|løpende abonnement/i.test(conditions);
  // A gift that starts a paid subscription is not "79 kr", even when only postage is due today.
  const promotion = readFreePromotion(`${gift.title}. Gratis`, purchase || (committed && !gift.postage) ? "ved kjøp"
    : gift.postage ? `Frakt ${gift.postage}` : "");
  if (promotion === undefined) return undefined;

  const updated = lastUpdated($);
  const terms = [
    gift.title,
    ...(gift.condition ? [`${gift.condition}.`] : []),
    ...(conditions ? [`Vilkår: ${conditions}`] : []),
    lead || gift.description,
    ...(gift.postage ? [`Frakt: ${gift.postage}`] : []),
    ...(gift.value ? [`Oppgitt verdi: ${gift.value}`] : []),
    ...(updated ? [`Sist oppdatert hos kilden: ${updated}`] : []),
    "Kilde: babypakker.no. Ikke kontrollert av Cashback Norge.",
    "Gave, ikke cashback. Se vilkårene hos butikken før du bestiller.",
  ];
  return {
    provider: "babypakker", merchantName: gift.merchantName,
    domains: promotionDomains({ ...input, provider: "babypakker", merchantName: gift.merchantName, destination: "" }),
    reward: promotion.priceNok === 0 ? "0 kr totalsum" : "Gave",
    promotion: { ...promotion, id: new URL(gift.url).pathname.split("/").at(-1)! },
    sourceUrl: gift.url, activationUrl: gift.url, terms: [...new Set(terms.filter(Boolean))].join("\n"), updatedAt: input.generatedAt,
  };
}

function lastUpdated($: CheerioAPI): string | undefined {
  for (const script of $("script[type='application/ld+json']").toArray()) {
    const date = $(script).text().match(/"dateModified"\s*:\s*"(\d{4})-(\d{2})-(\d{2})/);
    if (date) return `${date[3]}.${date[2]}.${date[1]}`;
  }
  return undefined;
}
