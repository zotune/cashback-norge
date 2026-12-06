import { findMobilePriceMatches } from "./mobile-price-match.js";
import type {
  GetPriceMatchForProductMessage,
  PriceMatchOffer,
  PriceMatchProgress,
} from "./extension-messages.js";
import { findAllKeyShopPriceMatch } from "./allkeyshop-price-match.js";
import { findElectricityPriceMatches, isElectricityPriceMatchUrl } from "./electricity-price-match.js";
import {
  findGgDealsPriceMatch,
  type GgDealsPriceMatchOptions,
} from "./ggdeals-price-match.js";
import { findGodprisPriceMatch } from "./godpris-price-match.js";
import {
  buildProductMatchAnchor,
  hasMatchingModelNumberToken,
  hasProductVariantConflict,
} from "./product-match.js";
import {
  findIsthereanydealPriceMatch,
  isItadGameStoreProductUrl,
} from "./isthereanydeal-price-match.js";
import { findEnhverPriceMatch } from "./enhver-price-match.js";
import { findKassalPriceMatch } from "./kassal-price-match.js";
import { findEtilbudsavisPriceMatch } from "./etilbudsavis-price-match.js";
import { findKlarnaPriceMatch } from "./klarna-price-match.js";
import {
  isLikelySameProductTitle,
  scoreProductTitleAgainstSearchTerm,
} from "./product-title-match.js";
import {
  findPrisjaktPriceMatch,
  type JsonRequest,
} from "./prisjakt-price-match.js";
import { findPrisradarPriceMatch } from "./prisradar-price-match.js";
import { findPokeprisPriceMatch, isPokeprisProductUrl } from "./pokepris-price-match.js";
import { excludeVerifiedPreorders, type VerifiedPriceMatchAvailability } from "./price-match-availability.js";
import { findSesumPriceMatch } from "./sesum-price-match.js";
import { findPowerUserRating } from "./power-reviews.js";
import { findTekReview, refreshTekCritic } from "./tek-reviews.js";
import { findGtinStoreRatings } from "./store-reviews.js";
import { isAccessoryMismatch } from "./product-reviews.js";
import { findPriceMatchHistory, minPlausibleDealLow, plausiblePriceHistory, type DealPriceHistory } from "./deal-price-history.js";
import { PRISJAKT_PRICE_HISTORY_URL, prisjaktPriceHistoryBody, readPrisjaktAllTimeHistory, readPrisjaktHistoryVariantIds } from "./prisjakt-deal-details.js";
import { klarnaReviewsUrl, readJsonLdUserRating, readPrisjaktShopRatings, readKlarnaProReviews, readKlarnaUserReviews } from "./product-reviews.js";
import {
  findTaxfreePriceMatch,
  findVinmonopoletPriceMatch,
  isTaxfreeProductUrl,
  isVinmonopoletProductUrl,
} from "./taxfree-price-match.js";

type TextRequest = (
  url: string,
  init?: {
    method?: string;
    headers?: Record<string, string>;
    body?: string;
    credentials?: RequestCredentials;
  },
) => Promise<string | undefined>;

const MIN_ALLOWED_PRODUCT_TITLE_MATCH_SCORE = 0.45;

export type PriceMatchRuntimeOptions = {
  ggDeals?: GgDealsPriceMatchOptions;
  /** Partial results for product pages while sources answer; never called after the result resolves. */
  onProgress?: (progress: PriceMatchProgress) => void;
};

