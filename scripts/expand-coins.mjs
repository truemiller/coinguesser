import { readFile, writeFile } from "node:fs/promises";

const categories = [
  "stablecoin", "defi", "memes", "layer-1", "layer-2", "gaming",
  "ai-big-data", "decentralized-exchange-dex-token",
];
const urls = [
  ...Array.from({ length: 5 }, (_, index) => `https://coinmarketcap.com/?page=${index + 1}`),
  ...categories.flatMap((slug) =>
    [1, 2].map((page) => `https://coinmarketcap.com/view/${slug}/?page=${page}`),
  ),
];
const path = new URL("../data/coins.ts", import.meta.url);
const source = await readFile(path, "utf8");
const knownIds = new Set(Array.from(source.matchAll(/coins\/128x128\/(\d+)\.png/g), (match) => Number(match[1])));
const knownNames = new Set(Array.from(source.matchAll(/name: "([^"]+)"/g), (match) => match[1].toLowerCase()));
const listings = await Promise.all(urls.map(async (url) => {
  const response = await fetch(url, { signal: AbortSignal.timeout(30_000) });
  if (!response.ok) throw new Error(`${url} returned HTTP ${response.status}`);
  const html = await response.text();
  const payload = html.match(/<script[^>]+id="__NEXT_DATA__"[^>]*>(.*?)<\/script>/s)?.[1];
  if (!payload) throw new Error(`Missing CoinMarketCap data at ${url}`);
  const props = JSON.parse(payload).props;
  const listing = props.dehydratedState.queries
    .map(({ state }) => state.data?.data?.cryptoCurrencyList ?? state.data?.data?.listing?.cryptoCurrencyList)
    .find(Array.isArray);
  if (!listing || (!listing.length && new URL(url).searchParams.get("page") !== "2")) throw new Error(`Missing listing at ${url}`);
  console.log(`${url}: ${listing.length} assets`);
  return listing;
}));
const candidates = [];
for (const coin of listings.flat()) {
  if (!Number.isSafeInteger(coin.id) || coin.id < 1 || typeof coin.name !== "string" ||
      !coin.name.trim() || typeof coin.symbol !== "string" || !coin.symbol.trim()) continue;
  const name = coin.name.trim();
  const symbol = coin.symbol.trim();
  if (knownIds.has(coin.id) || knownNames.has(name.toLowerCase())) continue;
  knownIds.add(coin.id);
  knownNames.add(name.toLowerCase());
  candidates.push({ id: coin.id, name, symbol });
}
if (!candidates.length) {
  console.log("The catalogue already contains all listed coins.");
  process.exit(0);
}
const accepted = [];
let cursor = 0;
let failed = 0;
async function verifyLogos() {
  while (cursor < candidates.length) {
    const coin = candidates[cursor++];
    try {
      const response = await fetch(
        `https://s2.coinmarketcap.com/static/img/coins/128x128/${coin.id}.png`,
        { method: "HEAD", signal: AbortSignal.timeout(10_000) },
      );
      if (response.ok && response.headers.get("content-type")?.startsWith("image/")) {
        accepted.push(coin);
      } else {
        failed++;
      }
    } catch {
      failed++;
    }
  }
}
await Promise.all(Array.from({ length: 16 }, verifyLogos));
if (!accepted.length) throw new Error("No new playable logo URLs were verified");
accepted.sort((a, b) => a.id - b.id);
const entries = accepted.map(({ id, name, symbol }) =>
  `  {\n    name: ${JSON.stringify(name)},\n    logoSrc: "https://s2.coinmarketcap.com/static/img/coins/128x128/${id}.png",\n    symbol: ${JSON.stringify(symbol)},\n  },\n`,
).join("");
if (!source.endsWith("];\n")) throw new Error("Unexpected coin catalogue format");
await writeFile(path, source.slice(0, -3) + entries + "];\n");
console.log(`Added ${accepted.length} verified logos; ${failed} unavailable or unverified.`);
