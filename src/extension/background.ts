import { loadMobileSuppliers, MOBILE_SUPPLIER_CACHE_KEY } from "../shared/mobile-suppliers.js";
import {
  type CashbackIndex,
  findOffersForHostname,
  isCashbackIndex,
  parseUrl,
} from "../shared/cashback.js";
import { ACTIVATED_OFFERS_STORAGE_KEY } from "./activation-state.js";
import { createCashbackIndexCache, type CachedIndex } from "./cashback-index-cache.js";
import { createStoredTrustpilotClient } from "./trustpilot-client.js";
import { findPrisjaktShopRating } from "../shared/prisjakt-shop-rating.js";
import { trustpilotDomain } from "../shared/trustpilot.js";
import { getCardBenefitOffers } from "../shared/card-benefits.js";
import { findPriceMatches } from "../shared/price-match.js";
import { ELECTRICITY_SUPPLIER_CACHE_KEY, getElectricitySupplierCatalog, loadElectricitySuppliers } from "../shared/electricity-suppliers.js";
import {
  findPlayStationRegionPrices,
  isPlayStationProductUrl,
  parsePlayStationProductId,
  type PlayStationRegionPriceResult,
} from "../shared/playstation-region-prices.js";
import {
  findAppStorePriceRegionPricesForUrl,
  getAppStorePriceRegionPriceCacheKey,
  isPotentialAppStorePriceRegionPriceUrl,
} from "../shared/appstoreprice-region-prices.js";
import {
  type CashbackFoundMessage,
  type CashbackNoneMessage,
  type GetPlayStationRegionPricesMessage,
  type GetPriceMatchForProductMessage,
  type HttpRequestMessage,
  type HttpRequestResponse,
  type GetOffersForUrlMessage,
  type OffersForUrlResponse,
  type PlayStationRegionPricesResponse,
  type PriceMatchForProductResponse,
  type PriceMatchProgress,
  type PriceMatchProgressMessage,
  isHttpRequestMessage,
  isGetPlayStationRegionPricesMessage,
  isGetOffersForUrlMessage,
  isGetPriceMatchForProductMessage,
  isGetStoreReviewsMessage,
  isCaptureStoreReviewsMessage,
  type StoreReviewsResponse,
} from "../shared/extension-messages.js";

const STORAGE_KEY = "cashback-index";
const storeReviewsClient = createStoredTrustpilotClient();
const REMOTE_INDEX_URL = "https://zotune.github.io/cashback-norge/cashback-index.json";
const PLAYSTATION_REGION_PRICE_CACHE_KEY = "playstation-region-price-cache-v3";
const PLAYSTATION_REGION_PRICE_CACHE_MAX_AGE_MS = 6 * 60 * 60 * 1000;
const APPSTOREPRICE_REGION_PRICE_CACHE_KEY = "appstoreprice-region-price-cache-v11";
const APPSTOREPRICE_REGION_PRICE_CACHE_MAX_AGE_MS = 6 * 60 * 60 * 1000;
// Eldre cacheversjoner ble aldri slettet og fylte lagringskvoten sammen med indeksen.
const REGION_PRICE_CACHE_KEY_PATTERN = /^(?:playstation|appstoreprice)-region-price-cache(?:-v\d+)?$/;
const indexCache = createCashbackIndexCache({
  readBundled: readBundledIndex,
  readCached: readCachedIndex,
  writeCached: (cached) => setStorageValue(STORAGE_KEY, cached),
  fetchRemote: fetchRemoteIndex,
});

chrome.runtime.onInstalled.addListener(() => {
  void removeObsoleteRegionPriceCaches().finally(() => refreshIndex());
  void clearIncognitoActivationsIfNoIncognitoWindows();
});

chrome.runtime.onStartup.addListener(() => {
  void removeObsoleteRegionPriceCaches().finally(() => refreshIndex());
  void clearIncognitoActivationsIfNoIncognitoWindows();
});