export async function findPriceMatches(
  message: GetPriceMatchForProductMessage,
  requestJson?: JsonRequest,
  requestText?: TextRequest,
  options: PriceMatchRuntimeOptions = {},
): Promise<PriceMatchOffer[]> {
  if (message.mobile === true) return findMobilePriceMatches(message, requestJson);
  if (isElectricityPriceMatchUrl(message.url)) {
    return findElectricityPriceMatches(message, requestJson);
  }
  if (isVinmonopoletProductUrl(message.url)) {
    const taxfreeOffer = await ignorePriceMatchFailure(findTaxfreePriceMatch(message, requestJson));
    return taxfreeOffer !== undefined ? [taxfreeOffer] : [];
  }

  if (isTaxfreeProductUrl(message.url)) {
    const vinmonopoletOffer = await ignorePriceMatchFailure(findVinmonopoletPriceMatch(message, requestJson));
    return vinmonopoletOffer !== undefined ? [vinmonopoletOffer] : [];
  }

  if (isItadGameStoreProductUrl(message.url) || isItadGameStoreProductUrl(message.productUrl)) {
    const [isthereanydealOffer, ggDealsOffer, allKeyShopOffer] = await Promise.all([
      ignorePriceMatchFailure(findIsthereanydealPriceMatch(message, requestJson, requestText)),
      ignorePriceMatchFailure(findGgDealsPriceMatch(message, requestJson, requestText, options.ggDeals)),
      ignorePriceMatchFailure(findAllKeyShopPriceMatch(message, requestJson, requestText)),
    ]);
    return sortPriceMatchOffers([isthereanydealOffer, ggDealsOffer, allKeyShopOffer]
      .filter((offer): offer is PriceMatchOffer => offer !== undefined));
  }

  const verifiedAvailability: VerifiedPriceMatchAvailability[] = [];
  const progress = createPriceMatchProgress(options.onProgress, (round) => assemblePriceMatchOffers(
    message, round, withoutProductVariantConflict(round.klarna, buildProductMatchAnchor(message)) ?? round.klarna, {}, verifiedAvailability,
  ).allowedOffers);
  const [prisjaktOffer, godprisOffer, klarnaOffer, prisradarOffer, isthereanydealOffer, taxfreeOffer, sesumOffer, enhverOffer, kassalOffer, pokeprisOffer, etilbudsavisOffer] = await Promise.all([
    progress.track("prisjakt", ignorePriceMatchFailure(findPrisjaktPriceMatch(message, requestJson))),
    progress.track("godpris", ignorePriceMatchFailure(findGodprisPriceMatch(message, requestJson, requestText))),
    progress.track("klarna", ignorePriceMatchFailure(findKlarnaPriceMatch(message, requestJson))),
    progress.track("prisradar", ignorePriceMatchFailure(findPrisradarPriceMatch(message, requestJson, requestText))),
    progress.track("isthereanydeal", ignorePriceMatchFailure(findIsthereanydealPriceMatch(message, requestJson, requestText))),
    progress.track("taxfree", ignorePriceMatchFailure(findTaxfreePriceMatch(message, requestJson))),
    progress.track("sesum", ignorePriceMatchFailure(findSesumPriceMatch(message, requestText))),
    progress.track("enhver", ignorePriceMatchFailure(findEnhverPriceMatch(message, requestJson, requestText))),
    progress.track("kassal", ignorePriceMatchFailure(findKassalPriceMatch(message, requestText))),
    progress.track("pokepris", ignorePriceMatchFailure(findPokeprisPriceMatch(message, requestText, { requestJson, useCatalog: true, onVerifiedAvailability: (fact) => verifiedAvailability.push(fact) }))),
    progress.track("etilbudsavis", ignorePriceMatchFailure(findEtilbudsavisPriceMatch(message, requestJson))),
  ]);
  const firstRound: FirstRoundPriceMatches = {
    prisjakt: prisjaktOffer, godpris: godprisOffer, klarna: klarnaOffer, prisradar: prisradarOffer, isthereanydeal: isthereanydealOffer,
    taxfree: taxfreeOffer, sesum: sesumOffer, enhver: enhverOffer, kassal: kassalOffer, pokepris: pokeprisOffer, etilbudsavis: etilbudsavisOffer,
  };

  // The page's own title can miss the product in Klarna's search («Samsung 85" U7005F UHD 4K
  // smart-TV» lists other models); Prisjakt's verified name for it («… - TU85U7005F») finds it.
  const variantAnchor = buildProductMatchAnchor(message);
  const validPrisjaktOffer = withoutProductVariantConflict(prisjaktOffer, variantAnchor);
  const validKlarnaOffer = withoutProductVariantConflict(klarnaOffer, variantAnchor);
  if (validKlarnaOffer === undefined && validPrisjaktOffer !== undefined) progress.retry("klarna");
  const klarnaAnchorOffer = validKlarnaOffer ??
    (validPrisjaktOffer !== undefined
      ? await ignorePriceMatchFailure(findKlarnaPriceMatch(message, requestJson, { anchorSearchTerms: [validPrisjaktOffer.productName] }))
      : klarnaOffer);
  progress.settle("klarna", klarnaAnchorOffer);
  const { anchorOffers, anchorOffersMatchCurrentPage } = assemblePriceMatchOffers(message, firstRound, klarnaAnchorOffer, {}, verifiedAvailability);
  const retryPrisradar = withoutProductVariantConflict(prisradarOffer, variantAnchor) === undefined && anchorOffersMatchCurrentPage;
  const retryGodpris = withoutProductVariantConflict(godprisOffer, variantAnchor) === undefined && anchorOffersMatchCurrentPage;
  if (retryPrisradar) progress.retry("prisradar");
  if (retryGodpris) progress.retry("godpris");
  const [relaxedPrisradarOffer, relaxedGodprisOffer] = await Promise.all([
    retryPrisradar
      ? ignorePriceMatchFailure(findPrisradarPriceMatch(message, requestJson, requestText, {
        allowLooseTextSearch: true,
        anchorSearchTerms: anchorOffers.map((offer) => offer.productName),
      }))
      : undefined,
    retryGodpris
      ? ignorePriceMatchFailure(findGodprisPriceMatch(message, requestJson, requestText, {
        anchorSearchTerms: anchorOffers.map((offer) => offer.productName),
      }))
      : undefined,
  ]);
  const { allowedOffers } = assemblePriceMatchOffers(
    message, firstRound, klarnaAnchorOffer, { prisradar: relaxedPrisradarOffer, godpris: relaxedGodprisOffer }, verifiedAvailability,
  );
  if (allowedOffers.length === 0) {
    progress.stop();
    return [];
  }
  progress.reviews(sortPriceMatchOffers(allowedOffers));

  const rated = await withPriceHistory(await withUserRatings(allowedOffers, message, requestText, requestJson), requestText, requestJson);
  // Shops' own buyer ratings ride on the first offer; content shows them under «Kjøpere av varen».
  const [power, tek, gtinStores] = rated.length === 0 ? [undefined, undefined, []] : await Promise.all([
    findPowerUserRating(message, requestJson ?? fetchReviewJson).catch(() => undefined),
    findTekReview(message, requestJson ?? fetchReviewJson).catch(() => undefined),
    findGtinStoreRatings(message, requestText ?? fetchReviewPage).catch(() => []),
  ]);
  // An accessory page ("etui for AirPods Pro 3") keeps no reviews of the device itself.
  for (const [index, offer] of rated.entries()) {
    if (offer.reviews !== undefined && isAccessoryMismatch(message.searchTerm, offer.productName)) {
      const { reviews: _dropped, ...rest } = offer;
      rated[index] = rest;
    }
  }
  if (gtinStores.length > 0) rated[0] = { ...rated[0]!, reviews: { ...rated[0]!.reviews, users: [...(rated[0]!.reviews?.users ?? []), ...gtinStores] } };
  if (tek !== undefined) rated[0] = { ...rated[0]!, reviews: { ...rated[0]!.reviews, critics: [...(rated[0]!.reviews?.critics ?? []), tek] } };
  // Copies of Tek.no tests from other sources take Tek's current grade (bounded: one search per copy).
  for (const [index, offer] of rated.entries()) {
    if (!offer.reviews?.critics?.some((critic) => critic.site === "Tek.no")) continue;
    const critics = await Promise.all(offer.reviews.critics.map((critic) => critic.site === "Tek.no" && critic !== tek
      ? refreshTekCritic(critic, requestJson ?? fetchReviewJson).catch(() => critic) : critic));
    rated[index] = { ...offer, reviews: { ...offer.reviews, critics } };
  }
  if (power !== undefined && !rated.some((offer) => offer.reviews?.users?.some((user) => user.source === power.source))) {
    rated[0] = { ...rated[0]!, reviews: { ...rated[0]!.reviews, users: [...(rated[0]!.reviews?.users ?? []), power] } };
  }
  progress.stop();
  return sortPriceMatchOffers(rated);
}

