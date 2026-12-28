// Tek.no's «Beste tilbud» (https://www.tek.no/beste-tilbud), from Tek's two public lists:
//  - best-offers: the rows of products the page shows, a top row and one per category (tek-deal-rows.ts).
//    Prisjakt's deals with a pre-price, but no stock status, so each offer is confirmed against the
//    same shop and price in Prisjakt's product data before it counts.
//  - the review platform's GraphQL list of tested products at a record-low price: a dozen products,
//    with stock status, that the rows do not have.
// Links go to the product page on Prisjakt: Tek's own shop links are its affiliate links and are not reused.
//
// Only a price anyone can pay, with the shop's own pre-price, counts as a deal. Mobile operators'
// phone prices need a subscription (Pixel 10a: 3 790 kr with Telia X, 7 490 kr without, checked
// on telia.no 2026-12-25), so their offers are left out, and so are member prices.
import { isRecord } from "./cashback.js";
import { PRISJAKT_NATIVE_AUTHORIZATION, PRISJAKT_NATIVE_GRAPHQL_URL } from "./prisjakt-price-match.js";
import type { ProductDeal } from "./product-deals.js";
import { TEK_DEAL_ROWS } from "./tek-deal-rows.js";

export const TEK_BEST_OFFERS_API = "https://www.tek.no/api/review-platform/v1/prisjakt/best-offers";

export const TEK_DEALS_API = "https://www.tek.no/api/review-platform/graphql";
export const TEK_DEALS_PAGE_SIZE = 50;
const QUERY = "query BestDeals($limit: Int, $offset: Int) { products(onlyRecordCheap: true, limit: $limit, offset: $offset, sortField: updatedAt, sortDirection: desc) { items { name category { name } affiliates(limit: 5, prioritySort: true) { type shopName name stockStatus prisjaktId price { value currency } priceWithoutDiscount { value currency } } } } }";
const MOBILE_OPERATOR = /^(?:telia|telenor|ice|onecall|talkmore|mycall|chili(?:mobil)?|phonero|lyca(?:mobile)?|plussmobil|release|saga mobil|fjordkraft|nortel|happybytes|klarmobil|unifon)(?:\.no|\.com)?\b/i;

export function tekDealsRequest(offset: number): { url: string; body: string } {
  return { url: TEK_DEALS_API, body: JSON.stringify({ operationName: "BestDeals", query: QUERY, variables: { limit: TEK_DEALS_PAGE_SIZE, offset } }) };
}

/** One row of the page, with the page's own limit. */
export function tekRowUrl(row: number): string {
  const url = new URL(TEK_BEST_OFFERS_API);
  url.searchParams.set("limit", "49");
  url.searchParams.set("offset", "0");
  url.searchParams.set("category", TEK_DEAL_ROWS[row]!.categories.replaceAll(" ", ","));
  return url.href;
}

/** A row's offers, not yet confirmed in stock. The top row ranks first; the category rows rank side by side. */
export function readTekRow(value: unknown, updatedAt: string, row: number): { listed: number; deals: ProductDeal[] } {
  const items = isRecord(value) && Array.isArray(value.transformedResponse) ? value.transformedResponse.filter(isRecord) : undefined;
  if (!items) throw new Error("Tek.no: no transformedResponse array (format changed?)");
  const deals = items.flatMap((item, index): ProductDeal[] => {
    const id = String(item.prisjaktId ?? "");
    const name = typeof item.name === "string" ? item.name.trim() : "";
    const store = typeof item.storeName === "string" ? item.storeName.trim() : "";
    const price = readAmount(item.price), originalPrice = readAmount(item.originalPrice);
    if (!/^\d+$/.test(id) || !name || !store || price === undefined || originalPrice === undefined || originalPrice <= price || isMobileOperatorShop(store)) return [];
    const image = Array.isArray(item.images) && isRecord(item.images[0]) ? item.images[0].url : undefined;
    const category = isRecord(item.category) && typeof item.category.name === "string" ? item.category.name : undefined;
    return [{
      id, name, store, price, originalPrice, source: "tek", sourceRank: index + 1 + (row > 0 ? 30 : 0), updatedAt, currency: "NOK",
      productUrl: `https://www.prisjakt.no/product.php?p=${id}`,
      ...(typeof image === "string" && image.startsWith("https://") ? { imageUrl: image } : {}),
      ...(category !== undefined ? { category } : {}),
    }];
  });
  return { listed: items.length, deals };
}