async function removeObsoleteRegionPriceCaches(): Promise<void> {
  const items = await new Promise<Record<string, unknown>>((resolveValue) => {
    chrome.storage.local.get(null, (values) => resolveValue(values ?? {}));
  });
  const currentKeys = new Set([PLAYSTATION_REGION_PRICE_CACHE_KEY, APPSTOREPRICE_REGION_PRICE_CACHE_KEY]);
  const obsoleteKeys = Object.keys(items).filter((key) => REGION_PRICE_CACHE_KEY_PATTERN.test(key) && !currentKeys.has(key));
  if (obsoleteKeys.length === 0) return;
  await new Promise<void>((resolveValue) => {
    chrome.storage.local.remove(obsoleteKeys, () => {
      void chrome.runtime.lastError;
      resolveValue();
    });
  });
}

// Utløpte regionpriser leses aldri igjen; behold bare ferske oppføringer.
function pruneRegionPriceCache(cache: unknown, maxAgeMs: number): Record<string, unknown> {
  if (!isPlainRecord(cache)) return {};
  return Object.fromEntries(Object.entries(cache).filter(([, value]) => {
    return isPlayStationRegionPriceResult(value) && isFreshWithin(value.fetchedAt, maxAgeMs);
  }));
}

chrome.windows.onRemoved.addListener(() => {
  void clearIncognitoActivationsIfNoIncognitoWindows();
});

chrome.tabs.onUpdated.addListener((tabId, changeInfo, tab) => {
  if (changeInfo.status !== "complete") {
    return;
  }

  void notifyTab(tabId, tab.url ?? "");
});

chrome.action.onClicked.addListener((tab) => {
  if (tab.id !== undefined) {
    void chrome.tabs.sendMessage(tab.id, { type: "toggle-notice" });
    void refreshIndex();
  }
});

chrome.runtime.onMessage.addListener((message, sender, sendResponse) => {
  void handleRuntimeMessage(message, sendResponse, sender).catch((error: unknown) => {
    sendResponse({ ok: false, reason: error instanceof Error ? error.message : "Forespørselen feilet" });
  });
  return true;
});

async function handleRuntimeMessage(
  message: unknown,
  sendResponse: (response: OffersForUrlResponse | PriceMatchForProductResponse | PlayStationRegionPricesResponse | HttpRequestResponse | StoreReviewsResponse) => void,
  sender: chrome.runtime.MessageSender,
): Promise<void> {
  const senderUrl = sender.url ?? sender.tab?.url ?? "";
  if (isGetStoreReviewsMessage(message)) {
    if (!trustpilotDomain(senderUrl) || trustpilotDomain(senderUrl) !== trustpilotDomain(message.url)) {
      sendResponse({ ok: false, reason: "Trustpilot: butikkdomenet stemmer ikke med fanen" });
      return;
    }
    // Prisjakt's own rating of the shop (by domain) comes with Trustpilot, also without a price match.
    const [result, prisjakt] = await Promise.all([
      storeReviewsClient.get(message.url),
      findPrisjaktShopRating(message.url, async (url, init) => {
        const response = await fetch(url, { ...init, signal: AbortSignal.timeout(8000) });
        return response.ok ? response.json() : undefined;
      }).catch(() => undefined),
    ]);
    sendResponse({ ok: true, ...(result ? { result } : {}), ...(prisjakt ? { prisjakt } : {}) });
    return;
  }
  if (isCaptureStoreReviewsMessage(message)) {
    const result = await storeReviewsClient.capture(message.profile, senderUrl);
    sendResponse({ ok: true, ...(result ? { result } : {}) });
    if (result) {
      const tabs = await chrome.tabs.query({});
      await Promise.all(tabs.filter((tab) => tab.id !== undefined && trustpilotDomain(tab.url ?? "") === result.domain)
        .map((tab) => chrome.tabs.sendMessage(tab.id!, { type: "store-reviews-updated", result }).catch(() => {})));
    }
    return;
  }
  if (isGetOffersForUrlMessage(message)) {
    const response = await findOffersForUrl(message);
    sendResponse(response);
    return;
  }

  if (isGetPriceMatchForProductMessage(message)) {
    const response = await findPriceMatchForProduct(message, sender);
    sendResponse(response);
    return;
  }

  if (isGetPlayStationRegionPricesMessage(message)) {
    const response = await getPlayStationRegionPrices(message);
    sendResponse(response);
    return;
  }

  if (isHttpRequestMessage(message)) {
    const response = await proxyHttpRequest(message);
    sendResponse(response);
    return;
  }

  sendResponse({ ok: false, reason: "Unsupported message" });
}

