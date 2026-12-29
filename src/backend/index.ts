import { copyFile } from "node:fs/promises";
import { resolve } from "node:path";
import {
  buildCashbackIndex,
  type CashbackOffer,
  type CashbackProvider,
  isCashbackIndex,
  normalizeDomainInput,
  parseUrl,
  uniqueOffers,
} from "../shared/cashback.js";
import {
  fetchNokBaseRates,
  STATIC_NOK_BASE_RATES,
} from "../shared/exchange-rates.js";
import {
  addFixedRewardSortValues,
} from "../shared/reward-calculation.js";
import { buildProviderMeta } from "../shared/provider-data.js";
import { buildDomainLookup } from "./domain-lookup.js";
import { readDomainRedirects } from "./domain-redirects.js";
import { readJsonFile, writeJsonFile } from "./json-file.js";
import { createConsoleLogger, type Logger } from "./logger.js";
import {
  collectProviderOffers,
  type CollectProviderOffersOptions,
} from "./provider-offers.js";
import { readManualOffers } from "./manual-offers.js";
import { readProviderOverrides } from "./provider-overrides.js";
import { checkScraperApiKeys, createScraperApiRotation } from "./scraperapi-status.js";
import { checkSourceHealth, isSourceHealth, logSourceWarnings, type SourceResult } from "./source-health.js";
import { crawlKlarna } from "./providers/klarna.js";
import { collectPokeprisCatalog, writePokeprisCatalog } from "./pokepris-catalog.js";
import { collectGroceryOffers } from "./grocery-offers.js";
import { collectPrisjaktDeals } from "./prisjakt-deals.js";
import { collectProductDeals } from "./product-deals.js";
import { pruneOfferImages } from "./offer-images.js";
import { createDealMerchantLookup } from "../shared/deal-merchants.js";
import { collectElectricitySupplierCatalog } from "./electricity-supplier-catalog.js";
import { collectMobileSupplierCatalog } from "./mobile-supplier-catalog.js";
import { crawlRemember } from "./providers/remember.js";
import { fetchSas } from "./providers/sas.js";
import { fetchDealpass } from "./providers/dealpass.js";
import { fetchNorwegianReward } from "./providers/norwegian.js";
import { fetchInstabank } from "./providers/instabank.js";
import { crawlTrumf } from "./providers/trumf.js";
import { crawlCuponation } from "./providers/cuponation.js";
import { fetchDnb, fetchDnbSats, fetchDnbSupertilbud } from "./providers/dnb.js";
import { fetchCurve } from "./providers/curve.js";
import { crawlFinnkupongkoder } from "./providers/finnkupongkoder.js";
import { crawlKickback } from "./providers/kickback.js";
import { crawlRabattkode } from "./providers/rabattkode.js";
import { crawlNorskfamilie } from "./providers/norskfamilie.js";
import { crawlTrustdeals } from "./providers/trustdeals.js";
import { crawlLogbuy } from "./providers/logbuy.js";
import { crawlObos } from "./providers/obos.js";
import { crawlVebl, isVeblOffer, VEBL_LIST_URL } from "./providers/vebl.js";
import { crawlUsbl } from "./providers/usbl.js";
import { crawlBate } from "./providers/bate.js";
import { crawlTobb } from "./providers/tobb.js";
import { crawlNaf } from "./providers/naf.js";
import { crawlTekna } from "./providers/tekna.js";
import { crawlNito } from "./providers/nito.js";
import { crawlSparebank1 } from "./providers/sparebank1.js";
import { crawlStudentkortet } from "./providers/studentkortet.js";
import { crawlNettbonus } from "./providers/nettbonus.js";
import { buildSpennOffers, fetchSpennSource } from "./providers/spenn.js";
import { fetchSpareborsen } from "./providers/spareborsen.js";
import { crawlRabble } from "./providers/rabble.js";
import { fetchDreams } from "./providers/dreams.js";
import { fetchUtdanningiBergen } from "./providers/utdanningibergen.js";
import { fetchUnidays } from "./providers/unidays.js";
import { crawlStudentTorget } from "./providers/studenttorget.js";
import { fetchUnio } from "./providers/unio.js";
import { crawlCoop } from "./providers/coop.js";
import { crawlElkjop } from "./providers/elkjop.js";
import { fetchAkademikerne } from "./providers/akademikerne.js";
import { fetchHuseierne } from "./providers/huseierne.js";
import { fetchHuseierforbundet } from "./providers/huseierforbundet.js";
import { fetchAmcar } from "./providers/amcar.js";
import { fetchHorselsforbundet } from "./providers/horselsforbundet.js";
import { fetchKnbf } from "./providers/knbf.js";
import { crawlNjff } from "./providers/njff.js";
import { fetchPensjonistforbundet } from "./providers/pensjonistforbundet.js";
import { fetchKna } from "./providers/kna.js";
import { fetchSyklistforeningen } from "./providers/syklistforeningen.js";
import { fetchRevmatikerforbundet } from "./providers/revmatikerforbundet.js";
import { fetchRedningsselskapet } from "./providers/redningsselskapet.js";
import { fetchLhl } from "./providers/lhl.js";
import { fetchSkiforeningen } from "./providers/skiforeningen.js";
import { fetchAgrol } from "./providers/agrol.js";
import { fetchKondis } from "./providers/kondis.js";
import { fetchBbl } from "./providers/bbl.js";
import { fetchElbil } from "./providers/elbilforeningen.js";
import { fetchYs } from "./providers/ys.js";
import { fetchLofavor } from "./providers/lofavor.js";
import { fetchPartnerAds, isPartnerAdsOffer } from "./providers/partnerads.js";
import { fetchTradeTracker } from "./providers/tradetracker.js";
import { fetchAwin, isAwinOffer } from "./providers/awin.js";
import { fetchAddrevenue } from "./providers/addrevenue.js";
import { fetchOrion } from "./providers/orion.js";
import { fetchDaisycon } from "./providers/daisycon.js";
import { fetchTradedoubler } from "./providers/tradedoubler.js";
import { fetchCoupert } from "./providers/coupert.js";
import { fetchRabatta } from "./providers/rabatta.js";
import { fetchGratisbursdag } from "./providers/gratisbursdag.js";
import { fetchGratis, fetchGjerrigknark } from "./providers/free-offers.js";
import { fetchSparelosen } from "./providers/sparelosen.js";
import { fetchBabypakker } from "./providers/babypakker.js";

const STALE_PROVIDER_FALLBACK_MAX_AGE_DAYS = 14;

type CliConfig = {
  outputPath: string;
  manualOffersPath: string;
  providerOverridesPath: string;
  klarnaStartUrl: string;
  klarnaMaxPages: number;
  klarnaProxyUrls: string[];
  rememberStartUrl: string;
  trumfStartUrl: string;
  sasApiUrl: string;
  tfBankApiUrl: string;
  santanderApiUrl: string;
  bblPageUrl: string;
  elbilApiUrl: string;
  ysApiUrl: string;
  lofavorStartUrl: string;
  norwegianApiUrl: string;
  norwegianGridListId: number;
  instabankStartUrl: string;
  instabankCardUrl: string;
  maxRequestsPerCrawl: number;
  skipKlarna: boolean;
  skipRemember: boolean;
  skipTrumf: boolean;
  skipSas: boolean;
  skipTfBank: boolean;
  skipSantander: boolean;
  skipBbl: boolean;
  skipElbil: boolean;
  skipYs: boolean;
  skipLofavor: boolean;
  skipNorwegian: boolean;
  skipInstabank: boolean;
  skipCuponation: boolean;
  skipDnb: boolean;
  skipCurve: boolean;
  skipFinnkupongkoder: boolean;
  skipKickback: boolean;
  skipRabattkode: boolean;
  skipNorskfamilie: boolean;
  skipTrustdeals: boolean;
  skipLogbuy: boolean;
  skipObos: boolean;
  skipVebl: boolean;
  skipUsbl: boolean;
  skipBate: boolean;
  skipTobb: boolean;
  skipNaf: boolean;
  skipTekna: boolean;
  skipNito: boolean;
  skipSparebank1: boolean;
  skipStudentkortet: boolean;
  skipNettbonus: boolean;
  skipSpenn: boolean;
  skipSpareborsen: boolean;
  skipRabble: boolean;
  skipDreams: boolean;
  skipUtdanningibergen: boolean;
  skipUnidays: boolean;
  skipDnbSupertilbud: boolean;
  skipStudentTorget: boolean;
  skipUnio: boolean;
  skipCoop: boolean;
  skipElkjop: boolean;
  skipAkademikerne: boolean;
  skipHuseierne: boolean;
  skipHuseierforbundet: boolean;
  skipAmcar: boolean;
  skipHorselsforbundet: boolean;
  skipKnbf: boolean;
  skipNjff: boolean;
  skipPensjonistforbundet: boolean;
  skipKna: boolean;
  skipSyklistforeningen: boolean;
  skipRevmatikerforbundet: boolean;
  skipRedningsselskapet: boolean;
  skipLhl: boolean;
  skipSkiforeningen: boolean;
  skipAgrol: boolean;
  skipKondis: boolean;
  skipPartnerAds: boolean;
  skipTradeTracker: boolean;
  skipAwin: boolean;
  skipAddrevenue: boolean;
  skipOrion: boolean;
  skipDaisycon: boolean;
  skipTradedoubler: boolean;
  skipCoupert: boolean;
  skipRabatta: boolean;
  skipGratisbursdag: boolean;
  skipGratis: boolean;
  skipGjerrigknark: boolean;
  skipSparelosen: boolean;
  skipBabypakker: boolean;
  skipPokeprisCatalog: boolean;
  pokeprisOrigin: string;
  pokeprisCatalogPath: string;
  skipElectricityCatalog: boolean;
  electricityCatalogPath: string;
  skipMobileCatalog: boolean;
  mobileCatalogPath: string;
  skipGroceryOffers: boolean;
  groceryOffersPath: string;
  skipPrisjaktDeals: boolean;
  prisjaktDealsPath: string;
  rabattaShopSlugs: string[];
  sourceHealthPath: string;
  sourceWarningsPath: string;
  dnbPageDataUrl: string;
  dnbSupertilbudPageDataUrl: string;
  cuponationStartUrl: string;
  finnkupongkoderStartUrl: string;
  finnkupongkoderProxyUrls: string[];
  kickbackStartUrl: string;
  trustdealsStartUrl: string;
  logbuyStartUrl: string;
  obosStartUrl: string;
  veblStartUrl: string;
  usblStartUrl: string;
  bateStartUrl: string;
  tobbStartUrl: string;
  nafStartUrl: string;
  teknaStartUrl: string;
  nitoStartUrl: string;
  sparebank1StartUrl: string;
  studentkortetStartUrl: string;
  nettbonusStartUrl: string;
  elkjopStartUrl: string;
  elkjopProxyUrls: string[];
  njffStartUrl: string;
};