type FirstRoundPriceMatchSource = "prisjakt" | "godpris" | "klarna" | "prisradar" | "isthereanydeal" | "taxfree" | "sesum" | "enhver" | "kassal" | "pokepris" | "etilbudsavis";
type FirstRoundPriceMatches = Partial<Record<FirstRoundPriceMatchSource, PriceMatchOffer | undefined>>;

// One set of matching rules for the final result and for partial results while sources answer.
function assemblePriceMatchOffers(
  message: GetPriceMatchForProductMessage,
  round: FirstRoundPriceMatches,
  klarnaAnchorOffer: PriceMatchOffer | undefined,
  relaxed: { prisradar?: PriceMatchOffer | undefined; godpris?: PriceMatchOffer | undefined },
  verifiedAvailability: VerifiedPriceMatchAvailability[],
): { anchorOffers: PriceMatchOffer[]; anchorOffersMatchCurrentPage: boolean; allowedOffers: PriceMatchOffer[] } {
  const withoutPreorders = (offers: Array<PriceMatchOffer | undefined>): PriceMatchOffer[] => offers
    .filter((offer): offer is PriceMatchOffer => offer !== undefined)
    .map((offer) => excludeVerifiedPreorders(offer, verifiedAvailability))
    .filter((offer): offer is PriceMatchOffer => offer !== undefined);
  const anchorOffers = withoutPreorders([round.prisjakt, klarnaAnchorOffer]);
  const anchorOffersMatchCurrentPage = isPriceMatchAllowedForCurrentPage(anchorOffers, message);
  const canUsePrisradarOffer =
    anchorOffersMatchCurrentPage ||
    isKnownPriceMatchSourceProductUrl(message.url) ||
    isKnownPriceMatchSourceProductUrl(message.productUrl);
  const variantAnchor = buildProductMatchAnchor(message);
  const validGodprisOffer = withoutProductVariantConflict(round.godpris, variantAnchor);
  const validPrisradarOffer = withoutProductVariantConflict(round.prisradar, variantAnchor);
  const offers = withoutPreorders([
    ...anchorOffers,
    validGodprisOffer ?? relaxed.godpris,
    canUsePrisradarOffer ? validPrisradarOffer ?? relaxed.prisradar : undefined,
    round.isthereanydeal,
    round.taxfree,
    round.sesum,
    round.enhver,
    round.kassal,
    round.pokepris,
    round.etilbudsavis,
  ]);
  const productAnchorTerms = uniqueStrings([
    message.searchTerm,
    ...anchorOffers.map((offer) => offer.productName),
  ]);
  const allowedOffers = offers
    .filter((offer) => isSupplementalPriceMatchOfferAligned(offer, productAnchorTerms))
    .filter((offer) => hasContextualVolumeMatching(offer) || !hasProductVariantConflict(variantAnchor, offer.productName))
    .filter((offer) => isPriceMatchOfferPricePlausible(offer, message))
    .filter((offer) => isPriceMatchOfferAllowedForCurrentPage(offer, message))
    // A device page never matches an accessory for it ("silikonetui for AirPods Pro 3"), nor the reverse.
    .filter((offer) => !isAccessoryMismatch(offer.productName, message.searchTerm));
  return {
    anchorOffers,
    anchorOffersMatchCurrentPage,
    allowedOffers: isPriceMatchAllowedForCurrentPage(allowedOffers, message) ? allowedOffers : [],
  };
}

