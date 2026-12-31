import type { ProviderMeta } from "./cashback.js";

export function getProviderPageUrl(provider: string): string {
  const url = new URL("https://cashbacknorge.no/");
  url.searchParams.set("provider", provider);
  return url.toString();
}

/**
 * Spenn's refunder stores only credit purchases that carry the shopper's
 * SpennID, which only Spenn's own browser extension ("Tjen Spenn på nett") or
 * app adds. These offers link to the extension's official page instead of a
 * click link that would not register the purchase.
 */
export const SPENN_EXTENSION_URL = "https://spenn.refunder.com/no/extension";
/** Custom element Spenn's extension adds to a store page when it offers Spenn there. */
export const SPENN_EXTENSION_ELEMENT = "spenn-notification";

export function requiresSpennExtension(offer: { provider: string; activationUrl?: string }): boolean {
  return offer.provider === "spenn" && offer.activationUrl === SPENN_EXTENSION_URL;
}

export const SPENN_EXTENSION_TERMS =
  "Krever Spenns egen nettleserutvidelse «Tjen Spenn på nett», innlogget med SpennID fra profilen i Spenn-appen. " +
  "Trykk «Tjen Spenn» i utvidelsen før du handler, og godta alle cookies i butikken.";
// Spenns utvidelse finnes bare for Chrome, Firefox og Edge på datamaskin («Mobilen din støttes
// ikke ennå»); på mobil startes kjøpet i Spenn-appen, som for Spenns app-merker.
export const SPENN_APP_URL = "https://app.spenngroup.com/home";
export const SPENN_MOBILE_TERMS = "På mobil tjenes Spenn via Spenn-appen: åpne butikken fra appen og fullfør kjøpet der.";

export function isMobileBrowser(nav: { userAgent: string; maxTouchPoints?: number; platform?: string }): boolean {
  if (/Android|iPhone|iPad|iPod|Mobile/i.test(nav.userAgent)) return true;
  // iPadOS oppgir seg som Mac, men har berøringsskjerm.
  return nav.platform === "MacIntel" && (nav.maxTouchPoints ?? 0) > 1;
}

export const EB_PER_TRUMF_KR = 13.5;

export const PROVIDER_NAMES: Record<string, string> = {
  prisjakt: "Prisjakt",
  prisradar: "Prisradar",
  godpris: "Godpris",
  tek: "Tek",
  forbrukerradet: "Forbrukerrådet",
  bytt: "Bytt.no",
  pokepris: "Pokepris",
  trumf: "Trumf",
  klarna: "Klarna",
  coupert: "Coupert",
  remember: "re:member",
  sas: "SAS",
  tfbank: "TF Bank",
  dnb: "DNB",
  curve: "Curve Pro",
  rabattkode: "Rabattkode",
  norskfamilie: "NF",
  logbuy: "LogBuy",
  obos: "OBOS",
  bob: "BOB",
  vebl: "Vebl",
  usbl: "USBL",
  bate: "Bate",
  tobb: "TOBB",
  naf: "NAF",
  tekna: "Tekna",
  nito: "NITO",
  sparebank1: "SB1 Ung",
  studentkortet: "Studentkortet",
  studenttorget: "StudentTorget",
  nettbonus: "NettBonus",
  spenn: "Spenn",
  spareborsen: "Sparebørsen",
  rabble: "rabble",
  rabatta: "Rabatta",
  dreams: "Dreams",
  utdanningibergen: "Utdanning i Bergen",
  unidays: "UNiDAYS",
  gratisbursdag: "Gratis bursdag",
  gratis: "Gratis",
  sparelosen: "Sparelosen",
  gjerrigknark: "Gjerrigknark",
  babypakker: "Babypakker",
  cbn: "♥",
  unio: "Unio",
  coop: "Coop",
  elkjop: "Elkjøp",
  akademikerne: "Akademikerne+",
  huseierne: "Huseierne",
  huseierforbundet: "Huseierforbundet",
  amcar: "AMCAR",
  horselsforbundet: "Hørselsforbundet",
  knbf: "KNBF",
  njff: "NJFF",
  pensjonistforbundet: "Pensjonistforbundet",
  kna: "KNA",
  syklistforeningen: "Syklistforeningen",
  revmatikerforbundet: "Revmatikerforbundet",
  redningsselskapet: "Redningsselskapet",
  lhl: "LHL",
  skiforeningen: "Skiforeningen",
  agrol: "Agrol",
  kondis: "Kondis",
  santander: "Santander",
  norwegian: "Norwegian",
  instabank: "Instabank",
  vestbo: "Vestbo",
  bbl: "BBL",
  elbilforeningen: "Elbilforeningen",
  ys: "YS",
  lofavor: "LOfavør",
};