async function main(): Promise<void> {
  const logger = createConsoleLogger();
  const config = readCliConfig(process.argv.slice(2));
  const generatedAt = new Date().toISOString();
  const previousOffersByProvider = await readPreviousOffersByProvider(
    config.outputPath,
    logger,
  );
  const sourceResults: SourceResult[] = [];
  const collectOffers = (
    options: Omit<
      CollectProviderOffersOptions,
      "logger" | "previousOffersByProvider"
    >,
  ) => {
    // One failing source must not abort the whole crawl: by default every
    // provider reuses its own offers for up to 14 days (original updatedAt
    // kept) and is omitted after that. A source can still override this.
    return collectProviderOffers({
      maxPreviousOfferAgeDays: STALE_PROVIDER_FALLBACK_MAX_AGE_DAYS,
      reusePreviousOnFailure: true,
      ...options,
      onResult: (result) => { sourceResults.push(result); },
      logger,
      previousOffersByProvider,
    });
  };
  const manualOffers = await readManualOffers(config.manualOffersPath);
  const providerOverrides = await readProviderOverrides(
    config.providerOverridesPath,
  );
  // Sources that no domain lookup waits for start now and are awaited later.
  // Awin allows 20 API requests per minute, so its programme details take
  // about four minutes; Phase 3 runs meanwhile and Awin's domains join the
  // full lookup in Phase 4. Spenn fetches its offers and refunder rates now
  // and maps merchant names in Phase 4. Rabatta's public Norwegian catalogue
  // provides exact locale-specific shop ids, so no Swedish, Danish or Finnish
  // variants are accepted by fuzzy search. --rabatta-shops can restrict local
  // test crawls.
  // A rejected Awin token must not stop the other sources, so a failed run
  // reuses Awin's own offers for up to 14 days, like the other providers.
  const awinOffersPromise = startEarly(config.skipAwin ? Promise.resolve([]) : collectOffers({
    label: "Awin",
    maxPreviousOfferAgeDays: STALE_PROVIDER_FALLBACK_MAX_AGE_DAYS,
    previousOfferFilter: isAwinOffer,
    provider: "cbn",
    reusePreviousOnFailure: true,
    run: () => fetchAwin({
      generatedAt, logger,
    }),
  }));
  const spennSourcePromise = config.skipSpenn ? undefined : startEarly(fetchSpennSource({ logger }));
  // Not a cashback source: a merchant-URL catalog for Pokepris price matches.
  const pokeprisCatalogPromise = config.skipPokeprisCatalog ? undefined : startEarly(collectPokeprisCatalog({
    generatedAt, logger, origin: config.pokeprisOrigin, previousPath: config.pokeprisCatalogPath,
  }));
  const electricityCatalogPromise = config.skipElectricityCatalog ? undefined : startEarly(collectElectricitySupplierCatalog({
    generatedAt, logger, previousPath: config.electricityCatalogPath,
  }));
  // Not a cashback source: Tek's operator domains for the mobile price match.
  const mobileCatalogPromise = config.skipMobileCatalog ? undefined : startEarly(collectMobileSupplierCatalog({
    generatedAt, logger, previousPath: config.mobileCatalogPath,
  }));
  // Not a cashback source: this week's supermarket flyer offers for cashbacknorge.no/dagligvarer.
  const groceryOffersPromise = config.skipGroceryOffers ? undefined : startEarly(collectGroceryOffers({ generatedAt, logger }));
  // Not a cashback source either: Prisjakt's "Dagens tilbud" for cashbacknorge.no/tilbud.
  const prisjaktDealsPromise = config.skipPrisjaktDeals ? undefined : startEarly(collectPrisjaktDeals({ generatedAt, logger,
    merchantDomain: createDealMerchantLookup({ offers: [...previousOffersByProvider.values()].flat() }),
  }));
  const productDealsPromise = config.skipPrisjaktDeals ? undefined : startEarly(Promise.all([
    prisjaktDealsPromise!, createScraperApiRotation(readScraperApiKeys(), logger),
  ]).then(([prisjakt, scraperApi]) => collectProductDeals({ generatedAt, logger,
    ...(prisjakt ? { prisjakt } : {}), merchantDomain: createDealMerchantLookup({ offers: [...previousOffersByProvider.values()].flat() }),
    // Godpris blocks GitHub Actions (HTTP 405); its requests go through ScraperAPI's API with a Norwegian exit.
    ...(scraperApi ? { godprisRequestUrl: scraperApi.forward, godprisNextRequestUrl: scraperApi.next } : {}),
  })));
  const rabattaOffersPromise = startEarly(config.skipRabatta ? Promise.resolve([]) : collectOffers({
    label: "Rabatta",
    maxPreviousOfferAgeDays: STALE_PROVIDER_FALLBACK_MAX_AGE_DAYS,
    // Rabatta shares the rabattkode provider key with the Rabattkode source,
    // so the fallback must only reuse the offers that came from rabatta.app.
    previousOfferFilter: (offer) =>
      parseUrl(offer.sourceUrl)?.hostname === "rabatta.app",
    provider: "rabattkode",
    reusePreviousOnFailure: true,
    run: () => fetchRabatta({
      generatedAt,
      logger,
      ...(config.rabattaShopSlugs.length === 0
        ? {}
        : { shopSlugs: config.rabattaShopSlugs }),
    }),
  }));

  // Phase 1: Crawl providers that have real merchant URLs (parallel)
  const [
    klarnaOffers,
    rememberOffers,
    tfBankOffers,
    santanderOffers,
    bblOffers,
    elbilOffers,
    ysOffers,
    lofavorOffers,
    norwegianOffers,
    instabankOffers,
    dnbOffers,
    dnbSatsOffers,
    dnbSupertilbudOffers,
    norskfamilieOffers,
    obosOffers,
    veblOffers,
    sparebank1Offers,
    spareborsenOffers,
    dreamsOffers,
    utdanningibergenOffers,
    unidaysOffers,
    unioOffers,
    coopOffers,
    partnerAdsOffers,
    tradeTrackerOffers,
    addrevenueOffers,
    orionOffers,
    daisyconOffers,
    tradedoublerOffers,
  ] = await Promise.all([
    config.skipKlarna ? Promise.resolve([]) : collectOffers({
      fallbackWhenEmpty: true,
      label: "Klarna",
      maxPreviousOfferAgeDays: STALE_PROVIDER_FALLBACK_MAX_AGE_DAYS,
      provider: "klarna",
      reusePreviousOnFailure: true,
      run: () => crawlKlarna({
        generatedAt, logger, maxPages: config.klarnaMaxPages,
        overrides: providerOverrides, startUrl: config.klarnaStartUrl,
        proxyUrls: config.klarnaProxyUrls,
      }),
    }),
    config.skipRemember ? Promise.resolve([]) : collectOffers({
      label: "re:member",
      provider: "remember",
      run: () => crawlRemember({
        generatedAt, logger, maxRequestsPerCrawl: config.maxRequestsPerCrawl,
        overrides: providerOverrides, startUrl: config.rememberStartUrl,
      }),
    }),
    config.skipTfBank ? Promise.resolve([]) : collectOffers({
      label: "TF Bank",
      provider: "tfbank",
      run: () => fetchDealpass({
        generatedAt, logger, apiUrl: config.tfBankApiUrl,
        provider: "tfbank", label: "TF Bank",
        siteBaseUrl: "https://tfbank.dealpass.no",
        overrides: providerOverrides,
      }),
    }),
    config.skipSantander ? Promise.resolve([]) : collectOffers({
      fallbackWhenEmpty: true,
      label: "Santander",
      maxPreviousOfferAgeDays: STALE_PROVIDER_FALLBACK_MAX_AGE_DAYS,
      provider: "santander",
      reusePreviousOnFailure: true,
      run: () => fetchDealpass({
        generatedAt, logger, apiUrl: config.santanderApiUrl,
        provider: "santander", label: "Santander",
        siteBaseUrl: "https://santander.dealpass.no",
        overrides: providerOverrides,
      }),
    }),
    config.skipBbl ? Promise.resolve([]) : collectOffers({
      fallbackWhenEmpty: true,
      label: "BBL Fordel",
      maxPreviousOfferAgeDays: STALE_PROVIDER_FALLBACK_MAX_AGE_DAYS,
      provider: "bbl",
      reusePreviousOnFailure: true,
      run: () => fetchBbl({
        generatedAt, logger, pageUrl: config.bblPageUrl,
        overrides: providerOverrides,
      }),
    }),
    config.skipElbil ? Promise.resolve([]) : collectOffers({
      fallbackWhenEmpty: true,
      label: "Elbilforeningen",
      maxPreviousOfferAgeDays: STALE_PROVIDER_FALLBACK_MAX_AGE_DAYS,
      provider: "elbilforeningen",
      reusePreviousOnFailure: true,
      run: () => fetchElbil({
        generatedAt, logger, apiUrl: config.elbilApiUrl,
        overrides: providerOverrides,
      }),
    }),
    config.skipYs ? Promise.resolve([]) : collectOffers({
      fallbackWhenEmpty: true,
      label: "YS",
      maxPreviousOfferAgeDays: STALE_PROVIDER_FALLBACK_MAX_AGE_DAYS,
      provider: "ys",
      reusePreviousOnFailure: true,
      run: () => fetchYs({
        generatedAt, logger, apiUrl: config.ysApiUrl,
        overrides: providerOverrides,
      }),
    }),
    config.skipLofavor ? Promise.resolve([]) : collectOffers({
      fallbackWhenEmpty: true,
      label: "LO Favør",
      maxPreviousOfferAgeDays: STALE_PROVIDER_FALLBACK_MAX_AGE_DAYS,
      provider: "lofavor",
      reusePreviousOnFailure: true,
      run: () => fetchLofavor({
        generatedAt, logger, startUrl: config.lofavorStartUrl,
        overrides: providerOverrides,
      }),
    }),
    config.skipNorwegian ? Promise.resolve([]) : collectOffers({
      fallbackWhenEmpty: true,
      label: "Norwegian Reward",
      maxPreviousOfferAgeDays: STALE_PROVIDER_FALLBACK_MAX_AGE_DAYS,
      provider: "norwegian",
      reusePreviousOnFailure: true,
      run: () => fetchNorwegianReward({
        generatedAt, logger, apiUrl: config.norwegianApiUrl,
        gridListId: config.norwegianGridListId,
        overrides: providerOverrides,
      }),
    }),
    config.skipInstabank ? Promise.resolve([]) : collectOffers({
      fallbackWhenEmpty: true,
      label: "Instabank",
      maxPreviousOfferAgeDays: STALE_PROVIDER_FALLBACK_MAX_AGE_DAYS,
      provider: "instabank",
      reusePreviousOnFailure: true,
      run: () => fetchInstabank({ generatedAt, logger, startUrl: config.instabankStartUrl, cardUrl: config.instabankCardUrl }),
    }),
    config.skipDnb ? Promise.resolve([]) : collectOffers({
      fallbackWhenEmpty: true,
      label: "DNB",
      maxPreviousOfferAgeDays: STALE_PROVIDER_FALLBACK_MAX_AGE_DAYS,
      previousOfferFilter: (offer) => offer.sourceUrl === "https://www.dnb.no/kundeprogram/fordeler/faste-rabatter",
      provider: "dnb",
      reusePreviousOnFailure: true,
      run: () => fetchDnb({
        generatedAt, logger, pageDataUrl: config.dnbPageDataUrl,
      }),
    }),
    config.skipDnb ? Promise.resolve([]) : collectOffers({
      label: "DNB SATS",
      maxPreviousOfferAgeDays: STALE_PROVIDER_FALLBACK_MAX_AGE_DAYS,
      previousOfferFilter: (offer) => offer.sourceUrl === "https://www.dnb.no/kundeprogram/fordeler/sats",
      provider: "dnb",
      reusePreviousOnFailure: true,
      run: () => fetchDnbSats({
        generatedAt, logger, pageDataUrl: "https://www.dnb.no/kundeprogram/fordeler/sats",
      }),
    }),
    config.skipDnbSupertilbud ? Promise.resolve([]) : collectOffers({
      label: "DNB Supertilbud",
      // Twelve short campaigns a year; the page says so when there is none.
      mayBeEmpty: true,
      // Monthly promotions must never be revived from an earlier crawl.
      previousOfferFilter: () => false,
      provider: "dnb",
      reusePreviousOnFailure: true,
      run: () => fetchDnbSupertilbud({
        generatedAt, logger, pageDataUrl: config.dnbSupertilbudPageDataUrl,
      }),
    }),
    config.skipNorskfamilie ? Promise.resolve([]) : collectOffers({
      label: "Norskfamilie",
      provider: "norskfamilie",
      run: () => crawlNorskfamilie(),
    }),
    config.skipObos ? Promise.resolve([]) : collectOffers({
      label: "OBOS",
      provider: "obos",
      run: () => crawlObos({
        generatedAt, logger, maxRequestsPerCrawl: config.maxRequestsPerCrawl,
        overrides: providerOverrides, startUrl: config.obosStartUrl,
      }),
    }),
    // BOB and Vestbo merged into Vebl; bob.no and vestbo.no redirect there.
    config.skipVebl ? Promise.resolve([]) : collectOffers({
      fallbackWhenEmpty: true,
      label: "Vebl",
      previousOfferFilter: isVeblOffer,
      previousOfferProviders: ["vebl", "rabattkode"],
      provider: "vebl",
      run: () => crawlVebl({
        generatedAt, logger, overrides: providerOverrides, startUrl: config.veblStartUrl,
      }),
    }),
    config.skipSparebank1 ? Promise.resolve([]) : collectOffers({
      label: "SpareBank 1",
      provider: "sparebank1",
      run: () => crawlSparebank1({
        generatedAt, logger, maxRequestsPerCrawl: config.maxRequestsPerCrawl,
        startUrl: config.sparebank1StartUrl,
      }),
    }),
    config.skipSpareborsen ? Promise.resolve([]) : collectOffers({
      label: "Sparebørsen",
      provider: "spareborsen",
      run: () => fetchSpareborsen({
        generatedAt, logger, overrides: providerOverrides.spareborsen ?? {},
      }),
    }),
    config.skipDreams ? Promise.resolve([]) : collectOffers({
      fallbackWhenEmpty: true,
      label: "Dreams",
      maxPreviousOfferAgeDays: STALE_PROVIDER_FALLBACK_MAX_AGE_DAYS,
      provider: "dreams",
      reusePreviousOnFailure: true,
      run: () => fetchDreams({
        generatedAt, logger, overrides: providerOverrides.dreams ?? {},
      }),
    }),
    config.skipUtdanningibergen ? Promise.resolve([]) : collectOffers({
      label: "Utdanning i Bergen",
      provider: "utdanningibergen",
      fallbackWhenEmpty: true,
      maxPreviousOfferAgeDays: STALE_PROVIDER_FALLBACK_MAX_AGE_DAYS,
      reusePreviousOnFailure: true,
      run: () => fetchUtdanningiBergen({
        generatedAt, logger, overrides: providerOverrides.utdanningibergen ?? {},
      }),
    }),
    config.skipUnidays ? Promise.resolve([]) : collectOffers({
      fallbackWhenEmpty: true,
      label: "UNiDAYS",
      maxPreviousOfferAgeDays: STALE_PROVIDER_FALLBACK_MAX_AGE_DAYS,
      provider: "unidays",
      reusePreviousOnFailure: true,
      run: () => fetchUnidays({
        generatedAt, logger,
      }),
    }),
    config.skipUnio ? Promise.resolve([]) : collectOffers({
      fallbackWhenEmpty: true,
      label: "Unio",
      maxPreviousOfferAgeDays: STALE_PROVIDER_FALLBACK_MAX_AGE_DAYS,
      provider: "unio",
      reusePreviousOnFailure: true,
      run: () => fetchUnio({
        generatedAt, logger,
      }),
    }),
    config.skipCoop ? Promise.resolve([]) : collectOffers({
      label: "Coop",
      provider: "coop",
      run: () => crawlCoop({
        generatedAt, logger, overrides: providerOverrides,
      }),
    }),
    config.skipPartnerAds ? Promise.resolve([]) : collectOffers({
      label: "Partner-Ads",
      previousOfferFilter: isPartnerAdsOffer,
      provider: "cbn",
      run: () => fetchPartnerAds({
        generatedAt, logger,
      }),
    }),
    config.skipTradeTracker ? Promise.resolve([]) : collectOffers({
      label: "TradeTracker",
      provider: "cbn",
      run: () => fetchTradeTracker({
        generatedAt, logger,
      }),
    }),
    config.skipAddrevenue ? Promise.resolve([]) : collectOffers({
      label: "Addrevenue",
      provider: "cbn",
      run: () => fetchAddrevenue({
        generatedAt, logger,
      }),
    }),
    config.skipOrion ? Promise.resolve([]) : collectOffers({
      label: "Orion",
      provider: "cbn",
      run: () => fetchOrion({
        generatedAt, logger,
      }),
    }),
    config.skipDaisycon ? Promise.resolve([]) : collectOffers({
      label: "Daisycon",
      provider: "cbn",
      run: () => fetchDaisycon({
        generatedAt, logger,
      }),
    }),
    config.skipTradedoubler ? Promise.resolve([]) : collectOffers({
      label: "Tradedoubler",
      provider: "cbn",
      run: () => fetchTradedoubler({
        generatedAt, logger, overrides: providerOverrides.tradedoubler ?? {},
      }),
    }),
  ]);
  logger.info(`Norskfamilie: ${norskfamilieOffers.length} offers`);

  // Phase 2: Build domain lookup from providers with known-good URLs
  const domainLookup = buildDomainLookup([
    ...klarnaOffers,
    ...rememberOffers,
    ...tfBankOffers,
    ...santanderOffers,
    ...bblOffers,
    ...elbilOffers,
    ...ysOffers,
    ...lofavorOffers,
    ...norwegianOffers,
    ...dnbOffers,
    ...dnbSatsOffers,
    ...dnbSupertilbudOffers,
    ...norskfamilieOffers,
    ...obosOffers,
    ...veblOffers,
    ...sparebank1Offers,
    ...spareborsenOffers,
    ...coopOffers,
    ...partnerAdsOffers,
    ...tradeTrackerOffers,
    ...addrevenueOffers,
    ...orionOffers,
    ...daisyconOffers,
    ...tradedoublerOffers,
    ...utdanningibergenOffers,
    ...unioOffers,
    ...manualOffers,
  ]);
  logger.info(`Domain lookup: ${domainLookup.size} merchant names with known domains`);

  // Phase 3: Crawl providers that need cross-referencing for domains (parallel)
  const [
    trumfOffers,
    sasOffers,
    curveOffers,
    rabattkodeOffers,
    cuponationOffers,
    trustdealsOffers,
    kickbackOffers,
    finnkupongkoderOffers,
    logbuyOffers,
    usblOffers,
    bateOffers,
    tobbOffers,
    nafOffers,
    teknaOffers,
    nitoOffers,
    studentkortetOffers,
    nettbonusOffers,
    rabbleOffers,
    studentTorgetOffers,
    elkjopOffers,
    akademikerneOffers,
    huseierneOffers,
    huseierforbundetOffers,
    amcarOffers,
    horselsforbundetOffers,
    knbfOffers,
    njffOffers,
    pensjonistforbundetOffers,
    knaOffers,
    syklistforeningenOffers,
    revmatikerforbundetOffers,
    redningsselskapetOffers,
    lhlOffers,
    skiforeningenOffers,
    agrolOffers,
    kondisOffers,
  ] = await Promise.all([
    config.skipTrumf ? Promise.resolve([]) : collectOffers({
      label: "Trumf",
      provider: "trumf",
      run: () => crawlTrumf({
        generatedAt, logger, maxRequestsPerCrawl: config.maxRequestsPerCrawl,
        overrides: providerOverrides, startUrl: config.trumfStartUrl, domainLookup,
      }),
    }),
    config.skipSas ? Promise.resolve([]) : collectOffers({
      label: "SAS",
      provider: "sas",
      run: () => fetchSas({
        generatedAt, logger, overrides: providerOverrides,
        apiUrl: config.sasApiUrl, domainLookup,
      }),
    }),
    config.skipCurve ? Promise.resolve([]) : collectOffers({
      label: "Curve",
      provider: "curve",
      run: () => fetchCurve({ generatedAt, logger }),
    }),
    config.skipRabattkode ? Promise.resolve([]) : collectOffers({
      label: "Rabattkode",
      provider: "rabattkode", reusePreviousOnFailure: true,
      maxPreviousOfferAgeDays: STALE_PROVIDER_FALLBACK_MAX_AGE_DAYS,
      // The "rabattkode" key is shared with CupoNation, TrustDeals, Kickback,
      // Rabatta, FinnKupongkoder and Vebl (formerly BOB) codes; only reuse Rabattkode's own.
      previousOfferFilter: (offer) => !isOtherCodeSourceOffer(offer),
      run: () => crawlRabattkode({ generatedAt, logger }),
    }),
    config.skipCuponation ? Promise.resolve([]) : collectOffers({
      label: "CupoNation",
      // The code sources below share the "rabattkode" key; on failure each
      // reuses only offers from its own site, never Rabattkode's or another's.
      provider: "rabattkode",
      previousOfferFilter: (offer) => hasSourceHost(offer, "cuponation.no"),
      run: () => crawlCuponation({
        generatedAt, logger, startUrl: config.cuponationStartUrl,
      }),
    }),
    config.skipTrustdeals ? Promise.resolve([]) : collectOffers({
      label: "TrustDeals",
      provider: "rabattkode",
      previousOfferFilter: (offer) => hasSourceHost(offer, "trustdeals.no"),
      run: () => crawlTrustdeals({
        generatedAt, logger, startUrl: config.trustdealsStartUrl,
      }),
    }),
    config.skipKickback ? Promise.resolve([]) : collectOffers({
      label: "Kickback",
      provider: "rabattkode",
      previousOfferFilter: (offer) => hasSourceHost(offer, "kickback.no"),
      run: () => crawlKickback({
        domainLookup, generatedAt, logger,
        maxRequestsPerCrawl: config.maxRequestsPerCrawl, startUrl: config.kickbackStartUrl,
      }),
    }),
    config.skipFinnkupongkoder ? Promise.resolve([]) : collectOffers({
      label: "FinnKupongkoder",
      // Its offers usually link the merchant's own store URL, so a failed run
      // mostly finds nothing to reuse and skips the source instead.
      provider: "rabattkode",
      previousOfferFilter: (offer) => hasSourceHost(offer, "finnkupongkoder.no"),
      run: () => crawlFinnkupongkoder({
        generatedAt, logger,
        maxRequestsPerCrawl: config.maxRequestsPerCrawl, startUrl: config.finnkupongkoderStartUrl,
        proxyUrls: config.finnkupongkoderProxyUrls,
      }),
    }),
    config.skipLogbuy ? Promise.resolve([]) : collectOffers({
      label: "LogBuy",
      provider: "logbuy",
      run: () => crawlLogbuy({
        domainLookup, generatedAt, logger,
        maxRequestsPerCrawl: config.maxRequestsPerCrawl,
        overrides: providerOverrides, startUrl: config.logbuyStartUrl,
      }),
    }),
    config.skipUsbl ? Promise.resolve([]) : collectOffers({
      label: "USBL",
      provider: "usbl",
      run: () => crawlUsbl({
        domainLookup, generatedAt, logger,
        overrides: providerOverrides, startUrl: config.usblStartUrl,
      }),
    }),
    config.skipBate ? Promise.resolve([]) : collectOffers({
      label: "Bate",
      provider: "bate",
      run: () => crawlBate({
        domainLookup, generatedAt, logger,
        maxRequestsPerCrawl: config.maxRequestsPerCrawl,
        overrides: providerOverrides, startUrl: config.bateStartUrl,
      }),
    }),
    config.skipTobb ? Promise.resolve([]) : collectOffers({
      label: "TOBB",
      provider: "tobb",
      run: () => crawlTobb({
        domainLookup, generatedAt, logger,
        maxRequestsPerCrawl: config.maxRequestsPerCrawl,
        overrides: providerOverrides, startUrl: config.tobbStartUrl,
      }),
    }),
    config.skipNaf ? Promise.resolve([]) : collectOffers({
      label: "NAF",
      provider: "naf",
      run: () => crawlNaf({
        domainLookup, generatedAt, logger,
        overrides: providerOverrides, startUrl: config.nafStartUrl,
      }),
    }),
    config.skipTekna ? Promise.resolve([]) : collectOffers({
      label: "Tekna",
      provider: "tekna",
      run: () => crawlTekna({
        domainLookup, generatedAt, logger,
        maxRequestsPerCrawl: config.maxRequestsPerCrawl,
        overrides: providerOverrides, startUrl: config.teknaStartUrl,
      }),
    }),
    config.skipNito ? Promise.resolve([]) : collectOffers({
      label: "NITO",
      provider: "nito",
      run: () => crawlNito({
        domainLookup, generatedAt, logger,
        maxRequestsPerCrawl: config.maxRequestsPerCrawl,
        overrides: providerOverrides, startUrl: config.nitoStartUrl,
      }),
    }),
    config.skipStudentkortet ? Promise.resolve([]) : collectOffers({
      fallbackWhenEmpty: true,
      label: "Studentkortet",
      maxPreviousOfferAgeDays: STALE_PROVIDER_FALLBACK_MAX_AGE_DAYS,
      provider: "studentkortet",
      reusePreviousOnFailure: true,
      run: () => crawlStudentkortet({
        domainLookup, generatedAt, logger,
        overrides: providerOverrides, startUrl: config.studentkortetStartUrl,
      }),
    }),
    config.skipNettbonus ? Promise.resolve([]) : collectOffers({
      label: "Nettbonus",
      provider: "nettbonus",
      run: () => crawlNettbonus({
        domainLookup, generatedAt, logger,
        overrides: providerOverrides, startUrl: config.nettbonusStartUrl,
      }),
    }),
    config.skipRabble ? Promise.resolve([]) : collectOffers({
      label: "Rabble",
      provider: "rabble",
      run: () => crawlRabble({
        domainLookup, generatedAt, logger,
        overrides: providerOverrides,
      }),
    }),
    config.skipStudentTorget ? Promise.resolve([]) : collectOffers({
      fallbackWhenEmpty: true,
      label: "StudentTorget",
      maxPreviousOfferAgeDays: STALE_PROVIDER_FALLBACK_MAX_AGE_DAYS,
      provider: "studenttorget",
      reusePreviousOnFailure: true,
      run: () => crawlStudentTorget({
        domainLookup, generatedAt, logger,
        overrides: providerOverrides,
      }),
    }),
    config.skipElkjop ? Promise.resolve([]) : collectOffers({
      fallbackWhenEmpty: true,
      label: "Elkjøp",
      maxPreviousOfferAgeDays: STALE_PROVIDER_FALLBACK_MAX_AGE_DAYS,
      provider: "elkjop",
      reusePreviousOnFailure: true,
      run: () => crawlElkjop({
        domainLookup, generatedAt, logger,
        overrides: providerOverrides, proxyUrls: config.elkjopProxyUrls,
        startUrl: config.elkjopStartUrl,
      }),
    }),
    config.skipAkademikerne ? Promise.resolve([]) : collectOffers({
      fallbackWhenEmpty: true,
      label: "Akademikerne Pluss",
      maxPreviousOfferAgeDays: STALE_PROVIDER_FALLBACK_MAX_AGE_DAYS,
      provider: "akademikerne",
      reusePreviousOnFailure: true,
      run: () => fetchAkademikerne({
        domainLookup, generatedAt, logger,
        overrides: providerOverrides,
      }),
    }),
    config.skipHuseierne ? Promise.resolve([]) : collectOffers({
      fallbackWhenEmpty: true,
      label: "Huseierne",
      maxPreviousOfferAgeDays: STALE_PROVIDER_FALLBACK_MAX_AGE_DAYS,
      provider: "huseierne",
      reusePreviousOnFailure: true,
      run: () => fetchHuseierne({
        domainLookup, generatedAt, logger,
        overrides: providerOverrides,
      }),
    }),
    config.skipHuseierforbundet ? Promise.resolve([]) : collectOffers({
      fallbackWhenEmpty: true,
      label: "Norges Huseierforbund",
      maxPreviousOfferAgeDays: STALE_PROVIDER_FALLBACK_MAX_AGE_DAYS,
      provider: "huseierforbundet",
      reusePreviousOnFailure: true,
      run: () => fetchHuseierforbundet({
        domainLookup, generatedAt, logger,
        overrides: providerOverrides,
      }),
    }),
    config.skipAmcar ? Promise.resolve([]) : collectOffers({
      fallbackWhenEmpty: true,
      label: "AMCAR",
      maxPreviousOfferAgeDays: STALE_PROVIDER_FALLBACK_MAX_AGE_DAYS,
      provider: "amcar",
      reusePreviousOnFailure: true,
      run: () => fetchAmcar({
        domainLookup, generatedAt, logger,
        overrides: providerOverrides,
      }),
    }),
    config.skipHorselsforbundet ? Promise.resolve([]) : collectOffers({
      fallbackWhenEmpty: true,
      label: "Hørselsforbundet",
      maxPreviousOfferAgeDays: STALE_PROVIDER_FALLBACK_MAX_AGE_DAYS,
      provider: "horselsforbundet",
      reusePreviousOnFailure: true,
      run: () => fetchHorselsforbundet({
        domainLookup, generatedAt, logger,
        overrides: providerOverrides,
      }),
    }),
    config.skipKnbf ? Promise.resolve([]) : collectOffers({
      fallbackWhenEmpty: true,
      label: "KNBF",
      maxPreviousOfferAgeDays: STALE_PROVIDER_FALLBACK_MAX_AGE_DAYS,
      provider: "knbf",
      reusePreviousOnFailure: true,
      run: () => fetchKnbf({
        domainLookup, generatedAt, logger,
        overrides: providerOverrides,
      }),
    }),
    config.skipNjff ? Promise.resolve([]) : collectOffers({
      fallbackWhenEmpty: true,
      label: "NJFF",
      maxPreviousOfferAgeDays: STALE_PROVIDER_FALLBACK_MAX_AGE_DAYS,
      provider: "njff",
      reusePreviousOnFailure: true,
      run: () => crawlNjff({
        domainLookup, generatedAt, logger,
        maxRequestsPerCrawl: config.maxRequestsPerCrawl,
        overrides: providerOverrides, startUrl: config.njffStartUrl,
      }),
    }),
    config.skipPensjonistforbundet ? Promise.resolve([]) : collectOffers({
      fallbackWhenEmpty: true,
      label: "Pensjonistforbundet",
      maxPreviousOfferAgeDays: STALE_PROVIDER_FALLBACK_MAX_AGE_DAYS,
      provider: "pensjonistforbundet",
      reusePreviousOnFailure: true,
      run: () => fetchPensjonistforbundet({
        domainLookup, generatedAt, logger,
        overrides: providerOverrides,
      }),
    }),
    config.skipKna ? Promise.resolve([]) : collectOffers({
      fallbackWhenEmpty: true,
      label: "KNA",
      maxPreviousOfferAgeDays: STALE_PROVIDER_FALLBACK_MAX_AGE_DAYS,
      provider: "kna",
      reusePreviousOnFailure: true,
      run: () => fetchKna({
        domainLookup, generatedAt, logger,
        overrides: providerOverrides,
      }),
    }),
    config.skipSyklistforeningen ? Promise.resolve([]) : collectOffers({
      fallbackWhenEmpty: true,
      label: "Syklistforeningen",
      maxPreviousOfferAgeDays: STALE_PROVIDER_FALLBACK_MAX_AGE_DAYS,
      provider: "syklistforeningen",
      reusePreviousOnFailure: true,
      run: () => fetchSyklistforeningen({
        domainLookup, generatedAt, logger,
        overrides: providerOverrides,
      }),
    }),
    config.skipRevmatikerforbundet ? Promise.resolve([]) : collectOffers({
      fallbackWhenEmpty: true,
      label: "Norsk Revmatikerforbund",
      maxPreviousOfferAgeDays: STALE_PROVIDER_FALLBACK_MAX_AGE_DAYS,
      provider: "revmatikerforbundet",
      reusePreviousOnFailure: true,
      run: () => fetchRevmatikerforbundet({
        domainLookup, generatedAt, logger,
        overrides: providerOverrides,
      }),
    }),
    config.skipRedningsselskapet ? Promise.resolve([]) : collectOffers({
      label: "Redningsselskapet",
      provider: "redningsselskapet",
      run: () => fetchRedningsselskapet({
        generatedAt, logger,
        overrides: providerOverrides,
      }),
    }),
    config.skipLhl ? Promise.resolve([]) : collectOffers({
      fallbackWhenEmpty: true,
      label: "LHL",
      maxPreviousOfferAgeDays: STALE_PROVIDER_FALLBACK_MAX_AGE_DAYS,
      provider: "lhl",
      reusePreviousOnFailure: true,
      run: () => fetchLhl({
        generatedAt, logger,
        overrides: providerOverrides,
      }),
    }),
    config.skipSkiforeningen ? Promise.resolve([]) : collectOffers({
      fallbackWhenEmpty: true,
      label: "Skiforeningen",
      maxPreviousOfferAgeDays: STALE_PROVIDER_FALLBACK_MAX_AGE_DAYS,
      provider: "skiforeningen",
      reusePreviousOnFailure: true,
      run: () => fetchSkiforeningen({
        generatedAt, logger,
        overrides: providerOverrides,
      }),
    }),
    config.skipAgrol ? Promise.resolve([]) : collectOffers({
      fallbackWhenEmpty: true,
      label: "Agrol",
      maxPreviousOfferAgeDays: STALE_PROVIDER_FALLBACK_MAX_AGE_DAYS,
      provider: "agrol",
      reusePreviousOnFailure: true,
      run: () => fetchAgrol({
        domainLookup, generatedAt, logger,
        overrides: providerOverrides,
      }),
    }),
    config.skipKondis ? Promise.resolve([]) : collectOffers({
      fallbackWhenEmpty: true,
      label: "Kondis",
      maxPreviousOfferAgeDays: STALE_PROVIDER_FALLBACK_MAX_AGE_DAYS,
      provider: "kondis",
      reusePreviousOnFailure: true,
      run: () => fetchKondis({
        generatedAt, logger,
        overrides: providerOverrides,
      }),
    }),
  ]);

  // Phase 4: Spenn needs the widest domain lookup (from Phase 1 + Phase 3)
  const awinOffers = await awinOffersPromise;
  const fullDomainLookup = buildDomainLookup([
    ...klarnaOffers, ...rememberOffers, ...tfBankOffers, ...santanderOffers, ...bblOffers, ...elbilOffers, ...ysOffers, ...lofavorOffers, ...norwegianOffers, ...dnbOffers, ...dnbSatsOffers,
    ...dnbSupertilbudOffers, ...norskfamilieOffers, ...obosOffers, ...veblOffers,
    ...sparebank1Offers, ...spareborsenOffers, ...coopOffers, ...manualOffers,
    ...partnerAdsOffers,
    ...tradeTrackerOffers,
    ...awinOffers,
    ...addrevenueOffers,
    ...orionOffers,
    ...daisyconOffers,
    ...tradedoublerOffers,
    ...trumfOffers, ...sasOffers, ...kickbackOffers, ...logbuyOffers,
    ...usblOffers, ...bateOffers, ...tobbOffers, ...nafOffers, ...studentkortetOffers, ...nettbonusOffers,
    ...teknaOffers, ...nitoOffers, ...studentTorgetOffers, ...elkjopOffers, ...akademikerneOffers, ...huseierneOffers, ...huseierforbundetOffers, ...amcarOffers, ...horselsforbundetOffers, ...knbfOffers, ...njffOffers, ...pensjonistforbundetOffers, ...knaOffers, ...syklistforeningenOffers, ...revmatikerforbundetOffers, ...redningsselskapetOffers, ...lhlOffers, ...skiforeningenOffers, ...agrolOffers, ...kondisOffers,
    ...dreamsOffers, ...utdanningibergenOffers, ...unidaysOffers, ...unioOffers, ...rabattkodeOffers, ...cuponationOffers, ...trustdealsOffers,
    ...finnkupongkoderOffers,
  ]);
  logger.info(`Full domain lookup: ${fullDomainLookup.size} merchant names with known domains`);

  const gratisbursdagOffers = config.skipGratisbursdag ? [] : await collectOffers({
    label: "Gratis Bursdag",
    provider: "gratisbursdag",
    fallbackWhenEmpty: true,
    maxPreviousOfferAgeDays: STALE_PROVIDER_FALLBACK_MAX_AGE_DAYS,
    reusePreviousOnFailure: true,
    run: () => fetchGratisbursdag({
      domainLookup: fullDomainLookup, generatedAt, logger, overrides: providerOverrides,
    }),
  });

  const spennOffers = spennSourcePromise === undefined ? [] : await collectOffers({
    fallbackWhenEmpty: true,
    label: "Spenn",
    maxPreviousOfferAgeDays: STALE_PROVIDER_FALLBACK_MAX_AGE_DAYS,
    provider: "spenn",
    reusePreviousOnFailure: true,
    run: async () => buildSpennOffers({
      source: await spennSourcePromise, domainLookup: fullDomainLookup, generatedAt, logger,
    }),
  });
  const promotionOffers: CashbackOffer[] = [];
  for (const [provider, skip, fetch] of [
    ["gratis", config.skipGratis, fetchGratis],
    ["gjerrigknark", config.skipGjerrigknark, fetchGjerrigknark],
    ["sparelosen", config.skipSparelosen, fetchSparelosen],
    ["babypakker", config.skipBabypakker, fetchBabypakker],
  ] as const) {
    if (skip) continue;
    promotionOffers.push(...await collectOffers({
      label: provider, provider, fallbackWhenEmpty: true,
      maxPreviousOfferAgeDays: STALE_PROVIDER_FALLBACK_MAX_AGE_DAYS,
      reusePreviousOnFailure: true,
      previousOfferFilter: (offer) => !offer.promotion?.validUntil || Date.parse(offer.promotion.validUntil) > Date.parse(generatedAt),
      run: () => fetch({ domainLookup: fullDomainLookup, generatedAt, logger, overrides: providerOverrides }),
    }));
  }
  logger.info(`Rabattkode: ${rabattkodeOffers.length} discount codes`);

  // Phase 5: Rabatta (started before Phase 1)
  const rabattaOffers = await rabattaOffersPromise;

  // Phase 6: Coupert is an enrichment source only. It may add cashback to a
  // domain already selected by the Norwegian sources above, but it must never
  // expand the catalogue with unrelated stores from Coupert's global index.
  const offersBeforeCoupert: CashbackOffer[] = [
    ...instabankOffers,
    ...gratisbursdagOffers,
    ...promotionOffers,
    ...manualOffers, ...klarnaOffers, ...rememberOffers, ...trumfOffers, ...sasOffers, ...tfBankOffers, ...santanderOffers, ...bblOffers, ...elbilOffers, ...ysOffers, ...lofavorOffers, ...norwegianOffers, ...dnbOffers, ...dnbSatsOffers, ...dnbSupertilbudOffers, ...curveOffers, ...rabattkodeOffers, ...rabattaOffers, ...cuponationOffers, ...trustdealsOffers, ...kickbackOffers, ...finnkupongkoderOffers, ...norskfamilieOffers, ...logbuyOffers, ...obosOffers, ...veblOffers, ...usblOffers, ...bateOffers, ...tobbOffers, ...nafOffers, ...teknaOffers, ...nitoOffers, ...sparebank1Offers, ...studentkortetOffers, ...nettbonusOffers, ...spennOffers, ...spareborsenOffers, ...rabbleOffers, ...dreamsOffers, ...utdanningibergenOffers, ...unidaysOffers, ...unioOffers, ...coopOffers, ...partnerAdsOffers, ...tradeTrackerOffers, ...awinOffers, ...addrevenueOffers, ...orionOffers, ...daisyconOffers, ...tradedoublerOffers, ...studentTorgetOffers, ...elkjopOffers, ...akademikerneOffers, ...huseierneOffers, ...huseierforbundetOffers, ...amcarOffers, ...horselsforbundetOffers, ...knbfOffers, ...njffOffers, ...pensjonistforbundetOffers, ...knaOffers, ...syklistforeningenOffers, ...revmatikerforbundetOffers, ...redningsselskapetOffers, ...lhlOffers, ...skiforeningenOffers, ...agrolOffers, ...kondisOffers,
  ];
  const knownCoupertDomains = new Set(
    offersBeforeCoupert
      .flatMap((offer) => offer.domains)
      .map(normalizeDomainInput)
      .filter((domain) => domain.length > 0),
  );
  const collectedCoupertOffers = config.skipCoupert ? [] : await collectOffers({
    fallbackWhenEmpty: true,
    label: "Coupert",
    maxPreviousOfferAgeDays: STALE_PROVIDER_FALLBACK_MAX_AGE_DAYS,
    provider: "coupert",
    reusePreviousOnFailure: true,
    run: () => fetchCoupert({
      generatedAt,
      knownDomains: knownCoupertDomains,
      logger,
    }),
  });
  const coupertOffers = collectedCoupertOffers.filter((offer) => {
    return (
      offer.discountCode === undefined &&
      offer.domains.length > 0 &&
      offer.domains.every((domain) => {
        return knownCoupertDomains.has(normalizeDomainInput(domain));
      })
    );
  });
  if (coupertOffers.length !== collectedCoupertOffers.length) {
    logger.warn(
      `Coupert: removed ${collectedCoupertOffers.length - coupertOffers.length} stale or out-of-scope offers`,
    );
  }

  const exchangeRates = await fetchNokBaseRates();
  logger.info(exchangeRates === undefined
    ? "Exchange rates: using static fallback for fixed reward sorting"
    : "Exchange rates: fetched live NOK base rates for fixed reward sorting");
  const offers = uniqueOffers(addFixedRewardSortValues(
    [...offersBeforeCoupert, ...coupertOffers],
    exchangeRates ?? STATIC_NOK_BASE_RATES,
  ));

  const offersWithoutReward = offers.filter((o) => !o.reward);
  if (offersWithoutReward.length > 0) {
    logger.warn(`${offersWithoutReward.length} offers have no reward:`);
    for (const o of offersWithoutReward) {
      logger.warn(`  [${o.provider}] ${o.merchantName} (${o.sourceUrl})`);
    }
  }

  // Read domain redirect mappings (maintained via src/scripts/check-redirects.ts)
  const domainRedirects = await readDomainRedirects(
    resolve("data/domain-redirects.json"),
  );
  logger.info(`Domain redirects: ${Object.keys(domainRedirects).length} mappings loaded`);

  const cashbackIndex = buildCashbackIndex(offers, generatedAt, domainRedirects, buildProviderMeta());

  await writeJsonFile(config.outputPath, cashbackIndex);
  logger.info(
    `Wrote ${cashbackIndex.offers.length} offers to ${config.outputPath}`,
  );

  const siteIndexPath = resolve("site/cashback-index.json");
  await copyFile(config.outputPath, siteIndexPath);
  logger.info(`Copied index to ${siteIndexPath}`);

  const pokeprisCatalog = await pokeprisCatalogPromise;
  if (pokeprisCatalog !== undefined) {
    await writePokeprisCatalog(config.pokeprisCatalogPath, pokeprisCatalog);
    const siteCatalogPath = resolve("site/pokepris-catalog.json");
    await copyFile(config.pokeprisCatalogPath, siteCatalogPath);
    logger.info(`Wrote Pokepris catalog (${pokeprisCatalog.generatedAt}) to ${config.pokeprisCatalogPath} and ${siteCatalogPath}`);
  }
  const electricityCatalog = await electricityCatalogPromise;
  if (electricityCatalog !== undefined) {
    await writeJsonFile(config.electricityCatalogPath, electricityCatalog);
    await copyFile(config.electricityCatalogPath, resolve("site/electricity-suppliers.json"));
    logger.info(`Wrote Forbrukerrådet supplier catalogue (${electricityCatalog.suppliers.length} domains)`);
  }
  // Bundled by the client builds; clients refresh it from Tek themselves.
  const mobileCatalog = await mobileCatalogPromise;
  if (mobileCatalog !== undefined) {
    await writeJsonFile(config.mobileCatalogPath, mobileCatalog);
    logger.info(`Wrote Tek mobile supplier catalogue (${mobileCatalog.generatedAt}, ${mobileCatalog.suppliers.length} domains) to ${config.mobileCatalogPath}`);
  }
  const groceryOffers = await groceryOffersPromise;
  if (groceryOffers !== undefined) {
    await writeJsonFile(config.groceryOffersPath, groceryOffers);
    await copyFile(config.groceryOffersPath, resolve("site/grocery-offers.json"));
    logger.info(`Wrote grocery offers (${groceryOffers.offers.length} offers, ${groceryOffers.chains.length} chains) to ${config.groceryOffersPath}`);
  }
  const prisjaktDeals = await prisjaktDealsPromise;
  if (prisjaktDeals !== undefined) {
    await writeJsonFile(config.prisjaktDealsPath, prisjaktDeals);
    await copyFile(config.prisjaktDealsPath, resolve("site/prisjakt-deals.json"));
    logger.info(`Wrote Prisjakt deals (${prisjaktDeals.deals.length} deals) to ${config.prisjaktDealsPath}`);
  }
  const productDeals = await productDealsPromise;
  if (productDeals) {
    await writeJsonFile(resolve("data/product-deals.json"), productDeals);
    await copyFile(resolve("data/product-deals.json"), resolve("site/product-deals.json"));
  }
  if (productDeals) {
    for (const [source, name] of [["prisjakt", "Prisjakt"], ["klarna", "Klarna"], ["prisradar", "Prisradar"], ["godpris", "Godpris"], ["tek", "Tek"]] as const) {
      const result = productDeals.sources.find((item) => item.source === source);
      const problem = result === undefined
        ? "ingen tilbud hentet"
        : result.reused ? `viser tilbud fra ${result.updatedAt.slice(0, 10)}` : undefined;
      sourceResults.push({
        label: `Tilbud-siden: ${name}`,
        count: result?.count ?? 0,
        ...(problem === undefined ? {} : { problem }),
      });
    }
  }
  if (!config.skipGroceryOffers) sourceResults.push({ label: "Dagligvarer", count: groceryOffers?.offers.length ?? 0 });

  const previousHealth: unknown = await readJsonFile(config.sourceHealthPath).catch(() => undefined);
  const { health, warnings } = checkSourceHealth(
    isSourceHealth(previousHealth) ? previousHealth : undefined,
    sourceResults,
    generatedAt,
  );
  warnings.unshift(...await checkScraperApiKeys(readScraperApiKeys(), logger));
  await writeJsonFile(config.sourceHealthPath, health);
  await writeJsonFile(config.sourceWarningsPath, warnings);
  logSourceWarnings(warnings, logger);

  await pruneOfferImages([
    ...(groceryOffers?.offers.map(offer => offer.imageUrl) ?? []),
    ...(prisjaktDeals?.deals.flatMap(deal => [deal.imageUrl, deal.storeIconUrl]) ?? []),
    ...(productDeals?.deals.flatMap(deal => deal.sources.flatMap(source => [source.imageUrl, source.storeIconUrl])) ?? []),
  ]);
}