// Sources that do not apply to the page answer at once; the first report waits a moment so
// they never show as pending. Later changes are coalesced into one report.
export const PRICE_MATCH_PROGRESS_DELAY_MS = 150;

function createPriceMatchProgress(
  onProgress: ((progress: PriceMatchProgress) => void) | undefined,
  provisionalOffers: (round: FirstRoundPriceMatches) => PriceMatchOffer[],
) {
  const round: FirstRoundPriceMatches = {};
  const pending = new Set<FirstRoundPriceMatchSource>();
  const startedAt = Date.now();
  let reviewedOffers: PriceMatchOffer[] | undefined;
  let stopped = false;
  let timer: ReturnType<typeof setTimeout> | undefined;
  const report = (): void => {
    if (onProgress === undefined || stopped || timer !== undefined) return;
    timer = setTimeout(() => {
      timer = undefined;
      if (stopped) return;
      try {
        onProgress({
          offers: reviewedOffers ?? sortPriceMatchOffers(provisionalOffers(round)),
          pendingSources: [...pending],
          reviewsPending: reviewedOffers !== undefined,
        });
      } catch {
        // A client's progress callback must not break the search.
      }
    }, Math.max(0, PRICE_MATCH_PROGRESS_DELAY_MS - (Date.now() - startedAt)));
  };
  return {
    track<T extends PriceMatchOffer | undefined>(source: FirstRoundPriceMatchSource, search: Promise<T>): Promise<T> {
      pending.add(source);
      return search.then((offer) => {
        pending.delete(source);
        round[source] = offer;
        report();
        return offer;
      });
    },
    /** A second, anchored search for a source whose first answer did not match. */
    retry(source: FirstRoundPriceMatchSource): void {
      pending.add(source);
      report();
    },
    settle(source: FirstRoundPriceMatchSource, offer: PriceMatchOffer | undefined): void {
      pending.delete(source);
      round[source] = offer;
      report();
    },
    /** Prices are final; ratings and price history are still loading. */
    reviews(offers: PriceMatchOffer[]): void {
      pending.clear();
      reviewedOffers = offers;
      report();
    },
    stop(): void {
      stopped = true;
      if (timer !== undefined) clearTimeout(timer);
      timer = undefined;
    },
  };
}

