import { INSTABANK_AD, SUPPORT_LINKS } from "./provider-data.js";
import type { CashbackOffer } from "./cashback.js";
import { getFreeCards, osloDate } from "./card-benefits.js";

export const INSTABANK_AD_SHARE = 0.8;
export type SupportAdvertisement = typeof INSTABANK_AD | typeof SUPPORT_LINKS[number];

export function isInstabankAdActive(now = new Date()): boolean {
  const today = osloDate(now);
  return today >= INSTABANK_AD.validFrom && today <= INSTABANK_AD.validUntil;
}

function getSupportAdvertisementDetail(ad: SupportAdvertisement): string {
  return "detail" in ad && typeof ad.detail === "string" ? ad.detail : ad.text;
}

// The short link cannot fit the category and conditions. Keep them together in the tooltip.
export function getSupportAdvertisementText(ad: SupportAdvertisement): string {
  return ad.text;
}

// Keep the draw once per page and reuse it on every render. The remaining 20 %
// is split evenly between the existing links, without a second random draw.
export function selectSupportAdvertisement(draw: number, now = new Date()): SupportAdvertisement {
  const sample = Number.isFinite(draw) ? Math.min(1 - Number.EPSILON, Math.max(0, draw)) : 0;
  const active = isInstabankAdActive(now);
  if (active && sample < INSTABANK_AD_SHARE) return INSTABANK_AD;
  const rest = active ? (sample - INSTABANK_AD_SHARE) / (1 - INSTABANK_AD_SHARE) : sample;
  return SUPPORT_LINKS[Math.min(SUPPORT_LINKS.length - 1, Math.floor(rest * SUPPORT_LINKS.length))]!;
}

/** Reuse the dated card benefits and limits already shown in Extra cashback. */
export function getSupportAdvertisementTooltipParts(ad: SupportAdvertisement, offers: CashbackOffer[], now = new Date()): string[] {
  if (ad !== INSTABANK_AD) return [getSupportAdvertisementDetail(ad)];
  const card = getFreeCards(offers, now).find((card) => card.badge === "instabank");
  const details = (card?.tip ?? "Se gjeldende rabatter og vilkår hos Instabank. Ingen rentefri periode.").replace(/^Instabank kredittkort\.\n/m, "");
  return ["# Instabank kredittkort", details, INSTABANK_AD.example];
}
