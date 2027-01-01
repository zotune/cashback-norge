import assert from "node:assert/strict";
import { test } from "node:test";
import { INSTABANK_AD, SUPPORT_LINKS } from "../src/shared/provider-data.js";
import { selectSupportAdvertisement } from "../src/shared/support-advertisements.js";

const november = new Date("2026-11-04T12:00:00Z");

test("Instabank gets 80 percent and every other support link remains reachable", () => {
  const picks = Array.from({ length: 1000 }, (_, i) => selectSupportAdvertisement((i + 0.5) / 1000));
  assert.equal(picks.filter(pick => pick === INSTABANK_AD).length, 800);
  assert.deepEqual(new Set(picks.filter(pick => pick !== INSTABANK_AD)), new Set(SUPPORT_LINKS));
  assert.equal(selectSupportAdvertisement(0.799999), INSTABANK_AD);
  assert.equal(selectSupportAdvertisement(0.8), SUPPORT_LINKS[0]);
  assert.equal(selectSupportAdvertisement(1), SUPPORT_LINKS.at(-1));
});

test("the ad goes on after New Year with the new month's rebate and the bank's current loan example", async () => {
  const { getInstabankInvite } = await import("../src/site/site-ui.js");
  const row = (month: string, category: string, last: string) => ({
    provider: "instabank", merchantName: "Instabank", domains: [], reward: "5 %",
    sourceUrl: "https://instabank.no/kredittkort/rabatter", activationUrl: "https://instabank.no/kredittkort", updatedAt: "2026-12-31T12:00:00Z",
    terms: "Maks rabatt pr måned er kr 500\nEff. rente 23,10 %, 45 000 kr/1 år, totalt 50 300 kr.",
    cardBenefit: { kind: "monthly" as const, category, validFrom: `${month}-01`, validUntil: `${month}-${last}` },
  });
  const offers = [row("2026-12", "all kjøp hos gullsmed", "31"), row("2027-01", "alt av hjem, interiør og møbler", "31")];
  const december = getInstabankInvite(0, offers, new Date("2026-12-31T22:59:59Z"))!;
  const january = getInstabankInvite(0, offers, new Date("2026-12-31T23:00:00Z"))!;
  assert.match(december.description, /^Desember: 5 % på kjøp hos gullsmed\./);
  assert.match(january.description, /^Januar: 5 % på hjem, interiør og møbler\. .*Ingen rentefri periode/);
  assert.deepEqual([january.url, january.finePrint], [INSTABANK_AD.url, "Eff. rente 23,10 %, 45 000 kr/1 år, totalt 50 300 kr."]);
  // Without fresh data the ad promises no rebate and keeps the built-in example.
  const later = getInstabankInvite(0, offers, new Date("2027-03-01T12:00:00Z"))!;
  assert.doesNotMatch(later.description, /\d %/);
  assert.equal(later.finePrint, INSTABANK_AD.example);
});

test("the footer reuses dated card benefits and rebate limits, never inventing benefits without source data", async () => {
  const { getSupportAdvertisementTooltipParts } = await import("../src/shared/support-advertisements.js");
  const base = {
    provider: "instabank", merchantName: "Instabank", domains: [], reward: "3 %",
    sourceUrl: "https://instabank.no/kredittkort/rabatter", activationUrl: "https://instabank.no/kredittkort",
    updatedAt: "2026-11-04T12:00:00Z", terms: "Maks rabatt pr måned er kr 500\nMaks rabatt pr år er kr 3 000",
  };
  const offers = [
    { ...base, cardBenefit: { kind: "monthly" as const, category: "netthandel", validFrom: "2026-11-01", validUntil: "2026-11-30" } },
    { ...base, cardBenefit: { kind: "monthly" as const, category: "alle kjøp", validFrom: "2026-12-01", validUntil: "2026-12-31" } },
    { ...base, reward: "5 %", cardBenefit: { kind: "ongoing" as const, category: "kollektivtransport og elbillading" } },
  ];
  const text = getSupportAdvertisementTooltipParts(INSTABANK_AD, offers, november).join("\n");
  for (const detail of [/November: 3 %/, /Desember: 3 %/, /Alltid: 5 %/, /500/, /3\u00a0000/, /Ingen rentefri periode/, /22,85/]) assert.match(text, detail);
  const fallback = getSupportAdvertisementTooltipParts(INSTABANK_AD, [], november).join("\n");
  assert.doesNotMatch(fallback, /\b5 %/);
  assert.deepEqual(getSupportAdvertisementTooltipParts(SUPPORT_LINKS[0]!, offers, november), [SUPPORT_LINKS[0]!.detail]);
});