export const PROVIDER_TIPS: Record<string, string> = {
  tek: "Mobilpriser fra Tek.no, én sammenligning per datatrinn. Tooltipen viser alternativer, nett, hastighet og vilkår. Mobilt bredbånd vises separat.",
  forbrukerradet: "Beregnet månedspris fra Forbrukerrådet, inkludert strøm, påslag og månedsgebyr. Grunnlagschipene viser område, forbruk og Norgespris/strømstøtte. Nettleie kommer i tillegg.",
  bytt: "Sammenlign strømavtaler hos Bytt.no. Åpner kildens strømoversikt.",
  pokepris: "Varepriser fra Pokepris. Frakt er ukjent og kommer eventuelt i tillegg. Klikk for hele prislisten hos Pokepris.",
  trumf: "Trumf-bonus. Aktiver i Trumf-appen.\n1 Trumf-kr ≈ 13,5 SAS EuroBonus-poeng.",
  klarna: "Klarna+ medlemskap.\nPlus: +0,5% (49 kr/mnd), Max: +1% (99 kr/mnd).",
  coupert: "Coupert.\nGratis cashback. Logg inn hos Coupert og aktiver cashback før kjøpet.\nFullfør kjøpet på butikkens nettsted.",
  remember: "re:member kredittkort.\nAktiver tilbud i re:member-appen før kjøp.",
  sas: "SAS EuroBonus-poeng.\nAktiver tilbud på SAS sine sider.\nKr-verdi basert på Trumf-kurs (1 kr = 13,5 EB).",
  tfbank: "TF Bank Mastercard.\nAktiver tilbud i TF Bank-appen.",
  dnb: "DNB Spare. Aktiver i DNB-appen.",
  rabattkode: "Rabattkode fra rabattkode.no.\nLim inn koden i handlekurven.",
  norskfamilie: "Norsk Familieøkonomi.\nKrever medlemskap. Aktiver kjøp via norskfamilie.no.",
  usbl: "USBL-tilbud.\nKrever USBL-medlemskap og eventuell Bonabo-aktivering.",
  bate: "Bate medlemsfordeler.\nKrever Bate-medlemskap. Aktiver eller vis fordelen via bate.no.",
  tobb: "TOBB medlemsfordeler.\nKrever TOBB-medlemskap. Aktiver eller vis fordelen via tobb.no.",
  bob: "BOB-medlemsfordel.\nKrever BOB-medlemskap og gyldig medlemsbevis i BOB-appen.",
  vebl: "Vebl-medlemsfordel.\nKrever Vebl-medlemskap. Medlemsbevis og medlemsnummer finner du i Vebl-appen.",
  tekna: "Tekna medlemsfordeler.\nKrever Tekna-medlemskap. Aktiver tilbud via tekna.no.",
  nito: "NITO medlemsfordeler.\nKrever NITO-medlemskap. Aktiver tilbud via nito.no.",
  sparebank1: "SpareBank 1 Mastercard Ung.\n20 % rabatt på utvalgte strømmetjenester.\nSamlet inntil 500 kr per kalenderår.",
  studentkortet: "Studentkortet.no\nGratis medlemskap for studenter i Norge.\nAktiver rabatt via studentkortet.no.",
  nettbonus: "NettBonus.no\nGratis cashback-program.\nKlikk deg via nettbonus.no til butikken for å tjene bonus.",
  spenn: "Spenn (Strawberry).\nGratis poeng-program.\n1 Spenn = 10 øre. Bruk på Norwegian, Strawberry, Uno-X m.fl.",
  spareborsen: "Sparebørsen.\nGratis cashback — få prosent av kjøpet tilbake.\nKlikk via spareborsen.no til butikken.",
  rabble: "Rabble.\nGratis cashback-app.\nKlikk via rabble.no til butikken for å tjene cashback.",
  rabatta: "Rabatta-poeng.\nTrykk «Tjen poeng» i Rabatta-utvidelsen eller appen før du kjøper.\nPoengene byttes i belønninger, ikke penger. Antall poeng er ikke oppgitt.",
  dreams: "Dreams.\nSpare-app med cashback (29 kr/mnd, 30 dager gratis for nye brukere).\nAktiver cashback via Dreams-appen.",
  utdanningibergen: "Utdanning i Bergen.\nStudentrabatter i Bergen.\nVis gyldig studentbevis for rabatt.",
  unidays: "UNiDAYS studentrabatter.\nGratis for studenter.\nLogg inn med UNiDAYS-konto for å aktivere.",
  gratisbursdag: "Bursdagsgaver og bursdagsrabatter fra gratisbursdag.no.\nKan kreve kundeklubb, app eller registrert fødselsdato.\nSe vilkår, gyldighet og når gratisbursdag.no sist kontrollerte hvert tilbud.",
  gratis: "Gratisvarer, bursdagsgaver og prøveperioder fra Gratis.no.\nSe vilkår for porto, medlemskap, oppsigelse og videre betaling.\nOppføringer fra kilden er ikke kontrollert av Cashback Norge.",
  sparelosen: "Prøvekjøp og introduksjonstilbud fra Sparelosen.\nPrisen er det kunden betaler, ikke cashback. Se varighet, ordinær pris og operatørens vilkår.",
  gjerrigknark: "Gratisvarer, velkomstgaver og prøveperioder fra Gjerrigknark.com.\nPorto, kjøpskrav og videre abonnement kan tilkomme. Se vilkårene for hvert tilbud.",
  babypakker: "Gratis babypakker og velkomstgaver til gravide og nybakte foreldre, fra Babypakker.no.\nFrakt, medlemskap og bindingstid kan tilkomme. Se vilkårene for hver gave.",
  unio: "Unio medlemsfordeler.\nKrever medlemskap i et Unio-forbund.\nOppgi rabattkode eller vis medlemsbevis.",
  coop: "Coop medlemsfordeler.\nKrever Coop-medlemskap.\nBruk rabattkode eller aktiver via Coop-siden der det kreves.",
  elkjop: "Elkjøps Kundeklubb.\nKrever gratis kundeklubbmedlemskap.\nAktiver eller hent kode via Elkjøp.",
  akademikerne: "Akademikerne Pluss medlemsfordeler.\nKrever medlemskap i en tilknyttet fagforening.\nAktiver via akademikernepluss.no eller A+-appen.",
  huseierne: "Huseiernes medlemsfordeler.\nKrever Huseierne-medlemskap.\nVis medlemskort eller hent rabattkode via huseierne.no.",
  huseierforbundet: "Norges Huseierforbund og Bergen Huseierforening.\nKrever medlemskap i den aktuelle foreningen.\nBruk den offisielle medlemssiden for vilkår og aktivering.",
  amcar: "AMCARs rabattavtaler.\nKrever gyldig AMCAR-medlemskap.\nSe vilkår og aktivering på amcar.no.",
  horselsforbundet: "Hørselsforbundets medlemsfordeler.\nKrever medlemskap.\nSe vilkår og aktivering på horselsforbundet.no.",
  knbf: "Kongelig Norsk Båtforbunds medlemsfordeler.\nKrever KNBF-medlemskap.\nSe vilkår og aktivering på knbf.no.",
  njff: "NJFF medlemsfordeler.\nKrever NJFF-medlemskap.\nSe vilkår og aktivering på njff.no.",
  pensjonistforbundet: "Pensjonistforbundets medlemsfordeler.\nKrever medlemskap.\nSe vilkår og aktivering på pensjonistforbundet.no.",
  kna: "KNAs medlemsfordeler.\nKrever KNA-medlemskap.\nSe vilkår og aktivering på kna.no.",
  syklistforeningen: "Syklistforeningens medlemsfordeler.\nKrever medlemskap i Syklistforeningen.\nSe vilkår og aktivering på syklistforeningen.no.",
  revmatikerforbundet: "Norsk Revmatikerforbunds medlemsfordeler.\nKrever medlemskap.\nSe vilkår og aktivering på revmatiker.no.",
  redningsselskapet: "Redningsselskapets medlemsfordeler.\nKrever medlemskap i Redningsselskapet.\nSe vilkår og aktivering på rs.no.",
  lhl: "LHLs medlemsfordeler (Landsforeningen for hjerte- og lungesyke).\nKrever LHL-medlemskap.\nSe vilkår og aktivering på lhl.no.",
  skiforeningen: "Skiforeningens medlemsfordeler.\nKrever medlemskap i Skiforeningen.\nSe vilkår og aktivering på skiforeningen.no.",
  agrol: "Agrol – fordelsprogram for medlemmer av Norges Bondelag m.fl.\nKrever medlemskap i en tilknyttet landbruksorganisasjon.\nSe vilkår og aktivering på agrol.no.",
  kondis: "Kondis' medlemsfordeler (organisasjon for kondisjonsidrett).\nKrever Kondis-medlemskap.\nSe vilkår og aktivering på kondis.no.",
  santander: "Santander-kredittkort.\nKrever kredittkort fra Santander.\nAktiver tilbudet via santander.dealpass.no.",
  norwegian: "Norwegian Reward.\nGratis fordelsprogram.\nTjen CashPoints via partnersiden på norwegian.com.\n1 CashPoint = 1 kr på Norwegian-kjøp.",
  instabank: "Instabank kredittkort.\nMånedsrabatt og faste grønne rabatter avhenger av vilkår og butikkens MCC-kode.\nIngen rentefri periode: renter fra første dag ved bruk av kreditt. Termingebyr kan påløpe.\nAvklar eventuell forskuddsbetaling med banken; dette er ingen garanti for rentefri bruk.",
  vestbo: "Vestbo medlemsfordeler.\nKrever Vestbo-medlemskap.\nVis digitalt medlemskort via vestbo.no.",
  bbl: "Boligbyggelagenes fordelsprogram.\nKrever medlemskap i et tilknyttet boligbyggelag.\nRegistrer betalingskort på fordelerformedlemmer.no for automatisk bonus.",
  elbilforeningen: "Norsk elbilforening.\nKrever medlemskap i Elbilforeningen.\nAktiver via elbil.no/medlemsfordeler.",
  ys: "YS medlemsfordeler.\nKrever medlemskap i et YS-forbund.\nSe vilkår på ys.no/medlemsfordeler.",
  lofavor: "LOfavør.\nKrever medlemskap i et LO-forbund.\nSe vilkår på lofavor.no.",
};

