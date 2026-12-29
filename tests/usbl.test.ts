import assert from "node:assert/strict";
import { test } from "node:test";
import { createRequire } from "node:module";
import {
  extractDomainsFromText,
  applyUsblDetail,
  extractUsblReward,
  readUsblBenefitList,
} from "../src/backend/providers/usbl.js";

// cheerio is not a direct dependency; load the copy Crawlee itself parses with.
const crawleeRequire = createRequire(createRequire(import.meta.url).resolve("crawlee"));
const { load } = crawleeRequire("cheerio") as typeof import("cheerio");
const LIST_URL = "https://www.usbl.no/medlemskap/medlemsfordeler";

// Trimmed from usbl.no on 2026-12-29, when the page no longer carried its data as JSON.
test("USBL: benefits are found by their addresses and headings, whatever the class names", () => {
  const $ = load(`<nav><a href="/medlemskap/medlemsfordeler">Medlemsfordeler</a></nav><main>
    <a href="/medlemskap/medlemsfordeler/monter" class="x1"><img alt="Mont&#xE9;r"><h2 class="x2">Mont&#xE9;r</h2><p>5 % bonus på alle handler</p></a>
    <a href="/medlemskap/medlemsfordeler/tusenfryd?ref=1"><img alt="TusenFryd"></a>
    <a href="https://www.usbl.no/medlemskap/medlemsfordeler/tusenfryd"><h3>TusenFryd - Opptil 25 % rabatt</h3><p>Få rabatt på TusenFryd!</p></a>
    <a href="/medlemskap/medlemsfordeler/ragn-sells"><h2>Ragn-Sells - medlemsfordel</h2></a>
    <a href="/medlemskap/slik-far-du-bonus"><h2>Slik får du bonus</h2></a>
    <a href="/medlemskap/medlemsfordeler/bli-medlem"><h2>Bli medlem</h2></a></main>`);
  assert.deepEqual(readUsblBenefitList($, LIST_URL).map(({ slug, name, summary, sourceUrl }) => [slug, name, summary, sourceUrl]), [
    ["monter", "Montér", "5 % bonus på alle handler", `${LIST_URL}/monter`],
    ["tusenfryd", "TusenFryd", "Få rabatt på TusenFryd!", `${LIST_URL}/tusenfryd`],
    ["ragn-sells", "Ragn-Sells", "", `${LIST_URL}/ragn-sells`],
  ]);
  assert.deepEqual(readUsblBenefitList(load("<main><p>Ingen data</p></main>"), LIST_URL), []);
});

function usblDetail(body: string, now: string) {
  const entry = { domains: [] as string[], name: "", reward: "", summary: "", terms: "", title: "" };
  applyUsblDetail(entry, load(`<main><article><p>Bolig</p>${body}
    <h2>Et medlemskap som gir tilbake</h2><p>Som medlem får du:</p><ul><li>90 % rabatt på noe annet</li></ul></article></main>`), new Date(now));
  return entry;
}

test("USBL: a benefit page gives its own terms and rate, not the closing membership text", () => {
  const entry = usblDetail(`<h1>TusenFryd</h1><p>Få rabatt på TusenFryd!</p><dialog><p>50 % rabatt med BankID</p></dialog>
    <h2>Som Usbl-medlem får du:&nbsp;</h2><ul><li>Sesongåpning - 25 % rabatt på billetter</li><li>Høysesong 15 - % rabatt på billetter</li></ul>
    <a href="https://www.tusenfryd.no/billetter">Kjøp billett</a><p><a href="/medlemskap/slik-far-du-bonus">Slik får du bonus</a></p>`, "2026-12-29T12:00:00Z");
  assert.equal(entry.name, "TusenFryd");
  assert.equal(entry.reward, "15-25 %");
  assert.deepEqual(entry.domains, ["tusenfryd.no"]);
  assert.doesNotMatch(entry.terms, /90 %|BankID|^Bolig|Slik får du bonus/m);
  assert.equal(usblDetail("<h1>K&auml;rcher.no</h1><p>F&aring; 10 % p&aring; kvalitetsprodukter</p>", "2026-12-29T12:00:00Z").reward, "10 %");
});

test("USBL: a dated campaign rate counts only until the campaign ends", () => {
  const page = "<h1>Interflora</h1><p>5 % bonus på blomster</p><p>Fra 10.–13. desember får du 10 % bonus på alle bestillinger!</p>";
  assert.equal(usblDetail(page, "2026-12-13T12:00:00Z").reward, "5-10 %");
  assert.equal(usblDetail(page, "2026-12-29T12:00:00Z").reward, "5 %");
  assert.equal(usblDetail(page, "2027-01-20T12:00:00Z").reward, "5 %");
});

test("USBL: rewards keep opptil, savings are not totalsum, monthly savings and waived fees are read correctly", () => {
  assert.equal(extractUsblReward("TusenFryd - Opptil 25 % rabatt\nTa med deg hele familien"), "opptil 25 %");
  // Several stated rates form a range; "opptil 30 %" in the summary is their maximum.
  assert.equal(
    extractUsblReward("Få opptil 30 % rabatt på billetter\n30 % rabatt på billetter i juni og august\n20 % rabatt på billetter i juli"),
    "20-30 %",
  );
  assert.equal(
    extractUsblReward("Som Usbl-medlem kan du spare opptil 1299 kr på 5 matkasser\nSpar opptil 1309,- på dine 5 første matkasser!"),
    "opptil 1 309 kr",
  );
  assert.equal(
    extractUsblReward("1990,- for installasjon av alarm (spar 2990,-)\nSpar 59,- i månedsabonnement (verdi 588,-)"),
    "2 990 kr",
  );
  assert.equal(
    extractUsblReward("Dette får du som Usbl-medlem:\nGratis tinglysningsgebyr, til en verdi av 545 kr\nIngen skjulte gebyrer"),
    "545 kr",
  );
  // An incidental free extra with no stated value is not a reward of its own.
  assert.equal(extractUsblReward("Usbl har inngått en avtale med Telia\nGratis befaring"), "");
});

test("USBL: a domain is not read from the middle of a word with non-ASCII letters", () => {
  assert.deepEqual(extractDomainsFromText("Velg \"Kärcher.no\" og gå til nettbutikken"), []);
  assert.deepEqual(extractDomainsFromText("Handle på jaktogfriluft.no i dag"), ["jaktogfriluft.no"]);
});