/** Prisjakt's current offers for a row's products, in one request. */
export function tekStockRequest(deals: ProductDeal[]): { url: string; headers: Record<string, string>; body: string } {
  const products = deals.map(({ id }) => `p${id}: product(id: ${id}) { offers { condition stock { status } shop { name currency } price { exclShipping } } }`);
  return {
    url: PRISJAKT_NATIVE_GRAPHQL_URL,
    headers: { "Content-Type": "application/json", Accept: "application/json", Authorization: PRISJAKT_NATIVE_AUTHORIZATION, Market: "no" },
    body: JSON.stringify({ query: `query DealStock { ${products.join(" ")} }` }),
  };
}

/** Only offers Prisjakt has as new and in stock, at the same shop and price. It gives whole kroner (199,90 is 200). */
export function confirmTekStock(deals: ProductDeal[], value: unknown): ProductDeal[] {
  if (!isRecord(value) || !isRecord(value.data)) {
    const error = isRecord(value) && Array.isArray(value.errors) && isRecord(value.errors[0]) ? String(value.errors[0].message).slice(0, 150) : "format changed?";
    throw new Error(`Tek.no: no stock data from Prisjakt (${error})`);
  }
  const products = value.data;
  return deals.filter((deal) => {
    const product = products[`p${deal.id}`];
    return isRecord(product) && Array.isArray(product.offers) && product.offers.some((offer) => isRecord(offer) && offer.condition === "NEW" &&
      isRecord(offer.stock) && offer.stock.status === "in_stock" && isRecord(offer.shop) && offer.shop.name === deal.store && offer.shop.currency === "NOK" &&
      isRecord(offer.price) && typeof offer.price.exclShipping === "number" && Math.round(offer.price.exclShipping) === Math.round(deal.price));
  });
}

/** Phone prices from mobile operators are tied to a subscription. */
export function isMobileOperatorShop(shopName: string): boolean {
  return MOBILE_OPERATOR.test(shopName.trim());
}

const readAmount = (value: unknown): number | undefined => typeof value === "number" && Number.isFinite(value) && value > 0 ? value : undefined;
const readNok = (value: unknown): number | undefined => isRecord(value) && value.currency === "NOK" ? readAmount(value.value) : undefined;

/** The record-low list's deals, plus how many products it listed (for paging and the crawl log). */
export function readTekDeals(value: unknown, updatedAt: string, offset = 0): { listed: number; deals: ProductDeal[] } {
  const products = isRecord(value) && isRecord(value.data) && isRecord(value.data.products) ? value.data.products : undefined;
  if (!Array.isArray(products?.items)) {
    const error = isRecord(value) && Array.isArray(value.errors) && isRecord(value.errors[0]) ? String(value.errors[0].message).slice(0, 150) : "format changed?";
    throw new Error(`Tek.no: no products array (${error})`);
  }
  const items = products.items.filter(isRecord);
  const deals = items.flatMap((item, index): ProductDeal[] => {
    // Name, price, pre-price and link all come from the same Prisjakt offer, not from Tek's product name.
    const offers = (Array.isArray(item.affiliates) ? item.affiliates : []).filter(isRecord).flatMap((offer) => {
      const store = typeof offer.shopName === "string" ? offer.shopName.trim() : "";
      const name = typeof offer.name === "string" ? offer.name.trim() : "";
      const id = String(offer.prisjaktId ?? "");
      const price = readNok(offer.price), originalPrice = readNok(offer.priceWithoutDiscount);
      if (offer.type !== "PRISJAKT" || offer.stockStatus !== "in_stock" || !/^\d+$/.test(id) || !store || !name ||
        price === undefined || originalPrice === undefined || originalPrice <= price || isMobileOperatorShop(store)) return [];
      return [{ id, name, store, price, originalPrice }];
    }).sort((a, b) => a.price - b.price);
    const best = offers[0];
    if (!best) return [];
    const category = isRecord(item.category) && typeof item.category.name === "string" ? item.category.name : undefined;
    return [{
      ...best, source: "tek", sourceRank: offset + index + 1, updatedAt, currency: "NOK",
      productUrl: `https://www.prisjakt.no/product.php?p=${best.id}`,
      imageUrl: `https://pricespy-75b8.kxcdn.com/product/standard/280/${best.id}.jpg`,
      ...(category !== undefined ? { category } : {}),
    }];
  });
  return { listed: items.length, deals };
}
