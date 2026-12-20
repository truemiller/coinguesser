import { readFile, writeFile } from "node:fs/promises";

const slugs = [
  "stablecoin",
  "defi",
  "memes",
  "layer-1",
  "layer-2",
  "gaming",
  "ai-big-data",
  "decentralized-exchange-dex-token",
];
const source = await readFile(new URL("../data/coins.ts", import.meta.url), "utf8");
const existingIds = new Set(
  Array.from(source.matchAll(/coins\/128x128\/(\d+)\.png/g), (match) => Number(match[1])),
);

const categories = await Promise.all(
  slugs.map(async (slug) => {
    const pages = await Promise.all([1, 2].map(async (page) => {
      const url = `https://coinmarketcap.com/view/${slug}/?page=${page}`;
      const response = await fetch(url, { signal: AbortSignal.timeout(30_000) });
      if (!response.ok) throw new Error(`${url} returned HTTP ${response.status}`);
      const html = await response.text();
      const payload = html.match(/<script[^>]+id="__NEXT_DATA__"[^>]*>(.*?)<\/script>/s)?.[1];
      if (!payload) throw new Error(`Missing category data at ${url}`);
      const { props } = JSON.parse(payload);
      const { tagName, tagSlug, initialPage } = props.pageProps;
      const listing = props.dehydratedState.queries
        .map(({ state }) => state.data?.data?.cryptoCurrencyList)
        .find(Array.isArray);
      if (tagSlug !== slug || !tagName || Number(initialPage) !== page || !listing || (page === 1 && !listing.length)) {
        throw new Error(`Unexpected category listing at ${url}`);
      }
      return { name: tagName, listing };
    }));
    if (pages[0].name !== pages[1].name) throw new Error(`Category name mismatch for ${slug}`);
    const ids = [...new Set(pages.flatMap(({ listing }) => listing.map(({ id }) => id)).filter((id) => existingIds.has(id)))];
    if (ids.length < 4) throw new Error(`Only ${ids.length} playable logos for ${pages[0].name}`);
    console.log(`${pages[0].name}: ${ids.length} playable logos`);
    return { slug, name: pages[0].name, ids };
  }),
);

await writeFile(
  new URL("../data/categories.json", import.meta.url),
  JSON.stringify(categories, null, 2) + "\n",
);
