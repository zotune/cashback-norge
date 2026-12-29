// Godpris, Klarna, Elkjøp and FinnKupongkoder can only be read through ScraperAPI from
// GitHub Actions. When a key is used up or cancelled they lose their offers one by one,
// so the crawl asks ScraperAPI's own account endpoint and says which key it is.
import { isRecord } from "../shared/cashback.js";
import type { Logger } from "./logger.js";
import type { SourceWarning } from "./source-health.js";

const ACCOUNT_URL = "https://api.scraperapi.com/account";

export async function checkScraperApiKeys(
  keys: Array<string | undefined>,
  logger: Logger,
  request: (url: string) => Promise<Response> = (url) => fetch(url, { signal: AbortSignal.timeout(15_000) }),
): Promise<SourceWarning[]> {
  const warnings: SourceWarning[] = [];

  for (const [index, key] of keys.entries()) {
    if (!key?.trim()) continue;
    const label = `ScraperAPI-nøkkel ${index + 1}`;
    const warn = (message: string): void => { warnings.push({ label, count: 0, usual: 0, message: `${label}: ${message}` }); };

    try {
      const response = await request(`${ACCOUNT_URL}?api_key=${encodeURIComponent(key.trim())}`);
      if (response.status === 401 || response.status === 403) {
        warn(`virker ikke lenger (HTTP ${response.status})`);
        continue;
      }
      const account: unknown = response.ok ? await response.json() : undefined;
      const used = isRecord(account) ? Number(account.requestCount) : NaN;
      const limit = isRecord(account) ? Number(account.requestLimit) : NaN;
      if (!Number.isFinite(used) || !Number.isFinite(limit)) {
        logger.warn(`${label}: status ukjent (HTTP ${response.status})`);
      } else if (used >= limit) {
        warn(`brukt opp (${used} av ${limit})`);
      } else {
        logger.info(`${label}: ${used} av ${limit} brukt`);
      }
    } catch (error) {
      // The request's address holds the key, so only the error's name is logged.
      logger.warn(`${label}: status ukjent (${error instanceof Error ? error.name : "feil"})`);
    }
  }

  return warnings;
}