export const PROVIDER_COLORS: Record<string, { bg: string; fg: string; border?: string; preserveInDark?: boolean }> = {
  prisjakt: { bg: "#00a9ce", fg: "#ffffff" },
  godpris: { bg: "#21003f", fg: "#ffffff" },
  prisradar: { bg: "#ffffff", fg: "#0c4598" },
  // White on teal like Tek's own sign, a shade darker so the text is readable and it stays apart from Prisjakt's blue.
  tek: { bg: "#2a9fa4", fg: "#ffffff", preserveInDark: true },
  forbrukerradet: { bg: "#004a66", fg: "#ffffff", preserveInDark: true },
  bytt: { bg: "#0075f5", fg: "#ffffff", preserveInDark: true },
  pokepris: { bg: "#000000", fg: "#ffffff", preserveInDark: true },
  crypto: { bg: "#002d74", fg: "#ffffff" },
  remember: { bg: "#111111", fg: "#ff9900" },
  klarna: { bg: "#ffa8cd", fg: "#0b051d" },
  coupert: { bg: "#f03d30", fg: "#ffffff" },
  trumf: { bg: "#07006b", fg: "#ffffff" },
  sas: { bg: "#00005c", fg: "#ffffff" },
  tfbank: { bg: "#e30613", fg: "#ffffff" },
  dnb: { bg: "#14555a", fg: "#ffffff" },
  curve: { bg: "#000000", fg: "#ffffff" },
  rabattkode: { bg: "#e74c3c", fg: "#ffffff" },
  norskfamilie: { bg: "#ff6600", fg: "#ffffff" },
  logbuy: { bg: "#d81939", fg: "#ffffff" },
  obos: { bg: "#003087", fg: "#ffffff" },
  bob: { bg: "#ffffff", fg: "#5b2486" },
  vebl: { bg: "#333c00", fg: "#ffffff" },
  usbl: { bg: "#34413e", fg: "#ffffff" },
  bate: { bg: "#ffffff", fg: "#ef1c24" },
  tobb: { bg: "#00466b", fg: "#ffffff" },
  naf: { bg: "#FFD100", fg: "#000000" },
  tekna: { bg: "#ffffff", fg: "#00a3ad" },
  nito: { bg: "#c8e6b8", fg: "#003b00" },
  sparebank1: { bg: "#005aa4", fg: "#ffffff" },
  studentkortet: { bg: "#1B2838", fg: "#ffffff" },
  studenttorget: { bg: "#009fe3", fg: "#ffffff" },
  nettbonus: { bg: "#5b0f8c", fg: "#ffffff" },
  spenn: { bg: "#E51454", fg: "#ffffff" },
  spareborsen: { bg: "#C9A24A", fg: "#1A1A1A" },
  rabble: { bg: "#2d2145", fg: "#f8a6a6" },
  rabatta: { bg: "#ffd778", fg: "#000000" },
  dreams: { bg: "#a389d8", fg: "#1a1a1a" },
  utdanningibergen: { bg: "#ffffff", fg: "#000000" },
  unidays: { bg: "#00b140", fg: "#ffffff" },
  gratisbursdag: { bg: "#7c3aed", fg: "#ffffff" },
  gratis: { bg: "#ffdd00", fg: "#000000" },
  sparelosen: { bg: "#00473f", fg: "#ffffff" },
  gjerrigknark: { bg: "#b4d8d8", fg: "#000000" },
  babypakker: { bg: "#d63f6a", fg: "#ffffff" },
  unio: { bg: "#ffffff", fg: "#6b5330" },
  coop: { bg: "#003366", fg: "#ffffff" },
  elkjop: { bg: "#1d1b58", fg: "#ffffff" },
  akademikerne: { bg: "#fff7f0", fg: "#113063" },
  huseierne: { bg: "#ffffff", fg: "#0f1a18" },
  huseierforbundet: { bg: "#ffffff", fg: "#0f1a18" },
  amcar: { bg: "#c01921", fg: "#ffffff" },
  horselsforbundet: { bg: "#ffffff", fg: "#f1774f" },
  knbf: { bg: "#00205b", fg: "#ffffff" },
  njff: { bg: "#ffffff", fg: "#003a5d" },
  pensjonistforbundet: { bg: "#ffffff", fg: "#000000" },
  kna: { bg: "#d60929", fg: "#ffffff" },
  syklistforeningen: { bg: "#e61414", fg: "#ffffff" },
  revmatikerforbundet: { bg: "#ffffff", fg: "#2d4f9e" },
  redningsselskapet: { bg: "#ffffff", fg: "#0a2a66" },
  lhl: { bg: "#ffffff", fg: "#4b1d6f" },
  skiforeningen: { bg: "#ffffff", fg: "#0067b1" },
  agrol: { bg: "#ffffff", fg: "#3d3d3d" },
  kondis: { bg: "#ffffff", fg: "#8b1a1a" },
  santander: { bg: "#ffffff", fg: "#ec0000" },
  norwegian: { bg: "#d81939", fg: "#ffffff" },
  instabank: { bg: "#00ff85", fg: "#333f48" },
  vestbo: { bg: "#ffffff", fg: "#1dc1dd" },
  bbl: { bg: "#1657e2", fg: "#ffffff" },
  elbilforeningen: { bg: "#003a78", fg: "#ffffff" },
  ys: { bg: "#006e26", fg: "#ffffff" },
  lofavor: { bg: "#dc141a", fg: "#ffffff" },
  cbn: { bg: "#ffe4e6", fg: "#be123c" },
};

