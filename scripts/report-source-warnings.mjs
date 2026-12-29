// Last step of the Daily crawl: shows the sources that lost offers as warnings on the
// run's page. It never fails the run, so the sources that work are still published.
import { appendFileSync, existsSync, readFileSync } from "node:fs";

const file = process.argv[2] ?? "data/source-warnings.json";
// GitHub shows at most ten warnings from one step.
const MAX_ANNOTATIONS = 10;

if (!existsSync(file)) {
  console.log("Ingen oversikt over kildene: hentingen ble ikke ferdig.");
} else {
  const warnings = JSON.parse(readFileSync(file, "utf8"));
  const escape = (text) => text.replace(/%/g, "%25").replace(/\r/g, "%0D").replace(/\n/g, "%0A");
  const annotate = (text) => console.log(`::warning title=Kilde mangler tilbud::${escape(text)}`);

  if (warnings.length === 0) console.log("Alle kildene er i orden.");
  const shown = warnings.length > MAX_ANNOTATIONS ? MAX_ANNOTATIONS - 1 : warnings.length;
  for (const warning of warnings.slice(0, shown)) annotate(warning.message);
  if (warnings.length > shown) annotate(`Og ${warnings.length - shown} til: ${warnings.slice(shown).map((warning) => warning.message).join(" | ")}`);

  if (process.env.GITHUB_STEP_SUMMARY) {
    appendFileSync(process.env.GITHUB_STEP_SUMMARY, warnings.length === 0
      ? "## Kilder\n\nAlle kildene er i orden.\n"
      : `## Kilder som mangler tilbud\n\n${warnings.map((warning) => `- ${warning.message.replace(/[<>|]/g, " ")}`).join("\n")}\n`);
  }
}
