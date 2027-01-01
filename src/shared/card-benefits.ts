import { type CashbackOffer, isCashbackOffer } from "./cashback.js";
import { formatCompactRewardLabel, getMaxRewardPercent } from "./reward-calculation.js";
import { type BonusCard, FREE_CARDS, INSTABANK_AD, PROVIDER_NAMES, PROVIDER_TIPS } from "./provider-data.js";

export const INSTABANK_CARD_URL = "https://instabank.no/kredittkort";
export const INSTABANK_DISCOUNTS_URL = "https://instabank.no/kredittkort/rabatter";
export const INSTABANK_INTEREST_NOTICE = "Ingen rentefri periode – renter fra første dag ved bruk av kreditt. Termingebyr kommer i tillegg.";
export const INSTABANK_PREPAYMENT_NOTICE = "Forskuddsbetaling: Avklar med banken om positiv saldo er tillatt, hvordan renter og gebyrer beregnes, og om rabatten fortsatt gjelder. Vi har ikke bekreftet at dette gir rentefri bruk.";

/** Same limit as the crawl's provider fallback. */
const MAX_BENEFIT_AGE_MS = 14 * 86400000;
/** The tooltip lists this month and the next ones, not the whole year. */
const LISTED_MONTHS = 3;

export function osloDate(now: Date): string {
  const parts = new Intl.DateTimeFormat("en-CA", { timeZone: "Europe/Oslo", year: "numeric", month: "2-digit", day: "2-digit" }).formatToParts(now);
  return ["year", "month", "day"].map((kind) => parts.find((part) => part.type === kind)!.value).join("-");
}

export function watchCardBenefitDate(onChange: () => void): () => void {
  let day = osloDate(new Date());
  const timer = setInterval(() => {
    const nextDay = osloDate(new Date());
    if (nextDay !== day) { day = nextDay; onChange(); }
  }, 60000);
  return () => clearInterval(timer);
}

export function getCardBenefitOffers(offers: CashbackOffer[]): CashbackOffer[] {
  return offers.filter((offer) => offer.cardBenefit !== undefined);
}

function isRecentCardBenefit(offer: CashbackOffer, now: Date): boolean {
  const age = now.getTime() - Date.parse(offer.updatedAt);
  return isCashbackOffer(offer) && Number.isFinite(age) && age <= MAX_BENEFIT_AGE_MS;
}

export function getActiveCardBenefits(offers: CashbackOffer[], now = new Date()): CashbackOffer[] {
  const today = osloDate(now);
  return getCardBenefitOffers(offers).filter((offer) => {
    if (!isRecentCardBenefit(offer, now)) return false;
    const benefit = offer.cardBenefit!;
    return benefit.kind === "ongoing" || (benefit.validFrom! <= today && benefit.validUntil! >= today);
  }).sort((a, b) => Number(b.cardBenefit!.kind === "monthly") - Number(a.cardBenefit!.kind === "monthly"));
}

/**
 * The free cards plus today's card benefit as one more card, highest rate
 * first. Clients render it like the other free cards, with the shared bonus
 * chip and tooltip.
 */
export function getFreeCards(offers: CashbackOffer[], now = new Date()): BonusCard[] {
  const [benefit] = getActiveCardBenefits(offers, now);
  if (benefit === undefined) return FREE_CARDS;
  const pct = getMaxRewardPercent(benefit) / 100;
  // A category month gives nothing outside its MCC codes, so the chip shows
  // 0 % as the lower bound. All purchases and all online shopping apply here.
  const allPurchases = /^\d+(?:[.,]\d+)?\s*%$/.test(benefit.reward.trim()) &&
    /^(?:alle kjøp|(?:all )?netthandel(?: inkludert .*)?)$/i.test(benefit.cardBenefit!.category);
  // The Instabank chip uses the affiliate link and is marked as an ad.
  const ad = benefit.provider === "instabank";
  const card: BonusCard = {
    pct,
    ...(allPurchases ? {} : { minPct: 0, maxPct: pct }),
    label: PROVIDER_NAMES[benefit.provider] ?? benefit.provider,
    badge: benefit.provider,
    url: ad ? INSTABANK_AD.url : benefit.activationUrl,
    approx: false,
    conditional: true,
    ...(ad ? { ad: true } : {}),
    tip: describeCardBenefits(benefit, offers, now),
  };
  return [...FREE_CARDS, card].sort((a, b) => b.pct - a.pct);
}

function describeBenefit(name: string, offer: CashbackOffer): string {
  // The December announcement reads "all kjøp hos gullsmed" in the bank's HTML.
  // January's reads "alt av hjem, interiør og møbler".
  const category = offer.cardBenefit!.category.replace(/^all kjøp hos /i, "kjøp hos ").replace(/^alt av /i, "");
  return `${name}: ${formatCompactRewardLabel(offer) ?? offer.reward} på ${category}`;
}

export function getInstabankMonth(offers: CashbackOffer[], now = new Date()): string | undefined {
  const current = getActiveCardBenefits(offers, now).find((offer) => offer.provider === "instabank" && offer.cardBenefit?.kind === "monthly");
  return current && describeBenefit(monthName(current.cardBenefit!.validFrom!), current);
}

/** The bank's own representative example, as the crawl last read it. */
export function getInstabankExample(offers: CashbackOffer[], now = new Date()): string {
  const current = getActiveCardBenefits(offers, now).find((offer) => offer.provider === "instabank");
  return current?.terms.split("\n").find((line) => /^Eff\. rente .+ totalt .+ kr\.$/.test(line)) ?? INSTABANK_AD.example;
}

function describeCardBenefits(current: CashbackOffer, offers: CashbackOffer[], now: Date): string {
  const today = osloDate(now);
  const benefits = getCardBenefitOffers(offers)
    .filter((offer) => offer.provider === current.provider && isRecentCardBenefit(offer, now));
  const months = benefits
    .filter((offer) => offer.cardBenefit!.kind === "monthly" && offer.cardBenefit!.validUntil! >= today)
    .sort((a, b) => a.cardBenefit!.validFrom!.localeCompare(b.cardBenefit!.validFrom!))
    .slice(0, LISTED_MONTHS);
  const ongoing = benefits.filter((offer) => offer.cardBenefit!.kind === "ongoing");
  // Amounts such as "kr 3 000" must not wrap inside the number.
  const caps = current.terms.split("\n")
    .filter((line) => /^Maks rabatt pr (?:måned|år)/i.test(line))
    .map((line) => line.replace(/\s*\(.*\)$/, "").replace(/\bkr (?=\d)/g, "kr\u00a0").replace(/(\d) (?=\d{3}\b)/g, "$1\u00a0"));
  const rebates = [
    ...months.map((offer) => describeBenefit(monthName(offer.cardBenefit!.validFrom!), offer)),
    ...ongoing.map((offer) => describeBenefit("Alltid", offer)),
  ];
  // Blank lines separate the rebates, the caps and the provider tip.
  return [
    rebates.join("\n"),
    caps.length > 0 ? `${caps.join(". ")}.` : "",
    PROVIDER_TIPS[current.provider] ?? "",
  ].filter((section) => section !== "").join("\n\n");
}

function monthName(date: string): string {
  const name = new Intl.DateTimeFormat("nb-NO", { month: "long", timeZone: "UTC" }).format(new Date(`${date}T12:00:00Z`));
  return name.charAt(0).toUpperCase() + name.slice(1);
}
