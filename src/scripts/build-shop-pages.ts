// Writes the shop pages and sitemap.xml under site/ from the daily index.
import { existsSync, mkdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { dirname, resolve } from "node:path";
import type { CashbackIndex } from "../shared/cashback";
import { buildShopFiles, getShopData, isSearchable } from "../site/shop-pages";

const indexPath = resolve("data/cashback-index.json");
if (!existsSync(indexPath)) {
  console.warn(`Shop pages: ${indexPath} is missing; run the crawl first. No pages written.`);
} else {
  const index = JSON.parse(readFileSync(indexPath, "utf8")) as CashbackIndex;
  rmSync(resolve("site/butikk"), { recursive: true, force: true });
  const files = buildShopFiles(index);
  for (const [path, html] of files) {
    const target = resolve("site", path);
    mkdirSync(dirname(target), { recursive: true });
    writeFileSync(target, html);
  }
  const shops = getShopData(index);
  const empty = shops.filter((shop) => shop.benefits.length + shop.codes.length === 0).map((shop) => shop.domain);
  if (empty.length > 0) console.warn(`Shop pages without offers in this index: ${empty.join(", ")}`);
  console.log(`Shop pages: ${shops.length} shops, ${shops.filter(isSearchable).length} of them in sitemap.xml`);
}
