import type { CashbackOffer, CashbackProvider } from "../shared/cashback.js";
import type { Logger } from "./logger.js";
import type { SourceResult } from "./source-health.js";

/** The source itself says that its offers cannot be used now, so earlier ones must not be shown either. */
export class SourceClosedError extends Error {}

export type CollectProviderOffersOptions = {
  fallbackWhenEmpty?: boolean;
  label: string;
  logger: Logger;
  maxPreviousOfferAgeDays?: number;
  /** The source gives offers only now and then; see SourceResult. */
  mayBeEmpty?: boolean;
  onResult?: (result: SourceResult) => void;
  previousOfferFilter?: (offer: CashbackOffer) => boolean;
  previousOfferProviders?: readonly CashbackProvider[];
  previousOffersByProvider: ReadonlyMap<CashbackProvider, CashbackOffer[]>;
  provider?: CashbackProvider;
  reusePreviousOnFailure?: boolean;
  run: () => CashbackOffer[] | Promise<CashbackOffer[]>;
};

export async function collectProviderOffers(
  options: CollectProviderOffersOptions,
): Promise<CashbackOffer[]> {
  const report = (count: number, problem?: string): void => options.onResult?.({
    label: options.label,
    count,
    ...(options.mayBeEmpty === true ? { mayBeEmpty: true } : {}),
    ...(problem === undefined ? {} : { problem }),
  });
  let offers: CashbackOffer[];

  try {
    offers = await options.run();
  } catch (error) {
    const message = error instanceof Error ? error.message : String(error);
    if (error instanceof SourceClosedError) {
      options.logger.warn(`${options.label}: ${message}; no offers shown`);
      report(0, message);
      return [];
    }
    const previousOffers = getReusablePreviousOffers(
      options,
      `failed (${message})`,
    );
    if (previousOffers !== undefined) {
      report(previousOffers.length, message);
      return previousOffers;
    }

    throw new Error(`${options.label}: failed (${message})`);
  }

  if (
    offers.length === 0 &&
    options.fallbackWhenEmpty === true &&
    options.provider !== undefined
  ) {
    const previousOffers = getReusablePreviousOffers(
      options,
      "produced no offers",
    );
    if (previousOffers !== undefined) {
      report(previousOffers.length, previousOffers.length > 0 ? "produced no offers" : undefined);
      return previousOffers;
    }
  }

  report(offers.length);
  return offers;
}

function getReusablePreviousOffers(
  options: CollectProviderOffersOptions,
  reason: string,
): CashbackOffer[] | undefined {
  if (
    options.reusePreviousOnFailure !== true ||
    options.provider === undefined
  ) {
    return undefined;
  }

  // A source with fallback enabled must not stop all other providers when
  // its cache becomes unusable. Omit its offers until the source recovers,
  // keeping the age limit and original updatedAt timestamps intact.
  const omitProvider = (fallbackFailure: string): CashbackOffer[] => {
    options.logger.warn(
      `${options.label}: ${reason}; ${fallbackFailure}; skipping provider for this run`,
    );
    return [];
  };

  const previousProviders = options.previousOfferProviders ?? [options.provider];
  const providerOffers = previousProviders.flatMap(
    (provider) => options.previousOffersByProvider.get(provider) ?? [],
  );
  const offerFilter = options.previousOfferFilter;
  const candidateOffers = offerFilter === undefined
    ? providerOffers
    : providerOffers.filter((offer) => offerFilter(offer));
  if (candidateOffers.length === 0) {
    return omitProvider("no previous offers available for fallback");
  }

  const newestUpdatedAt = readNewestUpdatedAt(candidateOffers);
  if (newestUpdatedAt === undefined) {
    return omitProvider("previous offers have no valid updatedAt for fallback");
  }

  const ageMs = Date.now() - newestUpdatedAt.getTime();
  const maxAgeDays = options.maxPreviousOfferAgeDays;
  if (
    maxAgeDays !== undefined &&
    ageMs > maxAgeDays * 24 * 60 * 60 * 1000
  ) {
    return omitProvider(
      `previous offers are ${formatAge(ageMs)} old, above the ${maxAgeDays} day fallback limit`,
    );
  }

  // Each reused offer must itself be within the limit: a hand-written entry
  // from May must not ride along with yesterday's crawl.
  const previousOffers = maxAgeDays === undefined
    ? candidateOffers
    : candidateOffers.filter((offer) => Date.now() - Date.parse(offer.updatedAt) <= maxAgeDays * 24 * 60 * 60 * 1000);

  options.logger.warn(
    `${options.label}: ${reason}; keeping ${previousOffers.length} offers from previous index (${formatAge(ageMs)} old)`,
  );
  return previousOffers;
}

export function readNewestUpdatedAt(offers: CashbackOffer[]): Date | undefined {
  let newestTime = Number.NEGATIVE_INFINITY;

  for (const offer of offers) {
    const time = Date.parse(offer.updatedAt);
    if (Number.isFinite(time) && time > newestTime) {
      newestTime = time;
    }
  }

  return newestTime === Number.NEGATIVE_INFINITY
    ? undefined
    : new Date(newestTime);
}

function formatAge(ageMs: number): string {
  if (ageMs < 0) {
    return "0 days";
  }

  const ageDays = ageMs / (24 * 60 * 60 * 1000);
  if (ageDays < 1) {
    const ageHours = Math.max(1, Math.round(ageMs / (60 * 60 * 1000)));
    return `${ageHours} hour${ageHours === 1 ? "" : "s"}`;
  }

  const roundedDays = Math.round(ageDays * 10) / 10;
  return `${roundedDays} day${roundedDays === 1 ? "" : "s"}`;
}