async function findOffersForUrl(
  message: GetOffersForUrlMessage,
): Promise<OffersForUrlResponse> {
  const parsedUrl = parseHttpUrl(message.url);

  if (parsedUrl === undefined) {
    return { ok: true, offers: [] };
  }

  const cashbackIndex = await ensureIndex();
  return {
    ok: true,
    offers: findOffersForHostname(cashbackIndex, parsedUrl.hostname),
    cardOffers: getCardBenefitOffers(cashbackIndex.offers),
    ...(cashbackIndex.providers !== undefined ? { providers: cashbackIndex.providers } : {}),
  };
}

async function findPriceMatchForProduct(
  message: GetPriceMatchForProductMessage,
  sender: chrome.runtime.MessageSender,
): Promise<PriceMatchForProductResponse> {
  try {
    if (message.electricity !== undefined) await loadElectricitySuppliers(undefined, {
      read: async () => (await chrome.storage.local.get(ELECTRICITY_SUPPLIER_CACHE_KEY))[ELECTRICITY_SUPPLIER_CACHE_KEY],
      write: async (catalog) => { await chrome.storage.local.set({ [ELECTRICITY_SUPPLIER_CACHE_KEY]: catalog }); },
    });
    if (message.mobile === true) await loadMobileSuppliers(undefined, {
      read: async () => (await chrome.storage.local.get(MOBILE_SUPPLIER_CACHE_KEY))[MOBILE_SUPPLIER_CACHE_KEY],
      write: async (catalog) => { await chrome.storage.local.set({ [MOBILE_SUPPLIER_CACHE_KEY]: catalog }); },
    });
    const tabId = sender.tab?.id;
    const { requestId } = message;
    // Partial results go back to the frame that asked, as the sources answer.
    const onProgress = requestId === undefined || tabId === undefined
      ? undefined
      : (progress: PriceMatchProgress): void => {
        const update: PriceMatchProgressMessage = { type: "price-match-progress", requestId, ...progress };
        void chrome.tabs.sendMessage(tabId, update, sender.frameId === undefined ? undefined : { frameId: sender.frameId }).catch(() => {});
      };
    const offers = await findPriceMatches(message, undefined, undefined, onProgress === undefined ? {} : { onProgress });
    return { ok: true, ...(offers[0] !== undefined ? { offer: offers[0], offers } : {}) };
  } catch (error) {
    return { ok: false, reason: error instanceof Error ? error.message : "Prissammenligningen feilet" };
  }
}

async function getPlayStationRegionPrices(
  message: GetPlayStationRegionPricesMessage,
): Promise<PlayStationRegionPricesResponse> {
  if (isPotentialAppStorePriceRegionPriceUrl(message.url)) {
    const cached = await readCachedAppStorePriceRegionPrices(message.url);
    if (cached !== undefined) {
      return { ok: true, result: cached };
    }

    const result = await findAppStorePriceRegionPricesForUrl(message.url);
    if (result === undefined) {
      return { ok: true };
    }

    await cacheAppStorePriceRegionPrices(message.url, result);
    return { ok: true, result };
  }

  if (isPlayStationProductUrl(message.url)) {
    const cached = await readCachedPlayStationRegionPrices(message.url);
    if (cached !== undefined) {
      return { ok: true, result: cached };
    }

    const result = await findPlayStationRegionPrices(message.url);
    if (result === undefined) {
      return { ok: true };
    }

    await cachePlayStationRegionPrices(result);
    return { ok: true, result };
  }

  return { ok: true };
}

