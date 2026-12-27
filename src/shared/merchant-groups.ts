import type { CashbackOffer, ProviderMeta } from "./cashback.js";
import { getVisibleOfferKey } from "./offer-context.js";
import { MERCHANT_ALIASES, PROVIDER_NAMES, SUPPORT_LINKS } from "./provider-data.js";
import { getMaxRewardPercent } from "./reward-calculation.js";

/** Shops as the website shows them: one group per shop with all its offers.
 * Shared by the front page and the generated shop pages, so both show the same offers. */
export type MerchantGroup = { name: string; domains: string[]; offers: CashbackOffer[]; nameCounts?: Map<string, number> };

export function compareOffers(a: CashbackOffer, b: CashbackOffer): number {
  const aSupport = a.provider === "cbn";
  const bSupport = b.provider === "cbn";
  const pctSort = getMaxRewardPercent(b) - getMaxRewardPercent(a);
  if (pctSort !== 0) return pctSort;
  if (aSupport !== bSupport) return aSupport ? -1 : 1;
  return (PROVIDER_NAMES[a.provider] || a.provider).localeCompare(PROVIDER_NAMES[b.provider] || b.provider, "nb");
}

export function normalizeMerchantName(name: string): string {
  const n = name
    .replace(/\s+(?:NO|SE|DK|FI|EU|UK|US)\s*[-–]\s*AFF$/i, "")
    .replace(/\s*[-–]\s*AFF$/i, "")
    .replace(/\s+(?:NO|SE|DK|FI)$/, "")
    .replace(/\.com$/i, "")
    .replace(/\.no$/i, "")
    .replace(/\.se$/i, "")
    .replace(/\.eu$/i, "")
    .trim();
  return MERCHANT_ALIASES[n.toLowerCase()] || n;
}

// Domains that are aliases for another domain (treated as the same merchant)
const DOMAIN_ALIASES: Record<string, string> = {
  "bestdrive.no": "dekkmann.no",
  "dekkhotell.no": "dekkmann.no",
  "jbl.com": "no.jbl.com",
};
const canonicalDomain = (domain: string): string => DOMAIN_ALIASES[domain] || domain;

// Group name from the primary domain when merchant names are generic
const DOMAIN_DISPLAY_NAMES: Record<string, string> = {
  "strawberry.no": "Strawberry",
  "gjensidige.no": "Gjensidige",
  "if.no": "If Forsikring",
  "tryg.no": "Tryg",
  "fremtind.no": "Fremtind",
  "dekkmann.no": "Bestdrive",
  "unoscore.no": "Uno Score",
};

const nameKeyOf = (name: string): string => name.toLowerCase().replace(/[^a-z0-9]/g, "");

