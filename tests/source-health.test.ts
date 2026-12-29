import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { test } from "node:test";
import { checkScraperApiKeys, createScraperApiRotation } from "../src/backend/scraperapi-status.js";
import { checkSourceHealth, isSourceHealth, type SourceHealth } from "../src/backend/source-health.js";

const NOW = "2026-12-29T12:00:00.000Z";
const previous: SourceHealth = {
  generatedAt: "2026-12-28T12:00:00.000Z",
  sources: {
    Trumf: { usual: 264, lastOk: "2026-12-06" },
    NAF: { usual: 51, lastOk: "2026-12-22" },
    Sparelosen: { usual: 6, lastOk: "2026-12-28" },
  },
};

test("a source far below its usual number is reported every day until it is back", () => {
  const first = checkSourceHealth(previous, [{ label: "Trumf", count: 14 }], NOW);
  assert.deepEqual(first.warnings.map(({ message }) => message), ["Trumf: 14 tilbud, pleier å ha 264, sist i orden 2026-12-06"]);
  // The usual number must not follow the loss, or the warning would last one day.
  assert.deepEqual(first.health.sources.Trumf, previous.sources.Trumf);
  assert.equal(checkSourceHealth(first.health, [{ label: "Trumf", count: 14 }], NOW).warnings.length, 1);

  const back = checkSourceHealth(first.health, [{ label: "Trumf", count: 276 }], NOW);
  assert.deepEqual(back.warnings, []);
  assert.deepEqual(back.health.sources.Trumf, { usual: 276, lastOk: "2026-12-29" });
});

test("ordinary variation gives no warning, and the usual number follows a slow decline", () => {
  const { health, warnings } = checkSourceHealth(previous, [{ label: "Trumf", count: 200 }, { label: "Sparelosen", count: 4 }, { label: "Ny kilde", count: 0 }], NOW);
  assert.deepEqual(warnings, []);
  assert.equal(health.sources.Trumf?.usual, 258);
  assert.deepEqual(health.sources.NAF, previous.sources.NAF, "a source that did not run keeps its number");
});

test("a failed source is reported even while its old offers are still shown, without the request's query", () => {
  const { warnings } = checkSourceHealth(previous, [
    { label: "NAF", count: 51, problem: "HTTP 403 for https://api.example.no/list?api_key=secret&page=1 (blocked)" },
  ], NOW);
  assert.equal(warnings[0]?.message, "NAF: 51 tilbud, pleier å ha 51, sist i orden 2026-12-22, feil: HTTP 403 for https://api.example.no/list (blocked)");
});

test("zero offers is a warning, except for a source that is often empty; parts of one source are added up", () => {
  const small: SourceHealth = { generatedAt: NOW, sources: { Curve: { usual: 1, lastOk: "2026-12-28" }, Supertilbud: { usual: 13, lastOk: "2026-12-13" }, "TF Bank": { usual: 40, lastOk: "2026-12-28" } } };
  const { warnings } = checkSourceHealth(small, [
    { label: "Curve", count: 0 }, { label: "Supertilbud", count: 0, mayBeEmpty: true },
    { label: "TF Bank", count: 20 }, { label: "TF Bank", count: 20 },
  ], NOW);
  assert.deepEqual(warnings.map(({ label }) => label), ["Curve"]);
  assert.ok(isSourceHealth(small));
  assert.ok(!isSourceHealth({ generatedAt: NOW, sources: { Curve: { usual: "1" } } }));
});