function readCliConfig(args: string[]): CliConfig {
  return {
    outputPath: resolve(readArgumentValue(args, "--output") ?? "data/cashback-index.json"),
    sourceHealthPath: resolve(readArgumentValue(args, "--source-health") ?? "data/source-health.json"),
    sourceWarningsPath: resolve(readArgumentValue(args, "--source-warnings") ?? "data/source-warnings.json"),
    manualOffersPath: resolve(
      readArgumentValue(args, "--manual-offers") ?? "data/manual-offers.json",
    ),
    providerOverridesPath: resolve(
      readArgumentValue(args, "--provider-overrides") ??
        "data/provider-overrides.json",
    ),
    klarnaStartUrl:
      readArgumentValue(args, "--klarna-start-url") ??
      "https://www.klarna.com/no/store/?type=CASHBACK",
    klarnaMaxPages: readPositiveIntegerArgument(
      args,
      "--klarna-max-pages",
      5,
    ),
    klarnaProxyUrls: buildScraperApiProxyUrls(),
    rememberStartUrl:
      readArgumentValue(args, "--remember-start-url") ??
      "https://www.remember.no/reward/rabatt",
    trumfStartUrl:
      readArgumentValue(args, "--trumf-start-url") ??
      "https://trumfnetthandel.no/kategori",
    sasApiUrl:
      readArgumentValue(args, "--sas-api-url") ??
      "https://onlineshopping.loyaltykey.com/api/v1/shops?filter%5Bchannel%5D=SAS&filter%5Blanguage%5D=nb&filter%5Bcountry%5D=NO&filter%5Bamount%5D=5000",
    tfBankApiUrl:
      readArgumentValue(args, "--tfbank-api-url") ??
      "https://tfbank.dealpass.no/ajax/deals",
    santanderApiUrl:
      readArgumentValue(args, "--santander-api-url") ??
      "https://santander.dealpass.no/ajax/deals",
    bblPageUrl:
      readArgumentValue(args, "--bbl-page-url") ??
      "https://fordelerformedlemmer.no/kbbl",
    elbilApiUrl:
      readArgumentValue(args, "--elbil-api-url") ??
      "https://elbil.no/wp-json/wp/v2/membership-benefit",
    ysApiUrl:
      readArgumentValue(args, "--ys-api-url") ??
      "https://ys.no/wp-json/wp/v2/pages?slug=medlemsfordeler&_fields=id,title,content",
    lofavorStartUrl:
      readArgumentValue(args, "--lofavor-start-url") ??
      "https://www.lofavor.no/home",
    norwegianApiUrl:
      readArgumentValue(args, "--norwegian-api-url") ??
      "https://www.norwegian.com/api/gridlist",
    instabankStartUrl: readArgumentValue(args, "--instabank-start-url") ?? "https://instabank.no/kredittkort/rabatter",
    instabankCardUrl: readArgumentValue(args, "--instabank-card-url") ?? "https://instabank.no/kredittkort",
    norwegianGridListId: readPositiveIntegerArgument(
      args,
      "--norwegian-gridlist-id",
      310184,
    ),
    maxRequestsPerCrawl: readPositiveIntegerArgument(
      args,
      "--max-requests",
      250,
    ),
    skipKlarna: args.includes("--skip-klarna"),
    skipRemember: args.includes("--skip-remember"),
    skipTrumf: args.includes("--skip-trumf"),
    skipSas: args.includes("--skip-sas"),
    skipTfBank: args.includes("--skip-tfbank"),
    skipSantander: args.includes("--skip-santander"),
    skipBbl: args.includes("--skip-bbl"),
    skipElbil: args.includes("--skip-elbil"),
    skipYs: args.includes("--skip-ys"),
    skipLofavor: args.includes("--skip-lofavor"),
    skipNorwegian: args.includes("--skip-norwegian"),
    skipInstabank: args.includes("--skip-instabank"),
    skipCuponation: args.includes("--skip-cuponation"),
    skipDnb: args.includes("--skip-dnb"),
    skipCurve: args.includes("--skip-curve"),
    skipFinnkupongkoder: args.includes("--skip-finnkupongkoder"),
    skipKickback: args.includes("--skip-kickback"),
    skipRabattkode: args.includes("--skip-rabattkode"),
    skipNorskfamilie: args.includes("--skip-norskfamilie"),
    skipTrustdeals: args.includes("--skip-trustdeals"),
    skipLogbuy: args.includes("--skip-logbuy"),
    skipObos: args.includes("--skip-obos"),
    skipVebl: args.includes("--skip-vebl"),
    skipUsbl: args.includes("--skip-usbl"),
    skipBate: args.includes("--skip-bate"),
    skipTobb: args.includes("--skip-tobb"),
    skipNaf: args.includes("--skip-naf"),
    skipTekna: args.includes("--skip-tekna"),
    skipNito: args.includes("--skip-nito"),
    skipSparebank1: args.includes("--skip-sparebank1"),
    skipStudentkortet: args.includes("--skip-studentkortet"),
    skipNettbonus: args.includes("--skip-nettbonus"),
    skipSpenn: args.includes("--skip-spenn"),
    skipSpareborsen: args.includes("--skip-spareborsen"),
    skipRabble: args.includes("--skip-rabble"),
    skipDreams: args.includes("--skip-dreams"),
    skipUtdanningibergen: args.includes("--skip-utdanningibergen"),
    skipUnidays: args.includes("--skip-unidays"),
    skipDnbSupertilbud: args.includes("--skip-dnb-supertilbud"),
    skipStudentTorget: args.includes("--skip-studenttorget"),
    skipUnio: args.includes("--skip-unio"),
    skipCoop: args.includes("--skip-coop"),
    skipElkjop: args.includes("--skip-elkjop"),
    skipAkademikerne: args.includes("--skip-akademikerne"),
    skipHuseierne: args.includes("--skip-huseierne"),
    skipHuseierforbundet: args.includes("--skip-huseierforbundet"),
    skipAmcar: args.includes("--skip-amcar"),
    skipHorselsforbundet: args.includes("--skip-horselsforbundet"),
    skipKnbf: args.includes("--skip-knbf"),
    skipNjff: args.includes("--skip-njff"),
    skipPensjonistforbundet: args.includes("--skip-pensjonistforbundet"),
    skipKna: args.includes("--skip-kna"),
    skipSyklistforeningen: args.includes("--skip-syklistforeningen"),
    skipRevmatikerforbundet: args.includes("--skip-revmatikerforbundet"),
    skipRedningsselskapet: args.includes("--skip-redningsselskapet"),
    skipLhl: args.includes("--skip-lhl"),
    skipSkiforeningen: args.includes("--skip-skiforeningen"),
    skipAgrol: args.includes("--skip-agrol"),
    skipKondis: args.includes("--skip-kondis"),
    skipPartnerAds: args.includes("--skip-partnerads"),
    skipTradeTracker: args.includes("--skip-tradetracker"),
    skipAwin: args.includes("--skip-awin"),
    skipAddrevenue: args.includes("--skip-addrevenue"),
    skipOrion: args.includes("--skip-orion"),
    skipDaisycon: args.includes("--skip-daisycon"),
    skipTradedoubler: args.includes("--skip-tradedoubler"),
    skipCoupert: args.includes("--skip-coupert"),
    skipRabatta: args.includes("--skip-rabatta"),
    skipGratisbursdag: args.includes("--skip-gratisbursdag"),
    skipGratis: args.includes("--skip-gratis"),
    skipGjerrigknark: args.includes("--skip-gjerrigknark"),
    skipSparelosen: args.includes("--skip-sparelosen"),
    skipBabypakker: args.includes("--skip-babypakker"),
    skipPokeprisCatalog: args.includes("--skip-pokepris-catalog"),
    pokeprisOrigin: readArgumentValue(args, "--pokepris-origin") ?? "https://www.pokepris.no",
    pokeprisCatalogPath: resolve(readArgumentValue(args, "--pokepris-catalog-output") ?? "data/pokepris-catalog.json"),
    skipElectricityCatalog: args.includes("--skip-electricity-catalog"),
    electricityCatalogPath: resolve(readArgumentValue(args, "--electricity-catalog-output") ?? "data/electricity-suppliers.json"),
    skipMobileCatalog: args.includes("--skip-mobile-catalog"),
    mobileCatalogPath: resolve(readArgumentValue(args, "--mobile-catalog-output") ?? "data/mobile-suppliers.json"),
    skipGroceryOffers: args.includes("--skip-grocery-offers"),
    groceryOffersPath: resolve(readArgumentValue(args, "--grocery-offers-output") ?? "data/grocery-offers.json"),
    skipPrisjaktDeals: args.includes("--skip-prisjakt-deals"),
    prisjaktDealsPath: resolve(readArgumentValue(args, "--prisjakt-deals-output") ?? "data/prisjakt-deals.json"),
    rabattaShopSlugs: readCommaSeparatedArgument(args, "--rabatta-shops"),
    dnbPageDataUrl:
      readArgumentValue(args, "--dnb-page-data-url") ??
      "https://www.dnb.no/kundeprogram/fordeler/faste-rabatter",
    dnbSupertilbudPageDataUrl:
      readArgumentValue(args, "--dnb-supertilbud-page-data-url") ??
      "https://www.dnb.no/kundeprogram/fordeler/supertilbud/manedens-tilbud",
    cuponationStartUrl:
      readArgumentValue(args, "--cuponation-start-url") ??
      "https://www.cuponation.no/topp-20",
    finnkupongkoderStartUrl:
      readArgumentValue(args, "--finnkupongkoder-start-url") ??
      "https://www.finnkupongkoder.no/top",
    finnkupongkoderProxyUrls: buildScraperApiProxyUrls(),
    kickbackStartUrl:
      readArgumentValue(args, "--kickback-start-url") ??
      "https://kickback.no/",
    trustdealsStartUrl:
      readArgumentValue(args, "--trustdeals-start-url") ??
      "https://www.trustdeals.no/",
    logbuyStartUrl:
      readArgumentValue(args, "--logbuy-start-url") ??
      "https://logbuy.no/rabatter",
    obosStartUrl:
      readArgumentValue(args, "--obos-start-url") ??
      "https://www.obos.no/medlem/medlemsfordeler",
    veblStartUrl:
      readArgumentValue(args, "--vebl-start-url") ??
      VEBL_LIST_URL,
    usblStartUrl:
      readArgumentValue(args, "--usbl-start-url") ??
      "https://www.usbl.no/medlemskap/medlemsfordeler",
    bateStartUrl:
      readArgumentValue(args, "--bate-start-url") ??
      "https://bate.no/fordeler",
    tobbStartUrl:
      readArgumentValue(args, "--tobb-start-url") ??
      "https://tobb.no/fordeler/",
    nafStartUrl:
      readArgumentValue(args, "--naf-start-url") ??
      "https://www.naf.no/medlemskap/medlemsfordeler",
    teknaStartUrl:
      readArgumentValue(args, "--tekna-start-url") ??
      "https://www.tekna.no/medlemsfordeler/",
    nitoStartUrl:
      readArgumentValue(args, "--nito-start-url") ??
      "https://www.nito.no/medlemskap-og-fordeler/medlemsfordeler/",
    sparebank1StartUrl:
      readArgumentValue(args, "--sparebank1-start-url") ??
      "https://www.sparebank1.no/nb/bank/privat/kundeservice/kort/strommetjenester-rabatt.html",
    studentkortetStartUrl:
      readArgumentValue(args, "--studentkortet-start-url") ??
      "https://studentkortet.no/rabatter",
    nettbonusStartUrl:
      readArgumentValue(args, "--nettbonus-start-url") ??
      "https://nettbonus.no/private/category/all",
    elkjopStartUrl:
      readArgumentValue(args, "--elkjop-start-url") ??
      "https://www.elkjop.no/kundeklubb/partner-tilbud",
    elkjopProxyUrls: buildScraperApiProxyUrls(),
    njffStartUrl:
      readArgumentValue(args, "--njff-start-url") ??
      "https://www.njff.no/medlem/medlemsfordeler",
  };
}

