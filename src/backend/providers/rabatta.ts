// Rabatta's open Norwegian shop pages, read with Crawlee. The list at /no/shops
// states which shops have discount codes and which give Rabatta points, and each
// shop's own page has the codes. Both are server-rendered data in the page, so
// neither the API nor a login is needed, and only shops with something to show
// are opened.
//
// Limits: how many points a purchase gives is not stated on the open pages. The
// larger list at /app/shops needs a login and is not read. rabatta.app/robots.txt
// allows crawling but reserves the rights to text and data mining, so keep the
// number of requests low and remove the source if Rabatta asks for it.
import {
  decodeHtmlEntities,
  normalizeDomainInput,
  type CashbackOffer,
  uniqueOffers,
} from "../../shared/cashback.js";
import type { Logger } from "../logger.js";
import { isDomainLike, merchantDomainsFromHostname } from "../merchant-domains.js";
import { crawlPromotionDocuments } from "./promotion-crawler.js";

export const RABATTA_SHOP_LIST = "https://rabatta.app/no/shops";
const SHOP_LIMIT = 400;
const MAX_ERRORS_IN_A_ROW = 5;
// A few broken pages must not take the source down, but a wholesale layout
// change on rabatta.app still has to fail loudly.
const MIN_READ_SHARE = 0.8;

export type RabattaListShop = {
  id: number;
  domain: string;
  couponCount: number;
  pointsAvailable: boolean;
};

type RabattaCoupon = { code: string; saving?: number };

export type RabattaShop = {
  id: number;
  name: string;
  domain: string;
  /** Where the Norwegian shop is: "/no" or "no." for shops on a shared domain. */
  identifiers: string[];
  coupons: RabattaCoupon[];
  pointsAvailable: boolean;
};

export type FetchRabattaInput = {
  generatedAt: string;
  logger: Logger;
  /** Restricts a test run to these shops: Rabatta's id, the domain, or the domain without its ending. */
  shops?: readonly string[];
  startUrl?: string;
  timeoutSecs?: number;
};

export async function fetchRabatta(input: FetchRabattaInput): Promise<CashbackOffer[]> {
  const listUrl = (input.startUrl ?? RABATTA_SHOP_LIST).replace(/\/+$/, "");
  let selected: RabattaListShop[] | undefined;
  let listed = 0;
  const shops = new Map<number, RabattaShop>();
  let failure: unknown;

  try {
    await crawlPromotionDocuments({
      name: "Rabatta", startUrl: listUrl, logger: input.logger,
      maxRequests: SHOP_LIMIT + 1, maxErrorsInARow: MAX_ERRORS_IN_A_ROW,
      ...(input.timeoutSecs === undefined ? {} : { timeoutSecs: input.timeoutSecs }),
      read: (body, url, kind) => {
        if (kind === "page") {
          const list = readRabattaShopList(body);
          listed = list.length;
          selected = selectShops(list, input.shops)
            .filter((shop) => shop.couponCount > 0 || shop.pointsAvailable)
            .slice(0, SHOP_LIMIT);
          return { next: selected.map((shop) => ({ url: `${listUrl}/${shop.id}`, kind: "shop" })) };
        }
        const id = Number(new URL(url).pathname.split("/").at(-1));
        const shop = readRabattaShop(body, id);
        if (shop !== undefined) shops.set(id, shop);
        return undefined;
      },
    });
  } catch (error) {
    failure = error;
  }

  if (selected === undefined) throw failure;
  const unread = selected.filter((shop) => !shops.has(shop.id));
  if (shops.size < selected.length * MIN_READ_SHARE) {
    throw failure ?? new Error(`Rabatta: only ${shops.size} of ${selected.length} shop pages could be read (page format changed?)`);
  }
  if (unread.length > 0) {
    input.logger.warn(`Rabatta: left out ${unread.length} shops whose page could not be read: ${unread.slice(0, 10).map((shop) => shop.domain).join(", ")}`);
  }

  const read = [...shops.values()];
  if (selected.some((shop) => shop.couponCount > 0) && read.every((shop) => shop.coupons.length === 0)) {
    throw new Error("Rabatta: the list has discount codes, but no shop page did (page format changed?)");
  }
  const codes = uniqueOffers(read.flatMap((shop) => codeOffers(shop, input.generatedAt)));
  const points = uniqueOffers(read.flatMap((shop) => pointsOffer(shop, input.generatedAt)));
  input.logger.info(`Rabatta: ${codes.length} codes and ${points.length} shops with points, from ${read.length} of ${listed} Norwegian shops`);
  return [...codes, ...points];
}

