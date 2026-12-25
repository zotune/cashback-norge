import { hostnameDisplayLabel, toUnicodeHostname } from "../shared/hostname-label.js";
import { createTooltipSection, setTooltipContent } from "../shared/tooltip-content";
import { createAutomaticComparison } from "./automatic-comparison";
import { createStoredTrustpilotClient } from "./trustpilot-client";
import { findPrisjaktShopRating } from "../shared/prisjakt-shop-rating";
import { isFreshTrustpilotResult, readTrustpilotPage, trustpilotPageDomain, trustpilotDomain, type TrustpilotResult, type TrustpilotRequest } from "../shared/trustpilot";
import type { PriceMatchProgress, StoreReviewsResponse } from "../shared/extension-messages";
import { getMobileSupplier, loadMobileSuppliers, MOBILE_SUPPLIER_CACHE_KEY } from "../shared/mobile-suppliers";
import { isMobilePriceDetails, mobileTierLabel, type MobilePriceDetails } from "../shared/mobile-price-match";
import { EB_PER_TRUMF_KR, FREE_CARDS, getProviderPageUrl, PREMIUM_CARDS, PROVIDER_COLORS, PROVIDER_NAMES, PROVIDER_WELCOME_BONUSES, isMobileBrowser, requiresSpennExtension, REVOLUT_SUBSCRIPTIONS, SPENN_APP_URL, SPENN_EXTENSION_ELEMENT, SPENN_EXTENSION_TERMS, SPENN_MOBILE_TERMS } from "../shared/provider-data";
import { getSupportAdvertisementText, getSupportAdvertisementTooltipParts, selectSupportAdvertisement } from "../shared/support-advertisements";
import {
  calculateCashback,
  calculateCashbackMaxKr,
  formatBreakdownWithAmounts,
  formatCompactRewardLabel,
  formatKr,
  formatRewardLabel,
  getMaxRewardPercent,
} from "../shared/reward-calculation";
import { findPriceMatches } from "../shared/price-match";
import { describePriceHistory, isDealPriceHistory, type DealPriceHistory } from "../shared/deal-price-history";
import { buildReviewAiPrompt, getReviewScoreLevel, isProductReviews, summarizeProductReviews, toHundredScale, type ProductReviews, type ProductReviewSummary, type StoreRating, type UserRating, readJsonLdUserRating } from "../shared/product-reviews";
import {
  buildKiwiAirportId,
  buildKiwiItinerariesRequest,
  buildKiwiPlacesUrl,
  readKiwiItineraries,
  readKiwiPlaces,
  type KiwiItinerariesResult,
  type KiwiItinerary,
  type KiwiPlace,
  type KiwiPlaceType,
  type KiwiSearchAirports,
  type KiwiSearchPlaces,
} from "../shared/kiwi-flight-search";
import { ELECTRICITY_MAX_OFFERS, getElectricitySupplier, isElectricityPriceDetails, type ElectricityPriceDetails } from "../shared/electricity-price-match";
import { createElectricityComparison } from "./electricity-comparison";
import { ELECTRICITY_SUPPLIER_CACHE_KEY } from "../shared/electricity-suppliers";
import { decodeHtmlEntities, readProductCodesFromUrl } from "../shared/product-match";
import { findTypedLdJson, parseLdJson, readProductLanguage, readProductOfferLanguage, selectProductLdJson, readComparisonProductLdJson, readStructuredProductCodes } from "../shared/product-data";
import { isPokeprisProductUrl } from "../shared/pokepris-price-match";
import {
  readPackageQuantityFromText,
  readPackageQuantityFromValue,
  type ProductPackageQuantity,
  type ProductPackageUnit,
} from "../shared/grocery-price-match-utils";
import {
  isEpicGamesStoreProductUrl,
  isItadGameStoreProductUrl,
  isMicrosoftStoreProductUrl,
  isSteamAppProductUrl,
} from "../shared/isthereanydeal-price-match";
import {
  findPlayStationRegionPrices,
  isPlayStationProductUrl,
  type PlayStationRegionPrice,
  type PlayStationRegionPriceResult,
} from "../shared/playstation-region-prices";
import {
  findAppStorePriceRegionPricesForUrl,
  isAppStorePriceRegionPriceUrl,
  isPotentialAppStorePriceRegionPriceUrl,
} from "../shared/appstoreprice-region-prices";
import noWords from "naughty-words/no.json";
import enWords from "naughty-words/en.json";
import { bindThemeTarget, installThemeStyles, mountThemeControl } from "../shared/theme";
import { extensionTheme } from "./theme";
import { createContentScriptContextGuard } from "./runtime-context";
import { createMutedChip } from "../shared/ui";
import { BRAND_LOGO_DATA_URL, BRAND_QUOKKA_DATA_URL, BRAND_QUOKKA_COUPLE_DATA_URL } from "../shared/brand";
import { createTooltipController, DETAILS_TOOLTIP_WIDTH, type TooltipController } from "../shared/tooltips";
import { type CashbackOffer, type CashbackIndex, isCashbackOffer, isCashbackIndex, parseRewardValue, rewardKindRank } from "../shared/cashback";
import { getCardBenefitOffers, getFreeCards, watchCardBenefitDate } from "../shared/card-benefits";
import { getOfferCampaignLabel, getVisibleOfferKey, prioritizeOffersForPage } from "../shared/offer-context";
import {
  addDaysToIsoDate,
  isString,
  parseJsonValue,
  readIataCodeValue,
  readIsoDateValue,
  readNonNegativeIntegerValue,
  readNumberValue,
  readPositiveIntegerValue,
  readPositiveNumberValue,
  readRecordArray,
  readStringValue,
} from "../shared/values";
import {
  buildFlightDateCombinationKey,
  buildFlightLinkFiltersValue,
  buildMomondoFlightFilterValue,
  buildMomondoPassengerDetails,
  buildMomondoPassengerPathParts,
  exceedsFlightMaxDuration,
  exceedsFlightMaxStops,
  extractWideroeFlightSearchMeta,
  FLIGHT_INFANT_AGE,
  FLIGHT_LINK_FILTERS_PARAM,
  type FlightCabinClass,
  type FlightDateCombination,
  type FlightDateFlex,
  type FlightLinkFilters,
  type FlightSearchMeta,
  type FlightPlaceScope,
  type SkyscannerFlightPlace,
  readFinnFlightPlace,
  readSkyscannerFlightPlaceCode,
  selectSkyscannerFlightPlace,
  selectPanFlightsCityPlaceId,
  formatFlightDurationLimit,
  formatFlightDateFlexDays,
  formatFlightDateFlexWindow,
  buildSkyscannerFareAttributesParam,
  applyFlightSortMode,
  capFlightDateFlexForSeparateSearches,
  buildSkyscannerFlightSearchUrl,
  buildSkyscannerCabinClass,
  buildKiwiFlightSearchUrl,
  readTripComJourneyLeg,
  buildPanFlightsFlightSearchUrl,
  buildPanFlightsCabinClass,
  readPanFlightsCabinClass,
  buildGoogleFlightsSearchUrl,
  buildTripComFlightSearchUrl,
  buildMomondoFlightSearchUrl,
  buildFinnFlightSearchUrl,
  buildFinnFlightExactAirportParams,
  compactIsoDate,
  TRIP_COM_BASE_URL,
  TRIP_COM_DEFAULT_CURRENCY,
  PANFLIGHTS_AUTO_SEARCH_PARAM,
  type FinnFlightSearchScope,
  buildFlightSortUrlValue,
  buildTripComBaggageFilterFlags,
  FLIGHT_LINK_SORT_PARAM,
  type FlightSortMode,
  type FlightSortVariant,
  limitFlightCandidates,
  flightTooltipChipTexts,
  formatFlightLegRoute,
  type FlightLegDetails,
  buildFlightLegDetails,
  readPanFlightsFlightLegs,
  flightLegLabel,
  flightLegPanelChipTexts,
  flightLegTooltipChipTexts,
  flightTooltipExtraTexts,
  formatCompactFlightDuration,
  formatFlightClockRange,
  readFlightSortLabel,
  readFlightSortUrlValue,
  readKiwiBagsParam,
  readKiwiDatePart,
  readKiwiSearchPath,
  readPanFlightsLegMinutes,
  selectFlightSortCandidate,
  sumFlightLegMinutes,
  buildSkyscannerSearchOptions,
  formatMomondoLuggageValue,
  formatPanFlightsEpochDate,
  isFlightSearchPassengerMatchSupported,
  isMomondoBookingOptionMatchingBaggage,
  isSkyscannerPricingOptionMatchingBaggage,
  isTripComPolicyMatchingBaggage,
  listFlightDateFlexCombinations,
  matchPanFlightsFlightSearchDates,
  MOMONDO_FLIGHT_FLEX_VALUES,
  normalizeFlightSearchMeta,
  readFlightCabinClassValue,
  readFlightChildAges,
  readFlightLinkFilters,
  readFlightPassengerAges,
  readMomondoFlexibleDatePart,
  readMomondoFlightFilters,
  readMomondoFlightFlexDays,
  readMomondoVisibleFlexibleDateOption,
  pollMomondoFlexibleDateOptions,
  type MomondoFlexibleDatePollState,
  readMomondoPassengerPathParts,
  readPanFlightsBaggageFee,
  readMomondoExtraCheckedBagFee,
  buildFlightCheckedBagFilter,
  canFlightSourceMatchCheckedBags,
  countFlightSeatedPassengers,
  readFlightCheckedBagCount,
  readSkyscannerFareAttributesParam,
  readSkyscannerMaxStopsParam,
  readTripComTotalDurationRange,
  readTripComJourneyStopCount,
  readPanFlightsDateFlex,
  readPanFlightsLegDurationsMinutes,
  readPanFlightsLegStopCounts,
  readPanFlightsPackageRecord,
  readPanFlightsRouteLegStopCount,
  shiftFlightDateNotBeforeToday,
  readAirFranceKlmFlightSearchMeta,
  readAmadeusAirBoundsFlightSearchMeta,
} from "../shared/flight-search";

type UserscriptHttpRequestOptions = {
  method?: string;
  url: string;
  headers?: Record<string, string>;
  data?: string;
  timeout?: number;
  anonymous?: boolean;
  onload?: (response: UserscriptHttpResponse) => void;
  onerror?: () => void;
  ontimeout?: () => void;
};

type UserscriptHttpResponse = {
  status?: number;
  response?: unknown;
  responseText?: string;
  responseHeaders?: string;
};

// Settes av byggekonfigurasjonen: true i userscriptet, false i Chrome-utvidelsen.
declare const __USERSCRIPT_BUILD__: boolean;
declare const GM_xmlhttpRequest: undefined | ((options: UserscriptHttpRequestOptions) => unknown);
declare const GM: undefined | {
  xmlHttpRequest?: (options: UserscriptHttpRequestOptions) => unknown;
};

const PROFANITY_SET = new Set([...noWords, ...enWords].map((w) => w.toLowerCase()));

const SUPABASE_URL = "https://tektckikcspxzhwjfzyn.supabase.co";
const SUPABASE_ANON_KEY = "sb_publishable_FYwbz2OizGygwHzAJ4dbeQ_k4j6PX8s";

type DbCode = { id: number; code: string; reward: string; upvotes: number; downvotes: number };

async function fetchCodesForHost(hostname: string): Promise<DbCode[]> {
  try {
    const res = await fetch(
      `${SUPABASE_URL}/rest/v1/discount_codes?hostname=eq.${encodeURIComponent(hostname)}&select=id,code,reward`,
      { headers: { apikey: SUPABASE_ANON_KEY, Authorization: `Bearer ${SUPABASE_ANON_KEY}` } },
    );
    if (!res.ok) return [];
    const rows: Array<{ id: number; code: string; reward: string }> = await res.json();
    // Fetch vote sums
    const ids = rows.map((r) => r.id);
    if (ids.length === 0) return [];
    const vRes = await fetch(
      `${SUPABASE_URL}/rest/v1/code_votes?code_id=in.(${ids.join(",")})&select=code_id,vote`,
      { headers: { apikey: SUPABASE_ANON_KEY, Authorization: `Bearer ${SUPABASE_ANON_KEY}` } },
    );
    const votes: Array<{ code_id: number; vote: number }> = vRes.ok ? await vRes.json() : [];
    return rows.map((r) => ({
      ...r,
      upvotes: votes.filter((v) => v.code_id === r.id && v.vote === 1).length,
      downvotes: votes.filter((v) => v.code_id === r.id && v.vote === -1).length,
    }));
  } catch {
    return [];
  }
}

async function apiSubmitCode(hostname: string, code: string, reward: string): Promise<{ ok: boolean; duplicate?: boolean; rate_limited?: boolean; id?: number }> {
  try {
    const res = await fetch(`${SUPABASE_URL}/functions/v1/submit-code`, {
      method: "POST",
      headers: { "Content-Type": "application/json", apikey: SUPABASE_ANON_KEY, Authorization: `Bearer ${SUPABASE_ANON_KEY}` },
      body: JSON.stringify({ hostname, code, reward }),
    });
    if (res.status === 409) return { ok: false, duplicate: true };
    if (res.status === 429) return { ok: false, rate_limited: true };
    if (!res.ok) return { ok: false };
    const data: { ok: boolean; id?: number } = await res.json();
    return { ok: true, ...(data.id !== undefined ? { id: data.id } : {}) };
  } catch {
    return { ok: false };
  }
}

async function apiVote(codeId: number, vote: 1 | -1, staticCode?: { code: string; reward: string; hostname: string }): Promise<{ upvotes: number; downvotes: number; toggled_off?: boolean; deleted?: boolean; registered_id?: number } | { rate_limited: true } | null> {  try {
    const res = await fetch(`${SUPABASE_URL}/functions/v1/vote`, {
      method: "POST",
      headers: { "Content-Type": "application/json", apikey: SUPABASE_ANON_KEY, Authorization: `Bearer ${SUPABASE_ANON_KEY}` },
      body: JSON.stringify({ code_id: codeId > 0 ? codeId : undefined, vote, ...(staticCode ?? {}) }),
    });
    if (res.status === 429) return { rate_limited: true };
    if (!res.ok) return null;
    return await res.json();
  } catch {
    return null;
  }
}

async function apiDeleteCode(codeId: number): Promise<boolean> {
  try {
    const res = await fetch(`${SUPABASE_URL}/functions/v1/delete-code`, {
      method: "POST",
      headers: { "Content-Type": "application/json", apikey: SUPABASE_ANON_KEY, Authorization: `Bearer ${SUPABASE_ANON_KEY}` },
      body: JSON.stringify({ id: codeId }),
    });
    return res.ok;
  } catch {
    return false;
  }
}

async function fetchOwnedCodesForHost(hostname: string): Promise<Set<number>> {
  try {
    const res = await fetch(`${SUPABASE_URL}/functions/v1/owned-codes`, {
      method: "POST",
      headers: { "Content-Type": "application/json", apikey: SUPABASE_ANON_KEY, Authorization: `Bearer ${SUPABASE_ANON_KEY}` },
      body: JSON.stringify({ hostname }),
    });
    if (!res.ok) return new Set();
    const data: { ids?: number[] } = await res.json();
    return new Set(data.ids ?? []);
  } catch {
    return new Set();
  }
}



async function fetchMyVotes(hostname: string): Promise<Record<number, 1 | -1>> {
  try {
    const res = await fetch(`${SUPABASE_URL}/functions/v1/my-votes`, {
      method: "POST",
      headers: { "Content-Type": "application/json", apikey: SUPABASE_ANON_KEY, Authorization: `Bearer ${SUPABASE_ANON_KEY}` },
      body: JSON.stringify({ hostname }),
    });
    if (!res.ok) return {};
    const data: { votes?: Array<{ code_id: number; vote: number }> } = await res.json();
    const map: Record<number, 1 | -1> = {};
    for (const v of data.votes ?? []) map[v.code_id] = v.vote as 1 | -1;
    return map;
  } catch {
    return {};
  }
}

function showRateLimitFlash(near: HTMLElement): void {
  const existing = near.closest(".code-item-row")?.parentElement?.querySelector(".rate-limit-flash");
  if (existing) return;
  const flash = document.createElement("div");
  flash.className = "rate-limit-flash";
  flash.textContent = "Du har nådd grensen på 5 handlinger per dag.";
  flash.style.cssText = "font-size:11px;color:#e05555;padding:4px 8px;";
  near.closest(".code-item-row")?.insertAdjacentElement("afterend", flash);
  setTimeout(() => flash.remove(), 2500);
}
type CashbackFoundMessage = {
  type: "cashback-found";
  offers: CashbackOffer[];
};
type CashbackNoneMessage = {
  type: "cashback-none";
};
type GetOffersForUrlMessage = {
  type: "get-offers-for-url";
  url: string;
};
type GetPriceMatchForProductMessage = {
  type: "get-price-match-for-product";
  url: string;
  searchTerm: string;
  price?: number;
  currency?: string;
  productUrl?: string;
  codes?: string[];
  productTitleCandidates?: string[];
  productPageClue?: boolean;
  organizationName?: string;
  productBrand?: string;
  productLanguage?: string;
  packageAmount?: number;
  packageUnit?: ProductPackageUnit;
  volumeMl?: number;
  alcoholPercent?: number;
  requestId?: string;
};
type GetPlayStationRegionPricesMessage = {
  type: "get-playstation-region-prices";
  url: string;
};
type HttpRequestMessage = {
  type: "http-request";
  url: string;
  responseType: "json" | "text";
  method?: string;
  headers?: Record<string, string>;
  body?: string;
  credentials?: RequestCredentials;
};
type OffersForUrlResponse =
  | {
      ok: true;
      offers: CashbackOffer[];
      providers?: Record<string, unknown>;
      cardOffers?: CashbackOffer[];
    }
  | {
      ok: false;
      reason: string;
    };
type PriceMatchOffer = {
  mobileBroadband?: PriceMatchAlternative;
  electricity?: ElectricityPriceDetails;
  mobile?: MobilePriceDetails;
  source?: "tek" | "forbrukerradet" | "prisjakt" | "godpris" | "pokepris" | "klarna" | "prisradar" | "isthereanydeal" | "ggdeals" | "allkeyshop" | "taxfree" | "vinmonopolet" | "sesum" | "enhver" | "kassal" | "etilbudsavis" | "finnreise" | "panflights" | "momondo" | "skyscanner" | "travellink" | "tripcom" | "kiwi" | "googleflights" | "googleshopping";
  sourceName?: string;
  details?: string;
  matchedCurrentMerchant?: boolean;
  matchedExactProduct?: boolean;
  shopName: string;
  price: string;
  amount: number;
  sortAmount?: number;
  currency: string;
  productName: string;
  productUrl: string;
  offerUrl?: string;
  imageUrl?: string;
  durationText?: string;
  // Én oppføring per etappe (tur, retur) med reisetid, stopp, rute, flyselskap og tider.
  flightLegs?: FlightLegDetails[];
  alternatives?: PriceMatchAlternative[];
  // Norske tester og kjøpervurderinger (src/shared/product-reviews.ts).
  reviews?: ProductReviews;
  // Laveste registrerte varepris hos kilden (src/shared/deal-price-history.ts).
  priceHistory?: DealPriceHistory;
  // Kildens søk var ikke ferdig modnet da tilbudet ble hentet; prisen kan fortsatt bli bedre.
  searchIncomplete?: boolean;
  // Hotelltreff gjenbruker fly-kildene (finnreise/skyscanner/momondo) men trenger egen tooltip-tekst.
  travelKind?: "hotel";
  // Flysøk med fleksible datoer: prisen gjelder datoene her, som kan avvike fra valgt søk.
  dateFlex?: FlightDateFlexResult;
  durationMinutes?: number;
  // Radene for Billigst og Raskest; selve tilbudet er «Best».
  flightSortVariants?: Partial<Record<"cheapest" | "fastest", FlightSortVariant>>;
};
type PriceMatchAlternative = {
  electricity?: ElectricityPriceDetails;
  mobile?: MobilePriceDetails;
  productName?: string;
  offerUrl?: string;
  imageUrl?: string;
  matchedCurrentMerchant?: boolean;
  shopName: string;
  price: string;
  amount: number;
  sortAmount?: number;
  currency: string;
  platform?: string;
  durationText?: string;
  flightLegs?: FlightLegDetails[];
  durationMinutes?: number;
  shippingPrice?: string;
  totalPrice?: string;
};
type FlightDateFlexResult = FlightDateFlex & {
  outboundDate: string;
  inboundDate?: string;
  selectedDatesAmount?: number;
  matchedCombinationCount: number;
  checkedCombinationCount: number;
  totalCombinationCount: number;
};
// Billigste treff for én datokombinasjon hos én kilde.
type FlightDateFlexOption = PriceMatchAlternative & FlightDateCombination & {
  productUrl: string;
  offerUrl?: string;
};
type FinnFlightDateFlexJob = {
  key: string;
  startedAt: number;
  combinations: FlightDateCombination[];
  results: Map<string, PriceMatchOffer | undefined>;
  done: boolean;
  cancelled: boolean;
  selectedDatesSearched: Promise<void>;
};
type FlightSearchFilterState = {
  maxStops?: number;
  includeCabinBag?: boolean;
  includeCheckedBag?: boolean;
  checkedBagCount?: number;
  maxDurationMinutes?: number;
};
type FlightAirportData = {
  code: string;
  cityCode: string;
  iataType: string;
  flightable: boolean;
};
type FlightAirportCodeLookup = Map<string, string[]>;
type FinnFlightSearchData = {
  searchId: string;
  flightApiUrl: string;
  resultUrl: string;
  resultParams?: URLSearchParams;
  airportGroups?: Record<string, string[]>;
};
type FinnFlightOfferCandidate = PriceMatchAlternative & {
  productUrl: string;
};
type PanFlightsOfferCandidate = PriceMatchAlternative & {
  productUrl: string;
  durationMinutes?: number;
  qualityScore?: number;
  routeFingerprint?: string;
  sourceRank: number;
  sourceSortOrder: PanFlightsSearchVariant["sortOrder"];
  sourceVersion: PanFlightsSearchVariant["version"];
  outboundDate?: string;
  inboundDate?: string;
};
type PanFlightsSearchVariant = {
  sortOrder: "duration" | "quality" | "price";
  sortRadio: "quality" | "price";
  version: number | string;
  maxStops: number;
  searchId: number;
};
type MomondoFlightSortMode = "bestflight_a" | "price_a" | "duration_a";
type MomondoFlightSearchData = {
  formToken: string;
  resultUrl: string;
  sortMode: MomondoFlightSortMode;
};
type MomondoFlightOfferCandidate = PriceMatchAlternative & {
  productUrl: string;
};
type SkyscannerFlightOfferCandidate = PriceMatchAlternative & {
  productUrl: string;
  score?: number;
};
type SkyscannerFlightOfferSearchResult = {
  candidates: SkyscannerFlightOfferCandidate[];
  searchComplete: boolean;
};
type SkyscannerFlightLegSummary = {
  origin: string;
  destination: string;
  departureDate?: string;
  departureTime?: string;
  arrivalTime?: string;
  durationMinutes?: number;
  stopCount: number;
  carrierNames: string[];
  route?: string;
};
type TimedPromiseCacheEntry<T> = {
  expiresAt: number;
  promise: Promise<T>;
};
type TravellinkFlightOfferCandidate = PriceMatchAlternative & {
  productUrl: string;
  durationMinutes?: number;
  meRating?: number;
};
type TripComFlightSortOrder = "Direct" | "Price" | "Score";
type TripComFlightSearchGrade = 1 | 3;
type TripComFlightSession = {
  cid?: string;
  vid?: string;
};
type TripComFlightOfferCandidate = PriceMatchAlternative & {
  productUrl: string;
};
type NokBaseRates = {
  rates: Record<string, number>;
  updatedAt?: string;
};
type MomondoFlightLegSummary = {
  origin: string;
  destination: string;
  departureDate?: string;
  departureTime?: string;
  arrivalTime?: string;
  durationMinutes?: number;
  stopCount: number;
  carrierCodes: string[];
  route?: string;
};
type TravellinkFlightLegSummary = {
  origin: string;
  destination: string;
  departureDate?: string;
  departureTime?: string;
  arrivalTime?: string;
  durationMinutes?: number;
  stopCount: number;
  carrierNames: string[];
  route?: string;
};
type TravellinkLocation = {
  iata: string;
  name: string;
  geoNodeId: number;
  type: string;
};
type PriceMatchForProductResponse =
  | {
      ok: true;
      offer?: PriceMatchOffer;
      offers?: PriceMatchOffer[];
    }
  | {
      ok: false;
      reason: string;
    };
type PlayStationRegionPricesResponse =
  | {
      ok: true;
      result?: PlayStationRegionPriceResult;
    }
  | {
      ok: false;
      reason: string;
    };
type HttpRequestResponse =
  | {
      ok: true;
      responseType: "json";
      value: unknown;
    }
  | {
      ok: true;
      responseType: "text";
      text: string;
    }
  | {
      ok: false;
      reason: string;
      status?: number;
    };
type ProductPageMeta = Omit<GetPriceMatchForProductMessage, "type">;
const HOST_ID = "cashback-varsler-notice";
let disposeNoticeTheme: (() => void) | undefined;
const COLLAPSED_STORAGE_KEY = "cashback-varsler-collapsed";
const CHIPS_COLLAPSED_KEY = "cashback-varsler-chips-collapsed";
const CODES_COLLAPSED_KEY = "cashback-varsler-codes-collapsed";
const PRICE_MATCH_COLLAPSED_KEY = "cashback-varsler-price-match-collapsed";
const OFFERS_COLLAPSED_KEY = "cashback-varsler-offers-collapsed";
const REGION_PRICES_COLLAPSED_KEY = "cashback-varsler-region-prices-collapsed";
const HIDDEN_HOSTS_KEY = "cashback-varsler-hidden-hosts";
const FLIGHT_DATE_FLEX_TOOLTIP_MAX_ROWS = 12;
const FLIGHT_STATIC_PRICE_SORT_AMOUNT = Number.MAX_SAFE_INTEGER;
const FLIGHT_TOOLTIP_MAX_ROWS = 6;
// FINN har ikke fleksible datoer i API-et: hver kombinasjon er et eget søk.
// ±3/±3 tur/retur = 49 søk; større vinduer begrenses til kombinasjonene nærmest valgt dato.
const FLIGHT_DATE_FLEX_MAX_COMBINATIONS = 49;
const FINN_FLIGHT_DATE_FLEX_CONCURRENCY = 6;
// Transporten skiller ikke 429/5xx fra «ingen treff», så kombinasjoner uten svar får ett nytt forsøk.
const FINN_FLIGHT_DATE_FLEX_RETRY_DELAY_MS = 3000;
const FINN_FLIGHT_DATE_FLEX_JOB_TTL_MS = 15 * 60 * 1000;
// Modningsrunder etter de vanlige, mens datovinduet fortsatt søkes.
const FLIGHT_DATE_FLEX_EXTRA_MATURATION_DELAYS_MS = Array.from({ length: 15 }, () => 8000);
const FLIGHT_OFFER_CANDIDATE_LIMIT = 10;
// Sikkerhetsgrense for alle høyre-tooltips, slik at ingen blir absurd høy.
const ENABLE_PANFLIGHTS_FLIGHT_PRICE_SOURCE = true;
const ENABLE_TRAVELLINK_FLIGHT_PRICE_SOURCE = false;
const ENABLE_TRIP_COM_FLIGHT_PRICE_SOURCE = true;
const TRAVELPAYOUTS_AIRPORTS_URL = "https://api.travelpayouts.com/data/en/airports.json";
const EXCHANGE_RATES_URL = "https://open.er-api.com/v6/latest/NOK";
const FINN_FLIGHT_API_FALLBACK_URL = "https://www.finn.no/travel-api/flight";
const FINN_FLIGHT_POLL_ATTEMPTS = 7;
// Modningsrunder trenger bare et ferskt øyeblikksbilde (progress=0 gir full snapshot).
const FINN_FLIGHT_REFRESH_POLL_ATTEMPTS = 2;
const FINN_FLIGHT_POLL_INTERVAL_MS = 1100;
// Flysøk (særlig langdistanse) modner i 30-60 s hos kildene. Kilder som rapporterer
// umodent søk re-polles med exponential backoff (cap 16 s) mens panelet vises.
const FLIGHT_PRICE_MATURATION_DELAYS_MS = [1000, 2000, 4000, 8000, 16000, 16000, 16000];
const PANFLIGHTS_FLIGHT_SEARCH_ENDPOINTS = [
  "https://worka.panflights.com/skypickersearchsingle",
  "https://panflights.com/skypickersearchsingle",
  "https://workb.panflights.com/skypickersearchsingle",
];
// To sorteringer per søk: «quality» gir raden samme rekkefølge som PanFlights, «price» de billigste
// (datovinduet). Flere varianter ga opptil 15 kall per søk og HTTP 500/503 fra PanFlights.
const PANFLIGHTS_FLIGHT_SEARCH_VARIANTS: PanFlightsSearchVariant[] = [
  { sortOrder: "quality", sortRadio: "quality", version: 0, maxStops: 6, searchId: 1001 },
  { sortOrder: "price", sortRadio: "quality", version: 0, maxStops: 6, searchId: 1002 },
];
// Når alle kall feiler, hviler PanFlights i ti minutter i stedet for å prøve ved hver oppdatering.
const PANFLIGHTS_FAILURE_BACKOFF_MS = 10 * 60 * 1000;
let panFlightsBackoffUntil = 0;
const PANFLIGHTS_FLIGHT_HITS_LIMIT = 500;
const PANFLIGHTS_REASONABLE_DURATION_BUFFER_MINUTES = 240;
const PANFLIGHTS_PAGE_STATE_RESULT_MESSAGE = "cashback-varsler:panflights-page-state-result";
const PANFLIGHTS_PAGE_STATE_TIMEOUT_MS = 900;
// Sted-ID-er (f.eks. 2642 = Bergen) uten flyplasstabell i siden slås opp i PanFlights' sted-API.
const PANFLIGHTS_PLACE_LOOKUP_ENDPOINT = "https://typeb.panflights.com/placesidlistpost";
const PANFLIGHTS_PLACE_SEARCH_ENDPOINT = "https://typeb.panflights.com/placepost";
const MOMONDO_FLIGHT_DYNAMIC_POLL_ENDPOINT = "https://www.momondo.no/i/api/search/dynamic/flights/poll";
const MOMONDO_FLIGHT_V2_POLL_ENDPOINT = "https://www.momondo.no/i/api/search/v2/flights/poll";
const MOMONDO_FLIGHT_POLL_ATTEMPTS = 7;
const MOMONDO_FLIGHT_POLL_INTERVAL_MS = 1100;
const MOMONDO_FLIGHT_PAGE_SIZE = 50;
const MOMONDO_DEFAULT_FLIGHT_SORT_MODE: MomondoFlightSortMode = "bestflight_a";
const SKYSCANNER_FENRYR_BASE_URL = "https://www.skyscanner.net/g/fenryr/v1";
const SKYSCANNER_WEB_UNIFIED_SEARCH_ENDPOINT = "https://www.skyscanner.no/g/radar/api/v2/web-unified-search/";
const SKYSCANNER_CLIENT_VERSION = "7.194.1";
const SKYSCANNER_CHANNEL_ID = "goandroid";
const SKYSCANNER_WEB_CHANNEL_ID = "website";
const SKYSCANNER_WEB_SEARCH_POLL_ATTEMPTS = 8;
const SKYSCANNER_WEB_SEARCH_POLL_INTERVAL_MS = 1200;
const SKYSCANNER_FLIGHT_OFFER_CACHE_TTL_MS = 5 * 60 * 1000;
// Tomme svar er som regel transiente (kald PerimeterX-cookie / treg poll); kort TTL
// så neste sidelasting får et nytt forsøk i stedet for å vise statisk «?».
const SKYSCANNER_EMPTY_FLIGHT_OFFER_CACHE_TTL_MS = 45 * 1000;
const SKYSCANNER_FLIGHT_PLACE_CACHE_TTL_MS = 24 * 60 * 60 * 1000;
const SKYSCANNER_EMPTY_FLIGHT_PLACE_CACHE_TTL_MS = 90 * 1000;
const SKYSCANNER_HTTP_HEADERS: Record<string, string> = {
  Accept: "application/json",
  "X-Skyscanner-Authenticated": "false",
  "X-Skyscanner-ChannelId": SKYSCANNER_CHANNEL_ID,
  "X-Skyscanner-Client": "skyscanner_android_app",
  "X-Skyscanner-Client-Network-Type": "WIFI",
  "X-Skyscanner-Client-Type": "net.skyscanner.android.main",
  "X-Skyscanner-Client-Version": SKYSCANNER_CLIENT_VERSION,
  "X-Skyscanner-Currency": "NOK",
  "X-Skyscanner-Device": "Android-phone",
  "X-Skyscanner-Device-Class": "phone",
  "X-Skyscanner-Device-Model": "Pixel 8",
  "X-Skyscanner-Device-OS-Type": "Android",
  "X-Skyscanner-Device-OS-Version": "15",
  "X-Skyscanner-Locale": "nb-NO",
  "X-Skyscanner-Market": "NO",
};
const SKYSCANNER_CALENDAR_HEADERS = {
  xSkyscannerChannelId: SKYSCANNER_CHANNEL_ID,
  xSkyscannerClient: "skyscanner_android_app",
  xSkyscannerClientType: "net.skyscanner.android.main",
  xSkyscannerClientVersion: SKYSCANNER_CLIENT_VERSION,
  xSkyscannerCurrency: "NOK",
  xSkyscannerDeviceClass: "phone",
  xSkyscannerDeviceModel: "Pixel 8",
  xSkyscannerDeviceOsType: "Android",
  xSkyscannerDeviceOsVersion: "15",
  xSkyscannerDeviceType: "DEVICE_TYPE_MOBILE",
  xSkyscannerEnableGeneralSearch: false,
  xSkyscannerLocale: "nb-NO",
  xSkyscannerMarket: "NO",
};
const SKYSCANNER_WEB_SEARCH_HEADERS: Record<string, string> = {
  Accept: "application/json",
  "Content-Type": "application/json",
  "X-Skyscanner-Ads-Sponsored-View-Type": "ADS_SPONSORED_VIEW_DAY_VIEW",
  "X-Skyscanner-ChannelId": SKYSCANNER_WEB_CHANNEL_ID,
  "X-Skyscanner-Consent-Adverts": "false",
  "X-Skyscanner-Currency": "NOK",
  "X-Skyscanner-Locale": "nb-NO",
  "X-Skyscanner-Market": "NO",
  "X-Skyscanner-Skip-Accommodation-Carhire": "true",
};
const TRAVELLINK_BASE_URL = "https://www.travellink.no";
const TRAVELLINK_HOME_URL = `${TRAVELLINK_BASE_URL}/travel/`;
const TRAVELLINK_RECOVER_SEARCH_ENDPOINT = `${TRAVELLINK_BASE_URL}/travel/service/flow/recoverSearchRequest`;
const TRAVELLINK_GRAPHQL_ENDPOINT = `${TRAVELLINK_BASE_URL}/frontend-api/service/graphql`;
const TRAVELLINK_COMMON_HEADERS: Record<string, string> = {
  Accept: "application/json, text/javascript, */*; q=0.01",
  "Content-Type": "application/json; charset=UTF-8",
};
const TRIP_COM_LOW_PRICE_ENDPOINT = `${TRIP_COM_BASE_URL}/restapi/soa2/14427/GetLowPriceInCalender`;
const TRIP_COM_FLIGHT_LIST_SEARCH_ENDPOINT = `${TRIP_COM_BASE_URL}/restapi/soa2/27015/FlightListSearchSSE`;
const TRIP_COM_FLIGHT_REQUEST_TIMEOUT_MS = 30000;
const TRIP_COM_COMMON_HEADERS: Record<string, string> = {
  Accept: "text/event-stream, application/json",
  "Content-Type": "application/json;charset=UTF-8",
};
const STATIC_FLIGHT_METROPOLITAN_AIRPORTS: Record<string, string[]> = {
  LON: ["LCY", "LGW", "LHR", "LTN", "STN", "SEN"],
  NYC: ["EWR", "JFK", "LGA"],
  OSA: ["ITM", "KIX", "UKB"],
  SEL: ["GMP", "ICN"],
  // Både byen Shanghai og flyplassen Hongqiao; søk på koden skal dekke begge flyplassene.
  SHA: ["PVG", "SHA"],
  TYO: ["HND", "NRT"],
};
let flightAirportDataPromise: Promise<FlightAirportData[] | undefined> | undefined;
let nokBaseRatesPromise: Promise<NokBaseRates | undefined> | undefined;
const skyscannerFlightOfferCache = new Map<string, TimedPromiseCacheEntry<SkyscannerFlightOfferSearchResult>>();
const skyscannerFlightPlaceCache = new Map<string, TimedPromiseCacheEntry<SkyscannerFlightPlace[]>>();
const TRAVELLINK_SEARCH_QUERY = `
query searchItinerary($searchItineraryRequest: SearchItineraryRequest!) {
  searchItinerary(searchItineraryRequest: $searchItineraryRequest) {
    searchId
    priceTypeDisplayed
    itineraries {
      key
      meRating
      fees { price { amount currency } type }
      legs { segmentKey segmentId }
    }
    segments {
      id
      segment { id duration carrierId sections transportTypes }
    }
    sections {
      id
      section {
        id
        departureDate
        arrivalDate
        duration
        departureId
        destinationId
        carrierId
        transportType
      }
    }
    locations { id location { id iata cityIata cityName name locationType } }
    carriers { id carrier { id name } }
  }
}
`;
const PSN_GC_DEALS_GIFT_CARD_URL = "https://gcdeals.net/no/explore?sort=relevance&category%5B0%5D=1&type%5B0%5D=1";
const PSN_GC_DEALS_GIFT_CARD_REGION_URLS: Record<string, string> = {
  AU: "https://gcdeals.net/no/group/12/playstation-network-cards-aud-australia",
  BR: "https://gcdeals.net/no/group/15/playstation-network-cards-brl-brazil",
  CA: "https://gcdeals.net/no/group/16/playstation-network-cards-cad-canada",
  CH: "https://gcdeals.net/no/group/10/playstation-network-cards-chf-switzerland",
  DE: "https://gcdeals.net/no/group/3/playstation-network-cards-eur-germany",
  DK: "https://gcdeals.net/no/group/515/playstation-network-gift-cards-dkk-denmark",
  ES: "https://gcdeals.net/no/group/11/playstation-network-cards-eur-spain",
  FI: "https://gcdeals.net/no/group/5/playstation-network-cards-eur-finland",
  FR: "https://gcdeals.net/no/group/8/playstation-network-cards-eur-france",
  GB: "https://gcdeals.net/no/group/2/playstation-network-cards-gbp-united-kingdom",
  HK: "https://gcdeals.net/no/group/22/playstation-network-cards-hkd-hong-kong",
  IN: "https://gcdeals.net/no/group/518/playstation-network-gift-cards-inr-india",
  IT: "https://gcdeals.net/no/group/6/playstation-network-cards-eur-italy",
  JP: "https://gcdeals.net/no/group/28/playstation-network-cards-jpy-japan",
  KR: "https://gcdeals.net/no/group/1021/playstation-network-gift-cards-nok-south-korea",
  MX: "https://gcdeals.net/no/group/32/playstation-network-cards-usd-mexico",
  NO: "https://gcdeals.net/no/group/9/playstation-network-cards-nok-norway",
  NZ: "https://gcdeals.net/no/group/34/playstation-network-cards-nzd-new-zealand",
  PL: "https://gcdeals.net/no/group/4/playstation-network-cards-pln-poland",
  SE: "https://gcdeals.net/no/group/522/playstation-network-gift-cards-sek-sweden",
  SG: "https://gcdeals.net/no/group/41/playstation-network-cards-sgd-singapore",
  US: "https://gcdeals.net/no/group/1/playstation-network-cards-usd-united-states",
  TR: "https://gcdeals.net/no/group/1050/playstation-network-gift-cards-try-turkey",
  UA: "https://gcdeals.net/no/group/1078/playstation-network-gift-cards-uah-ukraine",
  ZA: "https://gcdeals.net/no/group/43/playstation-network-cards-zar-south-africa",
};
const PSN_GG_DEALS_GIFT_CARD_URL = "https://gg.deals/gift-cards-group/playstation-network-card-nok-norway/";
const PSN_GG_DEALS_GIFT_CARD_REGION_URLS: Record<string, string> = {
  AU: "https://gg.deals/gift-cards-group/playstation-network-card-aud-australia/",
  BR: "https://gg.deals/gift-cards-group/playstation-network-card-brl-brazil/",
  CA: "https://gg.deals/gift-cards-group/playstation-network-card-cad-canada/",
  CH: "https://gg.deals/gift-cards-group/playstation-network-card-chf-switzerland/",
  DE: "https://gg.deals/gift-cards-group/playstation-network-card-eur-germany/",
  DK: "https://gg.deals/gift-cards-group/playstation-network-card-dkk-denmark/",
  ES: "https://gg.deals/gift-cards-group/playstation-network-card-eur-spain/",
  FI: "https://gg.deals/gift-cards-group/playstation-network-card-eur-finland/",
  FR: "https://gg.deals/gift-cards-group/playstation-network-card-eur-france/",
  GB: "https://gg.deals/gift-cards-group/playstation-network-card-gbp-united-kingdom/",
  HK: "https://gg.deals/gift-cards-group/playstation-network-card-hkd-hong-kong/",
  IN: "https://gg.deals/gift-cards-group/playstation-network-card-inr-india/",
  IT: "https://gg.deals/gift-cards-group/playstation-network-card-eur-italy/",
  JP: "https://gg.deals/gift-cards-group/playstation-network-card-jpy-japan/",
  KR: "https://gg.deals/gift-cards-group/playstation-network-card-krw-korea/",
  MX: "https://gg.deals/gift-cards-group/playstation-network-card-mxn-mexico/",
  NO: "https://gg.deals/gift-cards-group/playstation-network-card-nok-norway/",
  NZ: "https://gg.deals/gift-cards-group/playstation-network-card-nzd-new-zealand/",
  PL: "https://gg.deals/gift-cards-group/playstation-network-card-pln-poland/",
  SE: "https://gg.deals/gift-cards-group/playstation-network-card-sek-sweden/",
  SG: "https://gg.deals/gift-cards-group/playstation-network-card-sgd-singapore/",
  US: "https://gg.deals/gift-cards-group/playstation-network-card-usd-united-states/",
  TR: "https://gg.deals/gift-cards-group/playstation-network-card-try-turkey/",
  UA: "https://gg.deals/gift-cards-group/playstation-network-card-uah-ukraine/",
  ZA: "https://gg.deals/gift-cards-group/playstation-network-card-zar-south-africa/",
};
const ACTIVATED_OFFERS_STORAGE_KEY = "cashback-varsler-activated-offers";
const OFFER_ACTIVATION_TTL_MS = 2 * 60 * 60 * 1000;
const CURRENT_HOST = window.location.hostname.replace(/^www\./, "").toLowerCase();
const PRICE_MATCH_SOURCE_HOSTS = new Set([
  "prisjakt.no",
  "prisjakt.nu",
  "prisjakt.se",
  "prisjagt.dk",
  "pricespy.co.uk",
  "pricespy.co.nz",
  "hintaopas.fi",
  "ledenicheur.fr",
  "godpris.no",
  "pokepris.no",
  "tax-free.no",
  "klarna.com",
  "kelkoo.no",
  "prisradar.no",
  "sesum.no",
  "enhver.no",
  "kassal.app",
]);
function startContentScript(): void {
  if (["no.trustpilot.com", "www.trustpilot.com"].includes(window.location.hostname)) {
    installTrustpilotProfileCapture();
    return;
  }
  installSpennActivationReceiptListener();
  installSpennExtensionDetection();
  if (isNoticeBlockedHost(CURRENT_HOST)) return;
  disposeContentWatchers.push(watchCardBenefitDate(requestCurrentOffers));
  installOfferActivationClickTracker();
  chrome.runtime.onMessage.addListener((message) => {
    if (isNoticeBlockedHost(CURRENT_HOST)) {
      clearNotice();
      return;
    }

    if (isPriceMatchProgressMessage(message)) {
      priceMatchProgressHandlers.get(message.requestId)?.(message);
      return;
    }

    if (isRecord(message) && message.type === "store-reviews-updated" && isFreshTrustpilotResult(message.result, CURRENT_HOST)) {
      updateTrustpilotResult(message.result);
      return;
    }

    if (isCashbackFoundMessage(message) || isCashbackNoneMessage(message)) {
      // Bakgrunnen melder fra ved hver URL-endring, også når siden bare bytter sortering.
      if (!rerenderIfOnlyFlightSortChanged()) requestCurrentOffers();
      return;
    }
    if (isRecord(message) && message.type === "toggle-notice") {
      chrome.storage.local.get(HIDDEN_HOSTS_KEY, (result: Record<string, unknown>) => {
        const hidden = Array.isArray(result[HIDDEN_HOSTS_KEY]) ? (result[HIDDEN_HOSTS_KEY] as string[]) : [];
        const isHidden = hidden.includes(CURRENT_HOST);
        if (isHidden || document.getElementById(HOST_ID) === null) {
          const next = hidden.filter((h) => h !== CURRENT_HOST);
          chrome.storage.local.set({ [HIDDEN_HOSTS_KEY]: next });
          requestCurrentOffers();
        } else {
          chrome.storage.local.set({ [HIDDEN_HOSTS_KEY]: [...hidden, CURRENT_HOST] });
          clearNotice();
        }
      });
    }
  });
  requestCurrentOffers();
  const refreshStoreOnReturn = (): void => {
    if (document.visibilityState === "visible" && storeReviewsStarted) void loadCurrentStoreReviews();
  };
  document.addEventListener("visibilitychange", refreshStoreOnReturn);
  window.addEventListener("focus", refreshStoreOnReturn);
  disposeContentWatchers.push(() => {
    document.removeEventListener("visibilitychange", refreshStoreOnReturn);
    window.removeEventListener("focus", refreshStoreOnReturn);
  });
  installDynamicProductPageRefresh();
  installPanFlightsAutoSearch();
  installTripComLinkFilters();
  installFlightLinkSort();
  installFlightSortClickWatcher();
  installKiwiLinkPlaces();
}
const PRICE_MATCH_PROGRESS_PERIOD_MS = 1800;
const disposeContentWatchers: Array<() => void> = [];
const isContentScriptActive = createContentScriptContextGuard(
  () => chrome.runtime.id,
  () => {
    renderGeneration++;
    lastFlightSortRender = undefined;
    for (const dispose of disposeContentWatchers.splice(0)) dispose();
    clearNotice();
  },
  __USERSCRIPT_BUILD__,
);

// Panelet bygges på nytt for hvert svar; uten dette ville animasjonene startet forfra hver gang.
function syncPriceMatchProgressAnimation(element: HTMLElement): void {
  element.style.setProperty("--price-match-progress-delay", `-${Math.round(performance.now() % PRICE_MATCH_PROGRESS_PERIOD_MS)}ms`);
}

function renderNoticeWithStoredState(
  offers: CashbackOffer[],
  priceMatches: PriceMatchOffer[] = [],
  regionPrices?: PlayStationRegionPriceResult,
): void {
  if (!isContentScriptActive()) return;
  if (isNoticeBlockedHost(CURRENT_HOST)) {
    clearNotice();
    return;
  }

  const isUserscript = __USERSCRIPT_BUILD__;
  chrome.storage.local.get([COLLAPSED_STORAGE_KEY, CHIPS_COLLAPSED_KEY, CODES_COLLAPSED_KEY, PRICE_MATCH_COLLAPSED_KEY, REGION_PRICES_COLLAPSED_KEY, HIDDEN_HOSTS_KEY], (result: Record<string, unknown>) => {
    const hidden = Array.isArray(result[HIDDEN_HOSTS_KEY]) ? (result[HIDDEN_HOSTS_KEY] as string[]) : [];
    if (!isUserscript && hidden.includes(CURRENT_HOST)) return;
    const collapsed = result[COLLAPSED_STORAGE_KEY] === true;
    const chipsCollapsed = result[CHIPS_COLLAPSED_KEY] === true;
    const codesCollapsed = result[CODES_COLLAPSED_KEY] === true;
    const priceMatchCollapsed = result[PRICE_MATCH_COLLAPSED_KEY] === true;
    const regionPricesCollapsed = result[REGION_PRICES_COLLAPSED_KEY] === true;
    void readActivatedOffers()
      .catch(() => ({}))
      .then((activatedOffers) => {
        if (!isContentScriptActive()) return;
        renderNotice(offers, collapsed, chipsCollapsed, codesCollapsed, priceMatchCollapsed, regionPricesCollapsed, activatedOffers, priceMatches, regionPrices);
      });
  });
}
function requestCurrentOffers(): void {
  if (!isContentScriptActive()) return;
  lastOffersRequestUrl = window.location.href;
  if (isNoticeBlockedHost(CURRENT_HOST)) {
    clearNotice();
    return;
  }

  void renderCurrentContext();
}

function installDynamicProductPageRefresh(): void {
  const parsedUrl = parseUrl(window.location.href);
  if (parsedUrl === undefined || !isDynamicPriceMatchHost(parsedUrl)) {
    return;
  }

  if (document.body === null) {
    window.addEventListener("DOMContentLoaded", installDynamicProductPageRefresh, { once: true });
    return;
  }

  let timerId: number | undefined;
  let latestMetaKey = "";
  let latestUrl = window.location.href;
  const scheduleRefresh = (): void => {
    if (!isContentScriptActive()) return;
    if (timerId !== undefined) {
      window.clearTimeout(timerId);
    }

    timerId = window.setTimeout(() => {
      if (!isContentScriptActive()) return;
      const currentUrl = parseUrl(window.location.href);
      if (currentUrl === undefined || !isDynamicPriceMatchProductPage(currentUrl)) {
        // A closed grocery product overlay leaves the listing behind; drop its price match.
        const leftGroceryProduct = latestMetaKey.length > 0 && currentUrl !== undefined && isGroceryWebShopHost(currentUrl);
        latestMetaKey = "";
        if (leftGroceryProduct) requestCurrentOffers();
        return;
      }

      const flightMeta = extractFlightSearchMeta(currentUrl);
      const hotelMeta = flightMeta === undefined ? extractHotelSearchMeta(currentUrl) : undefined;
      const productMeta = flightMeta === undefined && hotelMeta === undefined ? extractProductPageMeta() : undefined;
      const metaKey = flightMeta !== undefined
        ? [
          buildFlightSearchMetaKey(flightMeta),
          isSkyscannerFlightSearchPage(currentUrl) ? readCurrentSkyscannerVisiblePriceKey() : "",
          // Med datovindu kommer PanFlights-raden fra API-et; sidens priser endres ved hvert filterklikk.
          isPanFlightsSearchPage(currentUrl) && flightMeta.dateFlex === undefined ? readCurrentPanFlightsVisiblePriceKey(flightMeta) : "",
          isMomondoFlightSearchPage(currentUrl) ? readCurrentMomondoVisiblePriceKey() : "",
        ].join("|")
        : hotelMeta !== undefined
          ? buildHotelSearchMetaKey(hotelMeta)
          : productMeta === undefined
            ? ""
            : [productMeta.searchTerm, productMeta.productLanguage, productMeta.price, productMeta.currency, productMeta.packageAmount, productMeta.packageUnit, productMeta.volumeMl, productMeta.alcoholPercent, productMeta.codes?.join(",")].join("|");
      // Bytter siden bare sortering, viser panelet radene det allerede har.
      if (flightMeta !== undefined && isSameFlightSearchAsLastRender()) {
        if (lastFlightSortRender?.mode !== readActiveFlightSortMode()) {
          latestMetaKey = metaKey;
          rerenderFlightSortIfChanged();
          return;
        }
        if (Date.now() < flightSortSettlesAt) {
          latestMetaKey = metaKey;
          return;
        }
      }
      if (metaKey.length > 0 && metaKey !== latestMetaKey) {
        latestMetaKey = metaKey;
        requestCurrentOffers();
      }
    }, 250);
  };

  const scheduleLocationRefresh = (): void => {
    if (window.location.href !== latestUrl) {
      latestUrl = window.location.href;
      if (!isSameFlightSearchAsLastRender()) latestMetaKey = "";
    }
    scheduleRefresh();
  };

  const originalPushState = history.pushState;
  const originalReplaceState = history.replaceState;
  history.pushState = function pushState(this: History, ...args: Parameters<History["pushState"]>) {
    const result = originalPushState.apply(this, args);
    scheduleLocationRefresh();
    return result;
  };
  history.replaceState = function replaceState(this: History, ...args: Parameters<History["replaceState"]>) {
    const result = originalReplaceState.apply(this, args);
    scheduleLocationRefresh();
    return result;
  };
  window.addEventListener("popstate", scheduleLocationRefresh);
  window.addEventListener("hashchange", scheduleLocationRefresh);

  const observer = new MutationObserver((mutations) => {
    const hasExternalMutation = mutations.some((mutation) => {
      const target = mutation.target instanceof Element ? mutation.target : mutation.target.parentElement;
      return target === null || target.closest(`#${HOST_ID}`) === null;
    });
    if (hasExternalMutation) {
      scheduleRefresh();
    }
  });

  observer.observe(document.body, { childList: true, subtree: true, characterData: true });
  disposeContentWatchers.push(() => {
    observer.disconnect();
    if (timerId !== undefined) window.clearTimeout(timerId);
    window.removeEventListener("popstate", scheduleLocationRefresh);
    window.removeEventListener("hashchange", scheduleLocationRefresh);
  });
  scheduleRefresh();
}

function isNoticeBlockedHost(hostname: string): boolean {
  return hostname === "cashbacknorge.no";
}

function installPanFlightsAutoSearch(): void {
  const parsedUrl = parseUrl(window.location.href);
  if (
    parsedUrl === undefined ||
    !isPanFlightsSearchPage(parsedUrl) ||
    parsedUrl.searchParams.get(PANFLIGHTS_AUTO_SEARCH_PARAM) !== "1" ||
    parsedUrl.searchParams.get("v2") === null
  ) {
    return;
  }

  const linkFilters = readFlightLinkFilters(parsedUrl);
  let attempts = 0;
  let timerId: number | undefined;
  const tryStartSearch = (): boolean => {
    attempts += 1;
    const searchButton = document.querySelector<HTMLElement>("#dosearch");
    if (searchButton !== null && isVisibleElement(searchButton)) {
      // Stoppvalget styrer også PanFlights' API-søk, så filtrene settes før søket.
      if (linkFilters !== undefined) applyPanFlightsLinkFilters(linkFilters);
      removePanFlightsAutoSearchParam();
      searchButton.click();
      if (linkFilters?.maxDurationMinutes !== undefined) void applyPanFlightsMaxDuration(linkFilters.maxDurationMinutes);
      return true;
    }
    return attempts >= 80;
  };

  if (tryStartSearch()) return;
  timerId = window.setInterval(() => {
    if (tryStartSearch() && timerId !== undefined) {
      window.clearInterval(timerId);
    }
  }, 250);
}

// Glidebryterens skala følger søkeresultatene og finnes ikke i URL-en, så den settes etter søket:
// klikk på sporet og juster til feltet viser grensen eller litt under.
async function applyPanFlightsMaxDuration(maxDurationMinutes: number): Promise<void> {
  const maxHours = Math.floor(maxDurationMinutes / 60);
  for (let attempt = 0; attempt < 80; attempt++) {
    if ([...document.querySelectorAll<HTMLElement>(".packagewrap")].some(isPanFlightsVisiblePackageElement)) break;
    await sleep(250);
  }
  const slider = document.querySelector<HTMLElement>("#routedur-slider-range");
  const amountField = document.querySelector<HTMLInputElement>("#routedur-amount");
  if (slider === null || amountField === null) {
    console.warn(`[Cashback Norge] Fant ikke reisetidsfilteret på ${window.location.href}.`);
    return;
  }

  let fraction = Math.min(1, maxHours / 60);
  for (let attempt = 0; attempt < 8; attempt++) {
    const rect = slider.getBoundingClientRect();
    const init = {
      bubbles: true,
      cancelable: true,
      clientX: rect.left + rect.width * fraction,
      clientY: rect.top + rect.height / 2,
      button: 0,
      buttons: 1,
    };
    slider.dispatchEvent(new MouseEvent("mousedown", init));
    document.dispatchEvent(new MouseEvent("mouseup", init));
    await sleep(400);
    const hours = readPositiveIntegerValue(amountField.value.match(/(\d+)\s*timer/i)?.[1]);
    if (hours === undefined) return;
    if (hours <= maxHours && hours >= maxHours - 2) return;
    fraction = Math.max(0, Math.min(1, hours > maxHours ? fraction * (maxHours / hours) - 0.01 : fraction * (maxHours / hours) + 0.01));
  }
}

// PanFlights: stopp er radioknapper (#radiostops0–3), bagasje er tellere med +/-.
function applyPanFlightsLinkFilters(filters: FlightLinkFilters): void {
  if (filters.maxStops !== undefined) {
    document.querySelector<HTMLInputElement>(`#radiostops${Math.min(filters.maxStops, 3)}`)?.click();
  }
  const setBagCount = (countSelector: string, plusSelector: string, wanted: number): void => {
    const current = readNonNegativeIntegerValue(document.querySelector(countSelector)?.textContent?.trim()) ?? 0;
    for (let count = current; count < wanted; count++) document.querySelector<HTMLElement>(plusSelector)?.click();
  };
  setBagCount("#carryons", ".carrybags .plus", filters.includeCabinBag === true ? 1 : 0);
  setBagCount("#checkedluggages", ".checkedbags .plus", readFlightCheckedBagCount(filters));
}

// Trip.com speiler ikke filtrene i URL-en. Lenken bruker en-US, så etikettene er engelske;
// stopp velges via data-code (maks antall stopp) i filter_stops. Bagasje ligger i
// filter_others (us.trip.com) eller filter_baggage (www.trip.com). Trip reagerer bare på
// klikk på etiketten, og et filter regnes som satt først når aria-checked er "true".
function installTripComLinkFilters(): void {
  const parsedUrl = parseUrl(window.location.href);
  if (parsedUrl === undefined || !parsedUrl.hostname.endsWith("trip.com")) return;
  const filters = readFlightLinkFilters(parsedUrl);
  if (filters === undefined) return;

  const pending = new Set<"stops" | "cabin" | "checked" | "duration">([
    ...(filters.maxStops !== undefined && filters.maxStops > 0 ? ["stops" as const] : []),
    ...(filters.includeCabinBag === true ? ["cabin" as const] : []),
    ...(filters.includeCheckedBag === true ? ["checked" as const] : []),
    ...(filters.maxDurationMinutes !== undefined ? ["duration" as const] : []),
  ]);
  const clickedKeys = new Set<string>();
  const checkOnce = (key: "stops" | "cabin" | "checked", element: HTMLElement | null | undefined): void => {
    if (element === null || element === undefined) return;
    if (element.getAttribute("aria-checked") === "true") {
      pending.delete(key);
      return;
    }
    // Ett klikk per filter; et nytt klikk før Trip har oppdatert ville slått det av igjen.
    if (clickedKeys.has(key)) return;
    clickedKeys.add(key);
    (element.querySelector<HTMLElement>("label") ?? element).click();
  };

  let attempts = 0;
  const timerId = window.setInterval(() => {
    attempts += 1;
    removeUnrequestedTripComFilters(filters, clickedKeys);
    if (pending.has("stops")) {
      checkOnce("stops", document.querySelector<HTMLElement>(
        `[data-testid="filter_stops"] .filter-item[data-code="${filters.maxStops}"] [role="checkbox"]`,
      ));
    }
    const baggageOptions = [...document.querySelectorAll<HTMLElement>(
      '[data-testid="filter_baggage"] [role="checkbox"], [data-testid="filter_others"] [role="checkbox"]',
    )];
    if (pending.has("cabin")) {
      checkOnce("cabin", baggageOptions.find((option) => /carry-on/i.test(option.getAttribute("aria-label") ?? option.textContent ?? "")));
    }
    if (pending.has("checked")) {
      checkOnce("checked", baggageOptions.find((option) => /checked/i.test(option.getAttribute("aria-label") ?? option.textContent ?? "")));
    }
    // Varighetsspennet endrer seg med de andre filtrene, så grensen settes til slutt.
    if (pending.size === 1 && pending.has("duration") && filters.maxDurationMinutes !== undefined &&
      attempts % 4 === 0 && applyTripComMaxDuration(filters.maxDurationMinutes)) {
      pending.delete("duration");
    }
    if ((pending.size === 0 && attempts >= 8) || attempts >= 120) {
      window.clearInterval(timerId);
      if (pending.size > 0) {
        console.warn(`[Cashback Norge] Fant ikke Trip.com-filtrene ${[...pending].join(", ")} på ${window.location.href}.`);
      }
      const currentUrl = parseUrl(window.location.href);
      if (currentUrl !== undefined && currentUrl.searchParams.has(FLIGHT_LINK_FILTERS_PARAM)) {
        currentUrl.searchParams.delete(FLIGHT_LINK_FILTERS_PARAM);
        window.history.replaceState(window.history.state, "", currentUrl.toString());
      }
    }
  }, 500);
}

// Trip husker filtre fra forrige søk og viser dem som brikker; fjern dem søket ikke ber om.
function removeUnrequestedTripComFilters(filters: FlightLinkFilters, clickedKeys: Set<string>): void {
  for (const chip of document.querySelectorAll<HTMLElement>('.filter-item.is-quick-area-v2[aria-label^="Remove the filter:"]')) {
    const name = chip.getAttribute("aria-label")?.replace(/^Remove the filter:\s*/i, "") ?? "";
    const stopValue = readNonNegativeIntegerValue(name.match(/^Up to (\d+) stops?$/i)?.[1]);
    const isUnrequested = (/^Carry-on baggage$/i.test(name) && filters.includeCabinBag !== true) ||
      (/^Checked baggage$/i.test(name) && filters.includeCheckedBag !== true) ||
      (stopValue !== undefined && stopValue !== filters.maxStops) ||
      (/^Total\s/i.test(name) && filters.maxDurationMinutes === undefined);
    const key = `remove:${name}`;
    if (!isUnrequested || clickedKeys.has(key)) continue;
    clickedKeys.add(key);
    (chip.querySelector<HTMLElement>("i") ?? chip).click();
  }
}

// Varighetsfilteret er en glidebryter uten URL-parameter: dra håndtaket for total reisetid.
// Returnerer true når grensen er satt eller allerede dekker hele spennet.
function applyTripComMaxDuration(maxDurationMinutes: number): boolean {
  const section = document.querySelector<HTMLElement>('[data-testid="filter_duration"]');
  const range = section !== null ? readTripComTotalDurationRange(section.innerText.replace(/\s+/g, " ")) : undefined;
  if (section === null || range === undefined) return false;
  if (range.maxMinutes <= maxDurationMinutes) return true;

  const leftHandles = section.querySelectorAll<HTMLElement>('[data-testid="filter_left_point"]');
  const rightHandles = section.querySelectorAll<HTMLElement>('[data-testid="filter_right_point"]');
  const leftHandle = leftHandles[leftHandles.length - 1];
  const rightHandle = rightHandles[rightHandles.length - 1];
  if (leftHandle === undefined || rightHandle === undefined) return false;

  const leftRect = leftHandle.getBoundingClientRect();
  const rightRect = rightHandle.getBoundingClientRect();
  if (rightRect.width === 0 || rightRect.x <= leftRect.x) return false;
  const fraction = Math.max(0, (maxDurationMinutes - range.minMinutes) / (range.maxMinutes - range.minMinutes));
  const startX = rightRect.x + rightRect.width / 2;
  const targetX = leftRect.x + (rightRect.x - leftRect.x) * fraction;
  const clientY = rightRect.y + rightRect.height / 2;
  const fire = (type: string, clientX: number, target: EventTarget, EventClass: typeof MouseEvent): void => {
    target.dispatchEvent(new EventClass(type, { bubbles: true, cancelable: true, clientX, clientY, button: 0, buttons: 1 }));
  };
  fire("pointerdown", startX, rightHandle, PointerEvent);
  fire("mousedown", startX, rightHandle, MouseEvent);
  for (let step = 1; step <= 6; step++) {
    const clientX = startX + (targetX - startX) * (step / 6);
    fire("pointermove", clientX, document, PointerEvent);
    fire("mousemove", clientX, document, MouseEvent);
  }
  fire("pointerup", targetX, document, PointerEvent);
  fire("mouseup", targetX, document, MouseEvent);
  return true;
}

let lastFlightSortRender: { mode: FlightSortMode; searchKey: string; rerender: () => void } | undefined;
let lastOffersRequestUrl: string | undefined;
// Sidens egne priser endres en stund etter et fanebytte; det er ikke et nytt søk.
let flightSortSettlesAt = 0;
const FLIGHT_SORT_SETTLE_MS = 6000;

function isSameFlightSearchAsLastRender(): boolean {
  const parsedUrl = parseUrl(window.location.href);
  const flightMeta = parsedUrl !== undefined && lastFlightSortRender !== undefined ? extractFlightSearchMeta(parsedUrl) : undefined;
  return flightMeta !== undefined && buildFlightSearchMetaKey(flightMeta) === lastFlightSortRender?.searchKey;
}

function rerenderFlightSortIfChanged(): void {
  if (!isContentScriptActive()) return;
  if (lastFlightSortRender === undefined || lastFlightSortRender.mode === readActiveFlightSortMode()) return;
  flightSortSettlesAt = Date.now() + FLIGHT_SORT_SETTLE_MS;
  lastFlightSortRender.rerender();
}

// Fanebytte gir ikke alltid en DOM-endring eller melding fra bakgrunnen med en gang
// (momondo: over 40 s), så klikket selv må også utløse en sjekk.
const FLIGHT_SORT_CLICK_CHECK_DELAYS_MS = [50, 300, 1000, 2500];

function installFlightSortClickWatcher(): void {
  const onClick = (): void => {
    if (!isContentScriptActive()) return;
    if (lastFlightSortRender === undefined) return;
    for (const delayMs of FLIGHT_SORT_CLICK_CHECK_DELAYS_MS) {
      window.setTimeout(() => {
        if (!isContentScriptActive()) return;
        if (lastFlightSortRender?.mode !== readActiveFlightSortMode() && isSameFlightSearchAsLastRender()) rerenderFlightSortIfChanged();
      }, delayMs);
    }
  };
  document.addEventListener("click", onClick, true);
  disposeContentWatchers.push(() => document.removeEventListener("click", onClick, true));
}

function rerenderIfOnlyFlightSortChanged(): boolean {
  const currentUrl = window.location.href;
  // Samme URL betyr nye cashback-data fra bakgrunnen, og de må fortsatt hentes.
  if (lastOffersRequestUrl === undefined || currentUrl === lastOffersRequestUrl || !isSameFlightSearchAsLastRender()) return false;
  lastOffersRequestUrl = currentUrl;
  rerenderFlightSortIfChanged();
  return true;
}

// Skyscanner og Trip.com har ikke sorteringen i URL-en: lenken bærer den, og utvidelsen velger fanen.
function installFlightLinkSort(): void {
  const parsedUrl = parseUrl(window.location.href);
  const value = parsedUrl?.searchParams.get(FLIGHT_LINK_SORT_PARAM);
  const mode = value === "cheapest" || value === "fastest" ? value : undefined;
  if (parsedUrl === undefined || mode === undefined) return;
  const isTrip = parsedUrl.hostname.endsWith("trip.com");
  if (!isTrip && !isSkyscannerFlightSearchPage(parsedUrl)) return;

  let attempts = 0;
  const timerId = window.setInterval(() => {
    attempts += 1;
    // Trip laster listen på nytt når filtrene settes, så sorteringen velges etter dem.
    if (isTrip && attempts < 12) return;
    const applied = isTrip ? applyTripComLinkSort(mode) : applySkyscannerLinkSort(mode);
    if (!applied && attempts < 80) return;
    window.clearInterval(timerId);
    if (!applied) console.warn(`[Cashback Norge] Fant ikke sorteringen ${mode} på ${window.location.href}.`);
    const currentUrl = parseUrl(window.location.href);
    if (currentUrl?.searchParams.has(FLIGHT_LINK_SORT_PARAM) === true) {
      currentUrl.searchParams.delete(FLIGHT_LINK_SORT_PARAM);
      window.history.replaceState(window.history.state, "", currentUrl.toString());
    }
  }, 500);
}

function applySkyscannerLinkSort(mode: "cheapest" | "fastest"): boolean {
  const label = [...document.querySelectorAll<HTMLElement>('[class*="QuickSort"] [role="radiogroup"] label')]
    .find((element) => (mode === "cheapest" ? /^Billigst/i : /^Raskest/i).test(element.innerText.trim()));
  if (label === undefined) return false;
  label.click();
  return true;
}

function applyTripComLinkSort(mode: "cheapest" | "fastest"): boolean {
  if (mode === "cheapest") {
    const tab = [...document.querySelectorAll<HTMLElement>('[data-testid^="sort_type_item_"]')]
      .find((element) => /^Cheapest/i.test(element.innerText.trim()));
    if (tab === undefined) return false;
    tab.click();
    return true;
  }
  const fastestOption = (): HTMLElement | undefined => [...document.querySelectorAll<HTMLElement>('[data-testid="sort-dropdown-item"]')]
    .find((element) => /^Fastest/i.test(element.innerText.trim()));
  if (fastestOption() === undefined) {
    [...document.querySelectorAll<HTMLElement>("div, span")]
      .find((element) => element.children.length <= 4 && element.innerText?.trim() === "Sort by")
      ?.click();
  }
  const option = fastestOption();
  if (option === undefined) return false;
  option.click();
  return true;
}

// Panelet følger sorteringen siden står på. Sider uten kjent sortering regnes som «Best».
function readActiveFlightSortMode(): FlightSortMode {
  const parsedUrl = parseUrl(window.location.href);
  if (parsedUrl === undefined) return "best";
  const linkMode = parsedUrl.searchParams.get(FLIGHT_LINK_SORT_PARAM);
  if (linkMode === "cheapest" || linkMode === "fastest") return linkMode;
  const hostname = parsedUrl.hostname.replace(/^www\./, "").toLowerCase();
  // FINN, momondo, PanFlights og Kiwi har sorteringen i URL-en; PanFlights og Kiwi fjerner den ved «Beste».
  const urlMode = hostname === "finn.no"
    ? readFlightSortUrlValue("finn", parsedUrl.searchParams.get("sortCriteria"))
    : hostname === "momondo.no"
      ? readFlightSortUrlValue("momondo", parsedUrl.searchParams.get("sort"))
      : isPanFlightsSearchPage(parsedUrl)
        ? readFlightSortUrlValue("panflights", parsedUrl.searchParams.get("order"))
        : hostname === "kiwi.com"
          ? readFlightSortUrlValue("kiwi", parsedUrl.searchParams.get("sortBy"))
          : undefined;
  if (urlMode !== undefined) return urlMode;
  if (isGoogleFlightsSearchPage(parsedUrl)) {
    if (document.querySelector('[aria-label^="Sortert etter flytid"]') !== null) return "fastest";
    return /^Billigst/.test(document.querySelector<HTMLElement>('[role="tab"][aria-selected="true"]')?.innerText.trim() ?? "") ? "cheapest" : "best";
  }
  if (isSkyscannerFlightSearchPage(parsedUrl)) {
    return readFlightSortLabel(document.body?.innerText.match(/sortert etter[^\n]{0,24}/i)?.[0]) ?? "best";
  }
  if (hostname.endsWith("trip.com")) {
    // Recommended og Cheapest er faner; Fastest ligger i «Sort by» og vises i new-m-sort-selected.
    return readFlightSortLabel(
      document.querySelector<HTMLElement>(".sort-type.is-selected, .new-m-sort-selected.is-selected")?.innerText,
    ) ?? "best";
  }
  return "best";
}

function isPanFlightsSearchPage(parsedUrl: URL): boolean {
  const hostname = parsedUrl.hostname.replace(/^www\./, "").toLowerCase();
  return (hostname === "panflights.no" || hostname === "panflights.com") &&
    /(?:^|\/)(?:nb\/)?(?:roundtrip|oneway)\/?$/i.test(parsedUrl.pathname);
}

function removePanFlightsAutoSearchParam(): void {
  const parsedUrl = parseUrl(window.location.href);
  if (parsedUrl === undefined) return;
  parsedUrl.searchParams.delete(PANFLIGHTS_AUTO_SEARCH_PARAM);
  parsedUrl.searchParams.delete(FLIGHT_LINK_FILTERS_PARAM);
  window.history.replaceState(window.history.state, "", parsedUrl.toString());
}

function isVisibleElement(element: HTMLElement): boolean {
  const style = window.getComputedStyle(element);
  return style.display !== "none" &&
    style.visibility !== "hidden" &&
    style.opacity !== "0" &&
    element.getClientRects().length > 0;
}

function hasBlockedHostname(blockedHosts: ReadonlySet<string>, hostname: string): boolean {
  return [...blockedHosts].some((blockedHost) => hostname === blockedHost || hostname.endsWith(`.${blockedHost}`));
}

let renderGeneration = 0;
// Produktprismatch venter på den tregeste kilden. Panelet vises før det og sier at søket pågår,
// og «none» skiller et ferdig søk uten treff fra et som ikke er ferdig.
let productPriceMatchStatus: "idle" | "searching" | "none" = "idle";
// Like the flight rows: which sources are still searching, and whether ratings are still loading.
let productPriceMatchProgress: Pick<PriceMatchProgress, "pendingSources" | "reviewsPending"> | undefined;
const priceMatchProgressHandlers = new Map<string, (progress: PriceMatchProgress) => void>();
// The product whose search finished last. A new search for it (URL or page updates) keeps the shown
// rows until the new result is in, instead of going back to the loading rows.
let lastProductPriceMatchKey: string | undefined;
const PRODUCT_PRICE_MATCH_SOURCES = new Set(["prisjakt", "godpris", "klarna", "prisradar", "isthereanydeal", "taxfree", "sesum", "enhver", "kassal", "pokepris", "etilbudsavis"]);
let trustpilotResult: TrustpilotResult | undefined;
let storeReviewsStarted = false;
let rerenderStoreReviews: (() => void) | undefined;
const userscriptStoreReviews = createStoredTrustpilotClient(userscriptTrustpilotRequest);

function visibleTrustpilotResult(): TrustpilotResult | undefined {
  return isFreshTrustpilotResult(trustpilotResult, CURRENT_HOST) && trustpilotResult.status !== "not-found" ? trustpilotResult : undefined;
}

function updateTrustpilotResult(result: TrustpilotResult): void {
  if (!isContentScriptActive() || !isFreshTrustpilotResult(result, CURRENT_HOST)) return;
  if (trustpilotResult?.checkedAt === result.checkedAt && trustpilotResult.status === result.status) return;
  trustpilotResult = result;
  if (rerenderStoreReviews) rerenderStoreReviews();
  else requestCurrentOffers();
}

async function loadCurrentStoreReviews(): Promise<void> {
  if (!isContentScriptActive()) return;
  if (__USERSCRIPT_BUILD__) {
    const [result, prisjakt] = await Promise.all([
      userscriptStoreReviews.get(CURRENT_HOST),
      prisjaktShopRating ? Promise.resolve(prisjaktShopRating) : findPrisjaktShopRating(location.origin, userscriptJsonRequest).catch(() => undefined),
    ]);
    updatePrisjaktShopRating(prisjakt);
    if (result) updateTrustpilotResult(result);
  } else {
    const response = await sendRuntimeMessage<StoreReviewsResponse>({ type: "get-store-reviews", url: location.origin });
    if (response?.ok) updatePrisjaktShopRating(response.prisjakt && isProductReviews({ store: response.prisjakt }) ? response.prisjakt : undefined);
    if (response?.ok && response.result && isFreshTrustpilotResult(response.result, CURRENT_HOST)) updateTrustpilotResult(response.result);
  }
}

// Prisjakt's rating of the current shop by domain, kept for the session like the Trustpilot result.
let prisjaktShopRating: StoreRating | undefined;
function updatePrisjaktShopRating(rating: StoreRating | undefined): void {
  if (rating === undefined || prisjaktShopRating?.count === rating.count) return;
  prisjaktShopRating = rating;
  if (rerenderStoreReviews) rerenderStoreReviews();
  else requestCurrentOffers();
}

function startStoreReviews(offers: CashbackOffer[]): void {
  // Send only the merchant domain, never a product URL, account path or search history.
  if (storeReviewsStarted || PRICE_MATCH_SOURCE_HOSTS.has(CURRENT_HOST) || !trustpilotDomain(CURRENT_HOST) ||
    offers.length === 0 && extractProductPageMeta() === undefined) return;
  storeReviewsStarted = true;
  void loadCurrentStoreReviews().catch((error: unknown) => console.warn("[Cashback Norge] Trustpilot:", error));
}

function installTrustpilotProfileCapture(): void {
  if (!trustpilotPageDomain(location.href)) return;
  let attempts = 0;
  const capture = async (): Promise<boolean> => {
    const domain = trustpilotPageDomain(location.href);
    const script = document.getElementById("__NEXT_DATA__");
    const profile = domain && script ? readTrustpilotPage(script.outerHTML, domain) : undefined;
    if (!profile) return false;
    let captured = false;
    if (__USERSCRIPT_BUILD__) captured = await userscriptStoreReviews.capture(profile, location.href) !== undefined;
    else {
      const response = await sendRuntimeMessage<StoreReviewsResponse>({ type: "capture-store-reviews", profile });
      captured = response?.ok === true && response.result !== undefined;
    }
    if (captured) document.documentElement.dataset.cashbackTrustpilotCaptured = domain;
    return captured;
  };
  const timer = window.setInterval(() => {
    attempts++;
    void capture().then((captured) => { if (captured || attempts >= 20) window.clearInterval(timer); }).catch(() => window.clearInterval(timer));
  }, 500);
}

// Preserve HTTP errors from GM; other source transports intentionally return undefined.
async function userscriptTrustpilotRequest(url: string): ReturnType<TrustpilotRequest> {
  const request = typeof GM_xmlhttpRequest === "function" ? GM_xmlhttpRequest :
    typeof GM !== "undefined" && typeof GM.xmlHttpRequest === "function" ? GM.xmlHttpRequest : undefined;
  if (!request) throw new Error("Trustpilot: userscriptets nettverkstransport er ikke tilgjengelig");
  return new Promise((resolve, reject) => {
    const onload = (response: UserscriptHttpResponse): void => resolve({ status: response.status ?? 0,
      text: typeof response.responseText === "string" ? response.responseText : typeof response.response === "string" ? response.response : "" });
    const pending = request({ url, method: "GET", timeout: 8000, headers: { Accept: "application/json,text/html" }, onload,
      onerror: () => reject(new Error("Trustpilot: nettverksfeil")), ontimeout: () => reject(new Error("Trustpilot: tidsavbrudd etter 8 sekunder")) });
    if (isPromiseLike(pending)) pending.then((response) => onload(response as UserscriptHttpResponse), reject);
  });
}

let runtimeCardOffers: CashbackOffer[] = [];
const electricityComparison = createElectricityComparison({
  getUrl: () => window.location.href,
  requestJson: userscriptJsonRequest,
  catalogCache: {
    read: async () => (await chrome.storage.local.get(ELECTRICITY_SUPPLIER_CACHE_KEY))[ELECTRICITY_SUPPLIER_CACHE_KEY],
    write: async (catalog) => { await chrome.storage.local.set({ [ELECTRICITY_SUPPLIER_CACHE_KEY]: catalog }); },
  },
  findOffers: async (message) => {
    if (isUserscriptRuntime()) return findPriceMatches(message, userscriptJsonRequest, userscriptTextRequest);
    const response = await sendRuntimeMessage<PriceMatchForProductResponse>(message);
    if (response === undefined || !isPriceMatchForProductResponse(response)) throw new Error("Forbrukerrådet: fikk ikke svar fra extensionen");
    if (!response.ok) throw new Error(response.reason);
    return response.offers ?? (response.offer !== undefined ? [response.offer] : []);
  },
});

const mobileComparison = createAutomaticComparison({
  getUrl: () => location.href, sourceName: "Tek.no",
  prepare: () => loadMobileSuppliers(userscriptJsonRequest, {
    read: async () => (await chrome.storage.local.get(MOBILE_SUPPLIER_CACHE_KEY))[MOBILE_SUPPLIER_CACHE_KEY],
    write: async (catalog) => { await chrome.storage.local.set({ [MOBILE_SUPPLIER_CACHE_KEY]: catalog }); },
  }),
  isSupported: () => getMobileSupplier(location.href) !== undefined && !extractProductPageMeta()?.codes?.length,
  load: async (url) => {
    const message = { type: "get-price-match-for-product" as const, url, searchTerm: "Mobilabonnement", mobile: true };
    if (isUserscriptRuntime()) return findPriceMatches(message, userscriptJsonRequest, userscriptTextRequest);
    const response = await sendRuntimeMessage<PriceMatchForProductResponse>(message);
    if (!response || !isPriceMatchForProductResponse(response)) throw new Error("Fikk ikke svar fra extensionen");
    if (!response.ok) throw new Error(response.reason);
    return response.offers ?? (response.offer ? [response.offer] : []);
  },
});
function isAutomaticComparisonSupported(): boolean { return electricityComparison.isSupported() || mobileComparison.isSupported(); }

async function renderCurrentContext(): Promise<void> {
  const generation = ++renderGeneration;
  const productKey = productPriceMatchKey();
  const searchesProducts = productKey !== undefined;
  const refreshesShownProduct = searchesProducts && productKey === lastProductPriceMatchKey && document.getElementById(HOST_ID) !== null;
  const showsProductProgress = searchesProducts && !refreshesShownProduct;
  if (!refreshesShownProduct) productPriceMatchStatus = searchesProducts ? "searching" : "idle";
  const offersPromise = getCurrentOffers().catch(() => []);
  void offersPromise.then(startStoreReviews);
  const regionPricesPromise = getRegionPricesForCurrentPage().catch(() => undefined);
  let priceMatchesSettled = false;
  if (!refreshesShownProduct) productPriceMatchProgress = undefined;
  if (showsProductProgress) {
    // Cashback og koder kommer fra den lokale indeksen og skal ikke vente på prismatch-kildene.
    void offersPromise.then((offers) => {
      if (generation !== renderGeneration || priceMatchesSettled) return;
      renderNoticeWithStoredState(offers);
    });
  }
  // Hver kilde fyller inn sin rad når den svarer, slik som for fly.
  // Regionpriser er sjeldne og kan være trege; delresultater venter ikke på dem.
  let knownRegionPrices: PlayStationRegionPriceResult | undefined;
  void regionPricesPromise.then((regionPrices) => { knownRegionPrices = regionPrices; });
  const renderProductProgress = (progress: PriceMatchProgress): void => {
    void offersPromise.then((offers) => {
      if (generation !== renderGeneration || priceMatchesSettled) return;
      productPriceMatchProgress = { pendingSources: progress.pendingSources, reviewsPending: progress.reviewsPending };
      renderNoticeWithStoredState(offers, progress.offers, knownRegionPrices);
    });
  };
  const renderPartialPriceMatches = (partialMatches: PriceMatchOffer[]): void => {
    void Promise.all([offersPromise, regionPricesPromise]).then(([offers, regionPrices]) => {
      if (generation !== renderGeneration || priceMatchesSettled || partialMatches.length === 0) return;
      renderNoticeWithStoredState(offers, partialMatches, regionPrices);
    });
  };
  const [offers, priceMatches, regionPrices] = await Promise.all([
    offersPromise,
    getPriceMatchesForCurrentPage(renderPartialPriceMatches, showsProductProgress ? renderProductProgress : undefined).catch(() => []),
    regionPricesPromise,
  ]);
  priceMatchesSettled = true;
  if (generation !== renderGeneration) return;
  productPriceMatchStatus = searchesProducts && priceMatches.length === 0 ? "none" : "idle";
  productPriceMatchProgress = undefined;
  lastProductPriceMatchKey = productKey;
  if (offers.length > 0 || priceMatches.length > 0 || (regionPrices?.prices.length ?? 0) > 0 || isAutomaticComparisonSupported() || visibleTrustpilotResult() !== undefined || prisjaktShopRating !== undefined) {
    renderNoticeWithStoredState(offers, priceMatches, regionPrices);
    scheduleFlightPriceMatchMaturation(generation, offers, priceMatches, regionPrices);
    return;
  }
  clearNotice();
}

// Samme vei som getPriceMatchesForCurrentPage: fly og hotell har egne rader og egen fremdrift.
// Undefined når siden ikke får et produktsøk; ellers en nøkkel for produktet som søkes.
function productPriceMatchKey(): string | undefined {
  const parsedUrl = parseUrl(window.location.href);
  if (parsedUrl === undefined || extractFlightSearchMeta(parsedUrl) !== undefined || extractHotelSearchMeta(parsedUrl) !== undefined) return undefined;
  const meta = extractProductPageMeta();
  if (meta === undefined) return undefined;
  return [meta.searchTerm, meta.productLanguage, meta.price, meta.currency, meta.packageAmount, meta.packageUnit, meta.volumeMl, meta.alcoholPercent, meta.codes?.join(",")].join("|");
}

async function getCurrentOffers(): Promise<CashbackOffer[]> {
  const message: GetOffersForUrlMessage = {
    type: "get-offers-for-url",
    url: window.location.href,
  };
  const response = await sendRuntimeMessage<OffersForUrlResponse>(message);
  if (response !== undefined && isOffersForUrlResponse(response) && response.ok) {
    applyRuntimeProviderMeta(response.providers);
    runtimeCardOffers = response.cardOffers ?? [];
    if (response.offers.length > 0) return response.offers;
  }
  return readBundledOffersForCurrentUrl();
}

// Chip metadata delivered with the cashback index, so providers added after
// this extension build still get correct names and colors.
type RuntimeProviderMeta = { name: string; tip?: string; bg?: string; fg?: string; border?: string };
const RUNTIME_PROVIDER_META: Record<string, RuntimeProviderMeta> = {};

function applyRuntimeProviderMeta(providers: Record<string, unknown> | undefined): void {
  if (providers === undefined) return;
  for (const [id, meta] of Object.entries(providers)) {
    if (!/^[a-z0-9-]+$/.test(id) || !isRecord(meta) || typeof meta.name !== "string") continue;
    RUNTIME_PROVIDER_META[id] = {
      name: meta.name,
      ...(typeof meta.tip === "string" ? { tip: meta.tip } : {}),
      ...(isCssHexColor(meta.bg) ? { bg: meta.bg } : {}),
      ...(isCssHexColor(meta.fg) ? { fg: meta.fg } : {}),
      ...(isCssHexColor(meta.border) ? { border: meta.border } : {}),
    };
    PROVIDER_NAMES[id] = meta.name;
  }
}

function isCssHexColor(value: unknown): value is string {
  return typeof value === "string" && /^#[0-9a-fA-F]{3,8}$/.test(value);
}

function buildRuntimeProviderCss(): string {
  return Object.entries(RUNTIME_PROVIDER_META)
    .filter(([, meta]) => meta.bg !== undefined || meta.fg !== undefined)
    .map(([id, meta]) => {
      const parts: string[] = [];
      if (meta.bg !== undefined) parts.push(`background: ${meta.bg};`);
      if (meta.fg !== undefined) parts.push(`color: ${meta.fg};`);
      return `\n    .provider-${id} { ${parts.join(" ")} }`;
    })
    .join("");
}
async function readBundledOffersForCurrentUrl(): Promise<CashbackOffer[]> {
  const parsedUrl = parseUrl(window.location.href);
  if (
    parsedUrl === undefined ||
    (parsedUrl.protocol !== "http:" && parsedUrl.protocol !== "https:")
  ) {
    return [];
  }
  try {
    const remote = isUserscriptRuntime();
    const response = await fetch(chrome.runtime.getURL("cashback-index.json"), remote ? { cache: "no-cache", signal: AbortSignal.timeout(10000) } : {});
    if (!response.ok) return [];
    const value: unknown = await response.json();
    if (!isCashbackIndex(value)) {
      return [];
    }
    applyRuntimeProviderMeta((value as { providers?: Record<string, unknown> }).providers);
    // The userscript fetches the published index on date changes. Only the
    // extension has a bundled copy that can be older than the background's data.
    if (remote || runtimeCardOffers.length === 0) runtimeCardOffers = getCardBenefitOffers(value.offers);
    return findOffersForHostname(value, parsedUrl.hostname);
  } catch {
    return [];
  }
}

async function getPriceMatchesForCurrentPage(
  onFlightProgress?: (offers: PriceMatchOffer[]) => void,
  onProductProgress?: (progress: PriceMatchProgress) => void,
): Promise<PriceMatchOffer[]> {
  await Promise.all([electricityComparison.prepare(), mobileComparison.prepare()]);
  if (electricityComparison.isSupported()) return electricityComparison.getOffers();
  if (mobileComparison.isSupported()) return mobileComparison.getOffers();
  const flightOffers = await findFlightPriceMatchOffers(onFlightProgress);
  if (flightOffers.length > 0) return flightOffers;

  const hotelOffers = await findHotelPriceMatchOffers();
  if (hotelOffers.length > 0) return hotelOffers;

  const productMeta = extractProductPageMeta();
  if (productMeta === undefined) return [];
  const reportProgress = onProductProgress === undefined
    ? undefined
    : (progress: PriceMatchProgress): void => onProductProgress({ ...progress, offers: withGoogleShoppingOffer(progress.offers, productMeta.searchTerm) });
  const requestId = reportProgress === undefined ? undefined : `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 10)}`;
  const message: GetPriceMatchForProductMessage = {
    type: "get-price-match-for-product",
    ...productMeta,
    ...(requestId !== undefined ? { requestId } : {}),
  };
  if (isUserscriptRuntime()) {
    return withGoogleShoppingOffer(
      await findPriceMatches(message, userscriptJsonRequest, userscriptTextRequest, reportProgress === undefined ? {} : { onProgress: reportProgress }),
      productMeta.searchTerm,
    );
  }

  if (requestId !== undefined && reportProgress !== undefined) priceMatchProgressHandlers.set(requestId, reportProgress);
  try {
    const response = await sendRuntimeMessage<PriceMatchForProductResponse>(message);
    if (response !== undefined && isPriceMatchForProductResponse(response) && response.ok) {
      return withGoogleShoppingOffer(response.offers ?? (response.offer !== undefined ? [response.offer] : []), productMeta.searchTerm);
    }
    return [];
  } finally {
    if (requestId !== undefined) priceMatchProgressHandlers.delete(requestId);
  }
}

function isPriceMatchProgressMessage(value: unknown): value is PriceMatchProgress & { type: "price-match-progress"; requestId: string } {
  return isRecord(value) &&
    value.type === "price-match-progress" &&
    typeof value.requestId === "string" &&
    Array.isArray(value.offers) && value.offers.every(isPriceMatchOffer) &&
    Array.isArray(value.pendingSources) && value.pendingSources.every((source) => typeof source === "string" && PRODUCT_PRICE_MATCH_SOURCES.has(source)) &&
    typeof value.reviewsPending === "boolean";
}

// Ren deeplink nederst i panelet — vi henter aldri priser fra Google. Vises kun
// når en annen kilde har funnet noe (som prisradar-gatingen: et bekreftet treff
// først), og aldri på Googles egne sider.
function withGoogleShoppingOffer(offers: PriceMatchOffer[], searchTerm: string): PriceMatchOffer[] {
  if (offers.length === 0) return offers;

  const hostname = parseUrl(window.location.href)?.hostname.replace(/^www\./, "").toLowerCase();
  if (hostname === undefined || hostname === "google.com" || hostname.startsWith("google.") || hostname.endsWith(".google.com")) {
    return offers;
  }

  const params = new URLSearchParams({ udm: "28", q: searchTerm, hl: "no", gl: "no" });
  return [
    ...offers,
    {
      source: "googleshopping",
      sourceName: "Google",
      matchedExactProduct: true,
      details: `Søk: ${searchTerm}`,
      shopName: "Sammenlign selv",
      price: "?",
      amount: FLIGHT_STATIC_PRICE_SORT_AMOUNT,
      sortAmount: FLIGHT_STATIC_PRICE_SORT_AMOUNT,
      currency: "NOK",
      productName: searchTerm,
      productUrl: `https://www.google.com/search?${params.toString()}`,
    },
  ];
}

type FlightOfferFindOptions = {
  // Modningsrunde: hent et kjapt øyeblikksbilde i stedet for full poll-løkke.
  refresh?: boolean;
  // Billigste reise først i stedet for kildens standardrekkefølge («Best»).
  sortByPrice?: boolean;
};

type FlightLiveOfferFinder = {
  source: NonNullable<PriceMatchOffer["source"]>;
  sourceName: string;
  findOffer: (options?: FlightOfferFindOptions) => Promise<PriceMatchOffer | undefined>;
};

type FlightPriceMatchSession = {
  staticOffers: PriceMatchOffer[];
  liveOfferFinders: FlightLiveOfferFinder[];
};

// onProgress får faste rader med én gang og en ny liste hver gang en kilde svarer,
// slik at panelet ikke venter på den tregeste kilden.
async function findFlightPriceMatchOffers(onProgress?: (offers: PriceMatchOffer[]) => void): Promise<PriceMatchOffer[]> {
  const session = await buildFlightPriceMatchSession();
  if (session === undefined) return [];
  if (onProgress === undefined) {
    return mergeFlightPriceMatchOffers(session.staticOffers, await runFlightLiveOfferFinders(session.liveOfferFinders));
  }

  const generation = renderGeneration;
  const liveOffers: PriceMatchOffer[] = [];
  const pendingSources = new Set(session.liveOfferFinders.map((finder) => finder.source));
  const reportProgress = (): void => {
    onProgress(mergeFlightPriceMatchOffers(session.staticOffers, liveOffers).map((offer) => {
      return offer.source !== undefined && pendingSources.has(offer.source) ? { ...offer, searchIncomplete: true } : offer;
    }));
  };
  reportProgress();
  await Promise.all(session.liveOfferFinders.map(async ({ source, sourceName, findOffer }) => {
    const offer = await safelyFindFlightPriceMatchOffer(sourceName, () => findOffer());
    if (generation !== renderGeneration) return;
    if (offer !== undefined) liveOffers.push(offer);
    pendingSources.delete(source);
    reportProgress();
    if (offer?.searchIncomplete !== true) return;

    // Hver kilde modnes for seg, så raden blir ferdig når kilden er det og ikke venter på den tregeste.
    const replaceOffer = (nextOffer: PriceMatchOffer): void => {
      liveOffers[liveOffers.findIndex((liveOffer) => liveOffer.source === source)] = nextOffer;
      reportProgress();
    };
    let currentOffer = offer;
    const maturationDelays = offer.dateFlex !== undefined
      ? [...FLIGHT_PRICE_MATURATION_DELAYS_MS, ...FLIGHT_DATE_FLEX_EXTRA_MATURATION_DELAYS_MS]
      : FLIGHT_PRICE_MATURATION_DELAYS_MS;
    for (const delayMs of maturationDelays) {
      await sleep(delayMs);
      if (generation !== renderGeneration) return;
      const refreshedOffer = await safelyFindFlightPriceMatchOffer(sourceName, () => findOffer({ refresh: true }));
      if (generation !== renderGeneration) return;
      if (refreshedOffer === undefined) continue;
      // Umodne øyeblikksbilder kan mangle de billigste resultatene; behold beste pris til søket er ferdig.
      const nextOffer = refreshedOffer.searchIncomplete === true &&
        (currentOffer.sortAmount ?? currentOffer.amount) < (refreshedOffer.sortAmount ?? refreshedOffer.amount)
        ? currentOffer
        : refreshedOffer;
      if (JSON.stringify(nextOffer) !== JSON.stringify(currentOffer)) replaceOffer(nextOffer);
      currentOffer = nextOffer;
      if (nextOffer.searchIncomplete !== true) return;
    }
    // Backoff-budsjettet er brukt opp – fjern «oppdaterer»-indikatoren fra raden.
    const { searchIncomplete: _searchIncomplete, ...settledOffer } = currentOffer;
    replaceOffer(settledOffer);
  }));
  return mergeFlightPriceMatchOffers(session.staticOffers, liveOffers);
}

async function buildFlightPriceMatchSession(): Promise<FlightPriceMatchSession | undefined> {
  const parsedUrl = parseUrl(window.location.href);
  if (parsedUrl === undefined) return undefined;

  const flightMeta = extractFlightSearchMeta(parsedUrl);
  if (flightMeta === undefined || !isFlightSearchPassengerMatchSupported(flightMeta)) return undefined;

  const [airportLookup, panFlightsPlaces] = await Promise.all([
    buildFlightAirportLookup(flightMeta),
    ENABLE_PANFLIGHTS_FLIGHT_PRICE_SOURCE ? fetchPanFlightsSearchPlaces(flightMeta) : undefined,
  ]);
  const dateFlex = flightMeta.dateFlex;
  const routeTitle = `${flightMeta.origin} → ${flightMeta.destination}`;
  const fullSearchDetails = [
    formatFlightDateRange(flightMeta),
    formatFlightPassengerText(flightMeta),
    ...formatFlightSearchFilterDetails(flightMeta),
    formatFlightAirportScopeText(flightMeta, airportLookup),
  ].join(", ");
  const cardSearchDetails = formatFlightCardSearchDetails(flightMeta);

  const staticOffers = [
    buildFlightPriceMatchOffer({
      source: "finnreise",
      sourceName: "FINN",
      productUrl: buildDefaultFinnFlightSearchUrl(flightMeta),
      routeTitle,
      cardSearchDetails,
      fullSearchDetails,
    }),
    ...(ENABLE_PANFLIGHTS_FLIGHT_PRICE_SOURCE
      ? [buildFlightPriceMatchOffer({
        source: "panflights",
        sourceName: "PanFlights",
        productUrl: buildPanFlightsFlightSearchUrl(flightMeta, "best", panFlightsPlaces),
        routeTitle,
        cardSearchDetails,
        fullSearchDetails,
      })]
      : []),
    // Kiwi-raden får pris fra Kiwis GraphQL-API (findKiwiFlightPriceMatchOffer).
    buildKiwiFlightPriceMatchOffer(flightMeta, routeTitle, cardSearchDetails, fullSearchDetails),
    // Ren deeplink — vi henter aldri priser fra Google. tfs-parameteren bærer
    // kabin/voksne/maks stopp, så søket er ferdig utfylt når brukeren klikker.
    ...(isGoogleFlightsSearchPage(parsedUrl)
      ? []
      : [withFlightSortLinks(buildFlightPriceMatchOffer({
        source: "googleflights",
        sourceName: "Google",
        productUrl: buildGoogleFlightsSearchUrl(flightMeta),
        routeTitle,
        cardSearchDetails,
        fullSearchDetails,
      }), (mode) => buildGoogleFlightsSearchUrl(flightMeta, mode))]),
  ];

  const liveOfferFinders: FlightLiveOfferFinder[] = [
    {
      source: "finnreise",
      sourceName: "FINN",
      findOffer: (options?: FlightOfferFindOptions) => dateFlex !== undefined
        ? findFinnFlexibleDatesOffer(flightMeta, routeTitle, fullSearchDetails, airportLookup, dateFlex, options)
        : findFinnFlightPriceMatchOffer(flightMeta, routeTitle, fullSearchDetails, airportLookup, options),
    },
    ...(ENABLE_PANFLIGHTS_FLIGHT_PRICE_SOURCE
      ? [{ source: "panflights" as const, sourceName: "PanFlights", findOffer: () => findPanFlightsFlightPriceMatchOffer(flightMeta, routeTitle, fullSearchDetails, airportLookup, dateFlex) }]
      : []),
    {
      source: "momondo",
      sourceName: "momondo",
      findOffer: (options?: FlightOfferFindOptions) => dateFlex !== undefined
        ? findMomondoFlexibleDatesOffer(flightMeta, routeTitle, fullSearchDetails, airportLookup, dateFlex, options)
        : findMomondoFlightPriceMatchOffer(flightMeta, routeTitle, fullSearchDetails, airportLookup),
    },
    {
      source: "skyscanner",
      sourceName: "Skyscanner",
      findOffer: (options?: FlightOfferFindOptions) => dateFlex !== undefined
        ? findSeparateSearchFlexibleDatesOffer({
          source: "skyscanner",
          sourceName: "Skyscanner",
          flightMeta,
          routeTitle,
          searchDetails: fullSearchDetails,
          dateFlex,
          options,
          findExactOffer: (exactMeta) => findSkyscannerFlightPriceMatchOffer(exactMeta, routeTitle, fullSearchDetails, airportLookup),
        })
        : findSkyscannerFlightPriceMatchOffer(flightMeta, routeTitle, fullSearchDetails, airportLookup),
    },
    ...(ENABLE_TRAVELLINK_FLIGHT_PRICE_SOURCE
      ? [{ source: "travellink" as const, sourceName: "Travellink", findOffer: () => findTravellinkFlightPriceMatchOffer(flightMeta, routeTitle, fullSearchDetails) }]
      : []),
    ...(ENABLE_TRIP_COM_FLIGHT_PRICE_SOURCE
      ? [{
        source: "tripcom" as const,
        sourceName: "Trip",
        findOffer: (options?: FlightOfferFindOptions) => dateFlex !== undefined
          ? findSeparateSearchFlexibleDatesOffer({
            source: "tripcom",
            sourceName: "Trip",
            flightMeta,
            routeTitle,
            searchDetails: fullSearchDetails,
            dateFlex,
            options,
            findExactOffer: (exactMeta) => findTripComFlightPriceMatchOffer(exactMeta, routeTitle, fullSearchDetails, airportLookup),
          })
          : findTripComFlightPriceMatchOffer(flightMeta, routeTitle, fullSearchDetails, airportLookup),
      }]
      : []),
  ];
  // Som de andre kildene vises Kiwi også på kiwi.com, slik at prisene kan sammenlignes der.
  liveOfferFinders.push({
    source: "kiwi",
    sourceName: "KIWI",
    findOffer: () => findKiwiFlightPriceMatchOffer(flightMeta, routeTitle, cardSearchDetails, fullSearchDetails, airportLookup),
  });
  return {
    staticOffers: staticOffers.filter((offer) => canFlightSourceMatchCheckedBags(offer.source, flightMeta)),
    liveOfferFinders: liveOfferFinders.filter((finder) => canFlightSourceMatchCheckedBags(finder.source, flightMeta)),
  };
}

async function runFlightLiveOfferFinders(
  finders: FlightLiveOfferFinder[],
  options?: FlightOfferFindOptions,
): Promise<PriceMatchOffer[]> {
  return (await Promise.all(finders.map(({ sourceName, findOffer }) => safelyFindFlightPriceMatchOffer(sourceName, () => findOffer(options)))))
    .filter((offer): offer is PriceMatchOffer => offer !== undefined);
}

function mergeFlightPriceMatchOffers(staticOffers: PriceMatchOffer[], liveOffers: PriceMatchOffer[]): PriceMatchOffer[] {
  if (liveOffers.length === 0) return staticOffers;

  const liveSources = new Set(liveOffers.map((offer) => offer.source));
  return [
    ...liveOffers,
    ...staticOffers.filter((offer) => !liveSources.has(offer.source)),
  ].sort(comparePriceMatchesBySortAmount);
}

function scheduleFlightPriceMatchMaturation(
  generation: number,
  offers: CashbackOffer[],
  priceMatches: PriceMatchOffer[],
  regionPrices: PlayStationRegionPriceResult | undefined,
): void {
  if (!priceMatches.some((offer) => offer.searchIncomplete === true)) return;
  void matureFlightPriceMatches(generation, offers, priceMatches, regionPrices).catch(() => undefined);
}

async function matureFlightPriceMatches(
  generation: number,
  offers: CashbackOffer[],
  priceMatches: PriceMatchOffer[],
  regionPrices: PlayStationRegionPriceResult | undefined,
): Promise<void> {
  let currentMatches = priceMatches;
  const maturationDelays = priceMatches.some((offer) => offer.dateFlex !== undefined && offer.searchIncomplete === true)
    ? [...FLIGHT_PRICE_MATURATION_DELAYS_MS, ...FLIGHT_DATE_FLEX_EXTRA_MATURATION_DELAYS_MS]
    : FLIGHT_PRICE_MATURATION_DELAYS_MS;
  for (const delayMs of maturationDelays) {
    await sleep(delayMs);
    if (generation !== renderGeneration) return;

    const incompleteSources = new Set(
      currentMatches.filter((offer) => offer.searchIncomplete === true).map((offer) => offer.source),
    );
    if (incompleteSources.size === 0) return;

    const session = await buildFlightPriceMatchSession() ?? await buildHotelPriceMatchSession();
    if (session === undefined) return;
    const refreshedOffers = await runFlightLiveOfferFinders(
      session.liveOfferFinders.filter((finder) => incompleteSources.has(finder.source)),
      { refresh: true },
    );
    if (generation !== renderGeneration) return;
    if (refreshedOffers.length === 0) continue;

    // Umodne øyeblikksbilder kan mangle de billigste resultatene; behold beste pris
    // for kilden til søket melder ferdig.
    const mergedRefreshedOffers = refreshedOffers.map((offer) => {
      if (offer.searchIncomplete !== true) return offer;
      const previous = currentMatches.find((match) => match.source === offer.source);
      return previous !== undefined && (previous.sortAmount ?? previous.amount) < (offer.sortAmount ?? offer.amount)
        ? previous
        : offer;
    });
    const refreshedSources = new Set(mergedRefreshedOffers.map((offer) => offer.source));
    const nextMatches = [
      ...mergedRefreshedOffers,
      ...currentMatches.filter((offer) => !refreshedSources.has(offer.source)),
    ].sort(comparePriceMatchesBySortAmount);
    const changed = JSON.stringify(nextMatches) !== JSON.stringify(currentMatches);
    currentMatches = nextMatches;
    if (changed) renderNoticeWithStoredState(offers, currentMatches, regionPrices);
  }

  if (generation !== renderGeneration) return;
  if (currentMatches.some((offer) => offer.searchIncomplete === true)) {
    // Backoff-budsjettet er brukt opp – fjern «oppdaterer»-indikatoren fra kortene.
    currentMatches = currentMatches.map(({ searchIncomplete: _searchIncomplete, ...offer }) => offer);
    renderNoticeWithStoredState(offers, currentMatches, regionPrices);
  }
}

async function safelyFindFlightPriceMatchOffer(
  sourceName: string,
  findOffer: () => Promise<PriceMatchOffer | undefined>,
): Promise<PriceMatchOffer | undefined> {
  try {
    return await findOffer();
  } catch (error) {
    console.warn(`[Cashback Norge] Kunne ikke hente flypris fra ${sourceName}.`, error);
    return undefined;
  }
}

// Felles rad for fleksible datoer: billigste kombinasjon på raden, alle i tooltipen.
function buildFlightDateFlexOffer(input: {
  source: NonNullable<PriceMatchOffer["source"]>;
  sourceName: string;
  flightMeta: FlightSearchMeta;
  dateFlex: FlightDateFlex;
  routeTitle: string;
  searchDetails: string;
  options: FlightDateFlexOption[];
  checkedCombinationCount: number;
  totalCombinationCount: number;
  searchIncomplete?: boolean;
}): PriceMatchOffer | undefined {
  const { flightMeta } = input;
  const options = [...input.options].sort(comparePriceMatchesBySortAmount);
  const best = options[0];
  if (best === undefined) return undefined;

  const isSelectedDates = (option: { outboundDate: string; inboundDate?: string | undefined }): boolean => {
    return option.outboundDate === flightMeta.outboundDate && option.inboundDate === flightMeta.inboundDate;
  };
  const selected = options.find(isSelectedDates);
  return {
    source: input.source,
    sourceName: input.sourceName,
    details: input.searchDetails,
    matchedExactProduct: isSelectedDates(best),
    // Datoene vises sammen med butikken på raden, og reisetiden som på vanlige søk.
    shopName: best.shopName,
    ...(best.durationText !== undefined ? { durationText: best.durationText } : {}),
    ...(best.flightLegs !== undefined ? { flightLegs: best.flightLegs } : {}),
    ...(best.durationMinutes !== undefined ? { durationMinutes: best.durationMinutes } : {}),
    price: best.price,
    amount: best.amount,
    sortAmount: best.sortAmount ?? best.amount,
    currency: best.currency,
    productName: `${input.routeTitle} · ${formatFlightDateFlexDays(input.dateFlex, flightMeta.inboundDate !== undefined)}`,
    productUrl: best.productUrl,
    ...(best.offerUrl !== undefined ? { offerUrl: best.offerUrl } : {}),
    ...(input.searchIncomplete === true ? { searchIncomplete: true } : {}),
    dateFlex: {
      ...input.dateFlex,
      outboundDate: best.outboundDate,
      ...(best.inboundDate !== undefined ? { inboundDate: best.inboundDate } : {}),
      ...(selected !== undefined ? { selectedDatesAmount: selected.sortAmount ?? selected.amount } : {}),
      matchedCombinationCount: options.length,
      checkedCombinationCount: input.checkedCombinationCount,
      totalCombinationCount: input.totalCombinationCount,
    },
    alternatives: options.map(({
      outboundDate,
      inboundDate,
      productUrl: _productUrl,
      offerUrl: _offerUrl,
      shopName,
      platform,
      ...option
    }) => ({
      ...option,
      shopName: `${formatFlightShortDateRange(outboundDate, inboundDate)}${isSelectedDates({ outboundDate, inboundDate }) ? " (valgt)" : ""}:`,
      platform: [shopName, platform].filter((part): part is string => part !== undefined && part.length > 0).join(", "),
    })),
  };
}

function extractFlightSearchMeta(parsedUrl: URL): FlightSearchMeta | undefined {
  const meta = extractSasFlightSearchMeta(parsedUrl) ??
    extractWideroeFlightSearchMeta(parsedUrl) ??
    extractAirFranceKlmFlightSearchMeta(parsedUrl) ??
    extractAmadeusAirBoundsFlightSearchMeta(parsedUrl) ??
    extractFinnFlightSearchMeta(parsedUrl) ??
    extractPanFlightsFlightSearchMeta(parsedUrl) ??
    extractMomondoFlightSearchMeta(parsedUrl) ??
    extractSkyscannerFlightSearchMeta(parsedUrl) ??
    extractTravellinkFlightSearchMeta(parsedUrl) ??
    extractTripComFlightSearchMeta(parsedUrl) ??
    extractKiwiFlightSearchMeta(parsedUrl) ??
    extractGoogleFlightsSearchMeta(parsedUrl) ??
    extractStoredFlightSearchMeta(parsedUrl) ??
    extractVisibleFlightSearchMeta(parsedUrl);
  return meta !== undefined ? withVisibleFlightSearchFilters(meta) : undefined;
}

// Filtre som siden ikke speiler i URL-en (finn.no-bagasje/stopp m.fl.) leses fra
// de synlige filterkontrollene; URL-utledede verdier vinner over DOM-tilstanden.
function withVisibleFlightSearchFilters(meta: FlightSearchMeta): FlightSearchMeta {
  const filters = readVisibleFlightSearchFilterState();
  return {
    ...meta,
    ...(meta.maxStops === undefined && filters.maxStops !== undefined ? { maxStops: filters.maxStops } : {}),
    ...(meta.includeCabinBag === undefined && filters.includeCabinBag === true ? { includeCabinBag: true } : {}),
    ...(meta.includeCheckedBag === undefined ? buildFlightCheckedBagFilter(readFlightCheckedBagCount(filters)) : {}),
    ...(meta.maxDurationMinutes === undefined && filters.maxDurationMinutes !== undefined ? { maxDurationMinutes: filters.maxDurationMinutes } : {}),
  };
}

// Leser bagasje-/stoppfiltre fra synlige checkboxer/radioer ("1 stk. innsjekket
// bagasje", "Maks 1 stopp", "Direkte"). Kalles kun på gjenkjente flysøk-sider.
function readVisibleFlightSearchFilterState(): FlightSearchFilterState {
  const state: FlightSearchFilterState = {};
  const stopChoiceCounts: number[] = [];
  let hasUncappedStopChoice = false;

  const inputs = Array.from(document.querySelectorAll<HTMLInputElement>('input[type="checkbox"], input[type="radio"]')).slice(0, 500);
  for (const input of inputs) {
    const label = readFlightFilterInputLabel(input);
    if (label === undefined || label.length === 0 || label.length > 60) continue;

    if (input.type === "radio") {
      if (!input.checked) continue;
      // PanFlights skriver tallet med ord: "Opptil ett stopp", "Opptil to stopp".
      const maxStopsMatch = label.match(/^maks\.?\s*(\d|ett|en|to|tre)\s*stopp\b/i) ??
        label.match(/^(?:max|opp?\s*til|up\s*to)\.?\s*(\d|ett|en|to|tre|one|two|three)\s*stop(?:p|s)?\b/i);
      const maxStops = readFlightStopCountWord(maxStopsMatch?.[1]);
      if (maxStops !== undefined) {
        state.maxStops = maxStops;
      } else if (/^(?:kun\s+)?direkte(?:fly)?$|^nonstop(?:\s+only)?$|^direct(?:\s+only)?$/i.test(label)) {
        state.maxStops = 0;
      }
      continue;
    }

    if (/h[åa]ndbagasje|kabinbagasje|cabin\s*bag|carry-?on/i.test(label) && !/ikke|uten|no\s/i.test(label)) {
      if (input.checked) state.includeCabinBag = true;
      continue;
    }
    if (/innsjekket|checked\s*bag/i.test(label) && !/ikke|uten|no\s/i.test(label)) {
      if (input.checked) state.includeCheckedBag = true;
      continue;
    }

    // momondo-stil stoppvalg som checkbox-gruppe ("Direkte", "1 stopp", "2+ stopp"):
    // ingen avkrysset = alle; "2+"-valget gjør filteret ubegrenset oppover.
    if (/^(?:kun\s+)?direkte$|^nonstop$/i.test(label)) {
      if (input.checked) stopChoiceCounts.push(0);
      continue;
    }
    const stopChoiceMatch = label.match(/^(\d)(\+)?\s*stopp?s?\b/i);
    if (stopChoiceMatch?.[1] !== undefined) {
      if (input.checked) {
        if (stopChoiceMatch[2] === "+") hasUncappedStopChoice = true;
        else stopChoiceCounts.push(Number.parseInt(stopChoiceMatch[1], 10));
      }
    }
  }

  if (state.maxStops === undefined && !hasUncappedStopChoice && stopChoiceCounts.length > 0) {
    state.maxStops = Math.max(...stopChoiceCounts);
  }

  // PanFlights har bagasje som tellere (span.qty), ikke avkrysningsbokser.
  const parsedUrl = parseUrl(window.location.href);
  if (parsedUrl !== undefined && parsedUrl.hostname.endsWith("trip.com")) {
    Object.assign(state, readTripComVisibleFilterState());
  }
  if (parsedUrl !== undefined && isPanFlightsSearchPage(parsedUrl)) {
    if ((readNonNegativeIntegerValue(document.getElementById("carryons")?.textContent?.trim()) ?? 0) > 0) state.includeCabinBag = true;
    Object.assign(state, buildFlightCheckedBagFilter(readNonNegativeIntegerValue(document.getElementById("checkedluggages")?.textContent?.trim())));
    // Varighet per etappe: feltet viser "Alle" eller "Mindre enn 22 timer"; håndtaket står på 100 % uten grense.
    const durationHandle = document.querySelector<HTMLElement>("#routedur-slider-range .ui-slider-handle");
    const durationHours = readPositiveIntegerValue(
      document.querySelector<HTMLInputElement>("#routedur-amount")?.value.match(/(\d+)\s*timer/i)?.[1],
    );
    if (durationHandle !== null && durationHandle.style.left !== "100%" && durationHours !== undefined) {
      state.maxDurationMinutes = durationHours * 60;
    }
  }
  return state;
}

// Trip.coms filtre er div-er med role="checkbox", ikke input-elementer, og speiles ikke i URL-en.
function readTripComVisibleFilterState(): FlightSearchFilterState {
  const isChecked = (selector: string): boolean => document.querySelector(`${selector} [role="checkbox"]`)?.getAttribute("aria-checked") === "true";
  const stopCodes = [...document.querySelectorAll<HTMLElement>('[data-testid="filter_stops"] .filter-item')]
    .filter((item) => item.querySelector('[role="checkbox"]')?.getAttribute("aria-checked") === "true")
    .map((item) => readNonNegativeIntegerValue(item.getAttribute("data-code")))
    .filter((code): code is number => code !== undefined);
  const durationChip = [...document.querySelectorAll<HTMLElement>('.filter-item.is-quick-area-v2[aria-label^="Remove the filter:"]')]
    .map((chip) => readTripComTotalDurationRange(chip.innerText.replace(/\s+/g, " ")))
    .find((range) => range !== undefined);
  return {
    ...(stopCodes.length > 0 ? { maxStops: Math.max(...stopCodes) } : {}),
    ...(isChecked('.filter-item[data-code="FreeCarryOnBaggage"]') ? { includeCabinBag: true } : {}),
    ...(isChecked('.filter-item[data-code="FreeCheckedBaggage"]') ? { includeCheckedBag: true } : {}),
    ...(durationChip !== undefined ? { maxDurationMinutes: durationChip.maxMinutes } : {}),
  };
}

function readFlightStopCountWord(value: string | undefined): number | undefined {
  const words: Record<string, number> = { en: 1, ett: 1, one: 1, to: 2, two: 2, tre: 3, three: 3 };
  return value === undefined ? undefined : words[value.toLowerCase()] ?? readNonNegativeIntegerValue(value);
}

function readFlightFilterInputLabel(input: HTMLInputElement): string | undefined {
  const label = input.labels?.[0]?.innerText ??
    input.getAttribute("aria-label") ??
    input.closest("label")?.innerText;
  return label?.replace(/\s+/g, " ").trim();
}

function extractSasFlightSearchMeta(parsedUrl: URL): FlightSearchMeta | undefined {
  const hostname = parsedUrl.hostname.replace(/^www\./, "").toLowerCase();
  if (hostname !== "sas.no" || !/^\/book-new\/revenue\/flights\/?$/i.test(parsedUrl.pathname)) {
    return undefined;
  }

  const origin = readIataCodeParam(parsedUrl, "origin");
  const destination = readIataCodeParam(parsedUrl, "destination");
  const outboundDate = readIsoDateParam(parsedUrl, "outboundDate");
  const inboundDate = readIsoDateParam(parsedUrl, "inboundDate");
  if (origin === undefined || destination === undefined || outboundDate === undefined) {
    return undefined;
  }

  const adults = readNonNegativeIntegerParam(parsedUrl, "adults", 1);
  const youths = readNonNegativeIntegerParam(parsedUrl, "youths", 0);
  const children = readNonNegativeIntegerParam(parsedUrl, "children", 0);
  const infants = readNonNegativeIntegerParam(parsedUrl, "infants", 0);
  if (adults + youths + children + infants <= 0) return undefined;

  return {
    origin,
    destination,
    outboundDate,
    ...(inboundDate !== undefined ? { inboundDate } : {}),
    adults,
    youths,
    children,
    infants,
  };
}

function isAirFranceKlmHostname(hostname: string): boolean {
  return /^(?:www\.|wwws\.)?(?:klm|airfrance)\.[a-z.]+$/.test(hostname);
}



// KLM/Air France (/search/flights/0) har bare et indeks i URL-en; søket ligger i sessionStorage.
function extractAirFranceKlmFlightSearchMeta(parsedUrl: URL): FlightSearchMeta | undefined {
  if (!isAirFranceKlmHostname(parsedUrl.hostname.toLowerCase()) || !/^\/search\/flights\/\d+\/?$/i.test(parsedUrl.pathname)) {
    return undefined;
  }
  return readAirFranceKlmFlightSearchMeta(
    readSessionStorageValue("bwsfe-state-connections"),
    readSessionStorageValue("bwc-bw-tagging-state"),
  );
}

// Norwegian (booking.norwegian.com/booking/flight/0) og Lufthansa (shop.lufthansa.com/booking/
// availability/0) har bare et indeks i URL-en; søket ligger i sessionStorage (airBoundsSearch).
function extractAmadeusAirBoundsFlightSearchMeta(parsedUrl: URL): FlightSearchMeta | undefined {
  const hostname = parsedUrl.hostname.replace(/^www\./, "").toLowerCase();
  const isAmadeusBookingPage = (hostname === "booking.norwegian.com" && /^\/booking\/flight\/\d+\/?$/i.test(parsedUrl.pathname)) ||
    (hostname === "shop.lufthansa.com" && /^\/booking\/availability\/\d+\/?$/i.test(parsedUrl.pathname));
  return isAmadeusBookingPage ? readAmadeusAirBoundsFlightSearchMeta(readSessionStorageValue("airBoundsSearch")) : undefined;
}

function readSessionStorageValue(key: string): string | undefined {
  try {
    return window.sessionStorage.getItem(key) ?? undefined;
  } catch {
    return undefined;
  }
}

function extractFinnFlightSearchMeta(parsedUrl: URL): FlightSearchMeta | undefined {
  const hostname = parsedUrl.hostname.replace(/^www\./, "").toLowerCase();
  if (hostname !== "finn.no" || !/^\/reise\/flybilletter\/resultat\/?$/i.test(parsedUrl.pathname)) {
    return undefined;
  }

  // Ved søk på by fyller FINN etappefeltet med alle flyplassene («TRF,OSL») etter at siden har lastet.
  // Da gjelder det opprinnelige valget, ellers ville de andre kildene søkt fra den første flyplassen.
  const originPlace = readFinnFlightPlace(parsedUrl.searchParams.get("departureAirportLeg1"), parsedUrl.searchParams.get("requestedOrigin"));
  const destinationPlace = readFinnFlightPlace(parsedUrl.searchParams.get("arrivalAirportLeg1"), parsedUrl.searchParams.get("requestedDestination"));
  const outboundDate = readIsoDateFromValues([
    parsedUrl.searchParams.get("requestedDepartureDate"),
    parsedUrl.searchParams.get("departureDate"),
  ]);
  const inboundDate = readIsoDateFromValues([
    parsedUrl.searchParams.get("requestedReturnDate"),
    parsedUrl.searchParams.get("returnDate"),
  ]);
  if (originPlace === undefined || destinationPlace === undefined || outboundDate === undefined) return undefined;

  const cabinClass = readFlightCabinClassValue(parsedUrl.searchParams.get("cabinType"));
  // FINN speiler filtrene i URL-en (handLuggage/checkedLuggage=true, maximumNumberOfStops=N).
  const maxStops = readNonNegativeIntegerValue(parsedUrl.searchParams.get("maximumNumberOfStops"));
  // durationTo/aria-valuenow er minutter. FINNs synlige timetall utelater minuttene.
  const maxDurationMinutes = readPositiveIntegerValue(parsedUrl.searchParams.get("durationTo"));
  return normalizeFlightSearchMeta({
    origin: originPlace.code,
    destination: destinationPlace.code,
    originScope: originPlace.scope,
    destinationScope: destinationPlace.scope,
    outboundDate,
    ...(inboundDate !== undefined ? { inboundDate } : {}),
    adults: readPositiveIntegerValue(parsedUrl.searchParams.get("adults")) ?? 1,
    youths: 0,
    children: readNonNegativeIntegerValue(parsedUrl.searchParams.get("children")) ?? 0,
    infants: readNonNegativeIntegerValue(parsedUrl.searchParams.get("infants")) ?? 0,
    ...(cabinClass !== undefined ? { cabinClass } : {}),
    ...(maxStops !== undefined ? { maxStops } : {}),
    ...(parsedUrl.searchParams.get("handLuggage")?.toLowerCase() === "true" ? { includeCabinBag: true } : {}),
    ...(parsedUrl.searchParams.get("checkedLuggage")?.toLowerCase() === "true" ? { includeCheckedBag: true } : {}),
    ...(maxDurationMinutes !== undefined ? { maxDurationMinutes } : {}),
  });
}

function extractPanFlightsFlightSearchMeta(parsedUrl: URL): FlightSearchMeta | undefined {
  if (!isPanFlightsSearchPage(parsedUrl)) return undefined;

  const v2 = parsedUrl.searchParams.get("v2");
  if (v2 === null) return undefined;

  const parts = v2.split("_");
  const origin = readPanFlightsPlaceIataCode(parts[0]);
  const destination = readPanFlightsPlaceIataCode(parts[1]);
  const outboundDate = readCompactIsoDateValue(parts[2]);
  const inboundDate = readCompactIsoDateValue(parts[3]);
  if (origin === undefined || destination === undefined || outboundDate === undefined) return undefined;
  const dateFlex = readPanFlightsDateFlex(parts.slice(inboundDate !== undefined ? 4 : 3), outboundDate, inboundDate);
  const cabinClass = readPanFlightsCabinClass(parsedUrl.searchParams.get("cl"));

  return normalizeFlightSearchMeta({
    origin,
    destination,
    outboundDate,
    ...(inboundDate !== undefined ? { inboundDate } : {}),
    ...(dateFlex !== undefined ? { dateFlex } : {}),
    ...(cabinClass !== undefined ? { cabinClass } : {}),
    adults: readPositiveIntegerValue(parsedUrl.searchParams.get("pad")) ??
      readPositiveIntegerValue(parsedUrl.searchParams.get("adults")) ??
      readPositiveIntegerValue(parsedUrl.searchParams.get("ad")) ??
      1,
    youths: 0,
    children: readNonNegativeIntegerValue(parsedUrl.searchParams.get("pch")) ??
      readNonNegativeIntegerValue(parsedUrl.searchParams.get("children")) ?? 0,
    infants: readNonNegativeIntegerValue(parsedUrl.searchParams.get("pin")) ??
      readNonNegativeIntegerValue(parsedUrl.searchParams.get("infants")) ?? 0,
    ...readFlightLinkFilters(parsedUrl),
  });
}

function readPanFlightsPlaceIataCode(value: string | undefined): string | undefined {
  const directCode = readIataCodeValue(value);
  if (directCode !== undefined) return directCode;
  if (value === undefined || !/^\d{4}$/.test(value)) return undefined;

  const sid2CodesMatch = document.documentElement.innerHTML.match(
    new RegExp(`[,{]\\s*["']?${value}["']?\\s*:\\s*["']([A-Z]{3}(?:,[A-Z]{3})*)["']`),
  );
  const pageCode = readIataCodeValue(sid2CodesMatch?.[1]?.split(",")[0]);
  if (pageCode !== undefined) return pageCode;

  // Byer med én flyplass mangler i sid2codes: slå opp og oppdater panelet når svaret kommer.
  if (!panFlightsPlaceCodeLookups.has(value)) {
    const lookup = fetchPanFlightsPlaceIataCode(value).catch(() => undefined);
    panFlightsPlaceCodeLookups.set(value, lookup);
    void lookup.then((code) => {
      if (code !== undefined) requestCurrentOffers();
    });
  }
  return resolvedPanFlightsPlaceCodes.get(value);
}

const panFlightsPlaceCodeLookups = new Map<string, Promise<string | undefined>>();
const resolvedPanFlightsPlaceCodes = new Map<string, string>();
const panFlightsCityPlaceIds = new Map<string, Promise<string | undefined>>();

async function fetchPanFlightsSearchPlaces(flightMeta: FlightSearchMeta): Promise<{ origin: string; destination: string } | undefined> {
  const resolve = (code: string, scope: FlightPlaceScope | undefined): Promise<string | undefined> => {
    if (scope !== "city") return Promise.resolve(code);
    const cached = panFlightsCityPlaceIds.get(code);
    if (cached !== undefined) return cached;
    const params = new URLSearchParams({ locale: "nb", query: code, ver: "9" });
    const promise = userscriptJsonRequest(`${PANFLIGHTS_PLACE_SEARCH_ENDPOINT}?${params.toString()}`, {
      headers: { Accept: "application/json" }, credentials: "omit", timeoutMs: 4000,
    }).then((places) => selectPanFlightsCityPlaceId(code, places)).catch(() => undefined);
    panFlightsCityPlaceIds.set(code, promise);
    void promise.then((id) => { if (id === undefined) panFlightsCityPlaceIds.delete(code); });
    return promise;
  };
  const [origin, destination] = await Promise.all([
    resolve(flightMeta.origin, flightMeta.originScope), resolve(flightMeta.destination, flightMeta.destinationScope),
  ]);
  return origin !== undefined && destination !== undefined ? { origin, destination } : undefined;
}

async function fetchPanFlightsPlaceIataCode(sid: string): Promise<string | undefined> {
  const places = await userscriptJsonRequest(PANFLIGHTS_PLACE_LOOKUP_ENDPOINT, {
    method: "POST",
    headers: {
      Accept: "application/json",
      "Content-Type": "application/x-www-form-urlencoded; charset=UTF-8",
    },
    body: new URLSearchParams({ data: JSON.stringify({ sidlist: [sid], locale: "nb" }) }).toString(),
    credentials: "omit",
  });
  const place = readRecordArray(places).find((candidate) => readStringValue(candidate.sid) === sid);
  const name = readStringValue(place?.shortname) ?? readStringValue(place?.name);
  const lat = readNumberValue(place?.lat);
  const lng = readNumberValue(place?.lng);
  if (name === undefined || lat === undefined || lng === undefined) {
    console.warn(`[Cashback Norge] PanFlights-sted ${sid} mangler navn/koordinater i ${PANFLIGHTS_PLACE_LOOKUP_ENDPOINT}.`);
    return undefined;
  }

  const params = new URLSearchParams({ locale: "nb", query: name, ver: "9" });
  const matches = await userscriptJsonRequest(`${PANFLIGHTS_PLACE_SEARCH_ENDPOINT}?${params.toString()}`, {
    headers: { Accept: "application/json" },
    credentials: "omit",
  });
  // Flyplasser har IATA-koden som sid (type 0); velg nærmeste innen ca. 1 grad fra stedet.
  const code = readRecordArray(matches)
    .filter((candidate) => readNumberValue(candidate.type) === 0 && readStringValue(candidate.stationtype) === "air")
    .map((candidate) => ({
      code: readIataCodeValue(candidate.sid),
      distance: Math.hypot((readNumberValue(candidate.lat) ?? Number.POSITIVE_INFINITY) - lat, (readNumberValue(candidate.lng) ?? Number.POSITIVE_INFINITY) - lng),
    }))
    .filter((candidate): candidate is { code: string; distance: number } => candidate.code !== undefined && candidate.distance < 1)
    .sort((left, right) => left.distance - right.distance)[0]?.code;
  if (code === undefined) {
    console.warn(`[Cashback Norge] Fant ingen flyplass for PanFlights-sted ${sid} (${name}) i ${PANFLIGHTS_PLACE_SEARCH_ENDPOINT}.`);
    return undefined;
  }
  resolvedPanFlightsPlaceCodes.set(sid, code);
  return code;
}

const MOMONDO_FLIGHT_SEARCH_PATH_PATTERN = /^\/flight-search\/[^/]+\/\d{4}-\d{2}-\d{2}(?:-flexible-\d+days?)?(?:\/\d{4}-\d{2}-\d{2}(?:-flexible-\d+days?)?)?(?:\/\d+adults?)?(?:\/children(?:-\d+[LS]?)+)?(?:\/(?:economy|premium|business|first))?\/?$/i;

function extractMomondoFlightSearchMeta(parsedUrl: URL): FlightSearchMeta | undefined {
  const hostname = parsedUrl.hostname.replace(/^www\./, "").toLowerCase();
  if (hostname !== "momondo.no" || !MOMONDO_FLIGHT_SEARCH_PATH_PATTERN.test(parsedUrl.pathname)) {
    return undefined;
  }

  const parts = parsedUrl.pathname.split("/").filter(Boolean);
  const routePart = parts[1];
  const routeParts = routePart?.split("-");
  const origin = readIataCodeValue(routeParts?.[0]);
  const destination = readIataCodeValue(routeParts?.[1]);
  const [outboundDatePart, outboundFlexDays] = readMomondoFlexibleDatePart(parts[2]);
  const [inboundDatePart, inboundFlexDays] = readMomondoFlexibleDatePart(parts[3]);
  const outboundDate = readIsoDateValue(outboundDatePart);
  const inboundDate = readIsoDateValue(inboundDatePart);
  // Kabinklassen er et eget path-segment etter datoene (".../2026-07-25/business").
  const cabinClass = readFlightCabinClassValue(parts[parts.length - 1]);
  if (origin === undefined || destination === undefined || outboundDate === undefined) return undefined;
  const hasDateFlex = outboundFlexDays > 0 || (inboundDate !== undefined && inboundFlexDays > 0);

  return normalizeFlightSearchMeta({
    origin,
    destination,
    outboundDate,
    ...(inboundDate !== undefined ? { inboundDate } : {}),
    ...(hasDateFlex
      ? {
        dateFlex: {
          outboundBefore: outboundFlexDays,
          outboundAfter: outboundFlexDays,
          inboundBefore: inboundDate !== undefined ? inboundFlexDays : 0,
          inboundAfter: inboundDate !== undefined ? inboundFlexDays : 0,
        },
      }
      : {}),
    adults: readPositiveIntegerValue(parsedUrl.searchParams.get("adults")) ?? 1,
    youths: 0,
    children: readNonNegativeIntegerValue(parsedUrl.searchParams.get("children")) ?? 0,
    infants: readNonNegativeIntegerValue(parsedUrl.searchParams.get("infants")) ?? 0,
    ...readMomondoPassengerPathParts(parts.slice(3)),
    ...(cabinClass !== undefined ? { cabinClass } : {}),
    ...readMomondoFlightFilters(parsedUrl),
  });
}

// Med bfc/cfc i fs legger momondo bagasjeavgiften inn i displayPrice og setter
// carryOnBagData/checkedBagData.status = "INCLUDED" (verifisert 2026-11-01).
function buildMomondoRequestFilterParams(flightMeta: FlightSearchMeta, filterState: string | undefined): Record<string, string> {
  const fs = [filterState, buildMomondoFlightFilterValue(flightMeta)]
    .filter((part): part is string => part !== undefined && part.length > 0)
    .join(";");
  return fs.length > 0 ? { fs } : {};
}

function extractSkyscannerFlightSearchMeta(parsedUrl: URL): FlightSearchMeta | undefined {
  if (!isSkyscannerFlightSearchPage(parsedUrl)) return undefined;

  const parts = parsedUrl.pathname.split("/").filter(Boolean);
  const flightsIndex = parts.findIndex((part) => /^(?:flights|flyavganger)$/i.test(part));
  const originPlace = readSkyscannerFlightPlaceCode(parts[flightsIndex + 1]);
  const destinationPlace = readSkyscannerFlightPlaceCode(parts[flightsIndex + 2]);
  const outboundDate = readSkyscannerPathDate(parts[flightsIndex + 3]);
  const inboundDate = readSkyscannerPathDate(parts[flightsIndex + 4]);
  if (originPlace === undefined || destinationPlace === undefined || outboundDate === undefined) return undefined;

  const cabinClass = readFlightCabinClassValue(parsedUrl.searchParams.get("cabinclass"));
  const prefersDirect = parsedUrl.searchParams.get("preferdirects") === "true";
  const skyscannerMaxStops = prefersDirect ? 0 : readSkyscannerMaxStopsParam(parsedUrl.searchParams.get("stops"));
  const skyscannerMaxDuration = readPositiveIntegerValue(parsedUrl.searchParams.get("duration"));
  return normalizeFlightSearchMeta({
    origin: originPlace.code,
    destination: destinationPlace.code,
    originScope: originPlace.scope,
    destinationScope: destinationPlace.scope,
    outboundDate,
    ...(inboundDate !== undefined ? { inboundDate } : {}),
    adults: readPositiveIntegerValue(parsedUrl.searchParams.get("adults")) ??
      readPositiveIntegerValue(parsedUrl.searchParams.get("adultsv2")) ??
      1,
    youths: 0,
    // childrenv2 er aldere skilt med "|" (f.eks. "7|1"); 0–1 år er spedbarn.
    ...readFlightPassengerAges((parsedUrl.searchParams.get("childrenv2") ?? "")
      .split("|")
      .map((age) => readNonNegativeIntegerValue(age))
      .filter((age): age is number => age !== undefined)),
    ...(cabinClass !== undefined ? { cabinClass } : {}),
    ...(skyscannerMaxStops !== undefined ? { maxStops: skyscannerMaxStops } : {}),
    ...readSkyscannerFareAttributesParam(parsedUrl.searchParams.get("fare-attributes")),
    ...(skyscannerMaxDuration !== undefined ? { maxDurationMinutes: skyscannerMaxDuration } : {}),
  });
}

function extractTravellinkFlightSearchMeta(parsedUrl: URL): FlightSearchMeta | undefined {
  const hostname = parsedUrl.hostname.replace(/^www\./, "").toLowerCase();
  if (hostname !== "travellink.no" || !/^\/travel\/?$/i.test(parsedUrl.pathname)) {
    return undefined;
  }

  const params = readTravellinkHashParams(parsedUrl.hash);
  const origin = readIataCodeValue(params.get("from"));
  const destination = readIataCodeValue(params.get("to"));
  const outboundDate = readIsoDateValue(params.get("dep"));
  const inboundDate = readIsoDateValue(params.get("ret"));
  if (origin === undefined || destination === undefined || outboundDate === undefined) return undefined;

  return normalizeFlightSearchMeta({
    origin,
    destination,
    outboundDate,
    ...(inboundDate !== undefined ? { inboundDate } : {}),
    adults: readPositiveIntegerValue(params.get("adults")) ??
      readPositiveIntegerValue(params.get("numAdults")) ??
      readPositiveIntegerValue(params.get("adt")) ??
      1,
    youths: 0,
    children: readNonNegativeIntegerValue(params.get("children")) ?? 0,
    infants: readNonNegativeIntegerValue(params.get("infants")) ?? 0,
  });
}

function readTravellinkHashParams(hash: string): URLSearchParams {
  const params = new URLSearchParams();
  const payload = hash.replace(/^#/, "").replace(/^results\/?/, "");
  for (const part of payload.split(";")) {
    const separatorIndex = part.indexOf("=");
    if (separatorIndex <= 0) continue;
    const key = part.slice(0, separatorIndex).trim();
    const value = part.slice(separatorIndex + 1).trim();
    if (key.length > 0) params.set(key, decodeURIComponent(value));
  }
  return params;
}

function extractTripComFlightSearchMeta(parsedUrl: URL): FlightSearchMeta | undefined {
  const hostname = parsedUrl.hostname.replace(/^www\./, "").toLowerCase();
  if (!hostname.endsWith("trip.com") || !/^\/flights\/showfarefirst\/?$/i.test(parsedUrl.pathname)) {
    return undefined;
  }

  const origin = readIataCodeParam(parsedUrl, "dcity");
  const destination = readIataCodeParam(parsedUrl, "acity");
  const outboundDate = readIsoDateParam(parsedUrl, "ddate");
  const inboundDate = /^rt$/i.test(parsedUrl.searchParams.get("triptype") ?? "")
    ? readIsoDateParam(parsedUrl, "rdate")
    : undefined;
  if (origin === undefined || destination === undefined || outboundDate === undefined) return undefined;

  const cabinClass = readTripComCabinClassParam(parsedUrl.searchParams.get("class"));
  const nonstopOnly = /^on$/i.test(parsedUrl.searchParams.get("nonstoponly") ?? "");
  return normalizeFlightSearchMeta({
    origin,
    destination,
    outboundDate,
    ...(inboundDate !== undefined ? { inboundDate } : {}),
    adults: readPositiveIntegerValue(parsedUrl.searchParams.get("quantity")) ?? 1,
    youths: 0,
    children: readNonNegativeIntegerValue(parsedUrl.searchParams.get("childqty")) ?? 0,
    infants: readNonNegativeIntegerValue(parsedUrl.searchParams.get("babyqty")) ?? 0,
    ...(cabinClass !== undefined ? { cabinClass } : {}),
    ...readFlightLinkFilters(parsedUrl),
    ...(nonstopOnly ? { maxStops: 0 } : {}),
  });
}

// Trip.coms class-param er en bokstavkode: y=economy, s=premium economy, c=business, f=first.
function readTripComCabinClassParam(value: string | null): FlightCabinClass | undefined {
  switch (value?.trim().toLowerCase()) {
    case "y": return "economy";
    case "s": return "premium";
    case "c": return "business";
    case "f": return "first";
    default: return readFlightCabinClassValue(value);
  }
}

function isSkyscannerFlightSearchPage(parsedUrl: URL): boolean {
  const hostname = parsedUrl.hostname.replace(/^www\./, "").toLowerCase();
  return (hostname === "skyscanner.no" || hostname === "skyscanner.net") &&
    /^\/transport\/(?:flights|flyavganger)\/[a-z]{3,4}\/[a-z]{3,4}\/\d{6}(?:\/\d{6})?\/?$/i.test(parsedUrl.pathname);
}

function readSkyscannerPathDate(value: string | undefined): string | undefined {
  if (value === undefined || !/^\d{6}$/.test(value)) return undefined;
  const year = Number.parseInt(value.slice(0, 2), 10);
  const fullYear = year < 70 ? 2000 + year : 1900 + year;
  return readIsoDateValue(`${fullYear}-${value.slice(2, 4)}-${value.slice(4, 6)}`);
}

function extractStoredFlightSearchMeta(parsedUrl: URL): FlightSearchMeta | undefined {
  if (!isOpaqueFlightSearchPage(parsedUrl)) return undefined;

  for (const storage of [window.sessionStorage, window.localStorage]) {
    for (let index = 0; index < storage.length; index++) {
      const key = storage.key(index);
      if (key === null) continue;
      const value = storage.getItem(key);
      const meta = extractFlightSearchMetaFromUnknown(value);
      if (meta !== undefined) return meta;
    }
  }

  return undefined;
}

function extractFlightSearchMetaFromUnknown(value: unknown, depth = 0): FlightSearchMeta | undefined {
  if (depth > 5) return undefined;

  if (typeof value === "string") {
    const parsedJson = parseJsonValue(value);
    if (parsedJson !== undefined) {
      const jsonMeta = extractFlightSearchMetaFromUnknown(parsedJson, depth + 1);
      if (jsonMeta !== undefined) return jsonMeta;
    }

    if (value.includes("=")) {
      const params = new URLSearchParams(value.startsWith("?") ? value.slice(1) : value);
      const paramsMeta = readFlightSearchMetaFromParams(params);
      if (paramsMeta !== undefined) return paramsMeta;
    }
  }

  if (Array.isArray(value)) {
    for (const item of value) {
      const meta = extractFlightSearchMetaFromUnknown(item, depth + 1);
      if (meta !== undefined) return meta;
    }
    return undefined;
  }

  if (!isRecord(value)) return undefined;

  const recordMeta = readFlightSearchMetaFromRecord(value);
  if (recordMeta !== undefined) return recordMeta;

  for (const item of Object.values(value)) {
    const meta = extractFlightSearchMetaFromUnknown(item, depth + 1);
    if (meta !== undefined) return meta;
  }
  return undefined;
}

function readFlightSearchMetaFromParams(params: URLSearchParams): FlightSearchMeta | undefined {
  const origin = readIataCodeFromValues([
    params.get("origin"),
    params.get("from"),
    params.get("originAirport"),
    params.get("departureAirport"),
  ]);
  const destination = readIataCodeFromValues([
    params.get("destination"),
    params.get("to"),
    params.get("destinationAirport"),
    params.get("arrivalAirport"),
  ]);
  const outboundDate = readIsoDateFromValues([
    params.get("outboundDate"),
    params.get("departureDate"),
    params.get("fromDate"),
  ]);
  const inboundDate = readIsoDateFromValues([
    params.get("inboundDate"),
    params.get("returnDate"),
    params.get("toDate"),
  ]);
  if (origin === undefined || destination === undefined || outboundDate === undefined) return undefined;

  return normalizeFlightSearchMeta({
    origin,
    destination,
    outboundDate,
    ...(inboundDate !== undefined ? { inboundDate } : {}),
    adults: readPositiveIntegerValue(params.get("adults")) ?? 1,
    youths: 0,
    children: readNonNegativeIntegerValue(params.get("children")) ?? 0,
    infants: readNonNegativeIntegerValue(params.get("infants")) ?? 0,
  });
}

function readFlightSearchMetaFromRecord(record: Record<string, unknown>): FlightSearchMeta | undefined {
  const origin = readIataCodeFromRecord(record, [
    "origin",
    "originCode",
    "originAirport",
    "originAirportCode",
    "from",
    "fromAirport",
    "fromAirportCode",
    "departureAirport",
    "departureAirportCode",
    "departureStation",
    "departureStationCode",
  ]);
  const destination = readIataCodeFromRecord(record, [
    "destination",
    "destinationCode",
    "destinationAirport",
    "destinationAirportCode",
    "to",
    "toAirport",
    "toAirportCode",
    "arrivalAirport",
    "arrivalAirportCode",
    "arrivalStation",
    "arrivalStationCode",
  ]);
  const outboundDate = readIsoDateFromRecord(record, [
    "outboundDate",
    "departureDate",
    "departureDateTime",
    "dateDeparture",
    "fromDate",
  ]);
  const inboundDate = readIsoDateFromRecord(record, [
    "inboundDate",
    "returnDate",
    "returnDateTime",
    "dateReturn",
    "toDate",
  ]);
  if (origin === undefined || destination === undefined || outboundDate === undefined) return undefined;

  return normalizeFlightSearchMeta({
    origin,
    destination,
    outboundDate,
    ...(inboundDate !== undefined ? { inboundDate } : {}),
    adults: readPositiveIntegerFromRecord(record, ["adults", "adultCount", "numberOfAdults", "adt"]) ?? 1,
    youths: 0,
    children: readNonNegativeIntegerFromRecord(record, ["children", "childCount", "numberOfChildren", "chd"]) ?? 0,
    infants: readNonNegativeIntegerFromRecord(record, ["infants", "infantCount", "numberOfInfants", "inf"]) ?? 0,
  });
}

function extractVisibleFlightSearchMeta(parsedUrl: URL): FlightSearchMeta | undefined {
  if (!isOpaqueFlightSearchPage(parsedUrl)) return undefined;

  const haystack = collectVisibleFlightSearchText();
  const iataCodes = [...new Set(haystack.match(/\b[A-Z]{3}\b/g) ?? [])]
    .filter((code) => !["URL", "HTML", "CSS", "API", "FAQ"].includes(code));
  const dates = [
    ...collectIsoDates(haystack),
    ...collectLocalizedFlightDates(haystack),
  ];
  const origin = iataCodes[0];
  const destination = iataCodes[1];
  const outboundDate = dates[0];
  if (origin === undefined || destination === undefined || outboundDate === undefined) return undefined;

  return normalizeFlightSearchMeta({
    origin,
    destination,
    outboundDate,
    ...(dates[1] !== undefined ? { inboundDate: dates[1] } : {}),
    adults: readVisibleAdultCount(haystack) ?? 1,
    youths: 0,
    children: 0,
    infants: 0,
  });
}

function collectVisibleFlightSearchText(): string {
  const parts = [document.body?.innerText ?? ""];
  for (const element of Array.from(document.querySelectorAll<HTMLElement>("input, [aria-label], [data-testid], [data-test-id]")).slice(0, 200)) {
    if (element instanceof HTMLInputElement && element.value.trim().length > 0) {
      parts.push(element.value);
    }
    for (const attribute of ["aria-label", "data-testid", "data-test-id"]) {
      const value = element.getAttribute(attribute);
      if (value !== null) parts.push(value);
    }
  }
  return parts.join("\n");
}

function collectIsoDates(value: string): string[] {
  return [...new Set(value.match(/\b20\d{2}-\d{2}-\d{2}\b/g) ?? [])]
    .filter((date) => readIsoDateValue(date) !== undefined);
}

function collectLocalizedFlightDates(value: string): string[] {
  const months: Record<string, string> = {
    jan: "01",
    januar: "01",
    feb: "02",
    februar: "02",
    mar: "03",
    mars: "03",
    apr: "04",
    april: "04",
    mai: "05",
    may: "05",
    jun: "06",
    juni: "06",
    june: "06",
    jul: "07",
    juli: "07",
    july: "07",
    aug: "08",
    august: "08",
    sep: "09",
    sept: "09",
    september: "09",
    okt: "10",
    oct: "10",
    oktober: "10",
    october: "10",
    nov: "11",
    november: "11",
    des: "12",
    dec: "12",
    desember: "12",
    december: "12",
  };
  const dates: string[] = [];
  const rangeMatcher = /\b(\d{1,2})\.?\s*[-–]\s*(?:[a-z]{2,4}\.?\s*)?(\d{1,2})\.?\s*(jan(?:uar)?|feb(?:ruar)?|mar(?:s)?|apr(?:il)?|mai|may|jun(?:i|e)?|jul(?:i|y)?|aug(?:ust)?|sep(?:t|tember)?|okt(?:ober)?|oct(?:ober)?|nov(?:ember)?|des(?:ember)?|dec(?:ember)?)\.?\s*(20\d{2})?\b/gi;
  for (const match of value.matchAll(rangeMatcher)) {
    const startDay = match[1]?.padStart(2, "0");
    const endDay = match[2]?.padStart(2, "0");
    const month = months[match[3]?.toLowerCase() ?? ""];
    const year = match[4] ?? inferFlightSearchYear(month, startDay);
    for (const day of [startDay, endDay]) {
      if (day === undefined || month === undefined || year === undefined) continue;
      const date = readIsoDateValue(`${year}-${month}-${day}`);
      if (date !== undefined && !dates.includes(date)) dates.push(date);
    }
  }

  const matcher = /\b(\d{1,2})\.?\s*(jan(?:uar)?|feb(?:ruar)?|mar(?:s)?|apr(?:il)?|mai|may|jun(?:i|e)?|jul(?:i|y)?|aug(?:ust)?|sep(?:t|tember)?|okt(?:ober)?|oct(?:ober)?|nov(?:ember)?|des(?:ember)?|dec(?:ember)?)\.?\s*(20\d{2})?\b/gi;
  for (const match of value.matchAll(matcher)) {
    const day = match[1]?.padStart(2, "0");
    const month = months[match[2]?.toLowerCase() ?? ""];
    const year = match[3] ?? inferFlightSearchYear(month, day);
    if (day === undefined || month === undefined || year === undefined) continue;
    const date = readIsoDateValue(`${year}-${month}-${day}`);
    if (date !== undefined && !dates.includes(date)) dates.push(date);
  }
  return dates;
}

function inferFlightSearchYear(month: string | undefined, day: string | undefined): string | undefined {
  if (month === undefined || day === undefined) return undefined;
  const now = new Date();
  const currentYear = now.getFullYear();
  const candidate = `${currentYear}-${month}-${day}`;
  const candidateDate = new Date(`${candidate}T23:59:59Z`);
  return candidateDate.getTime() >= Date.now()
    ? String(currentYear)
    : String(currentYear + 1);
}

function readVisibleAdultCount(value: string): number | undefined {
  const match = value.match(/\b(\d+)\s*(?:voksen|voksne|adult|adults)\b/i);
  return readPositiveIntegerValue(match?.[1]);
}

function isOpaqueFlightSearchPage(parsedUrl: URL): boolean {
  const hostname = parsedUrl.hostname.replace(/^www\./, "").toLowerCase();
  return (hostname === "shop.lufthansa.com" && /^\/booking\/availability\/\d+\/?$/i.test(parsedUrl.pathname)) ||
    (hostname === "booking.norwegian.com" && /^\/booking\/flight\/\d+\/?$/i.test(parsedUrl.pathname)) ||
    // Byvalg i Google Flights gir tfs uten IATA-koder — synlig tekst tar over.
    isGoogleFlightsSearchPage(parsedUrl);
}

async function buildFlightAirportLookup(flightMeta: FlightSearchMeta): Promise<FlightAirportCodeLookup> {
  const lookup: FlightAirportCodeLookup = new Map();
  const requestedCodes = uniqueStrings([flightMeta.origin, flightMeta.destination].map((code) => code.toUpperCase()));
  for (const requestedCode of requestedCodes) {
    const scope = requestedCode === flightMeta.origin ? flightMeta.originScope : flightMeta.destinationScope;
    if (scope === "airport") continue;
    const airports = STATIC_FLIGHT_METROPOLITAN_AIRPORTS[requestedCode];
    if (airports !== undefined) lookup.set(requestedCode, airports);
  }

  const airportData = await fetchFlightAirportData();
  if (airportData === undefined) return lookup;

  const flightableAirports = airportData.filter((airport) => airport.iataType === "airport" && airport.flightable);
  for (const requestedCode of requestedCodes) {
    const scope = requestedCode === flightMeta.origin ? flightMeta.originScope : flightMeta.destinationScope;
    if (scope === "airport") continue;
    const hasExactAirport = flightableAirports.some((airport) => airport.code === requestedCode);
    if (hasExactAirport && scope !== "city") continue;

    const cityAirports = uniqueStrings(
      flightableAirports
        .filter((airport) => airport.cityCode === requestedCode)
        .map((airport) => airport.code),
    );
    if (cityAirports.length > 0) lookup.set(requestedCode, cityAirports);
  }
  return lookup;
}

async function fetchFlightAirportData(): Promise<FlightAirportData[] | undefined> {
  if (flightAirportDataPromise === undefined) {
    flightAirportDataPromise = userscriptJsonRequest(TRAVELPAYOUTS_AIRPORTS_URL, {
      headers: { Accept: "application/json" },
      credentials: "omit",
      timeoutMs: 4000,
    }).then(readFlightAirportData, () => undefined);
  }
  return flightAirportDataPromise;
}

function readFlightAirportData(value: unknown): FlightAirportData[] | undefined {
  if (!Array.isArray(value)) return undefined;

  const airports: FlightAirportData[] = [];
  for (const item of value) {
    if (!isRecord(item)) continue;

    const code = readIataCodeValue(item.code);
    const cityCode = readIataCodeValue(item.city_code);
    const iataType = readStringValue(item.iata_type);
    if (code === undefined || cityCode === undefined || iataType === undefined) continue;

    airports.push({
      code,
      cityCode,
      iataType,
      flightable: item.flightable === true,
    });
  }
  return airports.length > 0 ? airports : undefined;
}

function hasMetropolitanFlightSearchCode(flightMeta: FlightSearchMeta, airportLookup: FlightAirportCodeLookup): boolean {
  return airportLookup.has(flightMeta.origin) || airportLookup.has(flightMeta.destination);
}

function formatFlightAirportScopeText(flightMeta: FlightSearchMeta, airportLookup: FlightAirportCodeLookup): string {
  return hasMetropolitanFlightSearchCode(flightMeta, airportLookup) ? "samme byområde/flyplasser" : "samme flyplasser";
}

function formatFlightPriceMatchAirportScopeText(priceMatch: PriceMatchOffer): string {
  return priceMatch.details?.includes("samme byområde/flyplasser") === true
    ? "samme byområde/flyplasser"
    : "samme flyplasser";
}

function collectEquivalentFlightAirportCodes(code: string, airportLookup: FlightAirportCodeLookup): Set<string> {
  const normalizedCode = code.toUpperCase();
  return new Set([normalizedCode, ...(airportLookup.get(normalizedCode) ?? [])]);
}

function listFlightRequestAirportCodes(code: string, airportLookup: FlightAirportCodeLookup): string[] {
  const normalizedCode = code.toUpperCase();
  return airportLookup.get(normalizedCode) ?? [normalizedCode];
}

type FlightSortPoolCandidate = PriceMatchAlternative & { productUrl: string };

// Lager radene for Billigst og Raskest; hver sortering kan ha egen kandidatliste og lenke.
function buildFlightSortVariants(input: {
  cheapestPool: FlightSortPoolCandidate[];
  fastestPool: FlightSortPoolCandidate[];
  buildUrl: (mode: FlightSortMode) => string;
}): NonNullable<PriceMatchOffer["flightSortVariants"]> {
  const toVariant = (candidate: FlightSortPoolCandidate | undefined, mode: FlightSortMode): FlightSortVariant | undefined => {
    if (candidate === undefined) return undefined;
    return {
      shopName: candidate.shopName,
      price: candidate.price,
      amount: candidate.amount,
      sortAmount: candidate.sortAmount ?? candidate.amount,
      currency: candidate.currency,
      productUrl: input.buildUrl(mode),
      offerUrl: candidate.productUrl,
      ...(candidate.durationText !== undefined ? { durationText: candidate.durationText } : {}),
      ...(candidate.flightLegs !== undefined ? { flightLegs: candidate.flightLegs } : {}),
      ...(candidate.durationMinutes !== undefined ? { durationMinutes: candidate.durationMinutes } : {}),
    };
  };
  const cheapest = toVariant(selectFlightSortCandidate(input.cheapestPool, "cheapest"), "cheapest");
  const fastest = toVariant(selectFlightSortCandidate(input.fastestPool, "fastest"), "fastest");
  return {
    ...(cheapest !== undefined ? { cheapest } : {}),
    ...(fastest !== undefined ? { fastest } : {}),
  };
}

function buildFlightPriceMatchOffer(input: {
  source: NonNullable<PriceMatchOffer["source"]>;
  sourceName: string;
  productUrl: string;
  routeTitle: string;
  cardSearchDetails: string;
  fullSearchDetails: string;
}): PriceMatchOffer {
  return {
    source: input.source,
    sourceName: input.sourceName,
    details: input.fullSearchDetails,
    matchedExactProduct: true,
    shopName: input.cardSearchDetails,
    price: "?",
    amount: FLIGHT_STATIC_PRICE_SORT_AMOUNT,
    sortAmount: FLIGHT_STATIC_PRICE_SORT_AMOUNT,
    currency: "NOK",
    productName: input.routeTitle,
    productUrl: input.productUrl,
  };
}

function buildKiwiFlightPriceMatchOffer(
  flightMeta: FlightSearchMeta,
  routeTitle: string,
  cardSearchDetails: string,
  fullSearchDetails: string,
): PriceMatchOffer {
  const offer = buildFlightPriceMatchOffer({
    source: "kiwi",
    sourceName: "KIWI",
    productUrl: buildKiwiFlightSearchUrl(flightMeta),
    routeTitle,
    cardSearchDetails,
    fullSearchDetails,
  });
  return withFlightSortLinks(offer, (mode) => buildKiwiFlightSearchUrl(flightMeta, mode));
}

// Rader uten pris: bare lenken følger valgt sortering.
function withFlightSortLinks(offer: PriceMatchOffer, buildUrl: (mode: FlightSortMode) => string): PriceMatchOffer {
  const buildVariant = (mode: FlightSortMode): FlightSortVariant => ({
    shopName: offer.shopName,
    price: offer.price,
    amount: offer.amount,
    sortAmount: FLIGHT_STATIC_PRICE_SORT_AMOUNT,
    currency: offer.currency,
    productUrl: buildUrl(mode),
  });
  return { ...offer, flightSortVariants: { cheapest: buildVariant("cheapest"), fastest: buildVariant("fastest") } };
}

async function findFinnFlightPriceMatchOffer(
  flightMeta: FlightSearchMeta,
  routeTitle: string,
  searchDetails: string,
  airportLookup: FlightAirportCodeLookup,
  options?: FlightOfferFindOptions,
): Promise<PriceMatchOffer | undefined> {
  const resultUrl = readCurrentFinnFlightSearchUrl(flightMeta) ?? buildDefaultFinnFlightSearchUrl(flightMeta);
  const searchData = await fetchFinnFlightSearchData(resultUrl);
  if (searchData === undefined) return undefined;

  // Billigste først, som FINNs egen «Billigst»-fane; standardrekkefølgen «Best» kan være dyrere.
  const resultData = await pollFinnFlightResults(searchData, flightMeta, options?.refresh === true, options?.sortByPrice !== false);
  if (resultData === undefined) return undefined;

  const priceCandidates = extractFinnFlightOfferCandidates(resultData, searchData, flightMeta, airportLookup);
  const progress = readNumberValue(resultData.progress);
  // Datovinduet ber om én pris per kombinasjon; bare vanlig søk henter FINNs tre faner.
  const wantsSortVariants = options?.sortByPrice === undefined;
  const [bestCandidates, fastestCandidates] = wantsSortVariants
    ? await Promise.all([
      fetchFinnFlightSortedCandidates(searchData, flightMeta, airportLookup, progress ?? 100, "best"),
      fetchFinnFlightSortedCandidates(searchData, flightMeta, airportLookup, progress ?? 100, "fastest"),
    ])
    : [[], []];
  const candidates = bestCandidates.length > 0 ? bestCandidates : priceCandidates;
  const best = candidates[0];
  if (best === undefined) return undefined;

  return {
    source: "finnreise",
    sourceName: "FINN",
    details: searchDetails,
    matchedExactProduct: true,
    shopName: best.shopName,
    price: best.price,
    amount: best.amount,
    sortAmount: best.sortAmount ?? best.amount,
    currency: best.currency,
    productName: routeTitle,
    productUrl: wantsSortVariants ? buildFinnFlightSortUrl(searchData.resultUrl, "best") : searchData.resultUrl,
    offerUrl: best.productUrl,
    ...(best.durationText !== undefined ? { durationText: best.durationText } : {}),
    ...(best.flightLegs !== undefined ? { flightLegs: best.flightLegs } : {}),
    ...(best.durationMinutes !== undefined ? { durationMinutes: best.durationMinutes } : {}),
    ...(progress !== undefined && progress < 100 ? { searchIncomplete: true } : {}),
    alternatives: candidates.map(({ productUrl: _productUrl, ...candidate }) => candidate),
    ...(wantsSortVariants
      ? {
        flightSortVariants: buildFlightSortVariants({
          cheapestPool: [...priceCandidates, ...candidates],
          fastestPool: [...fastestCandidates, ...candidates, ...priceCandidates],
          buildUrl: (mode) => buildFinnFlightSortUrl(searchData.resultUrl, mode),
        }),
      }
      : {}),
  };
}

function buildFinnFlightSortUrl(resultUrl: string, mode: FlightSortMode): string {
  const parsedUrl = parseUrl(resultUrl);
  if (parsedUrl === undefined) return resultUrl;
  parsedUrl.searchParams.set("sortCriteria", buildFlightSortUrlValue("finn", mode));
  return parsedUrl.toString();
}

// FINN deler resultatene i sider, så Best og Raskest hentes med hver sin sortering.
async function fetchFinnFlightSortedCandidates(
  searchData: FinnFlightSearchData,
  flightMeta: FlightSearchMeta,
  airportLookup: FlightAirportCodeLookup,
  progress: number,
  mode: FlightSortMode,
): Promise<FinnFlightOfferCandidate[]> {
  const value = await userscriptJsonRequest(
    buildFinnFlightResultApiUrl(searchData, flightMeta, progress, false, buildFlightSortUrlValue("finn", mode)),
    { headers: { Accept: "application/json" }, credentials: "omit" },
  );
  return isRecord(value) && Array.isArray(value.trips)
    ? extractFinnFlightOfferCandidates(value, searchData, flightMeta, airportLookup)
    : [];
}

let finnFlightDateFlexJob: FinnFlightDateFlexJob | undefined;

// Søker alle datokombinasjoner i bakgrunnen (begrenset samtidighet). Første kall
// venter på valgt dato; modningsrundene henter fortløpende øyeblikksbilder.
async function findFinnFlexibleDatesOffer(
  flightMeta: FlightSearchMeta,
  routeTitle: string,
  searchDetails: string,
  airportLookup: FlightAirportCodeLookup,
  dateFlex: FlightDateFlex,
  options?: FlightOfferFindOptions,
): Promise<PriceMatchOffer | undefined> {
  const job = getOrStartFinnFlightDateFlexJob(flightMeta, routeTitle, searchDetails, airportLookup, dateFlex);
  if (options?.refresh !== true) await job.selectedDatesSearched;

  const dateOptions: FlightDateFlexOption[] = [];
  for (const combination of job.combinations) {
    const offer = job.results.get(buildFlightDateCombinationKey(combination));
    if (offer === undefined) continue;
    dateOptions.push({
      ...combination,
      shopName: offer.shopName,
      price: offer.price,
      amount: offer.amount,
      sortAmount: offer.sortAmount ?? offer.amount,
      currency: offer.currency,
      productUrl: offer.productUrl,
      ...(offer.offerUrl !== undefined ? { offerUrl: offer.offerUrl } : {}),
      ...(offer.durationText !== undefined ? { durationText: offer.durationText } : {}),
      ...(offer.flightLegs !== undefined ? { flightLegs: offer.flightLegs } : {}),
    });
  }
  return buildFlightDateFlexOffer({
    source: "finnreise",
    sourceName: "FINN",
    flightMeta,
    dateFlex,
    routeTitle,
    searchDetails,
    options: dateOptions,
    checkedCombinationCount: job.results.size,
    totalCombinationCount: listFlightDateFlexCombinations(flightMeta, dateFlex).length,
    searchIncomplete: !job.done,
  });
}

const SEPARATE_SEARCH_FLEX_CONCURRENCY = 2;
const separateSearchFlexJobs = new Map<string, FinnFlightDateFlexJob>();

// Kilder uten datovindu: ett søk per dato, nærmeste datoer først og få om gangen.
async function findSeparateSearchFlexibleDatesOffer(input: {
  source: "skyscanner" | "tripcom";
  sourceName: string;
  flightMeta: FlightSearchMeta;
  routeTitle: string;
  searchDetails: string;
  dateFlex: FlightDateFlex;
  options: FlightOfferFindOptions | undefined;
  findExactOffer: (flightMeta: FlightSearchMeta) => Promise<PriceMatchOffer | undefined>;
}): Promise<PriceMatchOffer | undefined> {
  const { flightMeta } = input;
  const cappedFlex = capFlightDateFlexForSeparateSearches(input.dateFlex, flightMeta.inboundDate !== undefined);
  const job = getOrStartSeparateSearchFlexJob(input, cappedFlex);
  if (input.options?.refresh !== true) await job.selectedDatesSearched;

  const dateOptions: FlightDateFlexOption[] = [];
  for (const combination of job.combinations) {
    const offer = job.results.get(buildFlightDateCombinationKey(combination));
    // Priser uten bekreftet bagasje kan ikke sammenlignes med de andre datoene.
    if (offer === undefined) continue;
    dateOptions.push({
      ...combination,
      shopName: offer.shopName,
      price: offer.price,
      amount: offer.amount,
      sortAmount: offer.sortAmount ?? offer.amount,
      currency: offer.currency,
      productUrl: offer.productUrl,
      ...(offer.offerUrl !== undefined ? { offerUrl: offer.offerUrl } : {}),
      ...(offer.durationText !== undefined ? { durationText: offer.durationText } : {}),
      ...(offer.flightLegs !== undefined ? { flightLegs: offer.flightLegs } : {}),
    });
  }
  if (dateOptions.length === 0) {
    const selectedOffer = job.results.get(buildFlightDateCombinationKey(flightMeta));
    return selectedOffer !== undefined && !job.done ? { ...selectedOffer, searchIncomplete: true } : selectedOffer;
  }
  return buildFlightDateFlexOffer({
    source: input.source,
    sourceName: input.sourceName,
    flightMeta,
    dateFlex: cappedFlex,
    routeTitle: input.routeTitle,
    searchDetails: input.searchDetails,
    options: dateOptions,
    checkedCombinationCount: job.results.size,
    totalCombinationCount: job.combinations.length,
    searchIncomplete: !job.done,
  });
}

function getOrStartSeparateSearchFlexJob(
  input: {
    source: string;
    sourceName: string;
    flightMeta: FlightSearchMeta;
    findExactOffer: (flightMeta: FlightSearchMeta) => Promise<PriceMatchOffer | undefined>;
  },
  cappedFlex: FlightDateFlex,
): FinnFlightDateFlexJob {
  const key = buildFlightSearchMetaKey(input.flightMeta);
  const existingJob = separateSearchFlexJobs.get(input.source);
  if (existingJob !== undefined && existingJob.key === key && Date.now() - existingJob.startedAt < FINN_FLIGHT_DATE_FLEX_JOB_TTL_MS) {
    return existingJob;
  }
  if (existingJob !== undefined) existingJob.cancelled = true;

  const { dateFlex: _dateFlex, ...exactFlightMeta } = input.flightMeta;
  const combinations = listFlightDateFlexCombinations(input.flightMeta, cappedFlex);
  const selectedKey = buildFlightDateCombinationKey(input.flightMeta);
  let markSelectedDatesSearched = (): void => undefined;
  const job: FinnFlightDateFlexJob = {
    key,
    startedAt: Date.now(),
    combinations,
    results: new Map(),
    done: false,
    cancelled: false,
    selectedDatesSearched: new Promise((resolveValue) => {
      markSelectedDatesSearched = resolveValue;
    }),
  };

  let nextIndex = 0;
  const searchNext = async (): Promise<void> => {
    while (!job.cancelled && nextIndex < combinations.length) {
      const combination = combinations[nextIndex++]!;
      const combinationMeta: FlightSearchMeta = {
        ...exactFlightMeta,
        outboundDate: combination.outboundDate,
        ...(combination.inboundDate !== undefined ? { inboundDate: combination.inboundDate } : {}),
      };
      const offer = await safelyFindFlightPriceMatchOffer(
        `${input.sourceName} (${formatFlightDateRange(combinationMeta)})`,
        () => input.findExactOffer(combinationMeta),
      );
      const combinationKey = buildFlightDateCombinationKey(combination);
      job.results.set(combinationKey, offer);
      if (combinationKey === selectedKey) markSelectedDatesSearched();
    }
  };
  void Promise.all(Array.from({ length: SEPARATE_SEARCH_FLEX_CONCURRENCY }, searchNext)).finally(() => {
    job.done = true;
    markSelectedDatesSearched();
  });
  separateSearchFlexJobs.set(input.source, job);
  return job;
}

function getOrStartFinnFlightDateFlexJob(
  flightMeta: FlightSearchMeta,
  routeTitle: string,
  searchDetails: string,
  airportLookup: FlightAirportCodeLookup,
  dateFlex: FlightDateFlex,
): FinnFlightDateFlexJob {
  const key = buildFlightSearchMetaKey(flightMeta);
  const existingJob = finnFlightDateFlexJob;
  if (existingJob !== undefined && existingJob.key === key && Date.now() - existingJob.startedAt < FINN_FLIGHT_DATE_FLEX_JOB_TTL_MS) {
    return existingJob;
  }
  if (existingJob !== undefined) existingJob.cancelled = true;

  const { dateFlex: _dateFlex, ...exactFlightMeta } = flightMeta;
  const combinations = listFlightDateFlexCombinations(flightMeta, dateFlex).slice(0, FLIGHT_DATE_FLEX_MAX_COMBINATIONS);
  const selectedKey = buildFlightDateCombinationKey(flightMeta);
  let markSelectedDatesSearched = (): void => undefined;
  const job: FinnFlightDateFlexJob = {
    key,
    startedAt: Date.now(),
    combinations,
    results: new Map(),
    done: false,
    cancelled: false,
    selectedDatesSearched: new Promise((resolveValue) => {
      markSelectedDatesSearched = resolveValue;
    }),
  };

  const searchCombinations = async (queue: FlightDateCombination[]): Promise<void> => {
    let nextIndex = 0;
    const searchNextCombinations = async (): Promise<void> => {
      while (!job.cancelled && nextIndex < queue.length) {
        await searchCombination(queue[nextIndex++]!);
      }
    };
    await Promise.all(Array.from({ length: FINN_FLIGHT_DATE_FLEX_CONCURRENCY }, searchNextCombinations));
  };
  const searchCombination = async (combination: FlightDateCombination): Promise<void> => {
    const combinationKey = buildFlightDateCombinationKey(combination);
    const combinationMeta: FlightSearchMeta = {
      ...exactFlightMeta,
      outboundDate: combination.outboundDate,
      ...(combination.inboundDate !== undefined ? { inboundDate: combination.inboundDate } : {}),
    };
    const offer = await safelyFindFlightPriceMatchOffer(
      `FINN (${formatFlightDateRange(combinationMeta)})`,
      // Datovinduet skal finne billigste datoer, så hver kombinasjon sorteres på pris.
      () => findFinnFlightPriceMatchOffer(combinationMeta, routeTitle, searchDetails, airportLookup, { sortByPrice: true }),
    );
    if (offer !== undefined || !job.results.has(combinationKey)) job.results.set(combinationKey, offer);
    if (combinationKey === selectedKey) markSelectedDatesSearched();
  };
  void (async () => {
    await searchCombinations(combinations);
    const missingCombinations = combinations.filter((combination) => job.results.get(buildFlightDateCombinationKey(combination)) === undefined);
    if (missingCombinations.length > 0 && !job.cancelled) {
      await sleep(FINN_FLIGHT_DATE_FLEX_RETRY_DELAY_MS);
      await searchCombinations(missingCombinations);
    }
  })().finally(() => {
    job.done = true;
    markSelectedDatesSearched();
  });
  finnFlightDateFlexJob = job;
  return job;
}

async function fetchFinnFlightSearchData(resultUrl: string): Promise<FinnFlightSearchData | undefined> {
  const currentSearchData = readCurrentFinnFlightSearchData(resultUrl);
  if (currentSearchData !== undefined) return currentSearchData;

  const html = await userscriptTextRequest(resultUrl, {
    headers: { Accept: "text/html" },
    credentials: "omit",
  });
  if (html === undefined) return undefined;

  const nextData = parseFinnNextData(html);
  return buildFinnFlightSearchDataFromNextData(nextData, resultUrl);
}

function readCurrentFinnFlightSearchData(resultUrl: string): FinnFlightSearchData | undefined {
  const parsedResultUrl = parseUrl(resultUrl);
  const parsedCurrentUrl = parseUrl(window.location.href);
  if (parsedResultUrl === undefined || parsedCurrentUrl === undefined || parsedResultUrl.toString() !== parsedCurrentUrl.toString()) {
    return undefined;
  }

  const nextDataText = document.getElementById("__NEXT_DATA__")?.textContent;
  if (nextDataText === undefined || nextDataText === null || nextDataText.trim().length === 0) return undefined;

  try {
    const parsed: unknown = JSON.parse(nextDataText);
    return buildFinnFlightSearchDataFromNextData(isRecord(parsed) ? parsed : undefined, resultUrl);
  } catch {
    return undefined;
  }
}

function buildFinnFlightSearchDataFromNextData(
  nextData: Record<string, unknown> | undefined,
  resultUrl: string,
): FinnFlightSearchData | undefined {
  const pageProps = isRecord(nextData?.props) && isRecord(nextData.props.pageProps)
    ? nextData.props.pageProps
    : undefined;
  const searchData = isRecord(pageProps?.searchData) ? pageProps.searchData : undefined;
  const config = isRecord(pageProps?.config) ? pageProps.config : undefined;
  if (searchData === undefined) return undefined;

  const searchId = readStringValue(searchData?.searchId);
  if (searchId === undefined) return undefined;
  const resultParams = buildFinnFlightResultParamsFromSearchData(searchData);
  const airportGroups = buildFinnFlightAirportGroupsFromSearchData(searchData);

  return {
    searchId,
    flightApiUrl: readStringValue(config?.flightApiUrl) ?? FINN_FLIGHT_API_FALLBACK_URL,
    resultUrl,
    ...(resultParams !== undefined ? { resultParams } : {}),
    ...(Object.keys(airportGroups).length > 0 ? { airportGroups } : {}),
  };
}

function readCurrentFinnFlightSearchUrl(flightMeta: FlightSearchMeta): string | undefined {
  const parsedUrl = parseUrl(window.location.href);
  if (parsedUrl === undefined) return undefined;

  const currentMeta = extractFinnFlightSearchMeta(parsedUrl);
  return currentMeta !== undefined && isSameFlightSearchMeta(currentMeta, flightMeta)
    ? parsedUrl.toString()
    : undefined;
}

function buildFinnFlightResultParamsFromSearchData(searchData: Record<string, unknown>): URLSearchParams | undefined {
  const params = new URLSearchParams();
  for (const key of ["departureAirportLeg1", "arrivalAirportLeg1", "departureAirportLeg2", "arrivalAirportLeg2"]) {
    const value = readStringValue(searchData[key]);
    if (value !== undefined && value.length > 0) params.set(key, value);
  }
  return [...params].length > 0 ? params : undefined;
}

function buildFinnFlightAirportGroupsFromSearchData(searchData: Record<string, unknown>): Record<string, string[]> {
  const groups: Record<string, string[]> = {};
  const origin = readIataCodeValue(searchData.origin);
  const destination = readIataCodeValue(searchData.destination);
  addFinnFlightAirportGroup(groups, origin, readStringValue(searchData.departureAirportLeg1));
  addFinnFlightAirportGroup(groups, destination, readStringValue(searchData.arrivalAirportLeg1));
  addFinnFlightAirportGroup(groups, destination, readStringValue(searchData.departureAirportLeg2));
  addFinnFlightAirportGroup(groups, origin, readStringValue(searchData.arrivalAirportLeg2));
  return groups;
}

function addFinnFlightAirportGroup(groups: Record<string, string[]>, code: string | undefined, value: string | undefined): void {
  if (code === undefined || value === undefined) return;
  const airports = uniqueStrings(value.split(",")
    .map((part) => readIataCodeValue(part))
    .filter((airport): airport is string => airport !== undefined));
  if (airports.length > 0) groups[code] = airports;
}

function parseFinnNextData(html: string): Record<string, unknown> | undefined {
  const match = html.match(/<script\b[^>]*id=["']__NEXT_DATA__["'][^>]*>([\s\S]*?)<\/script>/i);
  if (match?.[1] === undefined) return undefined;
  try {
    const parsed: unknown = JSON.parse(match[1]);
    return isRecord(parsed) ? parsed : undefined;
  } catch {
    return undefined;
  }
}

async function pollFinnFlightResults(
  searchData: FinnFlightSearchData,
  flightMeta: FlightSearchMeta,
  quickRefresh = false,
  sortByPrice = false,
): Promise<Record<string, unknown> | undefined> {
  let latestResult: Record<string, unknown> | undefined;
  let progress = 0;
  const maxAttempts = quickRefresh ? FINN_FLIGHT_REFRESH_POLL_ATTEMPTS : FINN_FLIGHT_POLL_ATTEMPTS;

  for (let attempt = 0; attempt < maxAttempts; attempt++) {
    if (!quickRefresh || attempt > 0) await sleep(FINN_FLIGHT_POLL_INTERVAL_MS);
    const resultUrl = buildFinnFlightResultApiUrl(searchData, flightMeta, progress, sortByPrice);
    const value = await userscriptJsonRequest(resultUrl, {
      headers: { Accept: "application/json" },
      credentials: "omit",
    });
    if (!isRecord(value) || !Array.isArray(value.trips)) continue;

    latestResult = value;
    progress = readNumberValue(value.progress) ?? progress;
    if (progress >= 100) break;
  }

  return latestResult;
}

function buildFinnFlightResultApiUrl(
  searchData: FinnFlightSearchData,
  flightMeta: FlightSearchMeta,
  progress: number,
  sortByPrice = false,
  sortCriteria?: string,
): string {
  const params = searchData.resultParams !== undefined
    ? new URLSearchParams(searchData.resultParams)
    : buildFinnFlightExactAirportParams(flightMeta);
  // Uten filtrene svarer API-et med priser uten bagasje og alle stopp (verifisert 2026-11-01);
  // med dem er bagasjen inkludert i prisen, slik FINN-siden selv viser den.
  if (flightMeta.includeCabinBag === true) params.set("handLuggage", "true");
  if (flightMeta.includeCheckedBag === true) params.set("checkedLuggage", "true");
  if (flightMeta.maxStops !== undefined) params.set("maximumNumberOfStops", String(flightMeta.maxStops));
  if (flightMeta.maxDurationMinutes !== undefined) params.set("durationTo", String(flightMeta.maxDurationMinutes));
  // FINN sorterer på «Best» (agony_asc) som standard; priceAmount_asc gir billigste først (verifisert 2026-11-02).
  if (sortByPrice) params.set("sortCriteria", "priceAmount_asc");
  if (sortCriteria !== undefined) params.set("sortCriteria", sortCriteria);
  params.set("cacheBuster", String(Date.now()));
  params.set("progress", String(progress));
  return `${searchData.flightApiUrl.replace(/\/$/, "")}/result/${encodeURIComponent(searchData.searchId)}?${params.toString()}`;
}

function extractFinnFlightOfferCandidates(
  resultData: Record<string, unknown>,
  searchData: FinnFlightSearchData,
  flightMeta: FlightSearchMeta,
  airportLookup: FlightAirportCodeLookup,
): FinnFlightOfferCandidate[] {
  const candidates: FinnFlightOfferCandidate[] = [];

  for (const trip of readRecordArray(resultData.trips)) {
    if (!isFinnFlightTripMatchingSearch(trip, flightMeta, searchData, airportLookup)) continue;

    const legs = readRecordArray(trip.legs);
    if (exceedsFlightMaxStops(flightMeta, legs.map(readFinnFlightLegStopCount))) continue;
    if (exceedsFlightMaxDuration(flightMeta, legs.map((leg) => readNumberValue(leg.duration)))) continue;

    const tripSummary = formatFinnFlightTripSummary(trip);
    const flightLegs = legs.map((leg) => {
      const stopCount = readFinnFlightLegStopCount(leg);
      return buildFlightLegDetails({
        durationMinutes: readNumberValue(leg.duration),
        stopCount,
        route: formatFlightLegRoute(
          readRecordArray(leg.segments).map((segment) => ({ origin: readStringValue(segment.origin), destination: readStringValue(segment.destination) })),
          stopCount,
        ),
      }, collectFinnFlightLegCarrierNames(leg), formatFinnFlightLegTimeRange(leg));
    });
    const durationText = formatFlightLegDurationsWithStopsText(
      legs.map((leg) => ({
        durationMinutes: readNumberValue(leg.duration),
        stopCount: readFinnFlightLegStopCount(leg),
      })),
    );
    // Én rad per reise (som FINNs egen liste); offers[0] er prisen FINN viser på kortet.
    const offer = readRecordArray(trip.offers)[0];
    if (offer === undefined) continue;
    if (!isFinnFlightOfferMatchingBaggage(offer, flightMeta)) continue;

    const amount = readNumberValue(offer.priceAmount);
    const shopName = readStringValue(offer.brand);
    const offerId = readStringValue(offer.offerId);
    if (amount === undefined || shopName === undefined || offerId === undefined) continue;

    const platform = [
      tripSummary,
      formatFinnFlightLuggageSummary(offer),
    ].filter((part): part is string => part !== undefined && part.length > 0).join(", ");

    const durationMinutes = sumFlightLegMinutes(legs.map((leg) => readNumberValue(leg.duration)));
    candidates.push({
      shopName,
      price: formatNokFlightPrice(amount),
      amount,
      sortAmount: amount,
      currency: "NOK",
      productUrl: buildFinnFlightOfferUrl(searchData.searchId, offerId),
      ...(durationText !== undefined ? { durationText } : {}),
      ...(flightLegs.length > 0 ? { flightLegs } : {}),
      ...(durationMinutes !== undefined ? { durationMinutes } : {}),
      ...(platform.length > 0 ? { platform } : {}),
    });
  }

  return limitFlightCandidates(rankFinnFlightOfferCandidates(dedupeFinnFlightOfferCandidates(candidates)), FLIGHT_OFFER_CANDIDATE_LIMIT);
}

// Bagasjefilter valgt på opprinnelsessiden: sammenlign kun priser der bagasjen
// faktisk er inkludert — en pris uten innsjekket bagasje er ikke samme produkt.
function isFinnFlightOfferMatchingBaggage(offer: Record<string, unknown>, flightMeta: FlightSearchMeta): boolean {
  if (flightMeta.includeCabinBag === true && readStringValue(offer.handLuggage) !== "included") return false;
  if (flightMeta.includeCheckedBag === true && readStringValue(offer.checkedLuggage) !== "included") return false;
  return true;
}

function dedupeFinnFlightOfferCandidates(candidates: FinnFlightOfferCandidate[]): FinnFlightOfferCandidate[] {
  const seen = new Set<string>();
  const uniqueCandidates: FinnFlightOfferCandidate[] = [];
  for (const candidate of candidates) {
    const key = [
      candidate.shopName,
      candidate.amount,
      candidate.platform ?? "",
    ].join("|");
    if (seen.has(key)) continue;
    seen.add(key);
    uniqueCandidates.push(candidate);
  }
  return uniqueCandidates;
}

function rankFinnFlightOfferCandidates(candidates: FinnFlightOfferCandidate[]): FinnFlightOfferCandidate[] {
  return candidates;
}

function isFinnFlightTripMatchingSearch(
  trip: Record<string, unknown>,
  flightMeta: FlightSearchMeta,
  searchData: FinnFlightSearchData,
  airportLookup: FlightAirportCodeLookup,
): boolean {
  const legs = readRecordArray(trip.legs);
  const outboundLeg = legs[0];
  if (outboundLeg === undefined || !isFinnFlightLegMatch(outboundLeg, flightMeta.origin, flightMeta.destination, searchData, airportLookup, flightMeta.outboundDate)) {
    return false;
  }

  if (flightMeta.inboundDate === undefined) return true;

  const inboundLeg = legs[1];
  return inboundLeg !== undefined && isFinnFlightLegMatch(inboundLeg, flightMeta.destination, flightMeta.origin, searchData, airportLookup, flightMeta.inboundDate);
}

function isFinnFlightLegMatch(
  leg: Record<string, unknown>,
  origin: string,
  destination: string,
  searchData: FinnFlightSearchData,
  airportLookup: FlightAirportCodeLookup,
  date: string,
): boolean {
  const legOrigin = readFinnFlightLegAirport(leg, "legOrigin", "origin");
  const legDestination = readFinnFlightLegAirport(leg, "legDestination", "destination");
  return legOrigin !== undefined &&
    legDestination !== undefined &&
    isFinnAirportMatchingSearch(legOrigin, origin, searchData, airportLookup) &&
    isFinnAirportMatchingSearch(legDestination, destination, searchData, airportLookup) &&
    readFinnFlightLegDate(leg) === date;
}

function isFinnAirportMatchingSearch(
  airport: string,
  requestedAirport: string,
  searchData: FinnFlightSearchData,
  airportLookup: FlightAirportCodeLookup,
): boolean {
  if (airport === requestedAirport) return true;
  return collectFinnAllowedAirportCodes(searchData, requestedAirport, airportLookup).has(airport);
}

function collectFinnAllowedAirportCodes(
  searchData: FinnFlightSearchData,
  requestedAirport: string,
  airportLookup: FlightAirportCodeLookup,
): Set<string> {
  const requestedAirports = collectEquivalentFlightAirportCodes(requestedAirport, airportLookup);
  for (const airport of searchData.airportGroups?.[requestedAirport] ?? []) {
    requestedAirports.add(airport);
  }
  const allowedAirports = new Set(requestedAirports);
  if (searchData.resultParams === undefined) return allowedAirports;

  for (const value of searchData.resultParams.values()) {
    const airports = value.split(",")
      .map((part) => readIataCodeValue(part))
      .filter((airport): airport is string => airport !== undefined);
    if (airports.some((airport) => requestedAirports.has(airport))) {
      for (const airport of airports) allowedAirports.add(airport);
    }
  }
  return allowedAirports;
}

function readFinnFlightLegAirport(
  leg: Record<string, unknown>,
  legKey: "legOrigin" | "legDestination",
  segmentKey: "origin" | "destination",
): string | undefined {
  const legAirport = readStringValue(leg[legKey]);
  if (legAirport !== undefined) return legAirport.toUpperCase();

  const firstSegment = readRecordArray(leg.segments)[0];
  return readStringValue(firstSegment?.[segmentKey])?.toUpperCase();
}

function readFinnFlightLegDate(leg: Record<string, unknown>): string | undefined {
  const legDepartureTime = readStringValue(leg.legDepartureTime);
  const firstSegment = readRecordArray(leg.segments)[0];
  const segmentDepartureTime = readStringValue(firstSegment?.departureTime);
  return (legDepartureTime ?? segmentDepartureTime)?.slice(0, 10);
}

function buildFinnFlightOfferUrl(searchId: string, offerId: string): string {
  const params = new URLSearchParams({ searchId, offerId });
  return `https://www.finn.no/reise/flybilletter/ut/?${params.toString()}`;
}

function buildDefaultFinnFlightSearchUrl(flightMeta: FlightSearchMeta): string {
  return buildFinnFlightSearchUrl(
    flightMeta,
    shouldUseFinnMetropolitanSearchForCurrentPage() ? "metropolitan" : "exact",
  );
}

function shouldUseFinnMetropolitanSearchForCurrentPage(): boolean {
  const parsedUrl = parseUrl(window.location.href);
  if (parsedUrl === undefined) return false;

  const hostname = parsedUrl.hostname.replace(/^www\./, "").toLowerCase();
  return isPanFlightsSearchPage(parsedUrl) ||
    isSkyscannerFlightSearchPage(parsedUrl) ||
    isGoogleFlightsSearchPage(parsedUrl) ||
    hostname === "momondo.no" ||
    hostname === "kiwi.com" ||
    hostname === "travellink.no" ||
    hostname.endsWith("trip.com") ||
    // Flyselskapene søker ofte by (Norwegian: originLocationType "city", KLM: type "city").
    hostname === "booking.norwegian.com" ||
    hostname === "shop.lufthansa.com" ||
    isAirFranceKlmHostname(parsedUrl.hostname.toLowerCase());
}

async function findPanFlightsFlightPriceMatchOffer(
  flightMeta: FlightSearchMeta,
  routeTitle: string,
  searchDetails: string,
  airportLookup: FlightAirportCodeLookup,
  dateFlex?: FlightDateFlex,
): Promise<PriceMatchOffer | undefined> {
  const airports = {
    origin: collectEquivalentFlightAirportCodes(flightMeta.origin, airportLookup),
    destination: collectEquivalentFlightAirportCodes(flightMeta.destination, airportLookup),
  };
  if (dateFlex !== undefined) {
    return findPanFlightsFlexibleDatesOffer(flightMeta, routeTitle, searchDetails, dateFlex, airports);
  }

  const places = await fetchPanFlightsSearchPlaces(flightMeta);
  if (places === undefined) return undefined;
  const resultUrl = buildPanFlightsFlightSearchUrl(flightMeta, "best", places);
  const [pageCandidates, resultDataList] = await Promise.all([
    readCurrentPanFlightsPageOfferCandidates(flightMeta, resultUrl),
    fetchPanFlightsFlightSearchResults(flightMeta, undefined, places),
  ]);
  const apiCandidates = dedupePanFlightsOfferCandidates(
    resultDataList.flatMap((resultData) => {
      return resultData === undefined
        ? []
        : extractPanFlightsOfferCandidates(resultData.resultData, resultData.variant, flightMeta, resultUrl, airports);
    }),
  );
  const rankedCandidates = pageCandidates.length > 0
    ? mergePanFlightsVisibleCandidates(pageCandidates, apiCandidates)
    : rankPanFlightsOfferCandidates(apiCandidates);

  const best = rankedCandidates[0];
  if (best === undefined) return undefined;
  const tooltipCandidates = prioritizeProviderDiversePanFlightsAlternatives(rankedCandidates);

  return {
    source: "panflights",
    sourceName: "PanFlights",
    details: searchDetails,
    matchedExactProduct: true,
    shopName: best.shopName,
    price: best.price,
    amount: best.amount,
    sortAmount: best.sortAmount ?? best.amount,
    currency: best.currency,
    productName: routeTitle,
    productUrl: resultUrl,
    offerUrl: best.productUrl,
    ...(best.durationText !== undefined ? { durationText: best.durationText } : {}),
    ...(best.flightLegs !== undefined ? { flightLegs: best.flightLegs } : {}),
    ...(best.durationMinutes !== undefined ? { durationMinutes: best.durationMinutes } : {}),
    flightSortVariants: buildFlightSortVariants({
      cheapestPool: rankedCandidates,
      fastestPool: rankedCandidates,
      buildUrl: (mode) => buildPanFlightsFlightSearchUrl(flightMeta, mode, places),
    }),
    alternatives: tooltipCandidates.map(({
      productUrl: _productUrl,
      qualityScore: _qualityScore,
      routeFingerprint: _routeFingerprint,
      sourceRank: _sourceRank,
      sourceSortOrder: _sourceSortOrder,
      sourceVersion: _sourceVersion,
      ...candidate
    }) => candidate),
  };
}

// PanFlights (Kiwi-data) tar et datointervall per etappe, så ett kall per sortering
// dekker alle datokombinasjoner. Innen hver kombinasjon brukes samme rangering som
// i eksakt søk; raden viser billigste kombinasjon og tooltipen resten.
async function findPanFlightsFlexibleDatesOffer(
  flightMeta: FlightSearchMeta,
  routeTitle: string,
  searchDetails: string,
  dateFlex: FlightDateFlex,
  airports: PanFlightsSearchAirports,
): Promise<PriceMatchOffer | undefined> {
  const places = await fetchPanFlightsSearchPlaces(flightMeta);
  if (places === undefined) return undefined;
  const resultUrl = buildPanFlightsFlightSearchUrl(flightMeta, "best", places);
  const resultDataList = await fetchPanFlightsFlightSearchResults(flightMeta, dateFlex, places);
  const candidates = dedupePanFlightsOfferCandidates(
    resultDataList.flatMap((resultData) => {
      return resultData === undefined
        ? []
        : extractPanFlightsOfferCandidates(resultData.resultData, resultData.variant, flightMeta, resultUrl, airports, dateFlex);
    }),
  );

  const candidatesByDates = new Map<string, PanFlightsOfferCandidate[]>();
  for (const candidate of candidates) {
    if (candidate.outboundDate === undefined) continue;
    const key = buildFlightDateCombinationKey({ outboundDate: candidate.outboundDate, inboundDate: candidate.inboundDate });
    candidatesByDates.set(key, [...(candidatesByDates.get(key) ?? []), candidate]);
  }
  const dateOptions: FlightDateFlexOption[] = [];
  for (const group of candidatesByDates.values()) {
    const candidate = rankPanFlightsOfferCandidates(group)[0];
    if (candidate?.outboundDate === undefined) continue;
    dateOptions.push({
      outboundDate: candidate.outboundDate,
      ...(candidate.inboundDate !== undefined ? { inboundDate: candidate.inboundDate } : {}),
      shopName: candidate.shopName,
      price: candidate.price,
      amount: candidate.amount,
      sortAmount: candidate.sortAmount ?? candidate.amount,
      currency: candidate.currency,
      ...(candidate.platform !== undefined ? { platform: candidate.platform } : {}),
      ...(candidate.durationText !== undefined ? { durationText: candidate.durationText } : {}),
      ...(candidate.flightLegs !== undefined ? { flightLegs: candidate.flightLegs } : {}),
      ...(candidate.durationMinutes !== undefined ? { durationMinutes: candidate.durationMinutes } : {}),
      productUrl: buildPanFlightsFlightSearchUrl({
        ...flightMeta,
        outboundDate: candidate.outboundDate,
        ...(candidate.inboundDate !== undefined ? { inboundDate: candidate.inboundDate } : {}),
      }, "best", places),
      offerUrl: candidate.productUrl,
    });
  }

  // Ett kall dekker hele vinduet; kombinasjoner uten treff er også sjekket.
  const totalCombinationCount = listFlightDateFlexCombinations(flightMeta, dateFlex).length;
  return buildFlightDateFlexOffer({
    source: "panflights",
    sourceName: "PanFlights",
    flightMeta,
    dateFlex,
    routeTitle,
    searchDetails,
    options: dateOptions,
    checkedCombinationCount: totalCombinationCount,
    totalCombinationCount,
  });
}

async function fetchPanFlightsFlightSearchResults(
  flightMeta: FlightSearchMeta,
  dateFlex?: FlightDateFlex,
  places?: { origin: string; destination: string },
): Promise<Array<{ resultData: Record<string, unknown>; variant: PanFlightsSearchVariant } | undefined>> {
  const results: Array<{ resultData: Record<string, unknown>; variant: PanFlightsSearchVariant } | undefined> = [];
  if (Date.now() < panFlightsBackoffUntil) return results;
  for (const variant of PANFLIGHTS_FLIGHT_SEARCH_VARIANTS) {
    const result = await fetchPanFlightsFlightSearchResult(flightMeta, variant, dateFlex, places);
    results.push(result);
    // Første variant uten svar betyr som regel at PanFlights avviser kall nå; ikke send flere.
    if (result === undefined && results.every((item) => item === undefined)) {
      panFlightsBackoffUntil = Date.now() + PANFLIGHTS_FAILURE_BACKOFF_MS;
      console.warn(`[Cashback Norge] PanFlights svarte ikke på ${PANFLIGHTS_FLIGHT_SEARCH_ENDPOINTS.join(", ")}; prøver igjen om ${PANFLIGHTS_FAILURE_BACKOFF_MS / 60000} min.`);
      break;
    }
  }
  return results;
}

async function readCurrentPanFlightsPageOfferCandidates(
  flightMeta: FlightSearchMeta,
  resultUrl: string,
): Promise<PanFlightsOfferCandidate[]> {
  // Radene står i sidens sortering, mens tilbudet bygges fra PanFlights' «Beste».
  if (readActiveFlightSortMode() !== "best") return [];
  // Er gebyret for koffert nummer to ukjent, viser raden billettprisen uten bagasje. Bare API-et sier hva som er med.
  if (readFlightCheckedBagCount(flightMeta) > 1) return [];
  const stateCandidates = await readCurrentPanFlightsPageStateOfferCandidates(flightMeta, resultUrl);
  return stateCandidates.length > 0
    ? stateCandidates
    : extractCurrentPanFlightsPageOfferCandidates(flightMeta, resultUrl);
}

function readCurrentPanFlightsPageStateOfferCandidates(
  flightMeta: FlightSearchMeta,
  resultUrl: string,
): Promise<PanFlightsOfferCandidate[]> {
  if (!isCurrentPanFlightsSearchPageForMeta(flightMeta)) return Promise.resolve([]);
  // MV3-utvidelsens CSP for innholdsskript blokkerer innebygde <script>-elementer, og Chrome Web
  // Store skal ikke se kode som kjører tekst som skript. Bare userscript-bygget tar med leseren;
  // utvidelsen leser de synlige radene.
  if (!__USERSCRIPT_BUILD__) return Promise.resolve([]);

  const scriptHost = document.documentElement ?? document.head ?? document.body;
  if (scriptHost === null) return Promise.resolve([]);

  const requestId = `panflights-${Date.now()}-${Math.random().toString(36).slice(2)}`;
  return new Promise((resolve) => {
    let settled = false;
    let timeoutId: number | undefined;

    const finish = (candidates: PanFlightsOfferCandidate[]): void => {
      if (settled) return;
      settled = true;
      if (timeoutId !== undefined) window.clearTimeout(timeoutId);
      window.removeEventListener("message", handleMessage);
      resolve(candidates);
    };

    const handleMessage = (event: MessageEvent<unknown>): void => {
      if (event.source !== window || !isRecord(event.data)) return;
      if (event.data.type !== PANFLIGHTS_PAGE_STATE_RESULT_MESSAGE || event.data.requestId !== requestId) return;
      finish(readPanFlightsPageStateCandidateRecords(event.data.candidates, resultUrl));
    };

    window.addEventListener("message", handleMessage);
    timeoutId = window.setTimeout(() => finish([]), PANFLIGHTS_PAGE_STATE_TIMEOUT_MS);

    const script = document.createElement("script");
    script.textContent = buildPanFlightsPageStateReaderScript(requestId, flightMeta);
    scriptHost.append(script);
    script.remove();
  });
}

function readPanFlightsPageStateCandidateRecords(
  value: unknown,
  resultUrl: string,
): PanFlightsOfferCandidate[] {
  return readRecordArray(value).flatMap((candidate, index) => {
    const amount = readPositiveNumberValue(candidate.amount);
    if (amount === undefined) return [];

    const shopName = readStringValue(candidate.shopName) ?? "PanFlights";
    const productUrl = readPanFlightsProductUrl(candidate.productUrl, resultUrl);
    const sourceRank = readNumberValue(candidate.sourceRank) ?? index;
    const sortAmount = readPositiveNumberValue(candidate.sortAmount) ?? amount;
    const durationMinutes = readNumberValue(candidate.durationMinutes);
    const qualityScore = readNumberValue(candidate.qualityScore);
    const routeFingerprint = readStringValue(candidate.routeFingerprint);
    const platform = readStringValue(candidate.platform);

    return [{
      shopName,
      price: formatNokFlightPrice(amount),
      amount,
      sortAmount,
      currency: "NOK",
      productUrl,
      sourceRank,
      sourceSortOrder: "quality" as const,
      sourceVersion: 0,
      ...(durationMinutes !== undefined ? { durationMinutes } : {}),
      ...(qualityScore !== undefined ? { qualityScore } : {}),
      ...(routeFingerprint !== undefined ? { routeFingerprint } : {}),
      ...(platform !== undefined ? { platform } : {}),
    }];
  });
}

function buildPanFlightsPageStateReaderScript(requestId: string, flightMeta: FlightSearchMeta): string {
  return `(() => {
  const messageType = ${JSON.stringify(PANFLIGHTS_PAGE_STATE_RESULT_MESSAGE)};
  const requestId = ${JSON.stringify(requestId)};
  const flightMeta = ${JSON.stringify(flightMeta)};
  const isRecord = (value) => value !== null && typeof value === "object" && !Array.isArray(value);
  const readString = (value) => typeof value === "string" && value.trim().length > 0 ? value.trim() : undefined;
  const readNumber = (value) => {
    const parsed = typeof value === "number"
      ? value
      : typeof value === "string"
        ? Number.parseFloat(value.replace(/\\s/g, "").replace(",", "."))
        : Number.NaN;
    return Number.isFinite(parsed) ? parsed : undefined;
  };
  const readPositiveNumber = (value) => {
    const parsed = readNumber(value);
    return parsed !== undefined && parsed > 0 ? parsed : undefined;
  };
  const readArray = (value) => Array.isArray(value) ? value.filter(isRecord) : [];
  const readCode = (value) => (readString(value) || "").toUpperCase();
  const formatEpochDate = (value) => {
    const parsed = readNumber(value);
    if (parsed === undefined) return undefined;
    const date = new Date(parsed * 1000);
    return Number.isNaN(date.getTime()) ? undefined : date.toISOString().slice(0, 10);
  };
  const readPackage = (item) => isRecord(item.package) ? item.package : item;
  const readRouteList = (item) => readArray(readPackage(item).routelist);
  const routeLegMatches = (route, dataKey, timeKey, origin, destination, date) => {
    const leg = isRecord(route[dataKey]) ? route[dataKey] : undefined;
    return leg !== undefined &&
      readCode(leg.flyFrom) === origin &&
      readCode(leg.flyTo) === destination &&
      formatEpochDate(route[timeKey]) === date;
  };
  const routeLegDateMatches = (route, dataKey, timeKey, date) => {
    const leg = isRecord(route[dataKey]) ? route[dataKey] : undefined;
    return leg !== undefined && formatEpochDate(route[timeKey]) === date;
  };
  const itemMatchesSearch = (item) => {
    const routes = readRouteList(item);
    const outboundRoute = routes[0];
    if (outboundRoute === undefined) return false;
    if (!routeLegMatches(outboundRoute, "tripdata", "dTime", flightMeta.origin, flightMeta.destination, flightMeta.outboundDate)) return false;
    if (flightMeta.inboundDate === undefined) return true;
    return routeLegMatches(outboundRoute, "backdata", "drTime", flightMeta.destination, flightMeta.origin, flightMeta.inboundDate) ||
      routes.some((route) => routeLegMatches(route, "tripdata", "dTime", flightMeta.destination, flightMeta.origin, flightMeta.inboundDate));
  };
  const itemMatchesDates = (item) => {
    const routes = readRouteList(item);
    const outboundRoute = routes[0];
    if (outboundRoute === undefined) return false;
    if (!routeLegDateMatches(outboundRoute, "tripdata", "dTime", flightMeta.outboundDate)) return false;
    if (flightMeta.inboundDate === undefined) return true;
    return routeLegDateMatches(outboundRoute, "backdata", "drTime", flightMeta.inboundDate) ||
      routes.some((route) => routeLegDateMatches(route, "tripdata", "dTime", flightMeta.inboundDate));
  };
  const readBestOffer = (item) => {
    const offerHash = isRecord(item.offerhash) ? item.offerhash : undefined;
    const bestKey = readString(item.bestproviderkey);
    if (offerHash !== undefined && bestKey !== undefined && isRecord(offerHash[bestKey])) return offerHash[bestKey];
    if (offerHash !== undefined) {
      const firstOffer = Object.values(offerHash).find(isRecord);
      if (firstOffer !== undefined) return firstOffer;
    }
    const packageOfferHash = isRecord(readPackage(item).offerhash) ? readPackage(item).offerhash : undefined;
    if (packageOfferHash !== undefined && bestKey !== undefined && isRecord(packageOfferHash[bestKey])) return packageOfferHash[bestKey];
    return undefined;
  };
  const readUrlCandidate = (value) => {
    if (Array.isArray(value)) return value.map(readString).find(Boolean);
    return readString(value);
  };
  const formatDuration = (minutes) => {
    const parsed = readNumber(minutes);
    if (parsed === undefined) return undefined;
    const totalMinutes = Math.round(parsed);
    const hours = Math.floor(totalMinutes / 60);
    const remainingMinutes = totalMinutes % 60;
    if (hours <= 0) return remainingMinutes + " min";
    return remainingMinutes === 0 ? hours + " t" : hours + " t " + remainingMinutes + " min";
  };
  const collectCarriers = (route) => {
    const carriers = new Set();
    for (const dataKey of ["tripdata", "backdata"]) {
      const leg = isRecord(route[dataKey]) ? route[dataKey] : undefined;
      for (const carrier of (readString(leg && leg.airlines) || "").split(",")) {
        const trimmed = carrier.trim();
        if (trimmed.length > 0) carriers.add(trimmed);
      }
    }
    return [...carriers];
  };
  const formatStops = (route) => {
    const stops = ["tripdata", "backdata"].flatMap((dataKey) => {
      const leg = isRecord(route[dataKey]) ? route[dataKey] : undefined;
      return Array.isArray(leg && leg.spec) ? [Math.max(0, leg.spec.length - 1)] : [];
    });
    if (stops.length === 0) return undefined;
    return stops.every((stopCount) => stopCount === 0)
      ? "direkte"
      : stops.map((stopCount) => stopCount === 0 ? "direkte" : stopCount + " stopp").join(" / ");
  };
  const formatSummary = (item) => {
    const packageRecord = readPackage(item);
    const outboundRoute = readRouteList(item)[0];
    const parts = [
      outboundRoute !== undefined ? collectCarriers(outboundRoute).join("/") : undefined,
      outboundRoute !== undefined ? formatStops(outboundRoute) : undefined,
      formatDuration(packageRecord.duration !== undefined ? packageRecord.duration : item.duration),
    ].filter((part) => typeof part === "string" && part.length > 0);
    return parts.length > 0 ? parts.join(", ") : "PanFlights synlig treffliste";
  };
  const readCandidates = () => {
    const state = window.ResultsBaseObj;
    if (!isRecord(state)) return [];
    const rawRows = readArray(state.useflighttab).length > 0 ? readArray(state.useflighttab) : readArray(state.flighttab);
    const searchableRows = rawRows.filter((item) => !item.invalid && item.quality !== 0);
    const routeRows = searchableRows.filter(itemMatchesSearch);
    const dateRows = routeRows.length > 0 ? routeRows : searchableRows.filter(itemMatchesDates);
    return dateRows.slice(0, 60).flatMap((item, sourceRank) => {
      if (item.filtered || item.invalid || item.quality === 0) return [];
      const packageRecord = readPackage(item);
      const bestOffer = readBestOffer(item);
      const amount = readPositiveNumber(item.price_pp) ??
        readPositiveNumber(item.price) ??
        readPositiveNumber(packageRecord.price) ??
        readPositiveNumber(bestOffer && bestOffer.price);
      if (amount === undefined) return [];
      const shopName = readString(item.provider) ??
        readString(bestOffer && bestOffer.provider) ??
        readString(bestOffer && bestOffer.name) ??
        readString(packageRecord.provider) ??
        "PanFlights";
      return [{
        shopName,
        amount,
        sortAmount: readPositiveNumber(item.sortprice) ?? amount,
        productUrl: readUrlCandidate(bestOffer && bestOffer.deep_link) ??
          readUrlCandidate(item.deep_link) ??
          readUrlCandidate(packageRecord.deep_link) ??
          location.href,
        platform: formatSummary(item),
        durationMinutes: readNumber(packageRecord.duration !== undefined ? packageRecord.duration : item.duration),
        qualityScore: readNumber(item.quality !== undefined ? item.quality : packageRecord.quality),
        routeFingerprint: readString(packageRecord.routefingerprint) ?? readString(item.routefingerprint),
        sourceRank,
      }];
    });
  };
  try {
    window.postMessage({ type: messageType, requestId, candidates: readCandidates() }, "*");
  } catch {
    window.postMessage({ type: messageType, requestId, candidates: [] }, "*");
  }
})();`;
}

function extractCurrentPanFlightsPageOfferCandidates(
  flightMeta: FlightSearchMeta,
  resultUrl: string,
): PanFlightsOfferCandidate[] {
  if (!isCurrentPanFlightsSearchPageForMeta(flightMeta)) return [];

  const packageElements = [
    ...document.querySelectorAll<HTMLElement>(".packagewrap"),
  ].filter(isPanFlightsVisiblePackageElement);

  return packageElements.flatMap((element, sourceRank) => {
    const offerElement = element.querySelector<HTMLElement>(".offer") ?? element;
    if (offerElement === null) return [];

    // Radene viser pris per passasjer; API-et og de andre kildene oppgir totalen.
    const passengerAmount = readPanFlightsVisibleOfferAmount(offerElement);
    if (passengerAmount === undefined) return [];
    const amount = passengerAmount * (flightMeta.adults + flightMeta.children + flightMeta.infants);

    const providerText = cleanPanFlightsVisibleText(
      offerElement.querySelector<HTMLElement>(".service, .provider, .providername")?.innerText,
    );
    const linkElement = offerElement.querySelector<HTMLAnchorElement | HTMLElement>(".exitbutton, a[href]");
    const productUrl = readPanFlightsVisibleOfferUrl(linkElement, resultUrl);
    const platform = formatPanFlightsVisibleTripSummary(element);

    return [{
      shopName: providerText ?? "PanFlights",
      price: formatNokFlightPrice(amount),
      amount,
      sortAmount: amount,
      currency: "NOK",
      productUrl,
      sourceRank,
      sourceSortOrder: "quality" as const,
      sourceVersion: 0,
      ...(platform !== undefined ? { platform } : {}),
    }];
  });
}

function isPanFlightsVisiblePackageElement(element: HTMLElement): boolean {
  if (!element.isConnected) return false;
  if (element.closest("template, #package_templ, #offer_templ, #offerlink_templ, #domtemplates") !== null) return false;
  const text = cleanPanFlightsVisibleText(element.innerText);
  if (text === undefined) return false;
  if (readPanFlightsVisibleOfferAmount(element) === undefined) return false;
  return element.getClientRects().length > 0 || isVisibleElement(element);
}

function readPanFlightsVisibleOfferAmount(element: HTMLElement): number | undefined {
  const priceElementText = [
    ...element.querySelectorAll<HTMLElement>(".offer .price, .price"),
  ].map((priceElement) => priceElement.innerText).find((text) => readNokAmountFromText(text) !== undefined);
  const priceElementAmount = readNokAmountFromText(priceElementText);
  if (priceElementAmount !== undefined) return priceElementAmount;

  return readNokAmountFromPriceLikeText(element.innerText);
}

function isCurrentPanFlightsSearchPageForMeta(flightMeta: FlightSearchMeta): boolean {
  const parsedUrl = parseUrl(window.location.href);
  if (parsedUrl === undefined || !isPanFlightsSearchPage(parsedUrl)) return false;

  // flightMeta har også filtrene fra skjemaet, så samme filtre må med i sammenligningen.
  const currentMeta = extractPanFlightsFlightSearchMeta(parsedUrl);
  return currentMeta !== undefined &&
    buildFlightSearchMetaKey(withVisibleFlightSearchFilters(currentMeta)) === buildFlightSearchMetaKey(flightMeta);
}

function readCurrentPanFlightsVisiblePriceKey(flightMeta: FlightSearchMeta): string {
  return extractCurrentPanFlightsPageOfferCandidates(flightMeta, window.location.href)
    .slice(0, 5)
    .map((candidate) => `${Math.round(candidate.amount)}:${candidate.shopName}:${candidate.platform ?? ""}`)
    .join(";");
}

function readPanFlightsVisibleOfferUrl(element: HTMLElement | null, fallbackUrl: string): string {
  if (element === null) return fallbackUrl;
  const href = element instanceof HTMLAnchorElement
    ? element.href
    : element.getAttribute("data-href") ?? element.getAttribute("href");
  return href === null ? fallbackUrl : parseUrlWithBase(href, fallbackUrl)?.toString() ?? fallbackUrl;
}

function formatPanFlightsVisibleTripSummary(packageElement: HTMLElement): string | undefined {
  const companies = uniqueStrings(
    [...packageElement.querySelectorAll<HTMLElement>(".flight .company")]
      .map((element) => cleanPanFlightsVisibleText(element.innerText))
      .filter((value): value is string => value !== undefined),
  );
  const durations = uniqueStrings(
    [...packageElement.querySelectorAll<HTMLElement>(".flight .duration")]
      .map((element) => cleanPanFlightsVisibleText(element.innerText))
      .filter((value): value is string => value !== undefined),
  );
  const parts = [
    companies.length > 0 ? companies.join("/") : undefined,
    durations.length > 0 ? durations.join(" / ") : undefined,
  ].filter((part): part is string => part !== undefined);
  return parts.length > 0 ? parts.join(", ") : "synlig treffliste";
}

function cleanPanFlightsVisibleText(value: string | undefined): string | undefined {
  const cleaned = value?.replace(/\u00a0/g, " ").replace(/\s+/g, " ").trim();
  return cleaned === undefined || cleaned.length === 0 ? undefined : cleaned;
}

function readNokAmountFromText(value: string | undefined): number | undefined {
  const cleaned = cleanPanFlightsVisibleText(value);
  if (cleaned === undefined) return undefined;

  const match = cleaned.match(/\b(\d[\d\s.]*)\s*(?:kr|nok|,-)?\b/i);
  if (match === null || match[1] === undefined) return undefined;
  const amount = Number.parseInt(match[1].replace(/[^\d]/g, ""), 10);
  return Number.isFinite(amount) && amount > 0 ? amount : undefined;
}

function readNokAmountFromPriceLikeText(value: string | undefined): number | undefined {
  const cleaned = cleanPanFlightsVisibleText(value);
  if (cleaned === undefined) return undefined;

  const match = cleaned.match(/\b(\d[\d\s.]*)\s*(?:kr|nok|,-)\b/i);
  if (match === null || match[1] === undefined) return undefined;
  const amount = Number.parseInt(match[1].replace(/[^\d]/g, ""), 10);
  return Number.isFinite(amount) && amount > 0 ? amount : undefined;
}

function mergePanFlightsVisibleCandidates(
  visibleCandidates: PanFlightsOfferCandidate[],
  apiCandidates: PanFlightsOfferCandidate[],
): PanFlightsOfferCandidate[] {
  const visibleKeys = new Set(visibleCandidates.map(buildPanFlightsCandidateLooseKey));
  const rankedApiCandidates = rankPanFlightsOfferCandidates(apiCandidates);
  return [
    ...visibleCandidates,
    ...rankedApiCandidates.filter((candidate) => !visibleKeys.has(buildPanFlightsCandidateLooseKey(candidate))),
  ];
}

function buildPanFlightsCandidateLooseKey(candidate: PanFlightsOfferCandidate): string {
  return [
    candidate.shopName.toLowerCase(),
    Math.round(candidate.amount),
    candidate.platform?.toLowerCase() ?? "",
  ].join("|");
}

async function fetchPanFlightsFlightSearchResult(
  flightMeta: FlightSearchMeta,
  variant: PanFlightsSearchVariant,
  dateFlex?: FlightDateFlex,
  places?: { origin: string; destination: string },
): Promise<{ resultData: Record<string, unknown>; variant: PanFlightsSearchVariant } | undefined> {
  const body = new URLSearchParams({
    data: JSON.stringify(buildPanFlightsFlightSearchPayload(
      flightMeta,
      variant,
      variant.searchId,
      dateFlex,
      places,
    )),
  }).toString();

  for (const endpoint of PANFLIGHTS_FLIGHT_SEARCH_ENDPOINTS) {
    const value = await userscriptJsonRequest(endpoint, {
      method: "POST",
      headers: {
        Accept: "application/json",
        "Content-Type": "application/x-www-form-urlencoded; charset=UTF-8",
      },
      body,
      credentials: "omit",
    });
    // Et gyldig svar uten reiser er «ingen treff», ikke en feil; da prøves ikke neste endepunkt.
    if (isRecord(value) && Array.isArray(value.flighttab)) {
      return { resultData: value, variant };
    }
  }

  return undefined;
}

function buildPanFlightsFlightSearchPayload(
  flightMeta: FlightSearchMeta,
  variant: PanFlightsSearchVariant,
  searchId: number,
  dateFlex?: FlightDateFlex,
  places?: { origin: string; destination: string },
): Record<string, unknown> {
  // dff*/dft* og dtf*/dtt* er fra/til-dato for utreise og hjemreise.
  const outboundFrom = splitIsoDateParts(shiftFlightDateNotBeforeToday(flightMeta.outboundDate, -(dateFlex?.outboundBefore ?? 0)));
  const outboundTo = splitIsoDateParts(shiftFlightDateNotBeforeToday(flightMeta.outboundDate, dateFlex?.outboundAfter ?? 0));
  const inboundFrom = flightMeta.inboundDate !== undefined
    ? splitIsoDateParts(shiftFlightDateNotBeforeToday(flightMeta.inboundDate, -(dateFlex?.inboundBefore ?? 0)))
    : undefined;
  const inboundTo = flightMeta.inboundDate !== undefined
    ? splitIsoDateParts(shiftFlightDateNotBeforeToday(flightMeta.inboundDate, dateFlex?.inboundAfter ?? 0))
    : undefined;
  const leg: Record<string, string> = {
    dffd: outboundFrom.day,
    dftd: outboundTo.day,
    dffm: outboundFrom.month,
    dftm: outboundTo.month,
    dffy: outboundFrom.year,
    dfty: outboundTo.year,
    fromlocsid: places?.origin ?? flightMeta.origin,
    fromlocrad: "0",
    fromloclat: "0",
    fromloclng: "0",
    tolocsid: places?.destination ?? flightMeta.destination,
    tolocrad: "0",
    toloclat: "0",
    toloclng: "0",
    somin: "0",
    somax: "96",
  };

  if (inboundFrom !== undefined && inboundTo !== undefined) {
    leg.dtfd = inboundFrom.day;
    leg.dttd = inboundTo.day;
    leg.dtfm = inboundFrom.month;
    leg.dttm = inboundTo.month;
    leg.dtfy = inboundFrom.year;
    leg.dtty = inboundTo.year;
  }

  return {
    getmode: "searchflights",
    timefilters: inboundFrom !== undefined ? [0, 24, 0, 24, 0, 24, 0, 24] : [0, 24, 0, 24],
    typeFlight: inboundFrom !== undefined ? "round" : "oneway",
    sortorder: variant.sortOrder,
    sortradio: variant.sortRadio,
    mode: "findroute",
    submode: "",
    locale: "nb",
    market: "no",
    hitslimit: PANFLIGHTS_FLIGHT_HITS_LIMIT,
    calupdate: 0,
    cc: "0",
    oneforcity: "0",
    oneperdate: "0",
    currency: "NOK",
    adults: String(flightMeta.adults),
    children: String(flightMeta.children),
    infants: String(flightMeta.infants),
    class: buildPanFlightsCabinClass(flightMeta),
    carryons: flightMeta.includeCabinBag === true ? 1 : 0,
    checkedluggages: readFlightCheckedBagCount(flightMeta),
    airlines: "",
    airports: "",
    endairports: "",
    stopovers: "",
    // Tur/retur med maxstops under variantens grense gir tomt svar (verifisert 2026-11-02);
    // stopp filtreres uansett per etappe i svaret.
    maxstops: flightMeta.maxStops !== undefined && inboundFrom === undefined
      ? Math.min(variant.maxStops, flightMeta.maxStops)
      : variant.maxStops,
    useragent: navigator.userAgent,
    devicetype: "PC",
    bundle: JSON.stringify({ addc: "1" }),
    minprice: 0,
    maxprice: 999999999999,
    leglist: [leg],
    searchid: searchId,
    // PanFlights svarer HTTP 500 på 127.0.0.1 og uten feltet, men godtar tom verdi (verifisert 2026-11-02).
    user_ip: "",
    version: variant.version,
  };
}

// Flyplassene som godtas i hver ende; et bysøk (SHA) gir byens flyplasser (PVG, SHA).
type PanFlightsSearchAirports = { origin: ReadonlySet<string>; destination: ReadonlySet<string> };

function extractPanFlightsOfferCandidates(
  resultData: Record<string, unknown>,
  variant: PanFlightsSearchVariant,
  flightMeta: FlightSearchMeta,
  resultUrl: string,
  airports: PanFlightsSearchAirports,
  dateFlex?: FlightDateFlex,
): PanFlightsOfferCandidate[] {
  const currency = readStringValue(resultData.currency) ?? "NOK";
  const candidates: PanFlightsOfferCandidate[] = [];

  for (const [sourceRank, item] of readRecordArray(resultData.flighttab).entries()) {
    const matchedDates = matchPanFlightsFlightSearchDates(item, flightMeta, dateFlex, airports);
    if (matchedDates === undefined) continue;
    // API-ets maxstops-felt holder ikke alltid; kontroller stopp per etappe som for de andre kildene.
    if (exceedsFlightMaxStops(flightMeta, readPanFlightsLegStopCounts(item))) continue;
    if (exceedsFlightMaxDuration(flightMeta, readPanFlightsLegDurationsMinutes(item, flightMeta.inboundDate !== undefined))) continue;

    const packageRecord = readPanFlightsPackageRecord(item);
    const provider = readPanFlightsBestProvider(resultData, item);
    const baseAmount = readPositiveNumberValue(item.price_pp) ??
      readPositiveNumberValue(item.price) ??
      readPositiveNumberValue(packageRecord?.price) ??
      readPositiveNumberValue(provider?.price);
    const baggageFee = readPanFlightsBaggageFee(provider?.baggage ?? packageRecord?.baggage, flightMeta);
    if (baseAmount === undefined || baggageFee === undefined) continue;
    const amount = baseAmount + baggageFee;

    const deepLink = provider?.deep_link ?? packageRecord?.deep_link;
    const productUrl = readPanFlightsProductUrl(deepLink, resultUrl);
    const shopName = readStringValue(item.provider) ??
      readStringValue(provider?.provider) ??
      readStringValue(packageRecord?.provider) ??
      readPanFlightsProviderNameFromUrl(deepLink) ??
      readStringValue(resultData.provider) ??
      "PanFlights";
    const legMinutes = readPanFlightsLegMinutes(item, flightMeta.inboundDate !== undefined);
    const durationMinutes = sumFlightLegMinutes(legMinutes) ??
      (flightMeta.inboundDate === undefined ? readNumberValue(packageRecord?.duration) ?? readNumberValue(item.duration) : undefined);
    const legStopCounts = readPanFlightsLegStopCounts(item);
    const durationText = formatFlightLegDurationsWithStopsText(legMinutes.map((minutes, index) => {
      const stopCount = legStopCounts[index];
      return { durationMinutes: minutes, ...(stopCount !== undefined ? { stopCount } : {}) };
    }));
    const flightLegs = readPanFlightsFlightLegs(item, legMinutes, legStopCounts);
    const qualityScore = readNumberValue(item.quality) ?? readNumberValue(packageRecord?.quality);
    const routeFingerprint = readStringValue(packageRecord?.routefingerprint) ??
      readStringValue(item.routefingerprint);
    const platform = formatPanFlightsTripSummary(item);

    candidates.push({
      shopName,
      price: formatNokFlightPrice(amount),
      amount,
      sortAmount: amount,
      currency,
      productUrl,
      sourceRank,
      sourceSortOrder: variant.sortOrder,
      sourceVersion: variant.version,
      ...matchedDates,
      ...(durationMinutes !== undefined ? { durationMinutes } : {}),
      ...(durationText !== undefined ? { durationText } : {}),
      ...(flightLegs !== undefined ? { flightLegs } : {}),
      ...(qualityScore !== undefined ? { qualityScore } : {}),
      ...(routeFingerprint !== undefined ? { routeFingerprint } : {}),
      ...(platform !== undefined ? { platform } : {}),
    });
  }

  return candidates;
}

function dedupePanFlightsOfferCandidates(candidates: PanFlightsOfferCandidate[]): PanFlightsOfferCandidate[] {
  const uniqueCandidatesByKey = new Map<string, PanFlightsOfferCandidate>();
  for (const candidate of candidates) {
    const key = [
      candidate.shopName,
      Math.round(candidate.amount),
      candidate.platform ?? "",
      candidate.outboundDate ?? "",
      candidate.inboundDate ?? "",
    ].join("|");
    const existingCandidate = uniqueCandidatesByKey.get(key);
    if (
      existingCandidate === undefined ||
      comparePanFlightsCandidateSourcePriority(candidate, existingCandidate) < 0
    ) {
      uniqueCandidatesByKey.set(key, candidate);
    }
  }
  return [...uniqueCandidatesByKey.values()];
}

function comparePanFlightsCandidateSourcePriority(
  left: PanFlightsOfferCandidate,
  right: PanFlightsOfferCandidate,
): number {
  const sourcePriorityDiff = getPanFlightsCandidateSourcePriority(left) -
    getPanFlightsCandidateSourcePriority(right);
  if (sourcePriorityDiff !== 0) return sourcePriorityDiff;

  const qualityDiff = (left.qualityScore ?? Number.MAX_SAFE_INTEGER) -
    (right.qualityScore ?? Number.MAX_SAFE_INTEGER);
  if (qualityDiff !== 0) return qualityDiff;

  const sourceRankDiff = left.sourceRank - right.sourceRank;
  if (sourceRankDiff !== 0) return sourceRankDiff;

  return (left.durationMinutes ?? Number.MAX_SAFE_INTEGER) -
    (right.durationMinutes ?? Number.MAX_SAFE_INTEGER);
}

function getPanFlightsCandidateSourcePriority(candidate: PanFlightsOfferCandidate): number {
  if (candidate.sourceSortOrder === "quality" && candidate.sourceVersion === 0) return 0;
  if (candidate.sourceSortOrder === "quality") return 1;
  if (candidate.sourceSortOrder === "price" && candidate.sourceVersion !== 0) return 2;
  if (candidate.sourceSortOrder === "price") return 3;
  if (candidate.sourceSortOrder === "duration") return 4;
  return 5;
}

function rankPanFlightsOfferCandidates(candidates: PanFlightsOfferCandidate[]): PanFlightsOfferCandidate[] {
  const panFlightsBestRouteCandidates = sortPanFlightsQualityCandidates(candidates.filter((candidate) => {
    return candidate.sourceSortOrder === "quality" &&
      candidate.qualityScore !== undefined;
  }));
  const bestRouteCandidate = panFlightsBestRouteCandidates[0];
  if (bestRouteCandidate !== undefined) {
    const sameRouteCandidates = sortPanFlightsSameRouteCandidates(
      bestRouteCandidate.routeFingerprint === undefined
        ? [bestRouteCandidate]
        : candidates.filter((candidate) => candidate.routeFingerprint === bestRouteCandidate.routeFingerprint),
    );
    const sameRouteCandidateSet = new Set(sameRouteCandidates);
    const bestRouteCandidateSet = new Set(panFlightsBestRouteCandidates);
    const otherCandidates = candidates.filter((candidate) => {
      return !sameRouteCandidateSet.has(candidate) && !bestRouteCandidateSet.has(candidate);
    });
    return [
      ...sameRouteCandidates,
      ...panFlightsBestRouteCandidates.filter((candidate) => !sameRouteCandidateSet.has(candidate)),
      ...sortPanFlightsQualityCandidates(otherCandidates.filter((candidate) => candidate.qualityScore !== undefined)),
      ...rankPanFlightsPriceCandidates(otherCandidates.filter((candidate) => candidate.qualityScore === undefined)),
    ];
  }

  return rankPanFlightsPriceCandidates(candidates);
}

function sortPanFlightsQualityCandidates(candidates: PanFlightsOfferCandidate[]): PanFlightsOfferCandidate[] {
  return [...candidates].sort((left, right) => {
    const qualityDiff = (left.qualityScore ?? Number.MAX_SAFE_INTEGER) -
      (right.qualityScore ?? Number.MAX_SAFE_INTEGER);
    if (qualityDiff !== 0) return qualityDiff;

    const amountDiff = (left.sortAmount ?? left.amount) - (right.sortAmount ?? right.amount);
    if (amountDiff !== 0) return amountDiff;

    const durationDiff = (left.durationMinutes ?? Number.MAX_SAFE_INTEGER) -
      (right.durationMinutes ?? Number.MAX_SAFE_INTEGER);
    if (durationDiff !== 0) return durationDiff;

    return left.sourceRank - right.sourceRank;
  });
}

function sortPanFlightsSameRouteCandidates(candidates: PanFlightsOfferCandidate[]): PanFlightsOfferCandidate[] {
  return [...candidates].sort((left, right) => {
    const amountDiff = (left.sortAmount ?? left.amount) - (right.sortAmount ?? right.amount);
    if (amountDiff !== 0) return amountDiff;

    const qualityDiff = (left.qualityScore ?? Number.MAX_SAFE_INTEGER) -
      (right.qualityScore ?? Number.MAX_SAFE_INTEGER);
    if (qualityDiff !== 0) return qualityDiff;

    const durationDiff = (left.durationMinutes ?? Number.MAX_SAFE_INTEGER) -
      (right.durationMinutes ?? Number.MAX_SAFE_INTEGER);
    if (durationDiff !== 0) return durationDiff;

    return left.sourceRank - right.sourceRank;
  });
}

function rankPanFlightsPriceCandidates(candidates: PanFlightsOfferCandidate[]): PanFlightsOfferCandidate[] {
  const shortestDuration = candidates.reduce<number | undefined>((shortest, candidate) => {
    if (candidate.durationMinutes === undefined) return shortest;
    return shortest === undefined ? candidate.durationMinutes : Math.min(shortest, candidate.durationMinutes);
  }, undefined);
  const maxReasonableDuration = calculateMaxReasonableFlightDuration(shortestDuration);

  return [...candidates].sort((left, right) => {
    const leftReasonable = isReasonablePanFlightsDuration(left, maxReasonableDuration);
    const rightReasonable = isReasonablePanFlightsDuration(right, maxReasonableDuration);
    if (leftReasonable !== rightReasonable) return leftReasonable ? -1 : 1;

    const amountDiff = (left.sortAmount ?? left.amount) - (right.sortAmount ?? right.amount);
    if (amountDiff !== 0) return amountDiff;

    return (left.durationMinutes ?? Number.MAX_SAFE_INTEGER) - (right.durationMinutes ?? Number.MAX_SAFE_INTEGER);
  });
}

function calculateMaxReasonableFlightDuration(shortestDuration: number | undefined): number | undefined {
  if (shortestDuration === undefined) return undefined;
  const adaptiveBuffer = Math.max(
    PANFLIGHTS_REASONABLE_DURATION_BUFFER_MINUTES,
    Math.min(shortestDuration, 24 * 60),
  );
  return shortestDuration + adaptiveBuffer;
}

function prioritizeProviderDiversePanFlightsAlternatives(
  candidates: PanFlightsOfferCandidate[],
): PanFlightsOfferCandidate[] {
  const best = candidates[0];
  if (best === undefined) return candidates;

  const bestShopName = best.shopName.toLowerCase();
  const providerBestCandidates = new Map<string, PanFlightsOfferCandidate>();
  for (const candidate of candidates.slice(1)) {
    const shopName = candidate.shopName.toLowerCase();
    if (shopName === bestShopName || providerBestCandidates.has(shopName)) continue;
    providerBestCandidates.set(shopName, candidate);
  }

  const promotedCandidates = [...providerBestCandidates.values()];
  const promotedCandidateSet = new Set(promotedCandidates);
  return [
    best,
    ...promotedCandidates,
    ...candidates.slice(1).filter((candidate) => !promotedCandidateSet.has(candidate)),
  ];
}

function isReasonablePanFlightsDuration(
  candidate: PanFlightsOfferCandidate,
  maxReasonableDuration: number | undefined,
): boolean {
  if (maxReasonableDuration === undefined || candidate.durationMinutes === undefined) return true;
  return candidate.durationMinutes <= maxReasonableDuration;
}

function readPanFlightsBestProvider(
  resultData: Record<string, unknown>,
  item: Record<string, unknown>,
): Record<string, unknown> | undefined {
  const packageRecord = readPanFlightsPackageRecord(item);
  const providerCandidates = readRecordArray(packageRecord?.providerlist);
  const prefingerprint = readStringValue(packageRecord?.prefingerprint);
  const retparams = isRecord(resultData.retparams) ? resultData.retparams : undefined;
  const providersByFingerprint = isRecord(retparams?.providers) ? retparams.providers : undefined;
  if (prefingerprint !== undefined) {
    providerCandidates.push(...readRecordArray(providersByFingerprint?.[prefingerprint]));
  }

  return providerCandidates
    .filter((provider) => readPositiveNumberValue(provider.price) !== undefined)
    .sort((left, right) => {
      return (readPositiveNumberValue(left.price) ?? Number.MAX_SAFE_INTEGER) -
        (readPositiveNumberValue(right.price) ?? Number.MAX_SAFE_INTEGER);
    })[0];
}

function readPanFlightsProviderNameFromUrl(value: unknown): string | undefined {
  const url = readStringValue(value);
  if (url === undefined) return undefined;
  const hostname = parseUrlWithBase(url, "https://panflights.com/")?.hostname.toLowerCase().replace(/^www\./, "");
  if (hostname === undefined) return undefined;

  if (hostname.includes("flightnetwork")) return "Flightnetwork";
  if (hostname.includes("gotogate")) return "Gotogate";
  if (hostname.includes("mytrip")) return "Mytrip";
  if (hostname.includes("kiwi.com")) return "Kiwi.com";
  if (hostname.includes("travellink")) return "Travellink";
  if (hostname.includes("trip.com")) return "Trip.com";

  const providerLabel = toUnicodeHostname(hostname)
    .split(".")
    .find((part) => part.length > 2 && !["com", "co", "no", "se", "dk", "net"].includes(part));
  return providerLabel === undefined
    ? undefined
    : providerLabel.charAt(0).toUpperCase() + providerLabel.slice(1);
}

function readPanFlightsProductUrl(value: unknown, fallbackUrl: string): string {
  const url = readStringValue(value);
  if (url === undefined) return fallbackUrl;
  return parseUrlWithBase(url, "https://panflights.com/")?.toString() ?? fallbackUrl;
}

function formatPanFlightsTripSummary(item: Record<string, unknown>): string | undefined {
  const packageRecord = readPanFlightsPackageRecord(item);
  const outboundRoute = readRecordArray(packageRecord?.routelist)[0];
  const parts = [
    outboundRoute !== undefined ? collectPanFlightsCarrierNames(outboundRoute).join("/") : undefined,
    outboundRoute !== undefined ? formatPanFlightsStops(outboundRoute) : undefined,
    formatPanFlightsDuration(readNumberValue(packageRecord?.duration) ?? readNumberValue(item.duration)),
  ].filter((part): part is string => part !== undefined && part.length > 0);
  return parts.length > 0 ? parts.join(", ") : undefined;
}

function collectPanFlightsCarrierNames(route: Record<string, unknown>): string[] {
  const carriers = new Set<string>();
  for (const dataKey of ["tripdata", "backdata"] as const) {
    const legData = isRecord(route[dataKey]) ? route[dataKey] : undefined;
    for (const carrier of (readStringValue(legData?.airlines) ?? "").split(",")) {
      const trimmed = carrier.trim();
      if (trimmed.length > 0) carriers.add(trimmed);
    }
  }
  return [...carriers];
}

function formatPanFlightsStops(route: Record<string, unknown>): string | undefined {
  const stops = (["tripdata", "backdata"] as const)
    .map((dataKey) => readPanFlightsRouteLegStopCount(route, dataKey))
    .filter((stopCount): stopCount is number => stopCount !== undefined);

  if (stops.length === 0) return undefined;
  if (stops.every((stopCount) => stopCount === 0)) return "direkte";
  return stops.map((stopCount) => stopCount === 0 ? "direkte" : `${stopCount} stopp`).join(" / ");
}

function formatPanFlightsDuration(minutes: number | undefined): string | undefined {
  if (minutes === undefined) return undefined;
  const totalMinutes = Math.round(minutes);
  const hours = Math.floor(totalMinutes / 60);
  const remainingMinutes = totalMinutes % 60;
  if (hours <= 0) return `${remainingMinutes} min`;
  return remainingMinutes === 0 ? `${hours} t` : `${hours} t ${remainingMinutes} min`;
}

function isGoogleFlightsSearchPage(parsedUrl: URL): boolean {
  const hostname = parsedUrl.hostname.replace(/^www\./, "").toLowerCase();
  return (hostname === "google.com" || hostname.startsWith("google.") || hostname.endsWith(".google.com")) &&
    /^\/travel\/flights/i.test(parsedUrl.pathname);
}

const kiwiCityCodes = new Map<string, string | undefined>();

async function fetchKiwiPlaces(term: string, placeType: KiwiPlaceType): Promise<KiwiPlace[]> {
  return readKiwiPlaces(await userscriptJsonRequest(buildKiwiPlacesUrl(term, placeType), {
    headers: { Accept: "application/json" }, credentials: "omit", timeoutMs: KIWI_REQUEST_TIMEOUT_MS,
  }), placeType);
}

async function findKiwiPlaceSlug(code: string): Promise<string | undefined> {
  // Byen først: FINN og de andre kildene søker hele området, og SHA alene ville bare vært Hongqiao.
  const city = (await fetchKiwiPlaces(code, "CITY")).find((place) => place.code === code);
  return city?.slug ?? (await fetchKiwiPlaces(code, "AIRPORT")).find((place) => place.code === code)?.slug;
}

// Lenker fra panelet har IATA-koder i stien, som Kiwi selv ikke forstår.
function installKiwiLinkPlaces(): void {
  const parsedUrl = parseUrl(window.location.href);
  const path = parsedUrl !== undefined ? readKiwiSearchPath(parsedUrl) : undefined;
  if (parsedUrl === undefined || path === undefined || !/^[A-Z]{3}$/.test(path.origin) || !/^[A-Z]{3}$/.test(path.destination)) return;
  void Promise.all([findKiwiPlaceSlug(path.origin), findKiwiPlaceSlug(path.destination)])
    .then(([origin, destination]) => {
      if (origin === undefined || destination === undefined) throw new Error(`Fant ikke ${path.origin}/${path.destination}`);
      parsedUrl.pathname = parsedUrl.pathname.replace(`/${path.origin}/${path.destination}/`, `/${origin}/${destination}/`);
      window.location.replace(parsedUrl.toString());
    })
    .catch((error: unknown) => console.warn("[Cashback Norge] Kunne ikke åpne Kiwi-søket:", error));
}

// Byer har ingen kode i sidetittelen, så de slås opp én gang; panelet oppdateres når svaret kommer.
function readKiwiCityCode(slug: string): string | undefined {
  if (kiwiCityCodes.has(slug)) return kiwiCityCodes.get(slug);
  kiwiCityCodes.set(slug, undefined);
  const parts = slug.split("-");
  // Siste ord er landet («oslo-norge»); landnavn med flere ord prøves med kortere søkeord.
  const terms = [parts.slice(0, -1).join(" "), parts.slice(0, -2).join(" "), parts[0] ?? ""].filter((term) => term.length > 0);
  void (async () => {
    for (const term of new Set(terms)) {
      const code = (await fetchKiwiPlaces(term, "CITY")).find((place) => place.slug === slug)?.code;
      if (code === undefined) continue;
      kiwiCityCodes.set(slug, code);
      requestCurrentOffers();
      return;
    }
  })().catch(() => undefined);
  return undefined;
}

// Kiwi via GraphQL-API-et (se src/shared/kiwi-flight-search.ts). Kiwi melder hasMorePending
// mens flere leverandører svarer; da spørres det på nytt et par ganger før raden vises som
// et ufullstendig søk som modnes videre.
const KIWI_REQUEST_TIMEOUT_MS = 20_000;
const KIWI_PENDING_POLL_ATTEMPTS = 3;
const KIWI_PENDING_POLL_INTERVAL_MS = 2_000;
const KIWI_RESULT_CACHE_TTL_MS = 5 * 60 * 1000;
// Etter avvist eller feilet kall hviler Kiwi i ti minutter i stedet for å prøve ved hver oppdatering.
const KIWI_FAILURE_BACKOFF_MS = 10 * 60 * 1000;
let kiwiBackoffUntil = 0;
const kiwiPlaceIds = new Map<string, Promise<string | undefined>>();
const kiwiResultCache = new Map<string, { expiresAt: number; result: KiwiItinerariesResult }>();
type KiwiFlightOfferCandidate = PriceMatchAlternative & { productUrl: string; outboundDate: string; inboundDate?: string };

// Bysøk (og koder uten flyplassvalg) bruker Kiwis by; et eksplisitt flyplassvalg bruker flyplassen.
function fetchKiwiPlaceId(code: string, scope: FlightPlaceScope | undefined): Promise<string | undefined> {
  const normalizedCode = code.toUpperCase();
  if (scope === "airport") return Promise.resolve(buildKiwiAirportId(normalizedCode));
  const key = `${normalizedCode}:${scope ?? ""}`;
  const cached = kiwiPlaceIds.get(key);
  if (cached !== undefined) return cached;
  const promise = fetchKiwiPlaces(normalizedCode, "CITY")
    .then((cities) => cities.find((place) => place.code === normalizedCode)?.id ??
      (scope === "city" ? undefined : buildKiwiAirportId(normalizedCode)));
  kiwiPlaceIds.set(key, promise);
  void promise.then((id) => { if (id === undefined) kiwiPlaceIds.delete(key); }, () => kiwiPlaceIds.delete(key));
  return promise;
}

async function fetchKiwiItineraries(
  flightMeta: FlightSearchMeta,
  places: KiwiSearchPlaces,
  sortMode: FlightSortMode,
  airports: KiwiSearchAirports,
): Promise<KiwiItinerariesResult | undefined> {
  const request = buildKiwiItinerariesRequest(flightMeta, places, sortMode);
  const cacheKey = request.body;
  const cached = kiwiResultCache.get(cacheKey);
  if (cached !== undefined && cached.expiresAt > Date.now()) return cached.result;
  if (Date.now() < kiwiBackoffUntil) return undefined;
  let result: KiwiItinerariesResult | undefined;
  for (let attempt = 0; attempt < KIWI_PENDING_POLL_ATTEMPTS; attempt++) {
    if (attempt > 0) await sleep(KIWI_PENDING_POLL_INTERVAL_MS);
    const value = await userscriptJsonRequest(request.url, {
      method: "POST",
      headers: { Accept: "application/json", "Content-Type": "application/json" },
      body: request.body,
      credentials: "omit",
      timeoutMs: KIWI_REQUEST_TIMEOUT_MS,
    });
    if (value === undefined) {
      kiwiBackoffUntil = Date.now() + KIWI_FAILURE_BACKOFF_MS;
      console.warn(`[Cashback Norge] Kiwi svarte ikke på ${request.url} (${flightMeta.origin}-${flightMeta.destination}); prøver igjen om ${KIWI_FAILURE_BACKOFF_MS / 60000} min.`);
      return result;
    }
    result = readKiwiItineraries(value, flightMeta, airports);
    if (!result.hasMorePending) break;
  }
  if (result !== undefined && !result.hasMorePending) kiwiResultCache.set(cacheKey, { expiresAt: Date.now() + KIWI_RESULT_CACHE_TTL_MS, result });
  return result;
}

function toKiwiFlightOfferCandidate(itinerary: KiwiItinerary, productUrl: string): KiwiFlightOfferCandidate {
  return {
    shopName: "Kiwi.com",
    price: formatNokFlightPrice(itinerary.amount),
    amount: itinerary.amount,
    sortAmount: itinerary.amount,
    currency: "NOK",
    productUrl,
    outboundDate: itinerary.outboundDate,
    ...(itinerary.inboundDate !== undefined ? { inboundDate: itinerary.inboundDate } : {}),
    flightLegs: itinerary.legs,
    ...(formatFlightLegDurationsWithStopsText(itinerary.legs) !== undefined ? { durationText: formatFlightLegDurationsWithStopsText(itinerary.legs)! } : {}),
    ...(itinerary.durationMinutes !== undefined ? { durationMinutes: itinerary.durationMinutes } : {}),
  };
}

async function findKiwiFlightPriceMatchOffer(
  flightMeta: FlightSearchMeta,
  routeTitle: string,
  cardSearchDetails: string,
  fullSearchDetails: string,
  airportLookup: FlightAirportCodeLookup,
): Promise<PriceMatchOffer | undefined> {
  const { dateFlex } = flightMeta;
  const [origin, destination] = await Promise.all([
    fetchKiwiPlaceId(flightMeta.origin, flightMeta.originScope),
    fetchKiwiPlaceId(flightMeta.destination, flightMeta.destinationScope),
  ]);
  if (origin === undefined || destination === undefined) return undefined;
  const airports = {
    origin: collectEquivalentFlightAirportCodes(flightMeta.origin, airportLookup),
    destination: collectEquivalentFlightAirportCodes(flightMeta.destination, airportLookup),
  };
  // Med datovindu sorteres det på pris, som de andre kildene med datovindu.
  const sortMode: FlightSortMode = dateFlex !== undefined ? "cheapest" : "best";
  const result = await fetchKiwiItineraries(flightMeta, { origin, destination }, sortMode, airports);
  if (result === undefined) return undefined;
  const resultUrl = buildKiwiFlightSearchUrl(flightMeta, sortMode);
  const listed = result.itineraries.map((itinerary) => toKiwiFlightOfferCandidate(itinerary, resultUrl));
  const top = Object.fromEntries(Object.entries(result.top).map(([mode, itinerary]) => [mode, toKiwiFlightOfferCandidate(itinerary, buildKiwiFlightSearchUrl(flightMeta, mode as FlightSortMode))])) as Partial<Record<FlightSortMode, KiwiFlightOfferCandidate>>;

  if (dateFlex !== undefined) {
    const byDates = new Map<string, KiwiFlightOfferCandidate>();
    for (const candidate of [...(top.cheapest !== undefined ? [top.cheapest] : []), ...listed]) {
      const key = buildFlightDateCombinationKey(candidate);
      const previous = byDates.get(key);
      if (previous === undefined || candidate.amount < previous.amount) byDates.set(key, candidate);
    }
    const { dateFlex: _dateFlex, ...exactFlightMeta } = flightMeta;
    const totalCombinationCount = listFlightDateFlexCombinations(flightMeta, dateFlex).length;
    return buildFlightDateFlexOffer({
      source: "kiwi",
      sourceName: "KIWI",
      flightMeta,
      dateFlex,
      routeTitle,
      searchDetails: fullSearchDetails,
      options: [...byDates.values()].map(({ productUrl: _productUrl, ...option }) => {
        const dates = { outboundDate: option.outboundDate, ...(option.inboundDate !== undefined ? { inboundDate: option.inboundDate } : {}) };
        return { ...option, productUrl: buildKiwiFlightSearchUrl({ ...exactFlightMeta, ...dates }) };
      }),
      // Kiwi søker hele vinduet i ett kall, sortert på pris.
      checkedCombinationCount: totalCombinationCount,
      totalCombinationCount,
      ...(result.hasMorePending ? { searchIncomplete: true } : {}),
    });
  }

  const best = top.best ?? listed[0];
  if (best === undefined) return undefined;
  const pool = [best, ...listed, ...(top.cheapest !== undefined ? [top.cheapest] : []), ...(top.fastest !== undefined ? [top.fastest] : [])];
  const alternatives = [best, ...listed.filter((candidate) => candidate.amount !== best.amount || candidate.durationMinutes !== best.durationMinutes)];
  return {
    ...buildKiwiFlightPriceMatchOffer(flightMeta, routeTitle, cardSearchDetails, fullSearchDetails),
    shopName: best.shopName,
    price: best.price,
    amount: best.amount,
    sortAmount: best.amount,
    currency: best.currency,
    productUrl: resultUrl,
    offerUrl: resultUrl,
    ...(best.durationText !== undefined ? { durationText: best.durationText } : {}),
    ...(best.flightLegs !== undefined ? { flightLegs: best.flightLegs } : {}),
    ...(best.durationMinutes !== undefined ? { durationMinutes: best.durationMinutes } : {}),
    ...(result.hasMorePending ? { searchIncomplete: true } : {}),
    flightSortVariants: buildFlightSortVariants({
      cheapestPool: pool,
      fastestPool: pool,
      buildUrl: (mode) => buildKiwiFlightSearchUrl(flightMeta, mode),
    }),
    alternatives: alternatives.slice(0, FLIGHT_OFFER_CANDIDATE_LIMIT).map(({ productUrl: _productUrl, outboundDate: _outboundDate, inboundDate: _inboundDate, ...alternative }) => alternative),
  };
}

function extractKiwiFlightSearchMeta(parsedUrl: URL): FlightSearchMeta | undefined {
  const path = readKiwiSearchPath(parsedUrl);
  if (path === undefined) return undefined;
  const outbound = readKiwiDatePart(path.outbound);
  const inbound = path.inbound !== undefined ? readKiwiDatePart(path.inbound) : undefined;
  if (outbound === undefined || (path.inbound !== undefined && inbound === undefined)) return undefined;
  // Flyplasser står med kode i tittelen: «Reiser Bergen BGO – Fortaleza FOR».
  const titleSides = document.title.replace(/\u200e/g, "").split(/\s[–-]\s/);
  if (titleSides.length < 2) return undefined;
  const readCode = (slug: string, titleSide: string | undefined): string | undefined => {
    if (/^[A-Z]{3}$/.test(slug)) return slug;
    return titleSide?.match(/\b([A-Z]{3})\s*$/)?.[1] ?? (slug.includes(",") || slug === "-" ? undefined : readKiwiCityCode(slug));
  };
  const origin = readCode(path.origin, titleSides[0]);
  const destination = readCode(path.destination, titleSides[1]);
  if (origin === undefined || destination === undefined) return undefined;
  const cabinClass = readFlightCabinClassValue(parsedUrl.searchParams.get("cabinClass")?.split("-")[0]);
  const maxStops = readNonNegativeIntegerValue(parsedUrl.searchParams.get("stopNumber")?.split("~")[0]);
  const maxDurationHours = readPositiveIntegerValue(parsedUrl.searchParams.get("flightDurationMax"));
  const hasDateFlex = outbound.flexDays > 0 || (inbound?.flexDays ?? 0) > 0;
  return normalizeFlightSearchMeta({
    origin,
    destination,
    outboundDate: outbound.date,
    ...(inbound !== undefined ? { inboundDate: inbound.date } : {}),
    ...(hasDateFlex
      ? {
        dateFlex: {
          outboundBefore: outbound.flexDays,
          outboundAfter: outbound.flexDays,
          inboundBefore: inbound?.flexDays ?? 0,
          inboundAfter: inbound?.flexDays ?? 0,
        },
      }
      : {}),
    adults: readPositiveIntegerValue(parsedUrl.searchParams.get("adults")) ?? 1,
    youths: 0,
    children: readNonNegativeIntegerValue(parsedUrl.searchParams.get("children")) ?? 0,
    infants: readNonNegativeIntegerValue(parsedUrl.searchParams.get("infants")) ?? 0,
    ...(cabinClass !== undefined ? { cabinClass } : {}),
    ...(maxStops !== undefined ? { maxStops } : {}),
    ...(maxDurationHours !== undefined ? { maxDurationMinutes: maxDurationHours * 60 } : {}),
    ...readKiwiBagsParam(parsedUrl.searchParams.get("bags")),
  });
}

function extractGoogleFlightsSearchMeta(parsedUrl: URL): FlightSearchMeta | undefined {
  if (!isGoogleFlightsSearchPage(parsedUrl)) return undefined;
  const tfs = parsedUrl.searchParams.get("tfs");
  if (tfs === null || tfs.length === 0) return undefined;
  return decodeGoogleFlightsTfsParam(tfs);
}

function decodeGoogleFlightsTfsParam(tfs: string): FlightSearchMeta | undefined {
  const bytes = decodeBase64Url(tfs);
  if (bytes === undefined) return undefined;

  const fields = readProtoFields(bytes);
  const legs = fields
    .filter((field) => field.fieldNumber === 3 && field.value instanceof Uint8Array)
    .map((field) => {
      const legFields = readProtoFields(field.value as Uint8Array);
      return {
        date: readIsoDateValue(readProtoStringField(legFields, 2)),
        maxStops: readProtoVarintField(legFields, 5),
        origin: readGoogleFlightsAirportCode(legFields, 13),
        destination: readGoogleFlightsAirportCode(legFields, 14),
      };
    });
  const outbound = legs[0];
  if (outbound?.date === undefined || outbound.origin === undefined || outbound.destination === undefined) {
    return undefined;
  }

  const passengerValues = fields
    .filter((field) => field.fieldNumber === 8 && typeof field.value === "number")
    .map((field) => field.value as number);
  const adults = passengerValues.filter((value) => value === 1).length;
  const seat = readProtoVarintField(fields, 9);
  const cabinClass: FlightCabinClass | undefined = seat === 2 ? "premium" : seat === 3 ? "business" : seat === 4 ? "first" : undefined;

  return normalizeFlightSearchMeta({
    origin: outbound.origin,
    destination: outbound.destination,
    outboundDate: outbound.date,
    ...(legs[1]?.date !== undefined ? { inboundDate: legs[1].date } : {}),
    adults: Math.max(1, adults),
    youths: 0,
    // Ikke-voksne passasjerer støttes ikke i sammenligningen — la meta forkastes.
    children: passengerValues.some((value) => value !== 1) ? 1 : 0,
    infants: 0,
    ...(cabinClass !== undefined ? { cabinClass } : {}),
    ...(outbound.maxStops !== undefined && outbound.maxStops > 0 ? { maxStops: outbound.maxStops } : {}),
  });
}

// Byvalg i Google Flights gir knowledge-graph-tokens ("/m/05l64") i stedet for
// IATA — da gir vi opp tfs-dekodingen og lar synlig-tekst-fallbacken ta over.
function readGoogleFlightsAirportCode(fields: ProtoField[], fieldNumber: number): string | undefined {
  const message = fields.find((field) => field.fieldNumber === fieldNumber && field.value instanceof Uint8Array);
  if (message === undefined) return undefined;
  return readIataCodeValue(readProtoStringField(readProtoFields(message.value as Uint8Array), 2));
}

type ProtoField = { fieldNumber: number; value: number | Uint8Array };

function readProtoFields(bytes: Uint8Array): ProtoField[] {
  const fields: ProtoField[] = [];
  let offset = 0;
  const readVarint = (): number | undefined => {
    let result = 0;
    let shift = 0;
    while (offset < bytes.length && shift <= 49) {
      const byte = bytes[offset++] ?? 0;
      result += (byte & 0x7f) * 2 ** shift;
      if ((byte & 0x80) === 0) return result;
      shift += 7;
    }
    return undefined;
  };

  while (offset < bytes.length) {
    const tag = readVarint();
    if (tag === undefined) break;
    const wireType = tag & 7;
    const fieldNumber = Math.floor(tag / 8);
    if (wireType === 0) {
      const value = readVarint();
      if (value === undefined) break;
      fields.push({ fieldNumber, value });
    } else if (wireType === 2) {
      const length = readVarint();
      if (length === undefined || offset + length > bytes.length) break;
      fields.push({ fieldNumber, value: bytes.slice(offset, offset + length) });
      offset += length;
    } else if (wireType === 5) {
      offset += 4;
    } else if (wireType === 1) {
      offset += 8;
    } else {
      break;
    }
  }
  return fields;
}

function readProtoStringField(fields: ProtoField[], fieldNumber: number): string | undefined {
  const field = fields.find((candidate) => candidate.fieldNumber === fieldNumber && candidate.value instanceof Uint8Array);
  if (field === undefined) return undefined;
  try {
    return new TextDecoder().decode(field.value as Uint8Array);
  } catch {
    return undefined;
  }
}

function readProtoVarintField(fields: ProtoField[], fieldNumber: number): number | undefined {
  const field = fields.find((candidate) => candidate.fieldNumber === fieldNumber && typeof candidate.value === "number");
  return field !== undefined ? field.value as number : undefined;
}

function decodeBase64Url(value: string): Uint8Array | undefined {
  try {
    const normalized = value.replace(/-/g, "+").replace(/_/g, "/");
    const binary = atob(normalized + "=".repeat((4 - normalized.length % 4) % 4));
    return Uint8Array.from(binary, (char) => char.charCodeAt(0));
  } catch {
    return undefined;
  }
}

function buildTravellinkFlightSearchUrl(flightMeta: FlightSearchMeta): string {
  const params: Array<[string, string]> = [
    ["type", flightMeta.inboundDate !== undefined ? "R" : "O"],
    ["from", flightMeta.origin],
    ["to", flightMeta.destination],
    ["dep", flightMeta.outboundDate],
  ];
  if (flightMeta.inboundDate !== undefined) {
    params.push(["ret", flightMeta.inboundDate]);
  }
  params.push(
    ["buyPath", "FLIGHTS_HOME_SEARCH_FORM"],
    ["internalSearch", "true"],
  );
  const hashParams = params
    .map(([key, value]) => `${encodeURIComponent(key)}=${encodeURIComponent(value)}`)
    .join(";");
  return `https://www.travellink.no/travel/#results/${hashParams}`;
}

async function findTravellinkFlightPriceMatchOffer(
  flightMeta: FlightSearchMeta,
  routeTitle: string,
  searchDetails: string,
): Promise<PriceMatchOffer | undefined> {
  const resultUrl = buildTravellinkFlightSearchUrl(flightMeta);
  const resultData = await fetchTravellinkFlightSearchResult(flightMeta, resultUrl);
  if (resultData === undefined) return undefined;

  const candidates = rankTravellinkOfferCandidates(
    dedupeTravellinkOfferCandidates(extractTravellinkOfferCandidates(resultData, flightMeta, resultUrl)),
  );
  const best = candidates[0];
  if (best === undefined) return undefined;

  return {
    source: "travellink",
    sourceName: "Travellink",
    details: searchDetails,
    matchedExactProduct: true,
    shopName: best.shopName,
    price: best.price,
    amount: best.amount,
    sortAmount: best.sortAmount ?? best.amount,
    currency: best.currency,
    productName: routeTitle,
    productUrl: resultUrl,
    offerUrl: best.productUrl,
    alternatives: candidates.map(({ productUrl: _productUrl, durationMinutes: _durationMinutes, meRating: _meRating, ...candidate }) => candidate),
  };
}

async function fetchTravellinkFlightSearchResult(
  flightMeta: FlightSearchMeta,
  resultUrl: string,
): Promise<Record<string, unknown> | undefined> {
  await userscriptTextRequest(TRAVELLINK_HOME_URL, {
    headers: { Accept: "text/html" },
    credentials: "include",
  });

  const locationData = await userscriptJsonRequest(buildTravellinkGeoLocationsUrl(flightMeta), {
    headers: { Accept: "application/json" },
    credentials: "include",
  });
  const locations = readTravellinkGeoLocations(locationData, flightMeta);
  if (locations === undefined) return undefined;

  await userscriptTextRequest(TRAVELLINK_RECOVER_SEARCH_ENDPOINT, {
    method: "POST",
    headers: TRAVELLINK_COMMON_HEADERS,
    body: JSON.stringify(buildTravellinkRecoverSearchPayload(flightMeta, locations, resultUrl)),
    credentials: "include",
  });

  const resultData = await userscriptJsonRequest(TRAVELLINK_GRAPHQL_ENDPOINT, {
    method: "POST",
    headers: TRAVELLINK_COMMON_HEADERS,
    body: JSON.stringify(buildTravellinkSearchGraphqlPayload(flightMeta, locations)),
    credentials: "include",
  });
  return isRecord(resultData) ? resultData : undefined;
}

function buildTravellinkGeoLocationsUrl(flightMeta: FlightSearchMeta): string {
  const iatas = uniqueStrings([flightMeta.origin, flightMeta.destination])
    .map((iata) => `iatas=${encodeURIComponent(iata)}`)
    .join(";");
  return `${TRAVELLINK_BASE_URL}/travel/service/geo/locations;${iatas}`;
}

function readTravellinkGeoLocations(
  value: unknown,
  flightMeta: FlightSearchMeta,
): { origin: TravellinkLocation; destination: TravellinkLocation } | undefined {
  const locations = readRecordArray(value).map(readTravellinkLocation).filter((location): location is TravellinkLocation => location !== undefined);
  const origin = locations.find((location) => location.iata === flightMeta.origin);
  const destination = locations.find((location) => location.iata === flightMeta.destination);
  return origin !== undefined && destination !== undefined ? { origin, destination } : undefined;
}

function readTravellinkLocation(value: Record<string, unknown>): TravellinkLocation | undefined {
  const iata = readIataCodeValue(value.iata);
  const geoNodeId = readNumberValue(value.geoNodeId);
  if (iata === undefined || geoNodeId === undefined) return undefined;

  return {
    iata,
    name: readStringValue(value.name) ?? iata,
    geoNodeId,
    type: readStringValue(value.type) ?? "CITY",
  };
}

function buildTravellinkRecoverSearchPayload(
  flightMeta: FlightSearchMeta,
  locations: { origin: TravellinkLocation; destination: TravellinkLocation },
  resultUrl: string,
): Record<string, unknown> {
  const segmentRequests = [
    buildTravellinkRecoverSegment(flightMeta.outboundDate, locations.origin, locations.destination),
  ];
  if (flightMeta.inboundDate !== undefined) {
    segmentRequests.push(buildTravellinkRecoverSegment(flightMeta.inboundDate, locations.destination, locations.origin));
  }

  return {
    itinerarySearchRequest: {
      type: flightMeta.inboundDate !== undefined ? "ROUND_TRIP" : "ONE_WAY",
      numAdults: flightMeta.adults,
      numChildren: flightMeta.children,
      numInfants: flightMeta.infants,
      cabinClass: buildTravellinkCabinClass(flightMeta),
      mainAirportsOnly: false,
      directFlightsOnly: flightMeta.maxStops === 0,
      resident: false,
      searchMainProductType: "FLIGHT",
      airlinesCodes: [],
      externalSelectionRequest: {},
      dynpackSearch: false,
      segmentRequests,
      urlSearch: resultUrl,
    },
    extraItinerarySearchRequestList: [],
    buyPath: "FLIGHTS_HOME_SEARCH_FORM",
  };
}

function buildTravellinkRecoverSegment(
  date: string,
  departure: TravellinkLocation,
  destination: TravellinkLocation,
): Record<string, unknown> {
  return {
    dateStr: date,
    date,
    departure: buildTravellinkRecoverLocation(departure),
    destination: buildTravellinkRecoverLocation(destination),
    time: "0000",
    timeWindow: null,
  };
}

function buildTravellinkRecoverLocation(location: TravellinkLocation): Record<string, unknown> {
  return {
    iata: location.iata,
    name: location.name,
    geoNodeId: location.geoNodeId,
    type: location.type,
  };
}

function buildTravellinkSearchGraphqlPayload(
  flightMeta: FlightSearchMeta,
  locations: { origin: TravellinkLocation; destination: TravellinkLocation },
): Record<string, unknown> {
  const segments = [
    buildTravellinkSearchSegment(flightMeta.outboundDate, locations.origin, locations.destination),
  ];
  if (flightMeta.inboundDate !== undefined) {
    segments.push(buildTravellinkSearchSegment(flightMeta.inboundDate, locations.destination, locations.origin));
  }

  return {
    query: TRAVELLINK_SEARCH_QUERY,
    variables: {
      searchItineraryRequest: {
        buyPath: 71,
        tripType: flightMeta.inboundDate !== undefined ? "ROUND_TRIP" : "ONE_WAY",
        unbundledMappingGrouping: "DEFAULT",
        itinerary: {
          numAdults: flightMeta.adults,
          numChildren: flightMeta.children,
          numInfants: flightMeta.infants,
          cabinClass: buildTravellinkCabinClass(flightMeta),
          externalSelection: null,
          segments,
          excludeCarriers: false,
        },
      },
    },
    operationName: "searchItinerary",
  };
}

function buildTravellinkCabinClass(flightMeta: FlightSearchMeta): string {
  switch (flightMeta.cabinClass) {
    case "premium": return "PREMIUM_ECONOMY";
    case "business": return "BUSINESS";
    case "first": return "FIRST";
    default: return "TOURIST";
  }
}

function buildTravellinkSearchSegment(
  date: string,
  departure: TravellinkLocation,
  destination: TravellinkLocation,
): Record<string, unknown> {
  return {
    date,
    departure: { iata: departure.iata, geoNodeId: departure.geoNodeId },
    destination: { iata: destination.iata, geoNodeId: destination.geoNodeId },
  };
}

function extractTravellinkOfferCandidates(
  resultData: Record<string, unknown>,
  flightMeta: FlightSearchMeta,
  resultUrl: string,
): TravellinkFlightOfferCandidate[] {
  const searchData = isRecord(resultData.data) && isRecord(resultData.data.searchItinerary)
    ? resultData.data.searchItinerary
    : undefined;
  if (searchData === undefined) return [];

  const candidates: TravellinkFlightOfferCandidate[] = [];
  for (const itinerary of readRecordArray(searchData.itineraries)) {
    const legs = readTravellinkFlightLegSummaries(itinerary, searchData);
    if (!isTravellinkFlightMatchingSearch(legs, flightMeta)) continue;
    if (exceedsFlightMaxStops(flightMeta, legs.map((leg) => leg.stopCount))) continue;
    if (exceedsFlightMaxDuration(flightMeta, legs.map((leg) => leg.durationMinutes))) continue;

    const fee = readTravellinkStandardFee(itinerary);
    if (fee === undefined) continue;

    const platform = formatTravellinkFlightTripSummary(legs);
    const flightLegs = legs.map((leg) => buildFlightLegDetails(leg, leg.carrierNames));
    const durationMinutes = legs.reduce((total, leg) => total + (leg.durationMinutes ?? 0), 0);
    const meRating = readNumberValue(itinerary.meRating);
    candidates.push({
      shopName: "Travellink",
      price: formatFlightPrice(fee.amount, fee.currency),
      amount: fee.amount,
      sortAmount: fee.amount,
      currency: fee.currency,
      productUrl: resultUrl,
      ...(flightLegs.length > 0 ? { flightLegs } : {}),
      ...(durationMinutes > 0 ? { durationMinutes } : {}),
      ...(meRating !== undefined ? { meRating } : {}),
      ...(platform !== undefined ? { platform } : {}),
    });
  }

  return candidates;
}

function readTravellinkFlightLegSummaries(
  itinerary: Record<string, unknown>,
  searchData: Record<string, unknown>,
): TravellinkFlightLegSummary[] {
  const segmentsById = buildTravellinkRecordMap(readRecordArray(searchData.segments), "segment");
  const sectionsById = buildTravellinkRecordMap(readRecordArray(searchData.sections), "section");
  const locationsById = buildTravellinkRecordMap(readRecordArray(searchData.locations), "location");
  const carriersById = buildTravellinkRecordMap(readRecordArray(searchData.carriers), "carrier");

  return readRecordArray(itinerary.legs)
    .map((leg): TravellinkFlightLegSummary | undefined => {
      const segment = readTravellinkRecordFromMap(segmentsById, leg.segmentId);
      if (segment === undefined) return undefined;

      const sectionIds = Array.isArray(segment.sections) ? segment.sections.filter(isString) : [];
      const sections = sectionIds
        .map((sectionId) => sectionsById[sectionId])
        .filter((section): section is Record<string, unknown> => section !== undefined);
      const firstSection = sections[0];
      const lastSection = sections[sections.length - 1];
      if (firstSection === undefined || lastSection === undefined) return undefined;

      const departure = readTravellinkRecordFromMap(locationsById, firstSection.departureId);
      const destination = readTravellinkRecordFromMap(locationsById, lastSection.destinationId);
      const origin = readIataCodeValue(departure?.iata);
      const destinationIata = readIataCodeValue(destination?.iata);
      if (origin === undefined || destinationIata === undefined) return undefined;

      const carrierNames = uniqueStrings(
        [
          readTravellinkCarrierName(carriersById, segment.carrierId),
          ...sections.map((section) => readTravellinkCarrierName(carriersById, section.carrierId)),
        ].filter((carrier): carrier is string => carrier !== undefined),
      );
      const sectionDurationMinutes = sections.reduce((total, section) => total + (readNumberValue(section.duration) ?? 0), 0);
      const durationMinutes = readNumberValue(segment.duration) ?? (sectionDurationMinutes > 0 ? sectionDurationMinutes : undefined);
      const departureTime = readStringValue(firstSection.departureDate);
      const arrivalTime = readStringValue(lastSection.arrivalDate);

      return {
        origin,
        destination: destinationIata,
        ...(departureTime !== undefined ? { departureDate: departureTime.slice(0, 10), departureTime } : {}),
        ...(arrivalTime !== undefined ? { arrivalTime } : {}),
        ...(durationMinutes !== undefined ? { durationMinutes } : {}),
        stopCount: Math.max(0, sections.length - 1),
        ...optionalRoute(formatFlightLegRoute(sections.map((section) => ({
          origin: readStringValue(readTravellinkRecordFromMap(locationsById, section.departureId)?.iata),
          destination: readStringValue(readTravellinkRecordFromMap(locationsById, section.destinationId)?.iata),
        })))),
        carrierNames,
      };
    })
    .filter((summary): summary is TravellinkFlightLegSummary => summary !== undefined);
}

function buildTravellinkRecordMap(
  items: Array<Record<string, unknown>>,
  valueKey: string,
): Record<string, Record<string, unknown>> {
  const map: Record<string, Record<string, unknown>> = {};
  for (const item of items) {
    const id = readStringValue(item.id);
    const value = isRecord(item[valueKey]) ? item[valueKey] : undefined;
    if (id !== undefined && value !== undefined) map[id] = value;
  }
  return map;
}

function readTravellinkRecordFromMap(
  map: Record<string, Record<string, unknown>>,
  idValue: unknown,
): Record<string, unknown> | undefined {
  const id = readStringValue(idValue);
  return id !== undefined ? map[id] : undefined;
}

function readTravellinkCarrierName(
  carriersById: Record<string, Record<string, unknown>>,
  carrierIdValue: unknown,
): string | undefined {
  const carrierId = readStringValue(carrierIdValue);
  if (carrierId === undefined) return undefined;

  const carrier = carriersById[carrierId];
  return readStringValue(carrier?.name) ?? carrierId;
}

function isTravellinkFlightMatchingSearch(
  legs: TravellinkFlightLegSummary[],
  flightMeta: FlightSearchMeta,
): boolean {
  const outboundLeg = legs[0];
  if (
    outboundLeg === undefined ||
    !isTravellinkFlightLegMatch(outboundLeg, flightMeta.origin, flightMeta.destination, flightMeta.outboundDate)
  ) {
    return false;
  }

  if (flightMeta.inboundDate === undefined) return true;

  const inboundLeg = legs[1];
  return inboundLeg !== undefined &&
    isTravellinkFlightLegMatch(inboundLeg, flightMeta.destination, flightMeta.origin, flightMeta.inboundDate);
}

function isTravellinkFlightLegMatch(
  leg: TravellinkFlightLegSummary,
  origin: string,
  destination: string,
  date: string,
): boolean {
  return leg.origin === origin &&
    leg.destination === destination &&
    leg.departureDate === date;
}

function readTravellinkStandardFee(
  itinerary: Record<string, unknown>,
): { amount: number; currency: string } | undefined {
  const fees = readRecordArray(itinerary.fees)
    .map((fee) => {
      const price = isRecord(fee.price) ? fee.price : undefined;
      const amount = readPositiveNumberValue(price?.amount);
      if (amount === undefined) return undefined;
      return {
        amount,
        currency: readStringValue(price?.currency) ?? "NOK",
        type: readStringValue(fee.type) ?? "",
      };
    })
    .filter((fee): fee is { amount: number; currency: string; type: string } => fee !== undefined);
  if (fees.length === 0) return undefined;

  return fees.find((fee) => /UNDISCOUNTED|WITHOUT[_\s-]?DISCOUNT|NON[_\s-]?MEMBER/i.test(fee.type)) ??
    fees.find((fee) => !/DISCOUNTED|MEMBER|PRIME|SUBSCRIPTION/i.test(fee.type)) ??
    [...fees].sort((left, right) => right.amount - left.amount)[0];
}

function dedupeTravellinkOfferCandidates(
  candidates: TravellinkFlightOfferCandidate[],
): TravellinkFlightOfferCandidate[] {
  const seen = new Set<string>();
  const uniqueCandidates: TravellinkFlightOfferCandidate[] = [];
  for (const candidate of candidates) {
    const key = [
      Math.round(candidate.amount),
      candidate.platform ?? "",
    ].join("|");
    if (seen.has(key)) continue;
    seen.add(key);
    uniqueCandidates.push(candidate);
  }
  return uniqueCandidates;
}

function rankTravellinkOfferCandidates(
  candidates: TravellinkFlightOfferCandidate[],
): TravellinkFlightOfferCandidate[] {
  const shortestDuration = candidates.reduce<number | undefined>((shortest, candidate) => {
    if (candidate.durationMinutes === undefined) return shortest;
    return shortest === undefined ? candidate.durationMinutes : Math.min(shortest, candidate.durationMinutes);
  }, undefined);
  const maxReasonableDuration = calculateMaxReasonableFlightDuration(shortestDuration);

  return [...candidates].sort((left, right) => {
    const leftReasonable = isReasonableTravellinkDuration(left, maxReasonableDuration);
    const rightReasonable = isReasonableTravellinkDuration(right, maxReasonableDuration);
    if (leftReasonable !== rightReasonable) return leftReasonable ? -1 : 1;

    const amountDiff = (left.sortAmount ?? left.amount) - (right.sortAmount ?? right.amount);
    if (amountDiff !== 0) return amountDiff;

    const ratingDiff = (right.meRating ?? Number.NEGATIVE_INFINITY) - (left.meRating ?? Number.NEGATIVE_INFINITY);
    if (ratingDiff !== 0) return ratingDiff;

    return (left.durationMinutes ?? Number.MAX_SAFE_INTEGER) - (right.durationMinutes ?? Number.MAX_SAFE_INTEGER);
  });
}

function isReasonableTravellinkDuration(
  candidate: TravellinkFlightOfferCandidate,
  maxReasonableDuration: number | undefined,
): boolean {
  if (maxReasonableDuration === undefined || candidate.durationMinutes === undefined) return true;
  return candidate.durationMinutes <= maxReasonableDuration;
}

function formatTravellinkFlightTripSummary(legs: TravellinkFlightLegSummary[]): string | undefined {
  const carrierNames = uniqueStrings(legs.flatMap((leg) => leg.carrierNames));
  const parts = [
    carrierNames.join("/"),
    formatTravellinkFlightStops(legs),
    formatTravellinkFlightTimeSummary(legs),
    formatTravellinkFlightDurationSummary(legs),
  ].filter((part): part is string => part !== undefined && part.length > 0);
  return parts.length > 0 ? parts.join(", ") : undefined;
}

function formatTravellinkFlightStops(legs: TravellinkFlightLegSummary[]): string | undefined {
  if (legs.length === 0) return undefined;
  if (legs.every((leg) => leg.stopCount === 0)) return "direkte";
  return legs.map((leg) => leg.stopCount === 0 ? "direkte" : `${leg.stopCount} stopp`).join(" / ");
}

function formatTravellinkFlightTimeSummary(legs: TravellinkFlightLegSummary[]): string | undefined {
  const ranges = legs
    .map((leg) => {
      const departureClock = formatMomondoFlightClock(leg.departureTime);
      const arrivalClock = formatMomondoFlightClock(leg.arrivalTime);
      return departureClock !== undefined && arrivalClock !== undefined
        ? `${departureClock}-${arrivalClock}`
        : undefined;
    })
    .filter((range): range is string => range !== undefined);
  return ranges.length > 0 ? ranges.join(" / ") : undefined;
}

function formatTravellinkFlightDurationSummary(legs: TravellinkFlightLegSummary[]): string | undefined {
  const durations = legs
    .map((leg) => formatPanFlightsDuration(leg.durationMinutes))
    .filter((duration): duration is string => duration !== undefined);
  return durations.length > 0 ? durations.join(" / ") : undefined;
}

async function findTripComFlightPriceMatchOffer(
  flightMeta: FlightSearchMeta,
  routeTitle: string,
  searchDetails: string,
  airportLookup: FlightAirportCodeLookup,
): Promise<PriceMatchOffer | undefined> {
  // List-API-et har ikke verifisert kabinstøtte — heller ingen Trip-rad enn
  // economy-priser presentert som premium/business/first.
  if (flightMeta.cabinClass !== undefined && flightMeta.cabinClass !== "economy") return undefined;

  const resultUrl = buildTripComFlightSearchUrl(flightMeta);
  const session = readTripComSessionFromCurrentPage();
  const ratesPromise = fetchNokBaseRates();

  // Søk med Trip.coms egen "Recommended"-sortering (Score); rekkefølgen i
  // itineraryList er verifisert lik nettsidens synlige liste.
  const useLowestPriceFallbacks = !hasFlightSearchResultFilters(flightMeta);
  const [rates, listResult, calendarCandidate] = await Promise.all([
    ratesPromise,
    pollTripComFlightListSearch(flightMeta, session, "Score", 3),
    flightMeta.inboundDate !== undefined && useLowestPriceFallbacks
      ? ratesPromise.then((rates) => safelyFindTripComCalendarOfferCandidate(flightMeta, resultUrl, airportLookup, rates))
      : Promise.resolve(undefined),
  ]);
  const resultData = listResult.resultData;

  let candidates = isRecord(resultData)
    ? extractTripComListOfferCandidates(resultData, resultUrl, rates, flightMeta)
    : [];
  if (candidates.length === 0 && isRecord(resultData) && useLowestPriceFallbacks) {
    const basicInfo = isRecord(resultData.basicInfo) ? resultData.basicInfo : {};
    const currency = readStringValue(basicInfo.currency) ?? TRIP_COM_DEFAULT_CURRENCY;
    const lowestPriceCandidate = extractTripComBasicLowestPriceCandidate(basicInfo, resultUrl, rates, currency, "anbefalt");
    if (lowestPriceCandidate !== undefined) candidates = [lowestPriceCandidate];
  }
  if (candidates.length === 0 && calendarCandidate !== undefined) {
    candidates = [calendarCandidate];
  }
  candidates = await addTripComReturnLegs(candidates, flightMeta, session);
  const best = candidates[0];
  if (best === undefined) return undefined;

  return {
    source: "tripcom",
    sourceName: "Trip",
    details: searchDetails,
    matchedExactProduct: true,
    shopName: best.shopName,
    price: best.price,
    amount: best.amount,
    sortAmount: best.sortAmount ?? best.amount,
    currency: best.currency,
    productName: routeTitle,
    productUrl: resultUrl,
    offerUrl: best.productUrl,
    ...(best.durationText !== undefined ? { durationText: best.durationText } : {}),
    ...(best.flightLegs !== undefined ? { flightLegs: best.flightLegs } : {}),
    ...(best.durationMinutes !== undefined ? { durationMinutes: best.durationMinutes } : {}),
    ...(listResult.stable ? {} : { searchIncomplete: true }),
    flightSortVariants: buildFlightSortVariants({
      cheapestPool: candidates,
      fastestPool: candidates,
      buildUrl: (mode) => buildTripComFlightSearchUrl(flightMeta, mode),
    }),
    alternatives: candidates.map(({ productUrl: _productUrl, ...alternative }) => alternative),
  };
}

const TRIP_COM_LIST_POLL_ATTEMPTS = 3;
const TRIP_COM_LIST_POLL_INTERVAL_MS = 2500;

// FlightListSearchSSE svarer med et ufullstendig standard-prisbatch når søkecachen
// er kald (færre itinerærer og høyere priser enn nettsiden viser, jf. BGO-OSL
// 39 stk @ 217 USD mot sidens 58 stk @ 151 USD). Siden selv re-spør til resultatet
// er stabilt — gjør det samme: poll til to påfølgende svar er like, og behold
// svaret med flest itinerærer. Ustabilt resultat flagges så modningsrundene
// henter på nytt.
async function pollTripComFlightListSearch(
  flightMeta: FlightSearchMeta,
  session: TripComFlightSession,
  sortOrder: TripComFlightSortOrder,
  grade: TripComFlightSearchGrade,
): Promise<{ resultData: Record<string, unknown> | undefined; stable: boolean }> {
  let best: Record<string, unknown> | undefined;
  let previousKey: string | undefined;
  if (Date.now() < tripComBackoffUntil) return { resultData: undefined, stable: true };

  for (let attempt = 0; attempt < TRIP_COM_LIST_POLL_ATTEMPTS; attempt++) {
    if (attempt > 0) await sleep(TRIP_COM_LIST_POLL_INTERVAL_MS);

    const value = await fetchTripComFlightListSearch(flightMeta, session, sortOrder, grade);
    if (!isRecord(value)) {
      // HTTP 430/403 (ratebegrensning/captcha) blir ikke bedre av nye forsøk med en gang.
      if (best === undefined && attempt >= 1) {
        tripComBackoffUntil = Date.now() + FLIGHT_SOURCE_FAILURE_BACKOFF_MS;
        console.warn(`[Cashback Norge] Trip.com avviste søket ${flightMeta.origin}-${flightMeta.destination} (${TRIP_COM_FLIGHT_LIST_SEARCH_ENDPOINT}); prøver igjen om ${FLIGHT_SOURCE_FAILURE_BACKOFF_MS / 60000} min.`);
        return { resultData: undefined, stable: true };
      }
      continue;
    }

    if (best === undefined || readTripComListItineraryCount(value) > readTripComListItineraryCount(best)) {
      best = value;
    }
    const key = readTripComListResultKey(value);
    if (previousKey !== undefined && key === previousKey) {
      return { resultData: best, stable: true };
    }
    previousKey = key;
  }

  return { resultData: best, stable: best === undefined };
}

function readTripComListItineraryCount(resultData: Record<string, unknown>): number {
  return Array.isArray(resultData.itineraryList) ? resultData.itineraryList.length : 0;
}

function readTripComListResultKey(resultData: Record<string, unknown>): string {
  const basicInfo = isRecord(resultData.basicInfo) ? resultData.basicInfo : undefined;
  const lowestPrice = isRecord(basicInfo?.lowestPrice) ? basicInfo.lowestPrice : undefined;
  return `${readTripComListItineraryCount(resultData)}|${readPositiveNumberValue(lowestPrice?.totalPrice) ?? ""}`;
}

// Trip.com krever en "vid" på formatet <ms-timestamp>.<12 alfanumeriske tegn>;
// uten gyldig format svarer FlightListSearchSSE kun med første itinerær.
function createTripComVid(): string {
  const alphabet = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789";
  const suffix = Array.from({ length: 12 }, () => alphabet[Math.floor(Math.random() * alphabet.length)]).join("");
  return `${Date.now()}.${suffix}`;
}

function readTripComSessionFromCurrentPage(): TripComFlightSession {
  const hostname = parseUrl(window.location.href)?.hostname.replace(/^www\./, "").toLowerCase();
  if (hostname === undefined || !(hostname === "trip.com" || hostname.endsWith(".trip.com"))) return {};

  const cookies = document.cookie.split(/;\s*/);
  const readCookie = (name: string): string | undefined => {
    const prefix = `${name}=`;
    const value = cookies.find((cookie) => cookie.startsWith(prefix))?.slice(prefix.length);
    return value !== undefined && value.length > 0 ? decodeURIComponent(value) : undefined;
  };
  const cid = readCookie("GUID");
  const vid = readCookie("UBT_VID");
  return {
    ...(cid !== undefined ? { cid } : {}),
    ...(vid !== undefined ? { vid } : {}),
  };
}

async function fetchTripComFlightListSearch(
  flightMeta: FlightSearchMeta,
  session: TripComFlightSession,
  sortOrder: TripComFlightSortOrder,
  grade: TripComFlightSearchGrade,
): Promise<unknown | undefined> {
  const text = await userscriptTextRequest(TRIP_COM_FLIGHT_LIST_SEARCH_ENDPOINT, {
    method: "POST",
    headers: TRIP_COM_COMMON_HEADERS,
    body: JSON.stringify(buildTripComFlightListSearchPayload(flightMeta, sortOrder, grade, session)),
    credentials: "omit",
    timeoutMs: TRIP_COM_FLIGHT_REQUEST_TIMEOUT_MS,
  });
  return text !== undefined ? parseTripComSseResponse(text) : undefined;
}

async function findTripComCalendarOfferCandidate(
  flightMeta: FlightSearchMeta,
  resultUrl: string,
  airportLookup: FlightAirportCodeLookup,
  rates: NokBaseRates | undefined,
): Promise<TripComFlightOfferCandidate | undefined> {
  const resultData = await userscriptJsonRequest(TRIP_COM_LOW_PRICE_ENDPOINT, {
    method: "POST",
    headers: TRIP_COM_COMMON_HEADERS,
    body: JSON.stringify(buildTripComLowPricePayload(flightMeta)),
    credentials: "omit",
    timeoutMs: TRIP_COM_FLIGHT_REQUEST_TIMEOUT_MS,
  });
  if (!isRecord(resultData)) return undefined;

  return extractTripComCalendarCandidate(resultData, flightMeta, resultUrl, airportLookup, rates);
}

async function safelyFindTripComCalendarOfferCandidate(
  flightMeta: FlightSearchMeta,
  resultUrl: string,
  airportLookup: FlightAirportCodeLookup,
  rates: NokBaseRates | undefined,
): Promise<TripComFlightOfferCandidate | undefined> {
  try {
    return await findTripComCalendarOfferCandidate(flightMeta, resultUrl, airportLookup, rates);
  } catch {
    return undefined;
  }
}

function buildTripComFlightListSearchPayload(
  flightMeta: FlightSearchMeta,
  sortOrder: TripComFlightSortOrder,
  grade: TripComFlightSearchGrade,
  session: TripComFlightSession,
): Record<string, unknown> {
  return {
    mode: 0,
    searchCriteria: {
      grade,
      realGrade: 1,
      tripType: flightMeta.inboundDate !== undefined ? 2 : 1,
      journeyNo: 1,
      passengerInfoType: {
        adultCount: flightMeta.adults,
        childCount: flightMeta.children,
        infantCount: flightMeta.infants,
      },
      journeyInfoTypes: buildTripComJourneyInfoTypes(flightMeta),
      policyId: null,
    },
    sortInfoType: {
      orderBy: sortOrder,
      direction: true,
      topList: [],
    },
    filterType: {
      filterFlagTypes: buildTripComBaggageFilterFlags(flightMeta),
      queryItemSettings: [],
      studentsSelectedStatus: true,
    },
    tagList: [],
    flagList: ["NEED_RESET_SORT", "FullDataCache"],
    abtList: [
      { abCode: "250811_IBU_wjrankol", abVersion: "A" },
      { abCode: "251023_IBU_pricetool", abVersion: "E" },
      { abCode: "260302_IBU_farecardjc", abVersion: "B" },
    ],
    head: buildTripComFlightListSearchHead(session),
  };
}

function buildTripComJourneyInfoTypes(flightMeta: FlightSearchMeta): Array<Record<string, unknown>> {
  const journeys = [
    {
      journeyNo: 1,
      departCode: flightMeta.origin,
      arriveCode: flightMeta.destination,
      departDate: flightMeta.outboundDate,
      departAirport: "",
      arriveAirport: "",
    },
  ];
  if (flightMeta.inboundDate !== undefined) {
    journeys.push({
      journeyNo: 2,
      departCode: flightMeta.destination,
      arriveCode: flightMeta.origin,
      departDate: flightMeta.inboundDate,
      departAirport: "",
      arriveAirport: "",
    });
  }
  return journeys;
}

function buildTripComFlightListSearchHead(session: TripComFlightSession): Record<string, unknown> {
  const timestamp = Date.now();
  const batchId = typeof crypto.randomUUID === "function" ? crypto.randomUUID() : String(timestamp);
  return {
    cid: session.cid ?? "",
    ctok: "",
    cver: "3",
    lang: "01",
    sid: "8888",
    syscode: "40",
    auth: "",
    xsid: "",
    extension: [
      { name: "source", value: "ONLINE" },
      { name: "sotpGroup", value: "Trip" },
      { name: "sotpLocale", value: "en-US" },
      { name: "sotpCurrency", value: TRIP_COM_DEFAULT_CURRENCY },
      { name: "allianceID", value: "0" },
      { name: "sid", value: "0" },
      { name: "ouid", value: "" },
      { name: "uuid" },
      { name: "useDistributionType", value: "1" },
      { name: "flt_app_session_transactionId", value: `1-mf-${timestamp}-WEB` },
      { name: "vid", value: session.vid ?? createTripComVid() },
      { name: "pvid", value: "1" },
      { name: "Flt_SessionId", value: "1" },
      { name: "channel", value: "EnglishSite" },
      { name: "x-ua", value: "v=3_os=ONLINE_osv=10.15.7" },
      { name: "PageId", value: "10320667452" },
      { name: "clientTime", value: new Date(timestamp).toISOString() },
      { name: "LowPriceSource", value: "searchForm" },
      { name: "Flt_BatchId", value: batchId },
      { name: "BlockTokenTimeout", value: "0" },
      { name: "full_link_time_scene", value: "pure_list_page" },
      { name: "xproduct", value: "baggage" },
      { name: "hotelEntrance", value: "Flight" },
      { name: "units", value: "METRIC" },
      { name: "sotpUnit", value: "METRIC" },
    ],
    Locale: "en-US",
    Language: "en",
    Currency: TRIP_COM_DEFAULT_CURRENCY,
    ClientID: "",
    appid: "700020",
  };
}

function parseTripComSseResponse(text: string): Record<string, unknown> | undefined {
  const records = text
    .split(/\n\n+/)
    .flatMap((block) => {
      const data = block
        .split(/\n/)
        .filter((line) => line.startsWith("data:"))
        .map((line) => line.slice(5).trimStart())
        .join("\n")
        .trim();
      if (data.length === 0 || data === "[DONE]") return [];
      const parsed = parseJsonValue(data);
      return isRecord(parsed) ? [parsed] : [];
    });
  return records.find((record) => Array.isArray(record.itineraryList)) ?? records[records.length - 1];
}

function extractTripComListOfferCandidates(
  resultData: Record<string, unknown>,
  resultUrl: string,
  rates: NokBaseRates | undefined,
  flightMeta: FlightSearchMeta,
): TripComFlightOfferCandidate[] {
  const basicInfo = isRecord(resultData.basicInfo) ? resultData.basicInfo : {};
  const currency = readStringValue(basicInfo.currency) ?? TRIP_COM_DEFAULT_CURRENCY;
  const airlineNames = buildTripComAirlineNameMap(resultData.airlineList);
  // Én rad per itinerær i Trip.coms egen rekkefølge; policies[0] er prisen listen viser.
  const candidates = readRecordArray(resultData.itineraryList)
    .map((itinerary): TripComFlightOfferCandidate | undefined => {
      const policy = readRecordArray(itinerary.policies)
        .filter((option) => isTripComPolicyMatchingBaggage(option, flightMeta))
        .find((option) => readTripComPolicyAmount(option) !== undefined);
      const amount = policy !== undefined ? readTripComPolicyAmount(policy) : undefined;
      if (policy === undefined || amount === undefined) return undefined;

      const journeys = readRecordArray(itinerary.journeyList);
      if (exceedsFlightMaxStops(flightMeta, journeys.map(readTripComJourneyStopCount))) return undefined;
      if (exceedsFlightMaxDuration(flightMeta, journeys.map((journey) => readNumberValue(journey.duration)))) return undefined;

      const priceInput = {
        currency,
        productUrl: resultUrl,
        rates,
        platformParts: [formatTripComItinerarySummary(itinerary, airlineNames)],
      };
      const candidate = toTripComOfferCandidate({ amount, ...priceInput });
      if (candidate === undefined) return undefined;

      const durationText = formatFlightLegDurationsWithStopsText(journeys.map((journey) => ({
        durationMinutes: readNumberValue(journey.duration),
        stopCount: readTripComJourneyStopCount(journey),
      })));
      // Listen for tur/retur har bare utreisen; returen hentes for de øverste treffene etterpå
      // (addTripComReturnLegs). Uten den vises ikke etappelinjer som om reisen var én vei.
      const flightLegs = journeys.length === (flightMeta.inboundDate !== undefined ? 2 : 1)
        ? journeys.map((journey) => readTripComJourneyLeg(journey, airlineNames))
        : [];
      // Listen for tur/retur viser bare utreisen, så den kan ikke sammenlignes på samlet reisetid.
      const durationMinutes = sumFlightLegMinutes(
        journeys.map((journey) => readNumberValue(journey.duration)),
        flightMeta.inboundDate !== undefined ? 2 : 1,
      );
      const result: TripComFlightOfferCandidate = {
        ...candidate,
        ...(durationText !== undefined ? { durationText } : {}),
        ...(flightLegs.length > 0 ? { flightLegs } : {}),
        ...(durationMinutes !== undefined ? { durationMinutes } : {}),
      };
      const policyId = readStringValue(policy.policyId);
      const productId = readStringValue(basicInfo.productId);
      const outbound = journeys[0];
      if (flightMeta.inboundDate !== undefined && journeys.length === 1 && outbound !== undefined && policyId !== undefined && productId !== undefined) {
        tripComReturnLookups.set(result, {
          policyId,
          productId,
          outboundLeg: readTripComJourneyLeg(outbound, airlineNames),
          outboundKey: readStringValue(outbound.uniqueId) ?? policyId,
          totalPrice: amount,
          priceInput,
        });
      }
      return result;
    })
    .filter((candidate): candidate is TripComFlightOfferCandidate => candidate !== undefined);
  return limitFlightCandidates(dedupeTripComOfferCandidates(candidates), FLIGHT_OFFER_CANDIDATE_LIMIT);
}

// Tur/retur hos Trip.com velges i to steg som på nettsiden: FlightListSearch med journeyNo 2,
// valgt policyId og søkets productId gir returene for én utreise, med rundreisepris per retur
// (verifisert 2026-11-05). Listens pris gjelder billigste retur uten søkets stopp- og
// reisetidsfilter (PVG⇄BGO: retur på 38 t mot filteret ≤22 t). Derfor velges billigste retur
// som oppfyller filtrene, og prisen justeres til den. Finnes ingen slik retur, er rundreisen
// ikke et gyldig treff. Ved feil eller tomt svar beholdes treffet uten etappelinjer.
type TripComReturnLookup = {
  policyId: string;
  productId: string;
  outboundLeg: FlightLegDetails;
  outboundKey: string;
  totalPrice: number;
  priceInput: { currency: string; productUrl: string; rates: NokBaseRates | undefined; platformParts: Array<string | undefined> };
};
// null: svaret har returer, men ingen som oppfyller søket.
type TripComReturnSelection = { leg: FlightLegDetails; totalPrice: number } | null;
const tripComReturnLookups = new WeakMap<TripComFlightOfferCandidate, TripComReturnLookup>();
const tripComReturnLegCache = new Map<string, Promise<TripComReturnSelection | undefined>>();
const TRIP_COM_RETURN_LOOKUP_LIMIT = FLIGHT_TOOLTIP_MAX_ROWS;
const TRIP_COM_RETURN_CACHE_LIMIT = 100;
const TRIP_COM_FLIGHT_RETURN_SEARCH_ENDPOINT = `${TRIP_COM_BASE_URL}/restapi/soa2/27015/FlightListSearch`;

async function addTripComReturnLegs(
  candidates: TripComFlightOfferCandidate[],
  flightMeta: FlightSearchMeta,
  session: TripComFlightSession,
): Promise<TripComFlightOfferCandidate[]> {
  if (flightMeta.inboundDate === undefined) return candidates;
  const result: TripComFlightOfferCandidate[] = [];
  let lookups = 0;
  for (const candidate of candidates) {
    const lookup = tripComReturnLookups.get(candidate);
    if (lookup === undefined || lookups >= TRIP_COM_RETURN_LOOKUP_LIMIT) {
      result.push(candidate);
      continue;
    }
    lookups++;
    // Sekvensielt for å holde antall kall mot Trip.com lavt.
    const selection = await fetchTripComReturnLeg(lookup, flightMeta, session);
    if (selection === null) continue;
    if (selection === undefined) {
      result.push(candidate);
      continue;
    }
    const repriced = selection.totalPrice !== lookup.totalPrice
      ? toTripComOfferCandidate({ amount: selection.totalPrice, ...lookup.priceInput })
      : undefined;
    const durationMinutes = sumFlightLegMinutes([lookup.outboundLeg.durationMinutes, selection.leg.durationMinutes]);
    result.push({
      ...candidate,
      ...(repriced !== undefined ? repriced : {}),
      flightLegs: [lookup.outboundLeg, selection.leg],
      ...(durationMinutes !== undefined ? { durationMinutes } : {}),
    });
  }
  return result;
}

function fetchTripComReturnLeg(
  lookup: TripComReturnLookup,
  flightMeta: FlightSearchMeta,
  session: TripComFlightSession,
): Promise<TripComReturnSelection | undefined> {
  const key = [buildFlightSearchMetaKey(flightMeta), lookup.outboundKey, lookup.totalPrice].join("|");
  const cached = tripComReturnLegCache.get(key);
  if (cached !== undefined) return cached;
  const promise = requestTripComReturnLeg(lookup, flightMeta, session).catch((error: unknown) => {
    console.warn(`[Cashback Norge] Trip.com retur for ${flightMeta.origin}-${flightMeta.destination} ${flightMeta.inboundDate ?? ""} feilet: ${error instanceof Error ? error.message : String(error)}`);
    tripComReturnLegCache.delete(key);
    return undefined;
  });
  if (tripComReturnLegCache.size >= TRIP_COM_RETURN_CACHE_LIMIT) tripComReturnLegCache.delete(tripComReturnLegCache.keys().next().value!);
  tripComReturnLegCache.set(key, promise);
  return promise;
}

async function requestTripComReturnLeg(
  lookup: TripComReturnLookup,
  flightMeta: FlightSearchMeta,
  session: TripComFlightSession,
): Promise<TripComReturnSelection | undefined> {
  const payload = buildTripComFlightListSearchPayload(flightMeta, "Score", 3, session);
  const searchCriteria = isRecord(payload.searchCriteria) ? payload.searchCriteria : {};
  const text = await userscriptTextRequest(TRIP_COM_FLIGHT_RETURN_SEARCH_ENDPOINT, {
    method: "POST",
    headers: TRIP_COM_COMMON_HEADERS,
    body: JSON.stringify({
      ...payload,
      searchCriteria: { ...searchCriteria, journeyNo: 2, policyId: lookup.policyId, productId: lookup.productId },
      flagList: ["FullDataCache"],
    }),
    credentials: "omit",
    timeoutMs: TRIP_COM_FLIGHT_REQUEST_TIMEOUT_MS,
  });
  const parsedText = text !== undefined ? parseJsonValue(text) : undefined;
  const resultData = isRecord(parsedText) ? parsedText : text !== undefined ? parseTripComSseResponse(text) : undefined;
  if (!isRecord(resultData)) return undefined;
  return selectTripComReturnLeg(resultData, flightMeta);
}

function selectTripComReturnLeg(
  resultData: Record<string, unknown>,
  flightMeta: FlightSearchMeta,
): TripComReturnSelection | undefined {
  const itineraries = readRecordArray(resultData.itineraryList);
  if (itineraries.length === 0) return undefined;
  const airlineNames = buildTripComAirlineNameMap(resultData.airlineList);
  let best: { leg: FlightLegDetails; totalPrice: number } | undefined;
  for (const itinerary of itineraries) {
    const journeys = readRecordArray(itinerary.journeyList);
    const journey = journeys[0];
    if (journeys.length !== 1 || journey === undefined) continue;
    if (exceedsFlightMaxStops(flightMeta, [readTripComJourneyStopCount(journey)])) continue;
    if (exceedsFlightMaxDuration(flightMeta, [readNumberValue(journey.duration)])) continue;
    const firstSection = readRecordArray(journey.transSectionList)[0];
    if (readStringValue(firstSection?.departDateTime)?.slice(0, 10) !== flightMeta.inboundDate) continue;
    const totalPrice = readRecordArray(itinerary.policies)
      .filter((policy) => isTripComPolicyMatchingBaggage(policy, flightMeta))
      .map(readTripComPolicyAmount)
      .filter((amount): amount is number => amount !== undefined)
      .sort((left, right) => left - right)[0];
    if (totalPrice === undefined || (best !== undefined && totalPrice >= best.totalPrice)) continue;
    best = { leg: readTripComJourneyLeg(journey, airlineNames), totalPrice };
  }
  return best ?? null;
}

function readTripComPolicyAmount(policy: Record<string, unknown>): number | undefined {
  const price = isRecord(policy.price) ? policy.price : undefined;
  return readTripComPriceAmount(price);
}

function extractTripComBasicLowestPriceCandidate(
  basicInfo: Record<string, unknown>,
  resultUrl: string,
  rates: NokBaseRates | undefined,
  currency: string,
  sortLabel: string,
): TripComFlightOfferCandidate | undefined {
  const lowestPrice = isRecord(basicInfo.lowestPrice) ? basicInfo.lowestPrice : undefined;
  const amount = readTripComPriceAmount(lowestPrice);
  if (amount === undefined) return undefined;

  return toTripComOfferCandidate({
    amount,
    currency,
    productUrl: resultUrl,
    rates,
    platformParts: [`Trip.com ${sortLabel}`, "tab-pris"],
  });
}

function readTripComPriceAmount(price: Record<string, unknown> | undefined): number | undefined {
  if (price === undefined) return undefined;
  const adultPrice = isRecord(price?.adult) ? price.adult : undefined;
  return readPositiveNumberValue(price?.totalPrice) ??
    readPositiveNumberValue(price?.averagePrice) ??
    readPositiveNumberValue(adultPrice?.totalPrice);
}

function toTripComOfferCandidate(input: {
  amount: number;
  currency: string;
  productUrl: string;
  rates: NokBaseRates | undefined;
  platformParts: Array<string | undefined>;
}): TripComFlightOfferCandidate | undefined {
  const displayCurrency = input.currency.toUpperCase();
  const convertedNokAmount = convertToNok(input.amount, displayCurrency, input.rates);
  const isConvertedCurrency = convertedNokAmount !== undefined && displayCurrency !== "NOK";
  const displayAmount = convertedNokAmount ?? input.amount;
  const priceCurrency = convertedNokAmount !== undefined ? "NOK" : displayCurrency;

  return {
    shopName: "Trip",
    price: isConvertedCurrency ? formatApproxNokFlightPrice(displayAmount) : formatFlightPrice(displayAmount, priceCurrency),
    amount: displayAmount,
    sortAmount: convertedNokAmount ?? FLIGHT_STATIC_PRICE_SORT_AMOUNT,
    currency: priceCurrency,
    productUrl: input.productUrl,
    platform: [
      ...input.platformParts,
      isConvertedCurrency ? `Trip.com viser ${formatFlightPrice(input.amount, displayCurrency)}` : undefined,
    ].filter((part): part is string => part !== undefined && part.length > 0).join(", "),
  };
}

function buildTripComAirlineNameMap(value: unknown): Record<string, string> {
  const map: Record<string, string> = {};
  for (const airline of readRecordArray(value)) {
    const code = readStringValue(airline.code)?.toUpperCase() ??
      readStringValue(airline.airlineCode)?.toUpperCase();
    const name = readStringValue(airline.name) ??
      readStringValue(airline.airlineName) ??
      readStringValue(airline.shortName);
    if (code !== undefined && name !== undefined) map[code] = name;
  }
  return map;
}

function formatTripComItinerarySummary(
  itinerary: Record<string, unknown>,
  airlineNames: Record<string, string>,
): string | undefined {
  const journeys = readRecordArray(itinerary.journeyList);
  const parts = [
    formatTripComCarrierSummary(journeys, airlineNames),
    formatTripComStopsSummary(journeys),
    formatTripComTimeSummary(journeys),
  ].filter((part): part is string => part !== undefined && part.length > 0);
  return parts.length > 0 ? parts.join(", ") : undefined;
}

function formatTripComCarrierSummary(
  journeys: Array<Record<string, unknown>>,
  airlineNames: Record<string, string>,
): string | undefined {
  return formatFlightCarriersByLeg(journeys.map((journey) => {
    return readRecordArray(journey.transSectionList)
      .map((section) => {
        const flightInfo = isRecord(section.flightInfo) ? section.flightInfo : undefined;
        const code = readStringValue(flightInfo?.airlineCode)?.toUpperCase();
        return code !== undefined ? (airlineNames[code] ?? code) : undefined;
      })
      .filter((carrier): carrier is string => carrier !== undefined);
  }));
}

function formatTripComTimeSummary(journeys: Array<Record<string, unknown>>): string | undefined {
  const ranges = journeys
    .map((journey) => {
      const sections = readRecordArray(journey.transSectionList);
      const departure = readStringValue(sections[0]?.departDateTime)?.match(/\b(\d{2}:\d{2})/)?.[1];
      const arrival = readStringValue(sections[sections.length - 1]?.arriveDateTime)?.match(/\b(\d{2}:\d{2})/)?.[1];
      return departure !== undefined && arrival !== undefined ? `${departure}-${arrival}` : undefined;
    })
    .filter((range): range is string => range !== undefined);
  return ranges.length > 0 ? ranges.join(" / ") : undefined;
}

function formatTripComStopsSummary(journeys: Array<Record<string, unknown>>): string | undefined {
  if (journeys.length === 0) return undefined;
  const stopTexts = journeys
    .map(readTripComJourneyStopCount)
    .map((stopCount) => stopCount === 0 ? "direkte" : `${stopCount} stopp`);
  return uniqueStrings(stopTexts).join(" / ");
}

function dedupeTripComOfferCandidates(
  candidates: TripComFlightOfferCandidate[],
): TripComFlightOfferCandidate[] {
  const seen = new Set<string>();
  const uniqueCandidates: TripComFlightOfferCandidate[] = [];
  for (const candidate of candidates) {
    const key = [
      Math.round(candidate.sortAmount ?? candidate.amount),
      candidate.platform?.replace(/^Trip\.com (?:billigst|anbefalt),\s*/i, "") ?? "",
    ].join("|");
    if (seen.has(key)) continue;
    seen.add(key);
    uniqueCandidates.push(candidate);
  }
  return uniqueCandidates;
}

function buildTripComLowPricePayload(flightMeta: FlightSearchMeta): Record<string, unknown> {
  return {
    dCity: flightMeta.origin,
    aCity: flightMeta.destination,
    dDate: flightMeta.outboundDate,
    flightWayType: flightMeta.inboundDate !== undefined ? "RT" : "OW",
    departureAirport: "",
    arrivalAirport: "",
    cabinClass: "Economy",
    transferType: "ANY",
    searchInfo: {
      travelerNum: {
        adult: flightMeta.adults,
        child: flightMeta.children,
        infant: flightMeta.infants,
      },
    },
    abtList: [],
    offSet: 30,
    ...(flightMeta.inboundDate !== undefined ? { aDate: flightMeta.inboundDate, startInterval: 0, endInterval: 30, searchMode: "Compare" } : {}),
    Head: {
      Group: "Trip",
      Source: "ONLINE",
      Version: "3",
      Currency: TRIP_COM_DEFAULT_CURRENCY,
      Locale: "en-US",
      Language: "en",
      ClientID: "",
      PageId: "10320667452",
    },
  };
}

function extractTripComCalendarCandidate(
  resultData: Record<string, unknown>,
  flightMeta: FlightSearchMeta,
  resultUrl: string,
  airportLookup: FlightAirportCodeLookup,
  rates: NokBaseRates | undefined,
): TripComFlightOfferCandidate | undefined {
  const currency = readStringValue(resultData.currency) ?? TRIP_COM_DEFAULT_CURRENCY;
  const calendarItem = readRecordArray(resultData.lowPriceInCalenderDtoInfoList)
    .find((item) => isTripComCalendarItemMatchingSearch(item, flightMeta));
  const calendarAmount = readPositiveNumberValue(calendarItem?.currencyPrice);
  const amount = calendarAmount;
  if (amount === undefined) return undefined;

  const candidate = toTripComOfferCandidate({
    amount,
    currency,
    productUrl: resultUrl,
    rates,
    platformParts: [
      "indikativ kalenderpris",
      flightMeta.inboundDate !== undefined ? "tur/retur" : "én vei",
      formatFlightAirportScopeText(flightMeta, airportLookup),
    ],
  });
  return candidate !== undefined
    ? { ...candidate, shopName: "Trip kalender" }
    : undefined;
}

function isTripComCalendarItemMatchingSearch(
  item: Record<string, unknown>,
  flightMeta: FlightSearchMeta,
): boolean {
  if (formatPanFlightsEpochDate(readNumberValue(item.dDate)) !== flightMeta.outboundDate) return false;
  if (flightMeta.inboundDate === undefined) return true;
  return formatPanFlightsEpochDate(readNumberValue(item.aDate)) === flightMeta.inboundDate;
}

async function fetchNokBaseRates(): Promise<NokBaseRates | undefined> {
  if (nokBaseRatesPromise === undefined) {
    nokBaseRatesPromise = userscriptJsonRequest(EXCHANGE_RATES_URL, {
      headers: { Accept: "application/json" },
      credentials: "omit",
    }).then(readNokBaseRates, () => undefined);
  }
  return nokBaseRatesPromise;
}

function readNokBaseRates(value: unknown): NokBaseRates | undefined {
  if (!isRecord(value) || value.result !== "success" || !isRecord(value.rates)) return undefined;

  const rates: Record<string, number> = {};
  for (const [currency, rate] of Object.entries(value.rates)) {
    if (typeof rate === "number" && Number.isFinite(rate) && rate > 0) {
      rates[currency.toUpperCase()] = rate;
    }
  }
  if (Object.keys(rates).length === 0) return undefined;

  const updatedAt = readStringValue(value.time_last_update_utc);
  return updatedAt !== undefined ? { rates, updatedAt } : { rates };
}

function convertToNok(amount: number, currency: string, rates: NokBaseRates | undefined): number | undefined {
  const normalizedCurrency = currency.toUpperCase();
  if (normalizedCurrency === "NOK") return Math.round(amount);
  const rate = rates?.rates[normalizedCurrency];
  if (typeof rate === "number" && Number.isFinite(rate) && rate > 0) return amount / rate;
  return undefined;
}

async function findSkyscannerFlightPriceMatchOffer(
  flightMeta: FlightSearchMeta,
  routeTitle: string,
  searchDetails: string,
  airportLookup: FlightAirportCodeLookup,
): Promise<PriceMatchOffer | undefined> {
  const [originPlace, destinationPlace] = await Promise.all([
    fetchSkyscannerFlightPlace(flightMeta.origin, "inputorigin", flightMeta.originScope),
    fetchSkyscannerFlightPlace(flightMeta.destination, "inputdestination", flightMeta.destinationScope),
  ]);
  if (originPlace === undefined || destinationPlace === undefined) return undefined;
  // Bruk kildens faktiske by-ID (f.eks. CSHA), aldri flyplasskoden for et bysøk.
  const places = { origin: originPlace.skyId, destination: destinationPlace.skyId };
  const resultUrl = buildSkyscannerFlightSearchUrl(flightMeta, "best", places);
  const { candidates, searchComplete } = await fetchCachedSkyscannerFlightOfferCandidates(flightMeta, resultUrl, airportLookup);
  const candidate = candidates[0];
  if (candidate === undefined) return undefined;

  return {
    source: "skyscanner",
    sourceName: "Skyscanner",
    details: searchDetails,
    matchedExactProduct: true,
    shopName: candidate.shopName,
    price: candidate.price,
    amount: candidate.amount,
    sortAmount: candidate.sortAmount ?? candidate.amount,
    currency: candidate.currency,
    productName: routeTitle,
    productUrl: resultUrl,
    offerUrl: resultUrl,
    ...(candidate.durationText !== undefined ? { durationText: candidate.durationText } : {}),
    ...(candidate.flightLegs !== undefined ? { flightLegs: candidate.flightLegs } : {}),
    ...(candidate.durationMinutes !== undefined ? { durationMinutes: candidate.durationMinutes } : {}),
    ...(searchComplete ? {} : { searchIncomplete: true }),
    flightSortVariants: buildFlightSortVariants({
      cheapestPool: candidates,
      fastestPool: candidates,
      buildUrl: (mode) => buildSkyscannerFlightSearchUrl(flightMeta, mode, places),
    }),
    alternatives: candidates.map(({ productUrl: _productUrl, ...alternative }) => alternative),
  };
}

function fetchCachedSkyscannerFlightOfferCandidates(
  flightMeta: FlightSearchMeta,
  resultUrl: string,
  airportLookup: FlightAirportCodeLookup,
): Promise<SkyscannerFlightOfferSearchResult> {
  const cacheKey = buildSkyscannerFlightOfferCacheKey(flightMeta, airportLookup);
  const cachedEntry = skyscannerFlightOfferCache.get(cacheKey);
  const now = Date.now();
  if (cachedEntry !== undefined && cachedEntry.expiresAt > now) return cachedEntry.promise;

  const entry: TimedPromiseCacheEntry<SkyscannerFlightOfferSearchResult> = {
    expiresAt: now + SKYSCANNER_FLIGHT_OFFER_CACHE_TTL_MS,
    promise: fetchUncachedSkyscannerFlightOfferCandidates(flightMeta, resultUrl, airportLookup),
  };
  entry.promise.then(
    (result) => {
      // Umodne søk caches ikke, slik at modningsrundene henter ferskt resultat.
      entry.expiresAt = result.searchComplete
        ? Date.now() + (result.candidates.length > 0 ? SKYSCANNER_FLIGHT_OFFER_CACHE_TTL_MS : SKYSCANNER_EMPTY_FLIGHT_OFFER_CACHE_TTL_MS)
        : Date.now();
    },
    () => {
      if (skyscannerFlightOfferCache.get(cacheKey) === entry) skyscannerFlightOfferCache.delete(cacheKey);
    },
  );
  skyscannerFlightOfferCache.set(cacheKey, entry);
  return entry.promise;
}

async function fetchUncachedSkyscannerFlightOfferCandidates(
  flightMeta: FlightSearchMeta,
  resultUrl: string,
  airportLookup: FlightAirportCodeLookup,
): Promise<SkyscannerFlightOfferSearchResult> {
  const apiResult = await fetchSkyscannerFlightSearchCandidates(flightMeta, resultUrl, airportLookup);
  if (apiResult.candidates.length > 0 || hasFlightSearchResultFilters(flightMeta)) return apiResult;

  const calendarCandidate = await fetchSkyscannerFlightCalendarCandidate(flightMeta, resultUrl);
  return {
    candidates: calendarCandidate !== undefined ? [calendarCandidate] : [],
    searchComplete: apiResult.searchComplete,
  };
}

function buildSkyscannerFlightOfferCacheKey(
  flightMeta: FlightSearchMeta,
  airportLookup: FlightAirportCodeLookup,
): string {
  return [
    buildFlightSearchMetaKey(flightMeta),
    [...collectEquivalentFlightAirportCodes(flightMeta.origin, airportLookup)].sort().join(","),
    [...collectEquivalentFlightAirportCodes(flightMeta.destination, airportLookup)].sort().join(","),
  ].join("|");
}

async function fetchSkyscannerFlightSearchCandidates(
  flightMeta: FlightSearchMeta,
  resultUrl: string,
  airportLookup: FlightAirportCodeLookup,
): Promise<SkyscannerFlightOfferSearchResult> {
  const [originPlace, destinationPlace] = await Promise.all([
    fetchSkyscannerFlightPlace(flightMeta.origin, "inputorigin", flightMeta.originScope),
    fetchSkyscannerFlightPlace(flightMeta.destination, "inputdestination", flightMeta.destinationScope),
  ]);
  if (originPlace === undefined || destinationPlace === undefined) return { candidates: [], searchComplete: true };

  const headers = buildSkyscannerWebSearchHeaders(resultUrl);
  let latestResult = await requestSkyscannerFlightSearch(
    buildSkyscannerFlightSearchPayload(flightMeta, originPlace, destinationPlace),
    headers,
  );
  if (latestResult === undefined) return { candidates: [], searchComplete: true };

  for (let attempt = 0; attempt < SKYSCANNER_WEB_SEARCH_POLL_ATTEMPTS; attempt++) {
    const context = isRecord(latestResult.context) ? latestResult.context : undefined;
    const status = readStringValue(context?.status)?.toLowerCase();
    const sessionId = readStringValue(context?.sessionId);
    if (status === "complete" || sessionId === undefined) break;

    await sleep(SKYSCANNER_WEB_SEARCH_POLL_INTERVAL_MS);
    const pollResult = await pollSkyscannerFlightSearch(sessionId, headers);
    if (pollResult !== undefined) latestResult = pollResult;
  }

  const finalContext = isRecord(latestResult.context) ? latestResult.context : undefined;
  const finalStatus = readStringValue(finalContext?.status)?.toLowerCase();
  const searchComplete = finalStatus === undefined || finalStatus === "complete";
  const candidates = extractSkyscannerFlightSearchCandidates(latestResult, flightMeta, airportLookup, resultUrl);
  // Behold bagasjekravene også når ingen priser oppfyller dem.
  return { candidates, searchComplete };
}

function requestSkyscannerFlightSearch(
  payload: Record<string, unknown>,
  headers: Record<string, string>,
): Promise<Record<string, unknown> | undefined> {
  return userscriptJsonRequest(SKYSCANNER_WEB_UNIFIED_SEARCH_ENDPOINT, {
    method: "POST",
    headers,
    body: JSON.stringify(payload),
    // Send Skyscanner-cookies (PerimeterX _pxvid) slik at bot-vakten slipper oss gjennom.
    credentials: "include",
    timeoutMs: 30000,
  }).then((value) => isRecord(value) ? value : undefined);
}

function pollSkyscannerFlightSearch(
  sessionId: string,
  headers: Record<string, string>,
): Promise<Record<string, unknown> | undefined> {
  return userscriptJsonRequest(`${SKYSCANNER_WEB_UNIFIED_SEARCH_ENDPOINT}${encodeURIComponent(sessionId)}`, {
    headers,
    credentials: "include",
    timeoutMs: 30000,
  }).then((value) => isRecord(value) ? value : undefined);
}

function buildSkyscannerWebSearchHeaders(resultUrl: string): Record<string, string> {
  const viewId = createRandomRequestId();
  return {
    ...SKYSCANNER_WEB_SEARCH_HEADERS,
    Referer: resultUrl,
    "X-Skyscanner-Traveller-Context": createRandomRequestId(),
    "X-Skyscanner-TrustedFunnelId": viewId,
    "X-Skyscanner-ViewId": viewId,
  };
}

function createRandomRequestId(): string {
  if (typeof globalThis.crypto?.randomUUID === "function") return globalThis.crypto.randomUUID();
  return `${Date.now().toString(36)}-${Math.random().toString(36).slice(2)}`;
}

function buildSkyscannerFlightSearchPayload(
  flightMeta: FlightSearchMeta,
  originPlace: SkyscannerFlightPlace,
  destinationPlace: SkyscannerFlightPlace,
): Record<string, unknown> {
  const legs = [
    buildSkyscannerFlightSearchLeg(originPlace, destinationPlace, flightMeta.outboundDate, destinationPlace.placeOfStayEntityId),
  ];
  if (flightMeta.inboundDate !== undefined) {
    legs.push(buildSkyscannerFlightSearchLeg(destinationPlace, originPlace, flightMeta.inboundDate));
  }

  const searchOptions = buildSkyscannerSearchOptions(flightMeta);
  return {
    cabinClass: buildSkyscannerCabinClass(flightMeta),
    childAges: [...readFlightChildAges(flightMeta), ...Array.from({ length: flightMeta.infants }, () => FLIGHT_INFANT_AGE)],
    adults: flightMeta.adults,
    legs,
    ...(searchOptions !== undefined ? { options: searchOptions } : {}),
  };
}

function buildSkyscannerFlightSearchLeg(
  originPlace: SkyscannerFlightPlace,
  destinationPlace: SkyscannerFlightPlace,
  date: string,
  placeOfStayEntityId?: string,
): Record<string, unknown> {
  const dateParts = splitIsoDateParts(date);
  return {
    legOrigin: { "@type": "entity", entityId: originPlace.entityId },
    legDestination: { "@type": "entity", entityId: destinationPlace.entityId },
    dates: {
      "@type": "date",
      year: dateParts.year,
      month: dateParts.month,
      day: dateParts.day,
    },
    ...(placeOfStayEntityId !== undefined ? { placeOfStay: placeOfStayEntityId } : {}),
  };
}

function extractSkyscannerFlightSearchCandidates(
  resultData: Record<string, unknown>,
  flightMeta: FlightSearchMeta,
  airportLookup: FlightAirportCodeLookup,
  fallbackUrl: string,
): SkyscannerFlightOfferCandidate[] {
  const itineraries = isRecord(resultData.itineraries) ? resultData.itineraries : undefined;
  if (itineraries === undefined) return [];

  const candidates: SkyscannerFlightOfferCandidate[] = [];
  for (const result of readRecordValues(itineraries.results)) {
    if (!isSkyscannerFlightMatchingSearch(result, flightMeta, airportLookup)) continue;
    if (result.isSelfTransfer === true && result.isProtectedSelfTransfer !== true) continue;

    const legSummaries = readSkyscannerFlightLegSummaries(result);
    if (exceedsFlightMaxStops(flightMeta, legSummaries.map((leg) => leg.stopCount))) continue;
    if (exceedsFlightMaxDuration(flightMeta, legSummaries.map((leg) => leg.durationMinutes))) continue;

    const score = readNumberValue(result.score);
    const tripSummary = formatSkyscannerFlightTripSummary(result);
    const tags = readSkyscannerResultTags(result);
    const tagSummary = tags.includes("cheapest") ? "billigst" : undefined;
    const durationText = formatFlightLegDurationsWithStopsText(legSummaries);
    const flightLegs = legSummaries.map((leg) => buildFlightLegDetails(leg, leg.carrierNames));
    const platform = [tripSummary, tagSummary]
      .filter((part): part is string => part !== undefined && part.length > 0)
      .join(", ");

    // Én rad per itinerær (som Skyscanners egen liste); billigste pricing option er kortprisen.
    let bestPricingOption: Record<string, unknown> | undefined;
    let bestAmount: number | undefined;
    for (const pricingOption of readSkyscannerPricingOptions(result)) {
      if (!isSkyscannerPricingOptionMatchingBaggage(pricingOption, flightMeta)) continue;
      const amount = readSkyscannerPricingOptionAmount(pricingOption, result);
      if (amount === undefined) continue;
      if (bestAmount === undefined || amount < bestAmount) {
        bestAmount = amount;
        bestPricingOption = pricingOption;
      }
    }
    if (bestPricingOption === undefined || bestAmount === undefined) continue;

    const durationMinutes = sumFlightLegMinutes(legSummaries.map((leg) => leg.durationMinutes));
    candidates.push({
      shopName: readSkyscannerAgentName(bestPricingOption, itineraries) ?? "Skyscanner",
      price: formatNokFlightPrice(bestAmount),
      amount: bestAmount,
      sortAmount: bestAmount,
      currency: "NOK",
      productUrl: readSkyscannerPricingOptionUrl(bestPricingOption, fallbackUrl),
      ...(score !== undefined ? { score } : {}),
      ...(durationText !== undefined ? { durationText } : {}),
      ...(flightLegs.length > 0 ? { flightLegs } : {}),
      ...(durationMinutes !== undefined ? { durationMinutes } : {}),
      ...(platform.length > 0 ? { platform } : {}),
    });
  }

  return limitFlightCandidates(
    dedupeSkyscannerOfferCandidates(candidates).sort(compareSkyscannerOfferCandidates),
    FLIGHT_OFFER_CANDIDATE_LIMIT,
  );
}

function readSkyscannerResultTags(result: Record<string, unknown>): string[] {
  return Array.isArray(result.tags)
    ? result.tags.filter(isString).map((tag) => tag.toLowerCase())
    : [];
}

function readSkyscannerPricingOptions(result: Record<string, unknown>): Array<Record<string, unknown>> {
  return readRecordArray(result.pricingOptions).filter((pricingOption) => {
    const price = isRecord(pricingOption.price) ? pricingOption.price : undefined;
    const status = readStringValue(price?.updateStatus)?.toLowerCase();
    return status === undefined || status === "current";
  });
}

function readSkyscannerPricingOptionAmount(
  pricingOption: Record<string, unknown>,
  result: Record<string, unknown>,
): number | undefined {
  const optionPrice = isRecord(pricingOption.price) ? pricingOption.price : undefined;
  const resultPrice = isRecord(result.price) ? result.price : undefined;
  return readPositiveNumberValue(optionPrice?.amount) ??
    readPositiveNumberValue(resultPrice?.raw);
}

function readSkyscannerPricingOptionUrl(pricingOption: Record<string, unknown>, fallbackUrl: string): string {
  for (const item of readRecordArray(pricingOption.items)) {
    const url = readStringValue(item.url);
    if (url === undefined) continue;

    const parsedUrl = parseUrlWithBase(url, "https://www.skyscanner.no");
    if (parsedUrl !== undefined) return parsedUrl.toString();
  }
  return fallbackUrl;
}

function readSkyscannerAgentName(
  pricingOption: Record<string, unknown>,
  itineraries: Record<string, unknown>,
): string | undefined {
  const agentId = readSkyscannerPricingOptionAgentId(pricingOption);
  if (agentId === undefined) return undefined;

  const agent = readRecordArray(itineraries.agents)
    .find((candidateAgent) => readStringValue(candidateAgent.id) === agentId);
  return readStringValue(agent?.name) ?? agentId;
}

function readSkyscannerPricingOptionAgentId(pricingOption: Record<string, unknown>): string | undefined {
  const itemAgentId = readRecordArray(pricingOption.items)
    .map((item) => readStringValue(item.agentId))
    .find((agentId): agentId is string => agentId !== undefined);
  if (itemAgentId !== undefined) return itemAgentId;

  return Array.isArray(pricingOption.agentIds)
    ? pricingOption.agentIds.map(readStringValue).find((agentId): agentId is string => agentId !== undefined)
    : undefined;
}

function compareSkyscannerOfferCandidates(
  left: SkyscannerFlightOfferCandidate,
  right: SkyscannerFlightOfferCandidate,
): number {
  const scoreDifference = (right.score ?? 0) - (left.score ?? 0);
  if (Math.abs(scoreDifference) > 0.000001) return scoreDifference;
  return left.amount - right.amount;
}

function isSkyscannerFlightMatchingSearch(
  result: Record<string, unknown>,
  flightMeta: FlightSearchMeta,
  airportLookup: FlightAirportCodeLookup,
): boolean {
  const legs = readSkyscannerFlightLegSummaries(result);
  const outboundLeg = legs[0];
  if (
    outboundLeg === undefined ||
    !isSkyscannerFlightLegMatch(outboundLeg, flightMeta.origin, flightMeta.destination, airportLookup, flightMeta.outboundDate)
  ) {
    return false;
  }

  if (flightMeta.inboundDate === undefined) return true;

  const inboundLeg = legs[1];
  return inboundLeg !== undefined &&
    isSkyscannerFlightLegMatch(inboundLeg, flightMeta.destination, flightMeta.origin, airportLookup, flightMeta.inboundDate);
}

function isSkyscannerFlightLegMatch(
  leg: SkyscannerFlightLegSummary,
  origin: string,
  destination: string,
  airportLookup: FlightAirportCodeLookup,
  date: string,
): boolean {
  return collectEquivalentFlightAirportCodes(origin, airportLookup).has(leg.origin) &&
    collectEquivalentFlightAirportCodes(destination, airportLookup).has(leg.destination) &&
    leg.departureDate === date;
}

function readSkyscannerFlightLegSummaries(result: Record<string, unknown>): SkyscannerFlightLegSummary[] {
  return readRecordArray(result.legs)
    .map((leg): SkyscannerFlightLegSummary | undefined => {
      const origin = readSkyscannerLegPlaceCode(isRecord(leg.origin) ? leg.origin : undefined);
      const destination = readSkyscannerLegPlaceCode(isRecord(leg.destination) ? leg.destination : undefined);
      if (origin === undefined || destination === undefined) return undefined;

      const carriers = isRecord(leg.carriers) ? leg.carriers : undefined;
      const departureTime = readStringValue(leg.departure);
      const arrivalTime = readStringValue(leg.arrival);
      const durationMinutes = readPositiveNumberValue(leg.durationInMinutes);
      return {
        origin,
        destination,
        ...(departureTime !== undefined ? { departureDate: departureTime.slice(0, 10), departureTime } : {}),
        ...(arrivalTime !== undefined ? { arrivalTime } : {}),
        ...(durationMinutes !== undefined ? { durationMinutes } : {}),
        stopCount: readNonNegativeIntegerValue(leg.stopCount) ?? 0,
        ...optionalRoute(formatFlightLegRoute(
          readRecordArray(leg.segments).map((segment) => ({
            origin: readSkyscannerLegPlaceCode(isRecord(segment.origin) ? segment.origin : undefined),
            destination: readSkyscannerLegPlaceCode(isRecord(segment.destination) ? segment.destination : undefined),
          })),
          readNonNegativeIntegerValue(leg.stopCount),
        )),
        carrierNames: readRecordArray(carriers?.marketing)
          .map((carrier) => readStringValue(carrier.name))
          .filter((carrierName): carrierName is string => carrierName !== undefined),
      };
    })
    .filter((leg): leg is SkyscannerFlightLegSummary => leg !== undefined);
}

function readSkyscannerLegPlaceCode(place: Record<string, unknown> | undefined): string | undefined {
  return readIataCodeValue(place?.displayCode) ?? readIataCodeValue(place?.id);
}

function formatSkyscannerFlightTripSummary(result: Record<string, unknown>): string | undefined {
  const legs = readSkyscannerFlightLegSummaries(result);
  const parts = [
    formatFlightCarriersByLeg(legs.map((leg) => leg.carrierNames)),
    formatSkyscannerFlightStops(legs),
    formatSkyscannerFlightTimeSummary(legs),
  ].filter((part): part is string => part !== undefined && part.length > 0);
  return parts.length > 0 ? parts.join(", ") : undefined;
}

function formatSkyscannerFlightStops(legs: SkyscannerFlightLegSummary[]): string | undefined {
  if (legs.length === 0) return undefined;
  if (legs.every((leg) => leg.stopCount === 0)) return "direkte";
  return legs.map((leg) => leg.stopCount === 0 ? "direkte" : `${leg.stopCount} stopp`).join(" / ");
}

function formatSkyscannerFlightTimeSummary(legs: SkyscannerFlightLegSummary[]): string | undefined {
  const ranges = legs
    .map((leg) => {
      const departureClock = formatMomondoFlightClock(leg.departureTime);
      const arrivalClock = formatMomondoFlightClock(leg.arrivalTime);
      return departureClock !== undefined && arrivalClock !== undefined ? `${departureClock}-${arrivalClock}` : undefined;
    })
    .filter((range): range is string => range !== undefined);
  return ranges.length > 0 ? ranges.join(" / ") : undefined;
}

function readCurrentSkyscannerVisiblePriceKey(): string {
  return extractSkyscannerVisibleOfferCandidates(window.location.href)
    .slice(0, 5)
    .map((candidate) => `${Math.round(candidate.amount)}:${candidate.platform ?? ""}`)
    .join(";");
}

function extractSkyscannerVisibleOfferCandidates(productUrl: string): SkyscannerFlightOfferCandidate[] {
  const text = (document.body?.innerText ?? "").replace(/\u00a0/g, " ");
  const candidates = [
    ...extractSkyscannerVisibleOfferCandidatesFromPattern(text, /(\d+)\s+tilbud\s+fra\s+(\d[\d\s]*)\s*kr\b/gi, productUrl),
  ];

  if (candidates.length === 0) {
    candidates.push(...extractSkyscannerFallbackVisibleOfferCandidates(text, productUrl));
  }

  return dedupeSkyscannerOfferCandidates(candidates).sort((left, right) => left.amount - right.amount);
}

function extractSkyscannerVisibleOfferCandidatesFromPattern(
  text: string,
  pattern: RegExp,
  productUrl: string,
): SkyscannerFlightOfferCandidate[] {
  const candidates: SkyscannerFlightOfferCandidate[] = [];
  for (const match of text.matchAll(pattern)) {
    const offerCount = readPositiveIntegerValue(match[1]);
    const amount = readPositiveNumberValue(match[2]);
    if (amount === undefined) continue;

    candidates.push({
      shopName: "Skyscanner",
      price: formatNokFlightPrice(amount),
      amount,
      sortAmount: amount,
      currency: "NOK",
      productUrl,
      platform: [
        "synlig treffliste",
        offerCount !== undefined ? `${offerCount} tilbud` : undefined,
      ].filter((part): part is string => part !== undefined).join(", "),
    });
  }
  return candidates;
}

function extractSkyscannerFallbackVisibleOfferCandidates(text: string, productUrl: string): SkyscannerFlightOfferCandidate[] {
  const candidates: SkyscannerFlightOfferCandidate[] = [];
  const pattern = /\b(\d[\d\s]{0,8})\s*kr\b/gi;
  for (const match of text.matchAll(pattern)) {
    const amount = readPositiveNumberValue(match[1]);
    if (amount === undefined) continue;

    const index = match.index ?? 0;
    const context = text.slice(Math.max(0, index - 160), Math.min(text.length, index + 160));
    if (!/\b(?:tilbud|se mer|vis tilbud|detaljer)\b/i.test(context)) continue;

    candidates.push({
      shopName: "Skyscanner",
      price: formatNokFlightPrice(amount),
      amount,
      sortAmount: amount,
      currency: "NOK",
      productUrl,
      platform: "synlig treffliste",
    });
  }
  return candidates;
}

function dedupeSkyscannerOfferCandidates(candidates: SkyscannerFlightOfferCandidate[]): SkyscannerFlightOfferCandidate[] {
  const seen = new Set<string>();
  const uniqueCandidates: SkyscannerFlightOfferCandidate[] = [];
  for (const candidate of candidates) {
    const key = `${candidate.shopName}|${Math.round(candidate.amount)}|${candidate.platform ?? ""}`;
    if (seen.has(key)) continue;
    seen.add(key);
    uniqueCandidates.push(candidate);
  }
  return uniqueCandidates;
}

async function fetchSkyscannerFlightCalendarCandidate(
  flightMeta: FlightSearchMeta,
  resultUrl: string,
): Promise<SkyscannerFlightOfferCandidate | undefined> {
  const [originPlace, destinationPlace] = await Promise.all([
    fetchSkyscannerFlightPlace(flightMeta.origin, "inputorigin", flightMeta.originScope),
    fetchSkyscannerFlightPlace(flightMeta.destination, "inputdestination", flightMeta.destinationScope),
  ]);
  if (originPlace === undefined || destinationPlace === undefined) return undefined;

  return await fetchSkyscannerCalendarCandidate(flightMeta, resultUrl, originPlace.entityId, destinationPlace.entityId, true) ??
    fetchSkyscannerCalendarCandidate(flightMeta, resultUrl, originPlace.entityId, destinationPlace.entityId, false);
}

async function fetchSkyscannerFlightPlace(
  iataCode: string,
  endpoint: "inputorigin" | "inputdestination",
  scope?: FlightPlaceScope,
): Promise<SkyscannerFlightPlace | undefined> {
  const [airportPlaces, cityPlaces] = await Promise.all([
    fetchSkyscannerFlightPlaces(iataCode, endpoint, "AIRPORT"),
    fetchSkyscannerFlightPlaces(iataCode, endpoint, "CITY"),
  ]);
  return selectSkyscannerFlightPlace(iataCode, airportPlaces, cityPlaces, scope,
    STATIC_FLIGHT_METROPOLITAN_AIRPORTS[iataCode.toUpperCase()] !== undefined);
}

async function fetchSkyscannerFlightPlaces(
  iataCode: string,
  endpoint: "inputorigin" | "inputdestination",
  placeType: "AIRPORT" | "CITY",
): Promise<SkyscannerFlightPlace[]> {
  const cacheKey = `${endpoint}|${placeType}|${iataCode.toUpperCase()}`;
  const cachedEntry = skyscannerFlightPlaceCache.get(cacheKey);
  const now = Date.now();
  if (cachedEntry !== undefined && cachedEntry.expiresAt > now) return cachedEntry.promise;

  const entry: TimedPromiseCacheEntry<SkyscannerFlightPlace[]> = {
    expiresAt: now + SKYSCANNER_FLIGHT_PLACE_CACHE_TTL_MS,
    promise: fetchUncachedSkyscannerFlightPlaces(iataCode, endpoint, placeType),
  };
  entry.promise.then(
    (places) => {
      entry.expiresAt = Date.now() + (places.length > 0 ? SKYSCANNER_FLIGHT_PLACE_CACHE_TTL_MS : SKYSCANNER_EMPTY_FLIGHT_PLACE_CACHE_TTL_MS);
    },
    () => {
      if (skyscannerFlightPlaceCache.get(cacheKey) === entry) skyscannerFlightPlaceCache.delete(cacheKey);
    },
  );
  skyscannerFlightPlaceCache.set(cacheKey, entry);
  return entry.promise;
}

async function fetchUncachedSkyscannerFlightPlaces(
  iataCode: string,
  endpoint: "inputorigin" | "inputdestination",
  placeType: "AIRPORT" | "CITY",
): Promise<SkyscannerFlightPlace[]> {
  const params = new URLSearchParams({ query: iataCode, placeTypes: placeType });
  const value = await userscriptJsonRequest(`${SKYSCANNER_FENRYR_BASE_URL}/${endpoint}?${params.toString()}`, {
    headers: SKYSCANNER_HTTP_HEADERS,
    credentials: "include",
  });
  return isRecord(value) ? readSkyscannerFlightPlaces(value) : [];
}

function readSkyscannerFlightPlaces(value: Record<string, unknown>): SkyscannerFlightPlace[] {
  const places: SkyscannerFlightPlace[] = [];
  for (const suggestion of readRecordArray(value.inputSuggest)) {
    const navigation = isRecord(suggestion.navigation) ? suggestion.navigation : undefined;
    const flightParams = isRecord(navigation?.relevantFlightParams) ? navigation.relevantFlightParams : undefined;
    const entityId = readStringValue(flightParams?.entityId) ?? readStringValue(navigation?.entityId);
    const skyId = readStringValue(flightParams?.skyId)?.toUpperCase();
    const flightPlaceType = readStringValue(flightParams?.flightPlaceType)?.toUpperCase();
    if (entityId === undefined || skyId === undefined || (flightPlaceType !== "AIRPORT" && flightPlaceType !== "CITY")) continue;

    const hotelParams = isRecord(navigation?.relevantHotelParams) ? navigation.relevantHotelParams : undefined;
    const placeOfStayEntityId = readStringValue(hotelParams?.entityId);
    places.push({
      entityId,
      skyId,
      flightPlaceType,
      ...(placeOfStayEntityId !== undefined ? { placeOfStayEntityId } : {}),
    });
  }
  return places;
}

async function fetchSkyscannerCalendarCandidate(
  flightMeta: FlightSearchMeta,
  resultUrl: string,
  originEntityId: string,
  destinationEntityId: string,
  isDirect: boolean,
): Promise<SkyscannerFlightOfferCandidate | undefined> {
  const pickDate = flightMeta.inboundDate ?? flightMeta.outboundDate;
  const value = await userscriptJsonRequest(`${SKYSCANNER_FENRYR_BASE_URL}/pricecalendar/explore`, {
    method: "POST",
    headers: {
      ...SKYSCANNER_HTTP_HEADERS,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      headers: SKYSCANNER_CALENDAR_HEADERS,
      originId: originEntityId,
      destinationId: destinationEntityId,
      calendarStartDate: buildSkyscannerCalendarStartDate(flightMeta),
      isDirect,
      tripType: flightMeta.inboundDate !== undefined ? "TRIP_TYPE_RETURN" : "TRIP_TYPE_ONEWAY",
      isFixedDeparture: flightMeta.inboundDate !== undefined,
    }),
    credentials: "include",
  });
  if (!isRecord(value)) return undefined;

  const day = readRecordArray(value.days).find((candidateDay) => readStringValue(candidateDay.day) === pickDate);
  const flightPrice = isRecord(day?.flightPrice) ? day.flightPrice : undefined;
  const money = readSkyscannerMoney(flightPrice);
  if (money === undefined) return undefined;

  return {
    shopName: "Skyscanner kalender",
    price: formatFlightPrice(money.amount, money.currency),
    amount: money.amount,
    sortAmount: money.amount,
    currency: money.currency,
    productUrl: resultUrl,
    platform: [
      "indikativ kalenderpris",
      isDirect ? "direkte reiser" : "alle reiser",
      flightMeta.inboundDate !== undefined ? "tur/retur" : "én vei",
    ].join(", "),
  };
}

function buildSkyscannerCalendarStartDate(flightMeta: FlightSearchMeta): string {
  return flightMeta.inboundDate !== undefined
    ? flightMeta.outboundDate
    : `${flightMeta.outboundDate.slice(0, 8)}01`;
}

function readSkyscannerMoney(value: Record<string, unknown> | undefined): { amount: number; currency: string } | undefined {
  if (value === undefined) return undefined;
  const rawAmount = readPositiveNumberValue(value.amount);
  if (rawAmount === undefined) return undefined;

  const currency = readStringValue(value.currencyCode) ?? "NOK";
  const unit = readStringValue(value.unit);
  const amount = unit === "UNIT_CENTI"
    ? rawAmount / 100
    : unit === "UNIT_MILLI"
      ? rawAmount / 1000
      : unit === "UNIT_MICRO"
        ? rawAmount / 1000000
        : rawAmount;
  return amount > 0 ? { amount, currency } : undefined;
}

function readCurrentMomondoFlightSearchUrl(flightMeta: FlightSearchMeta): string | undefined {
  const parsedUrl = parseUrl(window.location.href);
  if (parsedUrl === undefined) return undefined;

  const currentMeta = extractMomondoFlightSearchMeta(parsedUrl);
  return currentMeta !== undefined && isSameFlightSearchMeta(currentMeta, flightMeta)
    ? parsedUrl.toString()
    : undefined;
}

function isSameFlightSearchMeta(left: FlightSearchMeta, right: FlightSearchMeta): boolean {
  return left.origin === right.origin &&
    left.destination === right.destination &&
    left.originScope === right.originScope &&
    left.destinationScope === right.destinationScope &&
    left.outboundDate === right.outboundDate &&
    left.inboundDate === right.inboundDate &&
    left.adults === right.adults &&
    left.youths === right.youths &&
    left.children === right.children &&
    left.infants === right.infants &&
    (left.cabinClass ?? "economy") === (right.cabinClass ?? "economy");
}

function readMomondoFlightSortMode(url: string): MomondoFlightSortMode | undefined {
  const sortMode = parseUrl(url)?.searchParams.get("sort");
  return sortMode === "price_a" || sortMode === "bestflight_a" || sortMode === "duration_a" ? sortMode : undefined;
}

function readCurrentMomondoVisibleBestPrice(flightMeta: FlightSearchMeta): number | undefined {
  if (hasFlightSearchResultFilters(flightMeta)) return undefined;
  const parsedUrl = parseUrl(window.location.href);
  if (parsedUrl === undefined || readCurrentMomondoFlightSearchUrl(flightMeta) === undefined) return undefined;
  if (readMomondoFlightSortMode(parsedUrl.toString()) !== "bestflight_a") return undefined;

  const text = document.body?.innerText;
  if (text === undefined || text.length === 0) return undefined;

  const sections = text.match(/\bBest\b[\s\S]{0,900}?(?=\bBest\b|\bBilligst\b|\bCheapest\b|\bRaskest\b|\bFastest\b|$)/gi) ?? [];
  for (const section of sections) {
    const normalized = section.replace(/\u00a0/g, " ").replace(/\s+/g, " ").trim();
    if (!/\b(?:Velg|Select)\b/i.test(normalized)) continue;
    if (/\b(?:Annonse|Ad)\b/i.test(normalized)) continue;

    const prices = readMomondoVisibleNokAmounts(normalized);
    const amount = prices[prices.length - 1];
    if (amount !== undefined) return amount;
  }

  return undefined;
}

function readCurrentMomondoVisibleBestPriceForCurrentPage(): number | undefined {
  const parsedUrl = parseUrl(window.location.href);
  if (parsedUrl === undefined) return undefined;

  if (!isMomondoFlightSearchPage(parsedUrl) || readMomondoFlightSortMode(parsedUrl.toString()) !== "bestflight_a") return undefined;
  const flightMeta = extractMomondoFlightSearchMeta(parsedUrl);
  if (flightMeta === undefined || hasFlightSearchResultFilters(flightMeta)) return undefined;

  const text = document.body?.innerText;
  if (text === undefined || text.length === 0) return undefined;

  const sections = text.match(/\bBest\b[\s\S]{0,900}?(?=\bBest\b|\bBilligst\b|\bCheapest\b|\bRaskest\b|\bFastest\b|$)/gi) ?? [];
  for (const section of sections) {
    const normalized = section.replace(/\u00a0/g, " ").replace(/\s+/g, " ").trim();
    if (!/\b(?:Velg|Select)\b/i.test(normalized)) continue;
    if (/\b(?:Annonse|Ad)\b/i.test(normalized)) continue;

    const prices = readMomondoVisibleNokAmounts(normalized);
    const amount = prices[prices.length - 1];
    if (amount !== undefined) return amount;
  }

  return undefined;
}

function readCurrentMomondoVisiblePriceKey(): string {
  const currentUrl = parseUrl(window.location.href);
  const meta = currentUrl === undefined ? undefined : extractMomondoFlightSearchMeta(currentUrl);
  if (meta?.dateFlex !== undefined) {
    const visible = readCurrentMomondoFlexibleDateOptions(meta, listFlightDateFlexCombinations(meta, meta.dateFlex));
    return JSON.stringify(visible);
  }
  return String(readCurrentMomondoVisibleBestPriceForCurrentPage() ?? "");
}

function isMomondoFlightSearchPage(parsedUrl: URL): boolean {
  const hostname = parsedUrl.hostname.replace(/^www\./, "").toLowerCase();
  return hostname === "momondo.no" && MOMONDO_FLIGHT_SEARCH_PATH_PATTERN.test(parsedUrl.pathname);
}

function readMomondoVisibleNokAmounts(value: string): number[] {
  return [...value.matchAll(/\b(?:\d{1,3}(?:[\s.\u00a0]\d{3})+|\d{3,})\s*(?:kr|nok|,-)\b/gi)]
    .map((match) => readNokAmountFromPriceLikeText(match[0]))
    .filter((amount): amount is number => amount !== undefined);
}

async function findMomondoFlightPriceMatchOffer(
  flightMeta: FlightSearchMeta,
  routeTitle: string,
  searchDetails: string,
  airportLookup: FlightAirportCodeLookup,
): Promise<PriceMatchOffer | undefined> {
  const resultUrl = readCurrentMomondoFlightSearchUrl(flightMeta) ?? buildMomondoFlightSearchUrl(flightMeta);
  const searchData = await fetchMomondoFlightSearchData(resultUrl);
  if (searchData === undefined) return undefined;

  // «Best» er alltid momondos beste-sortering, også når siden står på en annen fane.
  const bestSearchData: MomondoFlightSearchData = { ...searchData, sortMode: MOMONDO_DEFAULT_FLIGHT_SORT_MODE };
  const resultData = await pollMomondoFlightResults(bestSearchData, flightMeta, airportLookup);
  if (resultData === undefined) return undefined;

  const candidates = extractMomondoFlightOfferCandidates(resultData, flightMeta, airportLookup, searchData.resultUrl);
  const best = candidates[0];
  if (best === undefined) return undefined;
  const [priceCandidates, durationCandidates] = await Promise.all([
    fetchMomondoFlightSortedCandidates(bestSearchData, resultData, flightMeta, airportLookup, "price_a"),
    fetchMomondoFlightSortedCandidates(bestSearchData, resultData, flightMeta, airportLookup, "duration_a"),
  ]);
  const visibleBestPrice = readCurrentMomondoVisibleBestPrice(flightMeta);
  const displayedBest: MomondoFlightOfferCandidate = visibleBestPrice === undefined
    ? best
    : {
      ...best,
      price: formatNokFlightPrice(visibleBestPrice),
      amount: visibleBestPrice,
      sortAmount: visibleBestPrice,
    };
  const displayedCandidates = visibleBestPrice === undefined
    ? candidates
    : [displayedBest, ...candidates.slice(1)];
  const searchIncomplete = readStringValue(resultData.status) !== "complete" &&
    resultData.isTopResultsRankingStable !== true;

  return {
    source: "momondo",
    sourceName: "momondo",
    details: searchDetails,
    matchedExactProduct: true,
    shopName: displayedBest.shopName,
    price: displayedBest.price,
    amount: displayedBest.amount,
    sortAmount: displayedBest.sortAmount ?? displayedBest.amount,
    currency: displayedBest.currency,
    productName: routeTitle,
    productUrl: buildMomondoFlightSortUrl(searchData.resultUrl, "best"),
    offerUrl: displayedBest.productUrl,
    ...(displayedBest.durationText !== undefined ? { durationText: displayedBest.durationText } : {}),
    ...(displayedBest.flightLegs !== undefined ? { flightLegs: displayedBest.flightLegs } : {}),
    ...(displayedBest.durationMinutes !== undefined ? { durationMinutes: displayedBest.durationMinutes } : {}),
    ...(searchIncomplete ? { searchIncomplete: true } : {}),
    flightSortVariants: buildFlightSortVariants({
      cheapestPool: [...priceCandidates, ...candidates],
      fastestPool: [...durationCandidates, ...candidates],
      buildUrl: (mode) => buildMomondoFlightSortUrl(searchData.resultUrl, mode),
    }),
    alternatives: displayedCandidates.map(({ productUrl: _productUrl, ...candidate }) => candidate),
  };
}

// Ett momondo-søk med flex per etappe; resultatene grupperes per datokombinasjon
// med samme strenge rute-/datokontroll som eksakt søk.
let momondoFlexibleDateJob: {
  key: string;
  startedAt: number;
  searchData: Promise<MomondoFlightSearchData | undefined>;
  state: MomondoFlexibleDatePollState<FlightDateFlexOption>;
  poll: Promise<void> | undefined;
} | undefined;

async function findMomondoFlexibleDatesOffer(
  flightMeta: FlightSearchMeta,
  routeTitle: string,
  searchDetails: string,
  airportLookup: FlightAirportCodeLookup,
  dateFlex: FlightDateFlex,
  options?: FlightOfferFindOptions,
): Promise<PriceMatchOffer | undefined> {
  // momondo dekker maks ±3 dager; vinduet som faktisk ble søkt rapporteres.
  const outboundFlexDays = readMomondoFlightFlexDays(dateFlex.outboundBefore, dateFlex.outboundAfter);
  const inboundFlexDays = readMomondoFlightFlexDays(dateFlex.inboundBefore, dateFlex.inboundAfter);
  const momondoDateFlex: FlightDateFlex = {
    outboundBefore: Math.min(dateFlex.outboundBefore, outboundFlexDays),
    outboundAfter: Math.min(dateFlex.outboundAfter, outboundFlexDays),
    inboundBefore: Math.min(dateFlex.inboundBefore, inboundFlexDays),
    inboundAfter: Math.min(dateFlex.inboundAfter, inboundFlexDays),
  };
  const combinations = listFlightDateFlexCombinations(flightMeta, momondoDateFlex);
  const { dateFlex: _dateFlex, ...exactFlightMeta } = flightMeta;
  const resultUrl = buildMomondoFlightSearchUrl(flightMeta);
  // Det offentlige API-et krever formToken. På den åpne momondo-siden leser vi
  // derfor konkrete, synlige kort uten tokens eller ekstra nettverkskall.
  const visible = readCurrentMomondoFlexibleDateOptions(flightMeta, combinations);
  if (visible !== undefined) {
    return buildFlightDateFlexOffer({
      source: "momondo", sourceName: "momondo", flightMeta, dateFlex: momondoDateFlex,
      routeTitle, searchDetails, options: visible.options,
      checkedCombinationCount: visible.options.length,
      totalCombinationCount: combinations.length,
      searchIncomplete: !visible.complete,
    }) ?? {
      ...buildFlightPriceMatchOffer({
        source: "momondo", sourceName: "momondo", productUrl: resultUrl,
        routeTitle, cardSearchDetails: formatFlightCardSearchDetails(flightMeta), fullSearchDetails: searchDetails,
      }),
      ...(!visible.complete ? { searchIncomplete: true } : {}),
    };
  }
  const key = buildFlightSearchMetaKey(flightMeta);
  if (momondoFlexibleDateJob === undefined || momondoFlexibleDateJob.key !== key ||
    Date.now() - momondoFlexibleDateJob.startedAt >= FINN_FLIGHT_DATE_FLEX_JOB_TTL_MS) {
    momondoFlexibleDateJob = {
      key,
      startedAt: Date.now(),
      searchData: fetchMomondoFlightSearchData(resultUrl),
      state: { options: [], complete: false },
      poll: undefined,
    };
  }
  const job = momondoFlexibleDateJob;
  const searchData = await job.searchData;
  if (searchData === undefined) return undefined;

  job.poll ??= pollMomondoFlexibleDateOptions(job.state, {
    requestResults: (searchId, filterState) => requestMomondoFlightPoll(
      { ...searchData, sortMode: "price_a" }, flightMeta, airportLookup, searchId, filterState,
    ),
    readOptions: (resultData) => readMomondoFlexibleDateOptions(resultData, combinations, exactFlightMeta, airportLookup, resultUrl),
    readFilterState: (resultData) => buildMomondoExactAirportFilterState(resultData, flightMeta, airportLookup),
    wait: sleep,
    attempts: options?.refresh === true ? 1 : MOMONDO_FLIGHT_POLL_ATTEMPTS,
    intervalMs: MOMONDO_FLIGHT_POLL_INTERVAL_MS,
  }).finally(() => { job.poll = undefined; });
  await job.poll;

  return buildFlightDateFlexOffer({
    source: "momondo",
    sourceName: "momondo",
    flightMeta,
    dateFlex: momondoDateFlex,
    routeTitle,
    searchDetails,
    options: job.state.options,
    checkedCombinationCount: job.state.complete ? combinations.length : job.state.options.length,
    totalCombinationCount: combinations.length,
    searchIncomplete: !job.state.complete,
  }) ?? {
    // Et tomt delresultat skal fortsatt modnes; uten rad ble kilden aldri pollet igjen.
    ...buildFlightPriceMatchOffer({
      source: "momondo",
      sourceName: "momondo",
      productUrl: resultUrl,
      routeTitle,
      cardSearchDetails: formatFlightCardSearchDetails(flightMeta),
      fullSearchDetails: searchDetails,
    }),
    matchedExactProduct: false,
    ...(!job.state.complete ? { searchIncomplete: true } : {}),
  };
}

function readCurrentMomondoFlexibleDateOptions(
  flightMeta: FlightSearchMeta,
  combinations: FlightDateCombination[],
): { options: FlightDateFlexOption[]; complete: boolean } | undefined {
  const url = parseUrl(window.location.href);
  const currentMeta = url === undefined ? undefined : extractMomondoFlightSearchMeta(url);
  if (currentMeta === undefined || currentMeta.dateFlex === undefined ||
    buildFlightSearchMetaKey(withVisibleFlightSearchFilters(currentMeta)) !== buildFlightSearchMetaKey(flightMeta) ||
    flightMeta.adults !== 1 || flightMeta.children !== 0 || flightMeta.infants !== 0 ||
    flightMeta.includeCabinBag === true || flightMeta.includeCheckedBag === true) return undefined;
  const currency = document.querySelector<HTMLElement>('[aria-label="Velg språk"]')?.innerText.trim();
  const byDate = new Map<string, FlightDateFlexOption>();
  // DOM-fallback verifisert på momondos norske resultatliste. Ingen kalenderpriser,
  // annonser eller bookinglenker med skjulte parametere brukes som tilbud.
  for (const card of [...document.querySelectorAll<HTMLElement>(".Fxw9-result-item-container")].slice(0, 200)) {
    if (!isVisibleElement(card) || /\b(?:Annonse|Sponsored)\b/i.test(card.innerText)) continue;
    const legs = [...card.querySelectorAll<HTMLElement>(".c3J0r-container")].map((leg) => {
      const airports = [...leg.querySelectorAll<HTMLElement>(".VY2U .fTBz-name")]
        .map((name) => name.previousElementSibling?.textContent?.trim());
      return {
        dateText: leg.querySelector<HTMLElement>(".tdCx-short-departure-date")?.innerText,
        origin: airports[0], destination: airports[1],
        durationText: leg.querySelector<HTMLElement>(".xdW8")?.innerText,
        stopsText: leg.querySelector<HTMLElement>(".JWEO > .vmXl")?.innerText,
      };
    });
    const parsed = readMomondoVisibleFlexibleDateOption({
      priceText: card.querySelector<HTMLElement>(".e2GB-price-text")?.innerText, currency, legs,
    }, flightMeta, combinations);
    if (parsed === undefined) continue;
    const { legs: summaries, ...option } = parsed;
    const { dateFlex: _dateFlex, ...exactMeta } = flightMeta;
    const productUrl = buildMomondoFlightSearchUrl({ ...exactMeta, ...option });
    const candidate: FlightDateFlexOption = {
      ...option, shopName: "momondo", price: formatFlightPrice(option.amount, option.currency),
      sortAmount: option.amount, productUrl,
      durationMinutes: sumFlightLegMinutes(summaries.map((leg) => leg.durationMinutes))!,
      durationText: formatFlightLegDurationsWithStopsText(summaries)!,
      flightLegs: summaries.map((leg) => buildFlightLegDetails(leg)),
      platform: [
        card.querySelector<HTMLElement>(".J0g6-operator-text")?.innerText,
        /selvbetjent transfer|self.transfer/i.test(card.innerText) ? "Selvbetjent transfer" : undefined,
      ].filter(Boolean).join(", "),
    };
    const key = buildFlightDateCombinationKey(option);
    const previous = byDate.get(key);
    if (previous === undefined || candidate.amount < previous.amount) byDate.set(key, candidate);
  }
  return {
    options: [...byDate.values()],
    complete: /^Ferdig$/m.test(document.querySelector<HTMLElement>("#flight-results-list-wrapper")?.innerText ?? ""),
  };
}

function readMomondoFlexibleDateOptions(
  resultData: Record<string, unknown>,
  combinations: FlightDateCombination[],
  exactFlightMeta: FlightSearchMeta,
  airportLookup: FlightAirportCodeLookup,
  resultUrl: string,
): FlightDateFlexOption[] {
  const dateOptions: FlightDateFlexOption[] = [];
  for (const combination of combinations) {
    const combinationMeta: FlightSearchMeta = {
      ...exactFlightMeta,
      outboundDate: combination.outboundDate,
      ...(combination.inboundDate !== undefined ? { inboundDate: combination.inboundDate } : {}),
    };
    const candidate = dedupeMomondoFlightOfferCandidates(
      collectMomondoFlightOfferCandidates(resultData, combinationMeta, airportLookup, resultUrl, true),
    ).sort(comparePriceMatchesBySortAmount)[0];
    if (candidate === undefined) continue;
    dateOptions.push({
      ...combination,
      ...candidate,
      offerUrl: candidate.productUrl,
      productUrl: buildMomondoFlightSearchUrl(combinationMeta),
    });
  }

  return dateOptions;
}

async function fetchMomondoFlightSearchData(resultUrl: string): Promise<MomondoFlightSearchData | undefined> {
  const html = await userscriptTextRequest(resultUrl, {
    headers: { Accept: "text/html" },
    credentials: "include",
  });
  if (html === undefined) return undefined;

  const formToken = parseMomondoFormToken(html);
  if (formToken === undefined) return undefined;

  return {
    formToken,
    resultUrl,
    sortMode: readMomondoFlightSortMode(resultUrl) ?? MOMONDO_DEFAULT_FLIGHT_SORT_MODE,
  };
}

function parseMomondoFormToken(html: string): string | undefined {
  return html.match(/window\.R9\.formToken\s*=\s*'([^']+)'/)?.[1] ??
    html.match(/window\.R9\.formToken\s*=\s*"([^"]+)"/)?.[1];
}

function buildMomondoFlightSortUrl(resultUrl: string, mode: FlightSortMode): string {
  const parsedUrl = parseUrl(resultUrl);
  if (parsedUrl === undefined) return resultUrl;
  parsedUrl.searchParams.set("sort", buildFlightSortUrlValue("momondo", mode));
  return parsedUrl.toString();
}

// Samme søk med momondos andre sortering; svaret inneholder bare de øverste reisene for hver.
async function fetchMomondoFlightSortedCandidates(
  searchData: MomondoFlightSearchData,
  resultData: Record<string, unknown>,
  flightMeta: FlightSearchMeta,
  airportLookup: FlightAirportCodeLookup,
  sortMode: MomondoFlightSortMode,
): Promise<MomondoFlightOfferCandidate[]> {
  const searchId = readStringValue(resultData.searchId);
  if (searchId === undefined) return [];
  const value = await requestMomondoFlightPoll(
    { ...searchData, sortMode },
    flightMeta,
    airportLookup,
    searchId,
    buildMomondoExactAirportFilterState(resultData, flightMeta, airportLookup),
  );
  return isRecord(value) && Array.isArray(value.results)
    ? extractMomondoFlightOfferCandidates(value, flightMeta, airportLookup, searchData.resultUrl)
    : [];
}

// Kilder som avviser kall (blokkering/ratebegrensning) hviler i ti minutter, som PanFlights.
const FLIGHT_SOURCE_FAILURE_BACKOFF_MS = 10 * 60 * 1000;
let momondoBackoffUntil = 0;
let tripComBackoffUntil = 0;

async function pollMomondoFlightResults(
  searchData: MomondoFlightSearchData,
  flightMeta: FlightSearchMeta,
  airportLookup: FlightAirportCodeLookup,
): Promise<Record<string, unknown> | undefined> {
  let latestResult: Record<string, unknown> | undefined;
  let latestCandidateResult: Record<string, unknown> | undefined;
  let latestFilteredCandidateResult: Record<string, unknown> | undefined;
  let searchId: string | undefined;
  let filterState: string | undefined;
  let failedPolls = 0;
  if (Date.now() < momondoBackoffUntil) return undefined;

  for (let attempt = 0; attempt < MOMONDO_FLIGHT_POLL_ATTEMPTS; attempt++) {
    if (attempt > 0) await sleep(MOMONDO_FLIGHT_POLL_INTERVAL_MS);

    const requestFilterState = filterState;
    const value = await requestMomondoFlightPoll(searchData, flightMeta, airportLookup, searchId, requestFilterState);
    if (!isRecord(value) || !Array.isArray(value.results)) {
      // Avvist økt (HTTP 401/403) endrer seg ikke ved nye forsøk; hvil i stedet for å spørre igjen.
      if (++failedPolls >= 2 && latestResult === undefined) {
        momondoBackoffUntil = Date.now() + FLIGHT_SOURCE_FAILURE_BACKOFF_MS;
        console.warn(`[Cashback Norge] momondo avviste søket ${flightMeta.origin}-${flightMeta.destination} (${MOMONDO_FLIGHT_DYNAMIC_POLL_ENDPOINT}); prøver igjen om ${FLIGHT_SOURCE_FAILURE_BACKOFF_MS / 60000} min.`);
        return undefined;
      }
      continue;
    }

    latestResult = value;
    searchId = readStringValue(value.searchId) ?? searchId;

    const candidates = extractMomondoFlightOfferCandidates(value, flightMeta, airportLookup, searchData.resultUrl);
    const nextFilterState = filterState ?? buildMomondoExactAirportFilterState(value, flightMeta, airportLookup);
    if (candidates.length > 0) {
      latestCandidateResult = value;
      if (requestFilterState !== undefined || nextFilterState === undefined) {
        latestFilteredCandidateResult = value;
      }
    }
    if (requestFilterState === undefined && nextFilterState !== undefined) {
      filterState = nextFilterState;
      continue;
    }

    const status = readStringValue(value.status);
    if (candidates.length > 0 && (value.isTopResultsRankingStable === true || attempt >= 2 || (status === "complete" && attempt > 0))) {
      return value;
    }
  }

  return latestFilteredCandidateResult ?? latestCandidateResult ?? latestResult;
}

async function requestMomondoFlightPoll(
  searchData: MomondoFlightSearchData,
  flightMeta: FlightSearchMeta,
  airportLookup: FlightAirportCodeLookup,
  searchId: string | undefined,
  filterState: string | undefined,
): Promise<unknown | undefined> {
  const dynamicResult = await userscriptJsonRequest(MOMONDO_FLIGHT_DYNAMIC_POLL_ENDPOINT, {
    method: "POST",
    headers: {
      Accept: "application/json",
      "Content-Type": "application/json",
      "X-CSRF": searchData.formToken,
      "x-kayak-session-error-check": "iris",
    },
    body: JSON.stringify(buildMomondoFlightDynamicPollPayload(flightMeta, searchId, filterState, searchData.sortMode)),
    credentials: "include",
  });
  if (isRecord(dynamicResult) && Array.isArray(dynamicResult.results)) return dynamicResult;

  return userscriptJsonRequest(MOMONDO_FLIGHT_V2_POLL_ENDPOINT, {
    method: "POST",
    headers: {
      Accept: "application/json",
      "Content-Type": "application/json",
      "X-CSRF": searchData.formToken,
      "x-kayak-session-error-check": "iris",
    },
    body: JSON.stringify(buildMomondoFlightPollPayload(flightMeta, airportLookup, searchId, filterState, searchData.sortMode)),
    credentials: "include",
  });
}

function buildMomondoFlightDynamicPollPayload(
  flightMeta: FlightSearchMeta,
  searchId: string | undefined,
  filterState: string | undefined,
  sortMode: MomondoFlightSortMode,
): Record<string, unknown> {
  return {
    filterParams: buildMomondoRequestFilterParams(flightMeta, filterState),
    userSearchParams: {
      legs: buildMomondoFlightDynamicRequestLegs(flightMeta),
      ...(searchId !== undefined ? { searchId } : {}),
      passengers: buildMomondoPassengerDetails(flightMeta).map((passenger) => passenger.ptc),
      passengerDetails: buildMomondoPassengerDetails(flightMeta),
      sortMode,
    },
    searchMetaData: {
      // Som i v2-payloaden: uten denne svarer API-et med per-person-priser,
      // som ikke kan sammenlignes med FINNs totaler ved flere reisende.
      priceMode: "total",
      pageNumber: 1,
      searchTypes: [],
      ...(searchId !== undefined ? { skipResultsInSecondPhase: false } : {}),
    },
  };
}

function buildMomondoFlightPollPayload(
  flightMeta: FlightSearchMeta,
  airportLookup: FlightAirportCodeLookup,
  searchId: string | undefined,
  filterState: string | undefined,
  sortMode: MomondoFlightSortMode,
): Record<string, unknown> {
  return {
    filterParams: buildMomondoRequestFilterParams(flightMeta, filterState),
    userSearchParams: {
      ...(searchId !== undefined ? { searchId } : {}),
      legs: buildMomondoFlightRequestLegs(flightMeta, airportLookup),
      passengers: buildMomondoPassengerDetails(flightMeta).map((passenger) => passenger.ptc),
      pageType: "frontDoor",
      sortMode,
    },
    searchMetaData: {
      priceMode: "total",
      searchTypes: [],
      pageNumber: 1,
      pageSize: MOMONDO_FLIGHT_PAGE_SIZE,
    },
  };
}

function buildMomondoExactAirportFilterState(
  resultData: Record<string, unknown>,
  flightMeta: FlightSearchMeta,
  airportLookup: FlightAirportCodeLookup,
): string | undefined {
  const allowedAirports = collectMomondoAllowedAirportFilterCodes(resultData, [flightMeta.origin, flightMeta.destination], airportLookup);
  const excludedAirports = [...collectMomondoAirportFilterCodes(resultData)]
    .filter((airport) => !allowedAirports.has(airport))
    .sort();
  return excludedAirports.length > 0 ? `airports=-${excludedAirports.join(",")}` : undefined;
}

function collectMomondoAllowedAirportFilterCodes(
  resultData: Record<string, unknown>,
  requestedCodes: string[],
  airportLookup: FlightAirportCodeLookup,
): Set<string> {
  const requestedAirports = new Set(requestedCodes.flatMap((code) => [...collectEquivalentFlightAirportCodes(code, airportLookup)]));
  const allowedAirports = new Set(requestedAirports);
  for (const group of collectMomondoAirportFilterGroups(resultData)) {
    const groupAirports = readRecordArray(isRecord(group.filterData) ? group.filterData.items : undefined)
      .map((item) => readIataCodeValue(item.id))
      .filter((airport): airport is string => airport !== undefined);
    if (groupAirports.some((airport) => requestedAirports.has(airport))) {
      for (const airport of groupAirports) allowedAirports.add(airport);
    }
  }
  return allowedAirports;
}

function collectMomondoAirportFilterGroups(resultData: Record<string, unknown>): Array<Record<string, unknown>> {
  const filterData = isRecord(resultData.filterData) ? resultData.filterData : undefined;
  const airportsFilter = isRecord(filterData?.airports) ? filterData.airports : undefined;
  const groups: Array<Record<string, unknown>> = [];
  collectMomondoAirportFilterGroupsFromNode(airportsFilter, groups);
  return groups;
}

function collectMomondoAirportFilterGroupsFromNode(value: unknown, groups: Array<Record<string, unknown>>): void {
  if (!isRecord(value)) return;

  const items = readRecordArray(isRecord(value.filterData) ? value.filterData.items : undefined);
  if (items.some((item) => readIataCodeValue(item.id) !== undefined)) groups.push(value);

  const nestedFilterData = isRecord(value.filterData) ? value.filterData : undefined;
  collectMomondoAirportFilterGroupsFromNode(nestedFilterData, groups);
  for (const child of readRecordArray(value.items)) {
    collectMomondoAirportFilterGroupsFromNode(child, groups);
  }
  for (const child of readRecordArray(value.filterGroups)) {
    collectMomondoAirportFilterGroupsFromNode(child, groups);
  }
}

function collectMomondoAirportFilterCodes(resultData: Record<string, unknown>): Set<string> {
  const codes = new Set<string>();
  const filterData = isRecord(resultData.filterData) ? resultData.filterData : undefined;
  const airportsFilter = isRecord(filterData?.airports) ? filterData.airports : undefined;
  collectMomondoAirportFilterCodesFromNode(airportsFilter, codes);
  return codes;
}

function collectMomondoAirportFilterCodesFromNode(value: unknown, codes: Set<string>): void {
  if (!isRecord(value)) return;

  const code = readIataCodeValue(value.id);
  if (code !== undefined) codes.add(code);

  const nestedFilterData = isRecord(value.filterData) ? value.filterData : undefined;
  collectMomondoAirportFilterCodesFromNode(nestedFilterData, codes);
  for (const child of readRecordArray(value.items)) {
    collectMomondoAirportFilterCodesFromNode(child, codes);
  }
  for (const child of readRecordArray(value.filterGroups)) {
    collectMomondoAirportFilterCodesFromNode(child, codes);
  }
}

function buildMomondoFlightRequestLegs(flightMeta: FlightSearchMeta, airportLookup: FlightAirportCodeLookup): Array<Record<string, unknown>> {
  const [outboundFlex, inboundFlex] = readMomondoFlightLegFlexValues(flightMeta);
  const legs = [
    buildMomondoFlightRequestLeg(flightMeta.origin, flightMeta.destination, flightMeta.outboundDate, airportLookup, flightMeta.cabinClass, outboundFlex),
  ];
  if (flightMeta.inboundDate !== undefined) {
    legs.push(buildMomondoFlightRequestLeg(flightMeta.destination, flightMeta.origin, flightMeta.inboundDate, airportLookup, flightMeta.cabinClass, inboundFlex));
  }
  return legs;
}

function buildMomondoFlightDynamicRequestLegs(flightMeta: FlightSearchMeta): Array<Record<string, unknown>> {
  const [outboundFlex, inboundFlex] = readMomondoFlightLegFlexValues(flightMeta);
  const legs = [
    buildMomondoFlightDynamicRequestLeg(flightMeta.origin, flightMeta.destination, flightMeta.outboundDate, flightMeta.cabinClass, outboundFlex),
  ];
  if (flightMeta.inboundDate !== undefined) {
    legs.push(buildMomondoFlightDynamicRequestLeg(flightMeta.destination, flightMeta.origin, flightMeta.inboundDate, flightMeta.cabinClass, inboundFlex));
  }
  return legs;
}

function readMomondoFlightLegFlexValues(flightMeta: FlightSearchMeta): [string, string] {
  const { dateFlex } = flightMeta;
  if (dateFlex === undefined) return ["exact", "exact"];
  return [
    MOMONDO_FLIGHT_FLEX_VALUES[readMomondoFlightFlexDays(dateFlex.outboundBefore, dateFlex.outboundAfter)] ?? "exact",
    MOMONDO_FLIGHT_FLEX_VALUES[readMomondoFlightFlexDays(dateFlex.inboundBefore, dateFlex.inboundAfter)] ?? "exact",
  ];
}

function buildMomondoFlightRequestLeg(origin: string, destination: string, date: string, airportLookup: FlightAirportCodeLookup, cabinClass: FlightCabinClass | undefined, flex: string): Record<string, unknown> {
  return {
    origin: buildMomondoFlightRequestPlace(origin, airportLookup),
    destination: buildMomondoFlightRequestPlace(destination, airportLookup),
    date,
    flex,
    cabinClass: cabinClass ?? "economy",
  };
}

function buildMomondoFlightDynamicRequestLeg(origin: string, destination: string, date: string, cabinClass: FlightCabinClass | undefined, flex: string): Record<string, unknown> {
  return {
    origin: buildMomondoFlightDynamicRequestPlace(origin),
    destination: buildMomondoFlightDynamicRequestPlace(destination),
    date,
    flex,
    // Dynamic-API-et bruker economy implisitt; feltet sendes kun når noe annet er valgt.
    ...(cabinClass !== undefined && cabinClass !== "economy" ? { cabinClass } : {}),
  };
}

function buildMomondoFlightRequestPlace(code: string, airportLookup: FlightAirportCodeLookup): Record<string, unknown> {
  return { locationType: "airports", airports: listFlightRequestAirportCodes(code, airportLookup) };
}

function buildMomondoFlightDynamicRequestPlace(code: string): Record<string, unknown> {
  return { locationType: "airports", airports: [code.toUpperCase()] };
}

function extractMomondoFlightOfferCandidates(
  resultData: Record<string, unknown>,
  flightMeta: FlightSearchMeta,
  airportLookup: FlightAirportCodeLookup,
  fallbackUrl: string,
): MomondoFlightOfferCandidate[] {
  const strictCandidates = collectMomondoFlightOfferCandidates(resultData, flightMeta, airportLookup, fallbackUrl, true);
  if (strictCandidates.length > 0) {
    return limitFlightCandidates(dedupeMomondoFlightOfferCandidates(strictCandidates), FLIGHT_OFFER_CANDIDATE_LIMIT);
  }

  return limitFlightCandidates(
    dedupeMomondoFlightOfferCandidates(collectMomondoFlightOfferCandidates(resultData, flightMeta, airportLookup, fallbackUrl, false)),
    FLIGHT_OFFER_CANDIDATE_LIMIT,
  );
}

function collectMomondoFlightOfferCandidates(
  resultData: Record<string, unknown>,
  flightMeta: FlightSearchMeta,
  airportLookup: FlightAirportCodeLookup,
  fallbackUrl: string,
  requireMatchingSearch: boolean,
): MomondoFlightOfferCandidate[] {
  const candidates: MomondoFlightOfferCandidate[] = [];

  for (const result of readRecordArray(resultData.results)) {
    if (requireMatchingSearch && !isMomondoFlightMatchingSearch(result, resultData, flightMeta, airportLookup)) continue;
    if (isMomondoFlightPoorItinerary(result)) continue;

    const legSummaries = readMomondoFlightLegSummaries(result, resultData);
    if (exceedsFlightMaxStops(flightMeta, legSummaries.map((leg) => leg.stopCount))) continue;
    if (exceedsFlightMaxDuration(flightMeta, legSummaries.map((leg) => leg.durationMinutes))) continue;

    const tripSummary = formatMomondoFlightTripSummary(result, resultData);
    const durationText = formatFlightLegDurationsWithStopsText(legSummaries);
    const flightLegs = legSummaries.map((leg) => buildFlightLegDetails(leg, collectMomondoFlightLegCarrierNames(leg, resultData)));
    const durationMinutes = sumFlightLegMinutes(legSummaries.map((leg) => leg.durationMinutes));
    const productUrl = readMomondoResultUrl(result.shareableUrl, fallbackUrl);
    const bookingOptions = readRecordArray(result.bookingOptions)
      .filter(isMomondoBookingOptionAvailable)
      .filter((bookingOption) => isMomondoBookingOptionMatchingBaggage(bookingOption, flightMeta));
    const useDisplayPrices = bookingOptions.some((bookingOption) => {
      return readMomondoBookingOptionDisplayAmount(bookingOption) !== undefined;
    });

    // Én rad per itinerær (som momondos egen liste); første bookingOption er prisen kortet viser.
    for (const bookingOption of bookingOptions) {
      const ticketAmount = useDisplayPrices
        ? readMomondoBookingOptionDisplayAmount(bookingOption)
        : readMomondoBookingOptionAmount(bookingOption);
      const currency = (
        useDisplayPrices
          ? readMomondoBookingOptionDisplayCurrency(bookingOption)
          : readMomondoBookingOptionCurrency(bookingOption)
      ) ?? "NOK";
      const extraBagFee = readMomondoExtraCheckedBagFee(bookingOption, flightMeta, currency);
      if (ticketAmount === undefined || extraBagFee === undefined) continue;
      const amount = ticketAmount + extraBagFee * countFlightSeatedPassengers(flightMeta);
      const luggageSummary = formatMomondoFlightLuggageSummary(bookingOption);
      const platform = [tripSummary, luggageSummary]
        .filter((part): part is string => part !== undefined && part.length > 0)
        .join(", ");

      candidates.push({
        shopName: readMomondoProviderName(bookingOption, resultData) ?? "momondo",
        price: formatFlightPrice(amount, currency),
        amount,
        sortAmount: amount,
        currency,
        productUrl,
        ...(durationText !== undefined ? { durationText } : {}),
        ...(flightLegs.length > 0 ? { flightLegs } : {}),
        ...(durationMinutes !== undefined ? { durationMinutes } : {}),
        ...(platform.length > 0 ? { platform } : {}),
      });
      break;
    }
  }

  return candidates;
}

function isMomondoFlightPoorItinerary(result: Record<string, unknown>): boolean {
  if (readStringValue(result.type)?.toLowerCase() === "fsr") return true;
  if (result.hasHackerFares === true) return true;
  if (result.hasSelfTransfer === true || hasMomondoSelfTransferWarning(result.warnings)) return true;

  return readRecordArray(result.legs).some(hasMomondoSelfTransferLeg) ||
    readRecordArray(result.legFarings).some(hasMomondoSelfTransferLegFaring) ||
    readRecordArray(result.bookingOptions).some(hasMomondoSelfTransferBookingOption);
}

function hasMomondoSelfTransferWarning(value: unknown): boolean {
  const warnings = Array.isArray(value) ? value : [];
  return warnings.some((warning) => {
    return typeof warning === "string" && /self[_\s-]*transfer/i.test(warning);
  });
}

function hasMomondoSelfTransferLeg(leg: Record<string, unknown>): boolean {
  if (leg.hasSelfTransfer === true) return true;
  return readRecordArray(leg.segments).some((segmentRef) => {
    return segmentRef.hasSelfTransfer === true ||
      segmentRef.isSelfTransfer === true ||
      hasMomondoSelfTransferWarning(segmentRef.warnings);
  });
}

function hasMomondoSelfTransferLegFaring(legFaring: Record<string, unknown>): boolean {
  if (legFaring.isSelfTransfer === true || legFaring.hasSelfTransfer === true) return true;
  return readRecordArray(legFaring.segmentFarings).some((segmentFaring) => {
    return segmentFaring.isSelfTransfer === true || segmentFaring.hasSelfTransfer === true;
  });
}

function hasMomondoSelfTransferBookingOption(bookingOption: Record<string, unknown>): boolean {
  if (bookingOption.isSelfTransfer === true || bookingOption.hasSelfTransfer === true) return true;
  const flags = isRecord(bookingOption.flags) ? bookingOption.flags : undefined;
  return flags?.hasVirtualInterline === true ||
    flags?.isVirtualInterline === true ||
    flags?.isSelfTransfer === true ||
    flags?.hasSelfTransfer === true ||
    flags?.isSelfTransferProtection === true;
}

function dedupeMomondoFlightOfferCandidates(candidates: MomondoFlightOfferCandidate[]): MomondoFlightOfferCandidate[] {
  const seen = new Set<string>();
  const uniqueCandidates: MomondoFlightOfferCandidate[] = [];
  for (const candidate of candidates) {
    const key = [
      candidate.shopName,
      Math.round(candidate.amount),
      candidate.platform ?? "",
    ].join("|");
    if (seen.has(key)) continue;
    seen.add(key);
    uniqueCandidates.push(candidate);
  }
  return uniqueCandidates;
}

function isMomondoBookingOptionAvailable(bookingOption: Record<string, unknown>): boolean {
  if (
    bookingOption.hidden === true ||
    bookingOption.isHidden === true ||
    bookingOption.disabled === true ||
    bookingOption.isDisabled === true ||
    bookingOption.unavailable === true ||
    bookingOption.isUnavailable === true ||
    bookingOption.available === false ||
    bookingOption.isAvailable === false ||
    bookingOption.visible === false ||
    bookingOption.isVisible === false
  ) {
    return false;
  }

  return [
    bookingOption.status,
    bookingOption.state,
    bookingOption.bookingState,
    bookingOption.availabilityStatus,
    bookingOption.displayStatus,
  ].every((value) => {
    const normalized = readStringValue(value)?.toLowerCase();
    return normalized === undefined || !/unavailable|hidden|expired|sold[_\s-]?out|stale|invalid|failed|removed/.test(normalized);
  });
}

function readMomondoBookingOptionDisplayAmount(bookingOption: Record<string, unknown>): number | undefined {
  const displayPrice = isRecord(bookingOption.displayPrice) ? bookingOption.displayPrice : undefined;
  return readPositiveNumberValue(displayPrice?.price);
}

function readMomondoBookingOptionDisplayCurrency(bookingOption: Record<string, unknown>): string | undefined {
  const displayPrice = isRecord(bookingOption.displayPrice) ? bookingOption.displayPrice : undefined;
  return readStringValue(displayPrice?.currency);
}

function readMomondoBookingOptionAmount(bookingOption: Record<string, unknown>): number | undefined {
  const fees = isRecord(bookingOption.fees) ? bookingOption.fees : undefined;
  const totalPrice = isRecord(fees?.totalPrice) ? fees.totalPrice : undefined;
  return readMomondoBookingOptionDisplayAmount(bookingOption) ??
    readPositiveNumberValue(totalPrice?.price) ??
    readPositiveNumberValue(bookingOption.price);
}

function readMomondoBookingOptionCurrency(bookingOption: Record<string, unknown>): string | undefined {
  const fees = isRecord(bookingOption.fees) ? bookingOption.fees : undefined;
  const totalPrice = isRecord(fees?.totalPrice) ? fees.totalPrice : undefined;
  return readMomondoBookingOptionDisplayCurrency(bookingOption) ??
    readStringValue(totalPrice?.currency) ??
    readStringValue(bookingOption.currency);
}

function readMomondoProviderName(
  bookingOption: Record<string, unknown>,
  resultData: Record<string, unknown>,
): string | undefined {
  const providerCode = readStringValue(bookingOption.providerCode);
  const providers = isRecord(resultData.providers) ? resultData.providers : undefined;
  const provider = providerCode !== undefined && isRecord(providers?.[providerCode])
    ? providers[providerCode]
    : undefined;
  return readStringValue(provider?.displayName) ??
    readStringValue(bookingOption.providerName) ??
    providerCode;
}

function readMomondoResultUrl(value: unknown, fallbackUrl: string): string {
  const url = readStringValue(value);
  if (url === undefined) return fallbackUrl;
  return parseUrlWithBase(url, "https://www.momondo.no/")?.toString() ?? fallbackUrl;
}

function isMomondoFlightMatchingSearch(
  result: Record<string, unknown>,
  resultData: Record<string, unknown>,
  flightMeta: FlightSearchMeta,
  airportLookup: FlightAirportCodeLookup,
): boolean {
  const legs = readMomondoFlightLegSummaries(result, resultData);
  const outboundLeg = legs[0];
  if (
    outboundLeg === undefined ||
    !isMomondoFlightLegMatch(outboundLeg, flightMeta.origin, flightMeta.destination, resultData, airportLookup, flightMeta.outboundDate)
  ) {
    return false;
  }

  if (flightMeta.inboundDate === undefined) return true;

  const inboundLeg = legs[1];
  return inboundLeg !== undefined &&
    isMomondoFlightLegMatch(inboundLeg, flightMeta.destination, flightMeta.origin, resultData, airportLookup, flightMeta.inboundDate);
}

function isMomondoFlightLegMatch(
  leg: MomondoFlightLegSummary,
  origin: string,
  destination: string,
  resultData: Record<string, unknown>,
  airportLookup: FlightAirportCodeLookup,
  date: string,
): boolean {
  return isMomondoAirportMatchingSearch(leg.origin, origin, resultData, airportLookup) &&
    isMomondoAirportMatchingSearch(leg.destination, destination, resultData, airportLookup) &&
    leg.departureDate === date;
}

function isMomondoAirportMatchingSearch(
  airport: string,
  requestedAirport: string,
  resultData: Record<string, unknown>,
  airportLookup: FlightAirportCodeLookup,
): boolean {
  if (airport === requestedAirport) return true;
  return collectMomondoAllowedAirportFilterCodes(resultData, [requestedAirport], airportLookup).has(airport);
}

function readMomondoFlightLegSummaries(
  result: Record<string, unknown>,
  resultData: Record<string, unknown>,
): MomondoFlightLegSummary[] {
  const segmentsById = isRecord(resultData.segments) ? resultData.segments : {};
  const legsById = isRecord(resultData.legs) ? resultData.legs : {};

  return readRecordArray(result.legs)
    .map((leg): MomondoFlightLegSummary | undefined => {
      const segments = readRecordArray(leg.segments)
        .map((segmentRef) => readStringValue(segmentRef.id))
        .map((segmentId) => segmentId !== undefined && isRecord(segmentsById[segmentId]) ? segmentsById[segmentId] : undefined)
        .filter((segment): segment is Record<string, unknown> => segment !== undefined);
      const firstSegment = segments[0];
      const lastSegment = segments[segments.length - 1];
      const origin = readStringValue(firstSegment?.origin)?.toUpperCase();
      const destination = readStringValue(lastSegment?.destination)?.toUpperCase();
      if (origin === undefined || destination === undefined) return undefined;

      // Etappens totale reisetid (inkl. bytter) fra legs-oppslaget; ellers summen av flyvningene.
      const legId = readStringValue(leg.id);
      const legRecord = legId !== undefined && isRecord(legsById[legId]) ? legsById[legId] : undefined;
      const durationMinutes = readPositiveNumberValue(legRecord?.duration) ??
        segments.reduce((total, segment) => total + (readNumberValue(segment.duration) ?? 0), 0);
      const departureDate = readStringValue(firstSegment?.departure)?.slice(0, 10);
      const departureTime = readStringValue(firstSegment?.departure);
      const arrivalTime = readStringValue(lastSegment?.arrival);
      return {
        origin,
        destination,
        ...(departureDate !== undefined ? { departureDate } : {}),
        ...(departureTime !== undefined ? { departureTime } : {}),
        ...(arrivalTime !== undefined ? { arrivalTime } : {}),
        ...(durationMinutes > 0 ? { durationMinutes } : {}),
        stopCount: Math.max(0, segments.length - 1),
        ...optionalRoute(formatFlightLegRoute(segments.map((segment) => ({
          origin: readStringValue(segment.origin),
          destination: readStringValue(segment.destination),
        })))),
        carrierCodes: segments
          .map((segment) => readStringValue(segment.airline)?.toUpperCase())
          .filter((carrier): carrier is string => carrier !== undefined),
      };
    })
    .filter((summary): summary is MomondoFlightLegSummary => summary !== undefined);
}

function formatMomondoFlightTripSummary(
  result: Record<string, unknown>,
  resultData: Record<string, unknown>,
): string | undefined {
  const legs = readMomondoFlightLegSummaries(result, resultData);
  const parts = [
    formatFlightCarriersByLeg(legs.map((leg) => collectMomondoFlightLegCarrierNames(leg, resultData))),
    formatMomondoFlightStops(legs),
    formatMomondoFlightTimeSummary(legs),
  ].filter((part): part is string => part !== undefined && part.length > 0);
  return parts.length > 0 ? parts.join(", ") : undefined;
}

function collectMomondoFlightLegCarrierNames(
  leg: MomondoFlightLegSummary,
  resultData: Record<string, unknown>,
): string[] {
  const airlines = isRecord(resultData.airlines) ? resultData.airlines : {};
  return leg.carrierCodes.map((carrierCode) => {
    const airline = isRecord(airlines[carrierCode]) ? airlines[carrierCode] : undefined;
    return readStringValue(airline?.name) ?? carrierCode;
  });
}

function formatMomondoFlightStops(legs: MomondoFlightLegSummary[]): string | undefined {
  if (legs.length === 0) return undefined;
  if (legs.every((leg) => leg.stopCount === 0)) return "direkte";
  return legs.map((leg) => leg.stopCount === 0 ? "direkte" : `${leg.stopCount} stopp`).join(" / ");
}

function formatMomondoFlightTimeSummary(legs: MomondoFlightLegSummary[]): string | undefined {
  const ranges = legs
    .map((leg) => {
      const departureClock = formatMomondoFlightClock(leg.departureTime);
      const arrivalClock = formatMomondoFlightClock(leg.arrivalTime);
      return departureClock !== undefined && arrivalClock !== undefined
        ? `${departureClock}-${arrivalClock}`
        : undefined;
    })
    .filter((range): range is string => range !== undefined);
  return ranges.length > 0 ? ranges.join(" / ") : undefined;
}

function formatMomondoFlightClock(value: string | undefined): string | undefined {
  return value?.match(/T(\d{2}):(\d{2})/)?.slice(1, 3).join(":");
}

function formatMomondoFlightLuggageSummary(bookingOption: Record<string, unknown>): string | undefined {
  const fees = isRecord(bookingOption.fees) ? bookingOption.fees : undefined;
  const carryOn = formatMomondoLuggageValue(readStringValue(fees?.carryOnDisplay));
  const checked = formatMomondoLuggageValue(readStringValue(fees?.checkedBagDisplay));
  const parts = [
    carryOn !== undefined ? `håndbagasje ${carryOn}` : undefined,
    checked !== undefined ? `innsjekket ${checked}` : undefined,
  ].filter((part): part is string => part !== undefined);
  return parts.length > 0 ? parts.join(", ") : undefined;
}

function formatFlightPrice(amount: number, currency: string): string {
  const formattedAmount = new Intl.NumberFormat("nb-NO", { maximumFractionDigits: 0 }).format(amount);
  return currency.toUpperCase() === "NOK" ? `${formattedAmount} kr` : `${formattedAmount} ${currency.toUpperCase()}`;
}

function readIataCodeParam(parsedUrl: URL, key: string): string | undefined {
  return readIataCodeValue(parsedUrl.searchParams.get(key));
}

function readIsoDateParam(parsedUrl: URL, key: string): string | undefined {
  return readIsoDateValue(parsedUrl.searchParams.get(key));
}

function readDottedIsoDateValue(value: unknown): string | undefined {
  if (typeof value !== "string") return undefined;
  const dateMatch = value.trim().match(/\b(\d{2})\.(\d{2})\.(\d{4})\b/);
  if (dateMatch === null) return undefined;

  const [, day, month, year] = dateMatch;
  return readIsoDateValue(`${year}-${month}-${day}`);
}

function readCompactIsoDateValue(value: unknown): string | undefined {
  if (typeof value !== "string" || !/^\d{8}$/.test(value)) return undefined;
  return readIsoDateValue(`${value.slice(0, 4)}-${value.slice(4, 6)}-${value.slice(6, 8)}`);
}

function readIataCodeFromValues(values: unknown[]): string | undefined {
  for (const value of values) {
    const code = readIataCodeFromValue(value);
    if (code !== undefined) return code;
  }
  return undefined;
}

function readIataCodeFromValue(value: unknown): string | undefined {
  const directValue = readIataCodeValue(value);
  if (directValue !== undefined) return directValue;

  if (Array.isArray(value)) {
    for (const item of value) {
      const code = readIataCodeFromValue(item);
      if (code !== undefined) return code;
    }
  }

  if (isRecord(value)) {
    return readIataCodeFromRecord(value, ["iata", "iataCode", "code", "airportCode", "stationCode"]);
  }

  return undefined;
}

function readIataCodeFromRecord(record: Record<string, unknown>, keys: string[]): string | undefined {
  return readIataCodeFromValues(keys.map((key) => readRecordValueCaseInsensitive(record, key)));
}

function readIsoDateFromValues(values: unknown[]): string | undefined {
  for (const value of values) {
    const date = readIsoDateFromValue(value);
    if (date !== undefined) return date;
  }
  return undefined;
}

function readIsoDateFromValue(value: unknown): string | undefined {
  const directValue = readIsoDateValue(value);
  if (directValue !== undefined) return directValue;

  const dottedValue = readDottedIsoDateValue(value);
  if (dottedValue !== undefined) return dottedValue;

  if (Array.isArray(value)) {
    for (const item of value) {
      const date = readIsoDateFromValue(item);
      if (date !== undefined) return date;
    }
  }

  if (isRecord(value)) {
    return readIsoDateFromRecord(value, ["date", "dateTime", "localDate", "value"]);
  }

  return undefined;
}

function readIsoDateFromRecord(record: Record<string, unknown>, keys: string[]): string | undefined {
  return readIsoDateFromValues(keys.map((key) => readRecordValueCaseInsensitive(record, key)));
}

function readPositiveIntegerFromRecord(record: Record<string, unknown>, keys: string[]): number | undefined {
  for (const key of keys) {
    const value = readPositiveIntegerValue(readRecordValueCaseInsensitive(record, key));
    if (value !== undefined) return value;
  }
  return undefined;
}

function readNonNegativeIntegerFromRecord(record: Record<string, unknown>, keys: string[]): number | undefined {
  for (const key of keys) {
    const value = readNonNegativeIntegerValue(readRecordValueCaseInsensitive(record, key));
    if (value !== undefined) return value;
  }
  return undefined;
}

function readRecordValueCaseInsensitive(record: Record<string, unknown>, key: string): unknown {
  if (key in record) return record[key];
  const lowerKey = key.toLowerCase();
  return Object.entries(record).find(([entryKey]) => entryKey.toLowerCase() === lowerKey)?.[1];
}

function readNonNegativeIntegerParam(parsedUrl: URL, key: string, fallback: number): number {
  const value = parsedUrl.searchParams.get(key);
  if (value === null) return fallback;
  const parsedValue = Number.parseInt(value, 10);
  return Number.isInteger(parsedValue) && parsedValue >= 0 ? parsedValue : fallback;
}

function splitIsoDateParts(value: string): { year: string; month: string; day: string } {
  return {
    year: value.slice(0, 4),
    month: value.slice(5, 7),
    day: value.slice(8, 10),
  };
}

// ---------------------------------------------------------------------------
// Hotellprissammenligning. Samme arkitektur som flyene: meta fra URL/DOM →
// live-finders per kilde → felles panel. Kildene svarer med totalpris for hele
// oppholdet inkl. skatter/avgifter (verifisert mot synlige sider 2026-07-05);
// vi sammenligner billigste tilgjengelige rom for samme datoer/gjester/rom.
// ---------------------------------------------------------------------------

type HotelSearchMeta = {
  // Satt = spesifikk hotellside; ellers destinasjonssøk.
  hotelName?: string;
  destinationName?: string;
  checkIn: string;
  checkOut: string;
  adults: number;
  childAges: number[];
  // Siden oppgir barn uten aldre e.l. — da kan ikke kildene søke likt, og vi viser ingenting.
  hasUnknownChildren?: boolean;
  rooms: number;
  // Frokostfilter aktivt på siden: vis kun deeplenker, aldri priser som ignorerer filteret.
  breakfastOnly?: boolean;
  finnHotelId?: string;
  finnPlaceId?: string;
  skyscannerHotelId?: string;
  skyscannerEntityId?: string;
  momondoHid?: string;
  momondoPlaceId?: string;
};
type HotelOfferQuote = {
  provider: string;
  totalAmount: number;
  roomName?: string;
};
type HotelOfferPollResult = {
  quotes: HotelOfferQuote[];
  searchComplete: boolean;
};
type VioHotelInfo = {
  hotelId: string;
  hotelName: string;
  cityName?: string;
};
type SkyscannerHotelSuggestion = {
  entityId: string;
  name: string;
  cityName?: string;
  isHotel: boolean;
};
type MomondoHotelPlace = {
  hid: string;
  placeId?: string;
  hotelName: string;
  cityName?: string;
};

const VIO_SAPI_BASE_URL = "https://d3ky5oye7kybzk.cloudfront.net";
// Statisk nettstedsnøkkel fra Vio/finn-bundelen; SAPI svarer 401 uten.
const VIO_SAPI_API_KEY = "vio_website_8f7d6e5c4b3a2d1e0f9c8b7a6d5e4f3c";
const VIO_HOTEL_OFFER_POLL_ATTEMPTS = 7;
const VIO_HOTEL_OFFER_REFRESH_POLL_ATTEMPTS = 2;
const VIO_HOTEL_OFFER_POLL_INTERVAL_MS = 1100;
const SKYSCANNER_HOTEL_AUTOSUGGEST_BASE_URL = "https://www.skyscanner.no/g/autosuggest-search/api/v1/search-hotel/NO/nb-NO/";
const SKYSCANNER_HOTEL_DETAIL_PRICE_ENDPOINT = "https://www.skyscanner.no/g/hotel-unified-bff/v1/HotelDetailPrice";
const SKYSCANNER_HOTEL_POLL_ATTEMPTS = 8;
const SKYSCANNER_HOTEL_REFRESH_POLL_ATTEMPTS = 2;
const SKYSCANNER_HOTEL_POLL_INTERVAL_MS = 1200;
// hotel-unified-bff svarer 400 uten x-user-agent.
const SKYSCANNER_HOTEL_BFF_HEADERS: Record<string, string> = {
  Accept: "application/json",
  "Content-Type": "application/json",
  "x-user-agent": "M;B2B;web",
};
const MOMONDO_SMARTY_ENDPOINT = "https://www.momondo.no/mvm/smartyv2/search";
const MOMONDO_HOTEL_RATES_ENDPOINT = "https://www.momondo.no/i/api/search/dynamic/hotels/rates";
const HOTEL_RESOLUTION_CACHE_TTL_MS = 30 * 60 * 1000;
const HOTEL_EMPTY_RESOLUTION_CACHE_TTL_MS = 90 * 1000;
// Generiske ord som ikke skiller hoteller fra hverandre ved navnematching.
const HOTEL_NAME_STOPWORDS = new Set([
  "hotel", "hotell", "hotels", "hoteller", "the", "by", "and", "og", "de", "la", "le", "el", "resort", "spa",
]);

const vioHotelAnchorCache = new Map<string, TimedPromiseCacheEntry<VioHotelInfo | undefined>>();
const skyscannerHotelSuggestionCache = new Map<string, TimedPromiseCacheEntry<SkyscannerHotelSuggestion[] | undefined>>();
const momondoHotelSmartyCache = new Map<string, TimedPromiseCacheEntry<Array<Record<string, unknown>> | undefined>>();

async function findHotelPriceMatchOffers(): Promise<PriceMatchOffer[]> {
  const session = await buildHotelPriceMatchSession();
  if (session === undefined) return [];

  const liveOffers = await runFlightLiveOfferFinders(session.liveOfferFinders);
  return mergeFlightPriceMatchOffers(session.staticOffers, liveOffers);
}

async function buildHotelPriceMatchSession(): Promise<FlightPriceMatchSession | undefined> {
  const parsedUrl = parseUrl(window.location.href);
  if (parsedUrl === undefined) return undefined;

  const extractedMeta = extractHotelSearchMeta(parsedUrl);
  if (extractedMeta === undefined || !isHotelSearchGuestMatchSupported(extractedMeta)) return undefined;

  const meta = await resolveHotelSearchMetaNames(extractedMeta);
  if (meta === undefined) return undefined;

  const stayTitle = meta.hotelName ?? (meta.destinationName !== undefined ? `Hoteller: ${meta.destinationName}` : undefined);
  if (stayTitle === undefined) return undefined;
  const searchDetails = formatHotelSearchDetails(meta);
  const currentSource = readHotelSourceForHost(parsedUrl);
  // Deeplenke-modus: destinasjonssøk (ingen enkelt-hotellpris å sammenligne) eller
  // aktivt frokostfilter (kildeprisene ville ignorere filteret).
  const deeplinkOnly = meta.hotelName === undefined || meta.breakfastOnly === true;

  const liveOfferFinders: FlightLiveOfferFinder[] = [];
  if (!deeplinkOnly || currentSource !== "finnreise") {
    liveOfferFinders.push({
      source: "finnreise",
      sourceName: "FINN",
      findOffer: (options?: FlightOfferFindOptions) => findFinnHotelPriceMatchOffer(meta, stayTitle, searchDetails, deeplinkOnly, options),
    });
  }
  if (!deeplinkOnly || currentSource !== "skyscanner") {
    liveOfferFinders.push({
      source: "skyscanner",
      sourceName: "Skyscanner",
      findOffer: (options?: FlightOfferFindOptions) => findSkyscannerHotelPriceMatchOffer(meta, stayTitle, searchDetails, deeplinkOnly, options),
    });
  }
  if (!deeplinkOnly || currentSource !== "momondo") {
    liveOfferFinders.push({
      source: "momondo",
      sourceName: "momondo",
      findOffer: (options?: FlightOfferFindOptions) => findMomondoHotelPriceMatchOffer(meta, stayTitle, searchDetails, deeplinkOnly, options),
    });
  }
  return { staticOffers: [], liveOfferFinders };
}

function readHotelSourceForHost(parsedUrl: URL): PriceMatchOffer["source"] | undefined {
  const hostname = parsedUrl.hostname.replace(/^www\./, "").toLowerCase();
  if (hostname === "hotell.finn.no") return "finnreise";
  if (hostname === "skyscanner.no" || hostname === "skyscanner.net" || hostname.endsWith(".skyscanner.net")) return "skyscanner";
  if (hostname === "momondo.no") return "momondo";
  return undefined;
}

function isHotelSearchGuestMatchSupported(meta: HotelSearchMeta): boolean {
  return meta.adults >= 1 && meta.adults <= 9 &&
    meta.rooms >= 1 && meta.rooms <= 4 &&
    meta.childAges.length === 0 && meta.hasUnknownChildren !== true &&
    countHotelStayNights(meta) >= 1;
}

function countHotelStayNights(meta: HotelSearchMeta): number {
  const checkIn = new Date(`${meta.checkIn}T00:00:00Z`).getTime();
  const checkOut = new Date(`${meta.checkOut}T00:00:00Z`).getTime();
  if (Number.isNaN(checkIn) || Number.isNaN(checkOut)) return 0;
  return Math.round((checkOut - checkIn) / (24 * 60 * 60 * 1000));
}

function formatHotelSearchDetails(meta: HotelSearchMeta): string {
  const nights = countHotelStayNights(meta);
  return [
    `${formatFlightDate(meta.checkIn)} - ${formatFlightDate(meta.checkOut)}`,
    nights === 1 ? "1 natt" : `${nights} netter`,
    meta.adults === 1 ? "1 voksen" : `${meta.adults} voksne`,
    meta.rooms === 1 ? "1 rom" : `${meta.rooms} rom`,
    ...(meta.breakfastOnly === true ? ["frokostfilter (velges hos kilden)"] : []),
  ].join(", ");
}

function buildHotelSearchMetaKey(meta: HotelSearchMeta): string {
  return [
    "hotel",
    meta.hotelName ?? "",
    meta.destinationName ?? "",
    meta.checkIn,
    meta.checkOut,
    meta.adults,
    meta.childAges.join(","),
    meta.hasUnknownChildren === true ? "uc" : "",
    meta.rooms,
    meta.breakfastOnly === true ? "bf" : "",
    meta.finnHotelId ?? "",
    meta.finnPlaceId ?? "",
    meta.skyscannerHotelId ?? "",
    meta.skyscannerEntityId ?? "",
    meta.momondoHid ?? "",
    meta.momondoPlaceId ?? "",
  ].join("|");
}

// finn-sidene (Vio-SPA) har ikke navn i URL-en; slå opp via SAPI slik at de
// andre kildene kan matches på navn.
async function resolveHotelSearchMetaNames(meta: HotelSearchMeta): Promise<HotelSearchMeta | undefined> {
  if (meta.hotelName === undefined && meta.finnHotelId !== undefined) {
    const hotel = await fetchVioHotelInfoById(meta.finnHotelId);
    if (hotel === undefined) return undefined;
    return {
      ...meta,
      hotelName: hotel.hotelName,
      ...(meta.destinationName === undefined && hotel.cityName !== undefined ? { destinationName: hotel.cityName } : {}),
    };
  }

  if (meta.hotelName === undefined && meta.destinationName === undefined && meta.finnPlaceId !== undefined) {
    const placeName = await fetchVioPlaceNameById(meta.finnPlaceId, meta);
    if (placeName === undefined) return undefined;
    return { ...meta, destinationName: placeName };
  }

  if (meta.hotelName === undefined && meta.destinationName === undefined) return undefined;
  return meta;
}

// --------------------------- Meta fra URL/DOM ------------------------------

function extractHotelSearchMeta(parsedUrl: URL): HotelSearchMeta | undefined {
  return extractSkyscannerHotelSearchMeta(parsedUrl) ??
    extractFinnHotelSearchMeta(parsedUrl) ??
    extractMomondoHotelSearchMeta(parsedUrl) ??
    extractBookingHotelSearchMeta(parsedUrl) ??
    extractBookingHotelSearchResultsMeta(parsedUrl) ??
    extractHotelsComHotelSearchMeta(parsedUrl) ??
    extractExpediaHotelSearchMeta(parsedUrl) ??
    extractExpediaHotelSearchResultsMeta(parsedUrl) ??
    extractAgodaHotelSearchMeta(parsedUrl) ??
    extractAgodaHotelSearchResultsMeta(parsedUrl) ??
    extractTripcomHotelSearchMeta(parsedUrl) ??
    extractTripcomHotelListMeta(parsedUrl);
}

function extractSkyscannerHotelSearchMeta(parsedUrl: URL): HotelSearchMeta | undefined {
  const hostname = parsedUrl.hostname.replace(/^www\./, "").toLowerCase();
  if (hostname !== "skyscanner.no" && hostname !== "skyscanner.net" && !hostname.endsWith(".skyscanner.net")) {
    return undefined;
  }

  const checkIn = readIsoDateParam(parsedUrl, "checkin");
  const checkOut = readIsoDateParam(parsedUrl, "checkout");
  if (checkIn === undefined || checkOut === undefined) return undefined;

  const adults = readNonNegativeIntegerParam(parsedUrl, "adults", 2);
  const rooms = readNonNegativeIntegerParam(parsedUrl, "rooms", 1);
  const childCount = readNonNegativeIntegerParam(parsedUrl, "children", 0);
  const breakfastOnly = parsedUrl.searchParams.get("meal_plan") === "breakfast_included";

  const base = {
    checkIn,
    checkOut,
    adults,
    childAges: [] as number[],
    ...(childCount > 0 ? { hasUnknownChildren: true } : {}),
    rooms,
    ...(breakfastOnly ? { breakfastOnly: true } : {}),
  };

  const segments = parsedUrl.pathname.split("/").filter((segment) => segment.length > 0);
  const hotelSegmentIndex = segments.findIndex((segment) => /^ht-\d+$/i.test(segment));
  if (hotelSegmentIndex > 0) {
    const hotelId = segments[hotelSegmentIndex]?.slice(3);
    const hotelName = readHotelNameFromSlug(segments[hotelSegmentIndex - 1]);
    if (hotelId === undefined || hotelName === undefined) return undefined;
    const destinationSlug = segments
      .slice(0, hotelSegmentIndex - 1)
      .reverse()
      .find((segment) => /-(?:hotels|hoteller)$/i.test(segment));
    const destinationName = readHotelNameFromSlug(destinationSlug?.replace(/-(?:hotels|hoteller)$/i, ""));
    const searchEntityId = readDigitsParam(parsedUrl, "search_entity_id");
    return {
      ...base,
      hotelName,
      ...(destinationName !== undefined ? { destinationName } : {}),
      skyscannerHotelId: hotelId,
      ...(searchEntityId !== undefined ? { skyscannerEntityId: searchEntityId } : {}),
    };
  }

  const entityId = readDigitsParam(parsedUrl, "entity_id");
  if (entityId === undefined || !/\/(?:hotels|hoteller)\//i.test(`${parsedUrl.pathname}/`)) return undefined;
  const destinationName = readVisibleHotelDestinationName();
  return {
    ...base,
    ...(destinationName !== undefined ? { destinationName } : {}),
    skyscannerEntityId: entityId,
  };
}

function extractFinnHotelSearchMeta(parsedUrl: URL): HotelSearchMeta | undefined {
  const hostname = parsedUrl.hostname.replace(/^www\./, "").toLowerCase();
  if (hostname !== "hotell.finn.no") return undefined;

  const checkIn = readIsoDateParam(parsedUrl, "checkIn");
  const checkOut = readIsoDateParam(parsedUrl, "checkOut");
  if (checkIn === undefined || checkOut === undefined) return undefined;

  const occupancy = parseVioRoomsParam(parsedUrl.searchParams.get("rooms"));
  const base = {
    checkIn,
    checkOut,
    adults: occupancy.adults,
    childAges: occupancy.childAges,
    ...(occupancy.hasUnknownChildren ? { hasUnknownChildren: true } : {}),
    rooms: occupancy.rooms,
  };

  const hotelId = parsedUrl.pathname.match(/^\/Hotel\/(\d+)(?:\/|$)/i)?.[1];
  if (hotelId !== undefined) {
    // Navnet løses opp via SAPI /hotel i resolveHotelSearchMetaNames.
    return { ...base, finnHotelId: hotelId };
  }

  if (!/^\/Hotel\/Search\/?$/i.test(parsedUrl.pathname)) return undefined;
  const placeId = readDigitsParam(parsedUrl, "placeId");
  if (placeId === undefined) return undefined;
  return { ...base, finnPlaceId: placeId };
}

function extractMomondoHotelSearchMeta(parsedUrl: URL): HotelSearchMeta | undefined {
  const hostname = parsedUrl.hostname.replace(/^www\./, "").toLowerCase();
  if (hostname !== "momondo.no" || !parsedUrl.pathname.startsWith("/hotel-search/")) return undefined;

  const segments = parsedUrl.pathname
    .split("/")
    .filter((segment) => segment.length > 0)
    .map((segment) => segment.split(";")[0] ?? segment);
  const locationSegment = segments[1];
  if (locationSegment === undefined) return undefined;

  const checkIn = segments.find((segment) => /^\d{4}-\d{2}-\d{2}$/.test(segment));
  const checkOut = segments.filter((segment) => /^\d{4}-\d{2}-\d{2}$/.test(segment))[1];
  if (checkIn === undefined || checkOut === undefined) return undefined;

  let adults = 2;
  let rooms = 1;
  let hasUnknownChildren = false;
  for (const segment of segments) {
    const adultsMatch = segment.match(/^(\d+)adults$/i);
    if (adultsMatch?.[1] !== undefined) adults = Number.parseInt(adultsMatch[1], 10);
    const roomsMatch = segment.match(/^(\d+)rooms$/i);
    if (roomsMatch?.[1] !== undefined) rooms = Number.parseInt(roomsMatch[1], 10);
    if (/child/i.test(segment)) hasUnknownChildren = true;
  }

  const base = {
    checkIn,
    checkOut,
    adults,
    childAges: [] as number[],
    ...(hasUnknownChildren ? { hasUnknownChildren: true } : {}),
    rooms,
  };

  const decodedLocation = tryDecodeUriComponent(locationSegment);
  const hotelMatch = decodedLocation.match(/^(.+?)(?:,([^,]+?))?-p(\d+)-h(\d+)-details$/i);
  if (hotelMatch !== null) {
    const hotelName = readHotelNameFromSlug(hotelMatch[1]);
    const destinationName = readHotelNameFromSlug(hotelMatch[2]);
    if (hotelName === undefined || hotelMatch[3] === undefined || hotelMatch[4] === undefined) return undefined;
    return {
      ...base,
      hotelName,
      ...(destinationName !== undefined ? { destinationName } : {}),
      momondoPlaceId: hotelMatch[3],
      momondoHid: hotelMatch[4],
    };
  }

  const placeMatch = decodedLocation.match(/^(.+?)-p(\d+)$/i);
  if (placeMatch === null || placeMatch[1] === undefined || placeMatch[2] === undefined) return undefined;
  const destinationName = readHotelNameFromSlug(placeMatch[1].split(",")[0]);
  if (destinationName === undefined) return undefined;
  return {
    ...base,
    destinationName,
    momondoPlaceId: placeMatch[2],
  };
}

function extractBookingHotelSearchMeta(parsedUrl: URL): HotelSearchMeta | undefined {
  const hostname = parsedUrl.hostname.replace(/^www\./, "").toLowerCase();
  if (hostname !== "booking.com" && !hostname.endsWith(".booking.com")) return undefined;
  if (!/^\/hotel\/[a-z]{2}\/[^/]+\.html$/i.test(parsedUrl.pathname)) return undefined;

  const checkIn = readIsoDateParam(parsedUrl, "checkin");
  const checkOut = readIsoDateParam(parsedUrl, "checkout");
  if (checkIn === undefined || checkOut === undefined) return undefined;

  const adults = readNonNegativeIntegerParam(parsedUrl, "group_adults", 2);
  const rooms = readNonNegativeIntegerParam(parsedUrl, "no_rooms", 1);
  const childCount = readNonNegativeIntegerParam(parsedUrl, "group_children", 0);
  const childAges = parsedUrl.searchParams.getAll("age")
    .map((value) => readNonNegativeIntegerValue(value))
    .filter((age): age is number => age !== undefined);

  const hotelLdJson = findHotelLdJson();
  const hotelName = readStringValue(hotelLdJson?.name) ?? readBookingVisibleHotelName();
  if (hotelName === undefined) return undefined;
  const address = isRecord(hotelLdJson?.address) ? hotelLdJson.address : undefined;
  const destinationName = readStringValue(address?.addressLocality)?.split(",")[0]?.trim();

  return {
    hotelName,
    ...(destinationName !== undefined && destinationName.length > 0 ? { destinationName } : {}),
    checkIn,
    checkOut,
    adults,
    childAges: childCount > 0 ? childAges : [],
    ...(childCount > 0 && childAges.length !== childCount ? { hasUnknownChildren: true } : {}),
    rooms,
  };
}

// Expedia-occupancy (hotels.com/expedia): rm1=a2, rm2=a2:c5:c7 (a<voksne>, :c<barnealder> per barn).
function readExpediaHotelOccupancy(parsedUrl: URL): { adults: number; childAges: number[]; rooms: number; hasUnknownChildren: boolean } | undefined {
  let adults = 0;
  const childAges: number[] = [];
  let rooms = 0;
  let hasUnknownChildren = false;
  for (const [key, value] of parsedUrl.searchParams) {
    if (!/^rm\d+$/i.test(key)) continue;
    rooms++;
    const roomAdults = value.match(/^a(\d+)/i)?.[1];
    if (roomAdults === undefined) return undefined;
    adults += Number.parseInt(roomAdults, 10);
    for (const childMatch of value.matchAll(/:c(\d+)?/gi)) {
      const age = readNonNegativeIntegerValue(childMatch[1] ?? "");
      if (age !== undefined) childAges.push(age);
      else hasUnknownChildren = true;
    }
  }
  if (rooms === 0) {
    rooms = 1;
    adults = 2;
  }
  return { adults, childAges, rooms, hasUnknownChildren };
}

// hotels.com-hotellsider: /ho<id>/<navn-slug>/?chkin&chkout&rm1=a2[:c5...]&destination=By, Land
function extractHotelsComHotelSearchMeta(parsedUrl: URL): HotelSearchMeta | undefined {
  const hostname = parsedUrl.hostname.replace(/^www\./, "").toLowerCase();
  if (hostname !== "hotels.com" && !hostname.endsWith(".hotels.com")) return undefined;

  const slug = parsedUrl.pathname.match(/^\/ho\d+\/([^/]+)/i)?.[1];
  if (slug === undefined) return undefined;

  const checkIn = readIsoDateParam(parsedUrl, "chkin");
  const checkOut = readIsoDateParam(parsedUrl, "chkout");
  if (checkIn === undefined || checkOut === undefined) return undefined;

  const occupancy = readExpediaHotelOccupancy(parsedUrl);
  if (occupancy === undefined) return undefined;

  const destinationName = parsedUrl.searchParams.get("destination")?.split(",")[0]?.trim();
  const hotelName = readStringValue(findHotelLdJson()?.name) ??
    readVisibleHotelHeadingName() ??
    stripTrailingDestinationTokens(readHotelNameFromSlug(slug), parsedUrl.searchParams.get("destination"));
  if (hotelName === undefined) return undefined;

  return {
    hotelName,
    ...(destinationName !== undefined && destinationName.length > 0 ? { destinationName } : {}),
    checkIn,
    checkOut,
    adults: occupancy.adults,
    childAges: occupancy.childAges,
    ...(occupancy.hasUnknownChildren ? { hasUnknownChildren: true } : {}),
    rooms: occupancy.rooms,
  };
}

// expedia-hotellsider: /<By>-Hotels-<Navn>.h<id>.Hotel-Information?chkin&chkout&rm1=a2.
function extractExpediaHotelSearchMeta(parsedUrl: URL): HotelSearchMeta | undefined {
  if (!isExpediaHotelHostname(parsedUrl)) return undefined;

  const slug = parsedUrl.pathname.match(/-Hotels-([^/]+?)\.h\d+\.Hotel-Information/i)?.[1];
  if (slug === undefined) return undefined;

  const checkIn = readIsoDateParam(parsedUrl, "chkin");
  const checkOut = readIsoDateParam(parsedUrl, "chkout");
  if (checkIn === undefined || checkOut === undefined) return undefined;

  const occupancy = readExpediaHotelOccupancy(parsedUrl);
  if (occupancy === undefined) return undefined;

  const destinationName = parsedUrl.searchParams.get("destination")?.split(",")[0]?.trim();
  const hotelName = readStringValue(findHotelLdJson()?.name) ??
    readVisibleHotelHeadingName() ??
    readHotelNameFromSlug(slug);
  if (hotelName === undefined) return undefined;

  return {
    hotelName,
    ...(destinationName !== undefined && destinationName.length > 0 ? { destinationName } : {}),
    checkIn,
    checkOut,
    adults: occupancy.adults,
    childAges: occupancy.childAges,
    ...(occupancy.hasUnknownChildren ? { hasUnknownChildren: true } : {}),
    rooms: occupancy.rooms,
  };
}

// hotels.com/expedia-destinasjonssøk: /Hotel-Search?destination&startDate&endDate&adults&rooms.
function extractExpediaHotelSearchResultsMeta(parsedUrl: URL): HotelSearchMeta | undefined {
  const hostname = parsedUrl.hostname.replace(/^www\./, "").toLowerCase();
  const isExpediaFamily = hostname === "hotels.com" || hostname.endsWith(".hotels.com") || isExpediaHotelHostname(parsedUrl);
  if (!isExpediaFamily || !/^\/Hotel-Search\/?$/i.test(parsedUrl.pathname)) return undefined;

  const checkIn = readIsoDateParam(parsedUrl, "startDate") ?? readIsoDateParam(parsedUrl, "d1");
  const checkOut = readIsoDateParam(parsedUrl, "endDate") ?? readIsoDateParam(parsedUrl, "d2");
  if (checkIn === undefined || checkOut === undefined) return undefined;

  const destinationName = parsedUrl.searchParams.get("destination")?.split(",")[0]?.trim();
  if (destinationName === undefined || destinationName.length === 0) return undefined;

  const childrenParam = parsedUrl.searchParams.get("children");
  return {
    destinationName,
    checkIn,
    checkOut,
    adults: readNonNegativeIntegerParam(parsedUrl, "adults", 2),
    childAges: [],
    ...(childrenParam !== null && childrenParam.length > 0 && childrenParam !== "0" ? { hasUnknownChildren: true } : {}),
    rooms: readNonNegativeIntegerParam(parsedUrl, "rooms", 1),
  };
}

function isExpediaHotelHostname(parsedUrl: URL): boolean {
  const hostname = parsedUrl.hostname.replace(/^www\./, "").toLowerCase();
  return /(?:^|\.)expedia\.(?:com|no)$/.test(hostname);
}

// agoda-hotellsider: /<locale>/<hotell-slug>/hotel/<by-cc>.html?checkIn&los&adults&children&rooms.
// checkIn kan være «2026-08-3» (uten nullpadding); checkOut mangler ofte — utledes fra los (netter).
function extractAgodaHotelSearchMeta(parsedUrl: URL): HotelSearchMeta | undefined {
  const hostname = parsedUrl.hostname.replace(/^www\./, "").toLowerCase();
  if (hostname !== "agoda.com" && !hostname.endsWith(".agoda.com")) return undefined;

  const pathMatch = parsedUrl.pathname.match(/^\/(?:[a-z]{2}(?:-[a-z]{2})?\/)?([^/]+)\/hotel\/([^/]+)\.html$/i);
  if (pathMatch === null || pathMatch[1] === undefined || pathMatch[2] === undefined) return undefined;

  const checkIn = readLooseIsoDateParam(parsedUrl, "checkIn");
  if (checkIn === undefined) return undefined;
  const los = readNonNegativeIntegerParam(parsedUrl, "los", 0);
  const checkOut = readLooseIsoDateParam(parsedUrl, "checkOut") ?? (los > 0 ? addDaysToIsoDate(checkIn, los) : undefined);
  if (checkOut === undefined) return undefined;

  const childCount = readNonNegativeIntegerParam(parsedUrl, "children", 0);
  const childAges = (parsedUrl.searchParams.get("childAges") ?? "")
    .split(",")
    .map((value) => readNonNegativeIntegerValue(value.trim()))
    .filter((age): age is number => age !== undefined);

  const cityName = readHotelNameFromSlug(pathMatch[2].replace(/-[a-z]{2}$/i, ""));
  const hotelName = readStringValue(findHotelLdJson()?.name) ??
    readVisibleHotelHeadingName() ??
    stripTrailingDestinationTokens(readHotelNameFromSlug(pathMatch[1]), cityName ?? null);
  if (hotelName === undefined) return undefined;

  return {
    hotelName,
    ...(cityName !== undefined ? { destinationName: cityName } : {}),
    checkIn,
    checkOut,
    adults: readNonNegativeIntegerParam(parsedUrl, "adults", 2),
    childAges: childCount > 0 ? childAges : [],
    ...(childCount > 0 && childAges.length !== childCount ? { hasUnknownChildren: true } : {}),
    rooms: readNonNegativeIntegerParam(parsedUrl, "rooms", 1),
  };
}

// agoda-søkesider: /<locale>/search?checkIn&checkOut&adults&children&rooms&textToSearch=….
// Med selectedproperty/hotel-param er textToSearch et hotellnavn (→ live prismatch),
// ellers en destinasjon (→ deeplenker). checkOut kan mangle — utledes fra los.
function extractAgodaHotelSearchResultsMeta(parsedUrl: URL): HotelSearchMeta | undefined {
  const hostname = parsedUrl.hostname.replace(/^www\./, "").toLowerCase();
  if (hostname !== "agoda.com" && !hostname.endsWith(".agoda.com")) return undefined;
  if (!/^\/(?:[a-z]{2}(?:-[a-z]{2})?\/)?search\/?$/i.test(parsedUrl.pathname)) return undefined;

  const checkIn = readLooseIsoDateParam(parsedUrl, "checkIn");
  if (checkIn === undefined) return undefined;
  const los = readNonNegativeIntegerParam(parsedUrl, "los", 0);
  const checkOut = readLooseIsoDateParam(parsedUrl, "checkOut") ?? (los > 0 ? addDaysToIsoDate(checkIn, los) : undefined);
  if (checkOut === undefined) return undefined;

  const textToSearch = parsedUrl.searchParams.get("textToSearch")?.trim();
  if (textToSearch === undefined || textToSearch.length === 0) return undefined;

  const childCount = readNonNegativeIntegerParam(parsedUrl, "children", 0);
  const base = {
    checkIn,
    checkOut,
    adults: readNonNegativeIntegerParam(parsedUrl, "adults", 2),
    childAges: [] as number[],
    ...(childCount > 0 ? { hasUnknownChildren: true } : {}),
    rooms: readNonNegativeIntegerParam(parsedUrl, "rooms", 1),
  };

  const propertyId = readDigitsParam(parsedUrl, "selectedproperty") ?? readDigitsParam(parsedUrl, "hotel");
  if (propertyId !== undefined) {
    return { ...base, hotelName: textToSearch };
  }

  const destinationName = textToSearch.split(",")[0]?.trim();
  if (destinationName === undefined || destinationName.length === 0) return undefined;
  return { ...base, destinationName };
}

// booking-destinasjonssøk: /searchresults*.html?ss=By&checkin&checkout&group_adults&no_rooms.
function extractBookingHotelSearchResultsMeta(parsedUrl: URL): HotelSearchMeta | undefined {
  const hostname = parsedUrl.hostname.replace(/^www\./, "").toLowerCase();
  if (hostname !== "booking.com" && !hostname.endsWith(".booking.com")) return undefined;
  if (!/^\/searchresults[^/]*\.html$/i.test(parsedUrl.pathname)) return undefined;

  const checkIn = readIsoDateParam(parsedUrl, "checkin");
  const checkOut = readIsoDateParam(parsedUrl, "checkout");
  if (checkIn === undefined || checkOut === undefined) return undefined;

  const destinationName = parsedUrl.searchParams.get("ss")?.split(",")[0]?.trim();
  if (destinationName === undefined || destinationName.length === 0) return undefined;

  const childCount = readNonNegativeIntegerParam(parsedUrl, "group_children", 0);
  return {
    destinationName,
    checkIn,
    checkOut,
    adults: readNonNegativeIntegerParam(parsedUrl, "group_adults", 2),
    childAges: [],
    ...(childCount > 0 ? { hasUnknownChildren: true } : {}),
    rooms: readNonNegativeIntegerParam(parsedUrl, "no_rooms", 1),
  };
}

// trip.com-destinasjonssøk: /hotels/list?cityName=By&checkIn&checkOut&adult&children&crn.
function extractTripcomHotelListMeta(parsedUrl: URL): HotelSearchMeta | undefined {
  const hostname = parsedUrl.hostname.replace(/^www\./, "").toLowerCase();
  if (hostname !== "trip.com" && !hostname.endsWith(".trip.com")) return undefined;
  if (!/^\/hotels\/list\/?$/i.test(parsedUrl.pathname)) return undefined;

  const checkIn = readIsoDateParam(parsedUrl, "checkIn");
  const checkOut = readIsoDateParam(parsedUrl, "checkOut");
  if (checkIn === undefined || checkOut === undefined) return undefined;

  const destinationName = (parsedUrl.searchParams.get("cityName") ?? parsedUrl.searchParams.get("searchWord"))?.split(",")[0]?.trim();
  if (destinationName === undefined || destinationName.length === 0) return undefined;

  const childCount = readNonNegativeIntegerParam(parsedUrl, "children", 0);
  return {
    destinationName,
    checkIn,
    checkOut,
    adults: readNonNegativeIntegerParam(parsedUrl, "adult", 2),
    childAges: [],
    ...(childCount > 0 ? { hasUnknownChildren: true } : {}),
    rooms: readNonNegativeIntegerParam(parsedUrl, "crn", 1),
  };
}

// «2026-8-3» → «2026-08-03» (agoda nullpadder ikke datoene sine).
function readLooseIsoDateParam(parsedUrl: URL, key: string): string | undefined {
  const value = parsedUrl.searchParams.get(key)?.trim();
  const match = value?.match(/^(\d{4})-(\d{1,2})-(\d{1,2})$/);
  if (match === null || match === undefined) return undefined;
  return readIsoDateValue(`${match[1]}-${match[2]?.padStart(2, "0")}-${match[3]?.padStart(2, "0")}`);
}

// trip.com-hotellsider: /hotels/detail/?hotelId&checkIn&checkOut&adult&children&ages&crn&cityEnName.
// Navnet finnes ikke i URL-en — leses fra LD-JSON/h1.
function extractTripcomHotelSearchMeta(parsedUrl: URL): HotelSearchMeta | undefined {
  const hostname = parsedUrl.hostname.replace(/^www\./, "").toLowerCase();
  if (hostname !== "trip.com" && !hostname.endsWith(".trip.com")) return undefined;
  if (!parsedUrl.pathname.startsWith("/hotels/")) return undefined;
  if (!/\/detail\b|-detail-/i.test(parsedUrl.pathname)) return undefined;

  const checkIn = readIsoDateParam(parsedUrl, "checkIn");
  const checkOut = readIsoDateParam(parsedUrl, "checkOut");
  if (checkIn === undefined || checkOut === undefined) return undefined;

  const adults = readNonNegativeIntegerParam(parsedUrl, "adult", 2);
  const rooms = readNonNegativeIntegerParam(parsedUrl, "crn", 1);
  const childCount = readNonNegativeIntegerParam(parsedUrl, "children", 0);
  const childAges = (parsedUrl.searchParams.get("ages") ?? "")
    .split(",")
    .map((value) => readNonNegativeIntegerValue(value.trim()))
    .filter((age): age is number => age !== undefined);

  const hotelName = readStringValue(findHotelLdJson()?.name) ?? readVisibleHotelHeadingName();
  if (hotelName === undefined) return undefined;
  const destinationName = parsedUrl.searchParams.get("cityEnName")?.trim();

  return {
    hotelName,
    ...(destinationName !== undefined && destinationName.length > 0 ? { destinationName } : {}),
    checkIn,
    checkOut,
    adults,
    childAges: childCount > 0 ? childAges : [],
    ...(childCount > 0 && childAges.length !== childCount ? { hasUnknownChildren: true } : {}),
    rooms,
  };
}

// Slugger på hotels.com har by/land limt på slutten («…-hotel-shanghai-china») —
// fjern destinasjonstokens bakfra så navnematchingen og tittelen blir rene.
function stripTrailingDestinationTokens(name: string | undefined, destination: string | null): string | undefined {
  if (name === undefined || destination === null) return name;
  const destinationTokens = new Set(normalizeHotelNameText(destination).split(" ").filter((token) => token.length > 0));
  if (destinationTokens.size === 0) return name;
  const words = name.split(" ");
  while (words.length > 1 && destinationTokens.has(normalizeHotelNameText(words[words.length - 1] ?? ""))) {
    words.pop();
  }
  return words.join(" ");
}

// Hotellnavnet i sidens h1 — brukes der URL-en ikke har (rent) navn.
function readVisibleHotelHeadingName(): string | undefined {
  const heading = document.querySelector("h1")?.innerText.replace(/\s+/g, " ").trim();
  return heading !== undefined && heading.length >= 3 && heading.length <= 120 ? heading : undefined;
}

function findHotelLdJson(): Record<string, unknown> | undefined {
  for (const entry of readLdJsonEntries()) {
    const hotel = findTypedLdJson(entry, "Hotel");
    if (hotel !== undefined) return hotel;
  }
  return undefined;
}

function readBookingVisibleHotelName(): string | undefined {
  const heading = document.querySelector<HTMLElement>('h2[data-testid="title"], [data-testid="property-header"] h2, #hp_hotel_name');
  const name = heading?.innerText.replace(/\s+/g, " ").trim();
  return name !== undefined && name.length >= 3 && name.length <= 120 ? name : undefined;
}

// «Hoteller i Bergen»-overskrift/tittel på søkesider uten navn i URL-en.
function readVisibleHotelDestinationName(): string | undefined {
  const candidates = [
    document.querySelector("h1")?.textContent ?? "",
    document.title,
  ];
  for (const candidate of candidates) {
    const match = candidate.match(/hotell?e?r?\s+i\s+(.+?)(?:\s*[-–—|·].*)?$/i) ?? candidate.match(/hotels?\s+in\s+(.+?)(?:\s*[-–—|·].*)?$/i);
    const name = match?.[1]?.trim();
    if (name !== undefined && name.length >= 2 && name.length <= 60) return name;
  }

  // Skyscanner-søket har generisk tittel/ingen h1 — destinasjonen står i
  // søkefeltet. Feil verdi er ufarlig: kildene krever eksakt navnetreff etterpå.
  for (const input of Array.from(document.querySelectorAll<HTMLInputElement>('input[type="text"], input:not([type])')).slice(0, 30)) {
    const value = input.value.replace(/\s+/g, " ").trim();
    if (
      value.length >= 2 && value.length <= 60 &&
      /\p{L}/u.test(value) && !/\d/.test(value) &&
      !/voksn|adult|\brom\b|room|natt|night|gjest|guest/i.test(value)
    ) {
      return value.split(",")[0]?.trim();
    }
  }
  return undefined;
}

function readHotelNameFromSlug(slug: string | undefined): string | undefined {
  if (slug === undefined) return undefined;
  const name = tryDecodeUriComponent(slug).replace(/[-_+]+/g, " ").replace(/\s+/g, " ").trim();
  if (name.length < 2 || name.length > 120) return undefined;
  // Slugger er små bokstaver («scandic bergen city») — tittel-cas dem for visning.
  return name === name.toLowerCase()
    ? name.replace(/\p{L}+/gu, (word) => `${word[0]?.toUpperCase() ?? ""}${word.slice(1)}`)
    : name;
}

function tryDecodeUriComponent(value: string): string {
  try {
    return decodeURIComponent(value);
  } catch {
    return value;
  }
}

function readDigitsParam(parsedUrl: URL, key: string): string | undefined {
  const value = parsedUrl.searchParams.get(key);
  return value !== null && /^\d+$/.test(value) ? value : undefined;
}

// Vio-occupancy («2», «2:4,6», «2|2» = rom-adskilt med |, barnealdre etter :).
function parseVioRoomsParam(value: string | null): { adults: number; childAges: number[]; rooms: number; hasUnknownChildren: boolean } {
  if (value === null || value.trim().length === 0) {
    return { adults: 2, childAges: [], rooms: 1, hasUnknownChildren: false };
  }

  let adults = 0;
  const childAges: number[] = [];
  let hasUnknownChildren = false;
  const parts = value.split("|");
  for (const part of parts) {
    const [adultsPart, agesPart] = part.split(":");
    const partAdults = readNonNegativeIntegerValue(adultsPart?.trim());
    if (partAdults === undefined) return { adults: 0, childAges: [], rooms: 0, hasUnknownChildren: true };
    adults += partAdults;
    if (agesPart !== undefined && agesPart.trim().length > 0) {
      for (const ageText of agesPart.split(",")) {
        const age = readNonNegativeIntegerValue(ageText.trim());
        if (age === undefined) hasUnknownChildren = true;
        else childAges.push(age);
      }
    }
  }
  return { adults, childAges, rooms: parts.length, hasUnknownChildren };
}

function buildVioRoomsParam(meta: HotelSearchMeta): string {
  const roomCount = Math.max(1, meta.rooms);
  const baseAdults = Math.floor(meta.adults / roomCount);
  const extraAdults = meta.adults % roomCount;
  const parts: string[] = [];
  for (let index = 0; index < roomCount; index++) {
    parts.push(String(baseAdults + (index < extraAdults ? 1 : 0)));
  }
  if (meta.childAges.length > 0) {
    parts[0] = `${parts[0]}:${meta.childAges.join(",")}`;
  }
  return parts.join("|");
}

// --------------------------- Navnematching ---------------------------------

function normalizeHotelNameText(value: string): string {
  return value
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9æøå]+/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

function collectHotelNameTokens(value: string, destinationName: string | undefined): string[] {
  const destinationTokens = new Set(
    destinationName !== undefined ? normalizeHotelNameText(destinationName).split(" ") : [],
  );
  return normalizeHotelNameText(value)
    .split(" ")
    .filter((token) => token.length > 0 && !HOTEL_NAME_STOPWORDS.has(token) && !destinationTokens.has(token));
}

// Streng matching: signifikante tokens (uten generiske ord og destinasjonsnavn)
// må være identiske. Heller ingen rad enn feil hotell.
function isHotelNameMatch(meta: HotelSearchMeta, candidateName: string, candidateCity: string | undefined): boolean {
  if (meta.hotelName === undefined) return false;
  if (candidateCity !== undefined && meta.destinationName !== undefined && !isHotelCityMatch(candidateCity, meta.destinationName)) {
    return false;
  }

  const targetTokens = collectHotelNameTokens(meta.hotelName, meta.destinationName);
  const candidateTokens = collectHotelNameTokens(candidateName, meta.destinationName);
  if (targetTokens.length === 0 || candidateTokens.length === 0) {
    return normalizeHotelNameText(meta.hotelName) === normalizeHotelNameText(candidateName);
  }
  const targetSet = new Set(targetTokens);
  const candidateSet = new Set(candidateTokens);
  return targetSet.size === candidateSet.size && [...targetSet].every((token) => candidateSet.has(token));
}

// Tåler «Bangkok» vs «Bangkok (provins)» og andre inneholder-varianter.
function isHotelCityMatch(candidateCity: string, destinationName: string): boolean {
  const normalizedCandidate = normalizeHotelNameText(candidateCity);
  const normalizedDestination = normalizeHotelNameText(destinationName);
  if (normalizedCandidate.length === 0 || normalizedDestination.length === 0) return true;
  return normalizedCandidate === normalizedDestination ||
    normalizedCandidate.includes(normalizedDestination) ||
    normalizedDestination.includes(normalizedCandidate);
}

function buildHotelResolutionQuery(meta: HotelSearchMeta): string {
  const hotelName = meta.hotelName ?? "";
  if (meta.destinationName === undefined) return hotelName;
  const normalizedName = normalizeHotelNameText(hotelName);
  const destinationTokens = normalizeHotelNameText(meta.destinationName).split(" ");
  const missingDestination = destinationTokens.some((token) => !normalizedName.includes(token));
  return missingDestination ? `${hotelName} ${meta.destinationName}` : hotelName;
}

function formatHotelQuoteAlternatives(quotes: HotelOfferQuote[], nights?: number): PriceMatchAlternative[] {
  return quotes.slice(0, FLIGHT_OFFER_CANDIDATE_LIMIT).map((quote) => ({
    shopName: quote.provider,
    price: nights !== undefined && nights >= 1
      ? `${formatNokFlightPrice(quote.totalAmount / nights)}/natt (${formatNokFlightPrice(quote.totalAmount)} totalt)`
      : formatNokFlightPrice(quote.totalAmount),
    amount: quote.totalAmount,
    sortAmount: quote.totalAmount,
    currency: "NOK",
    ...(quote.roomName !== undefined ? { platform: quote.roomName } : {}),
  }));
}

function buildHotelPriceMatchOffer(input: {
  source: NonNullable<PriceMatchOffer["source"]>;
  sourceName: string;
  stayTitle: string;
  searchDetails: string;
  productUrl: string;
  quotes?: HotelOfferQuote[];
  nights?: number;
  searchIncomplete?: boolean;
}): PriceMatchOffer {
  const best = input.quotes?.[0];
  if (best === undefined) {
    return {
      source: input.source,
      sourceName: input.sourceName,
      travelKind: "hotel",
      details: input.searchDetails,
      matchedExactProduct: true,
      shopName: input.searchDetails,
      price: "?",
      amount: FLIGHT_STATIC_PRICE_SORT_AMOUNT,
      sortAmount: FLIGHT_STATIC_PRICE_SORT_AMOUNT,
      currency: "NOK",
      productName: input.stayTitle,
      productUrl: input.productUrl,
    };
  }

  // Raden viser snittpris per natt (sammenlignbar med sidens egne priser); totalprisen
  // ligger fortsatt i amount/sortAmount (sortering) og i tooltipen. Romnavn kun i tooltipen.
  const nights = input.nights !== undefined && input.nights >= 1 ? input.nights : undefined;
  return {
    source: input.source,
    sourceName: input.sourceName,
    travelKind: "hotel",
    details: input.searchDetails,
    matchedExactProduct: true,
    shopName: best.provider,
    price: formatNokFlightPrice(nights !== undefined ? best.totalAmount / nights : best.totalAmount),
    amount: best.totalAmount,
    sortAmount: best.totalAmount,
    currency: "NOK",
    productName: input.stayTitle,
    productUrl: input.productUrl,
    offerUrl: input.productUrl,
    ...(input.searchIncomplete === true ? { searchIncomplete: true } : {}),
    alternatives: formatHotelQuoteAlternatives(input.quotes ?? [], nights),
  };
}

// ------------------------------ FINN (Vio SAPI) ----------------------------

function buildVioBaseParams(meta: HotelSearchMeta, searchId: string, anonymousId: string): URLSearchParams {
  return new URLSearchParams({
    checkIn: meta.checkIn,
    checkOut: meta.checkOut,
    rooms: buildVioRoomsParam(meta),
    currency: "NOK",
    language: "no",
    brand: "finn",
    userCountry: "NO",
    optimizeRooms: "false",
    getAllOffers: "true",
    searchId,
    anonymousId,
  });
}

function vioJsonRequest(path: string, params: URLSearchParams): Promise<unknown | undefined> {
  return userscriptJsonRequest(`${VIO_SAPI_BASE_URL}${path}?${params.toString()}`, {
    headers: { Accept: "application/json", "x-api-key": VIO_SAPI_API_KEY },
    credentials: "omit",
    timeoutMs: 15000,
  });
}

async function fetchVioHotelInfoById(hotelId: string): Promise<VioHotelInfo | undefined> {
  const params = new URLSearchParams({
    id: hotelId,
    language: "no,en",
    currency: "NOK",
    attributes: "objectID,hotelName,placeDN,placeDisplayName,navPathInfo",
  });
  const value = await vioJsonRequest("/hotel", params);
  if (!isRecord(value)) return undefined;
  const hotelName = readStringValue(value.hotelName);
  if (hotelName === undefined) return undefined;
  // placeDisplayName starter gjerne med bydel («Bang Chak, Bangkok») — bynavnet
  // må komme fra navPathInfo, ellers avviser city-sjekken de andre kildene.
  const cityName = (readVioNavPathCityName(value.navPathInfo) ?? readStringValue(value.placeDisplayName))?.split(",")[0]?.trim();
  return {
    hotelId,
    hotelName,
    ...(cityName !== undefined && cityName.length > 0 ? { cityName } : {}),
  };
}

function readVioNavPathCityName(navPathInfo: unknown): string | undefined {
  if (!isRecord(navPathInfo) || !isRecord(navPathInfo.city)) return undefined;
  return readStringValue(navPathInfo.city.name);
}

async function fetchVioPlaceNameById(placeId: string, meta: HotelSearchMeta): Promise<string | undefined> {
  const params = buildVioBaseParams(meta, createRandomRequestId(), createRandomRequestId());
  params.set("placeId", placeId);
  const value = await vioJsonRequest("/anchor", params);
  if (!isRecord(value) || !isRecord(value.anchor)) return undefined;
  return readStringValue(value.anchor.placeDisplayName) ?? readStringValue(value.anchor.placeName);
}

function fetchCachedVioHotelAnchor(meta: HotelSearchMeta): Promise<VioHotelInfo | undefined> {
  const query = buildHotelResolutionQuery(meta);
  return readTimedPromiseCache(vioHotelAnchorCache, query, () => fetchVioHotelAnchor(query, meta));
}

async function fetchVioHotelAnchor(query: string, meta: HotelSearchMeta): Promise<VioHotelInfo | undefined> {
  const params = buildVioBaseParams(meta, createRandomRequestId(), createRandomRequestId());
  params.set("query", query);
  const value = await vioJsonRequest("/anchor", params);
  if (!isRecord(value) || value.anchorType !== "hotel" || !isRecord(value.anchor)) return undefined;

  const hotelId = readStringValue(value.anchor.objectID)?.match(/^hotel:(\d+)$/)?.[1];
  const hotelName = readStringValue(value.anchor.hotelName);
  if (hotelId === undefined || hotelName === undefined) return undefined;
  const cityName = (
    readVioNavPathCityName(value.anchor.navPathInfo) ??
    readStringValue(value.anchor.placeADN) ??
    readStringValue(value.anchor.placeDN)
  )?.split(",")[0]?.trim();
  return {
    hotelId,
    hotelName,
    ...(cityName !== undefined && cityName.length > 0 ? { cityName } : {}),
  };
}

async function resolveVioHotelForMeta(meta: HotelSearchMeta): Promise<VioHotelInfo | undefined> {
  if (meta.finnHotelId !== undefined) {
    return { hotelId: meta.finnHotelId, hotelName: meta.hotelName ?? "" };
  }
  const anchor = await fetchCachedVioHotelAnchor(meta);
  if (anchor === undefined || !isHotelNameMatch(meta, anchor.hotelName, anchor.cityName)) return undefined;
  return anchor;
}

async function pollVioHotelOffers(
  hotelId: string,
  meta: HotelSearchMeta,
  options?: FlightOfferFindOptions,
): Promise<HotelOfferPollResult | undefined> {
  const searchId = createRandomRequestId();
  const anonymousId = createRandomRequestId();
  const maxAttempts = options?.refresh === true ? VIO_HOTEL_OFFER_REFRESH_POLL_ATTEMPTS : VIO_HOTEL_OFFER_POLL_ATTEMPTS;

  let latestResult: HotelOfferPollResult | undefined;
  for (let attempt = 0; attempt < maxAttempts; attempt++) {
    if (attempt > 0) await sleep(VIO_HOTEL_OFFER_POLL_INTERVAL_MS);

    const params = buildVioBaseParams(meta, searchId, anonymousId);
    params.set("hotelIds", hotelId);
    params.set("clientRequestId", createRandomRequestId());
    const value = await vioJsonRequest("/offers/poll", params);
    if (!isRecord(value)) continue;

    const results = readRecordArray(value.results);
    const offers = readRecordArray(results.find((result) => readStringValue(result.id) === hotelId)?.offers);
    const complete = isRecord(value.status) && value.status.complete === true;
    latestResult = {
      quotes: collectVioHotelQuotes(offers),
      searchComplete: complete,
    };
    if (complete) break;
  }
  return latestResult;
}

function collectVioHotelQuotes(offers: Array<Record<string, unknown>>): HotelOfferQuote[] {
  const cheapestByProvider = new Map<string, HotelOfferQuote>();
  for (const offer of offers) {
    if (!isRecord(offer.rate)) continue;
    const base = readNumberValue(offer.rate.base);
    const taxes = readNumberValue(offer.rate.taxes) ?? 0;
    const hotelFees = readNumberValue(offer.rate.hotelFees) ?? 0;
    if (base === undefined || base <= 0) continue;
    const totalAmount = Math.round(base + taxes + hotelFees);

    const metadata = isRecord(offer.metadata) ? offer.metadata : undefined;
    const brandInfo = metadata !== undefined && isRecord(metadata.brandInfo) ? metadata.brandInfo : undefined;
    const provider = readStringValue(brandInfo?.brandName) ?? readStringValue(offer.providerCode) ?? "Ukjent";

    const existing = cheapestByProvider.get(provider);
    if (existing === undefined || totalAmount < existing.totalAmount) {
      cheapestByProvider.set(provider, { provider, totalAmount });
    }
  }
  return [...cheapestByProvider.values()].sort((left, right) => left.totalAmount - right.totalAmount);
}

function buildFinnHotelPageUrl(hotelId: string, meta: HotelSearchMeta): string {
  const params = new URLSearchParams({
    checkIn: meta.checkIn,
    checkOut: meta.checkOut,
    rooms: buildVioRoomsParam(meta),
    userCountry: "NO",
  });
  return `https://hotell.finn.no/Hotel/${hotelId}/no?${params.toString()}`;
}

function buildFinnHotelSearchUrl(placeId: string, meta: HotelSearchMeta): string {
  const params = new URLSearchParams({
    placeId,
    checkIn: meta.checkIn,
    checkOut: meta.checkOut,
    rooms: buildVioRoomsParam(meta),
    userSearch: "1",
  });
  return `https://hotell.finn.no/Hotel/Search?${params.toString()}`;
}

async function findFinnHotelPriceMatchOffer(
  meta: HotelSearchMeta,
  stayTitle: string,
  searchDetails: string,
  deeplinkOnly: boolean,
  options?: FlightOfferFindOptions,
): Promise<PriceMatchOffer | undefined> {
  if (meta.hotelName === undefined) {
    // Destinasjonssøk: deeplenke til samme søk.
    const placeId = meta.finnPlaceId ?? await fetchVioPlaceIdByDestination(meta);
    if (placeId === undefined) return undefined;
    return buildHotelPriceMatchOffer({
      source: "finnreise",
      sourceName: "FINN",
      stayTitle,
      searchDetails,
      productUrl: buildFinnHotelSearchUrl(placeId, meta),
    });
  }

  const hotel = await resolveVioHotelForMeta(meta);
  if (hotel === undefined) return undefined;
  const productUrl = buildFinnHotelPageUrl(hotel.hotelId, meta);
  // SAPI-prisene for flerromssøk stemmer ikke med det finn-siden viser
  // (verifisert 2026-07-05: «2|2» ga ettroms-pris) — kun deeplenke da.
  if (deeplinkOnly || meta.rooms > 1) {
    return buildHotelPriceMatchOffer({ source: "finnreise", sourceName: "FINN", stayTitle, searchDetails, productUrl });
  }

  const pollResult = await pollVioHotelOffers(hotel.hotelId, meta, options);
  if (pollResult === undefined || pollResult.quotes.length === 0) return undefined;
  return buildHotelPriceMatchOffer({
    source: "finnreise",
    sourceName: "FINN",
    stayTitle,
    searchDetails,
    productUrl,
    quotes: pollResult.quotes,
    nights: countHotelStayNights(meta),
    ...(pollResult.searchComplete ? {} : { searchIncomplete: true }),
  });
}

async function fetchVioPlaceIdByDestination(meta: HotelSearchMeta): Promise<string | undefined> {
  if (meta.destinationName === undefined) return undefined;
  const params = buildVioBaseParams(meta, createRandomRequestId(), createRandomRequestId());
  params.set("query", meta.destinationName);
  const value = await vioJsonRequest("/anchor", params);
  if (!isRecord(value) || value.anchorType !== "place" || !isRecord(value.anchor)) return undefined;
  const placeName = readStringValue(value.anchor.placeDisplayName) ?? readStringValue(value.anchor.placeName);
  if (placeName === undefined || !isHotelCityMatch(placeName, meta.destinationName)) return undefined;
  return readStringValue(value.anchor.objectID)?.match(/^place:(\d+)$/)?.[1];
}

// ------------------------------ Skyscanner ---------------------------------

function fetchCachedSkyscannerHotelSuggestions(query: string): Promise<SkyscannerHotelSuggestion[] | undefined> {
  return readTimedPromiseCache(skyscannerHotelSuggestionCache, query, () => fetchSkyscannerHotelSuggestions(query));
}

async function fetchSkyscannerHotelSuggestions(query: string): Promise<SkyscannerHotelSuggestion[] | undefined> {
  const value = await userscriptJsonRequest(`${SKYSCANNER_HOTEL_AUTOSUGGEST_BASE_URL}${encodeURIComponent(query)}`, {
    headers: { Accept: "application/json" },
    // Skyscanner-cookies (PerimeterX) må med, som for flyene.
    credentials: "include",
    timeoutMs: 15000,
  });
  if (!Array.isArray(value)) return undefined;

  const suggestions: SkyscannerHotelSuggestion[] = [];
  for (const item of value) {
    if (!isRecord(item)) continue;
    const entityId = readStringValue(item.entity_id);
    const name = readStringValue(item.entity_name);
    if (entityId === undefined || name === undefined) continue;
    const cityName = readStringValue(item.hierarchy)?.split("|")[0]?.trim();
    suggestions.push({
      entityId,
      name,
      ...(cityName !== undefined && cityName.length > 0 ? { cityName } : {}),
      isHotel: readStringValue(item.class) === "Hotel",
    });
  }
  return suggestions;
}

async function resolveSkyscannerHotelIdForMeta(meta: HotelSearchMeta): Promise<string | undefined> {
  if (meta.skyscannerHotelId !== undefined) return meta.skyscannerHotelId;
  const suggestions = await fetchCachedSkyscannerHotelSuggestions(buildHotelResolutionQuery(meta));
  return suggestions?.find((suggestion) => suggestion.isHotel && isHotelNameMatch(meta, suggestion.name, suggestion.cityName))?.entityId;
}

function buildSkyscannerHotelTravellerContext(meta: HotelSearchMeta): Record<string, unknown> {
  return {
    market: "NO",
    locale: "nb-NO",
    currency: "NOK",
    checkinDate: meta.checkIn,
    checkoutDate: meta.checkOut,
    adults: meta.adults,
    childrenAges: meta.childAges,
    rooms: meta.rooms,
  };
}

type SkyscannerHotelDetailPriceResult = HotelOfferPollResult & {
  detailsPageUrl?: string;
};

async function pollSkyscannerHotelDetailPrice(
  hotelId: string,
  meta: HotelSearchMeta,
  options?: FlightOfferFindOptions,
): Promise<SkyscannerHotelDetailPriceResult | undefined> {
  const payload = {
    hotelId,
    entityId: meta.skyscannerEntityId ?? "",
    filters: [],
    priceType: "PRICE_TYPE_PER_NIGHT",
    travellerContext: buildSkyscannerHotelTravellerContext(meta),
    requestContext: { debug: false },
    sessionId: createRandomRequestId().replace(/-/g, ""),
  };
  const maxAttempts = options?.refresh === true ? SKYSCANNER_HOTEL_REFRESH_POLL_ATTEMPTS : SKYSCANNER_HOTEL_POLL_ATTEMPTS;

  let latestResult: SkyscannerHotelDetailPriceResult | undefined;
  for (let attempt = 0; attempt < maxAttempts; attempt++) {
    if (attempt > 0) await sleep(SKYSCANNER_HOTEL_POLL_INTERVAL_MS);

    const value = await userscriptJsonRequest(SKYSCANNER_HOTEL_DETAIL_PRICE_ENDPOINT, {
      method: "POST",
      headers: SKYSCANNER_HOTEL_BFF_HEADERS,
      body: JSON.stringify(payload),
      credentials: "include",
      timeoutMs: 30000,
    });
    if (!isRecord(value)) continue;

    const complete = readStringValue(value.pollingStatus) === "SEARCH_STATUS_COMPLETED";
    const detailsPageUrl = readStringValue(value.detailsPageUrl);
    latestResult = {
      quotes: collectSkyscannerHotelQuotes(readRecordArray(value.offers)),
      searchComplete: complete,
      ...(detailsPageUrl !== undefined ? { detailsPageUrl } : {}),
    };
    if (complete) break;
  }
  return latestResult;
}

function collectSkyscannerHotelQuotes(offers: Array<Record<string, unknown>>): HotelOfferQuote[] {
  const cheapestByProvider = new Map<string, HotelOfferQuote>();
  for (const offer of offers) {
    const price = isRecord(offer.price) ? offer.price : undefined;
    // priceWithAllTaxes er totalpris for hele oppholdet; price-feltet er per natt.
    const totalAmount = readNumberValue(price?.priceWithAllTaxes) ?? readNumberValue(price?.secondaryPrice);
    if (totalAmount === undefined || totalAmount <= 0) continue;
    const partner = isRecord(offer.partner) ? offer.partner : undefined;
    const provider = readStringValue(partner?.name) ?? "Ukjent";
    const roomName = readStringValue(offer.roomName);

    const roundedAmount = Math.round(totalAmount);
    const existing = cheapestByProvider.get(provider);
    if (existing === undefined || roundedAmount < existing.totalAmount) {
      cheapestByProvider.set(provider, {
        provider,
        totalAmount: roundedAmount,
        ...(roomName !== undefined ? { roomName } : {}),
      });
    }
  }
  return [...cheapestByProvider.values()].sort((left, right) => left.totalAmount - right.totalAmount);
}

function buildSkyscannerHotelSearchUrl(entityId: string, meta: HotelSearchMeta): string {
  const params = new URLSearchParams({
    entity_id: entityId,
    checkin: meta.checkIn,
    checkout: meta.checkOut,
    adults: String(meta.adults),
    rooms: String(meta.rooms),
    ...(meta.breakfastOnly === true ? { meal_plan: "breakfast_included" } : {}),
  });
  return `https://www.skyscanner.no/hotels/search?${params.toString()}`;
}

function appendSkyscannerHotelTravellerParams(detailsPageUrl: string, meta: HotelSearchMeta): string {
  const parsedUrl = parseUrl(detailsPageUrl);
  if (parsedUrl === undefined) return detailsPageUrl;
  parsedUrl.searchParams.set("checkin", meta.checkIn);
  parsedUrl.searchParams.set("checkout", meta.checkOut);
  parsedUrl.searchParams.set("adults", String(meta.adults));
  parsedUrl.searchParams.set("rooms", String(meta.rooms));
  if (meta.breakfastOnly === true) parsedUrl.searchParams.set("meal_plan", "breakfast_included");
  return parsedUrl.toString();
}

async function findSkyscannerHotelPriceMatchOffer(
  meta: HotelSearchMeta,
  stayTitle: string,
  searchDetails: string,
  deeplinkOnly: boolean,
  options?: FlightOfferFindOptions,
): Promise<PriceMatchOffer | undefined> {
  if (meta.hotelName === undefined) {
    const entityId = meta.skyscannerEntityId ?? await resolveSkyscannerDestinationEntityId(meta);
    if (entityId === undefined) return undefined;
    return buildHotelPriceMatchOffer({
      source: "skyscanner",
      sourceName: "Skyscanner",
      stayTitle,
      searchDetails,
      productUrl: buildSkyscannerHotelSearchUrl(entityId, meta),
    });
  }

  const hotelId = await resolveSkyscannerHotelIdForMeta(meta);
  if (hotelId === undefined) return undefined;

  const result = await pollSkyscannerHotelDetailPrice(hotelId, meta, options);
  if (result === undefined) return undefined;
  const productUrl = result.detailsPageUrl !== undefined
    ? appendSkyscannerHotelTravellerParams(result.detailsPageUrl, meta)
    : undefined;
  if (productUrl === undefined) return undefined;

  if (deeplinkOnly) {
    return buildHotelPriceMatchOffer({ source: "skyscanner", sourceName: "Skyscanner", stayTitle, searchDetails, productUrl });
  }
  if (result.quotes.length === 0) return undefined;
  return buildHotelPriceMatchOffer({
    source: "skyscanner",
    sourceName: "Skyscanner",
    stayTitle,
    searchDetails,
    productUrl,
    quotes: result.quotes,
    nights: countHotelStayNights(meta),
    ...(result.searchComplete ? {} : { searchIncomplete: true }),
  });
}

async function resolveSkyscannerDestinationEntityId(meta: HotelSearchMeta): Promise<string | undefined> {
  if (meta.destinationName === undefined) return undefined;
  const suggestions = await fetchCachedSkyscannerHotelSuggestions(meta.destinationName);
  const normalizedDestination = normalizeHotelNameText(meta.destinationName);
  return suggestions?.find((suggestion) => !suggestion.isHotel && normalizeHotelNameText(suggestion.name) === normalizedDestination)?.entityId;
}

// ------------------------------- momondo -----------------------------------

function fetchCachedMomondoSmartyResults(query: string): Promise<Array<Record<string, unknown>> | undefined> {
  return readTimedPromiseCache(momondoHotelSmartyCache, query, () => fetchMomondoSmartyResults(query));
}

async function fetchMomondoSmartyResults(query: string): Promise<Array<Record<string, unknown>> | undefined> {
  const params = new URLSearchParams({
    f: "j",
    s: "50",
    where: query,
    lc_cc: "NO",
    lc: "no",
    sv: "5",
  });
  const value = await userscriptJsonRequest(`${MOMONDO_SMARTY_ENDPOINT}?${params.toString()}`, {
    headers: { Accept: "application/json" },
    credentials: "include",
    timeoutMs: 15000,
  });
  return Array.isArray(value) ? value.filter(isRecord) : undefined;
}

async function resolveMomondoHotelPlaceForMeta(meta: HotelSearchMeta): Promise<MomondoHotelPlace | undefined> {
  if (meta.momondoHid !== undefined && meta.hotelName !== undefined) {
    return {
      hid: meta.momondoHid,
      ...(meta.momondoPlaceId !== undefined ? { placeId: meta.momondoPlaceId } : {}),
      hotelName: meta.hotelName,
      ...(meta.destinationName !== undefined ? { cityName: meta.destinationName } : {}),
    };
  }

  const results = await fetchCachedMomondoSmartyResults(buildHotelResolutionQuery(meta));
  if (results === undefined) return undefined;
  for (const item of results) {
    if (readStringValue(item.loctype) !== "hotel") continue;
    const hid = readStringValue(item.hid) ?? readStringValue(item.id);
    const hotelName = readStringValue(item.hotelname) ?? readStringValue(item.name);
    if (hid === undefined || hotelName === undefined) continue;
    const cityName = readStringValue(item.cityonly)?.trim();
    if (!isHotelNameMatch(meta, hotelName, cityName)) continue;
    const placeId = readStringValue(item.placeID);
    return {
      hid,
      ...(placeId !== undefined ? { placeId } : {}),
      hotelName,
      ...(cityName !== undefined && cityName.length > 0 ? { cityName } : {}),
    };
  }
  return undefined;
}

function slugifyMomondoName(value: string): string {
  const slug = value
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-zA-Z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
  return slug.length > 0 ? slug : "Hotel";
}

function buildMomondoHotelDetailUrl(place: MomondoHotelPlace, meta: HotelSearchMeta): string {
  const citySlug = place.cityName !== undefined ? `,${slugifyMomondoName(place.cityName)}` : "";
  const placePart = place.placeId !== undefined ? `-p${place.placeId}` : "";
  const roomsPart = meta.rooms > 1 ? `/${meta.rooms}rooms` : "";
  return `https://www.momondo.no/hotel-search/${slugifyMomondoName(place.hotelName)}${citySlug}${placePart}-h${place.hid}-details/${meta.checkIn}/${meta.checkOut}/${meta.adults}adults${roomsPart}?pm=total`;
}

function buildMomondoHotelSearchUrl(placeId: string, destinationName: string, meta: HotelSearchMeta): string {
  const roomsPart = meta.rooms > 1 ? `/${meta.rooms}rooms` : "";
  return `https://www.momondo.no/hotel-search/${slugifyMomondoName(destinationName)}-p${placeId}/${meta.checkIn}/${meta.checkOut}/${meta.adults}adults${roomsPart}?pm=total`;
}

async function fetchMomondoHotelRates(
  place: MomondoHotelPlace,
  detailUrl: string,
  meta: HotelSearchMeta,
): Promise<HotelOfferPollResult | undefined> {
  // Rates-API-et krever gyldig sesjon + formToken; HTML-hentingen etablerer begge
  // (samme mønster som momondo-flyene).
  const html = await userscriptTextRequest(detailUrl, {
    headers: { Accept: "text/html" },
    credentials: "include",
  });
  if (html === undefined) return undefined;
  const formToken = parseMomondoFormToken(html);
  if (formToken === undefined) return undefined;

  const params = new URLSearchParams({
    hid: place.hid,
    checkin: meta.checkIn,
    checkout: meta.checkOut,
    rooms: String(meta.rooms),
    adults: String(meta.adults),
    childAges: meta.childAges.join(","),
    priceMode: "total",
  });
  const value = await userscriptJsonRequest(`${MOMONDO_HOTEL_RATES_ENDPOINT}?${params.toString()}`, {
    headers: {
      Accept: "application/json",
      "X-CSRF": formToken,
      "x-kayak-session-error-check": "iris",
    },
    credentials: "include",
    timeoutMs: 30000,
  });
  if (!isRecord(value)) return undefined;

  return {
    quotes: collectMomondoHotelQuotes(value),
    searchComplete: true,
  };
}

function collectMomondoHotelQuotes(ratesValue: Record<string, unknown>): HotelOfferQuote[] {
  const cheapestByProvider = new Map<string, HotelOfferQuote>();
  const addBookingOption = (option: Record<string, unknown>, roomName: string | undefined): void => {
    const totalPrice = isRecord(option.totalPrice) ? readNumberValue(option.totalPrice.price) : undefined;
    if (totalPrice === undefined || totalPrice <= 0) return;
    const provider = readStringValue(option.localizedProviderName) ?? readStringValue(option.providerCode) ?? "Ukjent";
    const existing = cheapestByProvider.get(provider);
    if (existing === undefined || totalPrice < existing.totalAmount) {
      cheapestByProvider.set(provider, {
        provider,
        totalAmount: Math.round(totalPrice),
        ...(roomName !== undefined ? { roomName } : {}),
      });
    }
  };

  if (isRecord(ratesValue.selectedBookingOption)) {
    addBookingOption(ratesValue.selectedBookingOption, undefined);
  }
  for (const group of readRecordArray(ratesValue.groups)) {
    for (const row of readRecordArray(group.rows)) {
      const roomName = readStringValue(row.localizedDescription);
      for (const option of readRecordArray(row.bookingOptions)) {
        addBookingOption(option, roomName);
      }
    }
  }
  return [...cheapestByProvider.values()].sort((left, right) => left.totalAmount - right.totalAmount);
}

async function findMomondoHotelPriceMatchOffer(
  meta: HotelSearchMeta,
  stayTitle: string,
  searchDetails: string,
  deeplinkOnly: boolean,
  _options?: FlightOfferFindOptions,
): Promise<PriceMatchOffer | undefined> {
  if (meta.hotelName === undefined) {
    const place = await resolveMomondoDestinationForMeta(meta);
    if (place === undefined) return undefined;
    return buildHotelPriceMatchOffer({
      source: "momondo",
      sourceName: "momondo",
      stayTitle,
      searchDetails,
      productUrl: buildMomondoHotelSearchUrl(place.placeId, place.name, meta),
    });
  }

  const place = await resolveMomondoHotelPlaceForMeta(meta);
  if (place === undefined) return undefined;
  const productUrl = buildMomondoHotelDetailUrl(place, meta);
  if (deeplinkOnly) {
    return buildHotelPriceMatchOffer({ source: "momondo", sourceName: "momondo", stayTitle, searchDetails, productUrl });
  }

  const ratesResult = await fetchMomondoHotelRates(place, productUrl, meta);
  if (ratesResult === undefined || ratesResult.quotes.length === 0) return undefined;
  return buildHotelPriceMatchOffer({
    source: "momondo",
    sourceName: "momondo",
    stayTitle,
    searchDetails,
    productUrl,
    quotes: ratesResult.quotes,
    nights: countHotelStayNights(meta),
  });
}

async function resolveMomondoDestinationForMeta(meta: HotelSearchMeta): Promise<{ placeId: string; name: string } | undefined> {
  if (meta.destinationName === undefined) return undefined;
  const results = await fetchCachedMomondoSmartyResults(meta.destinationName);
  if (results === undefined) return undefined;
  const normalizedDestination = normalizeHotelNameText(meta.destinationName);
  for (const item of results) {
    if (readStringValue(item.loctype) === "hotel") continue;
    const placeId = readStringValue(item.placeID);
    const name = readStringValue(item.cityonly) ?? readStringValue(item.name);
    if (placeId === undefined || name === undefined) continue;
    if (normalizeHotelNameText(name) !== normalizedDestination) continue;
    return { placeId, name };
  }
  return undefined;
}

function readTimedPromiseCache<T>(
  cache: Map<string, TimedPromiseCacheEntry<T | undefined>>,
  key: string,
  fetchValue: () => Promise<T | undefined>,
): Promise<T | undefined> {
  const cachedEntry = cache.get(key);
  const now = Date.now();
  if (cachedEntry !== undefined && cachedEntry.expiresAt > now) return cachedEntry.promise;

  const entry: TimedPromiseCacheEntry<T | undefined> = {
    expiresAt: now + HOTEL_RESOLUTION_CACHE_TTL_MS,
    promise: fetchValue(),
  };
  entry.promise.then(
    (value) => {
      if (value === undefined) entry.expiresAt = Date.now() + HOTEL_EMPTY_RESOLUTION_CACHE_TTL_MS;
    },
    () => {
      if (cache.get(key) === entry) cache.delete(key);
    },
  );
  cache.set(key, entry);
  return entry.promise;
}

function comparePriceMatchesBySortAmount(
  left: Pick<PriceMatchOffer, "amount" | "sortAmount">,
  right: Pick<PriceMatchOffer, "amount" | "sortAmount">,
): number {
  return (left.sortAmount ?? left.amount) - (right.sortAmount ?? right.amount);
}

function readRecordValues(value: unknown): Array<Record<string, unknown>> {
  if (Array.isArray(value)) return value.filter(isRecord);
  return isRecord(value) ? Object.values(value).filter(isRecord) : [];
}

function formatNokFlightPrice(amount: number): string {
  return `${new Intl.NumberFormat("nb-NO", { maximumFractionDigits: 0 }).format(amount)} kr`;
}

function formatApproxNokFlightPrice(amount: number): string {
  return `~${formatNokFlightPrice(amount)}`;
}

function formatFlightLegDurationsText(durationsMinutes: Array<number | undefined>): string | undefined {
  if (durationsMinutes.length === 0) return undefined;
  const parts = durationsMinutes.map(formatCompactFlightDuration);
  if (parts.some((part) => part === undefined)) return undefined;
  return parts.join("/");
}

// Varighet + stopp på kortet ("11t 35m/12t 10m · 1/0 stopp"); stopprekkefølgen
// speiler leg-rekkefølgen i varighetsteksten.
function formatFlightLegDurationsWithStopsText(
  legs: Array<{ durationMinutes?: number | undefined; stopCount?: number | undefined }>,
): string | undefined {
  const durationsText = formatFlightLegDurationsText(legs.map((leg) => leg.durationMinutes));
  if (durationsText === undefined) return undefined;

  const stopCounts = legs.map((leg) => leg.stopCount);
  if (stopCounts.some((stopCount) => stopCount === undefined)) return durationsText;
  const stopsText = stopCounts.every((stopCount) => stopCount === 0)
    ? "direkte"
    : `${stopCounts.join("/")} stopp`;
  return `${durationsText} · ${stopsText}`;
}

// Kalender-/laveste-pris-fallbackene er rute-laveste economy-priser uten
// stopp-/bagasjeinfo; med aktive filtre ville de undergrave sammenligningen.
function hasFlightSearchResultFilters(flightMeta: FlightSearchMeta): boolean {
  // Kalenderprisene er laveste pris per voksen; med barn er de ikke totalpris for søket.
  return flightMeta.children > 0 ||
    flightMeta.infants > 0 ||
    flightMeta.maxStops !== undefined ||
    flightMeta.maxDurationMinutes !== undefined ||
    flightMeta.includeCabinBag === true ||
    flightMeta.includeCheckedBag === true ||
    (flightMeta.cabinClass !== undefined && flightMeta.cabinClass !== "economy");
}

function optionalRoute(route: string | undefined): { route?: string } {
  return route !== undefined ? { route } : {};
}

function formatFlightCarriersByLeg(carriersPerLeg: string[][]): string | undefined {
  const legTexts = carriersPerLeg
    .map((carriers) => uniqueStrings(carriers).join("+"))
    .filter((text) => text.length > 0);
  if (legTexts.length === 0) return undefined;
  const uniqueLegTexts = uniqueStrings(legTexts);
  return uniqueLegTexts.length === 1 ? uniqueLegTexts[0] : legTexts.join(" / ");
}

function formatFinnFlightTripSummary(trip: Record<string, unknown>): string {
  const legs = readRecordArray(trip.legs);
  return [
    formatFlightCarriersByLeg(legs.map(collectFinnFlightLegCarrierNames)),
    formatFinnFlightStops(legs),
    formatFinnFlightTimeSummary(legs),
  ].filter((part): part is string => part !== undefined && part.length > 0).join(", ");
}

function collectFinnFlightLegCarrierNames(leg: Record<string, unknown>): string[] {
  return readRecordArray(leg.segments)
    .map((segment) => readStringValue(segment.marketingCarrierName) ?? readStringValue(segment.marketingCarrier))
    .filter((carrier): carrier is string => carrier !== undefined);
}

function readFinnFlightLegStopCount(leg: Record<string, unknown>): number {
  const declaredStops = readNumberValue(leg.numberOfStops);
  if (declaredStops !== undefined) return Math.max(0, Math.trunc(declaredStops));
  return Math.max(0, readRecordArray(leg.segments).length - 1);
}

function formatFinnFlightStops(legs: Array<Record<string, unknown>>): string | undefined {
  if (legs.length === 0) return undefined;

  const stops = legs.map((leg) => {
    return readFinnFlightLegStopCount(leg);
  });
  if (stops.every((stopCount) => stopCount === 0)) return "direkte";
  return stops.map((stopCount) => stopCount === 0 ? "direkte" : `${stopCount} stopp`).join(" / ");
}

function formatFinnFlightTimeSummary(legs: Array<Record<string, unknown>>): string | undefined {
  const ranges = legs
    .map(formatFinnFlightLegTimeRange)
    .filter((range): range is string => range !== undefined);
  return ranges.length > 0 ? ranges.join(" / ") : undefined;
}

function formatFinnFlightLegTimeRange(leg: Record<string, unknown>): string | undefined {
  const firstSegment = readRecordArray(leg.segments)[0];
  const departureTime = readStringValue(leg.legDepartureTime) ?? readStringValue(firstSegment?.departureTime);
  const arrivalTime = readStringValue(leg.legArrivalTime) ?? readStringValue(firstSegment?.arrivalTime);
  const departureClock = formatFinnFlightClock(departureTime);
  const arrivalClock = formatFinnFlightClock(arrivalTime);
  return departureClock !== undefined && arrivalClock !== undefined
    ? `${departureClock}-${arrivalClock}`
    : undefined;
}

function formatFinnFlightClock(value: string | undefined): string | undefined {
  return value?.match(/T(\d{2}):(\d{2})/)?.slice(1, 3).join(":");
}

function formatFinnFlightLuggageSummary(offer: Record<string, unknown>): string | undefined {
  const handLuggage = formatFinnFlightLuggageValue(readStringValue(offer.handLuggage));
  const checkedLuggage = formatFinnFlightLuggageValue(readStringValue(offer.checkedLuggage));
  const parts = [
    handLuggage !== undefined ? `håndbagasje ${handLuggage}` : undefined,
    checkedLuggage !== undefined ? `innsjekket ${checkedLuggage}` : undefined,
  ].filter((part): part is string => part !== undefined);
  return parts.length > 0 ? parts.join(", ") : undefined;
}

function formatFinnFlightLuggageValue(value: string | undefined): string | undefined {
  if (value === undefined) return undefined;
  if (value === "included") return "inkl.";
  if (value === "not_included") return "ikke inkl.";
  if (value === "unknown") return "ukjent";
  return value.replace(/_/g, " ");
}

function formatFlightDateRange(flightMeta: FlightSearchMeta): string {
  if (flightMeta.inboundDate === undefined) {
    return formatFlightDate(flightMeta.outboundDate);
  }
  return `${formatFlightDate(flightMeta.outboundDate)} - ${formatFlightDate(flightMeta.inboundDate)}`;
}

function formatFlightCompactDateRange(outboundDate: string, inboundDate: string | undefined): string {
  const format = (value: string): string => {
    const date = new Date(`${value}T00:00:00Z`);
    return Number.isNaN(date.getTime())
      ? value
      : new Intl.DateTimeFormat("nb-NO", { day: "numeric", month: "short", timeZone: "UTC" }).format(date).replace(/\.$/, "");
  };
  return inboundDate === undefined ? format(outboundDate) : `${format(outboundDate)}–${format(inboundDate)}`;
}

function formatFlightShortDateRange(outboundDate: string, inboundDate: string | undefined): string {
  return inboundDate === undefined
    ? formatFlightShortDate(outboundDate)
    : `${formatFlightShortDate(outboundDate)} – ${formatFlightShortDate(inboundDate)}`;
}

function formatFlightShortDate(value: string): string {
  const date = new Date(`${value}T00:00:00Z`);
  if (Number.isNaN(date.getTime())) return value;
  return new Intl.DateTimeFormat("nb-NO", {
    weekday: "short",
    day: "numeric",
    month: "short",
    timeZone: "UTC",
  }).format(date);
}

function formatFlightDate(value: string): string {
  const date = new Date(`${value}T00:00:00Z`);
  if (Number.isNaN(date.getTime())) return value;
  return new Intl.DateTimeFormat("nb-NO", {
    day: "numeric",
    month: "short",
    year: "numeric",
    timeZone: "UTC",
  }).format(date);
}

function formatFlightPassengerText(flightMeta: FlightSearchMeta): string {
  return [
    flightMeta.adults === 1 ? "1 voksen" : `${flightMeta.adults} voksne`,
    flightMeta.children > 0 ? `${flightMeta.children} barn` : undefined,
    flightMeta.infants > 0 ? `${flightMeta.infants} spedbarn` : undefined,
  ].filter((part): part is string => part !== undefined).join(", ");
}

function formatFlightCabinClassText(flightMeta: FlightSearchMeta): string | undefined {
  switch (flightMeta.cabinClass) {
    case "premium": return "Premium Economy";
    case "business": return "Business";
    case "first": return "First Class";
    default: return undefined;
  }
}

function formatFlightStopsFilterText(flightMeta: FlightSearchMeta): string | undefined {
  if (flightMeta.maxStops === undefined) return undefined;
  return flightMeta.maxStops === 0 ? "kun direkte" : `maks ${flightMeta.maxStops} stopp`;
}

function formatFlightBaggageFilterText(flightMeta: FlightSearchMeta): string | undefined {
  const parts = [
    flightMeta.includeCabinBag === true ? "håndbagasje" : undefined,
    flightMeta.includeCheckedBag === true ? formatFlightCheckedBagText(flightMeta) : undefined,
  ].filter((part): part is string => part !== undefined);
  return parts.length > 0 ? `m/${parts.join(" + ")}` : undefined;
}

function formatFlightCheckedBagText(flightMeta: FlightSearchMeta): string {
  const count = readFlightCheckedBagCount(flightMeta);
  return count > 1 ? `${count} innsjekkede kofferter` : "innsjekket bagasje";
}

function formatFlightDurationFilterText(flightMeta: FlightSearchMeta): string | undefined {
  if (flightMeta.maxDurationMinutes === undefined) return undefined;
  return `maks ${formatFlightDurationHours(flightMeta.maxDurationMinutes)} reisetid per vei`;
}

function formatFlightDurationHours(minutes: number): string {
  const hours = Math.floor(minutes / 60);
  const remainingMinutes = minutes % 60;
  return remainingMinutes === 0 ? `${hours} t` : `${hours} t ${remainingMinutes} min`;
}

function formatFlightSearchFilterDetails(flightMeta: FlightSearchMeta): string[] {
  return [
    formatFlightCabinClassText(flightMeta),
    formatFlightStopsFilterText(flightMeta),
    formatFlightDurationFilterText(flightMeta),
    formatFlightBaggageFilterText(flightMeta),
  ].filter((part): part is string => part !== undefined);
}

// Stopp og bagasje vises som filterchips ved «Prismatch»; kortet viser resten av søket.
function formatFlightCardSearchDetails(flightMeta: FlightSearchMeta): string {
  const tripType = flightMeta.inboundDate === undefined ? "En vei" : "Tur/retur";
  return [tripType, formatFlightPassengerText(flightMeta), formatFlightCabinClassText(flightMeta)]
    .filter((part): part is string => part !== undefined)
    .join(", ");
}

const FLIGHT_CABIN_BAG_ICON_SVG = '<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M6 1.5h4v3" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/><rect x="3.5" y="4.5" width="9" height="8.5" rx="1.5" fill="currentColor"/><circle cx="5.5" cy="14.5" r="1" fill="currentColor"/><circle cx="10.5" cy="14.5" r="1" fill="currentColor"/></svg>';
const FLIGHT_PASSENGER_ICON_SVG = '<svg viewBox="0 0 16 16" aria-hidden="true"><circle cx="8" cy="4.5" r="3" fill="currentColor"/><path d="M2.5 15a5.5 5.5 0 0 1 11 0z" fill="currentColor"/></svg>';
const FLIGHT_CABIN_CLASS_ICON_SVG = '<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M4 1.5h3.5l1 7h4.5a1 1 0 0 1 1 1V11H5.5a1 1 0 0 1-1-.9z" fill="currentColor"/><path d="M6 11v3.5M12 11v3.5" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/></svg>';
const FLIGHT_DURATION_ICON_SVG = '<svg viewBox="0 0 16 16" aria-hidden="true"><circle cx="8" cy="8" r="6.25" fill="none" stroke="currentColor" stroke-width="1.5"/><path d="M8 4.5V8l2.5 1.5" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/></svg>';
const FLIGHT_STOPS_ICON_SVG = '<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M2.5 8h11" stroke="currentColor" stroke-width="1.5"/><circle cx="2.5" cy="8" r="2" fill="currentColor"/><circle cx="13.5" cy="8" r="2" fill="currentColor"/><circle cx="8" cy="8" r="2" fill="var(--cbn-plate, #eaf0ec)" stroke="currentColor" stroke-width="1.5"/></svg>';
const FLIGHT_CHECKED_BAG_ICON_SVG = '<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M6 4V2.5h4V4" fill="none" stroke="currentColor" stroke-width="1.5"/><rect x="2.5" y="4" width="11" height="10.5" rx="1.5" fill="currentColor"/><path d="M5.5 4v10.5M10.5 4v10.5" stroke="var(--cbn-surface, #fff)" stroke-width="1"/></svg>';

// Søket som prisene gjelder (reisende, klasse, bagasje, stopp) som små chips ved
// «Prismatch», med én felles hover-tooltip.
const FLIGHT_SORT_CHIP_TEXT: Record<FlightSortMode, string> = { best: "Beste", cheapest: "Billigst", fastest: "Raskest" };

function buildFlightFilterChips(flightMeta: FlightSearchMeta, shadowRoot: ShadowRoot, sortMode?: FlightSortMode): HTMLSpanElement {
  const passengerCount = flightMeta.adults + flightMeta.youths + flightMeta.children + flightMeta.infants;
  const cabinClassText = formatFlightCabinClassText(flightMeta) ?? "Økonomi";
  const chips: Array<{ iconSvg?: string; text: string; tip: string }> = [
    {
      iconSvg: FLIGHT_PASSENGER_ICON_SVG,
      text: String(passengerCount),
      tip: [
        formatFlightPassengerText(flightMeta),
        flightMeta.children > 0 && flightMeta.childAges === undefined ? "(barn regnet som 2–11 år)" : undefined,
        flightMeta.infants > 0 ? "(spedbarn på fanget)" : undefined,
      ].filter((part): part is string => part !== undefined).join(" "),
    },
    { iconSvg: FLIGHT_CABIN_CLASS_ICON_SVG, text: cabinClassText.replace(" Economy", "").replace(" Class", ""), tip: cabinClassText },
    ...(flightMeta.includeCabinBag === true
      ? [{ iconSvg: FLIGHT_CABIN_BAG_ICON_SVG, text: "1", tip: "1 håndbagasje per reisende" }]
      : []),
    ...(flightMeta.includeCheckedBag === true
      ? [{
        iconSvg: FLIGHT_CHECKED_BAG_ICON_SVG,
        text: String(readFlightCheckedBagCount(flightMeta)),
        tip: `${readFlightCheckedBagCount(flightMeta) > 1 ? formatFlightCheckedBagText(flightMeta) : "1 innsjekket bagasje"} per reisende`,
      }]
      : []),
    ...(flightMeta.maxStops !== undefined
      ? [{ iconSvg: FLIGHT_STOPS_ICON_SVG, text: flightMeta.maxStops === 0 ? "Direkte" : `≤${flightMeta.maxStops}`, tip: formatFlightStopsFilterText(flightMeta) ?? "" }]
      : []),
    ...(flightMeta.maxDurationMinutes !== undefined
      ? [{
        iconSvg: FLIGHT_DURATION_ICON_SVG,
        text: formatFlightDurationLimit(flightMeta.maxDurationMinutes),
        tip: formatFlightDurationFilterText(flightMeta) ?? "",
      }]
      : []),
    ...(sortMode !== undefined
      ? [{ text: FLIGHT_SORT_CHIP_TEXT[sortMode], tip: `sortert som på siden: ${FLIGHT_SORT_CHIP_TEXT[sortMode].toLowerCase()}` }]
      : []),
  ];
  const container = document.createElement("span");
  container.className = "flight-filter-chips";
  for (const chip of chips) {
    const element = document.createElement("span");
    element.className = "cbn-chip cbn-chip--muted flight-filter-chip";
    if (chip.iconSvg !== undefined) element.insertAdjacentHTML("beforeend", chip.iconSvg);
    element.append(chip.text);
    container.append(element);
  }
  addHoverChipTooltip(container, [
    "Prisene gjelder søket ditt:",
    ...chips.map((chip) => `- ${chip.tip}`),
  ].join("\n"), shadowRoot);
  return container;
}

function buildFlightSearchMetaKey(flightMeta: FlightSearchMeta): string {
  return [
    flightMeta.origin,
    flightMeta.destination,
    flightMeta.originScope ?? "",
    flightMeta.destinationScope ?? "",
    flightMeta.outboundDate,
    flightMeta.inboundDate ?? "",
    flightMeta.adults,
    flightMeta.youths,
    flightMeta.children,
    flightMeta.infants,
    flightMeta.childAges?.join(",") ?? "",
    flightMeta.cabinClass ?? "",
    flightMeta.maxStops ?? "",
    flightMeta.includeCabinBag === true ? "hb" : "",
    flightMeta.includeCheckedBag === true ? `cb${flightMeta.checkedBagCount ?? ""}` : "",
    flightMeta.maxDurationMinutes ?? "",
    flightMeta.dateFlex !== undefined ? formatFlightDateFlexDays(flightMeta.dateFlex, true) : "",
  ].join("|");
}

function buildElectricityBasisChips(e: ElectricityPriceDetails, shadowRoot: ShadowRoot): HTMLElement {
  const chips = buildPriceMatchInfoChips([
    `${e.yearlyKwh.toLocaleString("nb-NO")} kWh/år`,
    "Spotpris",
    e.scheme === "norgespris" ? "Norgespris" : "Strømstøtte",
  ]);
  chips.classList.add("electricity-basis-chips");
  addHoverChipTooltip(chips, [
    "Prisene gjelder et regneeksempel:",
    "- Én rad per prisområde, NO1–NO5. Kommuneeksemplet står i hver rad. Ingen posisjonstilgang brukes.",
    `- ${e.yearlyKwh.toLocaleString("nb-NO")} kWh/år, som i Forbrukerrådets standardeksempel. Dette er ikke ditt målte forbruk.`,
    "- Månedsforbruk og energipris for hvert område står i radens tooltip.",
    "- Spotavtaler uten binding, medlemskrav eller kampanjevilkår. Alle garantiperioder er med, også under 6 måneder.",
    e.scheme === "norgespris"
      ? "- Eksemplene forutsetter Norgespris. Satsen fra kilden står i hver tooltip, med områdets avgiftsregler. Vi vet ikke om du har valgt ordningen."
      : `- Spotpris etter strømstøtte i eksemplet: ${formatKr(e.energyOrePerKwh)} øre/kWh før påslag og månedsgebyr.`,
    "- Nettleie kommer i tillegg. Prisene hentes live fra Forbrukerrådets strømprisportal.",
  ].join("\n"), shadowRoot);
  return chips;
}

async function getRegionPricesForCurrentPage(): Promise<PlayStationRegionPriceResult | undefined> {
  const currentUrl = window.location.href;
  const regionPriceLookupUrl = getRegionPriceLookupUrlForCurrentPage(currentUrl);
  if (regionPriceLookupUrl === undefined) {
    return undefined;
  }

  const message: GetPlayStationRegionPricesMessage = {
    type: "get-playstation-region-prices",
    url: regionPriceLookupUrl,
  };

  if (isUserscriptRuntime()) {
    if (isPlayStationProductUrl(regionPriceLookupUrl)) {
      return findPlayStationRegionPrices(
        regionPriceLookupUrl,
        (url) => userscriptTextRequest(url),
        (url) => userscriptJsonRequest(url),
      );
    }

    return findAppStorePriceRegionPricesForUrl(
      regionPriceLookupUrl,
      (url) => userscriptTextRequest(url),
      (url) => userscriptJsonRequest(url),
    );
  }

  const response = await sendRuntimeMessage<PlayStationRegionPricesResponse>(message);
  if (response !== undefined && isPlayStationRegionPricesResponse(response) && response.ok) {
    return response.result;
  }
  return undefined;
}

function getRegionPriceLookupUrlForCurrentPage(currentUrl: string): string | undefined {
  if (isPlayStationProductUrl(currentUrl) || isAppStorePriceRegionPriceUrl(currentUrl)) {
    return currentUrl;
  }

  const appleAppStoreUrl = extractAppleAppStoreUrlFromCurrentDocument();
  if (appleAppStoreUrl !== undefined) {
    return appleAppStoreUrl;
  }

  return isPotentialAppStorePriceRegionPriceUrl(currentUrl) ? currentUrl : undefined;
}

function extractAppleAppStoreUrlFromCurrentDocument(): string | undefined {
  const smartBannerAppId = document
    .querySelector<HTMLMetaElement>('meta[name="apple-itunes-app"]')
    ?.content.match(/(?:^|,\s*)app-id=(\d+)/i)?.[1];
  if (smartBannerAppId !== undefined) {
    const smartBannerUrl = `https://apps.apple.com/app/id${smartBannerAppId}`;
    if (isAppStorePriceRegionPriceUrl(smartBannerUrl)) {
      return smartBannerUrl;
    }
  }

  const metaContentCandidates = [
    ...Array.from(document.querySelectorAll<HTMLMetaElement>("meta[property='og:url'], meta[name='twitter:app:url:iphone'], meta[name='twitter:app:url:ipad']"))
      .map((element) => element.content),
    ...Array.from(document.querySelectorAll<HTMLLinkElement>("link[rel='canonical'], link[rel='alternate']"))
      .map((element) => element.href),
  ];
  const metaUrl = metaContentCandidates.find(isAppStorePriceRegionPriceUrl);
  if (metaUrl !== undefined) {
    return metaUrl;
  }

  return Array.from(document.querySelectorAll<HTMLAnchorElement>("a[href]"))
    .map((element) => element.href)
    .find(isAppStorePriceRegionPriceUrl);
}

function isUserscriptRuntime(): boolean {
  return (chrome.runtime as { id?: string }).id === undefined;
}

async function userscriptJsonRequest(
  url: string,
  init?: {
    method?: string;
    headers?: Record<string, string>;
    body?: string;
    credentials?: RequestCredentials;
    timeoutMs?: number;
  },
): Promise<unknown | undefined> {
  const gmRequest = typeof GM_xmlhttpRequest === "function"
    ? GM_xmlhttpRequest
    : typeof GM !== "undefined" && typeof GM.xmlHttpRequest === "function"
      ? GM.xmlHttpRequest
      : undefined;

  if (gmRequest !== undefined) {
    return new Promise((resolveValue) => {
      const requestOptions: UserscriptHttpRequestOptions = {
        method: init?.method ?? "GET",
        url,
        timeout: init?.timeoutMs ?? 15000,
        onload: (response) => {
          resolveValue(parseUserscriptJsonResponse(response));
        },
        onerror: () => resolveValue(undefined),
        ontimeout: () => resolveValue(undefined),
      };
      if (init?.headers !== undefined) requestOptions.headers = init.headers;
      if (init?.body !== undefined) requestOptions.data = init.body;
      if (init?.credentials === "omit") requestOptions.anonymous = true;

      const maybePromise = gmRequest(requestOptions);
      if (isPromiseLike(maybePromise)) {
        maybePromise.then(
          (response) => resolveValue(parseUserscriptJsonResponse(response)),
          () => resolveValue(undefined),
        );
      }
    });
  }

  if (!isUserscriptRuntime()) {
    const response = await sendRuntimeMessage<HttpRequestResponse>({
      type: "http-request",
      url,
      responseType: "json",
      ...init,
    } satisfies HttpRequestMessage);
    return isHttpRequestJsonResponse(response) ? response.value : undefined;
  }

  try {
    const response = await fetch(url, init);
    if (!response.ok) return undefined;
    return response.json();
  } catch {
    return undefined;
  }
}

async function userscriptTextRequest(
  url: string,
  init?: {
    method?: string;
    headers?: Record<string, string>;
    body?: string;
    credentials?: RequestCredentials;
    timeoutMs?: number;
  },
): Promise<string | undefined> {
  const gmRequest = typeof GM_xmlhttpRequest === "function"
    ? GM_xmlhttpRequest
    : typeof GM !== "undefined" && typeof GM.xmlHttpRequest === "function"
      ? GM.xmlHttpRequest
      : undefined;

  if (gmRequest !== undefined) {
    return new Promise((resolveValue) => {
      const requestOptions: UserscriptHttpRequestOptions = {
        method: init?.method ?? "GET",
        url,
        timeout: init?.timeoutMs ?? 15000,
        onload: (response) => {
          resolveValue(readUserscriptTextResponse(response));
        },
        onerror: () => resolveValue(undefined),
        ontimeout: () => resolveValue(undefined),
      };
      if (init?.headers !== undefined) requestOptions.headers = init.headers;
      if (init?.body !== undefined) requestOptions.data = init.body;

      const maybePromise = gmRequest(requestOptions);
      if (isPromiseLike(maybePromise)) {
        maybePromise.then(
          (response) => resolveValue(readUserscriptTextResponse(response)),
          () => resolveValue(undefined),
        );
      }
    });
  }

  if (!isUserscriptRuntime()) {
    const response = await sendRuntimeMessage<HttpRequestResponse>({
      type: "http-request",
      url,
      responseType: "text",
      ...init,
    } satisfies HttpRequestMessage);
    return isHttpRequestTextResponse(response) ? response.text : undefined;
  }

  try {
    const response = await fetch(url, init);
    if (!response.ok) return undefined;
    return response.text();
  } catch {
    return undefined;
  }
}

function isHttpRequestJsonResponse(value: unknown): value is Extract<HttpRequestResponse, { responseType: "json" }> {
  return isRecord(value) && value.ok === true && value.responseType === "json";
}

function isHttpRequestTextResponse(value: unknown): value is Extract<HttpRequestResponse, { responseType: "text" }> {
  return isRecord(value) && value.ok === true && value.responseType === "text" && typeof value.text === "string";
}

function parseUserscriptJsonResponse(response: unknown): unknown | undefined {
  if (!isRecord(response)) return undefined;
  const status = typeof response.status === "number" ? response.status : 200;
  if (status < 200 || status >= 300) return undefined;
  const body = response.response ?? response.responseText;
  if (typeof body !== "string") return body;
  try {
    return JSON.parse(body) as unknown;
  } catch {
    return undefined;
  }
}

function readUserscriptTextResponse(response: unknown): string | undefined {
  if (!isRecord(response)) return undefined;
  const status = typeof response.status === "number" ? response.status : 200;
  if (status < 200 || status >= 300) return undefined;
  const body = response.response ?? response.responseText;
  return typeof body === "string" ? body : undefined;
}

function isPromiseLike(value: unknown): value is PromiseLike<unknown> {
  return isRecord(value) && typeof value.then === "function";
}

function sendRuntimeMessage<T>(message: unknown): Promise<T | undefined> {
  return new Promise((resolveValue) => {
    chrome.runtime.sendMessage(message, (response: unknown) => {
      if (chrome.runtime.lastError !== undefined) {
        resolveValue(undefined);
        return;
      }
      resolveValue(response as T);
    });
  });
}

// Google Shopping-søk (udm=28/tbm=shop): ankre på søkestrengen (q) — produktpanelets
// DOM er obfuskert og ustabil, men q er det brukeren faktisk sammenligner. Treffene
// tittelvalideres mot q av de vanlige guardene.
function extractGoogleShoppingSearchMeta(parsedUrl: URL): ProductPageMeta | undefined {
  const hostname = parsedUrl.hostname.replace(/^www\./, "").toLowerCase();
  const isGoogleHost = hostname === "google.com" || hostname.startsWith("google.") || hostname.endsWith(".google.com");
  if (!isGoogleHost || !/^\/search\/?$/i.test(parsedUrl.pathname)) return undefined;
  if (parsedUrl.searchParams.get("udm") !== "28" && parsedUrl.searchParams.get("tbm") !== "shop") return undefined;

  const query = parsedUrl.searchParams.get("q")?.trim().replace(/\s+/g, " ");
  // Énords-søk («løpesko») er for svake ankre for produktmatching.
  if (query === undefined || query.length < 8 || query.split(" ").length < 2) return undefined;

  return {
    url: window.location.href,
    searchTerm: query,
    productPageClue: true,
    organizationName: "Google Shopping",
  };
}

function extractProductPageMeta(): ProductPageMeta | undefined {
  const parsedUrl = parseUrl(window.location.href);
  if (parsedUrl === undefined || (parsedUrl.protocol !== "http:" && parsedUrl.protocol !== "https:")) {
    return undefined;
  }

  const googleShoppingMeta = extractGoogleShoppingSearchMeta(parsedUrl);
  if (googleShoppingMeta !== undefined) return googleShoppingMeta;
  const normalizedHostname = parsedUrl.hostname.replace(/^www\./, "").toLowerCase();
  if (hasBlockedHostname(PRICE_MATCH_SOURCE_HOSTS, normalizedHostname) && !isKnownPriceMatchSourceProductPage(parsedUrl)) {
    return undefined;
  }

  const vinmonopoletText = normalizedHostname === "vinmonopolet.no"
    ? document.body?.innerText.slice(0, 12000) ?? ""
    : "";
  // A product opened as an overlay (Oda's product dialog) changes the URL, but the page's
  // structured data, title and first h1 still belong to the page behind it.
  const productDialog = readOpenProductDialog();
  const productLdJson = productDialog === undefined ? findProductLdJson() : undefined;
  const offer = readFirstOffer(productLdJson?.offers);
  const titleMeta = productDialog?.title ?? document.querySelector<HTMLMetaElement>('meta[name="title"]')?.content.trim();
  const ogTitle = productDialog?.title ?? document.querySelector<HTMLMetaElement>('meta[property="og:title"]')?.content.trim();
  const h1 = productDialog?.searchName ?? document.querySelector("h1")?.textContent?.trim();
  const codes = uniqueStrings([
    ...collectProductCodes(productLdJson),
    ...collectProductCodesFromSpecificationRows(),
    ...collectProductCodesFromUrl(parsedUrl),
  ]);
  const productPageClue =
    productDialog !== undefined ||
    isVinmonopoletProductPage(parsedUrl) ||
    isTaxfreeProductPage(parsedUrl) ||
    hasProductStructuredDataSignal(productLdJson, offer, codes) ||
    (document.querySelector('meta[property="og:type"][content="product"]') !== null && (hasVisiblePriceSignal() || hasCommerceActionSignal())) ||
    codes.length > 0 ||
    isLikelyCommerceProductPage(parsedUrl);
  if (
    productDialog === undefined &&
    isLikelyProductListingPage(parsedUrl) &&
    document.querySelector('meta[property="og:type"][content="product"]') === null &&
    !isLikelyCommerceProductPage(parsedUrl)
  ) {
    return undefined;
  }

  const productName = readStringValue(productLdJson?.name);
  const brandName = readBrandName(productLdJson?.brand) ?? productDialog?.brand;
  const vinmonopoletProductName = normalizedHostname === "vinmonopolet.no"
    ? readVinmonopoletProductName(parsedUrl, h1)
    : undefined;
  const searchTerm =
    vinmonopoletProductName ??
    (productName !== undefined
      ? brandName !== undefined && !productName.toLowerCase().includes(brandName.toLowerCase())
        ? `${brandName} ${productName}`
        : productName
      : h1 ?? titleMeta ?? ogTitle ?? document.title);
  const normalizedSearchTerm = searchTerm.trim().replace(/\s+/g, " ");
  const productTitleCandidates = uniqueStrings([
    normalizedSearchTerm,
    productName,
    brandName !== undefined && productName !== undefined && !productName.toLowerCase().includes(brandName.toLowerCase())
      ? `${brandName} ${productName}`
      : undefined,
    h1,
    titleMeta,
    ogTitle,
    productDialog === undefined ? document.title : undefined,
  ]);
  const packageQuantity = readProductPackageQuantity(productLdJson, productTitleCandidates);
  const productLanguage = readProductLanguage(productLdJson, productTitleCandidates) ??
    (normalizedHostname === "prisjakt.no" && parsedUrl.pathname === "/product.php" && parsedUrl.searchParams.has("p")
      ? readProductOfferLanguage([...document.querySelectorAll("script")].filter((script) => script.textContent?.includes("self.__next_f.push"))
        .map((script) => script.outerHTML).join(""), parsedUrl.searchParams.get("p")!)
      : undefined);

  if (!productPageClue || normalizedSearchTerm.length < 8) {
    return undefined;
  }

  const visibleVinmonopoletPrice = vinmonopoletText.length > 0 ? readVinmonopoletPrice(vinmonopoletText) : undefined;
  const price = readNumberValue(offer?.price) ?? visibleVinmonopoletPrice ?? productDialog?.price;
  const currency = readStringValue(offer?.priceCurrency) ?? (visibleVinmonopoletPrice !== undefined || productDialog?.price !== undefined ? "NOK" : undefined);
  const productUrl = readUrlValue(productLdJson?.url);
  const organizationName = findOrganizationName();
  const volumeMl = vinmonopoletText.length > 0 ? readVinmonopoletVolumeMl(vinmonopoletText, price) : undefined;
  const alcoholPercent = vinmonopoletText.length > 0 ? readVinmonopoletAlcoholPercent(vinmonopoletText) : undefined;

  return {
    url: window.location.href,
    searchTerm: normalizedSearchTerm,
    productPageClue,
    ...(price !== undefined ? { price } : {}),
    ...(currency !== undefined ? { currency } : {}),
    ...(productUrl !== undefined ? { productUrl } : {}),
    ...(codes.length > 0 ? { codes } : {}),
    ...(productTitleCandidates.length > 0 ? { productTitleCandidates } : {}),
    ...(organizationName !== undefined ? { organizationName } : {}),
    ...(brandName !== undefined ? { productBrand: brandName } : {}),
    ...(productLanguage !== undefined ? { productLanguage } : {}),
    ...(packageQuantity !== undefined ? { packageAmount: packageQuantity.amount, packageUnit: packageQuantity.unit } : {}),
    ...(volumeMl !== undefined ? { volumeMl } : {}),
    ...(alcoholPercent !== undefined ? { alcoholPercent } : {}),
  };
}

type ProductDialogMeta = { name: string; searchName: string; title: string; brand?: string; price?: number };

// An open modal dialog with its own h1 and a kroner price is a product shown as an overlay.
// The subtitle under the h1 carries the variant and size («0,5%, 1 l, TINE»); the brand comes
// from a «Se alle varer fra …» link; the price from the dialog's own text.
function readOpenProductDialog(): ProductDialogMeta | undefined {
  const dialogs = [...document.querySelectorAll<HTMLElement>('[role="dialog"], dialog[open]')]
    .filter((dialog) => dialog.getAttribute("data-state") !== "closed" && dialog.querySelector("h1") !== null && isVisibleElement(dialog));
  const dialog = dialogs[dialogs.length - 1];
  if (dialog === undefined) return undefined;
  const heading = dialog.querySelector("h1")!;
  const name = heading.textContent?.replace(/\s+/g, " ").trim();
  if (name === undefined || name.length < 3) return undefined;
  // NorgesGruppen (Joker, MENY, SPAR) splits the øre into a <sup>, so its spoken price
  // ("39,90 kroner.") is read first; Oda prints "Gjeldende pris er: 19,40 kr".
  const spokenPrice = [...dialog.querySelectorAll("[aria-label]")]
    // Also "Tilbud, nå 17,90 kroner pluss pant."; never "Før …" (pre-price) or "Spar …".
    .map((element) => element.getAttribute("aria-label")?.trim().match(/^(?:tilbud,\s*nå\s+)?(\d[\d \u00a0]*,\d{2}) kroner(?: pluss pant)?\.?$/i)?.[1])
    .find((value): value is string => value !== undefined);
  const text = dialog.innerText.slice(0, 4000);
  const priceText = spokenPrice ?? text.match(/(?:Gjeldende pris er:?\s*)?(\d[\d \u00a0]*,\d{2})\s*kr\b(?!\s*\/)/i)?.[1];
  const price = priceText !== undefined ? Number(priceText.replace(/[ \u00a0]/g, "").replace(",", ".")) : undefined;
  if (price === undefined || !Number.isFinite(price) || price <= 0) return undefined;
  // The line under the name: Oda's "0,5%, 1 l, TINE" or NorgesGruppen's "185g Tube Mills".
  let subtitle: string | undefined;
  for (let element = heading.nextElementSibling; element !== null && subtitle === undefined; element = element.nextElementSibling) {
    const value = element.textContent?.replace(/\s+/g, " ").trim();
    const isSubtitle = element.tagName === "P" || (element.tagName === "DIV" && /subtitle/i.test(element.className));
    if (isSubtitle && value !== undefined && value.length > 0 && value.length <= 120) subtitle = value;
  }
  const brand = [...dialog.querySelectorAll("a")]
    .map((link) => link.textContent?.replace(/\s+/g, " ").trim().match(/^Se alle varer fra (.+)$/i)?.[1])
    .find((value): value is string => value !== undefined);
  return {
    name,
    // NorgesGruppen's name is often just the product type ("Kaviar"); its subtitle carries
    // size and brand, as in the page's own product name "Kaviar 185g Tube Mills".
    searchName: brand === undefined && subtitle !== undefined ? `${name} ${subtitle}` : name,
    title: subtitle !== undefined ? `${name} - ${subtitle}` : name,
    ...(brand !== undefined ? { brand } : {}),
    price,
  };
}

function hasProductStructuredDataSignal(
  product: Record<string, unknown> | undefined,
  offer: Record<string, unknown> | undefined,
  codes: string[],
): boolean {
  if (product === undefined) return false;
  const productName = readStringValue(product.name);
  if (productName === undefined) return false;
  if (codes.length > 0) return true;
  if (readNumberValue(offer?.price) !== undefined || readStringValue(offer?.priceCurrency) !== undefined) return true;
  return hasVisiblePriceSignal() && hasCommerceActionSignal();
}

function isLikelyProductListingPage(parsedUrl: URL): boolean {
  if (hasStrongProductishPath(parsedUrl)) return false;

  const pathname = parsedUrl.pathname.toLowerCase();
  const listingPath = /(?:^|\/)(?:search|sok|søk|resultat|results|kategori|category|categories|c|collections?|collections|list|listing)(?:\/|$)/i.test(pathname);
  const listingQuery = [...parsedUrl.searchParams.keys()].some((key) => /^(?:q|query|search|sok|søk|keyword|term|category|filter|sort|page)$/i.test(key));
  if (!listingPath && !listingQuery) return false;

  const productCardCount = document.querySelectorAll(
    [
      "[data-product-id]",
      "[data-productid]",
      "[data-product]",
      ".product-card",
      ".product-tile",
      ".product-item",
      ".product-list-item",
      "article",
    ].join(","),
  ).length;
  const visiblePriceCount = (document.body?.innerText.match(/\b(?:kr|NOK)\s?\d|\d[\d\s]*(?:,\d{2})?\s?(?:kr|NOK)\b/gi) ?? []).length;
  return productCardCount >= 2 || visiblePriceCount >= 3;
}

function isKnownPriceMatchSourceProductPage(parsedUrl: URL): boolean {
  if (isPokeprisProductUrl(parsedUrl.href)) return true;
  const hostname = parsedUrl.hostname.replace(/^www\./, "").toLowerCase();
  const pathname = parsedUrl.pathname.toLowerCase();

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
    return (pathname === "/product.php" && parsedUrl.searchParams.has("p")) || /^\/produkt(?:er)?\//.test(pathname);
  }

  if (hostname.endsWith("godpris.no")) {
    return /^\/produkt\/[^/]+\/?$/.test(pathname);
  }

  if (hostname.endsWith("tax-free.no")) {
    return /^\/(?:no\/)?product\d+(?:\/|$)/.test(pathname);
  }

  if (hostname.endsWith("klarna.com")) {
    return /\/shopping\/pl\/(?:cl\d+\/)?\d+\//.test(pathname);
  }

  if (hostname.endsWith("kelkoo.no")) {
    return /^\/gtin\/\d+\/?$/.test(pathname);
  }

  if (hostname.endsWith("prisradar.no")) {
    return /^\/produkter\/[^/]+\/?$/.test(pathname);
  }

  if (hostname.endsWith("sesum.no")) {
    return /^\/produkt\/[^/]+\/?$/.test(pathname);
  }

  if (hostname.endsWith("enhver.no")) {
    return /^\/brands\/[^/]+\/\d+\/?$/.test(pathname);
  }

  if (hostname.endsWith("kassal.app")) {
    return /^\/vare\/[^/]+\/?$/.test(pathname);
  }

  if (isItadGameStoreProductUrl(parsedUrl.toString())) {
    return true;
  }

  return false;
}

function isVinmonopoletProductPage(parsedUrl: URL): boolean {
  const hostname = parsedUrl.hostname.replace(/^www\./, "").toLowerCase();
  return hostname === "vinmonopolet.no" && /\/p\/\d+(?:\/|$)/i.test(parsedUrl.pathname);
}

function isTaxfreeProductPage(parsedUrl: URL): boolean {
  const hostname = parsedUrl.hostname.replace(/^www\./, "").toLowerCase();
  return hostname === "tax-free.no" && /^\/(?:no\/)?product\d+(?:\/|$)/i.test(parsedUrl.pathname);
}

function isDynamicPriceMatchProductPage(parsedUrl: URL): boolean {
  return extractFlightSearchMeta(parsedUrl) !== undefined ||
    extractHotelSearchMeta(parsedUrl) !== undefined ||
    isVinmonopoletProductPage(parsedUrl) ||
    isTaxfreeProductPage(parsedUrl) ||
    isEpicGamesStoreProductUrl(parsedUrl.toString()) ||
    isSteamAppProductUrl(parsedUrl.toString()) ||
    isMicrosoftStoreProductUrl(parsedUrl.toString()) ||
    // Grocery web shops route to products client-side or open them as overlays.
    (isGroceryWebShopHost(parsedUrl) && (readOpenProductDialog() !== undefined || /\/(?:products?|produkt(?:er)?|varer)\//i.test(parsedUrl.pathname)));
}

// Single-page grocery shops: a product opened by an ordinary click (or as Oda's overlay)
// never reloads the page, so the panel follows URL and DOM changes there.
const GROCERY_WEB_SHOP_HOSTS = ["oda.com", "meny.no", "spar.no", "joker.no", "kiwi.no", "coop.no", "obs.no", "extra.no"];

function isGroceryWebShopHost(parsedUrl: URL): boolean {
  const hostname = parsedUrl.hostname.replace(/^www\./, "").toLowerCase();
  return GROCERY_WEB_SHOP_HOSTS.some((host) => hostname === host || hostname.endsWith(`.${host}`));
}

function isDynamicPriceMatchHost(parsedUrl: URL): boolean {
  const hostname = parsedUrl.hostname.replace(/^www\./, "").toLowerCase();
  return hostname === "sas.no" ||
    hostname === "wideroe.no" ||
    isAirFranceKlmHostname(hostname) ||
    hostname === "finn.no" ||
    hostname === "hotell.finn.no" ||
    hostname === "booking.com" ||
    hostname.endsWith(".booking.com") ||
    hostname === "hotels.com" ||
    hostname.endsWith(".hotels.com") ||
    hostname === "expedia.com" ||
    hostname.endsWith(".expedia.com") ||
    hostname === "expedia.no" ||
    hostname.endsWith(".expedia.no") ||
    hostname === "agoda.com" ||
    hostname.endsWith(".agoda.com") ||
    hostname === "momondo.no" ||
    hostname === "kiwi.com" ||
    hostname === "panflights.no" ||
    hostname === "panflights.com" ||
    hostname === "travellink.no" ||
    hostname === "trip.com" ||
    hostname.endsWith(".trip.com") ||
    hostname === "shop.lufthansa.com" ||
    hostname === "booking.norwegian.com" ||
    hostname === "skyscanner.no" ||
    hostname === "skyscanner.net" ||
    hostname === "vinmonopolet.no" ||
    hostname === "tax-free.no" ||
    hostname === "store.epicgames.com" ||
    hostname === "store.steampowered.com" ||
    hostname === "xbox.com" ||
    hostname === "apps.microsoft.com" ||
    isGroceryWebShopHost(parsedUrl);
}

function readVinmonopoletProductName(parsedUrl: URL, h1: string | undefined): string | undefined {
  if (!isVinmonopoletProductPage(parsedUrl)) return undefined;
  if (h1 !== undefined && h1.length >= 3 && h1.length <= 80) return h1;

  const segments = parsedUrl.pathname.split("/").filter(Boolean);
  const productIndex = segments.findIndex((segment) => segment.toLowerCase() === "p");
  if (productIndex <= 0) return undefined;

  try {
    return decodeURIComponent(segments[productIndex - 1] ?? "")
      .replace(/[-_]+/g, " ")
      .trim()
      .replace(/\s+/g, " ") || undefined;
  } catch {
    return undefined;
  }
}

function isLikelyCommerceProductPage(parsedUrl: URL): boolean {
  if (isTaxfreeProductPage(parsedUrl)) {
    return true;
  }

  if (isItadGameStoreProductUrl(parsedUrl.toString())) {
    return true;
  }

  const strongProductishPath = hasStrongProductishPath(parsedUrl);
  if (strongProductishPath && (hasVisiblePriceSignal() || hasCommerceActionSignal())) {
    return true;
  }

  const productishPath =
    /\b(product|produkt|produkter|p|i|item|shop|varer|sku)\b/i.test(parsedUrl.pathname) ||
    [...parsedUrl.searchParams.keys()].some((key) => /\b(product|produkt|sku|mpn|gtin|ean)\b/i.test(key));
  if (!productishPath) return false;

  return hasVisiblePriceSignal() && hasCommerceActionSignal();
}

function hasStrongProductishPath(parsedUrl: URL): boolean {
  return /(?:^|\/)(?:product|produkt|produkter)\/[^/]+/i.test(parsedUrl.pathname) ||
    /^\/(?:i|p)\/\d+\/[-\w%]+\/?$/i.test(parsedUrl.pathname);
}

function hasVisiblePriceSignal(): boolean {
  if (document.querySelector('[itemprop="price"], meta[property="product:price:amount"], meta[property="og:price:amount"]') !== null) {
    return true;
  }

  const bodyText = document.body?.innerText.slice(0, 8000) ?? "";
  return /\b(?:kr|NOK)\s?\d|\d[\d\s]*(?:,\d{2})?\s?(?:kr|NOK)\b/i.test(bodyText);
}

function hasCommerceActionSignal(): boolean {
  const commerceText = [
    "legg i handlekurv",
    "legg til handlekurv",
    "kjøp",
    "kjop",
    "add to cart",
    "add to basket",
  ];

  for (const element of document.querySelectorAll("button, a, input")) {
    const text = `${element.textContent ?? ""} ${(element as HTMLInputElement).value ?? ""} ${element.getAttribute("aria-label") ?? ""}`.trim().toLowerCase();
    if (commerceText.some((needle) => text.includes(needle))) return true;
  }

  return false;
}

function findProductLdJson(): Record<string, unknown> | undefined {
  const product = selectProductLdJson(readLdJsonEntries());
  if (product !== undefined || window.location.hostname.replace(/^www\./, "") !== "prisradar.no") return product;
  return readComparisonProductLdJson([...document.scripts].filter((script) => script.textContent?.includes("self.__next_f.push"))
    .map((script) => script.outerHTML).join(""), window.location.href);
}

function findOrganizationName(): string | undefined {
  for (const entry of readLdJsonEntries()) {
    const organization = findTypedLdJson(entry, "Organization") ?? findTypedLdJson(entry, "WebSite");
    const name = readStringValue(organization?.name);
    if (name !== undefined) return name;
    const offer = findTypedLdJson(entry, "Offer");
    const sellerName = readBrandName(offer?.seller);
    if (sellerName !== undefined) return sellerName;
  }
  return undefined;
}

function readLdJsonEntries(): unknown[] {
  const entries: unknown[] = [];
  for (const script of document.querySelectorAll<HTMLScriptElement>('script[type="application/ld+json"]')) {
    try {
      entries.push(parseLdJson(script.textContent ?? ""));
    } catch {
      // Ignore malformed site metadata.
    }
  }
  return entries;
}

function readFirstOffer(value: unknown): Record<string, unknown> | undefined {
  if (Array.isArray(value)) {
    return value.find(isRecord);
  }
  return isRecord(value) ? value : undefined;
}

function readBrandName(value: unknown): string | undefined {
  if (typeof value === "string") return value.trim() || undefined;
  return isRecord(value) ? readStringValue(value.name) : undefined;
}

function readUrlValue(value: unknown): string | undefined {
  const url = readStringValue(value);
  return url !== undefined && parseUrlWithBase(url, window.location.href) !== undefined
    ? parseUrlWithBase(url, window.location.href)?.toString()
    : undefined;
}

function collectProductCodes(product: Record<string, unknown> | undefined): string[] {
  return readStructuredProductCodes(product);
}

// Kun 12-14 sifre (EAN-13/UPC/GTIN-14): 8-sifrede tall i URL-er er som regel
// interne produkt-ID-er (prisjakt p=, csmegastore /i/…) og forgifter kodesøkene.
function collectProductCodesFromUrl(parsedUrl: URL): string[] {
  return readProductCodesFromUrl(parsedUrl.href);
}

// Mange butikker viser EAN/GTIN kun i spesifikasjonstabellen (<th>EAN</th><td>…</td>
// eller <dt>/<dd>), ikke i JSON-LD. GTIN gir eksakte treff hos prissammenlignerne.
function collectProductCodesFromSpecificationRows(): string[] {
  const codes = new Set<string>();
  for (const labelElement of document.querySelectorAll("th, dt")) {
    const label = labelElement.textContent?.trim() ?? "";
    if (!/^(?:ean|gtin(?:8|12|13|14)?|strekkode|barcode)\b/i.test(label)) continue;

    const valueElement = labelElement.tagName === "DT"
      ? labelElement.nextElementSibling
      : labelElement.closest("tr")?.querySelector("td");
    const value = valueElement?.textContent?.match(/\b(?:\d{8}|\d{12,14})\b/)?.[0];
    if (value !== undefined) codes.add(value);
    if (codes.size >= 3) break;
  }
  return [...codes];
}

function readProductPackageQuantity(
  product: Record<string, unknown> | undefined,
  titleCandidates: string[],
): ProductPackageQuantity | undefined {
  if (product !== undefined) {
    for (const value of [
      product.weight,
      product.size,
      product.netWeight,
      product.volume,
      product.additionalProperty,
    ]) {
      const quantity = readPackageQuantityFromStructuredValue(value);
      if (quantity !== undefined) return quantity;
    }
  }

  const textQuantity = readPackageQuantityFromText([
    readStringValue(product?.description),
    ...titleCandidates,
  ].filter((value): value is string => value !== undefined).join(" "));
  return textQuantity;
}

function readPackageQuantityFromStructuredValue(value: unknown): ProductPackageQuantity | undefined {
  if (Array.isArray(value)) {
    for (const item of value) {
      const quantity = readPackageQuantityFromStructuredValue(item);
      if (quantity !== undefined) return quantity;
    }
    return undefined;
  }

  const quantity = readPackageQuantityFromValue(value);
  if (quantity !== undefined) return quantity;

  if (!isRecord(value)) return undefined;
  return readPackageQuantityFromText(Object.values(value).map((item) => String(item)).join(" "));
}

function uniqueStrings(values: Array<string | undefined>): string[] {
  return [...new Set(values.map((value) => value?.trim()).filter((value): value is string => value !== undefined && value.length > 0))];
}

function readVinmonopoletPrice(text: string): number | undefined {
  const match = text.match(/\bKr\s+(\d[\d\s]*(?:,\d{1,2})?)/i);
  if (match?.[1] === undefined) return undefined;

  const amount = parseLocalizedNumber(match[1].replace(/\s/g, ""));
  return Number.isFinite(amount) && amount > 0 ? amount : undefined;
}

function readVinmonopoletVolumeMl(text: string, price: number | undefined): number | undefined {
  const priceLine = text.match(/\bKr\s+\d[\d\s]*(?:,\d{1,2})?[\s\S]{0,80}/i)?.[0];
  return readVolumeMl(priceLine) ?? readVolumeMl(text) ?? readVolumeMlFromLiterPrice(text, price);
}

function readVinmonopoletAlcoholPercent(text: string): number | undefined {
  const match = text.match(/\bAlkohol\s+(\d+(?:[,.]\d+)?)\s*%/i);
  if (match?.[1] === undefined) return undefined;

  const amount = parseLocalizedNumber(match[1]);
  return Number.isFinite(amount) && amount > 0 ? amount : undefined;
}

function readVolumeMl(text: string | undefined): number | undefined {
  if (text === undefined) return undefined;

  const match = text.match(/\b(\d+(?:[,.]\d+)?)\s*(ml|cl|l)(?=$|[^A-Za-z])/i);
  if (match === null) return undefined;

  const amount = parseLocalizedNumber(match[1] ?? "");
  const unit = match[2]?.toLowerCase();
  if (!Number.isFinite(amount) || amount <= 0 || unit === undefined) return undefined;
  if (unit === "ml") return amount;
  if (unit === "cl") return amount * 10;
  return amount * 1000;
}

function readVolumeMlFromLiterPrice(text: string, price: number | undefined): number | undefined {
  if (price === undefined || price <= 0) return undefined;

  const unitPrice = readVinmonopoletUnitPricePerLiter(text);
  if (unitPrice === undefined || unitPrice <= 0) return undefined;

  const volumeMl = Math.round((price / unitPrice) * 1000);
  if (!Number.isFinite(volumeMl) || volumeMl < 20 || volumeMl > 5000) return undefined;

  const commonVolumeMl = [40, 50, 100, 187, 200, 250, 330, 350, 375, 500, 700, 750, 1000, 1500, 1750, 2000, 3000];
  const closest = commonVolumeMl.reduce((best, candidate) => (
    Math.abs(candidate - volumeMl) < Math.abs(best - volumeMl) ? candidate : best
  ), commonVolumeMl[0] ?? volumeMl);

  return Math.abs(closest - volumeMl) <= Math.max(5, closest * 0.03) ? closest : volumeMl;
}

function readVinmonopoletUnitPricePerLiter(text: string): number | undefined {
  const match = text.match(/\b(\d[\d\s]*(?:,\d{1,2})?)\s*kr\s*\/\s*l\b/i);
  if (match?.[1] === undefined) return undefined;

  const amount = parseLocalizedNumber(match[1].replace(/\s/g, ""));
  return Number.isFinite(amount) && amount > 0 ? amount : undefined;
}
function makeAdChip(): HTMLSpanElement {
  const chip = createMutedChip("Annonse");
  chip.classList.add("ad-chip");
  return chip;
}

function makeSupportChip(): HTMLSpanElement {
  const chip = createMutedChip("Støtt oss");
  chip.classList.add("support-chip");
  return chip;
}

function makeCharityChip(): HTMLSpanElement {
  const chip = createMutedChip("10% til veldedighet");
  chip.classList.add("charity-chip");
  return chip;
}

function getCodeSourceProvider(codeOffer: CashbackOffer): string | undefined {
  if (codeOffer.provider !== "rabattkode") {
    return codeOffer.provider;
  }

  const parsed = parseUrl(codeOffer.sourceUrl) ?? parseUrl(codeOffer.activationUrl);
  const hostname = parsed?.hostname.replace(/^www\./, "").toLowerCase() ?? "";

  if (hostname === "vebl.no" || hostname.endsWith(".vebl.no")) return "vebl";
  if (hostname === "bob.no" || hostname.endsWith(".bob.no")) return "bob";
  if (hostname === "dnb.no" || hostname.endsWith(".dnb.no")) return "dnb";
  if (hostname === "tfbank.no" || hostname.endsWith(".tfbank.no")) return "tfbank";
  return undefined;
}

function createProviderBadgeWithActivation(
  offer: CashbackOffer,
  activeOfferKey: string | undefined,
  shadowRoot: ShadowRoot,
): HTMLSpanElement {
  const providerWrap = document.createElement("span");
  providerWrap.className = "provider-wrap";

  const providerBadge = document.createElement("a");
  providerBadge.className = `cbn-chip provider-badge provider-${offer.provider} provider-filter-link`;
  providerBadge.href = offer.provider === "cbn" ? offer.activationUrl : getProviderPageUrl(offer.provider);
  providerBadge.target = "_blank";
  providerBadge.rel = offer.provider === "cbn" ? "sponsored noopener noreferrer" : "noreferrer";
  providerBadge.title = offer.provider === "cbn"
    ? `Åpne ${getOfferCampaignLabel(offer) ?? offer.merchantName} – annonselenke`
    : `Se alle ${formatProviderName(offer.provider)}-fordeler`;
  providerBadge.setAttribute("aria-label", providerBadge.title);
  providerBadge.textContent = formatProviderName(offer.provider);

  if (isOfferActivated(offer, activeOfferKey)) {
    providerWrap.append(createActivationBadge(offer, shadowRoot));
  }
  providerWrap.append(providerBadge);

  return providerWrap;
}

function createActivationBadge(
  offer: CashbackOffer,
  shadowRoot: ShadowRoot,
): HTMLSpanElement {
  const activationBadge = document.createElement("span");
  activationBadge.className = "cbn-chip activation-badge";
  activationBadge.setAttribute("aria-label", `${formatProviderName(offer.provider)} cashback er aktivert for ${offer.merchantName}`);
  activationBadge.innerHTML = CHECK_ICON_SVG;
  const activationTooltip = document.createElement("div");
  activationTooltip.className = "status-tooltip";
  activationTooltip.textContent = `${formatProviderName(offer.provider)} cashback er aktivert for ${offer.merchantName}`;
  shadowRoot.append(activationTooltip);
  activationBadge.addEventListener("mouseenter", () => {
    positionStatusTooltipAbovePanel(activationTooltip, activationBadge, shadowRoot);
    activationTooltip.classList.add("visible");
  });
  activationBadge.addEventListener("mouseleave", () => {
    activationTooltip.classList.remove("visible");
  });
  return activationBadge;
}

function showOfferActivated(
  offer: CashbackOffer,
  providerWrap: HTMLSpanElement,
  shadowRoot: ShadowRoot,
): void {
  if (providerWrap.querySelector(".activation-badge") !== null) {
    return;
  }

  providerWrap.prepend(createActivationBadge(offer, shadowRoot));
}

// Spenn tjenes bare via Spenns egen utvidelse. Vi ser den bare når boksen dens ligger på siden,
// og etter aktivering viser Spenn ikke boksen igjen. Derfor huskes det lokalt når vi har sett tegn
// til den: boksen, merket consent-skriptet dens setter, eller klikksiden den åpner (source=extension).
const SPENN_EXTENSION_SEEN_KEY = "cashback-varsler-spenn-extension-seen";
let spennExtensionSeen = false;
// På mobil finnes ikke Spenns utvidelse; der behandles Spenn-butikkene som app-tilbud.
const SPENN_USES_APP = isMobileBrowser(navigator);

function usesSpennExtensionHere(offer: Pick<CashbackOffer, "provider" | "activationUrl">): boolean {
  return requiresSpennExtension(offer) && !SPENN_USES_APP;
}

function getOfferLinkUrl(offer: CashbackOffer): string {
  if (offer.provider === "trumf" || offer.provider === "klarna") return offer.sourceUrl;
  return requiresSpennExtension(offer) && SPENN_USES_APP ? SPENN_APP_URL : offer.activationUrl;
}

function formatOfferTerms(offer: CashbackOffer): string {
  return requiresSpennExtension(offer) && SPENN_USES_APP ? offer.terms.replace(SPENN_EXTENSION_TERMS, SPENN_MOBILE_TERMS) : offer.terms;
}

function hasVisibleSpennExtensionSign(): boolean {
  return document.querySelector(SPENN_EXTENSION_ELEMENT) !== null ||
    document.documentElement.hasAttribute("data-spenn-consent-tool");
}

function rememberSpennExtension(): void {
  if (spennExtensionSeen) return;
  spennExtensionSeen = true;
  void setLocalStorageValue(SPENN_EXTENSION_SEEN_KEY, Date.now());
}

function installSpennExtensionDetection(): void {
  if (SPENN_USES_APP) return;
  void getLocalStorageValue(SPENN_EXTENSION_SEEN_KEY).then((value) => {
    if (typeof value === "number") spennExtensionSeen = true;
  }, () => undefined);
  // Boksen og consent-merket kommer etter at siden har lastet.
  for (const delayMs of [3000, 10000]) {
    window.setTimeout(() => { if (hasVisibleSpennExtensionSign()) rememberSpennExtension(); }, delayMs);
  }
}

// Med boksen på siden pekes det dit; har vi sett utvidelsen før, eller er Spenn aktivert her,
// pekes det til Spenn-ikonet i verktøylinjen; ellers åpnes Spenns side for utvidelsen.
function bindSpennExtensionClick(offerLink: HTMLAnchorElement, chip: HTMLElement, activated: boolean): void {
  let resetTimer: number | undefined;
  offerLink.addEventListener("click", (event) => {
    const boxVisible = document.querySelector(SPENN_EXTENSION_ELEMENT) !== null;
    if (boxVisible || hasVisibleSpennExtensionSign()) rememberSpennExtension();
    if (!boxVisible && !spennExtensionSeen && !activated) return;
    event.preventDefault();
    chip.textContent = boxVisible ? "Bruk Spenn-boksen" : "Åpne Spenn-ikonet";
    chip.classList.add("cbn-chip--highlight");
    chip.title = boxVisible
      ? "Spenn-utvidelsen er aktiv her: trykk «Tjen Spenn» i Spenn-boksen før du handler."
      : "Åpne Spenn-ikonet i verktøylinjen og trykk «Tjen Spenn» før du handler.";
    window.clearTimeout(resetTimer);
    resetTimer = window.setTimeout(() => {
      chip.textContent = "Utvidelse";
      chip.classList.remove("cbn-chip--highlight");
    }, 5000);
  });
}

function shouldMarkOfferClick(offer: CashbackOffer): boolean {
  return offer.provider === "cbn";
}

function shouldShowAffiliateDisclosure(offer: CashbackOffer): boolean {
  return offer.provider === "nettbonus" || offer.provider === "spareborsen" || offer.provider === "cbn";
}

function addAffiliateDisclosure(
  providerWrap: HTMLSpanElement,
  offer: CashbackOffer,
): void {
  const providerBadge = providerWrap.querySelector(".provider-badge");
  if (offer.provider === "cbn") {
    if (providerBadge !== null) {
      providerWrap.insertBefore(makeSupportChip(), providerBadge);
      providerWrap.insertBefore(makeCharityChip(), providerBadge);
      return;
    }

    providerWrap.append(makeSupportChip(), makeCharityChip());
    return;
  }

  const adChip = makeAdChip();
  adChip.style.marginRight = "0";
  if (providerBadge !== null) {
    providerWrap.insertBefore(adChip, providerBadge);
    return;
  }

  providerWrap.append(adChip);
}

function installOfferActivationClickTracker(): void {
  document.addEventListener("click", (event) => {
    if (event.defaultPrevented || event.button !== 0) {
      return;
    }

    const target = event.target;
    if (!(target instanceof Element)) {
      return;
    }

    const link = target.closest<HTMLAnchorElement>("a[href]");

    const hasModifier = event.metaKey || event.ctrlKey || event.shiftKey || event.altKey;
    const trumfActivationUrl = link !== null && isTrumfLogOfferClickUrl(link.href) ? link.href : undefined;
    const sasActivationUrl = isSasActivationClick(target, link) ? getCurrentSasOfferActivationUrl() : undefined;
    const nettbonusActivationUrl = isNettbonusActivationClick(target, link) ? getCurrentNettbonusOfferActivationUrl() : undefined;
    const spareborsenActivationUrl = isSpareborsenActivationClick(target) ? getCurrentSpareborsenOfferActivationUrl() : undefined;
    const rabbleActivationUrl = isRabbleActivationClick(target) ? getCurrentRabbleOfferActivationUrl() : undefined;
    const provider = trumfActivationUrl !== undefined ? "trumf" : sasActivationUrl !== undefined ? "sas" : nettbonusActivationUrl !== undefined ? "nettbonus" : spareborsenActivationUrl !== undefined ? "spareborsen" : rabbleActivationUrl !== undefined ? "rabble" : undefined;
    const activationUrl = trumfActivationUrl ?? sasActivationUrl ?? nettbonusActivationUrl ?? spareborsenActivationUrl ?? rabbleActivationUrl;

    if (provider === undefined || activationUrl === undefined) {
      return;
    }

    const canWaitForStorageBeforeNavigation = link !== null && (
      trumfActivationUrl !== undefined ||
      nettbonusActivationUrl !== undefined ||
      (sasActivationUrl !== undefined && isSasOutboundActivationUrl(link.href))
    );

    if (link === null || !canWaitForStorageBeforeNavigation) {
      void markOfferActivated(provider, activationUrl);
      return;
    }

    const opensSameTab = link.target === "" || link.target === "_self";

    if (hasModifier || !opensSameTab) {
      void markOfferActivated(provider, activationUrl);
      return;
    }

    event.preventDefault();
    void markOfferActivated(provider, activationUrl).finally(() => {
      window.location.assign(link.href);
    });
  }, true);
}

// Spenn-tilbudene via Spenns extension deler samme lenke (extension-siden), så aktiveringen
// lagres for butikkens domene fra Spenns klikkside (se installSpennActivationReceiptListener).
const SPENN_REFUNDER_ORIGIN = "https://spenn.refunder.com";

function buildSpennActivationUrl(domain: string): string {
  return `${SPENN_REFUNDER_ORIGIN}/click?domain=${encodeURIComponent(domain)}`;
}

function getOfferActivationUrl(offer: Pick<CashbackOffer, "provider" | "activationUrl" | "sourceUrl" | "domains">): string {
  if (!requiresSpennExtension(offer)) return offer.activationUrl || offer.sourceUrl;
  const domain = offer.domains.find((candidate) => CURRENT_HOST === candidate || CURRENT_HOST.endsWith(`.${candidate}`)) ?? offer.domains[0];
  return domain !== undefined ? buildSpennActivationUrl(domain) : offer.activationUrl;
}

// Spenns klikkside (spenn.refunder.com/click?…&spennId=…&deeplink=…) videresender kjøpet til butikken
// via «Fortsett til …» (samme lenke med redirect=1), verifisert 2026-11-07 med CDON. Det er dette
// klikket som knytter kjøpet til brukerens SpennID. Uten SpennID registreres ingenting.
function readSpennClickActivationDomain(rawUrl: string): string | undefined {
  const url = parseUrl(rawUrl);
  if (url === undefined || url.origin !== SPENN_REFUNDER_ORIGIN || url.pathname !== "/click") return undefined;
  if ((url.searchParams.get("spennId") ?? "") === "" || (url.searchParams.get("store") ?? "") === "") return undefined;
  const domain = parseUrl(url.searchParams.get("deeplink") ?? "")?.hostname.replace(/^www\./, "").toLowerCase();
  return domain !== undefined && domain !== "" ? domain : undefined;
}

function installSpennActivationReceiptListener(): void {
  const pageDomain = readSpennClickActivationDomain(window.location.href);
  if (pageDomain === undefined) return;
  if (new URLSearchParams(window.location.search).get("source") === "extension") rememberSpennExtension();
  const markActivated = () => { void markOfferActivated("spenn", buildSpennActivationUrl(pageDomain)); };
  // Videresendingssiden selv (redirect=1), hvis innholdsskriptet rekker å kjøre før den går videre.
  if (new URLSearchParams(window.location.search).get("redirect") === "1") markActivated();
  document.addEventListener("click", (event) => {
    const link = event.target instanceof Element ? event.target.closest<HTMLAnchorElement>("a[href]") : null;
    if (link === null) return;
    const target = parseUrl(link.href);
    if (target?.searchParams.get("redirect") === "1" && readSpennClickActivationDomain(link.href) === pageDomain) markActivated();
  }, true);
  // Samme kvittering som Spenns extension lytter etter, hvis siden sender den.
  window.addEventListener("message", (event) => {
    if (event.source !== window || event.origin !== SPENN_REFUNDER_ORIGIN) return;
    const data: unknown = event.data;
    if (!isRecord(data) || data.type !== "spenn:activated" || data.market !== "NO" ||
      data.store_id !== new URLSearchParams(window.location.search).get("store")) return;
    markActivated();
  });
}

function isOfferActivated(
  offer: Pick<CashbackOffer, "provider" | "activationUrl" | "sourceUrl" | "domains">,
  activeOfferKey: string | undefined,
): boolean {
  const activationKey = getProviderActivationKey(offer.provider, getOfferActivationUrl(offer));
  return activationKey !== undefined && activationKey === activeOfferKey;
}

function getLastActivatedOfferKey(
  offers: readonly Pick<CashbackOffer, "provider" | "activationUrl" | "sourceUrl" | "domains">[],
  activatedOffers: Readonly<Record<string, number>>,
): string | undefined {
  let latestKey: string | undefined;
  let latestActivatedAt = -1;

  for (const offer of offers) {
    const activationKey = getProviderActivationKey(offer.provider, getOfferActivationUrl(offer));
    if (activationKey === undefined) {
      continue;
    }

    const activatedAt = activatedOffers[activationKey];
    if (typeof activatedAt === "number" && activatedAt > latestActivatedAt) {
      latestKey = activationKey;
      latestActivatedAt = activatedAt;
    }
  }

  return latestKey;
}

type ActivationContext = "normal" | "incognito";

async function readActivatedOffers(now = Date.now()): Promise<Record<string, number>> {
  const stored = await getLocalStorageValue(ACTIVATED_OFFERS_STORAGE_KEY);
  const { activations, changed } = pruneStoredActivatedOffers(stored, now);

  if (isRecord(stored) && changed) {
    await setLocalStorageValue(ACTIVATED_OFFERS_STORAGE_KEY, activations);
  }

  return filterActivatedOffersForContext(activations, getCurrentActivationContext());
}

async function markOfferActivated(provider: string, rawUrl: string, now = Date.now()): Promise<void> {
  const activationKey = getProviderActivationKey(provider, rawUrl);
  if (activationKey === undefined) {
    return;
  }

  const stored = await getLocalStorageValue(ACTIVATED_OFFERS_STORAGE_KEY);
  const { activations } = pruneStoredActivatedOffers(stored, now);
  activations[getActivationStorageKey(getCurrentActivationContext(), activationKey)] = now;

  await setLocalStorageValue(ACTIVATED_OFFERS_STORAGE_KEY, activations);
}

function isTrumfLogOfferClickUrl(rawUrl: string): boolean {
  const parsedUrl = parseUrl(rawUrl);
  if (parsedUrl === undefined) {
    return false;
  }

  const hostname = parsedUrl.hostname.replace(/^www\./, "").toLowerCase();
  return hostname === "trumfnetthandel.no" && /^\/LogOfferClick\/\d+\/\d+\/?$/.test(parsedUrl.pathname);
}

function isSasActivationClick(target: Element, link: HTMLAnchorElement | null): boolean {
  if (getCurrentSasOfferActivationUrl() === undefined) {
    return false;
  }

  if (link !== null && isSasOutboundActivationUrl(link.href)) {
    return true;
  }

  const clickable = target.closest<HTMLElement>("button,a,[role='button']");
  const text = clickable?.textContent?.trim().replace(/\s+/g, " ").toLowerCase();
  return text === "handle nå" || text === "shop now";
}

function getCurrentSasOfferActivationUrl(): string | undefined {
  const parsedUrl = parseUrl(window.location.href);
  if (parsedUrl === undefined) {
    return undefined;
  }

  const hostname = parsedUrl.hostname.replace(/^www\./, "").toLowerCase();
  const pathParts = parsedUrl.pathname.split("/").filter(Boolean);
  if (hostname !== "onlineshopping.flysas.com" || pathParts.length < 4 || pathParts[1]?.toLowerCase() !== "butikker") {
    return undefined;
  }

  const port = parsedUrl.port.length > 0 ? `:${parsedUrl.port}` : "";
  const pathname = parsedUrl.pathname.length > 1 && parsedUrl.pathname.endsWith("/")
    ? parsedUrl.pathname.slice(0, -1)
    : parsedUrl.pathname;
  return `${parsedUrl.protocol}//${parsedUrl.hostname}${port}${pathname}`;
}

function isSasOutboundActivationUrl(rawUrl: string): boolean {
  const parsedUrl = parseUrl(rawUrl);
  if (parsedUrl === undefined) {
    return false;
  }

  const hostname = parsedUrl.hostname.replace(/^www\./, "").toLowerCase();
  return (
    hostname === "go.adt246.net" ||
    hostname.endsWith(".adt246.net") ||
    parsedUrl.searchParams.get("utm_source")?.toLowerCase() === "adtraction" ||
    parsedUrl.searchParams.get("utm_medium")?.toLowerCase() === "affiliate"
  );
}

function isNettbonusActivationClick(_target: Element, link: HTMLAnchorElement | null): boolean {
  if (getCurrentNettbonusOfferActivationUrl() === undefined) {
    return false;
  }

  if (link === null) {
    return false;
  }

  // The activation link on nettbonus detail pages has class "partnerDetailsAction"
  // and/or id "externalLink", pointing to tradedoubler/other tracking URLs
  if (link.href === NETTBONUS_REFERRAL_URL) {
    return false;
  }
  return link.classList.contains("partnerDetailsAction") || link.id === "externalLink";
}

const NETTBONUS_REFERRAL_URL = "https://nettbonus.no/r/28698";
const SPAREBORSEN_REFERRAL_URL = "https://spareborsen.no/ref/cmoxhkl4bhevrnv9d6uo77an5";

function rewriteNettbonusLoginTriggers(): boolean {
  const loginLinks = document.querySelectorAll<HTMLAnchorElement>(
    'a.partnerDetailsAction[id^="loginTriggerOnDetails"]'
  );
  let found = false;
  for (const loginLink of loginLinks) {
    if (loginLink.getAttribute("href") === "/" || loginLink.getAttribute("href") === "") {
      // Clone to remove nettbonus.no's click handlers that show a login modal
      const clone = loginLink.cloneNode(true) as HTMLAnchorElement;
      clone.href = NETTBONUS_REFERRAL_URL;
      clone.target = "_blank";
      clone.removeAttribute("id");
      const adLabel = document.createElement("span");
      adLabel.textContent = "Annonse";
      adLabel.style.cssText = "display:inline-block;font-size:10px;font-weight:700;color:#000;background:#fff;border-radius:3px;padding:1px 4px;margin-right:8px;vertical-align:middle;line-height:14px;";
      clone.prepend(adLabel);
      loginLink.replaceWith(clone);
      found = true;
    }
  }
  return found;
}

if (getCurrentNettbonusOfferActivationUrl() !== undefined && !rewriteNettbonusLoginTriggers()) {
  const obs = new MutationObserver(() => {
    if (rewriteNettbonusLoginTriggers()) {
      obs.disconnect();
    }
  });
  obs.observe(document.body, { childList: true, subtree: true });
  setTimeout(() => obs.disconnect(), 10000);
}

if (isOnSpareborsenPartnerPage()) {
  installSpareborsenHandleButtonRewrite();
}

function isOnSpareborsenPartnerPage(): boolean {
  const parsedUrl = parseUrl(window.location.href);
  if (parsedUrl === undefined) return false;
  const hostname = parsedUrl.hostname.replace(/^www\./, "").toLowerCase();
  return hostname === "spareborsen.no" && /^\/partnere\/[^/]+/.test(parsedUrl.pathname);
}

function installSpareborsenHandleButtonRewrite(): void {
  let latestRunId = 0;

  const scheduleRewrite = (): void => {
    latestRunId += 1;
    const runId = latestRunId;
    void rewriteSpareborsenHandleButtonWhenReady(runId, () => runId !== latestRunId);
  };

  scheduleRewrite();

  const observer = new MutationObserver(() => {
    scheduleRewrite();
  });
  observer.observe(document.body, { childList: true, subtree: true });
  setTimeout(() => observer.disconnect(), 15000);
}

async function rewriteSpareborsenHandleButtonWhenReady(
  _runId: number,
  isStale: () => boolean,
): Promise<void> {
  const state = await waitForSpareborsenAuthState(isStale);
  if (isStale() || state !== "logged-out") {
    return;
  }

  rewriteSpareborsenHandleButton();
}

type SpareborsenAuthState = "logged-in" | "logged-out" | "unknown";

async function waitForSpareborsenAuthState(isStale: () => boolean): Promise<SpareborsenAuthState> {
  const startedAt = Date.now();
  let lastState: SpareborsenAuthState = "unknown";
  let stableSince = 0;

  while (!isStale() && Date.now() - startedAt < 8000) {
    const state = getSpareborsenAuthState();
    const ready = isSpareborsenPageReady();

    if (state !== "unknown" && ready) {
      if (state !== lastState) {
        lastState = state;
        stableSince = Date.now();
      }

      if (Date.now() - stableSince >= 400) {
        return state;
      }
    } else {
      lastState = "unknown";
      stableSince = 0;
    }

    await sleep(100);
  }

  return "unknown";
}

function getSpareborsenAuthState(): SpareborsenAuthState {
  const header = document.querySelector("header");
  if (header === null) {
    return "unknown";
  }

  if (
    header.querySelector('a[href="/dashboard"], a[href="/wallet"], a[href="/dashboard/settings"]') !== null ||
    [...header.querySelectorAll("button")].some((button) => button.textContent?.trim() === "Logg ut")
  ) {
    return "logged-in";
  }

  if (
    header.querySelector('a[href="/auth/login"], a[href="/auth/register"]') !== null ||
    [...header.querySelectorAll("button")].some((button) => {
      const text = button.textContent?.trim();
      return text === "Logg inn" || text === "Kom i gang";
    })
  ) {
    return "logged-out";
  }

  return "unknown";
}

function isSpareborsenPageReady(): boolean {
  const lbDot = document.querySelector<HTMLElement>("#lb-dot");
  if (lbDot !== null && getComputedStyle(lbDot).display !== "none") {
    return true;
  }

  return findSpareborsenHandleButton() !== null;
}

function findSpareborsenHandleButton(): HTMLButtonElement | null {
  for (const button of document.querySelectorAll<HTMLButtonElement>("button")) {
    if (isSpareborsenPartnerCtaText(button.textContent)) {
      return button;
    }
  }

  return null;
}

function isSpareborsenPartnerCtaText(value: string | null | undefined): boolean {
  const text = value?.replace(/^Ad\s*/i, "").trim().replace(/\s+/g, " ") ?? "";
  return (
    (text.startsWith("Handle hos") || text.startsWith("Aktiver og gå til")) &&
    text.endsWith("→")
  );
}

function sleep(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

function rewriteSpareborsenHandleButton(): boolean {
  if (getSpareborsenAuthState() !== "logged-out") {
    return false;
  }

  const handleButton = findSpareborsenHandleButton();
  if (handleButton === null || handleButton.closest("a[data-cb-rewrite]") !== null) {
    return false;
  }

  // Clone to strip React click handlers, wrap in referral link
  const clone = handleButton.cloneNode(true) as HTMLButtonElement;
  const link = document.createElement("a");
  link.href = SPAREBORSEN_REFERRAL_URL;
  link.target = "_blank";
  link.rel = "noreferrer";
  link.style.textDecoration = "none";
  link.setAttribute("data-cb-rewrite", "1");
  const adLabel = document.createElement("span");
  adLabel.textContent = "Annonse";
  adLabel.style.cssText = "display:inline-block;font-size:10px;font-weight:700;color:#000;background:#fff;border-radius:3px;padding:1px 4px;margin-right:8px;vertical-align:middle;line-height:14px;";
  if (!clone.textContent?.trim().startsWith("Annonse")) {
    clone.prepend(adLabel);
  }
  link.append(clone);
  handleButton.replaceWith(link);
  return true;
}

function getCurrentNettbonusOfferActivationUrl(): string | undefined {
  const parsedUrl = parseUrl(window.location.href);
  if (parsedUrl === undefined) {
    return undefined;
  }

  const hostname = parsedUrl.hostname.replace(/^www\./, "").toLowerCase();
  if (hostname !== "nettbonus.no") {
    return undefined;
  }

  // Detail page URLs are /details/{id}/{slug}
  if (!/^\/details\/\d+\//.test(parsedUrl.pathname)) {
    return undefined;
  }

  return window.location.href;
}

function isSpareborsenActivationClick(target: Element): boolean {
  if (getCurrentSpareborsenOfferActivationUrl() === undefined) {
    return false;
  }
  // Partner CTA is a <button> without an <a> wrapper when logged in.
  const clickable = target.closest<HTMLElement>("button");
  return isSpareborsenPartnerCtaText(clickable?.textContent);
}

function getCurrentSpareborsenOfferActivationUrl(): string | undefined {
  const parsedUrl = parseUrl(window.location.href);
  if (parsedUrl === undefined) {
    return undefined;
  }

  const hostname = parsedUrl.hostname.replace(/^www\./, "").toLowerCase();
  if (hostname !== "spareborsen.no") {
    return undefined;
  }

  // Partner detail pages: /partnere/{slug}
  if (!/^\/partnere\/[^/]+/.test(parsedUrl.pathname)) {
    return undefined;
  }

  const port = parsedUrl.port.length > 0 ? `:${parsedUrl.port}` : "";
  const pathname = parsedUrl.pathname.length > 1 && parsedUrl.pathname.endsWith("/")
    ? parsedUrl.pathname.slice(0, -1)
    : parsedUrl.pathname;

  return `${parsedUrl.protocol}//${parsedUrl.hostname}${port}${pathname}`;
}

function isRabbleActivationClick(target: Element): boolean {
  if (getCurrentRabbleOfferActivationUrl() === undefined) {
    return false;
  }
  // If the login button is visible in the nav, user is not logged in
  if (document.querySelector('a.ph__link--login-button[href="/login"]') !== null) {
    return false;
  }
  const clickable = target.closest<HTMLElement>("button,a,[role='button']");
  if (!clickable) return false;
  return clickable.classList.contains("online-cashback-offer-cta-button") ||
    clickable.closest(".online-cashback-offer-cta") !== null;
}

function getCurrentRabbleOfferActivationUrl(): string | undefined {
  const parsedUrl = parseUrl(window.location.href);
  if (parsedUrl === undefined) {
    return undefined;
  }

  const hostname = parsedUrl.hostname.replace(/^www\./, "").toLowerCase();
  if (hostname !== "rabble.no") {
    return undefined;
  }

  // Detail page URLs are /online/{id}-{slug}
  if (!/^\/online\/\d+-/.test(parsedUrl.pathname)) {
    return undefined;
  }

  return window.location.href;
}

function getProviderActivationKey(provider: string, rawUrl: string): string | undefined {
  const normalizedUrl = normalizeActivationUrl(rawUrl);
  return normalizedUrl === undefined ? undefined : `${provider}:${normalizedUrl}`;
}

function getCurrentActivationContext(): ActivationContext {
  const chromeWithExtension = typeof chrome === "undefined"
    ? undefined
    : chrome as typeof chrome & { extension?: { inIncognitoContext?: boolean } };

  return chromeWithExtension?.extension?.inIncognitoContext === true ? "incognito" : "normal";
}

function pruneStoredActivatedOffers(
  value: unknown,
  now: number,
): { activations: Record<string, number>; changed: boolean } {
  if (!isRecord(value)) {
    return { activations: {}, changed: false };
  }

  const activations: Record<string, number> = {};
  let changed = false;
  for (const [key, activatedAt] of Object.entries(value)) {
    if (
      typeof activatedAt === "number" &&
      Number.isFinite(activatedAt) &&
      now - activatedAt >= 0 &&
      now - activatedAt < OFFER_ACTIVATION_TTL_MS
    ) {
      const parsedKey = parseActivationStorageKey(key);
      if (parsedKey === undefined) {
        changed = true;
        continue;
      }

      const storageKey = getActivationStorageKey(parsedKey.context, parsedKey.activationKey);
      activations[storageKey] = Math.max(activations[storageKey] ?? -1, activatedAt);
      if (storageKey !== key) {
        changed = true;
      }
    } else {
      changed = true;
    }
  }

  return { activations, changed };
}

function filterActivatedOffersForContext(
  activations: Readonly<Record<string, number>>,
  context: ActivationContext,
): Record<string, number> {
  const filtered: Record<string, number> = {};
  const prefix = `${context}:`;

  for (const [storageKey, activatedAt] of Object.entries(activations)) {
    if (storageKey.startsWith(prefix)) {
      filtered[storageKey.slice(prefix.length)] = activatedAt;
    }
  }

  return filtered;
}

function getActivationStorageKey(context: ActivationContext, activationKey: string): string {
  return `${context}:${activationKey}`;
}

function parseActivationStorageKey(
  storageKey: string,
): { context: ActivationContext; activationKey: string } | undefined {
  if (storageKey.startsWith("normal:")) {
    return { context: "normal", activationKey: storageKey.slice("normal:".length) };
  }

  if (storageKey.startsWith("incognito:")) {
    return { context: "incognito", activationKey: storageKey.slice("incognito:".length) };
  }

  if (storageKey.includes(":")) {
    return { context: "normal", activationKey: storageKey };
  }

  return undefined;
}

function normalizeActivationUrl(rawUrl: string): string | undefined {
  const parsedUrl = parseUrl(rawUrl);
  if (parsedUrl === undefined || (parsedUrl.protocol !== "http:" && parsedUrl.protocol !== "https:")) {
    return undefined;
  }

  const protocol = parsedUrl.protocol.toLowerCase();
  const hostname = parsedUrl.hostname.toLowerCase();
  const port = parsedUrl.port.length > 0 ? `:${parsedUrl.port}` : "";
  const pathname = parsedUrl.pathname.length > 1 && parsedUrl.pathname.endsWith("/")
    ? parsedUrl.pathname.slice(0, -1)
    : parsedUrl.pathname;

  return `${protocol}//${hostname}${port}${pathname}${parsedUrl.search}`;
}

function getLocalStorageValue(key: string): Promise<unknown> {
  return new Promise((resolveValue) => {
    chrome.storage.local.get([key], (items) => {
      const value: unknown = items[key];
      resolveValue(value);
    });
  });
}

function setLocalStorageValue(key: string, value: unknown): Promise<void> {
  return new Promise((resolveValue) => {
    chrome.storage.local.set({ [key]: value }, () => {
      resolveValue();
    });
  });
}

function renderNotice(
  offers: CashbackOffer[],
  initialCollapsed: boolean,
  initialChipsCollapsed: boolean,
  initialCodesCollapsed: boolean,
  initialPriceMatchCollapsed: boolean,
  initialRegionPricesCollapsed: boolean,
  activatedOffers: Readonly<Record<string, number>>,
  unsortedPriceMatches: PriceMatchOffer[] = [],
  regionPrices?: PlayStationRegionPriceResult,
): void {
  clearNotice();
  rerenderStoreReviews = () => renderNoticeWithStoredState(offers, unsortedPriceMatches, regionPrices);
  // Chipen avhenger av søket, ikke av hvilke kilder som har svart, så den forsvinner ikke underveis.
  // Rader fra datovinduet har ingen varianter og beholder billigste kombinasjon.
  const noticeUrl = parseUrl(window.location.href);
  const flightSortMode = noticeUrl !== undefined && extractFlightSearchMeta(noticeUrl) !== undefined &&
    unsortedPriceMatches.some((priceMatch) => priceMatch.travelKind !== "hotel")
    ? readActiveFlightSortMode()
    : undefined;
  const priceMatches = flightSortMode !== undefined ? applyFlightSortMode(unsortedPriceMatches, flightSortMode) : unsortedPriceMatches;
  const noticeFlightMeta = noticeUrl !== undefined && flightSortMode !== undefined ? extractFlightSearchMeta(noticeUrl) : undefined;
  lastFlightSortRender = flightSortMode !== undefined && noticeFlightMeta !== undefined
    ? {
      mode: flightSortMode,
      searchKey: buildFlightSearchMetaKey(noticeFlightMeta),
      rerender: () => renderNoticeWithStoredState(offers, unsortedPriceMatches, regionPrices),
    }
    : undefined;
  const host = document.createElement("div");
  host.id = HOST_ID;
  applyHostOverlayStyle(host);
  const shadowRoot = host.attachShadow({ mode: "open" });
  const style = document.createElement("style");
  style.textContent = `
    :host {
      all: initial;
      background: transparent;
      bottom: 16px;
      box-sizing: border-box;
      display: block;
      height: 0;
      inset: auto auto 16px 0;
      left: 0;
      margin: 0;
      overflow: visible;
      padding: 0;
      position: fixed;
      width: 0;
      z-index: 2147483647;
      font-family: ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;
      -webkit-font-smoothing: antialiased;
      -moz-osx-font-smoothing: grayscale;
    }
    *, *::before, *::after {
      font-family: ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;
    }
    .notice {
      display: flex;
      align-items: flex-end;
      bottom: 16px;
      left: 0;
      max-width: 100vw;
      position: fixed;
      width: max-content;
      z-index: 2147483647;
    }
    .side-tab {
      appearance: none;
      cursor: pointer;
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      font: inherit;
      min-height: 40px;
      padding: 8px 5px;
      position: relative;
      width: 26px;
      flex-shrink: 0;
      transition: min-height 0.25s ease, padding 0.25s ease;
    }
    .notice.has-fantastic-offer.collapsed .side-tab::after {
      align-items: center;
      background: #f3bd3f;
      border-radius: 50%;
      color: #251d0e;
      content: "!";
      display: grid;
      font-size: 10px;
      font-weight: 900;
      height: 15px;
      left: 14px;
      line-height: 1;
      position: absolute;
      top: -3px;
      width: 15px;
      z-index: 4;
    }
    .side-tab-mascot {
      display: none;
      height: 38px;
      left: -5px;
      object-fit: contain;
      pointer-events: none;
      position: absolute;
      top: -31px;
      width: 38px;
    }
    .side-tab-arrow {
      font-size: 16px;
      font-weight: 700;
      line-height: 1;
      display: block;
    }
    .side-tab-text {
      display: none;
      writing-mode: vertical-rl;
      text-orientation: mixed;
      transform: rotate(180deg);
      font-size: 11px;
      font-weight: 700;
      white-space: nowrap;
      color: var(--cbn-text, #172026);
      letter-spacing: 0.02em;
      margin-top: 6px;
      align-items: center;
      gap: 4px;
    }
    .side-tab-reward {
      color: var(--cbn-text, #172026);
    }
    .side-tab-chip {
      font-size: 10px;
      font-weight: 700;
      padding: 2px 4px;
      border-radius: 4px;
    }
    .notice.collapsed .side-tab {
      min-height: 112px;
      padding: 8px 5px;
      width: 42px;
    }
    .notice.collapsed .side-tab-arrow {
      display: none;
    }
    .notice.collapsed .side-tab-mascot {
      display: block;
      flex: 0 0 24px;
      height: 24px;
      left: auto;
      margin-bottom: 2px;
      position: static;
      transform: none;
      width: 24px;
    }
    .notice.collapsed .side-tab-text {
      display: flex;
    }
    /* Flytende over nettsiden: lyst panel trenger skygge for å skille seg fra hvite sider. */
    .notice .panel,
    .notice .side-tab {
      box-shadow: 0 0 0 1px rgba(23, 32, 38, 0.06), 0 8px 28px rgba(11, 25, 34, 0.18);
    }
    .panel {
      width: min(400px, calc(100vw - 70px));
      max-height: min(80vh, 760px);
      overflow: hidden auto;
      overscroll-behavior: contain;
      margin-left: 4px;
      transform: translateZ(0);
      transition: width 0.25s ease, opacity 0.25s ease, margin-left 0.25s ease, border-width 0.25s ease;
    }
    .notice.collapsed .panel {
      width: 0;
      opacity: 0;
      margin-left: 0;
      pointer-events: none;
    }
    .notice.no-transition .panel,
    .notice.no-transition .side-tab {
      transition: none;
    }
    .body {
      display: grid;
      align-content: start;
      gap: 10px;
      padding: 14px 14px 0 14px;
    }
    .header {
      align-items: center;
      display: grid;
      gap: 12px;
      grid-template-columns: 24px minmax(0, 1fr) auto;
      min-height: 32px;
    }
    .sum-input {
      font-family: inherit;
      font-size: 12px;
      height: 26px;
      padding: 0 6px;
      text-align: right;
      width: 68px;
    }
    .sum-input::placeholder {
      color: var(--cbn-subtle, #8a9a92);
      font-size: 11px;
    }
    .site-icon {
      background: #f7faf8;
      border-radius: 6px;
      height: 24px;
      object-fit: contain;
      padding: 3px;
      width: 24px;
    }
    .title--toggle { cursor: pointer; user-select: none; }
    .title--toggle:focus-visible { outline: 2px solid var(--cbn-accent); outline-offset: 2px; border-radius: 4px; }
    .offers-toggle-arrow { display: inline-block; font-size: 10px; margin-right: 5px; transition: transform 0.15s; vertical-align: 1px; }
    .offer-list.offers-collapsed .offer-link-wrapper:not(:first-child) { display: none; }
    .header:has(+ * .offers-collapsed) .offers-toggle-arrow, .panel:has(.offers-collapsed) .offers-toggle-arrow { transform: rotate(-90deg); }
    .title {
      font-size: 14px;
      font-weight: 700;
      line-height: 1.25;
      margin: 0;
      overflow-wrap: anywhere;
    }
    .offer-list {
      display: grid;
      min-width: 0;
      align-content: start;
      gap: 4px;
    }
    .offer-link-wrapper { min-width: 0; }
    .offer-link.offer-link--best {
      color: var(--cbn-accent, #3a7d55);
    }
    .offer-link {
      align-items: center;
      color: var(--cbn-text, #172026);
      display: grid;
      font-size: 14px;
      gap: 8px;
      grid-template-columns: minmax(0, 1fr) auto auto;
      padding: 5px 9px;
      text-decoration: none;
    }
    .offer-link .provider-badge {
      grid-column: 3;
    }
    .offer-link > .cbn-offer-details { grid-column: 2; }
    .offer-action {
      align-items: center;
      align-self: stretch;
      color: inherit;
      display: flex;
      gap: 8px;
      grid-column: 1;
      min-width: 0;
      text-decoration: none;
    }
    .offer-action .offer-label { flex: 1; }
    .provider-filter-link { color: inherit; text-decoration: none; }
    .provider-filter-link:focus-visible, .offer-action:focus-visible { outline: 2px solid #1f8f5f; outline-offset: 3px; }
    .provider-wrap {
      align-items: center;
      display: inline-flex;
      gap: 8px;
      grid-column: 3;
      justify-content: flex-end;
      min-width: 0;
    }
    .activation-badge {
      align-items: center;
      background: var(--cbn-highlight, #eaf7ef);
      border-radius: 4px;
      color: var(--cbn-accent, #166b47);
      display: inline-flex;
      flex-shrink: 0;
      height: 18px;
      justify-content: center;
      line-height: 1;
      width: 18px;
    }
    .activation-badge svg {
      flex-shrink: 0;
      height: 12px;
      width: 12px;
    }
    .offer-label {
      align-items: center;
      display: flex;
      flex-wrap: wrap;
      min-width: 0;
      font-size: 14px;
      font-weight: 700;
      gap: 6px;
      line-height: 1.2;
      overflow-wrap: anywhere;
    }
    @media (max-width: 520px) {
      .offer-link:has(.offer-campaign) { grid-template-columns: auto minmax(0, 1fr); row-gap: 4px; }
      .offer-link:has(.offer-campaign) .offer-action { grid-column: 1 / -1; }
      .offer-link:has(.offer-campaign) > .cbn-offer-details { grid-column: 1; grid-row: 2; }
      .offer-link:has(.offer-campaign) .provider-wrap { flex-wrap: wrap; grid-column: 2; grid-row: 2; }
    }
    .provider-badge {
      align-items: center;
      border-radius: 5px;
      display: inline-flex;
      font-size: 11px;
      font-weight: 800;
      line-height: 1;
      min-height: 20px;
      padding: 0 6px;
      white-space: nowrap;
    }
    .provider-remember {
      background: #111111;
      color: #ff9900;
    }
    .provider-klarna {
      background: #ffa8cd;
      color: #0b051d;
    }
    .provider-trumf {
      background: #07006b;
      color: #ffffff;
    }
    .provider-sas {
      background: #00005c;
      color: #ffffff;
    }
    .provider-tfbank {
      background: #e30613;
      color: #ffffff;
    }
    .provider-santander {
      background: #ffffff;
      color: #ec0000;
    }
    .provider-vestbo {
      background: #ffffff;
      color: #1dc1dd;
    }
    .provider-bbl {
      background: #1657e2;
      color: #ffffff;
    }
    .provider-elbilforeningen {
      background: #003a78;
      color: #ffffff;
    }
    .provider-ys {
      background: #006e26;
      color: #ffffff;
    }
    .provider-lofavor {
      background: #dc141a;
      color: #ffffff;
    }
    .provider-dnb {
      background: #14555a;
      color: #ffffff;
    }
    .provider-curve {
      background: #000000;
      color: #ffffff;
    }
    .provider-crypto {
      background: #002d74;
      color: #ffffff;
    }
    .provider-rabattkode {
      background: #e74c3c;
      color: #ffffff;
    }
    .provider-norskfamilie {
      background: #ff6600;
      color: #ffffff;
    }
    .provider-revolut {
      background: #0666eb;
      color: #ffffff;
    }
    .provider-norwegian {
      background: #d81939;
      color: #ffffff;
    }
    .provider-logbuy {
      background: #d81939;
      color: #ffffff;
    }
    .provider-obos {
      background: #003087;
      color: #ffffff;
    }
    .provider-bob {
      background: #ffffff;
      color: #5b2486;
    }
    .provider-vebl {
      background: #333c00;
      color: #ffffff;
    }
    .provider-usbl {
      background: #34413e;
      color: #ffffff;
    }
    .provider-bate {
      background: #ffffff;
      color: #ef1c24;
    }
    .provider-tobb {
      background: #00466b;
      color: #ffffff;
    }
    .provider-naf {
      background: #FFD100;
      color: #000000;
    }
    .provider-tekna {
      background: #ffffff;
      color: #00a3ad;
    }
    .provider-nito {
      background: #c8e6b8;
      color: #003b00;
    }
    .provider-prisjakt {
      background: #00a9ce;
      color: #ffffff;
    }
    .provider-pokepris {
      background: ${PROVIDER_COLORS.pokepris!.bg};
      color: ${PROVIDER_COLORS.pokepris!.fg};
    }
    .provider-tek { background: ${PROVIDER_COLORS.tek!.bg}; color: ${PROVIDER_COLORS.tek!.fg}; }
    .provider-forbrukerradet {
      background: ${PROVIDER_COLORS.forbrukerradet!.bg};
      color: ${PROVIDER_COLORS.forbrukerradet!.fg};
    }
    .provider-bytt {
      background: ${PROVIDER_COLORS.bytt!.bg};
      color: ${PROVIDER_COLORS.bytt!.fg};
    }
    .provider-godpris {
      background: #21003f;
      color: #ffffff;
    }
    .provider-prisradar {
      background: #ffffff;
      color: #0c4598;
    }
    .provider-sesum {
      background: #f3f4f6;
      color: #111827;
    }
    .provider-enhver {
      background: #ffffff;
      color: #162333;
    }
    .provider-etilbudsavis {
      background: #ffffff;
      color: #1f2937;
    }
    .provider-kassal {
      background: #c8103a;
      color: #ffffff;
    }
    .provider-finnreise {
      background: #06befb;
      color: #ffffff;
    }
    .provider-panflights {
      background: #ffffff;
      color: #0078f8;
    }
    .provider-momondo {
      background: #2e0b59;
      color: #ff7a18;
    }
    .provider-skyscanner {
      background: #05203c;
      color: #ffffff;
    }
    .provider-travellink {
      background: #006471;
      color: #ffffff;
    }
    .provider-google {
      background: #ffffff;
      color: #1a73e8;
    }
    .provider-kiwi {
      background: #00a58e;
      color: #ffffff;
    }
    .provider-tripcom {
      background: #2563eb;
      color: #ffffff;
    }
    .provider-isthereanydeal {
      background: #2d2f42;
      color: #ffffff;
    }
    .provider-gcdeals {
      background: #341083;
      color: #ffffff;
    }
    .provider-ggdeals {
      background: #111018;
      color: #ffffff;
    }
    .provider-allkeyshop {
      background: #070b12;
      color: #ffffff;
    }
    .provider-appstoreprice {
      background: #007aff;
      color: #ffffff;
    }
    .provider-psprices {
      background: #2b2927;
      color: #ffffff;
      font-variant-caps: normal;
      text-transform: none;
    }
    .provider-taxfree {
      background: #e3000f;
      color: #ffffff;
    }
    .provider-vinmonopolet {
      background: #dff4eb;
      color: #092f33;
    }
    .provider-region {
      background: #eaf7ef;
      color: #166b47;
    }
    .provider-sparebank1 {
      background: #005aa4;
      color: #ffffff;
    }
    .provider-studentkortet {
      background: #1B2838;
      color: #ffffff;
    }
    .provider-studenttorget {
      background: #009fe3;
      color: #ffffff;
    }
    .provider-nettbonus {
      background: #5b0f8c;
      color: #ffffff;
    }
    .provider-spenn {
      background: #E51454;
      color: #ffffff;
    }
    .provider-spareborsen {
      background: #C9A24A;
      color: #1A1A1A;
    }
    .provider-rabble {
      background: #2d2145;
      color: #f8a6a6;
    }
    .provider-dreams {
      background: #a389d8;
      color: #1a1a1a;
    }
    .provider-utdanningibergen {
      background: #ffffff;
      color: #000000;
    }
    .provider-unidays {
      background: #00b140;
      color: #ffffff;
    }
    .provider-cbn {
      background: #ffe4e6;
      color: #be123c;
    }
    .provider-unio {
      background: #ffffff;
      color: #6b5330;
    }
    .provider-coop {
      background: #003366;
      color: #ffffff;
    }
    .provider-elkjop {
      background: #ffffff;
      color: #1f1b5c;
    }
    .provider-akademikerne {
      background: #fff7f0;
      color: #113063;
    }
    .provider-huseierne {
      background: #ffffff;
      color: #0f1a18;
    }
    .provider-sas-amex {
      background: #00005c;
      color: #ffffff;
    }
    .provider-lunar {
      background: #2bb24c;
      color: #ffffff;
    }
    .copy-code-btn {
      align-items: center;
      cursor: pointer;
      display: inline-flex;
      flex-shrink: 0;
      padding: 4px;
      position: relative;
    }
    .vote-btn {
      align-items: center;
      cursor: pointer;
      display: inline-flex;
      gap: 3px;
      padding: 4px;
      font-size: 11px;
      line-height: 1;
      position: relative;
    }
    .vote-btn::after {
      background: var(--cbn-quokka-mascot) center / contain no-repeat;
      content: "";
      height: 32px;
      left: 50%;
      opacity: 0;
      pointer-events: none;
      position: absolute;
      top: -31px;
      transform: translate(-50%, 4px) scale(.92);
      transition: opacity .16s ease, transform .16s ease;
      width: 32px;
      z-index: 4;
    }
    @media (hover: hover) {
      .vote-btn:hover::after { opacity: 1; transform: translate(-50%, 0) scale(1); }
    }
    .vote-btn:focus-visible::after { opacity: 1; transform: translate(-50%, 0) scale(1); }
    .vote-btn.quokka-cheer::after { animation: quokka-vote .85s ease-out both; }
    @keyframes quokka-vote {
      0% { opacity: 0; transform: translate(-50%, 5px) scale(.9); }
      20%, 68% { opacity: 1; transform: translate(-50%, -2px) scale(1); }
      100% { opacity: 0; transform: translate(-50%, -8px) scale(.96); }
    }
    @media (prefers-reduced-motion: reduce) {
      .vote-btn::after { transition: none; }
      .vote-btn.quokka-cheer::after { animation: none; opacity: 1; transform: translate(-50%, 0); }
    }
    .vote-btn.voted {
      color: var(--cbn-accent, #1f8f5f);
    }
    .vote-btn.downvoted {
      color: #e05555;
    }
    .vote-count {
      font-size: 11px;
      font-weight: 600;
    }
    .add-code-btn {
      align-items: center;
      cursor: pointer;
      display: inline-flex;
      margin-left: auto;
      padding: 2px 4px;
      line-height: 1;
    }
    .add-code-form {
      align-items: center;
      display: flex;
      gap: 6px;
      padding: 2px 0;
    }
    .add-code-form-inner {
      align-items: center;
      display: flex;
      flex: 1;
      gap: 4px;
      min-width: 0;
      padding: 3px 6px;
    }
    .add-code-input {
      flex: 1;
      font-size: 12px;
      min-width: 0;
      padding: 4px 2px;
      font-family: inherit;
    }
    .add-reward-input {
      flex: 0 0 48px;
      padding-right: 6px;
    }
    .add-code-submit {
      align-items: center;
      cursor: pointer;
      display: inline-flex;
      padding: 4px;
      flex-shrink: 0;
    }
    .add-code-submit:disabled {
      cursor: default;
    }
    .add-code-cancel {
      align-items: center;
      cursor: pointer;
      display: inline-flex;
      flex-shrink: 0;
      font-size: 14px;
      height: 22px;
      justify-content: center;
      padding: 0;
      width: 22px;
    }
    .add-code-thanks {
      color: var(--cbn-accent, #1f8f5f);
      font-size: 11px;
      margin: 0;
      padding: 4px 0;
    }
    .delete-code-btn {
      align-items: center;
      cursor: pointer;
      display: inline-flex;
      padding: 2px 3px;
      flex-shrink: 0;
      font-size: 13px;
      line-height: 1;
    }
    .expired-section {
      margin-top: 4px;
      padding-top: 4px;
    }
    .expired-toggle {
      align-items: center;
      cursor: pointer;
      display: flex;
      font-size: 11px;
      gap: 4px;
      padding: 2px 0;
      width: 100%;
    }
    .expired-toggle-arrow {
      display: inline-block;
      font-size: 9px;
      transition: transform 0.15s;
    }
    .expired-section.collapsed .expired-toggle-arrow {
      transform: rotate(-90deg);
    }
    .expired-list {
      display: grid;
      gap: 4px;
      margin-top: 4px;
    }
    .expired-section.collapsed .expired-list {
      display: none;
    }
    .code-item.expired {
      opacity: 0.55;
    }
    .copy-code-tooltip {
      background: var(--cbn-tooltip, #1a1a2e);
      border-radius: 6px;
      color: #e0e0e0;
      font-size: 11px;
      font-weight: 400;
      line-height: 1.3;
      padding: 5px 8px;
      pointer-events: none;
      position: fixed;
      white-space: nowrap;
      z-index: 2147483647;
      display: none;
    }
    .copy-code-tooltip.visible {
      display: block;
    }
    .bonus-chips {
      display: flex;
      flex-direction: column;
      gap: 12px;
    }
    .chip-group {
      display: flex;
      flex-direction: column;
      gap: 4px;
    }
    .chip-group-label {
      color: var(--cbn-subtle, #8a9a92);
      font-size: 9px;
      font-weight: 700;
      letter-spacing: 0.03em;
      text-transform: uppercase;
    }
    .chip-group-items {
      display: flex;
      flex-direction: column;
      gap: 5px;
    }
    .bonus-chips-section {
      margin-top: -4px;
      padding: 6px 0 4px;
    }
    .bonus-chips-toggle {
      align-items: center;
      appearance: none;
      cursor: pointer;
      display: flex;
      font: inherit;
      font-size: 11px;
      gap: 4px;
      line-height: 1;
      margin-bottom: 5px;
      padding: 0;
    }
    .bonus-chips-toggle-arrow {
      display: inline-block;
      font-size: 10px;
      transition: transform 0.15s;
    }
    .bonus-toggle-quokka {
      align-items: center;
      display: inline-flex;
      height: 30px;
      margin-left: 3px;
      position: relative;
      width: 38px;
    }
    .bonus-toggle-quokka img { height: 31px; object-fit: contain; transform: scaleX(-1); width: 31px; }
    .bonus-toggle-berries { font-size: 10px; letter-spacing: -4px; position: absolute; right: -1px; top: -2px; transform: rotate(14deg); }
    .bonus-chips-section.collapsed .bonus-toggle-quokka { display: none; }
    .bonus-chips-section:not(.collapsed) .bonus-toggle-quokka img { animation: quokka-carry 1.2s ease-in-out infinite alternate; }
    .bonus-chips-section:not(.collapsed) .bonus-toggle-berries { animation: quokka-berries 1s ease-in-out infinite alternate; }
    .bonus-chips-section.collapsed .bonus-chips {
      display: none;
    }
    .bonus-chips-section.collapsed,
    .codes-section.collapsed,
    .price-match-section.collapsed {
      padding-bottom: 0;
    }
    .bonus-chips-section.collapsed .bonus-chips-toggle,
    .codes-section.collapsed .codes-toggle,
    .price-match-section.collapsed .price-match-toggle,
    .region-prices-section.collapsed .region-prices-toggle {
      margin-bottom: 0;
    }
    .bonus-chips-section.collapsed .bonus-chips-toggle-arrow {
      transform: rotate(-90deg);
    }
    .codes-section {
      margin-top: -4px;
      padding: 6px 0 4px;
    }
    .codes-toggle {
      align-items: center;
      appearance: none;
      cursor: pointer;
      display: flex;
      font: inherit;
      font-size: 11px;
      gap: 4px;
      line-height: 1;
      margin-bottom: 5px;
      padding: 0;
      width: 100%;
    }
    .codes-toggle-arrow {
      display: inline-block;
      font-size: 10px;
      transition: transform 0.15s;
    }
    .codes-section.collapsed .codes-list {
      display: none;
    }
    .codes-section.collapsed .expired-section {
      display: none !important;
    }
    .codes-section.collapsed .codes-toggle-arrow {
      transform: rotate(-90deg);
    }
    .price-match-section,
    .region-prices-section {
      display: grid;
      gap: 4px;
      margin-top: -4px;
      padding: 6px 0 4px;
    }
    .price-match-toggle,
    .region-prices-toggle {
      align-items: center;
      appearance: none;
      cursor: pointer;
      display: flex;
      font: inherit;
      font-size: 11px;
      gap: 4px;
      justify-content: flex-start;
      line-height: 1;
      margin-bottom: 1px;
      padding: 0;
      text-align: left;
      width: 100%;
    }
    .price-match-header {
      align-items: center;
      display: flex;
      flex-wrap: wrap;
      gap: 4px 6px;
      margin-bottom: 1px;
    }
    /* Etiketten krymper ikke; chipene brytes til egen linje på smale skjermer. */
    .price-match-header .price-match-toggle {
      flex: 1 0 100%;
      margin-bottom: 0;
      width: auto;
    }
    /* Chipene har egen linje under «Prismatch», så radene får full bredde. */
    .flight-filter-chips, .electricity-basis-chips {
      display: inline-flex;
      flex-basis: 100%;
      flex-shrink: 0;
      flex-wrap: wrap;
      gap: 4px;
      justify-content: flex-start;
    }
    .flight-filter-chips .flight-filter-chip, .electricity-basis-chips .price-match-info-chip {
      align-items: center;
      display: inline-flex;
      font-size: 11px;
      font-weight: 700;
      gap: 4px;
      line-height: 20px;
      padding: 0 6px;
    }
    .flight-filter-chips .flight-filter-chip svg {
      height: 13px;
      width: 13px;
    }
    .price-match-toggle-arrow,
    .region-prices-toggle-arrow {
      display: inline-block;
      font-size: 10px;
      transition: transform 0.15s;
    }
    .review-score { border-radius: 6px; color: #fff !important; font-variant-numeric: tabular-nums; font-weight: 800; justify-self: end; line-height: 22px; min-width: 30px; padding: 0 5px; text-align: center; }
    /* Only a title and the score: the score takes the badge column at the right edge. */
    .reviews-row { grid-template-columns: minmax(0, 1fr) auto auto; }
    .price-match-tooltip-row .reviews-row .review-score { grid-column: -2; }
    .reviews-row .reviews-count { color: var(--cbn-muted); font-size: 11px; font-weight: 600; white-space: nowrap; }
    .review-tooltip-option { grid-template-columns: minmax(0, 1fr) auto; }
    .review-tooltip-option .price-match-chip-line, .review-tooltip-quote { grid-column: 1 / -1; }
    .review-tooltip-score { font-size: 12px; line-height: 20px; }
    /* The source's own product page; plain text that underlines on hover. */
    .review-tooltip-option > a { color: inherit; text-decoration: none; }
    .review-tooltip-option > a:hover { text-decoration: underline; }
    .review-score--high { background: #00a33c; }
    .review-score--good { background: #00a33c; }
    .review-score--mixed { background: #d9a000; color: #1a1a1a !important; }
    .review-score--low { background: #e0352b; }
    .reviews-row .price-match-shop { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
    .reviews-title-row { align-items: center; display: flex; flex: 1 0 100%; gap: 6px; }
    .reviews-title-row .price-match-toggle { flex: 0 1 auto; width: auto; }
    .reviews-row--store { margin-top: 6px; }
    .reviews-footer { display: flex; justify-content: flex-end; }
    .reviews-section .reviews-footer .reviews-copy { align-items: center; color: var(--cbn-muted); display: inline-flex; font-size: 11px; font-weight: 600; gap: 5px; padding: 4px 6px; }
    .reviews-section.collapsed .reviews-footer { display: none; }
    .price-match-section.collapsed .price-match-card,
    .price-match-section.collapsed .electricity-error,
    .price-match-section.collapsed .cbn-tooltip-row {
      display: none;
    }
    .region-prices-section.collapsed .region-price-card,
    .region-prices-section.collapsed .cbn-tooltip-row {
      display: none;
    }
    .price-match-section.collapsed .price-match-toggle-arrow,
    .region-prices-section.collapsed .region-prices-toggle-arrow {
      transform: rotate(-90deg);
    }
    .price-match-card,
    .region-price-card {
      align-items: center;
      color: var(--cbn-text, #172026);
      display: grid;
      font-size: 12px;
      gap: 8px;
      grid-template-columns: minmax(0, 1fr) auto auto;
      padding: 6px 9px;
      text-decoration: none;
    }
    .electricity-error { color: var(--cbn-muted); font-size: 11px; margin: 0; }
    .electricity-comparison-tooltip { box-sizing: border-box; max-height: calc(100vh - 32px); max-width: calc(100vw - 16px); overflow-y: auto; }
    .electricity-tooltip-heading { font-size: 12px; font-weight: 700; margin: 0 0 5px; }
    .electricity-tooltip-basis { color: inherit; opacity: .82; font-size: 10px; line-height: 1.4; margin: 0 0 8px; }
    .comparison-tooltip-option { color: var(--cbn-text); display: grid; grid-template-columns: minmax(0, 1fr) auto; gap: 4px 6px; padding: 7px; margin: 4px 0; }
    .comparison-tooltip-option > :first-child { font-weight: 600; min-width: 0; }
    .comparison-tooltip-option > strong { color: var(--cbn-text); white-space: nowrap; }
    .comparison-tooltip-option--best > strong { color: var(--cbn-accent); }
    .comparison-tooltip-option > .price-match-chip-line { grid-column: 1 / -1; }
    .comparison-tooltip-option > .price-match-offer-image { grid-column: 1 / -1; max-width: 100%; max-height: 140px; object-fit: contain; border-radius: 6px; background: #fff; justify-self: start; }
    .comparison-tooltip-option .price-match-info-chip { max-width: 100%; white-space: normal; overflow-wrap: anywhere; }
    .electricity-tooltip-plan > .price-match-chip-line, .electricity-tooltip-terms { grid-column: 1 / -1; }
    .price-match-subheading { color: var(--cbn-muted); font-size: 11px; font-weight: 700; margin: 14px 0 4px; }
    .electricity-tooltip-terms { color: var(--cbn-muted); font-size: 10px; line-height: 1.4; }
    .price-match-card.price-match-card--with-duration {
      grid-template-columns: minmax(0, 1fr) auto auto auto;
    }
    .price-match-card--chips .price-match-side {
      align-items: flex-end;
      display: flex;
      flex-direction: column;
      gap: 3px;
      grid-column: -2;
    }
    .price-match-history {
      align-items: flex-end;
      color: var(--cbn-muted);
      display: flex;
      flex-direction: column;
      font-size: 10px;
      gap: 2px;
      grid-column: 2;
      line-height: 1.15;
      white-space: nowrap;
    }
    .price-match-card--chips .price-match-side--inline {
      align-items: center;
      flex-direction: row;
      gap: 8px;
    }
    .price-match-chip-line {
      align-items: center;
      display: flex;
      flex-wrap: wrap;
      gap: 4px;
      min-width: 0;
    }
    .price-match-leg-lines {
      display: flex;
      flex-direction: column;
      gap: 3px;
      min-width: 0;
    }
    /* Etiketten står i egen kolonne, så chips som brytes til ny linje holder innrykket. */
    .price-match-chip-line--leg {
      padding-left: 3.6em;
      position: relative;
    }
    .flight-tooltip-option > .price-match-chip-line--leg + .price-match-chip-line--leg { margin-top: 3px; }
    .price-match-leg-label {
      color: var(--cbn-muted);
      font-size: 10px;
      font-weight: 700;
      left: 0;
      line-height: 18px;
      position: absolute;
      top: 0;
    }
    .price-match-section .price-match-info-chip {
      display: inline-block;
      font-size: 10px;
      font-weight: 600;
      line-height: 18px;
      max-width: 100%;
      overflow: hidden;
      padding: 0 5px;
      text-overflow: ellipsis;
      white-space: nowrap;
    }
    .price-match-section .price-match-tooltip-row {
      align-items: center;
      column-gap: 8px;
      display: grid;
      grid-template-columns: minmax(0, 1fr) auto auto auto;
    }
    .price-match-section .price-match-tooltip-row--with-duration {
      grid-template-columns: minmax(0, 1fr) auto auto auto auto;
    }
    .price-match-tooltip-row > .price-match-card {
      grid-area: 1 / 1 / 2 / -1;
      grid-template-columns: subgrid;
    }
    .price-match-tooltip-row > .cbn-tooltip-trigger {
      grid-column: 3;
      grid-row: 1;
      z-index: 1;
    }
    .price-match-tooltip-row--with-duration > .cbn-tooltip-trigger {
      grid-column: 4;
    }
    .price-match-tooltip-row .provider-badge {
      grid-column: -2;
    }
    .region-price-card {
      grid-template-columns: minmax(0, 1fr) auto;
    }
    .region-price-card-with-action {
      grid-template-columns: minmax(0, 1fr) auto auto;
    }
    /* On a phone the source chip left the country name a few pixels;
       it moves under the price, beside the two-line country title. A
       container query would make the section the containing block of the
       fixed-position tooltips, so this follows the viewport instead. */
    @media (max-width: 520px) {
      .region-price-card-with-action {
        grid-template-columns: minmax(0, 1fr) auto;
        row-gap: 3px;
      }
      .region-price-card-with-action .region-price-title {
        grid-row: span 2;
      }
      .region-price-card-with-action .region-price-actions {
        grid-column: 2;
      }
    }
    .region-price-main {
      color: inherit;
      display: contents;
      text-decoration: none;
    }
    .region-price-action {
      justify-self: end;
      text-decoration: none;
      white-space: nowrap;
    }
    .region-price-actions {
      align-items: center;
      display: inline-flex;
      flex-wrap: wrap;
      gap: 5px;
      justify-content: flex-end;
      justify-self: end;
      min-width: 0;
    }
    .price-match-card.price-match-card--best .price-match-product,
    .price-match-card.price-match-card--best .price-match-price,
    .region-price-card.region-price-card--best .region-price-country,
    .region-price-card.region-price-card--best .region-price-nok {
      color: var(--cbn-accent, #3a7d55);
    }
    .price-match-title,
    .region-price-title {
      display: flex;
      flex-direction: column;
      gap: 2px;
      min-width: 0;
    }
    .price-match-product,
    .region-price-country {
      font-weight: 700;
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
    }
    .price-match-shop,
    .region-price-native {
      color: var(--cbn-muted, #5d6b71);
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
    }
    .price-match-price,
    .region-price-nok {
      color: var(--cbn-text, #172026);
      font-weight: 800;
      white-space: nowrap;
    }
    .price-match-duration {
      color: var(--cbn-muted, #5d6b71);
      font-size: 10px;
      font-weight: 600;
      justify-self: end;
      white-space: nowrap;
    }
    /* På mobil skjøv reisetiden ruten og kildechipen ut av raden; den står fortsatt i tooltipen. */
    @media (max-width: 520px) {
      .price-match-duration {
        display: none;
      }
      .price-match-card.price-match-card--with-duration {
        grid-template-columns: minmax(0, 1fr) auto auto;
      }
      .price-match-section .price-match-tooltip-row--with-duration {
        grid-template-columns: minmax(0, 1fr) auto auto auto;
      }
      .price-match-tooltip-row--with-duration > .cbn-tooltip-trigger {
        grid-column: 3;
      }
    }
    /* Felles .cbn-row setter background og lastes etter denne stilen, så regelen må være mer spesifikk. */
    .price-match-section .price-match-card.price-match-card--updating {
      animation: price-match-updating-sweep 1.8s linear var(--price-match-progress-delay, 0s) infinite;
      background-image: linear-gradient(90deg, transparent 0%, color-mix(in srgb, var(--cbn-accent, #22794f) 24%, transparent) 50%, transparent 100%);
      background-repeat: no-repeat;
      background-size: 45% 100%;
    }
    @keyframes price-match-updating-sweep {
      0% {
        background-position: -100% 0;
      }
      100% {
        background-position: 200% 0;
      }
    }
    /* «Reduser bevegelse» i systemet: ingen vandring, bare en rolig puls. */
    @keyframes price-match-updating-pulse {
      50% {
        background-color: color-mix(in srgb, var(--cbn-accent, #22794f) 16%, var(--cbn-soft, #f7faf8));
      }
    }
    @media (prefers-reduced-motion: reduce) {
      .price-match-section .price-match-card.price-match-card--updating {
        animation: price-match-updating-pulse 1.8s ease-in-out var(--price-match-progress-delay, 0s) infinite;
        background-image: none;
      }
    }
    .price-match-section .price-match-pending {
      cursor: default;
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 8px;
    }
    .price-match-pending-label {
      color: var(--cbn-muted);
      font-size: 12px;
    }
    .reviews-loading-title {
      align-items: center;
      cursor: default;
      display: inline-flex;
    }
    .price-match-section .price-match-searching {
      color: var(--cbn-muted);
      cursor: default;
      font-size: 12px;
    }
    .side-tab-spinner,
    .price-match-spinner {
      animation: cbn-search-spin 0.8s linear infinite;
      border: 2px solid color-mix(in srgb, var(--cbn-accent, #22794f) 25%, transparent);
      border-radius: 50%;
      border-top-color: var(--cbn-accent, #22794f);
      box-sizing: border-box;
      display: inline-block;
      flex: 0 0 auto;
      height: 11px;
      width: 11px;
    }
    .price-match-spinner {
      margin-left: 6px;
      vertical-align: -1px;
    }
    @keyframes cbn-search-spin {
      to {
        transform: rotate(360deg);
      }
    }
    @keyframes cbn-search-pulse {
      50% {
        opacity: 0.35;
      }
    }
    @media (prefers-reduced-motion: reduce) {
      .side-tab-spinner,
      .price-match-spinner {
        animation: cbn-search-pulse 1.8s ease-in-out infinite;
      }
    }
    .codes-list {
      display: flex;
      flex-direction: column;
      gap: 4px;
    }
    .code-item-row {
      align-items: center;
      display: flex;
      gap: 6px;
    }
    .code-item {
      align-items: center;
      display: flex;
      flex: 1;
      font-size: 12px;
      gap: 6px;
      min-width: 0;
      padding: 5px 9px;
    }
    .code-reward {
      /* Not "inherit": the code row's ancestor can carry the page's dark text
         colour, which made the rate unreadable in dark mode. */
      color: var(--cbn-text, #172026);
      text-decoration: none;
      font-weight: 700;
      white-space: nowrap;
    }
    .code-item-row--best .code-reward,
    .code-item-row--best .code-value {
      color: var(--cbn-accent, #3a7d55);
    }
    .code-value {
      color: var(--cbn-muted, #5d6b71);
      font-family: monospace;
      font-size: 11px;
      min-width: 0;
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
    }
    .code-copy-group {
      align-items: center;
      display: inline-flex;
      flex: 1 1 auto;
      gap: 4px;
      min-width: 0;
    }
    .code-source-badge {
      flex-shrink: 0;
      font-size: 11px;
      min-height: 22px;
      text-decoration: none;
    }
    .bonus-chip {
      align-items: center;
      color: var(--cbn-text, #172026);
      display: flex;
      justify-content: space-between;
      font-size: 11px;
      font-weight: 600;
      gap: 4px;
      line-height: 1;
      padding: 5px 10px;
      text-decoration: none;
      white-space: nowrap;
    }
    .bonus-chip--best {
      color: var(--cbn-accent, #3a7d55);
    }
    .bonus-chip-label {
      font-weight: 800;
    }
    .bonus-chip .provider-badge {
      font-size: 9px;
      min-height: 16px;
      padding: 0 5px;
    }
    .bonus-chip-tooltip {
      background: var(--cbn-tooltip, #1a1a2e);
      border-radius: 8px;
      color: #e0e0e0;
      font-size: 11px;
      font-weight: 400;
      line-height: 1.5;
      max-height: min(70vh, 560px);
      max-width: 320px;
      overflow: hidden;
      padding: 8px 10px;
      pointer-events: none;
      position: fixed;
      white-space: pre-line;
      width: max-content;
      z-index: 2147483647;
      display: none;
    }
    .bonus-chip-tooltip.visible {
      display: block;
    }
    .offer-link-wrapper {
      position: relative;
    }
    @keyframes quokka-carry { to { transform: scaleX(-1) translateY(-3px) rotate(4deg); } }
    @keyframes quokka-berries { to { transform: rotate(-10deg) translateY(-3px); } }
    .card-only-warn {
      color: var(--cbn-subtle, #b0bec5);
      cursor: help;
      font-size: 11px;
      line-height: 1;
      user-select: none;
    }
    .app-chip {
      display: inline-block;
      font-size: 9px;
      font-weight: 600;
      border-radius: 3px;
      padding: 0 3px;
      margin-right: 4px;
      vertical-align: middle;
      line-height: 14px;
      white-space: nowrap;
      cursor: help;
    }
    .offer-tooltip {
      background: var(--cbn-tooltip, #1a1a2e);
      box-sizing: border-box;
      border-radius: 8px;
      color: #e0e0e0;
      display: none;
      font-size: 11px;
      font-weight: 400;
      line-height: 1.5;
      max-height: calc(100vh - 32px);
      max-width: 320px;
      overflow-y: auto;
      padding: 8px 10px;
      pointer-events: auto;
      position: fixed;
      white-space: normal;
      width: max-content;
      z-index: 2147483647;
    }
    .offer-tooltip.price-match-tooltip {
      width: ${DETAILS_TOOLTIP_WIDTH}px;
      max-width: calc(100vw - 16px);
    }
    .offer-tooltip-section + .offer-tooltip-section {
      margin-top: 8px;
    }
    .offer-tooltip-section + .offer-tooltip-section:has(.offer-tooltip-list) {
      margin-top: 14px;
    }
    .offer-tooltip-title {
      display: block;
      font-weight: 700;
      margin-bottom: 5px;
    }
    .offer-tooltip-text {
      display: block;
      white-space: pre-line;
    }
    .offer-tooltip-list {
      display: grid;
      gap: 4px;
      list-style: disc;
      margin: 0;
      padding-left: 16px;
    }
    .offer-tooltip-list li {
      padding-left: 2px;
    }
    .offer-tooltip-more {
      color: #9aa7b0;
      font-style: italic;
    }
    .offer-tooltip.visible {
      display: block;
    }
    .support {
      padding: 6px 14px;
      display: flex;
      align-items: center;
      justify-content: space-between;
    }
    .support-ad-anchor { display: flex; align-items: center; gap: 6px; flex: 1; min-width: 0; }
    /* One line: a long ad is shortened rather than wrapped. */
    .support-ad-anchor > a { flex: 1; min-width: 0; overflow: hidden; text-align: center; text-overflow: ellipsis; white-space: nowrap; }
    .support a {
      color: var(--cbn-subtle, #8a9a92);
      font-size: 11px;
      line-height: 1.35;
      text-decoration: none;
    }
    .support a:hover {
      color: var(--cbn-muted, #4f5f66);
      text-decoration: underline;
    }
    .support-logo {
      width: 16px;
      height: 16px;
      border-radius: 3px;
      flex-shrink: 0;
      opacity: 0.7;
    }
    .support-logo:hover {
      opacity: 1;
    }
    .conflict-warning {
      color: #d4830a;
      cursor: help;
      display: inline-flex;
      align-items: center;
      flex-shrink: 0;
      margin-left: 4px;
      vertical-align: middle;
    }
    .status-tooltip {
      background: var(--cbn-tooltip, #1a1a2e);
      border-radius: 8px;
      color: #e0e0e0;
      display: none;
      font-size: 11px;
      font-weight: 400;
      line-height: 1.5;
      max-width: 280px;
      padding: 8px 10px;
      pointer-events: none;
      position: fixed;
      white-space: pre-line;
      width: max-content;
      z-index: 2147483647;
    }
    .status-tooltip.visible {
      display: block;
    }
  `;
  style.textContent += buildRuntimeProviderCss();
  const mainOffers = prioritizeOffersForPage(offers.filter((o) => o.provider !== "curve" && o.provider !== "rabattkode" && (o.provider !== "dnb" || !o.discountCode) && o.provider !== "tfbank"), window.location.href);
  const activeOfferKey = getLastActivatedOfferKey(mainOffers, activatedOffers);
  const priceMatch = priceMatches[0];
  const bestRegionPrice = regionPrices?.prices[0];
  const curveOffer = offers.find((o) => o.provider === "curve");
  const CARD_ONLY_PROVIDERS = new Set(["sparebank1", "remember", "tfbank", "santander"]);
  const APP_ONLY_PROVIDERS = new Set(["klarna", "spenn", "dreams"]);
  const CRYPTO_SUBSCRIPTIONS: Record<string, string> = {
    "spotify.com": "Spotify",
    "netflix.com": "Netflix",
    "truthsocial.com": "Truth+",
  };
  const currentHost = window.location.hostname.replace(/^www\./, "").toLowerCase();
  const cryptoSubEntry = Object.entries(CRYPTO_SUBSCRIPTIONS).find(([d]) => currentHost === d || currentHost.endsWith(`.${d}`));
  const cryptoSub = cryptoSubEntry?.[1];
  const codeOffers = offers.filter((o) => o.provider === "rabattkode" || (o.discountCode !== undefined && o.discountCode.length > 0));
  const offer = mainOffers[0];
  const searchingPriceMatch = productPriceMatchStatus === "searching" && !isAutomaticComparisonSupported();
  const noPriceMatchFound = productPriceMatchStatus === "none" && priceMatch === undefined && !isAutomaticComparisonSupported();
  if (offer === undefined && codeOffers.length === 0 && priceMatch === undefined && bestRegionPrice === undefined && !isAutomaticComparisonSupported() && !searchingPriceMatch) {
    return;
  }
  const primaryOffer = offer ?? codeOffers[0];
  if (primaryOffer === undefined && priceMatch === undefined && bestRegionPrice === undefined && !isAutomaticComparisonSupported() && !searchingPriceMatch) {
    return;
  }
  // Uten annet innhold vises søket bare som en liten fane, så vanlige produktsider ikke dekkes til
  // av et panel som kanskje ikke finner noe. Dette lagres ikke som brukerens valg.
  const onlySearching = searchingPriceMatch && priceMatch === undefined && primaryOffer === undefined && bestRegionPrice === undefined;
  const tooltipControls = createTooltipController(shadowRoot);
  const notice = document.createElement("section");
  notice.className = "notice";
  const bestReward = offer !== undefined ? parseRewardValue(offer) : undefined;
  const hasFantasticOffer = offer !== undefined && (
    (bestReward?.kind === "percentage" && bestReward.amount >= 10) ||
    (readRewardSortValueNok(offer) ?? 0) >= 250
  );
  if (hasFantasticOffer) notice.classList.add("has-fantastic-offer");
  const sideTabProvider = offer?.provider ?? (primaryOffer !== undefined ? getCodeSourceProvider(primaryOffer) : undefined) ?? (priceMatch !== undefined ? getPriceMatchProviderClass(priceMatch) : electricityComparison.isSupported() ? "forbrukerradet" : mobileComparison.isSupported() ? "tek" : "region");
  // Side tab (collapse/expand control on the left edge)
  const sideTab = document.createElement("button");
  sideTab.className = `cbn-button side-tab side-tab-${sideTabProvider}`;
  sideTab.type = "button";
  sideTab.setAttribute("aria-label", "Collapse cashback offers");
  const sideTabMascot = document.createElement("img");
  sideTabMascot.className = "side-tab-mascot";
  sideTabMascot.src = BRAND_QUOKKA_DATA_URL;
  sideTabMascot.alt = "";
  sideTabMascot.setAttribute("aria-hidden", "true");
  const sideTabArrow = document.createElement("span");
  sideTabArrow.className = "side-tab-arrow";
  sideTabArrow.textContent = "\u2039"; // ‹
  const sideTabText = document.createElement("span");
  sideTabText.className = "side-tab-text";
  if (offer !== undefined) {
    const rewardSpan = document.createElement("span");
    rewardSpan.className = "side-tab-reward";
    rewardSpan.textContent = formatCompactRewardLabel(offer) ?? formatRewardLabel(offer.reward, offer.provider);
    const chipSpan = document.createElement("span");
    chipSpan.className = `cbn-chip side-tab-chip provider-${offer.provider}`;
    chipSpan.textContent = formatProviderName(offer.provider);
    sideTabText.append(rewardSpan, chipSpan);
  } else if (primaryOffer !== undefined) {
    const rewardSpan = document.createElement("span");
    rewardSpan.className = "side-tab-reward";
    rewardSpan.textContent = formatCompactRewardLabel(primaryOffer) ?? primaryOffer.reward;
    sideTabText.append(rewardSpan);
    const codeProvider = getCodeSourceProvider(primaryOffer);
    if (codeProvider !== undefined) {
      const chipSpan = document.createElement("span");
      chipSpan.className = `cbn-chip side-tab-chip provider-${codeProvider}`;
      chipSpan.textContent = formatProviderName(codeProvider);
      sideTabText.append(chipSpan);
    }
  } else if (isAutomaticComparisonSupported()) {
    const chipSpan = document.createElement("span");
    const provider = electricityComparison.isSupported() ? "forbrukerradet" : "tek";
    chipSpan.className = `cbn-chip side-tab-chip provider-${provider}`;
    chipSpan.textContent = PROVIDER_NAMES[provider]!;
    sideTabText.append(provider === "tek" ? "Mobil" : "Strøm", chipSpan);
  } else if (priceMatch !== undefined) {
    const rewardSpan = document.createElement("span");
    rewardSpan.className = "side-tab-reward";
    rewardSpan.textContent = priceMatch.price;
    const chipSpan = document.createElement("span");
    chipSpan.className = `cbn-chip side-tab-chip provider-${getPriceMatchProviderClass(priceMatch)}`;
    chipSpan.textContent = getPriceMatchSourceName(priceMatch);
    sideTabText.append(rewardSpan, chipSpan);
  } else if (bestRegionPrice !== undefined) {
    const rewardSpan = document.createElement("span");
    rewardSpan.className = "side-tab-reward";
    rewardSpan.textContent = bestRegionPrice.formattedNok;
    const chipSpan = document.createElement("span");
    chipSpan.className = "cbn-chip side-tab-chip provider-region";
    chipSpan.textContent = `${bestRegionPrice.flag} Region`;
    sideTabText.append(rewardSpan, chipSpan);
  } else if (searchingPriceMatch) {
    const rewardSpan = document.createElement("span");
    rewardSpan.className = "side-tab-reward";
    rewardSpan.textContent = "Prismatch";
    sideTabText.append(rewardSpan);
  }
  if (searchingPriceMatch) {
    // Også lukket skal fanen vise at prisene fortsatt sjekkes.
    sideTabText.append(buildSearchSpinner("side-tab-spinner"));
    sideTab.classList.add("side-tab--searching");
    sideTab.title = "Sjekker priser i andre butikker…";
  }
  sideTab.append(sideTabMascot, sideTabArrow, sideTabText);
  sideTab.addEventListener("click", () => {
    const isCollapsed = notice.classList.contains("collapsed");
    setCollapsed(notice, sideTab, sideTabArrow, !isCollapsed);
  });
  // Main panel
  const panel = document.createElement("div");
  panel.className = "cbn-card panel";
  const body = document.createElement("div");
  body.className = "body";
  const header = document.createElement("div");
  header.className = "header";
  const siteIcon = createSiteIcon();
  const title = document.createElement("p");
  title.className = "title";
  title.textContent = offer !== undefined
    ? `${formatOfferTitlePrefix(offer)} hos ${offer.merchantName}`
      : primaryOffer !== undefined
        ? `Rabattkode hos ${primaryOffer.merchantName}`
      : electricityComparison.isSupported() ? `Prismatch hos ${getElectricitySupplier(location.href)!.name}` : mobileComparison.isSupported() ? `Prismatch hos ${getMobileSupplier(location.href)!.name}` : priceMatch !== undefined
        ? `Prismatch hos ${priceMatch.shopName}`
        : "Regionpriser";
  header.append(siteIcon, title);
  const sumInput = document.createElement("input");
  sumInput.className = "cbn-field sum-input";
  sumInput.type = "text";
  sumInput.inputMode = "decimal";
  sumInput.placeholder = "Sum";
  sumInput.addEventListener("keydown", (e) => {
    if (e.key.length === 1 && !/[0-9.,]/.test(e.key) && !e.ctrlKey && !e.metaKey) e.preventDefault();
  });
  if (!isAutomaticComparisonSupported() || mainOffers.length > 0) header.append(sumInput);
  const rewardLabels: { element: HTMLSpanElement; offer: CashbackOffer }[] = [];
  const tooltipElements: { element: HTMLDivElement; offer: CashbackOffer; extraParts: string[] }[] = [];
  const offerList = document.createElement("div");
  offerList.className = "offer-list";
  // The cashback list folds to its best offer, like the other sections (remembered).
  if (mainOffers.length > 1) {
    const arrow = document.createElement("span");
    arrow.className = "offers-toggle-arrow";
    arrow.textContent = "\u25BC";
    title.prepend(arrow);
    title.classList.add("title--toggle");
    title.setAttribute("role", "button");
    title.tabIndex = 0;
    const setCollapsed = (collapsed: boolean) => {
      offerList.classList.toggle("offers-collapsed", collapsed);
      title.setAttribute("aria-expanded", String(!collapsed));
    };
    const toggleOffers = () => {
      const collapsed = !offerList.classList.contains("offers-collapsed");
      setCollapsed(collapsed);
      chrome.storage.local.set({ [OFFERS_COLLAPSED_KEY]: collapsed });
    };
    title.addEventListener("click", toggleOffers);
    title.addEventListener("keydown", (event) => { if (event.key === "Enter" || event.key === " ") { event.preventDefault(); toggleOffers(); } });
    setCollapsed(false);
    try {
      chrome.storage.local.get(OFFERS_COLLAPSED_KEY, (stored) => { if (stored?.[OFFERS_COLLAPSED_KEY] === true) setCollapsed(true); });
    } catch { /* storage unavailable: stay open */ }
  }
  for (const [offerIdx, currentOffer] of mainOffers.entries()) {
    const wrapper = document.createElement("div");
    wrapper.className = "offer-link-wrapper";
    const offerRow = document.createElement("div");
    const offerLink = document.createElement("a");
    const isBestOffer = offerIdx === 0;
    offerRow.className = isBestOffer ? "cbn-row offer-link offer-link--best" : "cbn-row offer-link";
    offerLink.className = "offer-action";
    offerLink.href = getOfferLinkUrl(currentOffer);
    offerLink.target = "_blank";
    offerLink.rel = currentOffer.provider === "cbn" ? "sponsored noopener noreferrer" : "noreferrer";
    const offerLabel = document.createElement("span");
    offerLabel.className = "offer-label";
    const offerReward = document.createElement("span");
    offerReward.textContent = formatCompactRewardLabel(currentOffer) ??
      formatRewardLabel(currentOffer.reward, currentOffer.provider);
    rewardLabels.push({ element: offerReward, offer: currentOffer });
    const providerWrap = createProviderBadgeWithActivation(currentOffer, activeOfferKey, shadowRoot);
    if (shouldMarkOfferClick(currentOffer)) {
      const onActivationClick = (): void => {
        showOfferActivated(currentOffer, providerWrap, shadowRoot);
        void markOfferActivated(currentOffer.provider, currentOffer.activationUrl);
      };
      offerLink.addEventListener("click", onActivationClick);
      providerWrap.querySelector("a")?.addEventListener("click", onActivationClick);
    }
    if (shouldShowAffiliateDisclosure(currentOffer)) {
      addAffiliateDisclosure(providerWrap, currentOffer);
    }
    offerLabel.append(offerReward);
    const campaignLabel = getOfferCampaignLabel(currentOffer);
    if (campaignLabel !== undefined) {
      const campaign = document.createElement("span");
      campaign.className = "offer-campaign";
      campaign.style.cssText = "font-size:12px;font-weight:500;";
      campaign.textContent = campaignLabel;
      offerLabel.append(campaign);
      offerLink.setAttribute("aria-label", `Åpne ${campaignLabel} hos Uno Score – annonselenke`);
    }
    if (CARD_ONLY_PROVIDERS.has(currentOffer.provider)) {
      const warnIcon = document.createElement("span");
      warnIcon.className = "card-only-warn";
      warnIcon.textContent = "⚠";
      offerLink.append(offerLabel, warnIcon);
    } else if (usesSpennExtensionHere(currentOffer)) {
      const extensionChip = document.createElement("span");
      extensionChip.className = "cbn-chip cbn-chip--muted app-chip";
      extensionChip.textContent = "Utvidelse";
      offerLink.append(offerLabel, extensionChip);
      bindSpennExtensionClick(offerLink, extensionChip, isOfferActivated(currentOffer, activeOfferKey));
    } else if (APP_ONLY_PROVIDERS.has(currentOffer.provider)) {
      const appChip = document.createElement("span");
      appChip.className = "cbn-chip cbn-chip--muted app-chip";
      appChip.textContent = "App";
      offerLink.append(offerLabel, appChip);
    } else {
      offerLink.append(offerLabel);
    }
    const welcome = PROVIDER_WELCOME_BONUSES[currentOffer.provider];
    if (welcome !== undefined) {
      const welcomeChip = document.createElement("span");
      welcomeChip.className = "cbn-chip cbn-chip--highlight";
      welcomeChip.textContent = welcome.label;
      offerLink.append(welcomeChip);
    }
    offerRow.append(offerLink, providerWrap);
    wrapper.append(offerRow);
    offerList.append(wrapper);
  }
  sumInput.addEventListener("input", () => {
    const raw = sumInput.value.replace(/[^0-9.,]/g, "").replace(",", ".");
    const amount = raw.length > 0 ? Number.parseFloat(raw) : 0;
    for (const el of shadowRoot.querySelectorAll<HTMLElement>(".code-reward[data-pct]")) {
      const pct = parseFloat(el.dataset.pct ?? "0");
      if (!el.dataset.origReward) el.dataset.origReward = el.textContent ?? "";
      const orig = el.dataset.origReward;
      if (pct > 0 && amount > 0) {
        el.textContent = `${Math.round(amount * pct / 100)} kr`;
      } else {
        el.textContent = orig;
      }
    }
    for (const { element, offer } of rewardLabels) {
      if (amount > 0) {
        const result = calculateCashback(offer, amount);
        element.textContent = result !== ""
          ? result
          : formatCompactRewardLabel(offer) ?? formatRewardLabel(offer.reward, offer.provider);
      } else {
        element.textContent = formatCompactRewardLabel(offer) ??
          formatRewardLabel(offer.reward, offer.provider);
      }
    }
    for (const { element, offer, extraParts } of tooltipElements) {
      const fullReward = formatRewardLabel(offer.reward, offer.provider);
      const compact = formatCompactRewardLabel(offer);
      const showRewardInTooltip = compact !== undefined && fullReward !== compact && !fullReward.startsWith(compact);
      const breakdown = amount > 0 ? formatBreakdownWithAmounts(offer.terms, amount) : offer.terms;
      const parts: string[] = [];
      if (breakdown) parts.push(breakdown);
      parts.push(...extraParts);
      setTooltipContent(element, parts);
    }
    for (const { element, pct, minPct, maxPct, ebPer100kr, approx, defaultText } of bonusChipLabels) {
      if (amount > 0 && minPct != null && maxPct != null) {
        element.textContent = `+${formatKr(amount * minPct / 100)}-${formatKr(amount * maxPct / 100)} kr`;
      } else if (amount > 0) {
        const kr = formatKr(amount * pct / 100);
        if (ebPer100kr != null) {
          const eb = Math.round(amount * ebPer100kr / 100);
          element.textContent = `+~${kr} kr (~${eb} EB)`;
        } else {
          element.textContent = `+${approx ? "~" : ""}${kr} kr`;
        }
      } else {
        element.textContent = defaultText;
      }
    }
    chipsToggleText.textContent = "Ekstra cashback";
  });
  const bonusChipLabels: { element: HTMLSpanElement; pct: number; minPct?: number; maxPct?: number; ebPer100kr?: number; approx: boolean; defaultText: string }[] = [];
  const bonusChips = document.createElement("div");
  bonusChips.className = "bonus-chips";
  // --- Free chips group (left) ---
  const freeGroup = document.createElement("div");
  freeGroup.className = "chip-group";
  const freeLabel = document.createElement("span");
  freeLabel.className = "chip-group-label";
  freeLabel.textContent = "Gratis";
  const freeItems = document.createElement("div");
  freeItems.className = "chip-group-items";
  freeGroup.append(freeLabel, freeItems);
  function createBonusChip(card: typeof FREE_CARDS[number], overrideUrl?: string): { chip: HTMLAnchorElement; label: HTMLSpanElement } {
    const chip = document.createElement("a");
    chip.className = "cbn-row bonus-chip";
    chip.href = overrideUrl ?? card.url;
    chip.target = "_blank";
    chip.rel = "noreferrer";
    const label = document.createElement("span");
    label.className = "bonus-chip-label";
    const ebInfo = card.ebPer100kr ? ` (~${card.ebPer100kr} EB/100kr)` : "";
    const pctStr = (card.minPct != null && card.maxPct != null)
      ? `${(card.minPct * 100).toFixed(2).replace(/\.?0+$/, "").replace(".", ",")}-${(card.maxPct * 100).toFixed(2).replace(/\.?0+$/, "").replace(".", ",")}`
      : (card.pct * 100).toFixed(2).replace(/\.?0+$/, "").replace(".", ",");
    label.textContent = `+${card.approx ? "~" : ""}${pctStr} %${ebInfo}`;
    const badge = document.createElement("span");
    badge.className = `cbn-chip provider-badge provider-${card.badge}`;
    badge.textContent = card.label;
    if (card.ad) {
      chip.rel = "sponsored noopener noreferrer";
      const wrapper = document.createElement("span");
      wrapper.style.cssText = "display:inline-flex;align-items:center;gap:4px;";
      const party = document.createElement("span");
      party.textContent = "🥳";
      party.setAttribute("aria-hidden", "true");
      wrapper.append(party, makeAdChip(), badge);
      chip.append(label, wrapper);
    } else {
      chip.append(label, badge);
    }
    return { chip, label };
  }
  const firstOfferIsCardOnly = mainOffers.length > 0 && CARD_ONLY_PROVIDERS.has(mainOffers[0]!.provider);
  for (const card of getFreeCards(runtimeCardOffers)) {
    const { chip, label } = createBonusChip(card);
    if (card === FREE_CARDS[0] && !firstOfferIsCardOnly) chip.classList.add("bonus-chip--best");
    if (!card.conditional) bonusChipLabels.push({ element: label, pct: card.pct * 100, ...(card.minPct != null ? { minPct: card.minPct * 100 } : {}), ...(card.maxPct != null ? { maxPct: card.maxPct * 100 } : {}), ...(card.ebPer100kr !== undefined ? { ebPer100kr: card.ebPer100kr } : {}), approx: card.approx, defaultText: label.textContent ?? "" });
    freeItems.append(chip);
    addChipTooltip(chip, card.tip, shadowRoot, tooltipControls);
  }
  bonusChips.append(freeGroup);
  // --- Premium chips group (right) ---
  const premiumGroup = document.createElement("div");
  premiumGroup.className = "chip-group";
  const premiumLabel = document.createElement("span");
  premiumLabel.className = "chip-group-label";
  premiumLabel.textContent = "Premium";
  const premiumItems = document.createElement("div");
  premiumItems.className = "chip-group-items";
  premiumGroup.append(premiumLabel, premiumItems);
  const currentHostname = window.location.hostname.replace(/^www\./, "").toLowerCase();
  const revolutSub = REVOLUT_SUBSCRIPTIONS[currentHostname];
  if (revolutSub !== undefined) {
    const revolutChip = document.createElement("a");
    revolutChip.className = "cbn-row bonus-chip";
    revolutChip.href = "https://revolut.com/referrals?r=FELPJK";
    revolutChip.target = "_blank";
    revolutChip.rel = "noreferrer";
    const revolutLabel = document.createElement("span");
    revolutLabel.className = "bonus-chip-label";
    revolutLabel.textContent = "Inkludert";
    const revolutBadge = document.createElement("span");
    revolutBadge.className = "cbn-chip provider-badge provider-revolut";
    revolutBadge.textContent = "Revolut";
    revolutChip.append(revolutLabel, revolutBadge);
    premiumItems.append(revolutChip);
    addChipTooltip(revolutChip, `${revolutSub}\nInkludert i Premium (95 kr/mnd), Metal (170 kr/mnd) eller Ultra (700 kr/mnd)`, shadowRoot, tooltipControls);
  }
  for (const card of PREMIUM_CARDS) {
    if (card.label === "Crypto" && cryptoSub !== undefined) continue;
    const { chip, label } = createBonusChip(card, card.label === "Curve" ? curveOffer?.activationUrl : undefined);
    if (card.label === "Crypto" || card.label === "Curve") {
      const badge = chip.querySelector(".provider-badge")!;
      const wrapper = document.createElement("span");
      wrapper.style.cssText = "display:inline-flex;align-items:center;gap:4px;";
      badge.replaceWith(wrapper);
      wrapper.append(makeAdChip(), badge);
    }
    bonusChipLabels.push({ element: label, pct: card.pct * 100, ...(card.minPct != null ? { minPct: card.minPct * 100 } : {}), ...(card.maxPct != null ? { maxPct: card.maxPct * 100 } : {}), approx: card.approx, defaultText: label.textContent ?? "" });
    premiumItems.append(chip);
    addChipTooltip(chip, card.tip, shadowRoot, tooltipControls);
  }
  bonusChips.append(premiumGroup);
  // --- Selected retailers group ---
  const selectedGroup = document.createElement("div");
  selectedGroup.className = "chip-group";
  const selectedLabel = document.createElement("span");
  selectedLabel.className = "chip-group-label";
  selectedLabel.textContent = "Premium for enkelte butikker";
  const selectedItems = document.createElement("div");
  selectedItems.className = "chip-group-items";
  selectedGroup.append(selectedLabel, selectedItems);
  let hasSelectedItems = false;
  if (cryptoSub !== undefined) {
    const cryptoChip = document.createElement("a");
    cryptoChip.className = "cbn-row bonus-chip";
    cryptoChip.href = "https://crypto.com/app/ns3fma5hou";
    cryptoChip.target = "_blank";
    cryptoChip.rel = "noreferrer";
    const cryptoChipLabel = document.createElement("span");
    cryptoChipLabel.className = "bonus-chip-label";
    cryptoChipLabel.textContent = "3-6 mnd gratis";
    const cryptoBadge = document.createElement("span");
    cryptoBadge.className = "cbn-chip provider-badge provider-crypto";
    cryptoBadge.textContent = "Crypto";
    cryptoChip.append(cryptoChipLabel, cryptoBadge);
    const cryptoAdWrapper = document.createElement("span");
    cryptoAdWrapper.style.cssText = "display:inline-flex;align-items:center;gap:4px;";
    cryptoBadge.replaceWith(cryptoAdWrapper);
    cryptoAdWrapper.append(makeAdChip(), cryptoBadge);
    selectedItems.append(cryptoChip);
    addChipTooltip(cryptoChip, `Crypto.com Visa-kort.\nJade/Obsidian: 6 mnd gratis ${cryptoSub}\nPlatin: 3 mnd gratis ${cryptoSub}`, shadowRoot, tooltipControls);
    hasSelectedItems = true;
  }
  if (hasSelectedItems) bonusChips.append(selectedGroup);
  // Collapsible chips section
  const chipsSection = document.createElement("div");
  chipsSection.className = "bonus-chips-section";
  if (initialChipsCollapsed) {
    chipsSection.classList.add("collapsed");
  }
  const chipsToggle = document.createElement("button");
  chipsToggle.className = "cbn-button cbn-button--quiet bonus-chips-toggle";
  chipsToggle.type = "button";
  const chipsToggleArrow = document.createElement("span");
  chipsToggleArrow.className = "bonus-chips-toggle-arrow";
  chipsToggleArrow.textContent = "\u25BC";
  const chipsToggleText = document.createElement("span");
  chipsToggleText.textContent = "Ekstra cashback";
  const bonusQuokka = document.createElement("span");
  bonusQuokka.className = "bonus-toggle-quokka";
  bonusQuokka.setAttribute("aria-hidden", "true");
  const bonusQuokkaImage = document.createElement("img");
  bonusQuokkaImage.src = BRAND_QUOKKA_DATA_URL;
  bonusQuokkaImage.alt = "";
  const bonusBerries = document.createElement("span");
  bonusBerries.className = "bonus-toggle-berries";
  bonusBerries.textContent = "🫐🫐🫐";
  bonusQuokka.append(bonusQuokkaImage, bonusBerries);
  chipsToggle.append(chipsToggleArrow, chipsToggleText, bonusQuokka);
  chipsToggle.addEventListener("click", () => {
    const isCollapsed = chipsSection.classList.toggle("collapsed");
    chrome.storage.local.set({ [CHIPS_COLLAPSED_KEY]: isCollapsed });
  });
  chipsSection.append(chipsToggle, bonusChips);
  // --- Rabattkoder section ---
  const codesSection = document.createElement("div");
  codesSection.className = "codes-section";
  if (initialCodesCollapsed && codeOffers.length > 0) {
    codesSection.classList.add("collapsed");
  }

  // Header row: "▼ Rabattkoder (N)" + "+" button
  const codesToggle = document.createElement("button");
  codesToggle.className = "cbn-button cbn-button--quiet codes-toggle";
  codesToggle.type = "button";
  const codesToggleArrow = document.createElement("span");
  codesToggleArrow.className = "codes-toggle-arrow";
  codesToggleArrow.textContent = "\u25BC";
  const codesToggleText = document.createElement("span");
  codesToggleText.textContent = "Rabattkoder";
  const addCodeBtn = document.createElement("button");
  addCodeBtn.className = "cbn-button cbn-button--quiet add-code-btn";
  addCodeBtn.type = "button";
  addCodeBtn.innerHTML = `<svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>`;
  const addCodeTooltip = document.createElement("div");
  addCodeTooltip.className = "copy-code-tooltip";
  addCodeTooltip.textContent = "Legg til rabattkode";
  shadowRoot.append(addCodeTooltip);
  addCodeBtn.addEventListener("mouseenter", () => {
    const rect = addCodeBtn.getBoundingClientRect();
    addCodeTooltip.style.left = `${rect.left + rect.width / 2}px`;
    addCodeTooltip.style.top = `${rect.top - 30}px`;
    addCodeTooltip.style.transform = "translateX(-50%)";
    shadowRoot.append(addCodeTooltip); // re-append to ensure paint order on top
    addCodeTooltip.classList.add("visible");
  });
  addCodeBtn.addEventListener("mouseleave", () => { addCodeTooltip.classList.remove("visible"); });
  codesToggle.append(codesToggleArrow, codesToggleText, addCodeBtn);
  codesToggle.addEventListener("click", (e) => {
    if (addCodeBtn.contains(e.target as Node)) return;
    const isCollapsed = codesSection.classList.toggle("collapsed");
    chrome.storage.local.set({ [CODES_COLLAPSED_KEY]: isCollapsed });
    if (!isCollapsed) loadDbCodes();
  });

  const codesList = document.createElement("div");
  codesList.className = "codes-list";

  // Inline add-code form (hidden by default, appears at top of list)
  const addCodeForm = document.createElement("div");
  addCodeForm.className = "add-code-form";
  addCodeForm.style.display = "none";
  const addRewardInput = document.createElement("input");
  addRewardInput.className = "cbn-field add-code-input add-reward-input";
  addRewardInput.type = "number";
  addRewardInput.placeholder = "%";
  addRewardInput.min = "0";
  addRewardInput.max = "100";
  const addCodeInput = document.createElement("input");
  addCodeInput.className = "cbn-field add-code-input";
  addCodeInput.type = "text";
  addCodeInput.placeholder = "Kode";
  addCodeInput.maxLength = 30;
  const addCodeSubmit = document.createElement("button");
  addCodeSubmit.className = "cbn-button cbn-button--quiet add-code-submit";
  addCodeSubmit.type = "button";
  addCodeSubmit.innerHTML = `<svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg>`;
  addCodeSubmit.disabled = true;
  const addCodeCancel = document.createElement("button");
  addCodeCancel.className = "cbn-button cbn-button--quiet add-code-cancel";
  addCodeCancel.type = "button";
  addCodeCancel.textContent = "\u2715";
  const addCodeFormInner = document.createElement("div");
  addCodeFormInner.className = "cbn-field-group add-code-form-inner";
  addCodeFormInner.append(addRewardInput, addCodeInput, addCodeSubmit, addCodeCancel);
  addCodeForm.append(addCodeFormInner);
  const updateSubmitState = (): void => {
    addCodeSubmit.disabled = addCodeInput.value.trim().length === 0 || addRewardInput.value.trim().length === 0;
  };
  addCodeInput.addEventListener("input", updateSubmitState);
  addRewardInput.addEventListener("input", () => {
    // Strip anything that isn't a digit or decimal separator
    addRewardInput.value = addRewardInput.value.replace(/[^0-9]/g, "").replace(/^0+(\d)/, "$1");
    const v = Number(addRewardInput.value);
    if (addRewardInput.value !== "" && v > 100) addRewardInput.value = "100";
    updateSubmitState();
  });
  const closeAddForm = (): void => {
    addCodeForm.style.display = "none";
    addCodeInput.value = "";
    addRewardInput.value = "";
    addCodeSubmit.disabled = true;
  };
  const parseRewardNum = (r: string): number => parseFloat(r.replace(",", ".")) || 0;
  const createCodeValueGroup = (code: string): { group: HTMLSpanElement; codeSpan: HTMLSpanElement; copyBtn: HTMLSpanElement } => {
    const group = document.createElement("span");
    group.className = "code-copy-group";
    const codeSpan = document.createElement("span");
    codeSpan.className = "code-value";
    codeSpan.textContent = code;
    const copyBtn = document.createElement("span");
    copyBtn.className = "cbn-button cbn-button--quiet copy-code-btn";
    copyBtn.innerHTML = COPY_ICON_SVG;
    const copyTooltip = document.createElement("div");
    copyTooltip.className = "copy-code-tooltip";
    copyTooltip.textContent = `Kopier rabattkode: ${code}`;
    shadowRoot.append(copyTooltip);
    copyBtn.addEventListener("mouseenter", () => {
      const rect = copyBtn.getBoundingClientRect();
      copyTooltip.style.left = `${rect.left + rect.width / 2}px`;
      copyTooltip.style.top = `${rect.top - 30}px`;
      copyTooltip.style.transform = "translateX(-50%)";
      shadowRoot.append(copyTooltip);
      copyTooltip.classList.add("visible");
    });
    copyBtn.addEventListener("mouseleave", () => { copyTooltip.classList.remove("visible"); });
    copyBtn.addEventListener("click", () => {
      void navigator.clipboard.writeText(code).then(() => {
        copyBtn.innerHTML = CHECK_ICON_SVG;
        copyTooltip.textContent = "Kopiert!";
        copyTooltip.classList.add("visible");
        setTimeout(() => {
          copyBtn.innerHTML = COPY_ICON_SVG;
          copyTooltip.textContent = `Kopier rabattkode: ${code}`;
          copyTooltip.classList.remove("visible");
        }, 1500);
      });
    });
    group.append(codeSpan, copyBtn);
    return { group, codeSpan, copyBtn };
  };
  const resortCodesList = (): void => {
    const rows = [...codesList.querySelectorAll<HTMLElement>(".code-item-row")];
    rows.sort((a, b) => {
      const pa = parseFloat(a.querySelector<HTMLElement>(".code-reward")?.dataset.pct ?? "0") || 0;
      const pb = parseFloat(b.querySelector<HTMLElement>(".code-reward")?.dataset.pct ?? "0") || 0;
      return pb - pa;
    });
    for (const row of rows) {
      row.classList.remove("code-item-row--best");
      codesList.append(row);
    }
    if (rows[0]) rows[0].classList.add("code-item-row--best");
    codesList.prepend(addCodeForm);
  };
  const submitCode = (): void => {
    const code = addCodeInput.value.trim().toUpperCase();
    const rawReward = addRewardInput.value.trim();
    const reward = rawReward.length > 0 ? `${rawReward} %` : "?";
    if (code.length === 0) return;
    const hasProfanity = (text: string): boolean =>
      text.toLowerCase().split(/[^a-z0-9æøå]+/).some((w) => w.length > 0 && PROFANITY_SET.has(w));
    if (hasProfanity(code) || hasProfanity(rawReward)) {
      addCodeInput.style.outline = "2px solid #e05555";
      setTimeout(() => { addCodeInput.style.outline = ""; }, 1500);
      return;
    }
    console.info(`[cashback-varsler] User submitted code for ${CURRENT_HOST}: ${code} (${reward})`);
    closeAddForm();

    void apiSubmitCode(CURRENT_HOST, code, reward).then((result) => {
      if (!result.ok) {
        row1.remove();
        let msg = "Noe gikk galt, prøv igjen.";
        if (result.duplicate === true) msg = "Koden er allerede lagt til.";
        if (result.rate_limited === true) msg = "Du har nådd grensen på 5 handlinger per dag.";
        const warn = document.createElement("div");
        warn.textContent = msg;
        warn.style.cssText = "font-size:11px;color:#e05555;padding:4px 8px;";
        // Insert before the first visible code row, or at top of codesList
        const firstRow = codesList.querySelector<HTMLElement>(".code-item-row");
        if (firstRow) {
          firstRow.insertAdjacentElement("beforebegin", warn);
        } else {
          codesList.append(warn);
        }
        setTimeout(() => warn.remove(), 2500);
        return;
      }
      if (result.id) {
        item.dataset.codeId = String(result.id);
        // Show delete button inside chip, left of downvote
        const deleteBtn = makeDeleteBtn(result.id, row1);
        item.insertBefore(deleteBtn, down1);
      }
    });

    // Add immediately to the list (after addCodeForm, i.e. at the top)
    const item = document.createElement("div");
    item.className = "cbn-row code-item";
    item.dataset.codeId = "pending";
    const rewardEl = document.createElement("span");
    rewardEl.className = "code-reward";
    if (/%/.test(reward)) {
      rewardEl.dataset.pct = String(parseRewardNum(reward));
      rewardEl.dataset.origReward = reward;
    }
    rewardEl.textContent = reward;
    const { group: codeGroup } = createCodeValueGroup(code);
    const { upBtn: up1, downBtn: down1 } = attachVoteButtons(item);
    item.append(rewardEl, codeGroup, down1, up1);
    const row1 = document.createElement("div");
    row1.className = "code-item-row";
    row1.dataset.net = "0";
    row1.append(item);
    addCodeForm.insertAdjacentElement("afterend", row1);
    resortCodesList();
    // count no longer shown
  };
  addRewardInput.addEventListener("keydown", (e) => {
    if (e.key === "Escape") closeAddForm();
    if (e.key === "Enter") { e.preventDefault(); addCodeInput.focus(); }
  });
  addCodeInput.addEventListener("keydown", (e) => {
    if (e.key === "Escape") closeAddForm();
    if (e.key === "Enter" && addCodeInput.value.trim().length > 0 && addRewardInput.value.trim().length > 0) submitCode();
  });
  addCodeCancel.addEventListener("click", closeAddForm);
  addCodeSubmit.addEventListener("click", submitCode);
  addCodeBtn.addEventListener("click", (e) => {
    e.stopPropagation();
    codesSection.classList.remove("collapsed");
    addCodeForm.style.display = "";
    addRewardInput.focus();
  });
  codesList.append(addCodeForm);

  const expiredSection = document.createElement("div");
  expiredSection.className = "expired-section collapsed";
  expiredSection.style.display = "none";
  const expiredToggle = document.createElement("button");
  expiredToggle.className = "cbn-button cbn-button--quiet expired-toggle";
  expiredToggle.type = "button";
  const expiredToggleArrow = document.createElement("span");
  expiredToggleArrow.className = "expired-toggle-arrow";
  expiredToggleArrow.textContent = "\u25BC";
  const expiredToggleText = document.createElement("span");
  expiredToggleText.textContent = "Utgåtte koder";
  expiredToggle.append(expiredToggleArrow, expiredToggleText);
  expiredToggle.addEventListener("click", () => { expiredSection.classList.toggle("collapsed"); });
  const expiredList = document.createElement("div");
  expiredList.className = "expired-list";
  expiredSection.append(expiredToggle, expiredList);

  const makeDeleteBtn = (codeId: number, row: HTMLElement): HTMLButtonElement => {
    const btn = document.createElement("button");
    btn.className = "cbn-button cbn-button--quiet delete-code-btn";
    btn.type = "button";
    btn.title = "Slett koden din";
    btn.innerHTML = `×`;
    btn.addEventListener("click", () => {
      void apiDeleteCode(codeId).then((ok) => {
        if (ok) {
          row.remove();
          resortCodesList();
        }
      });
    });
    return btn;
  };

  const THUMBS_UP_SVG = `<svg xmlns="http://www.w3.org/2000/svg" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M14 9V5a3 3 0 0 0-3-3l-4 9v11h11.28a2 2 0 0 0 2-1.7l1.38-9a2 2 0 0 0-2-2.3H14z"/><path d="M7 22H4a2 2 0 0 1-2-2v-7a2 2 0 0 1 2-2h3"/></svg>`;
  const THUMBS_DOWN_SVG = `<svg xmlns="http://www.w3.org/2000/svg" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M10 15v4a3 3 0 0 0 3 3l4-9V2H5.72a2 2 0 0 0-2 1.7l-1.38 9a2 2 0 0 0 2 2.3H10z"/><path d="M17 2h2.67A2.31 2.31 0 0 1 22 4v7a2.31 2.31 0 0 1-2.33 2H17"/></svg>`;
  const voteMascotTimers = new WeakMap<HTMLButtonElement, number>();
  const peekVoteQuokka = (button: HTMLButtonElement): void => {
    const oldTimer = voteMascotTimers.get(button);
    if (oldTimer !== undefined) window.clearTimeout(oldTimer);
    button.classList.remove("quokka-cheer");
    void button.offsetWidth;
    button.classList.add("quokka-cheer");
    voteMascotTimers.set(button, window.setTimeout(() => button.classList.remove("quokka-cheer"), 900));
  };

  const attachVoteButtons = (item: HTMLElement, staticCode?: { code: string; reward: string; hostname: string }, initialVote: 1 | -1 | 0 = 0): { upBtn: HTMLButtonElement; downBtn: HTMLButtonElement } => {
    let upvotes = 0;
    let downvotes = 0;
    let upvoted = initialVote === 1;
    let downvoted = initialVote === -1;
    const upBtn = document.createElement("button");
    upBtn.className = "cbn-button cbn-button--quiet vote-btn";
    upBtn.type = "button";
    upBtn.setAttribute("aria-label", "Stem opp for at rabattkoden fungerer");
    upBtn.innerHTML = THUMBS_UP_SVG;
    const upCountEl = document.createElement("span");
    upCountEl.className = "vote-count";
    upBtn.append(upCountEl);
    const upTooltip = document.createElement("div");
    upTooltip.className = "copy-code-tooltip";
    upTooltip.textContent = "Koden fungerer!";
    shadowRoot.append(upTooltip);
    upBtn.addEventListener("mouseenter", () => {
      const rect = upBtn.getBoundingClientRect();
      upTooltip.style.left = `${rect.left + rect.width / 2}px`;
      upTooltip.style.top = `${rect.top - 30}px`;
      upTooltip.style.transform = "translateX(-50%)";
      upTooltip.classList.add("visible");
    });
    upBtn.addEventListener("mouseleave", () => { upTooltip.classList.remove("visible"); });
    const downBtn = document.createElement("button");
    downBtn.className = "cbn-button cbn-button--quiet vote-btn";
    downBtn.type = "button";
    downBtn.setAttribute("aria-label", "Stem ned for at rabattkoden er utgått");
    downBtn.innerHTML = THUMBS_DOWN_SVG;
    const downCountEl = document.createElement("span");
    downCountEl.className = "vote-count";
    downBtn.append(downCountEl);
    const downTooltip = document.createElement("div");
    downTooltip.className = "copy-code-tooltip";
    downTooltip.textContent = "Koden er utgått";
    shadowRoot.append(downTooltip);
    downBtn.addEventListener("mouseenter", () => {
      const rect = downBtn.getBoundingClientRect();
      downTooltip.style.left = `${rect.left + rect.width / 2}px`;
      downTooltip.style.top = `${rect.top - 30}px`;
      downTooltip.style.transform = "translateX(-50%)";
      downTooltip.classList.add("visible");
    });
    downBtn.addEventListener("mouseleave", () => { downTooltip.classList.remove("visible"); });
    const syncExpired = (): void => {
      const net = upvotes - downvotes;
      upCountEl.textContent = net > 0 ? String(net) : "";
      downCountEl.textContent = net < 0 ? String(Math.abs(net)) : "";
      const container = item.closest(".code-item-row") ?? item;
      (container as HTMLElement).dataset.net = String(net);
      if (net < 0 && container.parentElement === codesList) {
        expiredList.append(container);
        item.classList.add("expired");
        expiredSection.style.display = "";
        resortCodesList();
      } else if (net >= 0 && container.parentElement === expiredList) {
        codesList.append(container);
        item.classList.remove("expired");
        if (expiredList.children.length === 0) expiredSection.style.display = "none";
        resortCodesList();
      } else {
        resortCodesList();
      }
    };
    upBtn.addEventListener("click", () => {
      peekVoteQuokka(upBtn);
      userHasVoted = true;
      const codeId = Number(item.dataset.codeId);
      if (upvoted) {
        upvotes--; upvoted = false; upBtn.classList.remove("voted");
      } else {
        if (downvoted) { downvotes--; downvoted = false; downBtn.classList.remove("downvoted"); }
        upvotes++; upvoted = true; upBtn.classList.add("voted");
      }
      syncExpired();
      void apiVote(codeId, 1, staticCode).then((res) => {
        if (res !== null && "rate_limited" in res) {
          if (upvoted) { upvotes--; upvoted = false; upBtn.classList.remove("voted"); }
          else { upvotes++; upvoted = true; upBtn.classList.add("voted"); }
          syncExpired();
          showRateLimitFlash(upBtn);
        } else if (res !== null) {
          if ("registered_id" in res && res.registered_id !== undefined) item.dataset.codeId = String(res.registered_id);
          if (res.deleted) { delete item.dataset.codeId; }
          upvotes = res.upvotes; downvotes = res.downvotes;
          upvoted = !res.toggled_off && upvoted;
          if (res.toggled_off) upBtn.classList.remove("voted");
          syncExpired();
        }
      });
    });
    downBtn.addEventListener("click", () => {
      peekVoteQuokka(downBtn);
      userHasVoted = true;
      const codeId = Number(item.dataset.codeId);
      if (downvoted) {
        downvotes--; downvoted = false; downBtn.classList.remove("downvoted");
      } else {
        if (upvoted) { upvotes--; upvoted = false; upBtn.classList.remove("voted"); }
        downvotes++; downvoted = true; downBtn.classList.add("downvoted");
      }
      syncExpired();
      void apiVote(codeId, -1, staticCode).then((res) => {
        if (res !== null && "rate_limited" in res) {
          if (downvoted) { downvotes--; downvoted = false; downBtn.classList.remove("downvoted"); }
          else { downvotes++; downvoted = true; downBtn.classList.add("downvoted"); }
          syncExpired();
          showRateLimitFlash(downBtn);
        } else if (res !== null) {
          if ("registered_id" in res && res.registered_id !== undefined) item.dataset.codeId = String(res.registered_id);
          if (res.deleted) { delete item.dataset.codeId; }
          upvotes = res.upvotes; downvotes = res.downvotes;
          downvoted = !res.toggled_off && downvoted;
          if (res.toggled_off) downBtn.classList.remove("downvoted");
          syncExpired();
        }
      });
    });
    return { upBtn, downBtn };
  };

  // Helper to build a row for a crawler offer
  const buildCrawlerRow = (
    codeOffer: typeof codeOffers[number],
    dbId?: number,
    initUpvotes = 0,
    initDownvotes = 0,
    initialVote: 1 | -1 | 0 = 0,
  ): HTMLDivElement => {
    const code = codeOffer.discountCode ?? "";
    const item = document.createElement("div");
    item.className = "cbn-row code-item";
    if (dbId !== undefined) item.dataset.codeId = String(dbId);
    const reward = document.createElement("a");
    reward.className = "code-reward";
    reward.href = codeOffer.sourceUrl || codeOffer.activationUrl;
    reward.target = "_blank";
    reward.rel = "noreferrer";
    reward.title = "Åpne tilbudet";
    const isNumericReward = /^\d[\d,.\ \-–]*\s*(?:%|kr)/i.test(codeOffer.reward.trim());
    if (/%/.test(codeOffer.reward)) {
      reward.dataset.pct = String(parseRewardNum(codeOffer.reward));
      reward.dataset.origReward = codeOffer.reward;
    }
    reward.textContent = isNumericReward ? codeOffer.reward : "?";
    const { group: codeGroup } = createCodeValueGroup(code);
    const { upBtn, downBtn } = attachVoteButtons(
      item,
      { code, reward: codeOffer.reward, hostname: CURRENT_HOST },
      initialVote,
    );
    const upCountEl = upBtn.querySelector<HTMLSpanElement>(".vote-count");
    const downCountEl = downBtn.querySelector<HTMLSpanElement>(".vote-count");
    if (upCountEl && initUpvotes > 0) upCountEl.textContent = String(initUpvotes);
    if (downCountEl && initDownvotes > 0) downCountEl.textContent = String(initDownvotes);
    if (initialVote === 1) upBtn.classList.add("voted");
    else if (initialVote === -1) downBtn.classList.add("downvoted");
    const sourceChip = createCodeSourceChip(codeOffer);
    if (sourceChip !== undefined) {
      item.append(reward, codeGroup, downBtn, upBtn, sourceChip);
    } else {
      item.append(reward, codeGroup, downBtn, upBtn);
    }
    const row = document.createElement("div");
    row.className = "code-item-row";
    row.append(item);

    // Terms tooltip for provider codes (e.g. DNB)
    if (codeOffer.terms) {
      const termsTooltip = document.createElement("div");
      termsTooltip.className = "offer-tooltip";
      setTooltipContent(termsTooltip, [codeOffer.terms]);
      shadowRoot.append(termsTooltip);
      tooltipControls.add(item, termsTooltip, "Vis vilkår for rabattkoden");
      bindPanelTooltipHover(row, termsTooltip, shadowRoot);
    }

    return row;
  };

  const createCodeSourceChip = (codeOffer: CashbackOffer): HTMLAnchorElement | undefined => {
    const sourceProvider = getCodeSourceProvider(codeOffer);
    if (sourceProvider === undefined) return undefined;

    const chip = document.createElement("a");
    chip.className = `cbn-chip provider-badge provider-${sourceProvider} code-source-badge provider-filter-link`;
    chip.href = getProviderPageUrl(sourceProvider);
    chip.target = "_blank";
    chip.rel = "noreferrer";
    chip.title = `Se alle ${formatProviderName(sourceProvider)}-fordeler`;
    chip.setAttribute("aria-label", chip.title);
    chip.textContent = formatProviderName(sourceProvider);
    return chip;
  };

  codesSection.append(codesToggle, codesList, expiredSection);
  const regionPricesSection = document.createElement("div");
  regionPricesSection.className = "region-prices-section";
  if (regionPrices !== undefined && regionPrices.prices.length > 0) {
    if (initialRegionPricesCollapsed) {
      regionPricesSection.classList.add("collapsed");
    }

    const displayedRegionPrices = regionPrices.prices;
    const regionPricesToggle = document.createElement("button");
    regionPricesToggle.className = "cbn-button cbn-button--quiet region-prices-toggle";
    regionPricesToggle.type = "button";
    const regionPricesToggleArrow = document.createElement("span");
    regionPricesToggleArrow.className = "region-prices-toggle-arrow";
    regionPricesToggleArrow.textContent = "\u25BC";
    const regionPricesToggleText = document.createElement("span");
    regionPricesToggleText.textContent = "Region ⚠";
    regionPricesToggle.append(regionPricesToggleArrow, regionPricesToggleText);
    regionPricesToggle.addEventListener("click", () => {
      const isCollapsed = regionPricesSection.classList.toggle("collapsed");
      chrome.storage.local.set({ [REGION_PRICES_COLLAPSED_KEY]: isCollapsed });
    });
    const regionPriceCards = displayedRegionPrices.map((regionPrice) => {
      const card = buildRegionPriceCard(regionPrice, regionPrice.region === regionPrices.prices[0]?.region);
      const tooltip = document.createElement("div");
      tooltip.className = "offer-tooltip";
      setTooltipContent(tooltip, buildRegionPriceTooltipParts(regionPrice, regionPrices));
      shadowRoot.append(tooltip);
      const row = tooltipControls.addBeside(card, tooltip, "Vis detaljer om regionprisen");
      const actions = card.querySelector(".region-price-actions");
      const detailsButton = row.querySelector(".cbn-tooltip-trigger");
      if (actions !== null && detailsButton !== null) actions.prepend(detailsButton);
      card.addEventListener("mouseenter", () => {
        positionTooltipRightOfPanel(tooltip, card, shadowRoot);
      });
      card.addEventListener("mouseleave", () => {
        tooltip.classList.remove("visible");
      });
      return row;
    });

    regionPricesSection.append(
      regionPricesToggle,
      ...regionPriceCards,
    );
  }

  const priceMatchSection = document.createElement("div");
  priceMatchSection.className = "price-match-section";
  const showPriceMatchSection = priceMatches.length > 0 || isAutomaticComparisonSupported() || searchingPriceMatch || noPriceMatchFound;
  if (showPriceMatchSection) {
    if (initialPriceMatchCollapsed) {
      priceMatchSection.classList.add("collapsed");
    }

    const priceMatchToggle = document.createElement("button");
    priceMatchToggle.className = "cbn-button cbn-button--quiet price-match-toggle";
    priceMatchToggle.type = "button";
    const priceMatchToggleArrow = document.createElement("span");
    priceMatchToggleArrow.className = "price-match-toggle-arrow";
    priceMatchToggleArrow.textContent = "\u25BC";
    const priceMatchToggleText = document.createElement("span");
    priceMatchToggleText.textContent = "Prismatch";
    priceMatchToggle.append(priceMatchToggleArrow, priceMatchToggleText);
    // Synlig også når seksjonen er lukket. Når bare vurderingene gjenstår, flyttes spinneren dit.
    if (searchingPriceMatch && productPriceMatchProgress?.reviewsPending !== true) {
      priceMatchToggle.append(buildSearchSpinner("price-match-spinner"));
      priceMatchSection.classList.add("price-match-section--searching");
      priceMatchSection.setAttribute("aria-busy", "true");
    }
    priceMatchToggle.addEventListener("click", () => {
      const isCollapsed = priceMatchSection.classList.toggle("collapsed");
      chrome.storage.local.set({ [PRICE_MATCH_COLLAPSED_KEY]: isCollapsed });
    });

    const priceMatchHeader = document.createElement("div");
    priceMatchHeader.className = "price-match-header";
    priceMatchHeader.append(priceMatchToggle);
    const currentUrl = parseUrl(window.location.href);
    const flightMeta = currentUrl !== undefined && priceMatches.some((priceMatch) => priceMatch.travelKind !== "hotel" && isFlightSearchPriceMatch(priceMatch))
      ? extractFlightSearchMeta(currentUrl)
      : undefined;
    const flightFilterChips = flightMeta !== undefined ? buildFlightFilterChips(flightMeta, shadowRoot, flightSortMode) : undefined;
    if (flightFilterChips !== undefined) priceMatchHeader.append(flightFilterChips);
    const electricity = priceMatches[0]?.electricity;
    if (electricity !== undefined) priceMatchHeader.append(buildElectricityBasisChips(electricity, shadowRoot));
    priceMatchSection.append(
      priceMatchHeader,
      ...priceMatches.map((priceMatch, index) => buildPriceMatchCard(priceMatch, index === 0 && !priceMatch.mobile && !priceMatch.electricity)),
    );
    if (isAutomaticComparisonSupported() && priceMatches.length === 0) {
      const status = document.createElement("p");
      status.className = "electricity-error";
      status.textContent = (electricityComparison.isSupported() ? electricityComparison : mobileComparison).getError() || "Ingen sammenlignbare avtaler akkurat nå.";
      priceMatchSection.append(status);
    }
    if (searchingPriceMatch) {
      const pendingSources = productPriceMatchProgress?.pendingSources;
      if (pendingSources !== undefined && pendingSources.length > 0) {
        priceMatchSection.append(...pendingSources.map(buildPendingPriceMatchRow));
      } else if (priceMatches.length === 0) {
        // Before the first report (or between the last source and the result).
        const searching = document.createElement("div");
        searching.className = "cbn-row price-match-card price-match-card--updating price-match-searching";
        searching.setAttribute("role", "status");
        searching.textContent = "Sjekker priser i andre butikker…";
        syncPriceMatchProgressAnimation(searching);
        priceMatchSection.append(searching);
      }
    } else if (noPriceMatchFound) {
      const status = document.createElement("p");
      status.className = "electricity-error";
      status.setAttribute("role", "status");
      status.textContent = "Fant ingen lavere pris på samme vare.";
      priceMatchSection.append(status);
    }
  }

  body.append(header);
  if (mainOffers.length > 0) body.append(offerList);
  if (regionPrices !== undefined && regionPrices.prices.length > 0) body.append(regionPricesSection);
  if (showPriceMatchSection) body.append(priceMatchSection);
  addCurrentPageUserRating(priceMatches);
  const hasStoreRating = priceMatches.some((priceMatch) => priceMatch.reviews?.store !== undefined);
  const storeReviews = visibleTrustpilotResult();
  // The shop's ratings and its own product rating need no price match: a page-only source
  // carries them when nothing was matched.
  const pageRating = priceMatches.length === 0 ? readCurrentPageUserRating() : undefined;
  const reviewSources: PriceMatchOffer[] = [
    ...priceMatches.filter((offer) => offer.reviews !== undefined).map((offer) => prisjaktShopRating && offer.reviews?.store?.source === "prisjakt" ? { ...offer, reviews: (({ store: _store, ...rest }) => rest)(offer.reviews) } : offer),
    ...(prisjaktShopRating || pageRating ? [{ source: "prisjakt" as const, shopName: "", price: "", amount: 0, currency: "NOK", productName: document.title, productUrl: window.location.href,
      reviews: { ...(prisjaktShopRating ? { store: prisjaktShopRating } : {}), ...(pageRating ? { users: [pageRating] } : {}) } }] : []),
  ];
  const reviewSummary = summarizeProductReviews(reviewSources.map((offer) => offer.reviews)) ??
    (hasStoreRating || storeReviews !== undefined || prisjaktShopRating !== undefined ? { critics: [], users: [], userCount: 0 } : undefined);
  const reviewsLoading = searchingPriceMatch && productPriceMatchProgress?.reviewsPending === true;
  if (reviewSummary !== undefined) {
    const reviewsSection = buildReviewsSection(reviewSummary, priceMatches[0], reviewSources, storeReviews);
    if (reviewsLoading) reviewsSection.querySelector(".price-match-toggle")?.append(buildSearchSpinner("price-match-spinner"));
    body.append(reviewsSection);
  } else if (reviewsLoading) {
    body.append(buildLoadingReviewsSection());
  }
  body.append(chipsSection);
  if (offers.length > 0) body.append(codesSection);

  let userHasVoted = false;

  // Render crawler codes immediately (sorted by reward) so list isn't empty while DB loads
  [...codeOffers]
    .sort((a, b) => parseRewardNum(b.reward) - parseRewardNum(a.reward))
    .forEach((codeOffer, i) => {
      const row = buildCrawlerRow(codeOffer);
      if (i === 0) row.classList.add("code-item-row--best");
      codesList.append(row);
    });

  let dbLoaded = false;
  const loadDbCodes = (): void => {
    if (dbLoaded) return;
    dbLoaded = true;
    // Load community-submitted codes from Supabase, then merge + sort all
    void Promise.all([fetchCodesForHost(CURRENT_HOST), fetchOwnedCodesForHost(CURRENT_HOST), fetchMyVotes(CURRENT_HOST)]).then(([dbCodes, serverOwnedIds, myVotes]) => {
    const ownedIds = new Set(serverOwnedIds);
    // Don't wipe DOM if user has already voted — avoids race condition
    if (userHasVoted) {
      // Just append any DB codes not already shown
      const shownCodes = new Set(
        [...codesList.querySelectorAll<HTMLElement>(".code-value"), ...expiredList.querySelectorAll<HTMLElement>(".code-value")]
          .map((el) => el.textContent?.toUpperCase() ?? "")
      );
      for (const dbCode of dbCodes) {
        if (shownCodes.has(dbCode.code.toUpperCase())) continue;
        const item = document.createElement("div");
        item.className = "cbn-row code-item";
        item.dataset.codeId = String(dbCode.id);
        const reward = document.createElement("span");
        reward.className = "code-reward";
        if (/%/.test(dbCode.reward)) {
          reward.dataset.pct = String(parseRewardNum(dbCode.reward));
          reward.dataset.origReward = dbCode.reward;
        }
        reward.textContent = dbCode.reward;
        const { group: codeGroup } = createCodeValueGroup(dbCode.code);
        const { upBtn, downBtn } = attachVoteButtons(item);
        const upCountEl = upBtn.querySelector<HTMLSpanElement>(".vote-count");
        const downCountEl = downBtn.querySelector<HTMLSpanElement>(".vote-count");
        const initNet1 = dbCode.upvotes - dbCode.downvotes;
        if (upCountEl) upCountEl.textContent = initNet1 > 0 ? String(initNet1) : "";
        if (downCountEl) downCountEl.textContent = initNet1 < 0 ? String(Math.abs(initNet1)) : "";
        item.append(reward, codeGroup, downBtn, upBtn);
        const row = document.createElement("div");
        row.className = "code-item-row";
        row.append(item);
        if (initNet1 < 0) {
          item.classList.add("expired");
          expiredList.append(row);
          expiredSection.style.display = "";
        } else {
          codesList.append(row);
        }
      }
      return;
    }
    // Map crawler codes by normalised code string for dedup/merge
    const crawlerByCode = new Map(
      codeOffers.map((o) => [( o.discountCode ?? "").toUpperCase(), o])
    );

    // Build unified entry list
    const parseReward = (r: string): number => parseFloat(r.replace(",", ".")) || 0;
    type Entry = { net: number; reward: string; render: () => HTMLDivElement };
    const entries: Entry[] = [];

    // DB codes (user-submitted + previously voted static)
    for (const dbCode of dbCodes) {
      const net = dbCode.upvotes - dbCode.downvotes;
      const matchingCrawlerOffer = crawlerByCode.get(dbCode.code.toUpperCase());
      // Remove crawler placeholder immediately so the remaining-crawler loop doesn't duplicate it
      crawlerByCode.delete(dbCode.code.toUpperCase());

      if (matchingCrawlerOffer !== undefined) {
        const myVote = myVotes[dbCode.id] ?? 0;
        entries.push({
          net,
          reward: matchingCrawlerOffer.reward,
          render: () => buildCrawlerRow(
            matchingCrawlerOffer,
            dbCode.id,
            dbCode.upvotes,
            dbCode.downvotes,
            myVote,
          ),
        });
        continue;
      }

      entries.push({ net, reward: dbCode.reward, render: () => {
        const item = document.createElement("div");
        item.className = "cbn-row code-item";
        item.dataset.codeId = String(dbCode.id);
        const reward = document.createElement("span");
        reward.className = "code-reward";
        if (/%/.test(dbCode.reward)) {
          reward.dataset.pct = String(parseRewardNum(dbCode.reward));
          reward.dataset.origReward = dbCode.reward;
        }
        reward.textContent = dbCode.reward;
        const { group: codeGroup } = createCodeValueGroup(dbCode.code);
        const myVote = myVotes[dbCode.id] ?? 0;
        const { upBtn, downBtn } = attachVoteButtons(item, undefined, myVote);
        const upCountEl = upBtn.querySelector<HTMLSpanElement>(".vote-count");
        const downCountEl = downBtn.querySelector<HTMLSpanElement>(".vote-count");
        const initNet2 = dbCode.upvotes - dbCode.downvotes;
        if (upCountEl) upCountEl.textContent = initNet2 > 0 ? String(initNet2) : "";
        if (downCountEl) downCountEl.textContent = initNet2 < 0 ? String(Math.abs(initNet2)) : "";
        if (myVote === 1) upBtn.classList.add("voted");
        else if (myVote === -1) downBtn.classList.add("downvoted");
        item.append(reward, codeGroup, downBtn, upBtn);
        const row = document.createElement("div");
        row.className = "code-item-row";
        row.dataset.net = String(dbCode.upvotes - dbCode.downvotes);
        if (ownedIds.has(dbCode.id)) {
          const deleteBtn = makeDeleteBtn(dbCode.id, row);
          item.insertBefore(deleteBtn, downBtn);
        }
        row.append(item);
        return row;
      }});
    }

    // Remaining crawler codes not in DB (net = 0)
    for (const [, codeOffer] of crawlerByCode) {
      entries.push({ net: 0, reward: codeOffer.reward, render: () => buildCrawlerRow(codeOffer) });
    }

    // Sort by numeric reward descending (% only — kr amounts are not comparable)
    const rewardPct = (r: string): number => /%/.test(r) ? (parseFloat(r.replace(",", ".")) || 0) : 0;
    entries.sort((a, b) => rewardPct(b.reward) - rewardPct(a.reward));

    // Clear placeholder crawler rows and re-render sorted
    codesList.removeChild(addCodeForm);
    codesList.innerHTML = "";
    expiredList.innerHTML = "";
    expiredSection.style.display = "none";
    codesList.append(addCodeForm);

    let totalCount = 0;
    for (const entry of entries) {
      const row = entry.render();
      const item = row.querySelector<HTMLElement>(".code-item")!;
      if (entry.net < 0) {
        item.classList.add("expired");
        expiredList.append(row);
        expiredSection.style.display = "";
      } else {
        codesList.append(row);
      }
      totalCount++;
    }

    // Mark best code green
    const firstRow = codesList.querySelector<HTMLElement>(".code-item-row");
    if (firstRow) firstRow.classList.add("code-item-row--best");

    const crawlerOnlyCount = crawlerByCode.size; // already deleted matched ones above — but we need total
    const total = dbCodes.length + crawlerByCode.size; // remaining crawler + db
    if (total > 0 || codeOffers.length > 0) {
    // count no longer shown
    }
  });
  };

  // If section is already expanded on load, fetch immediately
  if (!codesSection.classList.contains("collapsed")) {
    loadDbCodes();
  }

  const pick = selectSupportAdvertisement(supportAdvertisementDraw);
  if (pick !== undefined) {
    const support = document.createElement("div");
    support.className = "support";
    const supportLink = document.createElement("a");
    supportLink.href = pick.url;
    supportLink.target = "_blank";
    supportLink.rel = pick.affiliate ? "sponsored noopener noreferrer" : "noopener noreferrer";
    supportLink.textContent = getSupportAdvertisementText(pick);
    const logoLink = document.createElement("a");
    logoLink.href = "https://cashbacknorge.no";
    logoLink.target = "_blank";
    logoLink.rel = "noreferrer";
    logoLink.title = "cashbacknorge.no";
    const logoImg = document.createElement("img");
    logoImg.src = BRAND_LOGO_DATA_URL;
    logoImg.className = "support-logo";
    logoImg.alt = "CBN";
    logoLink.append(logoImg);
    const adAnchor = document.createElement("span");
    adAnchor.className = "support-ad-anchor";
    if (pick.affiliate) adAnchor.append(makeAdChip());
    adAnchor.append(supportLink);
    support.append(adAnchor, logoLink);
    const adTooltip = document.createElement("div");
    adTooltip.className = "offer-tooltip";
    setTooltipContent(adTooltip, getSupportAdvertisementTooltipParts(pick, runtimeCardOffers));
    shadowRoot.append(adTooltip);
    tooltipControls.add(adAnchor, adTooltip, "Vis fordeler og vilkår for annonsen");
    bindPanelTooltipHover(adAnchor, adTooltip, shadowRoot);
    const disclosure = document.createElement("p");
    disclosure.textContent = "Annonse er affiliatelenker. ♥ støtter oss. 10% til veldedighet.";
    disclosure.style.cssText = "color:var(--cbn-muted);font-size:10px;margin:0;padding:2px 14px 6px;";
    const quokkaLove = document.createElement("span");
    quokkaLove.className = "quokka-love quokka-love--couple";
    quokkaLove.setAttribute("role", "img");
    quokkaLove.setAttribute("aria-label", "To quokkaer støtter veldedighet sammen");
    const couple = document.createElement("img");
    couple.src = BRAND_QUOKKA_COUPLE_DATA_URL;
    couple.alt = "";
    quokkaLove.append(couple);
    disclosure.append(" ", quokkaLove);
    panel.append(body, support, disclosure);
  } else {
    panel.append(body);
  }
  notice.append(sideTab, panel);
  // Force reflow after expand transition to fix Safari whitespace bug
  panel.addEventListener("transitionend", (e) => {
    if (e.propertyName === "width" && !notice.classList.contains("collapsed")) {
      void panel.offsetHeight; // trigger reflow
    }
  });
  // Apply initial collapsed state before inserting into DOM (no transition flash)
  if (initialCollapsed || onlySearching) {
    notice.classList.add("collapsed", "no-transition");
    sideTabArrow.textContent = "\u203A";
    sideTab.setAttribute("aria-label", "Expand cashback offers");
  }
  shadowRoot.append(style, notice);
  installThemeStyles(shadowRoot);
  const themeSlot = document.createElement("div");
  themeSlot.className = "theme-slot";
  const existingFooter = panel.querySelector(".support");
  const themeFooter = existingFooter ?? document.createElement("div");
  if (!existingFooter) themeFooter.className = "theme-footer";
  themeFooter.append(themeSlot);
  if (!existingFooter) panel.append(themeFooter);
  const unbindTheme = bindThemeTarget(extensionTheme, host);
  const unmountTheme = mountThemeControl(extensionTheme, themeSlot, "up");
  disposeNoticeTheme = () => { unmountTheme(); unbindTheme(); tooltipControls.dispose(); };
  const mountTarget = document.body ?? document.documentElement;
  mountTarget.append(host);
  void detectConflicts(shadowRoot, title);
  attachPriceMatchTooltips(shadowRoot, priceMatches, tooltipControls);
  attachReviewTooltips(shadowRoot, tooltipControls);
  // Attach tooltips to shadow root (outside panel) so they escape overflow:hidden
  const wrappers = shadowRoot.querySelectorAll<HTMLElement>(".offer-link-wrapper");
  for (let idx = 0; idx < mainOffers.length; idx++) {
    const currentOffer = mainOffers[idx];
    if (currentOffer === undefined) continue;
    const compact = formatCompactRewardLabel(currentOffer);
    const fullReward = formatRewardLabel(currentOffer.reward, currentOffer.provider);
    const showRewardInTooltip = compact !== undefined && fullReward !== compact;
    const isCardOnlyOffer = CARD_ONLY_PROVIDERS.has(currentOffer.provider);
    // Spenn's extension offers explain the extension in their terms instead of the app.
    const isAppOnlyOffer = APP_ONLY_PROVIDERS.has(currentOffer.provider) && !usesSpennExtensionHere(currentOffer);
    const hasTerms = currentOffer.terms.trim().length > 0;
    const welcome = PROVIDER_WELCOME_BONUSES[currentOffer.provider];
    if (currentOffer.provider !== "cbn" && !showRewardInTooltip && !hasTerms && !isCardOnlyOffer && !isAppOnlyOffer && welcome === undefined) continue;
    const wrapper = wrappers[idx];
    if (wrapper === undefined) continue;
    const tooltip = document.createElement("div");
    tooltip.className = "offer-tooltip";
    const tooltipParts: string[] = [];
    if (currentOffer.terms) tooltipParts.push(formatOfferTerms(currentOffer));
    if (isCardOnlyOffer) tooltipParts.push("⚠ Betales med kort – kan ikke kombineres med ekstra cashback fra andre kort");
    if (isAppOnlyOffer) tooltipParts.push("Krever " + formatProviderName(currentOffer.provider) + "-appen for å aktivere cashback");
    if (welcome !== undefined) tooltipParts.push(welcome.tip);
    setTooltipContent(tooltip, tooltipParts);
    shadowRoot.append(tooltip);
    tooltipElements.push({ element: tooltip, offer: currentOffer, extraParts: tooltipParts.slice(currentOffer.terms ? 1 : 0) });
    tooltipControls.add(wrapper.querySelector<HTMLElement>(".offer-link")!, tooltip, `Vis vilkår for ${formatProviderName(currentOffer.provider)}`);
    bindPanelTooltipHover(wrapper, tooltip, shadowRoot);
  }
  // Re-enable transitions after layout settles (double rAF ensures reflow is done)
  if (initialCollapsed || onlySearching) {
    requestAnimationFrame(() => requestAnimationFrame(() => {
      notice.classList.remove("no-transition");
    }));
  }

  // Swipe-left on panel to collapse
  let panelSwipeStartX = 0;
  let panelSwipeStartY = 0;
  panel.addEventListener("touchstart", (e) => {
    panelSwipeStartX = e.touches[0]?.clientX ?? 0;
    panelSwipeStartY = e.touches[0]?.clientY ?? 0;
  }, { passive: true });
  panel.addEventListener("touchend", (e) => {
    const dx = (e.changedTouches[0]?.clientX ?? 0) - panelSwipeStartX;
    const dy = (e.changedTouches[0]?.clientY ?? 0) - panelSwipeStartY;
    if (dx < -60 && Math.abs(dx) > Math.abs(dy) * 1.5) {
      setCollapsed(notice, sideTab, sideTabArrow, true);
    }
  }, { passive: true });
}
function clearNotice(): void {
  disposeNoticeTheme?.();
  disposeNoticeTheme = undefined;
  document.getElementById(HOST_ID)?.remove();
}

function buildProductPriceMatchChips(offer: Pick<PriceMatchAlternative, "shopName" | "shippingPrice" | "totalPrice" | "platform">): HTMLElement {
  return buildPriceMatchInfoChips([
    offer.shopName,
    ...(offer.shippingPrice ? [offer.shippingPrice] : []),
    ...(offer.totalPrice ? [`Totalt ${offer.totalPrice}`] : []),
    ...(offer.platform ? [offer.platform] : []),
  ]);
}

function buildProductPriceMatchTooltip(tooltip: HTMLElement, offer: PriceMatchOffer): void {
  tooltip.classList.add("electricity-comparison-tooltip", "cbn-tooltip-details");
  if (offer.amount >= FLIGHT_STATIC_PRICE_SORT_AMOUNT) {
    setTooltipContent(tooltip, [buildPriceMatchTooltip(offer)]);
    return;
  }
  const heading = document.createElement("p");
  heading.className = "electricity-tooltip-heading";
  heading.textContent = `${getPriceMatchSourceName(offer)}: ${offer.productName}`;
  tooltip.append(heading);
  const alternatives = offer.alternatives?.length ? offer.alternatives : [offer];
  alternatives.forEach((alternative, index) => {
    const row = document.createElement("div");
    row.className = "cbn-row cbn-row--details comparison-tooltip-option product-tooltip-option";
    row.classList.toggle("comparison-tooltip-option--best", index === 0);
    const name = document.createElement("span");
    name.textContent = alternative.shopName;
    const price = document.createElement("strong");
    price.textContent = alternative.price;
    // The merchant is already the row title; the chips retain known shipping,
    // totals and platform information without inventing free/unknown shipping.
    const chips = buildProductPriceMatchChips({ ...alternative, shopName: "" });
    row.append(name, price);
    if (chips.childElementCount) row.append(chips);
    if (alternative.imageUrl !== undefined) row.append(buildPriceMatchOfferImage(alternative.imageUrl, alternative.productName ?? offer.productName));
    tooltip.append(row);
  });
  if (offer.details) {
    const details = createTooltipSection(offer.details);
    if (details) tooltip.append(details);
  }
}

// Utklipp av tilbudet (kundeaviser). Blokkerer siden bildet (CSP), skjules det i stedet for et brutt bilde.
function buildPriceMatchOfferImage(imageUrl: string, alt: string): HTMLImageElement {
  const image = document.createElement("img");
  image.className = "price-match-offer-image";
  image.src = imageUrl;
  image.alt = alt;
  image.loading = "lazy";
  image.referrerPolicy = "no-referrer";
  image.addEventListener("error", () => image.remove(), { once: true });
  return image;
}

function buildMobilePriceMatchChips(m: MobilePriceDetails, supplier: string, actualAllowance = false): HTMLElement {
  return buildPriceMatchInfoChips([
    actualAllowance ? (m.meteredData ? "Bruksbasert data" : m.unlimitedData ? "Fri data" : `${m.includedGb.toLocaleString("nb-NO")} GB`) : mobileTierLabel(m),
    supplier,
    `${m.network}-nett`,
    ...(m.speedMbps !== undefined ? [`${formatKr(m.speedMbps)} Mbit/s`] : []),
  ]);
}

function appendComparisonStatus(tooltip: HTMLElement, offer: PriceMatchOffer): void {
  const incomplete = offer.details?.split("\n\n").find((part) => part.startsWith("Ufullstendig oppslag:"));
  if (incomplete) { const status = document.createElement("p"); status.className = "electricity-tooltip-basis"; status.textContent = incomplete; tooltip.append(status); }
}

function buildMobileTooltip(tooltip: HTMLElement, offer: PriceMatchOffer): void {
  tooltip.classList.add("electricity-comparison-tooltip", "cbn-tooltip-details");
  const heading = document.createElement("p");
  heading.className = "electricity-tooltip-heading";
  heading.textContent = `${mobileTierLabel(offer.mobile!)} · billigste, og billigste per nett`;
  const basis = document.createElement("p");
  basis.className = "electricity-tooltip-basis";
  basis.textContent = offer.mobile!.requestedGb === 0
    ? "Beregnet uten databruk, med 5 000 ringeminutter og 5 000 meldinger i Norge. Bruksbasert data koster ekstra."
    : "Beregnet månedspris for datatrinnet, 5 000 ringeminutter og 5 000 meldinger i Norge. Eventuelle datapakker er inkludert i estimatet.";
  tooltip.append(heading, basis);
  const addPlan = (plan: PriceMatchAlternative, best = false) => {
    const m = plan.mobile;
    if (!m) return;
    const row = document.createElement("div");
    row.className = "cbn-row cbn-row--details comparison-tooltip-option";
    row.classList.toggle("comparison-tooltip-option--best", best);
    const title = document.createElement("span");
    title.textContent = plan.shopName;
    const amount = document.createElement("strong");
    amount.textContent = plan.price;
    row.append(title, amount, buildMobilePriceMatchChips(m, plan.productName ?? plan.shopName, true));
    if (m.afterQuotaMbps !== undefined && (m.category === "unlimited" || m.afterQuotaMbps >= 1)) {
      const cap = document.createElement("span");
      cap.className = "electricity-tooltip-terms";
      cap.textContent = `Etter ${m.includedGb.toLocaleString("nb-NO")} GB: ${formatKr(m.afterQuotaMbps)} Mbit/s.`;
      row.append(cap);
    }
    tooltip.append(row);
  };
  (offer.alternatives ?? []).forEach((plan, index) => addPlan(plan, index === 0));
  if (offer.mobileBroadband?.mobile) {
    const broadbandHeading = document.createElement("p");
    broadbandHeading.className = "electricity-tooltip-heading";
    broadbandHeading.textContent = mobileTierLabel(offer.mobileBroadband.mobile);
    const broadbandBasis = document.createElement("p");
    broadbandBasis.className = "electricity-tooltip-basis";
    broadbandBasis.textContent = "Egen tjeneste til ruter, uten tale/SMS.";
    tooltip.append(broadbandHeading, broadbandBasis);
    addPlan(offer.mobileBroadband);
  }
  appendComparisonStatus(tooltip, offer);
}

function buildElectricityTooltip(tooltip: HTMLElement, offer: PriceMatchOffer): void {
  tooltip.classList.add("electricity-comparison-tooltip", "cbn-tooltip-details");
  const heading = document.createElement("p");
  heading.className = "electricity-tooltip-heading";
  heading.textContent = "Billigste sammenlignbare avtaler";
  const basis = document.createElement("p");
  basis.className = "electricity-tooltip-basis";
  const e = offer.electricity!;
  basis.textContent = `Total strømpris for ${e.period}, inkl. ${e.scheme === "norgespris" ? `Norgespris (${formatKr(e.energyOrePerKwh)} øre/kWh)` : "spotpris og strømstøtte"}, påslag og månedsgebyr. Regneeksempel ${e.municipality} · ${e.areaCode} · ${e.yearlyKwh.toLocaleString("nb-NO")} kWh/år (${Math.round(e.monthlyKwh).toLocaleString("nb-NO")} kWh denne måneden). Nettleie kommer i tillegg.`;
  tooltip.append(heading, basis);
  const alternatives = (offer.alternatives ?? []).filter((row) => row.electricity !== undefined);
  const sorted = alternatives.filter((plan) => plan.electricity?.comparisonOnly !== true).sort((a, b) => a.amount - b.amount);
  const comparison = alternatives.filter((plan) => plan.electricity?.comparisonOnly === true).sort((a, b) => a.amount - b.amount);
  const addPlan = (plan: PriceMatchAlternative, best = false) => {
    const row = document.createElement("div");
    row.className = "cbn-row cbn-row--details comparison-tooltip-option electricity-tooltip-plan";
    row.classList.toggle("comparison-tooltip-option--best", best);
    const title = document.createElement("span");
    title.textContent = plan.shopName;
    const amount = document.createElement("strong");
    amount.textContent = plan.price;
    const chips = buildElectricityPriceMatchChips({ electricity: plan.electricity!, productName: plan.productName ?? plan.shopName });
    row.append(title, amount, chips);
    const terms = document.createElement("span");
    terms.className = "electricity-tooltip-terms";
    const e = plan.electricity!;
    terms.textContent = [e.guaranteeMonths !== undefined ? `${e.guaranteeMonths} mnd. påslagsgaranti` : undefined,
      e.maximumYearlyKwh !== undefined ? `maks ${e.maximumYearlyKwh.toLocaleString("nb-NO")} kWh/år` : undefined].filter(Boolean).join(" · ");
    if (terms.textContent) row.append(terms);
    if (e.stromstotteMonthlyNok !== undefined) {
      const subsidy = document.createElement("span");
      subsidy.className = "electricity-tooltip-terms";
      subsidy.textContent = `Med vanlig strømstøtte: ~${formatKr(e.stromstotteMonthlyNok)} kr/mnd`;
      row.append(subsidy);
    }
    for (const text of [e.invoiceRequirement, e.conditionsText]) {
      if (!text) continue;
      const condition = document.createElement("span");
      condition.className = "electricity-tooltip-terms";
      condition.textContent = text;
      row.append(condition);
    }
    tooltip.append(row);
  };
  if (sorted.length === 0) {
    const none = document.createElement("p");
    none.textContent = "Ingen sammenlignbare avtaler i dette utvalget.";
    tooltip.append(none);
  }
  sorted.forEach((plan, index) => addPlan(plan, index === 0));
  if (comparison.length > 0) {
    const current = document.createElement("p");
    current.className = "electricity-tooltip-heading";
    current.textContent = `Til sammenligning: ${comparison[0]!.productName}`;
    tooltip.append(current);
    comparison.forEach((plan) => addPlan(plan));
  }
  const terms = document.createElement("p");
  terms.className = "electricity-tooltip-basis";
  terms.textContent = `Viser opptil ${ELECTRICITY_MAX_OFFERS} billigste spotavtaler uten binding eller medlemskrav. Alle garantiperioder er med. Kampanjer er utelatt; øvrige vilkår står ved avtalen. ${e.vatExempt ? "Uten mva. i kommuneeksemplet." : "Inkl. mva."} ${e.scheme === "norgespris" ? "Eksemplet forutsetter at du har valgt Norgespris." : "Estimatet varierer med spotpris og forbruk."}`;
  const source = document.createElement("p");
  source.className = "electricity-tooltip-basis";
  source.textContent = "Kilde: Forbrukerrådets strømprisportal og forbruksprofil. Eventuelt papirfakturagebyr kommer i tillegg.";
  tooltip.append(terms, source);
  appendComparisonStatus(tooltip, offer);
}

function buildFlightPriceMatchTooltip(tooltip: HTMLElement, offer: PriceMatchOffer): void {
  tooltip.classList.add("cbn-tooltip-details");
  const parts = buildPriceMatchTooltip(offer).split(/\n{2,}/);
  const listHeading = (part: string) => /^(Treffliste|Prisgrunnlag|Billigste datoer \([^\n]+\))\n/.test(part);
  if (!parts.some(listHeading) || !offer.alternatives?.length) {
    setTooltipContent(tooltip, [buildPriceMatchTooltip(offer)]);
    return;
  }
  for (const part of parts) {
    if (!listHeading(part)) {
      const section = createTooltipSection(part);
      if (section !== undefined) tooltip.append(section);
      continue;
    }
    const section = document.createElement("div");
    section.className = "offer-tooltip-section";
    const heading = document.createElement("span");
    heading.className = "offer-tooltip-title";
    heading.textContent = part.split("\n")[0]!;
    section.append(heading);
    const limit = offer.dateFlex === undefined ? FLIGHT_TOOLTIP_MAX_ROWS : FLIGHT_DATE_FLEX_TOOLTIP_MAX_ROWS;
    for (const [index, alternative] of offer.alternatives.slice(0, limit).entries()) {
      const row = document.createElement("div");
      row.className = "cbn-row cbn-row--details comparison-tooltip-option flight-tooltip-option";
      row.classList.toggle("comparison-tooltip-option--best", index === 0);
      const name = document.createElement("span");
      name.textContent = alternative.shopName.replace(/:$/, "");
      const price = document.createElement("strong");
      price.textContent = alternative.price;
      row.append(name, price);
      const legs = alternative.flightLegs;
      if (legs !== undefined && legs.length > 0) {
        for (const [legIndex, leg] of legs.entries()) {
          row.append(buildPriceMatchInfoChips(flightLegTooltipChipTexts(leg), flightLegLabel(legIndex, legs.length)));
        }
        const extras = flightTooltipExtraTexts(alternative.platform, legs);
        if (extras.length > 0) row.append(buildPriceMatchInfoChips(extras));
      } else {
        const chips = buildPriceMatchInfoChips(flightTooltipChipTexts(alternative));
        if (chips.childElementCount > 0) row.append(chips);
      }
      section.append(row);
    }
    tooltip.append(section);
  }
}

function attachPriceMatchTooltips(shadowRoot: ShadowRoot, priceMatches: PriceMatchOffer[], tooltipControls: TooltipController): void {
  if (priceMatches.length === 0) return;

  const cards = shadowRoot.querySelectorAll<HTMLElement>(".price-match-section:not(.reviews-section) .price-match-card");
  for (let index = 0; index < priceMatches.length; index++) {
    const card = cards[index];
    const priceMatch = priceMatches[index];
    if (card === undefined || priceMatch === undefined) continue;

    const tooltip = document.createElement("div");
    tooltip.className = "offer-tooltip price-match-tooltip";
    if (priceMatch.mobile !== undefined) buildMobileTooltip(tooltip, priceMatch);
    else if (priceMatch.electricity !== undefined) buildElectricityTooltip(tooltip, priceMatch);
    else if (isFlightPanelRow(priceMatch)) buildFlightPriceMatchTooltip(tooltip, priceMatch);
    else if (priceMatch.travelKind === "hotel") setTooltipContent(tooltip, [buildPriceMatchTooltip(priceMatch)]);
    else buildProductPriceMatchTooltip(tooltip, priceMatch);
    shadowRoot.append(tooltip);
    const row = tooltipControls.addBeside(card, tooltip, "Vis detaljer om prissammenligningen");
    // Share the card's columns while keeping the details button outside its link.
    row.classList.add("price-match-tooltip-row");
    row.classList.toggle("price-match-tooltip-row--with-duration", card.classList.contains("price-match-card--with-duration"));

    bindPanelTooltipHover(card, tooltip, shadowRoot);
  }
}

function bindPanelTooltipHover(card: HTMLElement, tooltip: HTMLElement, shadowRoot: ShadowRoot): void {
  let hideTimer: number | undefined;
  const clearHideTimer = () => {
    if (hideTimer === undefined) return;
    window.clearTimeout(hideTimer);
    hideTimer = undefined;
  };
  const showTooltip = () => {
    clearHideTimer();
    // Tap-opened popovers keep their position while the pointer enters them.
    if (tooltip.classList.contains("cbn-tooltip-open")) return;
    positionTooltipRightOfPanel(tooltip, card, shadowRoot);
    const capped = tooltip.offsetHeight >= Number.parseFloat(getComputedStyle(tooltip).maxHeight) - 1;
    if (capped && tooltip.scrollHeight > tooltip.clientHeight) card.classList.add("cbn-tooltip-scrollable");
  };
  const scheduleHideTooltip = () => {
    clearHideTimer();
    hideTimer = window.setTimeout(() => {
      if (!card.matches(":hover") && !tooltip.matches(":hover")) {
        tooltip.classList.remove("visible");
      }
    }, 120);
  };

  card.addEventListener("mouseenter", showTooltip);
  card.addEventListener("mouseleave", scheduleHideTooltip);
  tooltip.addEventListener("mouseenter", showTooltip);
  tooltip.addEventListener("mouseleave", scheduleHideTooltip);
}


function applyHostOverlayStyle(host: HTMLElement): void {
  host.style.setProperty("background", "transparent", "important");
  host.style.setProperty("border", "0", "important");
  host.style.setProperty("bottom", "16px", "important");
  host.style.setProperty("display", "block", "important");
  host.style.setProperty("height", "0", "important");
  host.style.setProperty("inset", "auto auto 16px 0", "important");
  host.style.setProperty("left", "0", "important");
  host.style.setProperty("margin", "0", "important");
  host.style.setProperty("overflow", "visible", "important");
  host.style.setProperty("padding", "0", "important");
  host.style.setProperty("position", "fixed", "important");
  host.style.setProperty("width", "0", "important");
  host.style.setProperty("z-index", "2147483647", "important");
}
function createSiteIcon(): HTMLImageElement {
  const siteIcon = document.createElement("img");
  siteIcon.className = "site-icon";
  siteIcon.alt = "";
  siteIcon.src = findSiteIconUrl();
  siteIcon.addEventListener("error", () => {
    siteIcon.style.visibility = "hidden";
  });
  return siteIcon;
}
function setCollapsed(
  notice: HTMLElement,
  sideTab: HTMLButtonElement,
  sideTabArrow: HTMLElement,
  collapsed: boolean,
): void {
  notice.classList.toggle("collapsed", collapsed);
  sideTabArrow.textContent = collapsed ? "\u203A" : "\u2039"; // › or ‹
  sideTab.setAttribute(
    "aria-label",
    collapsed ? "Expand cashback offers" : "Collapse cashback offers",
  );
  chrome.storage.local.set({ [COLLAPSED_STORAGE_KEY]: collapsed });
  if (!collapsed) {
    resetExpandedPanelLayout(notice);
  }
}

function resetExpandedPanelLayout(notice: HTMLElement): void {
  const panel = notice.querySelector<HTMLElement>(".panel");
  if (panel === null) return;
  requestAnimationFrame(() => {
    panel.style.height = "auto";
    panel.style.minHeight = "0";
    void panel.offsetHeight;
  });
}

function isCashbackFoundMessage(value: unknown): value is CashbackFoundMessage {
  return (
    isRecord(value) &&
    value.type === "cashback-found" &&
    Array.isArray(value.offers) &&
    value.offers.every(isCashbackOffer)
  );
}
function isCashbackNoneMessage(value: unknown): value is CashbackNoneMessage {
  return isRecord(value) && value.type === "cashback-none";
}
function isOffersForUrlResponse(value: unknown): value is OffersForUrlResponse {
  if (!isRecord(value) || typeof value.ok !== "boolean") {
    return false;
  }
  if (value.ok) {
    return Array.isArray(value.offers) && value.offers.every(isCashbackOffer) &&
      (value.cardOffers === undefined || (Array.isArray(value.cardOffers) && value.cardOffers.every(isCashbackOffer)));
  }
  return typeof value.reason === "string";
}
function isPriceMatchForProductResponse(value: unknown): value is PriceMatchForProductResponse {
  if (!isRecord(value) || typeof value.ok !== "boolean") {
    return false;
  }
  if (value.ok) {
    return (
      (value.offer === undefined || isPriceMatchOffer(value.offer)) &&
      (value.offers === undefined || (Array.isArray(value.offers) && value.offers.every(isPriceMatchOffer)))
    );
  }
  return typeof value.reason === "string";
}
function isPlayStationRegionPricesResponse(value: unknown): value is PlayStationRegionPricesResponse {
  if (!isRecord(value) || typeof value.ok !== "boolean") {
    return false;
  }
  if (value.ok) {
    return value.result === undefined || isPlayStationRegionPriceResult(value.result);
  }
  return typeof value.reason === "string";
}
function isPlayStationRegionPriceResult(value: unknown): value is PlayStationRegionPriceResult {
  return (
    isRecord(value) &&
    typeof value.productId === "string" &&
    typeof value.fetchedAt === "string" &&
    (value.productName === undefined || typeof value.productName === "string") &&
    (value.ratesUpdatedAt === undefined || typeof value.ratesUpdatedAt === "string") &&
    (value.sourceProvider === undefined || value.sourceProvider === "playstation" || value.sourceProvider === "appstoreprice") &&
    (value.sourceName === undefined || typeof value.sourceName === "string") &&
    (value.sourceDetail === undefined || typeof value.sourceDetail === "string") &&
    (value.planName === undefined || typeof value.planName === "string") &&
    (value.availablePlanNames === undefined || (Array.isArray(value.availablePlanNames) && value.availablePlanNames.every((entry) => typeof entry === "string"))) &&
    Array.isArray(value.prices) &&
    value.prices.every(isPlayStationRegionPrice)
  );
}
function isPlayStationRegionPrice(value: unknown): value is PlayStationRegionPrice {
  return (
    isRecord(value) &&
    typeof value.region === "string" &&
    typeof value.countryName === "string" &&
    typeof value.flag === "string" &&
    typeof value.locale === "string" &&
    typeof value.currency === "string" &&
    typeof value.price === "number" &&
    typeof value.formattedPrice === "string" &&
    typeof value.nokAmount === "number" &&
    typeof value.formattedNok === "string" &&
    typeof value.productUrl === "string" &&
    (value.priceHistoryUrl === undefined || typeof value.priceHistoryUrl === "string") &&
    (value.sourceProvider === undefined || value.sourceProvider === "playstation" || value.sourceProvider === "appstoreprice") &&
    (value.sourceName === undefined || typeof value.sourceName === "string") &&
    (value.sourceDetail === undefined || typeof value.sourceDetail === "string") &&
    (value.planName === undefined || typeof value.planName === "string") &&
    (value.planAlternatives === undefined || (Array.isArray(value.planAlternatives) && value.planAlternatives.every(isRegionPricePlanAlternative)))
  );
}
function isRegionPricePlanAlternative(value: unknown): boolean {
  return (
    isRecord(value) &&
    typeof value.planName === "string" &&
    (value.formattedPrice === undefined || typeof value.formattedPrice === "string") &&
    (value.formattedNok === undefined || typeof value.formattedNok === "string") &&
    (value.unavailableReason === undefined || typeof value.unavailableReason === "string")
  );
}
function isPriceMatchOffer(value: unknown): value is PriceMatchOffer {
  return (
    isRecord(value) &&
    (value.electricity === undefined || isElectricityPriceDetails(value.electricity)) &&
    (value.mobile === undefined || isMobilePriceDetails(value.mobile)) &&
    (value.mobileBroadband === undefined || isPriceMatchAlternative(value.mobileBroadband) && value.mobileBroadband.mobile?.category === "broadband") &&
    (value.source === undefined || value.source === "tek" || value.source === "forbrukerradet" || value.source === "prisjakt" || value.source === "godpris" || value.source === "pokepris" || value.source === "klarna" || value.source === "prisradar" || value.source === "isthereanydeal" || value.source === "ggdeals" || value.source === "allkeyshop" || value.source === "taxfree" || value.source === "vinmonopolet" || value.source === "sesum" || value.source === "enhver" || value.source === "kassal" || value.source === "etilbudsavis" || value.source === "finnreise" || value.source === "panflights" || value.source === "momondo" || value.source === "skyscanner" || value.source === "travellink" || value.source === "tripcom") &&
    (value.sourceName === undefined || typeof value.sourceName === "string") &&
    (value.details === undefined || typeof value.details === "string") &&
    (value.matchedCurrentMerchant === undefined || typeof value.matchedCurrentMerchant === "boolean") &&
    (value.matchedExactProduct === undefined || typeof value.matchedExactProduct === "boolean") &&
    typeof value.shopName === "string" &&
    typeof value.price === "string" &&
    typeof value.amount === "number" &&
    (value.sortAmount === undefined || typeof value.sortAmount === "number") &&
    typeof value.currency === "string" &&
    typeof value.productName === "string" &&
    typeof value.productUrl === "string" &&
    (value.offerUrl === undefined || typeof value.offerUrl === "string") &&
    isOptionalHttpsImageUrl(value.imageUrl) &&
    (value.durationText === undefined || typeof value.durationText === "string") &&
    (value.flightLegs === undefined || (Array.isArray(value.flightLegs) && value.flightLegs.every(isFlightLegDetails))) &&
    (value.alternatives === undefined || (Array.isArray(value.alternatives) && value.alternatives.every(isPriceMatchAlternative))) &&
    (value.reviews === undefined || isProductReviews(value.reviews)) &&
    (value.priceHistory === undefined || isDealPriceHistory(value.priceHistory))
  );
}
function isOptionalHttpsImageUrl(value: unknown): boolean {
  return value === undefined || (typeof value === "string" && value.startsWith("https://") && value.length <= 2048);
}
function isFlightLegDetails(value: unknown): value is FlightLegDetails {
  return (
    isRecord(value) &&
    (value.durationMinutes === undefined || typeof value.durationMinutes === "number") &&
    (value.stopCount === undefined || typeof value.stopCount === "number") &&
    (value.route === undefined || typeof value.route === "string") &&
    (value.carriers === undefined || (Array.isArray(value.carriers) && value.carriers.every((carrier) => typeof carrier === "string"))) &&
    (value.timeRange === undefined || typeof value.timeRange === "string")
  );
}
function isPriceMatchAlternative(value: unknown): value is PriceMatchAlternative {
  return (
    isRecord(value) &&
    (value.electricity === undefined || isElectricityPriceDetails(value.electricity)) &&
    (value.mobile === undefined || isMobilePriceDetails(value.mobile)) &&
    (value.productName === undefined || typeof value.productName === "string") &&
    (value.offerUrl === undefined || typeof value.offerUrl === "string") &&
    isOptionalHttpsImageUrl(value.imageUrl) &&
    (value.matchedCurrentMerchant === undefined || typeof value.matchedCurrentMerchant === "boolean") &&
    typeof value.shopName === "string" &&
    typeof value.price === "string" &&
    typeof value.amount === "number" &&
    (value.sortAmount === undefined || typeof value.sortAmount === "number") &&
    typeof value.currency === "string" &&
    (value.platform === undefined || typeof value.platform === "string") &&
    (value.durationText === undefined || typeof value.durationText === "string") &&
    (value.flightLegs === undefined || (Array.isArray(value.flightLegs) && value.flightLegs.every(isFlightLegDetails))) &&
    (value.shippingPrice === undefined || typeof value.shippingPrice === "string") &&
    (value.totalPrice === undefined || typeof value.totalPrice === "string")
  );
}
function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}
function findOffersForHostname(
  cashbackIndex: CashbackIndex,
  hostname: string,
): CashbackOffer[] {
  const normalizedHostname = normalizeHostname(hostname);
  const canonical = DOMAIN_ALIASES[normalizedHostname] ?? normalizedHostname;
  // Also check parent domain when on a CC subdomain: visiting no.jbl.com should find jbl.com
  const ccParentDomains = CC_SUBDOMAINS.flatMap((cc) =>
    normalizedHostname.startsWith(`${cc}.`) ? [normalizedHostname.slice(cc.length + 1)] : []
  );
  const lookupDomains = [
    normalizedHostname,
    ...(canonical !== normalizedHostname ? [canonical] : []),
    ...getAlternateTldDomains(normalizedHostname),
    ...CC_SUBDOMAINS.map((cc) => `${cc}.${normalizedHostname}`),
    ...ccParentDomains,
  ];
  const indexMatches = lookupDomains.flatMap((domain) => {
    return cashbackIndex.domainIndex[domain] ?? [];
  });
  // Only use suffix/child matches if there are no exact matches for the current hostname.
  // This prevents e.g. apple.com offers on music.apple.com (suffixMatches)
  // and music.apple.com offers on apple.com (childDomainMatches).
  const hasExactMatches = (cashbackIndex.domainIndex[normalizedHostname] ?? []).length > 0;
  const suffixMatches = hasExactMatches ? [] : cashbackIndex.offers.filter((offer) => {
    return offer.domains.some((domain) => {
      const normalizedDomain = normalizeDomainInput(domain);
      return (
        normalizedDomain !== normalizedHostname &&
        normalizedHostname.endsWith(`.${normalizedDomain}`)
      );
    });
  });
  const childDomainMatches = hasExactMatches ? [] : cashbackIndex.offers.filter((offer) => {
    return offer.domains.some((domain) => {
      const normalizedDomain = normalizeDomainInput(domain);
      return lookupDomains.some((lookupDomain) => {
        return (
          normalizedDomain !== lookupDomain &&
          normalizedDomain.endsWith(`.${lookupDomain}`)
        );
      });
    });
  });
  return sortOffersByReward(
    uniqueOffers([...indexMatches, ...suffixMatches, ...childDomainMatches]),
  );
}
function normalizeHostname(hostname: string): string {
  const lowerCaseHostname = hostname.trim().toLowerCase();
  const withoutTrailingDot = lowerCaseHostname.endsWith(".")
    ? lowerCaseHostname.slice(0, -1)
    : lowerCaseHostname;
  return withoutTrailingDot.startsWith("www.")
    ? withoutTrailingDot.slice(4)
    : withoutTrailingDot;
}
function normalizeDomainInput(input: string): string {
  const trimmedInput = input.trim();
  const urlLikeInput = trimmedInput.includes("://")
    ? trimmedInput
    : `https://${trimmedInput}`;
  const parsedUrl = parseUrl(urlLikeInput);
  if (parsedUrl !== undefined) {
    return normalizeHostname(parsedUrl.hostname);
  }
  const firstSlashIndex = trimmedInput.indexOf("/");
  const hostPart =
    firstSlashIndex === -1 ? trimmedInput : trimmedInput.slice(0, firstSlashIndex);
  return normalizeHostname(hostPart);
}
const DOMAIN_ALIASES: Record<string, string> = {
  "jbl.com": "no.jbl.com",
};
const COMMON_TLDS = [".com", ".no", ".se", ".dk", ".fi", ".eu"];
const CC_SUBDOMAINS = ["no", "se", "dk", "fi", "de", "fr", "es", "it", "nl", "uk", "us", "eu"];
function getAlternateTldDomains(domain: string): string[] {
  const parts = domain.split(".");
  if (parts.length !== 2) return [];
  const tld = `.${parts[1]}`;
  if (!COMMON_TLDS.includes(tld)) return [];
  const baseName = parts[0];
  return COMMON_TLDS
    .filter((commonTld) => commonTld !== tld)
    .map((commonTld) => `${baseName}${commonTld}`);
}
function parseUrl(input: string): URL | undefined {
  try {
    return new URL(input);
  } catch {
    return undefined;
  }
}
function uniqueOffers(offers: CashbackOffer[]): CashbackOffer[] {
  const byKey = new Map<string, CashbackOffer>();
  for (const offer of offers) {
    const codeSuffix = offer.discountCode !== undefined ? `:${offer.discountCode}` : "";
    const key = offer.provider === "cbn" ? getVisibleOfferKey(offer) : `${offer.provider}:${offer.merchantName.toLowerCase()}${codeSuffix}`;
    const existing = byKey.get(key);
    const newVal = parseRewardValue(offer);
    const existingVal = existing !== undefined ? parseRewardValue(existing) : null;
    const isRange = offer.reward.includes("-");
    const isBetterReward = existingVal === null ||
      rewardKindRank(newVal.kind) > rewardKindRank(existingVal.kind) ||
      (newVal.kind === existingVal.kind && newVal.amount > existingVal.amount);
    if (existing === undefined || isBetterReward || (newVal.amount === existingVal!.amount && isRange && !existing.reward.includes("-"))) {
      byKey.set(key, offer);
    }
  }
  return [...byKey.values()];
}
function sortOffersByReward(offers: CashbackOffer[]): CashbackOffer[] {
  return [...offers].sort((firstOffer, secondOffer) => {
    const firstIsSupport = firstOffer.provider === "cbn";
    const secondIsSupport = secondOffer.provider === "cbn";

    const firstReward = parseRewardValue(firstOffer);
    const secondReward = parseRewardValue(secondOffer);
    const rewardKindSort =
      rewardKindRank(secondReward.kind) - rewardKindRank(firstReward.kind);
    if (rewardKindSort !== 0) return rewardKindSort;
    const rewardAmountSort = secondReward.amount - firstReward.amount;
    if (rewardAmountSort !== 0) return rewardAmountSort;
    if (firstIsSupport !== secondIsSupport) {
      return firstIsSupport ? -1 : 1;
    }
    const merchantSort = firstOffer.merchantName.localeCompare(secondOffer.merchantName);
    if (merchantSort !== 0) return merchantSort;
    return firstOffer.provider.localeCompare(secondOffer.provider);
  });
}
function parseLocalizedNumber(value: string): number {
  const parsedValue = Number.parseFloat(value.replace(",", "."));
  return Number.isFinite(parsedValue) ? parsedValue : 0;
}

function readRewardSortValueNok(offer: CashbackOffer): number | undefined {
  return typeof offer.rewardSortValueNok === "number" && Number.isFinite(offer.rewardSortValueNok)
    ? offer.rewardSortValueNok
    : undefined;
}
function isFlightPanelRow(priceMatch: PriceMatchOffer): boolean {
  return priceMatch.travelKind !== "hotel" &&
    (isFlightSearchPriceMatch(priceMatch) || priceMatch.source === "googleflights");
}

// Flyrader: reisetid og stopp per etappe og eventuelt datoer og datovindu som chiper, med pris
// og kilde til høyre. Passasjerer og filtre står allerede i chipene over radene. Søkets rute er
// lik på alle radene; kjente mellomlandinger vises som «via FRA», og hele ruten står i
// tooltipen. Tur/retur får én linje per etappe. Rader uten andre detaljer beholder ruten.
function buildFlightPriceMatchChips(priceMatch: PriceMatchOffer): HTMLElement {
  const [route, dateWindow] = priceMatch.productName.split(" · ");
  const dateChips = [
    priceMatch.dateFlex !== undefined
      ? formatFlightCompactDateRange(priceMatch.dateFlex.outboundDate, priceMatch.dateFlex.inboundDate)
      : undefined,
    dateWindow,
  ].filter((text): text is string => text !== undefined && text.length > 0);
  // Selgeren (Bravofly, Gotogate …) står i tooltipen; raden viser bare reisen.
  const legChips = priceMatch.flightLegs?.map(flightLegPanelChipTexts);
  if (legChips !== undefined && legChips.length > 0 && legChips.every((chips) => chips.length > 0)) {
    // Med datovindu står hver etappes dato og vindu («25. nov», «±14 d») først på etappens linje.
    const flex = priceMatch.dateFlex;
    const legDates = flex === undefined ? undefined : [
      { date: flex.outboundDate, before: flex.outboundBefore, after: flex.outboundAfter },
      { date: flex.inboundDate, before: flex.inboundBefore, after: flex.inboundAfter },
    ].slice(0, legChips.length);
    if (legDates !== undefined && legDates.every((leg) => leg.date !== undefined)) {
      const datedLegChips = legChips.map((chips, index) => {
        const leg = legDates[index]!;
        return [formatFlightCompactDateRange(leg.date!, undefined), `${formatFlightDateFlexWindow(leg.before, leg.after)} d`, ...chips];
      });
      return buildFlightLegChipLines(datedLegChips);
    }
    // Datovindu uten kjente datoer: egen linje under etappene, så Tur/Retur ikke brytes.
    return buildFlightLegChipLines(legChips, dateChips);
  }
  const details = [...(priceMatch.durationText?.split(" · ") ?? []), ...dateChips];
  return buildPriceMatchInfoChips(details.length > 0 ? details : [route]);
}

// Én chiplinje per etappe. sharedLastLine står på egen linje under etappene, med samme
// innrykk som etappenes chips.
function buildFlightLegChipLines(legChips: string[][], sharedLastLine: string[] = []): HTMLElement {
  if (legChips.length === 1 && sharedLastLine.length === 0) return buildPriceMatchInfoChips(legChips[0]!);
  const lines = document.createElement("span");
  lines.className = "price-match-leg-lines";
  for (const [index, chips] of legChips.entries()) {
    lines.append(buildPriceMatchInfoChips(chips, flightLegLabel(index, legChips.length)));
  }
  if (sharedLastLine.length > 0) {
    const sharedLine = buildPriceMatchInfoChips(sharedLastLine);
    if (legChips.length > 1) sharedLine.classList.add("price-match-chip-line--leg");
    lines.append(sharedLine);
  }
  return lines;
}

function buildPriceMatchInfoChips(texts: (string | undefined)[], label?: string): HTMLElement {
  const chips = document.createElement("span");
  chips.className = "price-match-chip-line";
  if (label !== undefined) {
    const labelElement = document.createElement("span");
    labelElement.className = "price-match-leg-label";
    labelElement.textContent = label;
    chips.classList.add("price-match-chip-line--leg");
    chips.append(labelElement);
  }
  for (const text of texts) {
    if (text === undefined || text.length === 0) continue;
    const chip = document.createElement("span");
    chip.className = "cbn-chip cbn-chip--muted price-match-info-chip";
    chip.textContent = text;
    chips.append(chip);
  }
  return chips;
}

// Velges én gang per side, ellers bytter annonsen hver gang panelet tegnes på nytt.
const supportAdvertisementDraw = Math.random();

function buildElectricityPriceMatchChips(priceMatch: Pick<PriceMatchOffer, "electricity" | "productName">): HTMLElement {
  const e = priceMatch.electricity!;
  return buildPriceMatchInfoChips([e.areaCode, e.municipality, `${formatKr(e.monthlyFeeNok)} kr/mnd gebyr`, `${formatKr(e.addonOrePerKwh)} øre/kWh påslag`, priceMatch.productName]);
}

// The shop's own product rating on the page the reader is on (JSON-LD aggregateRating, or
// schema.org microdata), shown with the other buyers. Read from the page, no request.
function readCurrentPageUserRating(): UserRating | undefined {
  const host = window.location.hostname;
  // Norwegian shops: a .no host, or a Norwegian page on a .com shop (lyko.com/no, lang="nb").
  const norwegianPage = /\.no$/.test(host) || /^(nb|nn|no)\b/i.test(document.documentElement.lang) || /^\/no(\/|$)/.test(window.location.pathname);
  if (!norwegianPage) return undefined;
  const sourceName = hostnameDisplayLabel(host);
  const scripts = [...document.querySelectorAll('script[type="application/ld+json"]')].map((script) => script.outerHTML).join("");
  const fromLd = readJsonLdUserRating(scripts, `store:${host}`, sourceName, window.location.href.split("#")[0]!);
  if (fromLd !== undefined) return fromLd;
  const block = document.querySelector('[itemprop="aggregateRating"]');
  const read = (prop: string) => {
    const element = block?.querySelector(`[itemprop="${prop}"]`);
    return element === null || element === undefined ? undefined : Number((element.getAttribute("content") ?? element.textContent ?? "").trim().replace(",", "."));
  };
  const score = read("ratingValue");
  const count = read("reviewCount") ?? read("ratingCount");
  const maxScore = read("bestRating") ?? 5;
  if (score === undefined || count === undefined || !Number.isInteger(count) || count <= 0 || toHundredScale(score, maxScore) === undefined) return undefined;
  return { source: `store:${host}`, sourceName, score, maxScore, count, url: window.location.href.split("#")[0]! };
}

function addCurrentPageUserRating(priceMatches: PriceMatchOffer[]): void {
  const first = priceMatches[0];
  const rating = first === undefined ? undefined : readCurrentPageUserRating();
  if (first === undefined || rating === undefined || priceMatches.some((offer) => offer.reviews?.users?.some((user) => user.source === rating.source))) return;
  priceMatches[0] = { ...first, reviews: { ...first.reviews, users: [...(first.reviews?.users ?? []), rating] } };
}

const REVIEWS_COLLAPSED_KEY = "cashback-varsler-reviews-collapsed";

// «Anmeldelser»: norske tester og kjøpervurderinger fra prismatch-kildene, med en knapp som
// kopierer en ferdig ledetekst til brukerens egen AI-assistent. Vi sender ingenting selv.
function buildReviewsSection(summary: ProductReviewSummary, priceMatch: PriceMatchOffer | undefined, sources: PriceMatchOffer[], trustpilot?: TrustpilotResult): HTMLElement {
  const section = document.createElement("div");
  section.className = "price-match-section reviews-section";
  const toggle = document.createElement("button");
  toggle.className = "cbn-button cbn-button--quiet price-match-toggle";
  toggle.type = "button";
  const arrow = document.createElement("span");
  arrow.className = "price-match-toggle-arrow";
  arrow.textContent = "\u25BC";
  const label = document.createElement("span");
  label.textContent = "Vurderinger";
  toggle.append(arrow, label);
  toggle.addEventListener("click", () => {
    const collapsed = section.classList.toggle("collapsed");
    chrome.storage.local.set({ [REVIEWS_COLLAPSED_KEY]: collapsed });
  });
  try {
    chrome.storage.local.get(REVIEWS_COLLAPSED_KEY, (stored) => {
      if (stored?.[REVIEWS_COLLAPSED_KEY] === true) section.classList.add("collapsed");
    });
  } catch { /* storage unavailable: stay open */ }

  // Same look as the price match: one row per source with its badge, tests first, then buyers.
  // The details (each test, scales, counts, method) are in the tooltips.
  const header = document.createElement("div");
  header.className = "price-match-header";
  const titleRow = document.createElement("span");
  titleRow.className = "reviews-title-row";
  titleRow.append(toggle);
  // «Kopier til AI» sits under the rows, out of the way, and hides with them.
  const footer = document.createElement("div");
  footer.className = "reviews-footer";
  footer.append(buildReviewCopyButton(summary, priceMatch, trustpilot?.status === "ok" ? trustpilot.profile : sources.find((offer) => offer.reviews?.store)?.reviews?.store));
  header.append(titleRow);

  // Three rows with the average on the row and every source in the tooltip, like a review
  // aggregator: the shop (its users' rating of service), buyers of the product, professional tests.
  // Chip lines on the rows and in the tooltips, like the flight price match.
  // Rows: the product (its buyers), expert tests, then the shop. The product and shop rows are
  // titled by name; the sources are chips.
  const rows: HTMLAnchorElement[] = [];
  const storeRows: HTMLAnchorElement[] = [];
  // The page's own product name; the cheapest match can be another product entirely.
  const productTitle = (extractProductPageMeta()?.searchTerm ?? sources.find((offer) => offer.source === "prisjakt" || offer.source === "klarna")?.productName ??
    priceMatch?.productName ?? readCurrentPageUserRating()?.productName ?? document.title)
    // Drop a trailing site name ("PlayStation 5 Pro-konsoll - Power.no").
    .replace(/\s+[-|–]\s+[^-|–]*\.(?:no|com)\s*$/i, "").trim().slice(0, 160);
  const storeTitle = sources.flatMap((offer) => offer.reviews?.store ? [offer.reviews.store.shopName] : [])[0] ??
    (trustpilot?.status === "ok" ? trustpilot.profile.shopName : hostnameDisplayLabel(CURRENT_HOST));
  const stores = sources.flatMap((offer) => offer.reviews?.store ? [{ offer, store: offer.reviews.store }] : []);
  const profile = trustpilot?.status === "ok" ? trustpilot.profile : undefined;
  // Every rating of the shop on one 0–100 scale; the row shows the average weighted by count.
  const shopRatings = [...stores.map(({ store }) => store), ...(profile ? [profile] : [])];
  if (shopRatings.length > 0 || trustpilot) {
    const shopName = shopRatings[0]?.shopName;
    const count = shopRatings.reduce((sum, rating) => sum + rating.count, 0);
    const score = count > 0 ? Math.round(shopRatings.reduce((sum, rating) => sum + (toHundredScale(rating.score, rating.maxScore) ?? 0) * rating.count, 0) / count) : undefined;
    const tip: ReviewTooltip = {
      title: `${storeTitle}: om butikken`,
      note: "Hva kundene mener om butikken: service, levering og retur. Ikke produktet. Snittet er vektet etter antall vurderinger.",
      items: stores.map(({ offer, store }) => ({ name: getPriceMatchSourceName(offer), url: store.url, score: toHundredScale(store.score, store.maxScore) ?? 0,
        chips: [`${formatReviewScore(store.score, store.maxScore)}${store.maxScore === 5 ? " stjerner" : ""}`, formatRatingCount(store.count)] })),
    };
    const storeSources = stores.map(({ offer }) => getPriceMatchSourceName(offer));
    if (profile) {
      const updated = new Date(trustpilot!.checkedAt).toLocaleString("nb-NO", { dateStyle: "short", timeStyle: "short" });
      storeSources.push("Trustpilot");
      tip.note += ` Trustpilot oppdatert ${updated}.${profile.warning ? ` ${profile.warning}` : ""}`;
      // Same design as the other sources: name, 0–100 score and chips. No individual reviews.
      tip.items.push({ name: "Trustpilot", url: profile.url, score: toHundredScale(profile.score, 5) ?? 0,
        chips: [`${formatReviewScore(profile.score, 5)} stjerner`, formatRatingCount(profile.count)] });
    } else if (trustpilot) {
      // Not fetched yet: the tooltip has the link; the row stays one line.
      tip.note += " Trustpilot svarte ikke automatisk. Åpne profilen under, så hentes vurderingen og vises her når du går tilbake til butikken.";
      tip.action = { label: "Hent vurdering fra Trustpilot", url: trustpilot.profileUrl };
    }
    // The shop is another kind of rating than the product: its own row after a gap, «Om butikken».
    const chips = ["Om butikken", ...compactSourceChips(storeSources), ...(count > 0 ? [formatRatingCount(count)] : [])];
    const storeRow = buildReviewRow(storeTitle, chips, score, stores[0]?.store.url ?? profile?.url ?? trustpilot!.profileUrl, tip);
    storeRow.classList.add("reviews-row--store");
    storeRow.dataset.storeReviewSource = trustpilot ? "trustpilot" : stores[0]?.store.source ?? "";
    if (trustpilot) storeRow.dataset.storeReviewStatus = trustpilot.status;
    storeRows.push(storeRow);
  }
  // Comparison sites first, then the shops' own ratings (source "store:<host>").
  const buyerName = (offer: PriceMatchOffer, user: { source: string; sourceName: string }) => user.source.startsWith("store:") ? user.sourceName : getPriceMatchSourceName(offer);
  const seenBuyers = new Set<string>();
  const buyers = sources.flatMap((offer) => (offer.reviews?.users ?? []).map((user) => ({ offer, user })))
    .filter(({ user }) => !seenBuyers.has(user.source) && Boolean(seenBuyers.add(user.source)))
    // Best score first, then the most ratings.
    .sort((a, b) => (toHundredScale(b.user.score, b.user.maxScore) ?? 0) - (toHundredScale(a.user.score, a.user.maxScore) ?? 0) || b.user.count - a.user.count);
  if (buyers.length > 0) {
    const count = buyers.reduce((sum, item) => sum + item.user.count, 0);
    const score = Math.round(buyers.reduce((sum, item) => sum + (toHundredScale(item.user.score, item.user.maxScore) ?? 0) * item.user.count, 0) / count);
    // The title says what is rated, the first chip who rates it.
    rows.push(buildReviewRow(productTitle, ["Kjøpere", formatRatingCount(count), ...compactSourceChips(buyers.map(({ offer, user }) => buyerName(offer, user).split(",")[0]!))], score, buyers[0]!.user.url, {
      title: `${productTitle}: kjøpere`,
      note: "Hva norske kjøpere mener om produktet. Snittet er vektet etter antall vurderinger.",
      // Like the price match: the product found at the source on top, the source as the first chip.
      items: buyers.map(({ offer, user }) => ({ name: user.productName ?? buyerName(offer, user), url: user.url, score: toHundredScale(user.score, user.maxScore) ?? 0,
        chips: [...(user.productName ? [buyerName(offer, user)] : []), `${formatReviewScore(user.score, user.maxScore)} stjerner`, formatRatingCount(user.count), ...(user.source === "klarna" ? ["Bare norske"] : [])] })),
    }));
  }
  const seenTests = new Set<string>();
  const tests = sources.flatMap((offer) => (offer.reviews?.critics ?? []).map((critic) => ({ offer, critic }))).filter(({ critic }) => {
    const key = `${critic.site.toLowerCase()}|${Math.round(toHundredScale(critic.score, critic.maxScore) ?? -1)}`;
    if (seenTests.has(key)) return false;
    seenTests.add(key);
    return true;
  }).sort((a, b) => (toHundredScale(b.critic.score, b.critic.maxScore) ?? 0) - (toHundredScale(a.critic.score, a.critic.maxScore) ?? 0));
  if (tests.length > 0) {
    const score = Math.round(tests.reduce((sum, { critic }) => sum + (toHundredScale(critic.score, critic.maxScore) ?? 0), 0) / tests.length);
    const via = tests[0]!.offer;
    rows.push(buildReviewRow(productTitle, ["Eksperter", `${tests.length} ${tests.length === 1 ? "test" : "tester"}`, ...compactSourceChips(tests.map(({ critic }) => critic.site))], score,
      via.source === "godpris" ? `${via.productUrl}#tester` : via.productUrl, {
        title: `${productTitle}: eksperttester`,
        note: "Norske tester, omregnet til 0–100.",
        // Link to the comparison page that listed the test when we found it there.
        items: tests.map(({ critic }) => ({ name: critic.title ? critic.title.replace(/^[<\s]+/, "") : critic.site, url: critic.foundAt ?? critic.url, score: toHundredScale(critic.score, critic.maxScore) ?? 0,
          chips: [...(critic.title ? [critic.site] : []), formatReviewScore(critic.score, critic.maxScore)], ...(critic.quote ? { quote: critic.quote } : {}) })),
      }));
  }
  section.append(header, ...rows, ...storeRows, footer);
  return section;
}

// Small copy button beside the «Anmeldelser» heading, like the code copy buttons.
function buildReviewCopyButton(summary: ProductReviewSummary, priceMatch: PriceMatchOffer | undefined, store?: StoreRating): HTMLButtonElement {
  const copy = document.createElement("button");
  copy.type = "button";
  copy.className = "cbn-button cbn-button--quiet copy-code-btn reviews-copy";
  const copyLabel = () => { copy.innerHTML = `${COPY_ICON_SVG}<span>Kopier til AI</span>`; };
  copyLabel();
  copy.setAttribute("aria-label", "Kopier til AI-oppsummering");
  copy.dataset.reviewHoverTip = JSON.stringify([
    "## Kopier til AI-oppsummering\nLim inn i Claude, ChatGPT eller en annen AI-assistent du bruker, og få en oppsummert side om produktet.",
    "## Dette kopieres\nProduktet og prisen\nPoengsummene og hver kilde med lenke\nSitater fra testene\nInstruksjoner: bare norske kilder, kilde ved hver påstand, ikke finne på noe",
    "## Svaret du får\nDet folk liker best\nVanlige problemer og klager\nHvem produktet passer for\nUenighet mellom testere og kjøpere\nHva du bør sjekke før kjøp",
    "Vi sender ingenting til noen AI selv.",
  ]);
  copy.addEventListener("click", (event) => {
    event.stopPropagation();
    const prompt = buildReviewAiPrompt({
      productName: priceMatch?.productName ?? document.title,
      ...(priceMatch ? { price: priceMatch.price, shopName: priceMatch.shopName } : {}),
      pageUrl: window.location.href,
      summary,
      ...(store ? { store } : {}),
      date: new Date().toLocaleDateString("nb-NO", { day: "numeric", month: "short", year: "numeric" }),
    });
    void navigator.clipboard.writeText(prompt).then(() => {
      copy.innerHTML = `${CHECK_ICON_SVG}<span>Kopiert</span>`;
      copy.setAttribute("aria-label", "Kopiert – lim inn i AI-assistenten");
      window.setTimeout(() => {
        copyLabel();
        copy.setAttribute("aria-label", "Kopier til AI-oppsummering");
      }, 1500);
    });
  });
  return copy;
}

function formatRatingCount(count: number): string {
  return `${count.toLocaleString("nb-NO")} ${count === 1 ? "vurdering" : "vurderinger"}`;
}

function formatReviewScore(score: number, maxScore: number): string {
  return `${String(Number(score.toFixed(2))).replace(".", ",")} av ${String(maxScore).replace(".", ",")}`;
}


function attachReviewTooltips(shadowRoot: ShadowRoot, tooltipControls: TooltipController): void {
  for (const element of shadowRoot.querySelectorAll<HTMLElement>(".reviews-section [data-review-hover-tip]")) {
    const tooltip = document.createElement("div");
    tooltip.className = "bonus-chip-tooltip";
    setTooltipContent(tooltip, JSON.parse(element.dataset.reviewHoverTip!) as string[]);
    shadowRoot.append(tooltip);
    element.addEventListener("mouseenter", () => showChipTooltipRightOfPanel(tooltip, element, shadowRoot));
    element.addEventListener("mouseleave", () => tooltip.classList.remove("visible"));
  }
  for (const element of shadowRoot.querySelectorAll<HTMLElement>(".reviews-section .reviews-store-chip")) {
    const tip = reviewTooltips.get(element);
    if (tip === undefined) continue;
    const tooltip = document.createElement("div");
    tooltip.className = "offer-tooltip price-match-tooltip";
    buildReviewTooltipContent(tooltip, tip);
    shadowRoot.append(tooltip);
    bindPanelTooltipHover(element, tooltip, shadowRoot);
  }
  for (const element of shadowRoot.querySelectorAll<HTMLElement>(".reviews-section .reviews-row")) {
    const tip = reviewTooltips.get(element);
    if (tip === undefined) continue;
    const tooltip = document.createElement("div");
    tooltip.className = "offer-tooltip price-match-tooltip";
    buildReviewTooltipContent(tooltip, tip);
    shadowRoot.append(tooltip);
    const row = tooltipControls.addBeside(element, tooltip, "Vis kildene");
    if (element.classList.contains("price-match-card")) {
      row.classList.add("price-match-tooltip-row");
      bindPanelTooltipHover(element, tooltip, shadowRoot);
    } else {
      bindPanelTooltipHover(row, tooltip, shadowRoot);
    }
  }
}

// The row names its first source and how many more ("Lyko", "+2"); the tooltip lists them all.
function compactSourceChips(names: string[]): string[] {
  const unique = [...new Set(names)];
  return unique.length === 0 ? [] : [unique[0]!, ...(unique.length > 1 ? [`+${unique.length - 1}`] : [])];
}

// Comparison sites first, in the price match's order, then shops.
function reviewSourceRank(offer: PriceMatchOffer): number {
  return ["prisjakt", "prisradar", "klarna", "godpris"].indexOf(offer.source ?? "") >>> 0;
}

type ReviewTooltip = { title: string; note: string; action?: { label: string; url: string }; items: Array<{ name: string; score: number; scoreLabel?: string; chips: string[]; quote?: string; url?: string }> };
const reviewTooltips = new WeakMap<HTMLElement, ReviewTooltip>();

function buildReviewScoreBox(score: number, className = "price-match-price", label?: string): HTMLElement {
  const box = document.createElement("span");
  const rounded = Math.round(score);
  box.className = `${className} review-score review-score--${getReviewScoreLevel(rounded)}`;
  box.textContent = label ?? String(rounded);
  return box;
}

function buildReviewRow(name: string, chips: string[], score: number | undefined, url: string, tip: ReviewTooltip, scoreLabel?: string): HTMLAnchorElement {
  const row = document.createElement("a");
  row.className = "cbn-row price-match-card reviews-row";
  row.href = url;
  row.target = "_blank";
  row.rel = "noreferrer";
  const title = document.createElement("span");
  title.className = "price-match-title";
  const product = document.createElement("span");
  product.className = "price-match-product";
  product.textContent = name;
  // The count always sits just left of the score (the price column), the sources as chips.
  const isCount = (chip: string) => /^\d[\d\s\u00a0]* (vurderinger|vurdering|tester|test)$/.test(chip);
  title.append(product, buildPriceMatchInfoChips(chips.filter((chip) => !isCount(chip))));
  const count = document.createElement("span");
  count.className = "price-match-price reviews-count";
  count.textContent = chips.find(isCount) ?? "";
  row.append(title, count);
  if (score !== undefined) row.append(buildReviewScoreBox(score, "review-score-box", scoreLabel));
  reviewTooltips.set(row, tip);
  return row;
}

// Rows like the flight tooltip: source and score, then its chips and an optional quote.
function buildReviewTooltipContent(tooltip: HTMLElement, tip: ReviewTooltip): void {
  tooltip.classList.add("cbn-tooltip-details");
  const section = document.createElement("div");
  section.className = "offer-tooltip-section";
  const heading = document.createElement("span");
  heading.className = "offer-tooltip-title";
  heading.textContent = tip.title;
  const note = document.createElement("span");
  note.className = "tooltip-content-note";
  note.textContent = tip.note;
  section.append(heading, note);
  if (tip.action) {
    const link = document.createElement("a");
    link.className = "cbn-button cbn-button--quiet";
    link.href = tip.action.url;
    link.target = "_blank";
    link.rel = "noreferrer";
    link.textContent = tip.action.label;
    section.append(link);
  }
  for (const item of tip.items) {
    const row = document.createElement("div");
    row.className = "cbn-row cbn-row--details comparison-tooltip-option review-tooltip-option";
    const name = document.createElement(item.url ? "a" : "span");
    if (name instanceof HTMLAnchorElement && item.url) {
      name.href = item.url;
      name.target = "_blank";
      name.rel = "noreferrer";
    }
    name.textContent = item.name;
    row.append(name, buildReviewScoreBox(item.score, "review-tooltip-score", item.scoreLabel), buildPriceMatchInfoChips(item.chips));
    if (item.quote) {
      const quote = document.createElement("span");
      quote.className = "tooltip-content-note review-tooltip-quote";
      quote.textContent = `«${item.quote}»`;
      row.append(quote);
    }
    section.append(row);
  }
  tooltip.append(section);
}

// Lowest registered price at the source, as two short lines left of the price and chip.
function buildPriceMatchHistoryNote(priceMatch: PriceMatchOffer): HTMLElement | undefined {
  if (priceMatch.priceHistory === undefined) return undefined;
  const note = describePriceHistory(priceMatch.amount, priceMatch.priceHistory, getPriceMatchSourceName(priceMatch));
  if (note === undefined) return undefined;
  // Same chips as /tilbud (src/shared/UI.md): green at the low, amber above it.
  const element = document.createElement("span");
  element.className = "price-match-history";
  element.title = note.title;
  const value = document.createElement("span");
  value.className = `cbn-chip cbn-chip--highlight${note.atLow ? "" : " cbn-chip--warning"}`;
  value.textContent = note.value;
  element.append(value);
  if (note.label !== undefined) {
    const label = document.createElement("span");
    label.textContent = note.label;
    element.append(label);
  }
  return element;
}

function buildSearchSpinner(className: string): HTMLElement {
  const spinner = document.createElement("span");
  spinner.className = className;
  spinner.setAttribute("aria-hidden", "true");
  return spinner;
}

// A source that has not answered yet: its own row with its chip, like the flight sources.
function buildPendingPriceMatchRow(source: string): HTMLElement {
  const sourceOnly = { source } as PriceMatchOffer; // name and color depend only on the source
  const row = document.createElement("div");
  row.className = "cbn-row price-match-card price-match-card--updating price-match-pending";
  row.setAttribute("role", "status");
  const label = document.createElement("span");
  label.className = "price-match-pending-label";
  label.textContent = "Søker…";
  const chip = document.createElement("span");
  chip.className = `cbn-chip provider-badge provider-${getPriceMatchProviderClass(sourceOnly)}`;
  chip.textContent = getPriceMatchSourceName(sourceOnly);
  row.title = `Venter på svar fra ${chip.textContent}`;
  row.append(label, chip);
  syncPriceMatchProgressAnimation(row);
  return row;
}

function buildLoadingReviewsSection(): HTMLElement {
  const section = document.createElement("div");
  section.className = "price-match-section reviews-section reviews-section--loading";
  const header = document.createElement("div");
  header.className = "price-match-header";
  const title = document.createElement("span");
  title.className = "price-match-toggle reviews-loading-title";
  title.textContent = "Vurderinger";
  title.append(buildSearchSpinner("price-match-spinner"));
  header.append(title);
  const row = document.createElement("div");
  row.className = "cbn-row price-match-card price-match-card--updating price-match-searching";
  row.setAttribute("role", "status");
  row.textContent = "Henter vurderinger og prishistorikk…";
  syncPriceMatchProgressAnimation(row);
  section.append(header, row);
  return section;
}

function buildPriceMatchCard(priceMatch: PriceMatchOffer, isBest = false): HTMLAnchorElement {
  const priceMatchCard = document.createElement("a");
  priceMatchCard.className = "cbn-row price-match-card";
  if (isBest) {
    priceMatchCard.classList.add("price-match-card--best");
  }
  priceMatchCard.href = priceMatch.productUrl;
  priceMatchCard.target = "_blank";
  priceMatchCard.rel = "noreferrer";

  const priceMatchTitle = document.createElement("span");
  priceMatchTitle.className = "price-match-title";
  const priceMatchProduct = document.createElement("span");
  priceMatchProduct.className = "price-match-product";
  priceMatchProduct.textContent = priceMatch.productName;
  const priceMatchShop = document.createElement("span");
  priceMatchShop.className = "price-match-shop";
  priceMatchShop.textContent = [
    priceMatch.dateFlex === undefined
      ? priceMatch.shopName
      : `${formatFlightCompactDateRange(priceMatch.dateFlex.outboundDate, priceMatch.dateFlex.inboundDate)} · ${priceMatch.shopName}`,
  ].filter((part): part is string => part !== undefined).join(" · ");
  priceMatchTitle.append(priceMatchProduct, priceMatchShop);

  const priceMatchPrice = document.createElement("span");
  priceMatchPrice.className = "price-match-price";
  const currentMomondoVisibleBestPrice = priceMatch.source === "momondo" && priceMatch.dateFlex === undefined &&
    priceMatch.amount < FLIGHT_STATIC_PRICE_SORT_AMOUNT
    ? readCurrentMomondoVisibleBestPriceForCurrentPage()
    : undefined;
  priceMatchPrice.textContent = currentMomondoVisibleBestPrice === undefined
    ? priceMatch.price
    : formatNokFlightPrice(currentMomondoVisibleBestPrice);
  if (priceMatch.searchIncomplete === true) {
    priceMatchCard.classList.add("price-match-card--updating");
    syncPriceMatchProgressAnimation(priceMatchCard);
    priceMatchCard.title = "Søket pågår fortsatt – prisen kan bli oppdatert";
  }

  const priceMatchBadge = document.createElement("span");
  priceMatchBadge.className = `cbn-chip provider-badge provider-${getPriceMatchProviderClass(priceMatch)}`;
  priceMatchBadge.textContent = getPriceMatchSourceName(priceMatch);

  if (isFlightPanelRow(priceMatch) || priceMatch.electricity !== undefined || priceMatch.mobile !== undefined) {
    priceMatchCard.classList.add("price-match-card--chips");
    const chips = priceMatch.mobile !== undefined ? buildMobilePriceMatchChips(priceMatch.mobile, priceMatch.productName) : priceMatch.electricity !== undefined ? buildElectricityPriceMatchChips(priceMatch) : buildFlightPriceMatchChips(priceMatch);
    const side = document.createElement("span");
    side.className = "price-match-side";
    if (priceMatch.amount >= FLIGHT_STATIC_PRICE_SORT_AMOUNT) side.classList.add("price-match-side--inline");
    side.append(priceMatchPrice, priceMatchBadge);
    priceMatchCard.append(chips, side);
    return priceMatchCard;
  }

  if (priceMatch.travelKind !== "hotel") {
    priceMatchCard.classList.add("price-match-card--chips", "price-match-card--product");
    const main = document.createElement("span");
    main.className = "price-match-title";
    const bestAlternative = priceMatch.alternatives?.find((a) => a.shopName === priceMatch.shopName && a.amount === priceMatch.amount);
    main.append(priceMatchProduct, buildProductPriceMatchChips(bestAlternative ?? priceMatch));
    const side = document.createElement("span");
    side.className = "price-match-side";
    side.append(priceMatchPrice, priceMatchBadge);
    const history = buildPriceMatchHistoryNote(priceMatch);
    priceMatchCard.append(main, ...(history ? [history] : []), side);
    return priceMatchCard;
  }

  const hasDuration = priceMatch.durationText !== undefined && priceMatch.durationText.length > 0;
  if (hasDuration) {
    const priceMatchDuration = document.createElement("span");
    priceMatchDuration.className = "price-match-duration";
    priceMatchDuration.textContent = priceMatch.durationText ?? "";
    priceMatchCard.classList.add("price-match-card--with-duration");
    priceMatchCard.append(priceMatchTitle, priceMatchDuration, priceMatchPrice, priceMatchBadge);
  } else {
    priceMatchCard.append(priceMatchTitle, priceMatchPrice, priceMatchBadge);
  }
  return priceMatchCard;
}
function buildRegionPriceCard(regionPrice: PlayStationRegionPrice, isBest = false): HTMLDivElement {
  const regionPriceCard = document.createElement("div");
  regionPriceCard.className = "cbn-row region-price-card";
  if (isBest) regionPriceCard.classList.add("region-price-card--best");

  const regionPriceMain = document.createElement("a");
  regionPriceMain.className = "region-price-main";
  regionPriceMain.href = regionPrice.productUrl;
  regionPriceMain.target = "_blank";
  regionPriceMain.rel = "noreferrer";
  if (regionPrice.sourceProvider !== "appstoreprice") {
    regionPriceMain.title = `Åpne ${regionPrice.countryName} i PlayStation Store`;
  }

  const regionPriceTitle = document.createElement("span");
  regionPriceTitle.className = "region-price-title";
  const regionPriceCountry = document.createElement("span");
  regionPriceCountry.className = "region-price-country";
  regionPriceCountry.textContent = `${regionPrice.flag} ${regionPrice.countryName}`;
  const regionPriceNative = document.createElement("span");
  regionPriceNative.className = "region-price-native";
  regionPriceNative.textContent = regionPrice.formattedPrice;
  regionPriceTitle.append(regionPriceCountry, regionPriceNative);

  const regionPriceNok = document.createElement("span");
  regionPriceNok.className = "region-price-nok";
  regionPriceNok.textContent = regionPrice.formattedNok;

  regionPriceMain.append(regionPriceTitle, regionPriceNok);
  regionPriceCard.append(regionPriceMain);

  const secondaryLinks = getRegionPriceSecondaryLinks(regionPrice);
  if (secondaryLinks.length > 0) {
    regionPriceCard.classList.add("region-price-card-with-action");
    const regionPriceActions = document.createElement("span");
    regionPriceActions.className = "region-price-actions";
    for (const secondaryLink of secondaryLinks) {
      const regionPriceAction = document.createElement("a");
      regionPriceAction.className = `cbn-chip provider-badge provider-${secondaryLink.provider} region-price-action`;
      regionPriceAction.href = secondaryLink.url;
      regionPriceAction.target = "_blank";
      regionPriceAction.rel = "noreferrer";
      if (secondaryLink.title !== undefined) {
        regionPriceAction.title = secondaryLink.title;
      }
      regionPriceAction.textContent = secondaryLink.label;
      regionPriceActions.append(regionPriceAction);
    }
    regionPriceCard.append(regionPriceActions);
  }
  return regionPriceCard;
}
type RegionPriceSecondaryLink = {
  label: string;
  provider: "gcdeals" | "ggdeals" | "psprices" | "appstoreprice";
  title?: string;
  url: string;
};
function getRegionPriceSecondaryLinks(
  regionPrice: PlayStationRegionPrice,
): RegionPriceSecondaryLink[] {
  if (regionPrice.sourceProvider === "appstoreprice") {
    return [{
      label: regionPrice.sourceName ?? "AppStorePrice",
      provider: "appstoreprice",
      url: regionPrice.productUrl,
    }];
  }

  if (regionPrice.region === "NO") {
    if (regionPrice.priceHistoryUrl === undefined) return [];
    return [{
      label: "psprices",
      provider: "psprices",
      title: "Åpne norsk prishistorikk hos PSPrices",
      url: regionPrice.priceHistoryUrl,
    }];
  }
  return [
    {
      label: "GC Deals",
      provider: "gcdeals",
      title: `Finn PSN-gavekort for ${regionPrice.countryName} hos GC Deals`,
      url: PSN_GC_DEALS_GIFT_CARD_REGION_URLS[regionPrice.region] ?? PSN_GC_DEALS_GIFT_CARD_URL,
    },
    {
      label: "GG Deals",
      provider: "ggdeals",
      title: `Finn PSN-gavekort for ${regionPrice.countryName} hos GG Deals`,
      url: PSN_GG_DEALS_GIFT_CARD_REGION_URLS[regionPrice.region] ?? PSN_GG_DEALS_GIFT_CARD_URL,
    },
  ];
}
function buildRegionPriceTooltipParts(
  regionPrice: PlayStationRegionPrice,
  regionPrices: PlayStationRegionPriceResult,
): string[] {
  if (regionPrice.sourceProvider === "appstoreprice") {
    return buildAppStorePriceRegionPriceTooltipParts(regionPrice, regionPrices);
  }

  return [buildRegionPricesTooltip(regionPrices)];
}
function buildAppStorePriceRegionPriceTooltipParts(
  regionPrice: PlayStationRegionPrice,
  regionPrices: PlayStationRegionPriceResult,
): string[] {
  const sourceName = regionPrice.sourceName ?? regionPrices.sourceName ?? "AppStorePrice";
  const planName = regionPrice.planName ?? regionPrices.planName ?? "valgt plan";
  const planAlternatives = regionPrice.planAlternatives?.slice(0, 10) ?? [];
  const planLines = planAlternatives.length > 0
    ? planAlternatives.map((alternative) => `- ${formatRegionPricePlanAlternative(alternative, regionPrice.countryName)}`)
    : [`- ${planName}: ${regionPrice.formattedNok} (${regionPrice.formattedPrice})`];
  const rateLine = regionPrices.ratesUpdatedAt !== undefined ? `FX: ${regionPrices.ratesUpdatedAt}` : "FX: live NOK conversion";

  return [
    `${regionPrice.flag} ${regionPrice.countryName}: ${planName} = ${regionPrice.formattedNok} (${regionPrice.formattedPrice})`,
    [
      `App Store-planer i ${regionPrice.countryName}`,
      ...planLines,
    ].join("\n"),
    [
      `Kilde: ${sourceName}`,
      "App Store/IAP-priser kan avvike fra direkte web-checkout hos tjenesten.",
      "Regionbytte krever vanligvis Apple ID, gavekort eller betalingsmetode i samme region.",
      rateLine,
    ].join("\n"),
  ];
}
function formatRegionPricePlanAlternative(
  alternative: NonNullable<PlayStationRegionPrice["planAlternatives"]>[number],
  countryName: string,
): string {
  if (alternative.formattedPrice !== undefined && alternative.formattedNok !== undefined) {
    return `${alternative.planName}: ${alternative.formattedNok} (${alternative.formattedPrice})`;
  }

  return `${alternative.planName}: ${alternative.unavailableReason ?? `Ikke funnet for ${countryName}`}`;
}
function buildRegionPricesTooltip(regionPrices: PlayStationRegionPriceResult): string {
  const rateLine = regionPrices.ratesUpdatedAt !== undefined ? `FX: ${regionPrices.ratesUpdatedAt}` : "FX: live NOK conversion";
  if (regionPrices.sourceProvider === "appstoreprice") {
    const planName = regionPrices.planName ?? regionPrices.productName ?? "abonnement";
    const sourceName = regionPrices.sourceName ?? "AppStorePrice";
    const availablePlanNames = regionPrices.availablePlanNames?.slice(0, 10) ?? [];
    return [
      `Viser: ${planName}.`,
      `Kilde: App Store/IAP-regionpriser fra ${sourceName}.`,
      ...(availablePlanNames.length > 1 ? [`Planer funnet: ${availablePlanNames.join(", ")}.`] : []),
      "Hold over en landrad for priser på flere planer i samme region.",
      "Kan avvike fra direkte web-checkout hos tjenesten.",
      "Regionbytte krever vanligvis Apple ID, gavekort eller betalingsmetode i samme region.",
      "Alle tilgjengelige regioner vises i listen, sortert billigst først.",
      "Regionraden og chipen åpner AppStorePrice-siden.",
      rateLine,
    ].join("\n");
  }

  return [
    "Utenlandske priser krever PSN-konto i samme region og betaling med PSN-gavekort.",
    "Typisk flyt: legg regionkontoen til på PS5-en, kjøp og last ned spillet der, spill fra norsk konto etterpå.",
    "Alle tilgjengelige regioner vises i listen, sortert billigst først.",
    "Regionraden åpner spillet i regional PlayStation Store.",
    "GC Deals- og GG Deals-chipene åpner PSN-gavekort i valgt region.",
    rateLine,
  ].join("\n");
}
function getPriceMatchProviderClass(priceMatch: PriceMatchOffer): string {
  if (priceMatch.source === "tek") return "tek";
  if (priceMatch.source === "forbrukerradet") return "forbrukerradet";
  if (priceMatch.source === "pokepris") return "pokepris";
  if (priceMatch.source === "godpris") return "godpris";
  if (priceMatch.source === "klarna") return "klarna";
  if (priceMatch.source === "prisradar") return "prisradar";
  if (priceMatch.source === "sesum") return "sesum";
  if (priceMatch.source === "enhver") return "enhver";
  if (priceMatch.source === "kassal") return "kassal";
  if (priceMatch.source === "etilbudsavis") return "etilbudsavis";
  if (priceMatch.source === "finnreise") return "finnreise";
  if (priceMatch.source === "panflights") return "panflights";
  if (priceMatch.source === "momondo") return "momondo";
  if (priceMatch.source === "skyscanner") return "skyscanner";
  if (priceMatch.source === "travellink") return "travellink";
  if (priceMatch.source === "tripcom") return "tripcom";
  if (priceMatch.source === "kiwi") return "kiwi";
  if (priceMatch.source === "isthereanydeal") return "isthereanydeal";
  if (priceMatch.source === "ggdeals") return "ggdeals";
  if (priceMatch.source === "allkeyshop") return "allkeyshop";
  if (priceMatch.source === "taxfree") return "taxfree";
  if (priceMatch.source === "vinmonopolet") return "vinmonopolet";
  if (priceMatch.source === "googleflights" || priceMatch.source === "googleshopping") return "google";
  return "prisjakt";
}
function getPriceMatchSourceName(priceMatch: PriceMatchOffer): string {
  if (priceMatch.source === "tek") return PROVIDER_NAMES.tek!;
  if (priceMatch.source === "forbrukerradet") return PROVIDER_NAMES.forbrukerradet!;
  if (priceMatch.sourceName !== undefined) return priceMatch.sourceName;
  if (priceMatch.source === "pokepris") return PROVIDER_NAMES.pokepris!;
  if (priceMatch.source === "godpris") return "Godpris";
  if (priceMatch.source === "klarna") return "Klarna";
  if (priceMatch.source === "prisradar") return "Prisradar";
  if (priceMatch.source === "sesum") return "SeSum";
  if (priceMatch.source === "enhver") return "enhver";
  if (priceMatch.source === "kassal") return "Kassalapp";
  if (priceMatch.source === "etilbudsavis") return "eTilbudsavis";
  if (priceMatch.source === "finnreise") return "FINN";
  if (priceMatch.source === "panflights") return "PanFlights";
  if (priceMatch.source === "momondo") return "momondo";
  if (priceMatch.source === "skyscanner") return "Skyscanner";
  if (priceMatch.source === "travellink") return "Travellink";
  if (priceMatch.source === "tripcom") return "Trip";
  if (priceMatch.source === "kiwi") return "KIWI";
  if (priceMatch.source === "isthereanydeal") return "IsThereAnyDeal";
  if (priceMatch.source === "ggdeals") return "GG Deals";
  if (priceMatch.source === "allkeyshop") return "ALLKEYSHOP";
  if (priceMatch.source === "taxfree") return "Tax Free";
  if (priceMatch.source === "vinmonopolet") return "Vinmonopolet";
  if (priceMatch.source === "googleflights") return "Google Flights";
  if (priceMatch.source === "googleshopping") return "Google Shopping";
  return "Prisjakt";
}
function buildPriceMatchTooltip(priceMatch: PriceMatchOffer): string {
  if (priceMatch.source === "tek") return priceMatch.details ?? PROVIDER_NAMES.tek!;
  if (priceMatch.source === "forbrukerradet") return priceMatch.details ?? PROVIDER_NAMES.forbrukerradet!;
  if (priceMatch.travelKind === "hotel") {
    const alternatives = priceMatch.alternatives ?? [];
    const details = priceMatch.details ?? priceMatch.shopName;
    const hasLivePriceList = alternatives.length > 0 &&
      (priceMatch.sortAmount ?? priceMatch.amount) < FLIGHT_STATIC_PRICE_SORT_AMOUNT;

    if (hasLivePriceList) {
      // Rad og leverandørliste viser snittpris per natt; totalen står i parentes per rad.
      return [
        `${getPriceMatchSourceName(priceMatch)}: ${priceMatch.productName}`,
        [
          details,
          `Billigste: ${alternatives[0]?.price ?? priceMatch.price} — ${priceMatch.shopName}`,
          "Snittpris per natt; totalpris inkl. skatter/avgifter, billigste tilgjengelige rom.",
        ].join("\n"),
        [
          "Leverandører",
          ...alternatives.slice(0, FLIGHT_TOOLTIP_MAX_ROWS).map(formatPriceMatchTooltipOffer),
        ].join("\n"),
        "Romtype, frokost og avbestilling må sjekkes hos kilden.",
      ].join("\n\n");
    }

    return [
      `${getPriceMatchSourceName(priceMatch)}: ${priceMatch.productName}`,
      details,
      "Åpner samme søk med datoer, gjester og rom.",
      "Romtype, frokost og avbestilling må sjekkes hos kilden.",
    ].join("\n");
  }

  if (priceMatch.dateFlex !== undefined) {
    const { dateFlex } = priceMatch;
    const bestAmount = priceMatch.sortAmount ?? priceMatch.amount;
    const bestIsSelected = priceMatch.matchedExactProduct === true;
    const selectedLine = bestIsSelected
      ? "Valgt dato er billigst i datovinduet."
      : dateFlex.selectedDatesAmount !== undefined
        ? `Valgt dato: ${formatNokFlightPrice(dateFlex.selectedDatesAmount)} — sparer ${formatNokFlightPrice(dateFlex.selectedDatesAmount - bestAmount)}.`
        : "Valgt dato: ingen bekreftet pris.";
    const outboundWindow = formatFlightDateFlexWindow(dateFlex.outboundBefore, dateFlex.outboundAfter);
    const windowLine = dateFlex.inboundDate !== undefined
      ? `Søkte ${outboundWindow} dager rundt utreise og ${formatFlightDateFlexWindow(dateFlex.inboundBefore, dateFlex.inboundAfter)} rundt hjemreise.`
      : `Søkte ${outboundWindow} dager rundt utreise.`;
    return [
      `${getPriceMatchSourceName(priceMatch)}: ${priceMatch.productName}`,
      [
        `Billigste: ${formatFlightShortDateRange(dateFlex.outboundDate, dateFlex.inboundDate)} — ${priceMatch.price}`,
        selectedLine,
        windowLine,
        priceMatch.details,
      ].filter((line): line is string => line !== undefined).join("\n"),
      [
        `Billigste datoer (${dateFlex.matchedCombinationCount} med treff)`,
        ...(priceMatch.alternatives ?? []).slice(0, FLIGHT_DATE_FLEX_TOOLTIP_MAX_ROWS).map(formatPriceMatchTooltipOffer),
      ].join("\n"),
      [
        dateFlex.checkedCombinationCount < Math.min(dateFlex.totalCombinationCount, FLIGHT_DATE_FLEX_MAX_COMBINATIONS)
          ? priceMatch.searchIncomplete === true
            ? `Søker fortsatt: ${dateFlex.checkedCombinationCount} av ${Math.min(dateFlex.totalCombinationCount, FLIGHT_DATE_FLEX_MAX_COMBINATIONS)} datokombinasjoner sjekket.`
            : `Viser ${dateFlex.checkedCombinationCount} bekreftede datokombinasjoner.`
          : `Sjekket ${dateFlex.checkedCombinationCount} datokombinasjoner.`,
        ...(dateFlex.totalCombinationCount > FLIGHT_DATE_FLEX_MAX_COMBINATIONS
          ? [`Vinduet har ${dateFlex.totalCombinationCount} kombinasjoner; de ${FLIGHT_DATE_FLEX_MAX_COMBINATIONS} nærmeste valgt dato søkes.`]
          : []),
      ].join("\n"),
      `Raden åpner ${getPriceMatchSourceName(priceMatch)} med de billigste datoene. Kilder uten datovindu søker bare valgt dato. Bagasje og valgt avgang må sjekkes hos kilden.`,
    ].join("\n\n");
  }

  if (isFlightSearchPriceMatch(priceMatch)) {
    const alternatives = priceMatch.alternatives ?? [];
    const details = priceMatch.details ?? priceMatch.shopName;
    const airportScopeText = formatFlightPriceMatchAirportScopeText(priceMatch);
    const hasLivePriceList = alternatives.length > 0 &&
      (priceMatch.sortAmount ?? priceMatch.amount) < FLIGHT_STATIC_PRICE_SORT_AMOUNT;

    if (hasLivePriceList) {
      const isCalendarPrice = (priceMatch.source === "skyscanner" && priceMatch.shopName === "Skyscanner kalender") ||
        (priceMatch.source === "tripcom" && priceMatch.shopName === "Trip kalender");
      return [
        `${getPriceMatchSourceName(priceMatch)}: ${priceMatch.productName}`,
        [
          priceMatch.shopName,
          details !== priceMatch.shopName ? details : undefined,
          `${isCalendarPrice ? "Kalenderpris" : "Beste treff"}: ${priceMatch.price}`,
          isCalendarPrice
            ? `${getPriceMatchSourceName(priceMatch)} gir kalenderpris for eksakt dato; åpne søket for faktisk treffliste.`
            : `Dato og ${airportScopeText} er filtrert til samme søk.`,
        ].filter((line): line is string => line !== undefined).join("\n"),
        [
          isCalendarPrice ? "Prisgrunnlag" : "Treffliste",
          ...alternatives.slice(0, FLIGHT_TOOLTIP_MAX_ROWS).map(formatPriceMatchTooltipOffer),
        ].join("\n"),
        "Fareklasse og valgt avgang må sjekkes hos kilden.",
      ].join("\n\n");
    }

    return [
      `${getPriceMatchSourceName(priceMatch)}: ${priceMatch.productName}`,
      details,
      `Åpner prissøk med ${airportScopeText}, datoer og antall voksne.`,
      "Fareklasse og valgt avgang må sjekkes hos kilden.",
    ].join("\n");
  }

  const alternatives = priceMatch.alternatives?.length
    ? priceMatch.alternatives
    : [{ shopName: priceMatch.shopName, price: priceMatch.price }];
  return [
    `${getPriceMatchSourceName(priceMatch)}: ${priceMatch.productName}`,
    alternatives.map(formatPriceMatchTooltipOffer).join("\n"),
    ...(priceMatch.details !== undefined ? [priceMatch.details] : []),
  ].join("\n\n");
}
function isFlightSearchPriceMatch(priceMatch: PriceMatchOffer): boolean {
  return priceMatch.source === "finnreise" ||
    priceMatch.source === "panflights" ||
    priceMatch.source === "momondo" ||
    priceMatch.source === "skyscanner" ||
    priceMatch.source === "travellink" ||
    priceMatch.source === "tripcom" ||
    priceMatch.source === "kiwi";
}
function formatPriceMatchTooltipOffer(offer: Pick<PriceMatchAlternative, "shopName" | "price" | "platform" | "durationText" | "shippingPrice" | "totalPrice">): string {
  const details = [
    offer.durationText,
    offer.platform,
    offer.totalPrice !== undefined
      ? `${offer.shippingPrice ?? "frakt"}, totalt ${offer.totalPrice}`
      : offer.shippingPrice,
  ].filter((detail): detail is string => detail !== undefined && detail.length > 0);
  const detailsSuffix = details.length > 0 ? ` (${details.join(", ")})` : "";
  return `- ${offer.shopName} ${offer.price}${detailsSuffix}`;
}
function formatProviderName(provider: CashbackOffer["provider"]): string {
  return PROVIDER_NAMES[provider] ?? provider;
}
function findSiteIconUrl(): string {
  const iconSelectors = [
    'link[rel~="icon"][href]',
    'link[rel="shortcut icon"][href]',
    'link[rel="apple-touch-icon"][href]',
  ];
  for (const selector of iconSelectors) {
    const iconElement = document.querySelector(selector);
    if (!(iconElement instanceof HTMLLinkElement)) {
      continue;
    }
    const parsedUrl = parseUrlWithBase(iconElement.href, window.location.href);
    if (parsedUrl !== undefined) {
      return parsedUrl.toString();
    }
  }
  return new URL("/favicon.ico", window.location.origin).toString();
}
function parseUrlWithBase(href: string, baseUrl: string): URL | undefined {
  try {
    return new URL(href, baseUrl);
  } catch {
    return undefined;
  }
}
const WARNING_ICON_SVG = '<svg xmlns="http://www.w3.org/2000/svg" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"/><line x1="12" y1="9" x2="12" y2="13"/><line x1="12" y1="17" x2="12.01" y2="17"/></svg>';
const COPY_ICON_SVG = '<svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><rect x="9" y="9" width="13" height="13" rx="2" ry="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/></svg>';
const CHECK_ICON_SVG = '<svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg>';
function hasRateBreakdown(terms: string): boolean {
  return terms.includes("\n") && /\d+.*%/.test(terms);
}
async function detectAdblock(): Promise<boolean> {
  const [urlBlocked, domBlocked] = await Promise.all([
    detectAdblockByUrl(),
    detectAdblockByDom(),
  ]);
  return urlBlocked || domBlocked;
}

async function detectAdblockByUrl(): Promise<boolean> {
  if (document.querySelector('meta[http-equiv="Content-Security-Policy"]') !== null) {
    return false;
  }
  try {
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 2500);
    await fetch("https://widgets.outbrain.com/outbrain.js", { mode: "no-cors", signal: controller.signal });
    clearTimeout(timeoutId);
    return false;
  } catch {
    return true;
  }
}

async function detectAdblockByDom(): Promise<boolean> {
  try {
    const container = document.createElement("div");
    container.style.cssText = "position:absolute;left:-9999px;top:-9999px;";
    for (const id of ["AdHeader", "AdContainer", "AD_Top", "homead", "ad-lead"]) {
      const el = document.createElement("div");
      el.id = id;
      el.style.cssText = "display:block;width:1px;height:1px;";
      container.appendChild(el);
    }
    (document.body ?? document.documentElement).appendChild(container);
    await new Promise<void>((r) => setTimeout(r, 100));
    let blockedCount = 0;
    for (const id of ["AdHeader", "AdContainer", "AD_Top", "homead", "ad-lead"]) {
      const el = container.querySelector(`#${id}`) as HTMLElement | null;
      if (!el || el.offsetHeight === 0) blockedCount++;
    }
    container.remove();
    return blockedCount >= 1;
  } catch {
    return false;
  }
}
async function detectConflicts(shadowRoot: ShadowRoot, titleEl: HTMLElement): Promise<void> {
  if (!await detectAdblock()) return;
  const warningIcon = document.createElement("span");
  warningIcon.className = "conflict-warning";
  warningIcon.innerHTML = WARNING_ICON_SVG;
  const conflictTooltip = document.createElement("div");
  conflictTooltip.className = "status-tooltip";
  conflictTooltip.textContent = "Adblock er aktivert – kan blokkere cashback-sporing";
  shadowRoot.append(conflictTooltip);
  warningIcon.addEventListener("mouseenter", () => {
    positionStatusTooltipAbovePanel(conflictTooltip, warningIcon, shadowRoot);
    shadowRoot.append(conflictTooltip);
    conflictTooltip.classList.add("visible");
  });
  warningIcon.addEventListener("mouseleave", () => {
    conflictTooltip.classList.remove("visible");
  });
  titleEl.appendChild(warningIcon);
}

function positionStatusTooltipAbovePanel(
  tooltip: HTMLElement,
  anchor: HTMLElement,
  shadowRoot: ShadowRoot,
): void {
  const panel = shadowRoot.querySelector<HTMLElement>(".panel");
  const anchorRect = anchor.getBoundingClientRect();
  const panelRect = panel?.getBoundingClientRect();

  tooltip.style.left = "-9999px";
  tooltip.style.top = "-9999px";
  tooltip.style.transform = "none";
  tooltip.classList.add("visible");

  const tooltipWidth = tooltip.offsetWidth;
  const tooltipHeight = tooltip.offsetHeight;
  const preferredLeft = panelRect !== undefined ? panelRect.left : anchorRect.left;
  const left = Math.max(8, Math.min(preferredLeft, window.innerWidth - tooltipWidth - 8));
  const preferredTop = panelRect !== undefined ? panelRect.top - tooltipHeight - 8 : anchorRect.top - tooltipHeight - 8;
  const fallbackTop = panelRect !== undefined ? panelRect.top + 8 : anchorRect.bottom + 8;
  const top = preferredTop >= 8
    ? preferredTop
    : Math.min(fallbackTop, window.innerHeight - tooltipHeight - 8);

  tooltip.style.left = `${left}px`;
  tooltip.style.top = `${Math.max(8, top)}px`;
}
function positionTooltipRightOfPanel(
  tooltip: HTMLElement,
  anchor: HTMLElement,
  shadowRoot: ShadowRoot,
): void {
  const panelEl = shadowRoot.querySelector(".panel");
  const panelRect = panelEl?.getBoundingClientRect();
  const measured = anchor.getClientRects().length > 0 ? anchor : anchor.querySelector<HTMLElement>("a") ?? anchor;
  const anchorRect = measured.getBoundingClientRect();

  tooltip.style.left = "-9999px";
  tooltip.style.top = "-9999px";
  tooltip.style.transform = "none";
  tooltip.classList.add("visible");

  const tooltipHeight = tooltip.offsetHeight;
  const tooltipWidth = tooltip.offsetWidth;
  const rightEdge = panelRect ? panelRect.right + 6 : anchorRect.right + 6;
  const fallbackLeft = anchorRect.left + anchorRect.width / 2 - tooltipWidth / 2;
  const left = rightEdge + tooltipWidth > window.innerWidth - 8
    ? Math.max(8, Math.min(fallbackLeft, window.innerWidth - tooltipWidth - 8))
    : rightEdge;
  const top = Math.max(
    8,
    Math.min(anchorRect.top + anchorRect.height / 2 - tooltipHeight / 2, window.innerHeight - tooltipHeight - 8),
  );

  tooltip.style.left = `${left}px`;
  tooltip.style.top = `${top}px`;
}
function formatOfferTitlePrefix(offer: CashbackOffer): string {
  if (offer.provider === "obos" || offer.provider === "bob" || offer.provider === "vebl" || offer.provider === "usbl") {
    return formatCompactRewardLabel(offer) ?? formatRewardLabel(offer.reward, offer.provider);
  }
  return "Cashback";
}
function formatSideTabText(
  cashbackOffer: CashbackOffer | undefined,
  primaryOffer: CashbackOffer,
): string {
  if (cashbackOffer !== undefined) {
    const reward = formatCompactRewardLabel(cashbackOffer) ?? formatRewardLabel(cashbackOffer.reward, cashbackOffer.provider);
    return `${reward} ${formatProviderName(cashbackOffer.provider)}`;
  }
  return formatCompactRewardLabel(primaryOffer) ?? "Rabattkode";
}
function addChipTooltip(chip: HTMLElement, text: string, shadowRoot: ShadowRoot, tooltipControls: TooltipController): void {
  const tooltip = document.createElement("div");
  tooltip.className = "bonus-chip-tooltip";
  setTooltipContent(tooltip, [text]);
  shadowRoot.append(tooltip);
  const row = tooltipControls.addBeside(chip, tooltip);
  bindPanelTooltipHover(row, tooltip, shadowRoot);
}

// Samme tooltip som chipene, men bare ved hover (uten trykkknapp ved siden av).
function addHoverChipTooltip(anchor: HTMLElement, text: string, shadowRoot: ShadowRoot): void {
  const tooltip = document.createElement("div");
  tooltip.className = "bonus-chip-tooltip";
  tooltip.textContent = text;
  shadowRoot.append(tooltip);
  anchor.addEventListener("mouseenter", () => {
    showChipTooltipRightOfPanel(tooltip, anchor, shadowRoot);
  });
  anchor.addEventListener("mouseleave", () => {
    tooltip.classList.remove("visible");
  });
}

function showChipTooltipRightOfPanel(tooltip: HTMLElement, anchor: HTMLElement, shadowRoot: ShadowRoot): void {
  const panelEl = shadowRoot.querySelector(".panel");
  const panelRect = panelEl?.getBoundingClientRect();
  // En rad med display: contents har ingen egen boks; mål da første barn.
  const measured = anchor.getClientRects().length > 0 ? anchor : anchor.firstElementChild ?? anchor;
  const rect = measured.getBoundingClientRect();
  tooltip.style.left = "-9999px";
  tooltip.style.top = "-9999px";
  tooltip.classList.add("visible");
  const tooltipHeight = tooltip.offsetHeight;
  const rightEdge = panelRect ? panelRect.right + 6 : rect.right + 6;
  const centeredTop = rect.top + rect.height / 2 - tooltipHeight / 2;
  // Smale skjermer: ingen plass til høyre for panelet, så tooltipen holdes innenfor.
  tooltip.style.left = `${Math.max(8, Math.min(rightEdge, window.innerWidth - tooltip.offsetWidth - 8))}px`;
  tooltip.style.top = `${Math.max(8, Math.min(centeredTop, window.innerHeight - tooltipHeight - 8))}px`;
  tooltip.style.transform = "none";
}

startContentScript();