async function proxyHttpRequest(message: HttpRequestMessage): Promise<HttpRequestResponse> {
  const parsedUrl = parseHttpUrl(message.url);
  const supportedHosts = new Set([
    "cashbacknorge.no",
    "strom-api.forbrukerradet.no",
    "www.tek.no",
    "open.er-api.com",
    "api.travelpayouts.com",
    "www.finn.no",
    "hotell.finn.no",
    "d3ky5oye7kybzk.cloudfront.net",
    "www.momondo.no",
    "www.skyscanner.no",
    "www.skyscanner.net",
    "www.travellink.no",
    "us.trip.com",
    "www.trip.com",
    "worka.panflights.com",
    "workb.panflights.com",
    "typeb.panflights.com",
    "panflights.com",
    "api.skypicker.com",
  ]);
  if (parsedUrl === undefined || !supportedHosts.has(parsedUrl.hostname)) {
    return { ok: false, reason: "Unsupported host" };
  }

  const isMobileRequest = parsedUrl.hostname === "www.tek.no";
  if (isMobileRequest && (parsedUrl.protocol !== "https:" || parsedUrl.port || (message.method ?? "GET") !== "GET" || message.body !== undefined ||
    !/^\/mobilabonnement\/api\/(?:plans|mobile-broadband-plans)$/.test(parsedUrl.pathname))) {
    return { ok: false, reason: "Unsupported mobile comparison request" };
  }
  // Kiwi: bare GraphQL-endepunktet som kiwi.com selv bruker (søk og stedsoppslag).
  if (parsedUrl.hostname === "api.skypicker.com" && (parsedUrl.protocol !== "https:" || parsedUrl.port || parsedUrl.pathname !== "/umbrella/v2/graphql")) {
    return { ok: false, reason: "Unsupported Kiwi request" };
  }
  const isElectricityRequest = parsedUrl.hostname === "strom-api.forbrukerradet.no";
  const isCatalogRequest = parsedUrl.hostname === "cashbacknorge.no";
  if (isCatalogRequest && (parsedUrl.protocol !== "https:" || parsedUrl.port || parsedUrl.pathname !== "/electricity-suppliers.json" ||
    parsedUrl.search || (message.method ?? "GET") !== "GET" || message.body !== undefined)) {
    return { ok: false, reason: "Unsupported electricity catalogue request" };
  }
  if (isElectricityRequest && (parsedUrl.protocol !== "https:" || parsedUrl.pathname !== "/local_grids/" ||
    (message.method ?? "GET") !== "GET" || message.body !== undefined)) {
    return { ok: false, reason: "Unsupported electricity request" };
  }
  if (isCatalogRequest) {
    // All open tabs share this background refresh and the persisted catalogue.
    await loadElectricitySuppliers(undefined, {
      read: async () => (await chrome.storage.local.get(ELECTRICITY_SUPPLIER_CACHE_KEY))[ELECTRICITY_SUPPLIER_CACHE_KEY],
      write: async (catalog) => { await chrome.storage.local.set({ [ELECTRICITY_SUPPLIER_CACHE_KEY]: catalog }); },
    });
    const catalog = getElectricitySupplierCatalog();
    return catalog === undefined ? { ok: false, reason: "Forbrukerrådet: ingen gyldig leverandørkatalog" }
      : message.responseType === "text" ? { ok: true, responseType: "text", text: JSON.stringify(catalog) }
      : { ok: true, responseType: "json", value: catalog };
  }

  try {
    const init: RequestInit = { method: message.method ?? "GET" };
    if (message.headers !== undefined) init.headers = message.headers;
    if (message.body !== undefined) init.body = message.body;
    if (message.credentials !== undefined) init.credentials = message.credentials;
    if (isElectricityRequest || isCatalogRequest || isMobileRequest) {
      init.credentials = "omit";
      init.headers = { Accept: "application/json" };
      init.signal = AbortSignal.timeout(15_000);
    }

    const response = await fetch(message.url, init);
    if (!response.ok) {
      return { ok: false, reason: `HTTP ${response.status}`, status: response.status };
    }

    if (message.responseType === "text") {
      return { ok: true, responseType: "text", text: await response.text() };
    }
    return { ok: true, responseType: "json", value: await response.json() };
  } catch {
    return { ok: false, reason: "Request failed" };
  }
}