// Chip/badge metadata shipped inside cashback-index.json so that published
// extensions and the site can render providers added after they were built.
export function buildProviderMeta(): Record<string, ProviderMeta> {
  const meta: Record<string, ProviderMeta> = {};
  for (const [id, name] of Object.entries(PROVIDER_NAMES)) {
    const tip = PROVIDER_TIPS[id];
    const colors = PROVIDER_COLORS[id];
    meta[id] = {
      name,
      ...(tip !== undefined ? { tip } : {}),
      ...(colors !== undefined ? colors : {}),
    };
  }
  return meta;
}

export type BonusCard = {
  pct: number;
  minPct?: number;
  maxPct?: number;
  ebPer100kr?: number;
  label: string;
  badge: string;
  url: string;
  approx: boolean;
  /** Applies to some purchases only (such as a merchant category), so no kroner amount is calculated from the sum. */
  conditional?: boolean;
  /** Paid advertisement: the url is an affiliate link and the chip is highlighted with an Ad label. */
  ad?: boolean;
  tip: string;
};

export const FREE_CARDS: BonusCard[] = [
  {
    pct: 0.0074, ebPer100kr: 10, label: "SAS Amex", badge: "sas-amex", approx: true,
    url: "https://www.americanexpress.com/nb-no/kredittkort/sas-classic/",
    tip: "10 EB/100 kr. Gratis kort.\n2-for-1 på SAS-flyvninger i Europa.\nKr-verdi basert på Trumf-kurs (1 kr = 13,5 EB).",
  },
  {
    pct: 0.005, label: "Norwegian", badge: "norwegian", approx: false,
    url: "https://www.banknorwegian.no/kredittkort/cashback/",
    tip: "0,5 % cashback (1:1 kr mot faktura)\neller CashPoints (1:1 kr på Norwegian.no).\nGratis kort, ingen årsavgift.",
  },
];

