// Shared website pieces for cashbacknorge.no and /dagligvarer: the support ad line at the
// bottom, the ad card, the sort menu, lazy batches and the Supabase votes.
// Styles live in site/site.css; the pages own their layout.
import { INSTABANK_AD, PROVIDER_COLORS, PREMIUM_CARDS, type BonusCard } from "../shared/provider-data";
import { isCashbackOffer, isRecord, type CashbackOffer } from "../shared/cashback";
import { getCardBenefitOffers, getFreeCards, getInstabankExample, getInstabankMonth, watchCardBenefitDate } from "../shared/card-benefits";
import { getSupportAdvertisementText, getSupportAdvertisementTooltipParts, selectSupportAdvertisement, type SupportAdvertisement } from "../shared/support-advertisements";
import { formatTooltipHtml } from "../shared/tooltip-content";
import { getBrandChipCss, getBrandButtonCss } from "../shared/theme";
import { createCountBadge } from "../shared/ui";
import { GROCERY_CHAIN_LIST } from "../shared/grocery-chains";
import { createSelectionMenu } from "./selection-menu";
export { createSelectionMenu } from "./selection-menu";
import { formatKr } from "../shared/reward-calculation";

export { copyOffer } from "./offer-copy";

type Attach = (parent: ParentNode) => void;

/** Fill the fixed bottom line with the drawn support ad, its tooltip and the quokka pair. */
export function renderSupportFooter(line: HTMLElement, pick: SupportAdvertisement, cardBenefitOffers: CashbackOffer[], attach: Attach, assetBase = ""): void {
  line.replaceChildren();
  const anchor = document.createElement("span");
  anchor.className = "offer-wrap support-ad-anchor";
  const tooltip = document.createElement("span");
  tooltip.className = "offer-tooltip cbn-tooltip-rich";
  tooltip.innerHTML = formatTooltipHtml(getSupportAdvertisementTooltipParts(pick, cardBenefitOffers));
  anchor.append(tooltip);
  if (pick.affiliate) {
    const ad = document.createElement("span");
    ad.className = "cbn-chip cbn-chip--muted ad-chip";
    ad.textContent = "Annonse";
    anchor.append(ad);
  }
  const link = document.createElement("a");
  link.href = pick.url;
  link.target = "_blank";
  link.rel = pick.affiliate ? "sponsored noopener noreferrer" : "noopener noreferrer";
  link.textContent = getSupportAdvertisementText(pick);
  link.dataset.click = `annonse/${new URL(pick.url).hostname.replace(/^www\./, "")}`;
  const mascot = document.createElement("span");
  mascot.className = "quokka-love quokka-love--couple";
  mascot.setAttribute("role", "img");
  mascot.setAttribute("aria-label", "To quokkaer støtter veldedighet sammen");
  const image = document.createElement("img");
  image.src = `${assetBase}quokka-couple.png?v=quokka-1`;
  image.alt = "";
  mascot.append(image);
  anchor.append(link);
  line.append(anchor, mascot);
  attach(line);
}

export type SupportInvite = { id: string; name: string; url: string; title: string; description: string; action: string; finePrint?: string };

/** The Instabank card for this draw, or undefined when the draw picked another ad. */
export function getInstabankInvite(draw: number, benefits: CashbackOffer[], now = new Date()): SupportInvite | undefined {
  if (selectSupportAdvertisement(draw) !== INSTABANK_AD) return undefined;
  const month = getInstabankMonth(benefits, now);
  return {
    id: "instabank", name: "Instabank", url: INSTABANK_AD.url,
    title: INSTABANK_AD.text,
    description: month
      ? `${month}. Sjekk bransjekode og rabattgrenser. Ingen rentefri periode.`
      : "Se gjeldende rabatter og vilkår hos Instabank. Ingen rentefri periode.",
    finePrint: getInstabankExample(benefits, now),
    action: "Se vilkårene hos Instabank",
  };
}

