// A green Daily crawl does not show that a source has disappeared: Trumf Netthandel's
// 250 shops were gone for three weeks. This compares every source with what it usually
// gives and lists the ones that are missing, failing or far below normal.
import type { Logger } from "./logger.js";

export type SourceResult = {
  label: string;
  /** Offers used in this run, reused ones included. */
  count: number;
  /** The source gives offers only now and then, so none is normal. */
  mayBeEmpty?: boolean;
  /** Why the source could not be read in this run. */
  problem?: string;
};

export type SourceHealth = {
  generatedAt: string;
  /** What each source usually gives, and the last day it was in order. */
  sources: Record<string, { usual: number; lastOk: string }>;
};

export type SourceWarning = { label: string; count: number; usual: number; message: string };

const NORMAL_SHARE = 0.6;
/** Lets the usual number follow a lasting, slow decline without a warning. */
const DAILY_DECAY = 0.98;

export function checkSourceHealth(
  previous: SourceHealth | undefined,
  results: SourceResult[],
  generatedAt: string,
): { health: SourceHealth; warnings: SourceWarning[] } {
  const sources: SourceHealth["sources"] = { ...previous?.sources };
  const warnings: SourceWarning[] = [];

  for (const result of sumByLabel(results)) {
    const known = sources[result.label];
    const usual = known?.usual ?? 0;
    const tooFew = result.count === 0
      ? usual > 0 && result.mayBeEmpty !== true
      : result.mayBeEmpty !== true && usual - result.count >= 3 && result.count < usual * NORMAL_SHARE;

    if (result.problem === undefined && !tooFew) {
      sources[result.label] = {
        usual: Math.max(result.count, Math.floor(usual * DAILY_DECAY)),
        lastOk: generatedAt.slice(0, 10),
      };
      continue;
    }

    const parts = [`${result.label}: ${result.count} tilbud`];
    if (usual > 0) parts.push(`pleier å ha ${usual}`);
    if (known !== undefined) parts.push(`sist i orden ${known.lastOk}`);
    if (result.problem !== undefined) parts.push(`feil: ${withoutUrlSecrets(result.problem)}`);
    warnings.push({ label: result.label, count: result.count, usual, message: parts.join(", ") });
  }

  warnings.sort((a, b) => (b.usual - b.count) - (a.usual - a.count) || a.label.localeCompare(b.label, "nb"));
  return {
    health: {
      generatedAt,
      sources: Object.fromEntries(Object.entries(sources).sort(([a], [b]) => a.localeCompare(b, "nb"))),
    },
    warnings,
  };
}

export function logSourceWarnings(warnings: SourceWarning[], logger: Logger): void {
  if (warnings.length === 0) {
    logger.info("Kilder: alle er i orden");
    return;
  }
  logger.warn(`Kilder som mangler tilbud: ${warnings.length}`);
  for (const warning of warnings) logger.warn(`  ${warning.message}`);
}

export function isSourceHealth(value: unknown): value is SourceHealth {
  if (typeof value !== "object" || value === null) return false;
  const { generatedAt, sources } = value as Record<string, unknown>;
  return typeof generatedAt === "string" && typeof sources === "object" && sources !== null &&
    Object.values(sources).every((source: unknown) => {
      if (typeof source !== "object" || source === null) return false;
      const { usual, lastOk } = source as Record<string, unknown>;
      return typeof usual === "number" && Number.isFinite(usual) && typeof lastOk === "string";
    });
}

function sumByLabel(results: SourceResult[]): SourceResult[] {
  const byLabel = new Map<string, SourceResult>();
  for (const result of results) {
    const known = byLabel.get(result.label);
    const problem = known?.problem ?? result.problem;
    byLabel.set(result.label, {
      label: result.label,
      count: (known?.count ?? 0) + result.count,
      ...(result.mayBeEmpty === true ? { mayBeEmpty: true } : {}),
      ...(problem === undefined ? {} : { problem }),
    });
  }
  return [...byLabel.values()];
}

/** Request addresses can carry API keys in their query. */
function withoutUrlSecrets(message: string): string {
  const text = message.replace(/(https?:\/\/[^\s?)]+)\?[^\s)]*/g, "$1").replace(/\s+/g, " ").trim();
  return text.length > 300 ? `${text.slice(0, 297)}...` : text;
}