export const PREMIUM_CARDS: BonusCard[] = [
  {
    pct: 0.035, minPct: 0.02, maxPct: 0.05, label: "Crypto", badge: "crypto", approx: false,
    url: "https://crypto.com/app/ns3fma5hou",
    tip: "Crypto.com Visa-kort.\nPlatin: +2 % (400 kr/mnd), Jade/Obsidian: +5 %.\nKombineres med annen cashback.",
  },
  {
    pct: 0.01, label: "Curve", badge: "curve", approx: false,
    url: "https://www.curve.com/join#D5GXXJJD",
    tip: "Velg butikken i Curve-appen.\nMaks 6 butikker (Pro, €9,99/mnd)\neller 12 (Pro+, €17,99/mnd).\nKombineres med annen cashback.",
  },
  {
    pct: 0.0075, minPct: 0.005, maxPct: 0.01, label: "Klarna", badge: "klarna", approx: false,
    url: "https://www.klarna.com/no/medlemskap/",
    tip: "Plus: +0,5 % (49 kr/mnd)\nMax: +1 % (99 kr/mnd)\nKombineres med annen cashback.",
  },
];

export const REVOLUT_SUBSCRIPTIONS: Record<string, string> = {
  "nordvpn.com": "NordVPN Complete",
  "tinder.com": "Tinder Gold",
  "ft.com": "Financial Times Premium Digital",
  "wework.com": "WeWork (3 pass/mnd)",
  "masterclass.com": "MasterClass Unlimited",
  "chess.com": "Chess.com Diamond",
  "classpass.com": "ClassPass (20 credits/mnd)",
  "makeheadway.com": "Headway",
  "wolt.com": "Wolt+",
  "headspace.com": "Headspace",
  "freeletics.com": "Freeletics",
  "sleepcycle.com": "Sleep Cycle",
  "picsart.com": "Picsart",
  "perplexity.ai": "Perplexity",
  "theathletic.com": "The Athletic",
  "laundryheap.com": "Laundryheap+",
};