export function readRabattaShopList(html: string): RabattaListShop[] {
  const objects = findObjects(html, /\{id:\d+,domain:/g);
  const shops = objects.flatMap((object): RabattaListShop[] => {
    const id = Number(object.match(/^\{id:(\d+)/)?.[1]);
    const domain = readDomain(object);
    const couponCount = Number(object.match(/[,{]couponCount:(\d+)/)?.[1] ?? Number.NaN);
    const pointsAvailable = readBoolean(object, "pointsAvailable");
    return Number.isSafeInteger(id) && id > 0 && domain !== undefined && Number.isSafeInteger(couponCount) && pointsAvailable !== undefined
      ? [{ id, domain, couponCount, pointsAvailable }] : [];
  });
  if (shops.length === 0 || shops.length < objects.length * MIN_READ_SHARE) {
    throw new Error(`Rabatta: only ${shops.length} of ${objects.length} shops in the list had domain, codes and points (page format changed?)`);
  }
  return [...new Map(shops.map((shop) => [shop.id, shop])).values()];
}

/** The page must name the shop itself, so a neighbour's or a redirected page is never used. */
export function readRabattaShop(html: string, id: number): RabattaShop | undefined {
  const canonical = html.match(/<link[^>]+rel="canonical"[^>]+href="([^"]+)"/i)?.[1] ?? "";
  if (!new RegExp(`/no/shops/${id}/?$`).test(canonical)) return undefined;
  if (!new RegExp(`[?&](?:amp;)?webshopId=${id}(?:[&"]|$)`).test(html)) return undefined;

  const object = findObjects(html, /\{domain:"/g).find((candidate) => /[,{]coupons:/.test(candidate) && /[,{]pointsAvailable:/.test(candidate));
  const domain = object === undefined ? undefined : readDomain(object);
  const pointsAvailable = object === undefined ? undefined : readBoolean(object, "pointsAvailable");
  if (object === undefined || domain === undefined || pointsAvailable === undefined) return undefined;

  const identifiers = object.match(/[,{]identifiers:(?:\$R\[\d+\]=)?\[([^\]]*)\]/)?.[1] ?? "";
  return {
    id, domain, pointsAvailable,
    name: readShopName(html) || domain,
    identifiers: [...identifiers.matchAll(/"([^"]+)"/g)].map((match) => match[1]!),
    coupons: findObjects(object, /\{id:\d+,code:/g).flatMap(readCoupon),
  };
}

function selectShops(list: RabattaListShop[], wanted: readonly string[] | undefined): RabattaListShop[] {
  if (wanted === undefined || wanted.length === 0) return list;
  const names = (shop: RabattaListShop): string[] => [String(shop.id), shop.domain, shop.domain.replace(/\.[^.]+$/, "")];
  const values = wanted.map((value) => value.trim().toLowerCase()).filter(Boolean);
  const unknown = values.filter((value) => !list.some((shop) => names(shop).includes(value)));
  if (unknown.length > 0) throw new Error(`unknown Norwegian Rabatta shop(s): ${unknown.join(", ")}`);
  return list.filter((shop) => names(shop).some((name) => values.includes(name)));
}

function readShopName(html: string): string {
  const heading = html.match(/<h1[^>]*>([\s\S]*?)<\/h1>/i)?.[1] ?? "";
  return decodeHtmlEntities(heading.replace(/<[^>]+>/g, ""))
    .replace(/(?:\s+|-)rabatt(?:kode|koder)\b[\s\S]*$/i, "")
    .replace(/\s+/g, " ")
    .trim();
}

function readDomain(object: string): string | undefined {
  const domain = normalizeDomainInput(readString(object, "domain") ?? "");
  return isDomainLike(domain) ? domain : undefined;
}

function readCoupon(object: string): RabattaCoupon[] {
  const code = readString(object, "code") ?? "";
  if (!isReusableDiscountCode(code)) return [];
  const saving = Number(object.match(/[,{]saving:([\d.]+)/)?.[1] ?? Number.NaN);
  return [{ code, ...(saving > 0 && saving <= 100 ? { saving } : {}) }];
}

function codeOffers(shop: RabattaShop, generatedAt: string): CashbackOffer[] {
  const domains = merchantDomainsFromHostname(shop.domain);
  if (domains.length === 0) return [];
  const coupons = new Map(shop.coupons.map((coupon) => [coupon.code.toUpperCase(), coupon]));

  return [...coupons.values()].map((coupon): CashbackOffer => {
    const reward = coupon.saving === undefined ? "Rabattkode" : formatPercentage(coupon.saving);
    return {
      provider: "rabattkode",
      merchantName: shop.name,
      domains,
      reward,
      sourceUrl: shopPageUrl(shop),
      activationUrl: merchantUrl(shop),
      terms: coupon.saving === undefined
        ? "Rabattsatsen og utløpsdatoen er ikke oppgitt. Sjekk vilkårene i kassen."
        : `Oppgitt rabatt: ${reward}. Utløpsdato er ikke oppgitt.`,
      discountCode: coupon.code,
      updatedAt: generatedAt,
    };
  });
}

// The number of points is unknown, so no amount is shown or calculated. The
// conditions are from section 5 of rabatta.app/no/terms-of-service.
function pointsOffer(shop: RabattaShop, generatedAt: string): CashbackOffer[] {
  const domains = merchantDomainsFromHostname(shop.domain);
  if (!shop.pointsAvailable || domains.length === 0) return [];
  return [{
    provider: "rabatta",
    merchantName: shop.name,
    domains,
    reward: "Poeng",
    sourceUrl: shopPageUrl(shop),
    activationUrl: shopPageUrl(shop),
    terms: [
      "Gir Rabatta-poeng når du trykker «Tjen poeng» i Rabatta før du kjøper.",
      "Rabatta oppgir ikke åpent hvor mange poeng du får.",
      "Krever gratis Rabatta-konto og utvidelsen eller appen.",
      "Poengene byttes i belønninger, for eksempel gavekort. De kan ikke byttes i penger.",
      "Butikken må godkjenne kjøpet først. Andre rabattkoder kan gjøre at du ikke får poeng.",
      "Poengene varer i 24 måneder.",
    ].join("\n"),
    updatedAt: generatedAt,
  }];
}

const shopPageUrl = (shop: RabattaShop): string => `${RABATTA_SHOP_LIST}/${shop.id}`;

function merchantUrl(shop: RabattaShop): string {
  const norway = shop.identifiers.find(isNorwayIdentifier)?.trim() ?? "";
  if (norway.startsWith("/")) return `https://${shop.domain}${norway}`;
  if (norway.endsWith(".")) return `https://${norway}${shop.domain}`;
  return `https://${shop.domain}`;
}

function isNorwayIdentifier(value: string): boolean {
  const normalized = value.trim().toLowerCase();
  return normalized === "no." || normalized === "/no" || normalized === "/no-no" || normalized.startsWith("/no/");
}

function isReusableDiscountCode(code: string): boolean {
  if (code.length < 3 || code.length > 80 || /\s/.test(code)) return false;
  if (/[.…*]{2,}/.test(code)) return false;
  return !/^(?:uniquecodes?|unique|personlig|rabattkode)$/i.test(code);
}

function formatPercentage(value: number): string {
  return `${new Intl.NumberFormat("nb-NO", { maximumFractionDigits: 2 }).format(value)} %`;
}

// The page's data is JavaScript object literals, with shared objects assigned
// through a `$R[n]=` table. They are read as text and never run.
function findObjects(source: string, start: RegExp): string[] {
  return [...source.matchAll(start)].flatMap((match) => readBalancedObject(source, match.index) ?? []);
}

function readBoolean(object: string, property: string): boolean | undefined {
  const value = object.match(new RegExp(`[,{]${property}:(!0|!1|true|false)\\b`))?.[1];
  return value === undefined ? undefined : value === "!0" || value === "true";
}

function readString(object: string, property: string): string | undefined {
  const value = object.match(new RegExp(`[,{]${property}:"((?:\\\\.|[^"\\\\])*)"`))?.[1];
  return value?.replace(/\\(["\\])/g, "$1").trim();
}

function readBalancedObject(source: string, openingBraceIndex: number): string | undefined {
  let depth = 0;
  let delimiter: string | undefined;
  for (let index = openingBraceIndex; index < source.length; index += 1) {
    const character = source[index]!;
    if (delimiter !== undefined) {
      if (character === "\\") index += 1;
      else if (character === delimiter) delimiter = undefined;
    } else if (character === "\"" || character === "'" || character === "`") delimiter = character;
    else if (character === "{") depth += 1;
    else if (character === "}" && (depth -= 1) === 0) return source.slice(openingBraceIndex, index + 1);
  }
  return undefined;
}