test("the last crawl step shows at most ten warnings, names every source and never fails", () => {
  const directory = mkdtempSync(join(tmpdir(), "source-warnings-"));
  try {
    const file = join(directory, "warnings.json");
    const summary = join(directory, "summary.md");
    const run = () => execFileSync(process.execPath, ["scripts/report-source-warnings.mjs", file], { encoding: "utf8", env: { ...process.env, GITHUB_STEP_SUMMARY: summary } });
    assert.match(run(), /ikke ferdig/);
    writeFileSync(file, JSON.stringify(Array.from({ length: 12 }, (_, index) => ({ message: `Kilde ${index}: 0 tilbud, 100 %` }))));
    const lines = run().trim().split("\n");
    assert.equal(lines.length, 10);
    assert.equal(lines[0], "::warning title=Kilde mangler tilbud::Kilde 0: 0 tilbud, 100 %25");
    assert.match(lines[9] ?? "", /Og 3 til: Kilde 9.*Kilde 11/);
    assert.match(readFileSync(summary, "utf8"), /- Kilde 11: 0 tilbud, 100 %/);
  } finally {
    rmSync(directory, { recursive: true, force: true });
  }
});

test("ScraperAPI keys that are used up or cancelled are named by number, never by value", async () => {
  const logged: string[] = [];
  const log = (message: string) => { logged.push(message); };
  const answers: Record<string, () => Response> = {
    "key-a": () => Response.json({ requestCount: 1000, requestLimit: 1000 }),
    "key-b": () => new Response("Unauthorized", { status: 401 }),
    "key-d": () => Response.json({ requestCount: 12, requestLimit: 1000 }),
    "key-e": () => { throw new Error("connect failed for https://api.scraperapi.com/account?api_key=key-e"); },
  };
  const warnings = await checkScraperApiKeys(["key-a", "key-b", undefined, "key-d", "key-e"], { info: log, warn: log, error: log },
    async (url) => answers[new URL(url).searchParams.get("api_key")!]!());
  assert.deepEqual(warnings.map(({ message }) => message), ["ScraperAPI-nøkkel 1: brukt opp (1000 av 1000)", "ScraperAPI-nøkkel 2: virker ikke lenger (HTTP 401)"]);
  assert.deepEqual(logged, ["ScraperAPI-nøkkel 4: 12 av 1000 brukt", "ScraperAPI-nøkkel 5: status ukjent (Error)"]);
});

test("the ScraperAPI rotation starts with the freest key and moves on until none is left", async () => {
  const logged: string[] = [];
  const log = (message: string) => { logged.push(message); };
  const logger = { info: log, warn: log, error: log };
  const used: Record<string, number> = { "key-a": 1002, "key-c": 900, "key-e": 3 };
  const request = async (url: string) => {
    const key = new URL(url).searchParams.get("api_key")!;
    if (key === "key-x") throw new Error("timeout");
    return key in used ? Response.json({ requestCount: used[key], requestLimit: 1000 }) : new Response("", { status: 401 });
  };
  const keyOf = (url: string | undefined) => url && new URL(url).searchParams.get("api_key");
  const page = "https://godpris.no/tilbud?s=popularity&page=2";

  const rotation = await createScraperApiRotation(["key-a", "key-x", "key-c", undefined, " key-e "], logger, request);
  assert.ok(rotation);
  const first = rotation.forward(page);
  assert.equal(new URL(first).searchParams.get("url"), page);
  const order = [keyOf(first)];
  for (let url = rotation.next(first); url !== undefined; url = rotation.next(url)) {
    assert.equal(new URL(url).searchParams.get("url"), page);
    order.push(keyOf(url));
  }
  assert.deepEqual(order, ["key-e", "key-c", "key-x", "key-a"]);
  assert.doesNotMatch(logged.join("\n"), /key-/);

  // Pages queued with a key that has since been refused go straight to the free one.
  const other = await createScraperApiRotation(["key-c", "key-e"], logger, request);
  const queued = other!.forward("https://godpris.no/produkt/1");
  other!.next(other!.forward(page));
  assert.equal(keyOf(other!.next(queued)), "key-c");
  assert.equal(keyOf(other!.forward(page)), "key-c");
  assert.equal(await createScraperApiRotation([undefined, ""], logger, request), undefined);
});