// Reviews are not in the APIs the price match uses. Prisjakt: the ProductGroup JSON-LD on the
// product page (Norwegian users). Klarna: its review service, keeping only Norwegian reviews;
// Klarna's page total mixes in reviews from other countries and is not used.
// Bounded: one page or two JSON reads per matched product; a failure only drops the reviews.
const PRISJAKT_PRODUCT_PAGE = /^https:\/\/www\.prisjakt\.no\/product\.php\?p=\d+(?:&|$)/;
const KLARNA_PRODUCT_ID = /^https:\/\/www\.klarna\.com\/no\/shopping\/pl\/(?:cl\d+\/)?(\d+)\//;
async function withUserRatings(offers: PriceMatchOffer[], message: GetPriceMatchForProductMessage, requestText: TextRequest | undefined, requestJson: JsonRequest | undefined): Promise<PriceMatchOffer[]> {
  return Promise.all(offers.map(async (offer) => {
    try {
      if (offer.source === "prisjakt" && PRISJAKT_PRODUCT_PAGE.test(offer.productUrl)) {
        const html = await (requestText ?? fetchReviewPage)(offer.productUrl, { headers: { Accept: "text/html" } });
        if (html === undefined) return offer;
        // The same page gives the variant IDs for Prisjakt's all-time price history.
        const priceHistory = await findPrisjaktPriceHistory(html, offer, requestJson ?? fetchReviewJson).catch(() => undefined);
        if (priceHistory !== undefined) offer = { ...offer, priceHistory };
        const user = readJsonLdUserRating(html, "prisjakt", "Brukere hos Prisjakt", offer.productUrl);
        // Prisjakt users' rating of the shop the reader is on, when it sells the product.
        const merchantKeys = getCurrentMerchantKeys(message);
        const shop = merchantKeys.length === 0 ? undefined : [...readPrisjaktShopRatings(html)].find(([name]) => isCurrentMerchantName(name, merchantKeys));
        const store = shop === undefined ? undefined : { source: "prisjakt", shopName: shop[0], score: shop[1].score, maxScore: 5, count: shop[1].count, url: offer.productUrl };
        if (user === undefined && store === undefined) return offer;
        return { ...offer, reviews: { ...offer.reviews, ...(user ? { users: [...(offer.reviews?.users ?? []), user] } : {}), ...(store ? { store } : {}) } };
      }
      const klarnaId = offer.source === "klarna" ? offer.productUrl.match(KLARNA_PRODUCT_ID)?.[1] : undefined;
      if (klarnaId !== undefined) {
        const read = (url: string) => (requestJson ?? fetchReviewJson)(url, { headers: { Accept: "application/json" } }).catch(() => undefined);
        const [users, pros] = await Promise.all([read(klarnaReviewsUrl(klarnaId, "user")), read(klarnaReviewsUrl(klarnaId, "pro"))]);
        const user = readKlarnaUserReviews(users, offer.productUrl);
        const critics = readKlarnaProReviews(pros);
        if (user === undefined && critics.length === 0) return offer;
        return { ...offer, reviews: { ...offer.reviews, ...(critics.length ? { critics: [...(offer.reviews?.critics ?? []), ...critics] } : {}), ...(user ? { users: [...(offer.reviews?.users ?? []), user] } : {}) } };
      }
    } catch {
      return offer;
    }
    return offer;
  }));
}

