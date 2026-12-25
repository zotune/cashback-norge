// Tek.no's «Beste tilbud» (https://www.tek.no/beste-tilbud): products Tek has tested or compares,
// where the best price is a record low right now. The page is client-rendered from Tek's public
// GraphQL endpoint (the one its reviews use), so the list is read there. The best price is a
// Prisjakt offer with a product ID, and links go to that product page on Prisjakt: Tek's own
// shop links are its affiliate links and are not reused.
//
// Only a price anyone can pay, with the shop's own pre-price, counts as a deal. Mobile operators'
// phone prices need a subscription (Pixel 10a: 3 790 kr with Telia X, 7 490 kr without, checked
// on telia.no 2026-12-25), so their offers are left out, and so are member prices.
import { isRecord } from "./cashback.js";
import type { ProductDeal } from "./product-deals.js";

export const TEK_DEALS_API = "https://www.tek.no/api/review-platform/graphql";
export const TEK_DEALS_PAGE_SIZE = 50;
const QUERY = "query BestDeals($limit: Int, $offset: Int) { products(onlyRecordCheap: true, limit: $limit, offset: $offset, sortField: updatedAt, sortDirection: desc) { items { name category { name } affiliates(limit: 5, prioritySort: true) { type shopName name stockStatus prisjaktId price { value currency } priceWithoutDiscount { value currency } } } } }";
const MOBILE_OPERATOR = /^(?:telia|telenor|ice|onecall|talkmore|mycall|chili(?:mobil)?|phonero|lyca(?:mobile)?|plussmobil|release|saga mobil|fjordkraft|nortel|happybytes|klarmobil|unifon)(?:\.no|\.com)?\b/i;

export function tekDealsRequest(offset: number): { url: string; body: string } {
  return { url: TEK_DEALS_API, body: JSON.stringify({ operationName: "BestDeals", query: QUERY, variables: { limit: TEK_DEALS_PAGE_SIZE, offset } }) };
}

/** Phone prices from mobile operators are tied to a subscription. */
export function isMobileOperatorShop(shopName: string): boolean {
  return MOBILE_OPERATOR.test(shopName.trim());
}

const readNok = (value: unknown): number | undefined =>
  isRecord(value) && value.currency === "NOK" && typeof value.value === "number" && Number.isFinite(value.value) && value.value > 0 ? value.value : undefined;

/** The page's deals, plus how many products it listed (for paging and the crawl log). */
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