/** Fill the ad card (markup in the page) and show it. */
export function renderSupportInvite(card: HTMLElement, invite: SupportInvite, onDismiss?: () => void): void {
  if (card.dataset.dismissed) return;
  card.dataset.invite = invite.id;
  card.querySelector<HTMLElement>("[data-invite-provider]")!.textContent = invite.name;
  card.querySelector<HTMLElement>("[data-invite-title]")!.textContent = invite.title;
  card.querySelector<HTMLElement>("[data-invite-description]")!.textContent = invite.description;
  const finePrint = card.querySelector<HTMLElement>("[data-invite-fine-print]")!;
  finePrint.textContent = invite.finePrint ?? "";
  finePrint.hidden = !invite.finePrint;
  const action = card.querySelector<HTMLAnchorElement>(".invite-card-action")!;
  action.href = invite.url;
  action.querySelector("span")!.textContent = invite.action;
  action.dataset.goatcounterClick = `${invite.id}-invite-card`;
  action.dataset.goatcounterTitle = `${invite.name}: annonse`;
  card.hidden = false;
  card.querySelector<HTMLButtonElement>(".invite-card-dismiss")!.onclick = () => {
    card.dataset.dismissed = "true";
    card.hidden = true;
    onDismiss?.();
  };
}

/** Render more of a long list while scrolling: calls loadMore while the sentinel is near the viewport. */
export function createLazyBatches(sentinel: Element, hasMore: () => boolean, loadMore: () => void): () => void {
  const observer = new IntersectionObserver((entries) => {
    if (!entries.some((entry) => entry.isIntersecting) || !hasMore()) return;
    loadMore();
    rearm();
  }, { rootMargin: "0px 0px 1500px 0px" });
  // Observing again reports the current position, so a sentinel still near the viewport loads another batch.
  const rearm = () => {
    observer.unobserve(sentinel);
    observer.observe(sentinel);
  };
  return rearm;
}

export type ChoiceOption = { value: string; label: string };

/** Share the active-letter marker between the merchant and product lists. */
export function createAlphabetTracker(bar: HTMLElement, getOffset: () => number) {
  const rows: HTMLElement[] = [];
  const observed = new Set<HTMLElement>();
  let frame = 0;
  const select = (letter: string) => bar.querySelectorAll<HTMLElement>("[data-l], [data-letter]").forEach(item => {
    const active = (item.dataset.letter ?? item.dataset.l) === letter;
    item.classList.toggle("active", active);
    if (active) item.setAttribute("aria-current", "true"); else item.removeAttribute("aria-current");
  });
  const update = () => {
    frame = 0;
    if (bar.hidden || !rows.length) return;
    const line = Math.min(window.innerHeight - 1, Math.max(0, getOffset() + 4));
    // Rows are appended in reading order. Binary search also picks the first
    // card of a grid row, without measuring every loaded product on scroll.
    let low = 0, high = rows.length;
    while (low < high) {
      const middle = (low + high) >>> 1;
      if (rows[middle]!.getBoundingClientRect().bottom <= line) low = middle + 1;
      else high = middle;
    }
    select(rows[Math.min(low, rows.length - 1)]!.dataset.letter ?? "#");
  };
  const refresh = () => { if (!frame) frame = requestAnimationFrame(update); };
  const reset = () => { cancelAnimationFrame(frame); frame = 0; rows.length = 0; observed.clear(); select(""); };
  const observe = (items: Iterable<HTMLElement>) => {
    for (const item of items) if (!observed.has(item)) { observed.add(item); rows.push(item); }
    refresh();
  };
  window.addEventListener("scroll", refresh, { passive: true });
  window.addEventListener("resize", refresh, { passive: true });
  const header = document.querySelector(".sticky-header");
  if (header) new ResizeObserver(refresh).observe(header);
  return { select, reset, observe, refresh };
}

/** A single-choice popover menu in the same style as the filter menu (sorting and similar). */
export function createChoiceMenu(button: HTMLButtonElement, options: ChoiceOption[], getValue: () => string, onSelect: (value: string) => void): { refresh: () => void } {
  return createSelectionMenu(button, { className: "choice-menu", getOptions: () => options, isSelected: (value) => value === getValue(), onSelect, updateLabel: true });
}

