// The offer row on the front page and on the generated shop pages. Pure HTML strings,
// so the same row can be built in the browser and by the daily build.
import type { CashbackOffer } from "../shared/cashback";
import { getOfferCampaignLabel } from "../shared/offer-context";
import { PROVIDER_NAMES, PROVIDER_TIPS, PROVIDER_WELCOME_BONUSES } from "../shared/provider-data";
import { calculateCashback, formatBreakdownWithAmounts, formatCompactRewardLabel, formatRewardLabel } from "../shared/reward-calculation";
import { getSiteOfferTerms, getSiteOfferUrl, isSpennExtensionOffer } from "../shared/merchant-groups";
import { getMerchantFaviconUrl } from "../shared/deal-merchants";
import { formatTooltipHtml } from "../shared/tooltip-content";

const HTML_ESCAPES: Record<string, string> = { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" };
export function escapeHtml(value: unknown): string {
  return String(value ?? "").replace(/[&<>"']/g, (ch) => HTML_ESCAPES[ch]!);
}
const esc = escapeHtml;

export type OfferRowContext = {
  /** Marks the best row. */
  best?: boolean;
  /** Purchase sum the visitor typed, 0 when none. Left out on pages without a sum field. */
  amount?: number;
  mobile?: boolean;
  /** Shop shown in the click count, e.g. "talkmore.no". */
  shop: string;
  providerHref: (provider: string) => string;
};

/** What a click on this offer is counted as; read by click-count.ts. */
export const offerClickKey = (provider: string, shop: string): string => `${provider}/${shop || "ukjent"}`;

/** The shop's icon, or its first letter when there is none. */
export function merchantIconHtml(name: string, domain: string): string {
  const favicon = getMerchantFaviconUrl(domain);
  const letter = esc(name.charAt(0).toUpperCase());
  return favicon
    ? `<img class="merchant-icon" src="${favicon}" alt="" loading="lazy" onload="if(this.naturalWidth<20){this.style.display='none';this.nextElementSibling.style.display='flex'}" onerror="this.style.display='none';this.nextElementSibling.style.display='flex'"><span class="merchant-icon merchant-icon-fallback" style="display:none">${letter}</span>`
    : `<span class="merchant-icon merchant-icon-fallback">${letter}</span>`;
}

export function providerChipHtml(provider: string, href: string, label = PROVIDER_NAMES[provider] || provider): string {
  const title = `Se alle ${provider === "cbn" ? "Cashback Norge" : provider === "crypto" ? "Crypto" : PROVIDER_NAMES[provider] || provider}-fordeler`;
  return `<a class="cbn-chip badge badge-${esc(provider)} provider-filter-link" href="${esc(href)}" data-provider="${esc(provider)}" title="${esc(title)}" aria-label="${esc(title)}">${esc(label)}</a>`;
}

export function offerRowHtml(o: CashbackOffer, { best = false, amount: typedAmount, mobile = false, shop, providerHref }: OfferRowContext): string {
  const amount = typedAmount ?? 0;
  const url = getSiteOfferUrl(o, mobile);
  const fullReward = formatRewardLabel(o.reward || "", o.provider);
  const compact = formatCompactRewardLabel(o) || fullReward;
  const label = (amount > 0 ? calculateCashback(o, amount) : "") || compact;
  const terms = getSiteOfferTerms(o, mobile);
  const hasBreakdown = terms.includes("\n") && (/\d+.*%/.test(terms) || /\d+\s*prosent/i.test(terms));
  const rewardDetail = o.provider === "cbn" ? "" : compact !== fullReward ? fullReward : "";
  const tipBase = o.provider === "cbn"
    ? terms
    : hasBreakdown
    ? (amount > 0 ? formatBreakdownWithAmounts(terms, amount) : terms)
    : (terms || PROVIDER_TIPS[o.provider] || "");
  const cardOnly = ["sparebank1", "remember"].includes(o.provider);
  const spennExtension = isSpennExtensionOffer(o) && !mobile;
  const appOnly = ["klarna", "spenn", "dreams"].includes(o.provider) && !spennExtension;
  const restriction = cardOnly
    ? "⚠ Betales med kort – kan ikke kombineres med ekstra cashback fra andre kort"
    : appOnly ? `Krever ${PROVIDER_NAMES[o.provider] || o.provider}-appen for å aktivere cashback` : "";
  const welcome = PROVIDER_WELCOME_BONUSES[o.provider];
  const tip = [rewardDetail, tipBase, restriction, welcome?.tip].filter(Boolean).join("\n\n");
  const tooltipHtml = tip ? `<span class="offer-tooltip">${formatTooltipHtml(tip)}</span>` : "";
  const warnIconHtml = cardOnly ? `<span class="offer-card-only-warn">⚠</span>` : appOnly ? `<span class="cbn-chip cbn-chip--muted app-chip">App</span>` : spennExtension ? `<span class="cbn-chip cbn-chip--muted app-chip">Utvidelse</span>` : "";
  const adChipHtml = ["nettbonus", "spareborsen"].includes(o.provider) ? `<span class="cbn-chip cbn-chip--muted ad-chip">Annonse</span>` : "";
  const welcomeChipHtml = welcome ? `<span class="cbn-chip cbn-chip--highlight">${esc(welcome.label)}</span>` : "";
  const support = o.provider === "cbn";
  const supportChipHtml = support ? `<span class="cbn-chip cbn-chip--muted support-chip">Støtt oss</span><span class="cbn-chip cbn-chip--muted charity-chip">10% til veldedighet</span>` : "";
  const campaignLabel = getOfferCampaignLabel(o);
  const actionTitle = `Åpne ${campaignLabel || o.merchantName} – annonselenke`;
  const campaignHtml = campaignLabel ? `<span class="offer-campaign">${esc(campaignLabel)}</span>` : "";
  const click = ` data-click="${esc(offerClickKey(o.provider, shop))}"`;
  const providerChip = support
    ? `<a class="cbn-chip badge badge-cbn support-campaign-link" href="${esc(url)}"${click} target="_blank" rel="sponsored noopener noreferrer" title="${esc(actionTitle)}" aria-label="${esc(actionTitle)}">${esc(PROVIDER_NAMES.cbn)}</a>`
    : providerChipHtml(o.provider, providerHref(o.provider));
  return `<span class="offer-wrap">${tooltipHtml}<span class="cbn-row offer${best ? " offer--best" : ""} ${cardOnly ? "offer-card-only" : ""}"><a class="offer-action" href="${esc(url)}"${click} target="_blank" rel="${support ? "sponsored noopener noreferrer" : "noreferrer"}"${support ? ` aria-label="${esc(actionTitle)}"` : ""}>
      ${campaignLabel ? '<span class="offer-heading offer-label">' : ""}<span class="offer-reward"${typedAmount === undefined ? "" : ` data-reward="${esc(JSON.stringify(o))}"`}>${esc(label)}</span>${campaignHtml}${campaignLabel ? "</span>" : ""}
      ${warnIconHtml}${welcomeChipHtml}${adChipHtml}${supportChipHtml}</a>${providerChip}
    </span></span>`;
}
