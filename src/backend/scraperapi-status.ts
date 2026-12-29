// Godpris, Klarna, Elkjøp and FinnKupongkoder can only be read through ScraperAPI from
// GitHub Actions. When a key is used up or cancelled they lose their offers one by one,
// so the crawl asks ScraperAPI's own account endpoint and says which key it is.
import { isRecord } from "../shared/cashback.js";
import type { Logger } from "./logger.js";
import type { SourceWarning } from "./source-health.js";

const ACCOUNT_URL = "https://api.scraperapi.com/account";

type RequestAccount = (url: string) => Promise<Response>;
/** `remaining` is undefined when ScraperAPI did not say. */
type KeyStatus = { label: string; key: string; status: string; remaining: number | undefined };

export async function checkScraperApiKeys(
  keys: Array<string | undefined>,
  logger: Logger,
  request?: RequestAccount,
): Promise<SourceWarning[]> {
  const warnings: SourceWarning[] = [];
  for (const { label, status, remaining } of await readKeyStatuses(keys, request)) {
    const message = `${label}: ${status}`;
    if (remaining === 0) warnings.push({ label, count: 0, usual: 0, message });
    else if (remaining === undefined) logger.warn(message);
    else logger.info(message);
  }
  return warnings;
}

/**
 * ScraperAPI tries a page for up to 70 seconds and asks callers to wait that long.
 * Giving up earlier loses the page and still costs a call.
 */
export const SCRAPERAPI_TIMEOUT_SECS = 75;

export type ScraperApiRotation = {
  /** The address that reads `url` through a free key. */
  forward(url: string): string;
  /** The same page through the next free key, after ScraperAPI refused the key in `refusedUrl`. */
  next(refusedUrl: string): string | undefined;
};

/** Starts with the key that has most calls left and changes key when one is refused along the way. */
export async function createScraperApiRotation(
  keys: Array<string | undefined>,
  logger: Logger,
  request?: RequestAccount,
): Promise<ScraperApiRotation | undefined> {
  // An unknown status may still be a working key; a used-up one comes last.
  const statuses = (await readKeyStatuses(keys, request))
    .sort((a, b) => (b.remaining ?? 0.5) - (a.remaining ?? 0.5));
  const first = statuses[0];
  if (first === undefined) return undefined;

  const refused = new Set<string>();
  const free = (): KeyStatus | undefined => statuses.find(({ key }) => !refused.has(key));
  const address = (url: string, key: string): string =>
    `https://api.scraperapi.com/?api_key=${encodeURIComponent(key)}&country_code=no&url=${encodeURIComponent(url)}`;
  logger.info(`Godpris starter med ${first.label} (${first.status})`);

  return {
    forward: (url) => address(url, (free() ?? first).key),
    next: (refusedUrl) => {
      const parameters = new URL(refusedUrl).searchParams;
      const key = parameters.get("api_key");
      const url = parameters.get("url");
      if (key === null || url === null) return undefined;

      const isNew = !refused.has(key);
      refused.add(key);
      const replacement = free();
      if (isNew) {
        const label = statuses.find((status) => status.key === key)?.label ?? "ScraperAPI-nøkkel";
        logger.warn(`${label}: avvist underveis, ${replacement === undefined ? "ingen flere nøkler" : `bytter til ${replacement.label}`}`);
      }
      return replacement === undefined ? undefined : address(url, replacement.key);
    },
  };
}

async function readKeyStatuses(
  keys: Array<string | undefined>,
  request: RequestAccount = (url) => fetch(url, { signal: AbortSignal.timeout(15_000) }),
): Promise<KeyStatus[]> {
  const configured = keys.flatMap((value, index) => {
    const key = value?.trim();
    return key ? [{ key, label: `ScraperAPI-nøkkel ${index + 1}` }] : [];
  });

  return Promise.all(configured.map(async ({ key, label }): Promise<KeyStatus> => {
    try {
      const response = await request(`${ACCOUNT_URL}?api_key=${encodeURIComponent(key)}`);
      if (response.status === 401 || response.status === 403) {
        return { key, label, remaining: 0, status: `virker ikke lenger (HTTP ${response.status})` };
      }
      const account: unknown = response.ok ? await response.json() : undefined;
      const used = isRecord(account) ? Number(account.requestCount) : NaN;
      const limit = isRecord(account) ? Number(account.requestLimit) : NaN;
      if (!Number.isFinite(used) || !Number.isFinite(limit)) {
        return { key, label, remaining: undefined, status: `status ukjent (HTTP ${response.status})` };
      }
      return used >= limit
        ? { key, label, remaining: 0, status: `brukt opp (${used} av ${limit})` }
        : { key, label, remaining: limit - used, status: `${used} av ${limit} brukt` };
    } catch (error) {
      // The request's address holds the key, so only the error's name is logged.
      return { key, label, remaining: undefined, status: `status ukjent (${error instanceof Error ? error.name : "feil"})` };
    }
  }));
}