// Approved Orion creative. This is an advertisement, not cashback paid to the
// visitor. Site and extension show the same bottom line and example.
export const INSTABANK_AD = {
  id: "instabank",
  text: "Instabank kredittkort",
  emoji: "💳",
  url: "https://oriomed.com/click.track?CID=452956&AFID=570033&ADID=2608370&SID=",
  affiliate: true,
  validFrom: "2026-11-01",
  validUntil: "2026-12-31",
  // Monthly terms come from the dated card benefits, independently of the ad period.
  // Credit ads must carry the representative example. Keep it to one line.
  example: "Eff. rente 22,85 %, 45 000 kr/1 år, totalt 50 219 kr.",
} as const;

export const SUPPORT_LINKS = [
  { text: "Kron: 100 kr i fondsbonus", detail: "Kron: 100 kr fondsbonus ved sparing fra 300 kr", emoji: "💰", url: "https://kron.no/app/invitert/nvu4d", affiliate: true },
  { text: "Horde: Oversikt over alle kort", detail: "Horde: Oversikt over alle kort + nedbetaling", emoji: "📊", url: "https://app.horde.no/66CS/verve?code=kloube", affiliate: true },
  { text: "Kjøp en kaffe til utvikler ♥", emoji: "☕", url: "https://buymeacoffee.com/adore", affiliate: false },
  { text: "Wise: Gratis overføring til utlandet", detail: "Wise: Gratis utlandsoverføring opptil 5 000 kr", emoji: "🌍", url: "https://wise.com/invite/dic/mikaele41", affiliate: true },
  { text: "Tibber: 1 000 kr i Tibber Store", detail: "Tibber: 1 000 kr i Store eller 12 mnd fri avgift", emoji: "⚡", url: "https://invite.tibber.com/nwm7kene", affiliate: true },
  { text: "Revolut: Gratis valutaveksling", detail: "Revolut: Gratis valutaveksling + bonus", emoji: "💳", url: "https://revolut.com/referrals?r=FELPJK", affiliate: true },
  { text: "Crypto.com: Gratis Spotify/Netflix", detail: "Crypto.com: 3-6 mnd gratis Spotify/Netflix", emoji: "🎵", url: "https://crypto.com/app/ns3fma5hou", affiliate: true },
  { text: "NBX: 75 kr i BTC", emoji: "₿", url: "https://app.nbx.com/login/signup?referral=cjgOu54PvA", affiliate: true },
  { text: "Curve: Alle kort i ett", detail: "Curve: Alle kort i ett + gratis valutaveksling", emoji: "💱", url: "https://www.curve.com/join#D5GXXJJD", affiliate: true },
  { text: "NordVPN: 1 måned gratis", detail: "NordVPN: 1 mnd gratis + trygg offentlig wifi", emoji: "🛡️", url: "https://refer-nordvpn.com/OlqraLvOSju", affiliate: true },
  { text: "NettBonus: Verv en venn, få 200 kr", detail: "NettBonus: Inviter en venn og få 200 kr", emoji: "🎁", url: "https://nettbonus.no/r/28698", affiliate: true },
  { text: "Sparebørsen: 50 kr med Vipps", detail: "Sparebørsen: 50 kr ved registrering med Vipps", emoji: "💰", url: "https://spareborsen.no/ref/cmoxhkl4bhevrnv9d6uo77an5", affiliate: true },
  // Bulder's referral terms: 500 kr to both when the referred mortgage is paid out (bulder.no/om-oss/vilkaar/bonus-verving).
  { text: "Bulder: 500 kr ved flytting av lån", detail: "Bulder: 500 kr når du flytter boliglånet", emoji: "🏠", url: "https://www.bulder.no/referral/mikaelell-25", affiliate: true },
];