function readArgumentValue(args: string[], name: string): string | undefined {
  const nameIndex = args.indexOf(name);

  if (nameIndex === -1) {
    return undefined;
  }

  return args[nameIndex + 1];
}

function readCommaSeparatedArgument(args: string[], name: string): string[] {
  const rawValue = readArgumentValue(args, name);
  if (rawValue === undefined) return [];

  return [...new Set(
    rawValue
      .split(",")
      .map((value) => value.trim().toLowerCase())
      .filter((value) => value.length > 0),
  )];
}

function readPositiveIntegerArgument(
  args: string[],
  name: string,
  fallbackValue: number,
): number {
  const rawValue = readArgumentValue(args, name);

  if (rawValue === undefined) {
    return fallbackValue;
  }

  const parsedValue = Number.parseInt(rawValue, 10);

  if (!Number.isInteger(parsedValue) || parsedValue <= 0) {
    throw new Error(`${name} must be a positive integer`);
  }

  return parsedValue;
}

function readScraperApiKeys(): Array<string | undefined> {
  return [
    process.env.SCRAPERAPI_KEY,
    process.env.SCRAPERAPI_KEY2,
    process.env.SCRAPERAPI_KEY3,
    process.env.SCRAPERAPI_KEY4,
    process.env.SCRAPERAPI_KEY5,
  ];
}