// Prisjakt: all registered history for the product page's own chart variants (the page's
// public POST /api/price-history, as on /tilbud). Pages for one selected variant get none.
async function findPrisjaktPriceHistory(html: string, offer: PriceMatchOffer, requestJson: JsonRequest): Promise<DealPriceHistory | undefined> {
  if (offer.currency !== "NOK" || !Number.isFinite(offer.amount) || offer.amount <= 0) return undefined;
  const variantIds = readPrisjaktHistoryVariantIds(html, offer.productUrl);
  const productId = new URL(offer.productUrl).searchParams.get("p");
  if (variantIds === undefined || productId === null) return undefined;
  const response = await requestJson(PRISJAKT_PRICE_HISTORY_URL, {
    method: "POST",
    headers: { Accept: "application/json", "Content-Type": "application/json" },
    body: prisjaktPriceHistoryBody(productId, variantIds),
  });
  const history = readPrisjaktAllTimeHistory(response, variantIds, new Date().toISOString(), { minPrice: minPlausibleDealLow(offer.amount) });
  if (history.lowestPriceEver === undefined) return undefined;
  return plausiblePriceHistory(offer.amount, {
    lowestPriceEver: history.lowestPriceEver, historyRange: "all", historyScope: "product",
    ...(history.historyStartedAt ? { historyStartedAt: history.historyStartedAt } : {}),
    ...(history.historyUpdatedAt ? { historyUpdatedAt: history.historyUpdatedAt } : {}),
  });
}

// Lowest registered price from each source's own history (Klarna two years, Godpris three
// months, Prisradar all). One request per Klarna/Godpris/Prisradar offer; a failure only drops it.
async function withPriceHistory(offers: PriceMatchOffer[], requestText: TextRequest | undefined, requestJson: JsonRequest | undefined): Promise<PriceMatchOffer[]> {
  return Promise.all(offers.map(async (offer) => {
    try {
      const history = await findPriceMatchHistory(offer, requestJson ?? fetchReviewJson, requestText ?? fetchReviewPage);
      return history === undefined ? offer : { ...offer, priceHistory: history };
    } catch {
      return offer;
    }
  }));
}

async function fetchReviewJson(url: string, init?: { headers?: Record<string, string> }): Promise<unknown> {
  const response = await fetch(url, { ...init, signal: AbortSignal.timeout(8000) });
  return response.ok ? response.json() : undefined;
}

async function fetchReviewPage(url: string, init?: { headers?: Record<string, string> }): Promise<string | undefined> {
  const response = await fetch(url, { ...init, signal: AbortSignal.timeout(8000) });
  return response.ok ? response.text() : undefined;
}

// Taxfree/Vinmonopolet matcher allerede eksplisitt på volum (volumeMl), og
// produktnavnene bruker andre volum-konvensjoner enn vanlige butikktitler.
function hasContextualVolumeMatching(offer: PriceMatchOffer): boolean {
  return offer.source === "taxfree" || offer.source === "vinmonopolet";
}

function withoutProductVariantConflict(
  offer: PriceMatchOffer | undefined,
  variantAnchor: ReturnType<typeof buildProductMatchAnchor>,
): PriceMatchOffer | undefined {
  if (offer === undefined || hasContextualVolumeMatching(offer)) return offer;
  return hasProductVariantConflict(variantAnchor, offer.productName) ? undefined : offer;
}

// Et tilbud langt under sidens egen pris er oftere en feilmatch enn et kupp:
// da kreves sterkere bevis (felles modellnummer eller nær-eksakt tittel) før vi viser det.
const SUSPICIOUSLY_CHEAP_PRICE_RATIO = 0.6;
const SUSPICIOUSLY_CHEAP_MIN_TITLE_SCORE = 0.6;
const PRICE_PLAUSIBILITY_SOURCES = new Set(["godpris", "klarna", "prisradar"]);

function isPriceMatchOfferPricePlausible(
  offer: PriceMatchOffer,
  message: GetPriceMatchForProductMessage,
): boolean {
  if (offer.source === undefined || !PRICE_PLAUSIBILITY_SOURCES.has(offer.source)) return true;
  if (message.price === undefined || message.price <= 0) return true;
  if (offer.amount >= message.price * SUSPICIOUSLY_CHEAP_PRICE_RATIO) return true;

  return hasMatchingModelNumberToken(message.searchTerm, offer.productName) ||
    scoreProductTitleAgainstSearchTerm(message.searchTerm, offer.productName) >= SUSPICIOUSLY_CHEAP_MIN_TITLE_SCORE;
}

function isSupplementalPriceMatchOfferAligned(
  offer: PriceMatchOffer,
  productAnchorTerms: string[],
): boolean {
  if (offer.source !== "godpris" && offer.source !== "prisradar") return true;
  return productAnchorTerms.some((anchorTerm) => isLikelySameProductTitle(anchorTerm, offer.productName));
}

async function ignorePriceMatchFailure(
  promise: Promise<PriceMatchOffer | undefined>,
): Promise<PriceMatchOffer | undefined> {
  try {
    return await promise;
  } catch {
    return undefined;
  }
}