/**
 * What our invitation gives a new member, shown in that provider's offer rows
 * and tooltips. The rows already lead new members through the invitation.
 */
export const PROVIDER_WELCOME_BONUSES: Record<string, { label: string; tip: string }> = {
  spareborsen: {
    label: "Ny: +50 kr",
    tip: "Ny hos Sparebørsen? Du får 50 kr i startsaldo når du registrerer deg med Vipps via vår invitasjon.",
  },
};

export const MERCHANT_ALIASES: Record<string, string> = {
  "auto europe no": "auto europe",
  "christiania glassmagasin": "christiania glasmagasin",
  "hunkemöller": "hunkemøller",
  "jakt og friluft": "jakt & friluft",
  "kinoklubben": "kinoklubb",
  "kitchn": "kitch'n",
  "l\u00b4occitane": "l'occitane",
  "nordic print": "nordicprint",
  "nordicprint": "nordicprint",
  "pyret og snäckan": "pyret & snäckan",
  "racketspesialisten": "racketspecialisten",
  "sky showtime": "skyshowtime",
  "scandic hotels": "scandic",
  "ellos no": "ellos",
  "elite hotels of sweden": "elite hotels",
  "db journey": "db",
  "db™": "db",
  "dbjourney": "db",
  "budget leiebiler": "budget",
  "amisol travel": "amisol",
  "radisson hotels": "radisson hotel group",
  "norton by symantec": "norton",
  "marshall-hodetelefoner": "marshall",
  "lyko online ab": "lyko",
  "babyshop.no": "babyshop",
  "barbershop.no": "barbershop",
  "batteriexperten.com": "batteriexperten",
  "bladkongen.no": "bladkongen",
  "bodystore.no": "bodystore",
  "cs megastore": "computersalg",
  "cs megastore ": "computersalg",
  "dekkonline.com": "dekkonline",
  "elektroimportøren.no": "elektroimportøren",
  "emp-shop.no": "emp",
  "ginatricot.com": "gina tricot",
  "ginatricot": "gina tricot",
  "gullfunn.no": "gullfunn",
  "hbo nordic": "hbo max",
  "ilovedogs.no": "i love dogs",
  "inkclub.no": "inkclub",
  "inkclub.com": "inkclub",
  "interflora.no": "interflora",
  "kinogavekort.no": "kinogavekort",
  "kinoklubb.no": "kinoklubb",
  "lampemesteren.no": "lampemesteren",
  "lensway.no": "lensway",
  "life.no": "life",
  "lunehjem.no": "lunehjem",
  "makeupmekka.no": "makeup mekka",
  "makeupmekka": "makeup mekka",
  "nelly.com": "nelly",
  "nlyman": "nly man",
  "nordicnest": "nordic nest",
  "outnorth.no": "outnorth",
  "parfym.no": "parfym",
  "polarnopyret.no": "polarn o. pyret",
  "sportmann.no": "sportmann",
  "stormberg.com": "stormberg",
  "tirendo.no": "tirendo",
  "urverket.no": "urverket",
  "vistaprint.no": "vistaprint",
  "vpg.no": "vpg",
  "weekday.com": "weekday",
  "zoo.no": "zoo",
  "elon.no": "elon",
  "kicks.no": "kicks",
  "autodude.no / valostore.no": "autodude",
  "vetzoo.no": "vetzoo",
  "new vetzoo.no kco v.3 b2b recurring": "vetzoo",
  "veromoda": "vero moda",
  "bo hos strawberry": "strawberry",
  "fortum strøm": "fortum",
  "nordic choice": "strawberry",
  "nordic choice hotels": "strawberry",
  "strawberry student- og lærlingtilbud": "strawberry",
  "ice.net": "ice",
  "lytt og les gratis i 8 uker med nextory og tf bank mastercard": "nextory",
};