export function groupByMerchant(offers: CashbackOffer[]): MerchantGroup[] {
  // Tracking domains that should be excluded from grouping (shared by many unrelated merchants).
  // Count distinct merchant names per domain — a popular shop has many offers but few names,
  // a tracking/umbrella domain has many different merchants.
  const domainNames = new Map<string, Set<string>>();
  for (const o of offers) {
    const nameKey = nameKeyOf(normalizeMerchantName(o.merchantName));
    for (const d of o.domains || []) {
      if (!domainNames.has(d)) domainNames.set(d, new Set());
      domainNames.get(d)!.add(nameKey);
    }
  }
  const sharedDomains = new Set([...domainNames].filter(([d, names]) =>
    names.size > 8 || d === "cartrawler.com" || d.endsWith(".cartrawler.com") ||
    d.includes("sjv.io") || d.includes("emjcd.com") || d.includes("jdoqocy.com") || d.includes("dpbolvw.net")
  ).map(([d]) => d));

  // Union-find: group offers that share a domain
  const domainToGroup = new Map<string, MerchantGroup>();
  const groups: MerchantGroup[] = [];

  for (const o of offers) {
    if (o.provider === "curve") continue;

    const usableDomains = (o.domains || []).map(canonicalDomain).filter((d) => !sharedDomains.has(d));
    // An offer for several chains ("FFO hotellavtaler": Thon, Scandic, Strawberry) joins one
    // group but must not bridge the chains into one card.
    const brandLabels = new Set(usableDomains.map((d) => d.split(".").slice(-2)[0]));
    const bridgesBrands = brandLabels.size >= 3;

    // Find existing group via domain overlap, then by normalized name
    const name = normalizeMerchantName(o.merchantName);
    const nameKey = nameKeyOf(name);
    const sharedDomain = usableDomains.find((d) => domainToGroup.has(d));
    let group = sharedDomain ? domainToGroup.get(sharedDomain) : domainToGroup.get(`name:${nameKey}`);
    if (!group) {
      group = { name, domains: [], offers: [] };
      groups.push(group);
    }

    // Prefer a nicely capitalized name (not all-caps, not all-lower)
    const current = group.name;
    if ((current === current.toLowerCase() || current === current.toUpperCase()) &&
      name !== name.toLowerCase() && name !== name.toUpperCase()) group.name = name;

    for (const d of o.domains || []) {
      if (!group.domains.includes(d)) group.domains.push(d);
    }
    group.offers.push(o);

    // Register all usable domains and name to point to this group
    if (!bridgesBrands) {
      for (const d of usableDomains) domainToGroup.set(d, group);
    }
    domainToGroup.set(`name:${nameKey}`, group);
    group.nameCounts ??= new Map();
    group.nameCounts.set(name, (group.nameCounts.get(name) ?? 0) + 1);
  }

  for (const m of groups) {
    // Name the card after the name most of its offers use ("Radisson", not one source's
    // "Prize by Radisson, Solheimsviken Bergen"); ties go to the shorter name.
    const named = [...(m.nameCounts ?? new Map<string, number>())].filter(([n]) => n !== n.toLowerCase() && n !== n.toUpperCase());
    if (named.length > 1) {
      named.sort((a, b) => b[1] - a[1] || a[0].length - b[0].length);
      m.name = named[0]![0];
    }
    // Keep all products until filtering; one provider may offer both electricity
    // and mobile at the same merchant. Deduplicate the visible offers in render.
    m.offers.sort(compareOffers);
    m.name = DOMAIN_DISPLAY_NAMES[m.domains[0] ?? ""] ?? m.name;
  }
  return groups.sort((a, b) => a.name.localeCompare(b.name, "nb"));
}

const TRACKING_DOMAINS = ["sjv.io", "pxf.io", "emjcd.com", "jdoqocy.com", "dpbolvw.net", "anrdoezrs.net", "tkqlhce.com", "kqzyfj.com", "awstrack.me", "madmetrics.com", "synxis.com", "vpweb.no", "cartrawler.com"];
const COUNTRY_SUBDOMAINS = new Set(["no", "se", "dk", "fi", "de", "fr", "es", "it", "nl", "uk", "us", "eu", "nor"]);

export function pickBestDomain(domains: string[] | undefined): string {
  if (!domains || domains.length === 0) return "";
  const clean = domains.filter((d) =>
    !TRACKING_DOMAINS.some((t) => d.includes(t)) &&
    // Filter out obviously broken domains
    !d.includes(".com.com") && !d.includes(".no.se") && !d.includes(".no.no"));
  if (clean.length === 0) return "";
  // Strip country-code subdomains to get base domain variants
  const withBase = [...clean];
  for (const d of clean) {
    const parts = d.split(".");
    if (parts.length >= 3 && COUNTRY_SUBDOMAINS.has(parts[0]!)) {
      const base = parts.slice(1).join(".");
      if (!withBase.includes(base)) withBase.push(base);
    }
  }
  // Prefer .no, then .com, then shortest domain (prefer shorter/base domains over CC subdomain variants)
  const byLen = withBase.slice().sort((a, b) => a.length - b.length);
  return byLen.find((d) => d.endsWith(".no") || d.includes(".no/"))
    ?? byLen.find((d) => d.endsWith(".com") || d.includes(".com/"))
    ?? byLen[0]!;
}

const CODE_PROVIDERS = new Set(["rabattkode", "dnb", "tfbank"]);