function isPriceMatchOfferAllowedForCurrentPage(
  offer: PriceMatchOffer,
  message: GetPriceMatchForProductMessage,
): boolean {
  if (isVinmonopoletProductUrl(message.url)) {
    return isContextualTaxfreeOffer(offer, message);
  }

  if (isTaxfreeProductUrl(message.url)) {
    return isContextualVinmonopoletOffer(offer, message);
  }

  if (isKnownPriceMatchSourceProductUrl(message.url) || isKnownPriceMatchSourceProductUrl(message.productUrl)) {
    return true;
  }

  if (offer.matchedExactProduct === true) {
    return true;
  }

  if (offer.matchedCurrentMerchant === true || hasCurrentMerchantOffer(offer, message)) {
    return true;
  }

  if (isContextualTaxfreeOffer(offer, message)) {
    return true;
  }

  if (isContextualVinmonopoletOffer(offer, message)) {
    return true;
  }

  return scoreProductTitleAgainstSearchTerm(message.searchTerm, offer.productName) >= MIN_ALLOWED_PRODUCT_TITLE_MATCH_SCORE;
}

export async function findPriceMatch(
  message: GetPriceMatchForProductMessage,
  requestJson?: JsonRequest,
  requestText?: TextRequest,
): Promise<PriceMatchOffer | undefined> {
  return (await findPriceMatches(message, requestJson, requestText))[0];
}

function sourceRank(offer: PriceMatchOffer): number {
  if (offer.source === "prisjakt") return 0;
  if (offer.source === "godpris") return 1;
  if (offer.source === "klarna") return 2;
  if (offer.source === "prisradar") return 3;
  if (offer.source === "sesum") return 4;
  if (offer.source === "enhver") return 5;
  if (offer.source === "kassal") return 6;
  if (offer.source === "etilbudsavis") return 6;
  if (offer.source === "pokepris") return 6;
  if (offer.source === "isthereanydeal") return 7;
  if (offer.source === "ggdeals") return 8;
  if (offer.source === "allkeyshop") return 9;
  if (offer.source === "taxfree") return 10;
  if (offer.source === "vinmonopolet") return 10;
  return 4;
}

function sortPriceMatchOffers(offers: PriceMatchOffer[]): PriceMatchOffer[] {
  return offers.sort((first, second) => {
    const amountDifference = first.amount - second.amount;
    if (amountDifference !== 0) return amountDifference;
    return sourceRank(first) - sourceRank(second);
  });
}

function isPriceMatchAllowedForCurrentPage(
  offers: PriceMatchOffer[],
  message: GetPriceMatchForProductMessage,
): boolean {
  if (isKnownPriceMatchSourceProductUrl(message.url) || isKnownPriceMatchSourceProductUrl(message.productUrl)) {
    return true;
  }

  return offers.some((offer) => {
    return (
      offer.matchedCurrentMerchant === true ||
      offer.matchedExactProduct === true ||
      hasCurrentMerchantOffer(offer, message) ||
      isContextualTaxfreeOffer(offer, message) ||
      isContextualVinmonopoletOffer(offer, message)
    );
  });
}

function isContextualTaxfreeOffer(
  offer: PriceMatchOffer,
  message: GetPriceMatchForProductMessage,
): boolean {
  return offer.source === "taxfree" && isVinmonopoletProductUrl(message.url);
}

function isContextualVinmonopoletOffer(
  offer: PriceMatchOffer,
  message: GetPriceMatchForProductMessage,
): boolean {
  return offer.source === "vinmonopolet" && isTaxfreeProductUrl(message.url);
}

function hasCurrentMerchantOffer(
  offer: PriceMatchOffer,
  message: GetPriceMatchForProductMessage,
): boolean {
  const merchantKeys = getCurrentMerchantKeys(message);
  if (merchantKeys.length === 0) return false;

  return [
    { shopName: offer.shopName, amount: offer.amount },
    ...(offer.alternatives?.map((alternative) => ({ shopName: alternative.shopName, amount: alternative.amount })) ?? []),
  ].some((alternative) => isCurrentMerchantName(alternative.shopName, merchantKeys));
}