async function notifyTab(tabId: number, url: string, index?: CashbackIndex): Promise<void> {
  const parsedUrl = parseHttpUrl(url);

  if (parsedUrl === undefined) {
    return;
  }

  const cashbackIndex = index ?? await ensureIndex();
  const offers = findOffersForHostname(cashbackIndex, parsedUrl.hostname);
  const message: CashbackFoundMessage | CashbackNoneMessage =
    offers.length > 0
      ? {
        type: "cashback-found",
        offers,
        cardOffers: getCardBenefitOffers(cashbackIndex.offers),
        ...(cashbackIndex.providers !== undefined ? { providers: cashbackIndex.providers } : {}),
      }
      : { type: "cashback-none" };

  await sendTabMessage(tabId, message);
}

async function ensureIndex(): Promise<CashbackIndex> {
  return indexCache.get();
}

async function refreshIndex(): Promise<CashbackIndex> {
  const index = await indexCache.refresh();
  const tabs = await chrome.tabs.query({});
  await Promise.all(tabs.map(async (tab) => {
    if (tab.id !== undefined && tab.url !== undefined) await notifyTab(tab.id, tab.url, index);
  }));
  return index;
}

async function fetchRemoteIndex(): Promise<CashbackIndex> {
  const response = await fetch(REMOTE_INDEX_URL, {
    cache: "no-cache",
    signal: AbortSignal.timeout(5_000),
  });
  if (!response.ok) throw new Error(`Cashback index returned ${response.status}`);
  const value: unknown = await response.json();
  if (!isCashbackIndex(value)) throw new Error("Remote cashback index is invalid");
  return value;
}

async function readCachedPlayStationRegionPrices(url: string): Promise<PlayStationRegionPriceResult | undefined> {
  const productId = parsePlayStationProductId(url);
  if (productId === undefined) {
    return undefined;
  }

  const cache = await getStorageValue(PLAYSTATION_REGION_PRICE_CACHE_KEY);
  if (!isPlainRecord(cache)) {
    return undefined;
  }

  const cached = cache[productId];
  if (!isPlayStationRegionPriceResult(cached) || !isFreshWithin(cached.fetchedAt, PLAYSTATION_REGION_PRICE_CACHE_MAX_AGE_MS)) {
    return undefined;
  }

  return cached;
}

async function cachePlayStationRegionPrices(result: PlayStationRegionPriceResult): Promise<void> {
  const next = pruneRegionPriceCache(await getStorageValue(PLAYSTATION_REGION_PRICE_CACHE_KEY), PLAYSTATION_REGION_PRICE_CACHE_MAX_AGE_MS);
  next[result.productId] = result;
  await setStorageValue(PLAYSTATION_REGION_PRICE_CACHE_KEY, next);
}

async function readCachedAppStorePriceRegionPrices(url: string): Promise<PlayStationRegionPriceResult | undefined> {
  const cacheKey = getAppStorePriceRegionPriceCacheKey(url);
  if (cacheKey === undefined) {
    return undefined;
  }

  const cache = await getStorageValue(APPSTOREPRICE_REGION_PRICE_CACHE_KEY);
  if (!isPlainRecord(cache)) {
    return undefined;
  }

  const cached = cache[cacheKey];
  if (!isPlayStationRegionPriceResult(cached) || !isFreshWithin(cached.fetchedAt, APPSTOREPRICE_REGION_PRICE_CACHE_MAX_AGE_MS)) {
    return undefined;
  }

  return cached;
}

async function cacheAppStorePriceRegionPrices(url: string, result: PlayStationRegionPriceResult): Promise<void> {
  const next = pruneRegionPriceCache(await getStorageValue(APPSTOREPRICE_REGION_PRICE_CACHE_KEY), APPSTOREPRICE_REGION_PRICE_CACHE_MAX_AGE_MS);
  const urlCacheKey = getAppStorePriceRegionPriceCacheKey(url);
  if (urlCacheKey !== undefined) {
    next[urlCacheKey] = result;
  }
  next[result.productId.replace(/^appstoreprice:/, "")] = result;
  await setStorageValue(APPSTOREPRICE_REGION_PRICE_CACHE_KEY, next);
}