export const VIEW_ICONS: Record<"table" | "list" | "grid", string> = {
  table: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><rect x="3" y="4" width="18" height="16" rx="2"/><path d="M3 10h18M3 15h18M9 4v16"/></svg>`,
  list: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M9 6h11M9 12h11M9 18h11"/><rect x="3" y="4.5" width="3" height="3" rx=".5"/><rect x="3" y="10.5" width="3" height="3" rx=".5"/><rect x="3" y="16.5" width="3" height="3" rx=".5"/></svg>`,
  grid: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><rect x="4" y="4" width="6.5" height="6.5" rx="1"/><rect x="13.5" y="4" width="6.5" height="6.5" rx="1"/><rect x="4" y="13.5" width="6.5" height="6.5" rx="1"/><rect x="13.5" y="13.5" width="6.5" height="6.5" rx="1"/></svg>`,
};
export type ListView = keyof typeof VIEW_ICONS;
export const WIDE_TABLE_QUERY = "(min-width: 1100px)";

/**
 * The table/list/grid switch shared by the list pages. The table needs a wide screen;
 * on narrower ones it falls back to the list. The choice is remembered per page.
 */
export function createViewToggle(container: HTMLElement, options: { storageKey: string; defaultView: (wide: boolean) => ListView; onChange: (view: ListView) => void }): { effective: () => ListView } {
  const wide = window.matchMedia(WIDE_TABLE_QUERY);
  let saved: string | null = null;
  try { saved = localStorage.getItem(options.storageKey); } catch { /* Browser storage is optional. */ }
  let view: ListView = saved === "table" || saved === "list" || saved === "grid" ? saved : options.defaultView(wide.matches);
  const effective = (): ListView => view === "table" && !wide.matches ? "list" : view;
  container.classList.add("view-toggle");
  container.setAttribute("role", "group");
  container.setAttribute("aria-label", "Visning");
  const labels: Record<ListView, string> = { table: "Tabell", list: "Liste", grid: "Rutenett" };
  container.innerHTML = (Object.keys(VIEW_ICONS) as ListView[]).map((name) =>
    `<button class="cbn-button cbn-button--quiet${name === "table" ? " view-table" : ""}" type="button" data-view="${name}" aria-label="${labels[name]}" title="${labels[name]}">${VIEW_ICONS[name]}</button>`).join("");
  const sync = () => container.querySelectorAll<HTMLButtonElement>("[data-view]").forEach((button) => button.setAttribute("aria-pressed", String(button.dataset.view === effective())));
  container.addEventListener("click", (event) => {
    const next = (event.target as Element).closest<HTMLButtonElement>("[data-view]")?.dataset.view as ListView | undefined;
    if (!next || next === view) return;
    view = next;
    try { localStorage.setItem(options.storageKey, view); } catch { /* Optional. */ }
    sync();
    options.onChange(effective());
  });
  wide.addEventListener("change", () => { sync(); options.onChange(effective()); });
  sync();
  return { effective };
}

/** Chip colours for the grocery chains, light and dark, as one style element. */
export function installGroceryChainStyles(): void {
  const style = document.createElement("style");
  style.textContent = GROCERY_CHAIN_LIST.map((chain) => getBrandChipCss(`.badge-chain-${chain.slug}`, chain) + getBrandButtonCss(`.badge-chain-${chain.slug}`, chain)).join("\n");
  document.head.append(style);
}

/** Identical extra-cashback rows on the home and grocery pages. */
export function installProviderChipStyles(): void {
  if (!document.getElementById("bonus-card-brand-styles")) {
    const style = document.createElement("style"); style.id = "bonus-card-brand-styles";
    // Chips and toggle buttons (cbn-button--brand) use the same provider colours.
    style.textContent = Object.entries(PROVIDER_COLORS).map(([id, colors]) => `${getBrandChipCss(`.badge-${id}`, colors)}\n${getBrandButtonCss(`.badge-${id}`, colors)}`).join("\n");
    document.head.append(style);
  }
}

export function renderBonusCardGroup(cards: Array<BonusCard & { rewardLabel?: string }>, container: HTMLElement, amount = 0): void {
  installProviderChipStyles();
  const esc = (value: string) => value.replace(/[&<>"']/g, (character) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[character]!);
  container.innerHTML = cards.map((card) => {
    const sum = amount > 0 && !card.conditional ? amount : 0;
    let reward: string;
    if (card.rewardLabel !== undefined) {
      reward = card.rewardLabel;
    } else if (sum > 0 && card.minPct != null && card.maxPct != null) {
      reward = `+${formatKr(Math.round(sum * card.minPct))}–${formatKr(Math.round(sum * card.maxPct))} kr`;
    } else if (sum > 0) {
      reward = `+${card.approx ? "~" : ""}${formatKr(Math.round(sum * card.pct))} kr`;
      if (card.ebPer100kr) reward += ` (~${formatKr(Math.round(sum * card.ebPer100kr / 100))} EB)`;
    } else if (card.minPct != null && card.maxPct != null) {
      reward = `+${formatKr(card.minPct * 100)}–${formatKr(card.maxPct * 100)} %`;
    } else {
      reward = `+${card.approx ? "~" : ""}${formatKr(card.pct * 100)} %`;
      if (card.ebPer100kr) reward += ` (~${card.ebPer100kr} EB/100kr)`;
    }
    const ad = card.ad || card.badge === "crypto" || card.badge === "curve";
    return `<span class="tooltip-wrap"><span class="tooltip cbn-tooltip-rich">${formatTooltipHtml(card.tip)}</span>
      <a class="cbn-row bonus-chip" href="${esc(card.url)}" target="_blank" rel="${ad ? "sponsored " : ""}noopener noreferrer">
        <span class="bonus-chip-label">${esc(reward)}</span><span class="bonus-chip-brand">${card.ad ? '<span aria-hidden="true">🥳</span>' : ""}${ad ? '<span class="cbn-chip cbn-chip--muted ad-chip">Annonse</span>' : ""}<span class="cbn-chip badge badge-${esc(card.badge)}">${esc(card.label)}</span></span>
      </a></span>`;
  }).join("");
}

/** Re-evaluate cached dates immediately at Oslo midnight, even while offline.
 * Then pick up newly announced months from the published index on an open page. */
export function watchSiteCardBenefits(render: (offers: CashbackOffer[]) => void, initial?: CashbackOffer[]): () => void {
  let benefits = initial ?? [];
  const refresh = async () => {
    try {
      const response = await fetch("/cashback-index.json", { cache: "no-cache", signal: AbortSignal.timeout(10000) });
      if (!response.ok) return;
      const index: unknown = await response.json();
      if (!isRecord(index) || !Array.isArray(index.offers)) return;
      benefits = getCardBenefitOffers(index.offers.filter(isCashbackOffer));
    } catch { return; /* Existing dates and the 14-day expiry still apply offline. */ }
    render(benefits);
  };
  render(benefits);
  if (!initial) void refresh();
  return watchCardBenefitDate(() => {
    render(benefits);
    void refresh();
  });
}

/** The same card groups and current benefits on both offer pages. */
export function fillExtraCashbackPanel(panel: HTMLElement, attach: Attach, benefits: CashbackOffer[], extraGroups: Array<{ label: string; cards: Array<BonusCard & { rewardLabel?: string }> }> = []): void {
  panel.replaceChildren();
  for (const group of [...extraGroups, { label: "Gratis", cards: getFreeCards(benefits) }, { label: "Premium", cards: PREMIUM_CARDS }]) {
    const section = document.createElement("div"); section.className = "chip-group";
    const label = document.createElement("span"); label.className = "chip-group-label"; label.textContent = group.label;
    const items = document.createElement("div"); items.className = "chip-group-items";
    renderBonusCardGroup(group.cards, items);
    section.append(label, items); panel.append(section);
  }
  attach(panel);
}

export { createCountBadge };

/** Pale brand chips (white, yellow, silver) get the dark count plate so the number stays visible. */
export function fitCountToChip(chip: HTMLElement): void {
  const count = chip.querySelector(".cbn-count");
  if (!count) return;
  const [r = 0, g = 0, b = 0] = (getComputedStyle(chip).backgroundColor.match(/\d+(\.\d+)?/g) ?? []).map(Number);
  count.classList.toggle("cbn-count--dark", (0.2126 * r + 0.7152 * g + 0.0722 * b) / 255 > 0.82);
}

// Votes go through the same Supabase Edge Functions as the discount codes. Writes are
// only possible through those functions; reads use the public anon key.
export const SUPABASE_URL = "https://tektckikcspxzhwjfzyn.supabase.co";
export const SUPABASE_ANON_KEY = "sb_publishable_FYwbz2OizGygwHzAJ4dbeQ_k4j6PX8s";

export type VoteResult = { ok?: boolean; rate_limited?: boolean; toggled_off?: boolean; deleted?: boolean; capped?: boolean; registered_id?: number; upvotes?: number; downvotes?: number } | null;

export async function fetchMyVotes(hostname: string): Promise<Record<number, number>> {
  try {
    const res = await fetch(`${SUPABASE_URL}/functions/v1/my-votes`, {
      method: "POST", headers: { "Content-Type": "application/json", apikey: SUPABASE_ANON_KEY },
      body: JSON.stringify({ hostname }),
    });
    if (!res.ok) return {};
    const data = await res.json() as { votes?: Array<{ code_id: number; vote: number }> };
    const map: Record<number, number> = {};
    for (const vote of data.votes ?? []) map[vote.code_id] = vote.vote;
    return map;
  } catch { return {}; }
}

export async function apiVote(codeId: number, vote: number, staticCode?: { hostname: string; code: string; reward: string }): Promise<VoteResult> {
  try {
    const body = { vote, ...(codeId > 0 ? { code_id: codeId } : {}), ...(staticCode ?? {}) };
    const res = await fetch(`${SUPABASE_URL}/functions/v1/vote`, {
      method: "POST", headers: { "Content-Type": "application/json", apikey: SUPABASE_ANON_KEY },
      body: JSON.stringify(body),
    });
    if (res.status === 429) return { rate_limited: true };
    return await res.json() as VoteResult;
  } catch { return null; }
}

export type VoteTally = { id: number; code: string; upvotes: number; downvotes: number };

/** Vote totals for every entry under one key (a store's hostname, or the grocery list), optionally recent ones only. */
export async function fetchVoteTallies(hostname: string, since?: string): Promise<VoteTally[]> {
  try {
    const filter = since ? `&created_at=gte.${encodeURIComponent(since)}` : "";
    const res = await fetch(`${SUPABASE_URL}/rest/v1/discount_codes?hostname=eq.${encodeURIComponent(hostname)}${filter}&select=id,code,code_votes(vote)`, {
      headers: { apikey: SUPABASE_ANON_KEY, Authorization: `Bearer ${SUPABASE_ANON_KEY}` },
    });
    const rows = await res.json() as Array<{ id: number; code: string; code_votes?: Array<{ vote: number }> }>;
    if (!Array.isArray(rows)) return [];
    return rows.map((row) => ({
      id: row.id, code: row.code,
      upvotes: (row.code_votes ?? []).filter((vote) => vote.vote === 1).length,
      downvotes: (row.code_votes ?? []).filter((vote) => vote.vote === -1).length,
    }));
  } catch { return []; }
}

export const SCROLL_TOP_SVG = `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 19V5M5 12l7-7 7 7"/></svg>`;

/** A "back to top" button that appears once the page is scrolled past the introduction. */
export function installScrollTopButton(button: HTMLButtonElement): void {
  button.classList.add("scroll-top");
  button.setAttribute("aria-label", "Til toppen");
  button.title = "Til toppen";
  if (!button.innerHTML.trim()) button.innerHTML = SCROLL_TOP_SVG;
  const bar = document.querySelector<HTMLElement>(".az-bar");
  const navigation = document.createElement("div"); navigation.className = "az-navigation";
  if (bar) { bar.before(navigation); navigation.append(button, bar); }
  else { document.body.append(navigation); navigation.append(button); }
  const sync = () => {
    button.hidden = window.scrollY < 600;
    const hasAlphabet = bar !== null && !bar.hidden;
    navigation.classList.toggle("has-alphabet", hasAlphabet);
    navigation.hidden = button.hidden && !hasAlphabet;
  };
  window.addEventListener("scroll", sync, { passive: true });
  if (bar) new MutationObserver(sync).observe(bar, { attributes: true, attributeFilter: ["hidden"] });
  button.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));
  sync();
}

/** The "Ekstra cashback" toggle: opens the card panel inside the sticky header, remembered per page; swipe up closes it. */
export function setupExtraCashbackToggle(button: HTMLElement, panel: HTMLElement, storageKey: string): void {
  const set = (open: boolean) => {
    panel.style.display = open ? "flex" : "none";
    button.classList.toggle("open", open);
    button.setAttribute("aria-expanded", String(open));
    try { localStorage.setItem(storageKey, open ? "1" : "0"); } catch { /* Optional. */ }
  };
  let saved = false;
  try { saved = localStorage.getItem(storageKey) === "1"; } catch { /* Closed by default. */ }
  set(saved);
  button.addEventListener("click", () => set(panel.style.display === "none"));
  let touchStartY = 0;
  panel.addEventListener("touchstart", (event) => { touchStartY = event.touches[0]!.clientY; }, { passive: true });
  panel.addEventListener("touchend", (event) => { if (touchStartY - event.changedTouches[0]!.clientY > 40) set(false); }, { passive: true });
}