function isKnownPriceMatchSourceProductUrl(rawUrl: string | undefined): boolean {
  if (isPokeprisProductUrl(rawUrl)) return true;
  if (rawUrl === undefined) return false;
  try {
    const url = new URL(rawUrl);
    const hostname = url.hostname.replace(/^www\./, "").toLowerCase();
    const pathname = url.pathname.toLowerCase();

    if (
      hostname.endsWith("prisjakt.no") ||
      hostname.endsWith("prisjakt.nu") ||
      hostname.endsWith("prisjakt.se") ||
      hostname.endsWith("prisjagt.dk") ||
      hostname.endsWith("pricespy.co.uk") ||
      hostname.endsWith("pricespy.co.nz") ||
      hostname.endsWith("hintaopas.fi") ||
      hostname.endsWith("ledenicheur.fr")
    ) {
      return (pathname === "/product.php" && url.searchParams.has("p")) || /^\/produkt(?:er)?\//.test(pathname);
    }

    // Google Shopping-søk er en sammenligningskontekst på linje med prisjakt/klarna.
    if (hostname === "google.com" || hostname.endsWith(".google.com") || hostname.startsWith("google.")) {
      return pathname === "/search" && (url.searchParams.get("udm") === "28" || url.searchParams.get("tbm") === "shop");
    }

    if (hostname.endsWith("godpris.no")) return /^\/produkt\/[^/]+\/?$/.test(pathname);
    if (hostname.endsWith("tax-free.no")) return /^\/(?:no\/)?product\d+(?:\/|$)/.test(pathname);
    if (hostname.endsWith("vinmonopolet.no")) return /\/p\/\d+(?:\/|$)/.test(pathname);
    if (hostname.endsWith("klarna.com")) return /\/shopping\/pl\/(?:cl\d+\/)?\d+\//.test(pathname);
    if (hostname.endsWith("kelkoo.no")) return /^\/gtin\/\d+\/?$/.test(pathname);
    if (hostname.endsWith("prisradar.no")) return /^\/produkter\/[^/]+\/?$/.test(pathname);
    if (hostname.endsWith("sesum.no")) return /^\/produkt\/[^/]+\/?$/.test(pathname);
    if (hostname.endsWith("enhver.no")) return /^\/brands\/[^/]+\/\d+\/?$/.test(pathname);
    if (hostname.endsWith("kassal.app")) return /^\/vare\/[^/]+\/?$/.test(pathname);
    if (hostname.endsWith("allkeyshop.com")) return /^\/blog\/buy-[^/]+-cd-key-compare-prices\/?$/.test(pathname);
    return false;
  } catch {
    return false;
  }
}

function isCurrentMerchantName(shopName: string, merchantKeys: string[]): boolean {
  const normalizedShopName = normalizeMerchantKey(shopName);
  if (normalizedShopName.length < 3) return false;
  return merchantKeys.some((merchantKey) => normalizedShopName.includes(merchantKey) || merchantKey.includes(normalizedShopName));
}

function getCurrentMerchantKeys(message: GetPriceMatchForProductMessage): string[] {
  const hostKey = readMerchantKeyFromUrl(message.url);
  const organizationKey = message.organizationName !== undefined
    ? normalizeMerchantKey(message.organizationName)
    : undefined;
  return uniqueStrings([hostKey, organizationKey])
    .filter((key) => key.length >= 3 && !GENERIC_MERCHANT_KEYS.has(key));
}

function readMerchantKeyFromUrl(rawUrl: string): string | undefined {
  try {
    const hostname = new URL(rawUrl).hostname.replace(/^www\./, "").toLowerCase();
    const labels = hostname.split(".").filter((label) => label.length > 0);
    const label = labels.length >= 2 ? labels[labels.length - 2] : labels[0];
    return label !== undefined ? normalizeMerchantKey(label) : undefined;
  } catch {
    return undefined;
  }
}

function normalizeMerchantKey(value: string): string {
  return transliterateNorwegianCharacters(value)
    .toLowerCase()
    .normalize("NFD")
    .replace(/\p{Diacritic}/gu, "")
    .replace(/&/g, "and")
    .replace(/[^a-z0-9]+/g, "");
}

function transliterateNorwegianCharacters(value: string): string {
  return value
    .replace(/[Ææ]/g, "ae")
    .replace(/[Øø]/g, "o")
    .replace(/[Åå]/g, "a");
}

function uniqueStrings(values: Array<string | undefined>): string[] {
  return [...new Set(values.map((value) => value?.trim()).filter((value): value is string => value !== undefined && value.length > 0))];
}

const GENERIC_MERCHANT_KEYS = new Set(["butikk", "shop", "store", "nettbutikk", "online", "norge", "norway"]);