function buildScraperApiProxyUrls(): string[] {
  return readScraperApiKeys().flatMap((key) => {
    const trimmedKey = key?.trim();
    if (!trimmedKey) {
      return [];
    }

    return [`http://scraperapi:${encodeURIComponent(trimmedKey)}@proxy-server.scraperapi.com:8001`];
  });
}

main().catch((error: unknown) => {
  const logger = createConsoleLogger();
  const message = error instanceof Error ? error.message : "Unknown error";
  // Sources started early keep running until they settle, so this line can
  // be minutes before the process exits; say plainly that the crawl stopped.
  logger.error(`Crawl aborted, index not written: ${message}`);
  process.exitCode = 1;
});

/**
 * Marks a promise that a later phase awaits. Its failure still reaches that
 * await; the handler only keeps Node from reporting it as unhandled while the
 * earlier phases run.
 */
function startEarly<T>(promise: Promise<T>): Promise<T> {
  promise.catch(() => undefined);
  return promise;
}

async function readPreviousOffersByProvider(
  filePath: string,
  logger: Logger,
): Promise<Map<CashbackProvider, CashbackOffer[]>> {
  try {
    const value = await readJsonFile(filePath);
    if (!isCashbackIndex(value)) {
      logger.warn(`Previous cashback index is invalid; provider fallback disabled for ${filePath}`);
      return new Map();
    }

    const offersByProvider = new Map<CashbackProvider, CashbackOffer[]>();
    for (const offer of value.offers) {
      const existingOffers = offersByProvider.get(offer.provider) ?? [];
      offersByProvider.set(offer.provider, [...existingOffers, offer]);
    }

    logger.info(
      `Loaded previous cashback index fallback data for ${offersByProvider.size} providers`,
    );
    return offersByProvider;
  } catch (error) {
    logger.warn(
      `Previous cashback index unavailable; provider fallback disabled for ${filePath}: ${formatError(error)}`,
    );
    return new Map();
  }
}

function formatError(error: unknown): string {
  return error instanceof Error ? error.message : String(error);
}

const OTHER_CODE_SOURCE_HOSTS = ["trustdeals.no", "cuponation.no", "kickback.no", "vebl.no", "bob.no", "rabatta.app", "finnkupongkoder.no"];

function isOtherCodeSourceOffer(offer: CashbackOffer): boolean {
  return OTHER_CODE_SOURCE_HOSTS.some((source) => hasSourceHost(offer, source));
}

function hasSourceHost(offer: CashbackOffer, source: string): boolean {
  const host = parseUrl(offer.sourceUrl)?.hostname.replace(/^www\./, "") ?? "";
  return host === source || host.endsWith(`.${source}`);
}