async function readBundledIndex(): Promise<CashbackIndex> {
  const response = await fetch(chrome.runtime.getURL("cashback-index.json"));
  const value: unknown = await response.json();

  if (!isCashbackIndex(value)) {
    throw new Error("Bundled cashback index is invalid");
  }

  return value;
}

async function readCachedIndex(): Promise<CachedIndex | undefined> {
  const value = await getStorageValue(STORAGE_KEY);

  if (!isCachedIndex(value)) {
    return undefined;
  }

  return value;
}

function isCachedIndex(value: unknown): value is CachedIndex {
  return (
    typeof value === "object" &&
    value !== null &&
    "downloadedAt" in value &&
    "index" in value &&
    typeof value.downloadedAt === "string" &&
    isCashbackIndex(value.index)
  );
}

function isFreshWithin(downloadedAt: string, maxAgeMs: number): boolean {
  const downloadedAtMs = Date.parse(downloadedAt);

  if (!Number.isFinite(downloadedAtMs)) {
    return false;
  }

  return Date.now() - downloadedAtMs < maxAgeMs;
}

function parseHttpUrl(url: string): URL | undefined {
  const parsedUrl = parseUrl(url);

  if (parsedUrl === undefined) {
    return undefined;
  }

  return parsedUrl.protocol === "http:" || parsedUrl.protocol === "https:"
    ? parsedUrl
    : undefined;
}

function getStorageValue(key: string): Promise<unknown> {
  return new Promise((resolveValue) => {
    chrome.storage.local.get(key, (items) => {
      const value: unknown = items[key];
      resolveValue(value);
    });
  });
}

function setStorageValue(key: string, value: unknown): Promise<void> {
  return new Promise((resolveValue) => {
    chrome.storage.local.set({ [key]: value }, () => {
      const error = chrome.runtime.lastError;
      if (error !== undefined) {
        console.warn(`[Cashback Norge] Kunne ikke lagre ${key} i chrome.storage.local: ${error.message ?? "ukjent feil"}`);
      }
      resolveValue();
    });
  });
}

async function clearIncognitoActivationsIfNoIncognitoWindows(): Promise<void> {
  const windows = await getAllWindows();
  if (windows.some((windowInfo) => windowInfo.incognito === true)) {
    return;
  }

  const stored = await getStorageValue(ACTIVATED_OFFERS_STORAGE_KEY);
  if (!isPlainRecord(stored)) {
    return;
  }

  const next: Record<string, unknown> = {};
  let changed = false;
  for (const [key, value] of Object.entries(stored)) {
    if (key.startsWith("incognito:")) {
      changed = true;
      continue;
    }
    next[key] = value;
  }

  if (changed) {
    await setStorageValue(ACTIVATED_OFFERS_STORAGE_KEY, next);
  }
}

function getAllWindows(): Promise<chrome.windows.Window[]> {
  return new Promise((resolveValue) => {
    chrome.windows.getAll({}, resolveValue);
  });
}

function isPlainRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function isPlayStationRegionPriceResult(value: unknown): value is PlayStationRegionPriceResult {
  return (
    isPlainRecord(value) &&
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

function isPlayStationRegionPrice(value: unknown): value is PlayStationRegionPriceResult["prices"][number] {
  return (
    isPlainRecord(value) &&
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
    isPlainRecord(value) &&
    typeof value.planName === "string" &&
    (value.formattedPrice === undefined || typeof value.formattedPrice === "string") &&
    (value.formattedNok === undefined || typeof value.formattedNok === "string") &&
    (value.unavailableReason === undefined || typeof value.unavailableReason === "string")
  );
}

function sendTabMessage(
  tabId: number,
  message: CashbackFoundMessage | CashbackNoneMessage,
): Promise<void> {
  return new Promise((resolveValue) => {
    chrome.tabs.sendMessage(tabId, message, () => {
      void chrome.runtime.lastError;
      resolveValue();
    });
  });
}