/** The rows a shop shows: one per provider/code, split into benefits and discount codes. */
export function getVisibleShopOffers(offers: CashbackOffer[], matches: (offer: CashbackOffer) => boolean = () => true): { all: CashbackOffer[]; cashbackOffers: CashbackOffer[]; codeOffers: CashbackOffer[] } {
  const seen = new Set<string>();
  const all = offers.filter((offer) => {
    if (!matches(offer)) return false;
    const key = getVisibleOfferKey(offer);
    if (seen.has(key)) return false;
    seen.add(key);
    return true;
  });
  return {
    all,
    cashbackOffers: all.filter((o) => o.provider !== "rabattkode" && (o.provider !== "dnb" || !o.discountCode) && o.provider !== "tfbank"),
    codeOffers: all.filter((o) => CODE_PROVIDERS.has(o.provider) && o.discountCode),
  };
}

/** The programme behind a discount code, when the code's own link says so. */
export function getCodeSourceProvider(offer: CashbackOffer): string {
  if (offer.provider === "dnb" || offer.provider === "tfbank") return offer.provider;
  let hostname = "";
  try { hostname = new URL(offer.sourceUrl || offer.activationUrl || "").hostname.replace(/^www\./, "").toLowerCase(); } catch { return ""; }
  return ["vebl", "bob", "dnb", "tfbank"].find((id) => hostname === `${id}.no` || hostname.endsWith(`.${id}.no`)) ?? "";
}

const referralUrl = (part: string): string | undefined => SUPPORT_LINKS.find((link) => link.url.includes(part))?.url;
/** Programmes where new members come through Cashback Norge's own invitation. */
export const PROVIDER_REFERRAL_URLS: Record<string, string | undefined> = {
  nettbonus: referralUrl("nettbonus.no/r/"),
  spareborsen: referralUrl("spareborsen.no/ref/"),
};

// Spenn-butikkene krever Spenns utvidelse, som bare finnes på datamaskin; på mobil brukes Spenn-appen
// (samme regler som extensionen, se src/shared/provider-data.ts).
const SPENN_EXTENSION_URL = "https://spenn.refunder.com/no/extension";
export const SPENN_APP_URL = "https://app.spenngroup.com/home";
export function isSpennExtensionOffer(offer: CashbackOffer): boolean {
  return offer.provider === "spenn" && offer.activationUrl === SPENN_EXTENSION_URL;
}

export function getSiteOfferTerms(offer: CashbackOffer, mobile: boolean): string {
  const terms = offer.terms || "";
  if (!isSpennExtensionOffer(offer) || !mobile) return terms;
  return terms.replace(/Krever Spenns egen nettleserutvidelse[^\n]*/, "På mobil tjenes Spenn via Spenn-appen: åpne butikken fra appen og fullfør kjøpet der.");
}

export function getSiteOfferUrl(offer: CashbackOffer, mobile: boolean): string {
  const invitation = PROVIDER_REFERRAL_URLS[offer.provider];
  if (invitation) return invitation;
  if (isSpennExtensionOffer(offer) && mobile) return SPENN_APP_URL;
  return offer.provider === "trumf" || offer.provider === "klarna" ? offer.sourceUrl : offer.activationUrl;
}

/** Register names and tips the index carries for providers newer than this build, and return their chip colours as CSS. */
export function applyProviderMeta(providers: Record<string, ProviderMeta> | undefined, tips: Record<string, string>): string {
  if (!providers || typeof providers !== "object") return "";
  const isColor = (value: unknown): value is string => typeof value === "string" && /^#[0-9a-fA-F]{3,8}$/.test(value);
  const rules: string[] = [];
  for (const [id, meta] of Object.entries(providers)) {
    if (!/^[a-z0-9-]+$/.test(id) || !meta || typeof meta.name !== "string") continue;
    PROVIDER_NAMES[id] = meta.name;
    if (typeof meta.tip === "string") tips[id] = meta.tip;
    const parts: string[] = [];
    if (isColor(meta.bg)) parts.push(`background: ${meta.bg};`);
    if (isColor(meta.fg)) parts.push(`color: ${meta.fg};`);
    if (parts.length > 0) rules.push(`.badge-${id} { ${parts.join(" ")} }`);
  }
  return rules.join("\n");
}
