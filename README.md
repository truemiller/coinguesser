
# CoinGuesser

A browser arcade game about recognising crypto logos. Pick from four answers in each round, then review your guesses and try to beat your best score.

- **Classic** uses familiar projects. **Deep Cuts** pulls from the rest of the catalogue.
- Choose your round count and optionally combine CoinMarketCap categories. Both the logos and the answer choices come from the selected categories.
- Endless mode cycles through your selected logos until you end the run, then shows your results. Personal bests apply to standard 10-round runs in each mode.
- A correct answer earns 100 points, plus 25 for each previous consecutive correct guess, up to 100 bonus points.
- Click or tap to play, or press **1-4** to guess and **Enter** after the reveal to continue. The sound toggle and per-mode high scores are saved in your browser.
- If a remote logo is unavailable, skip that round and keep playing.

## Development

```sh
pnpm install
pnpm dev
```

Use `pnpm lint` for lint checks and `pnpm build` before `pnpm start` to serve a production build.

Built with Next.js, TypeScript and Framer Motion. Coin logos and catalogue data are sourced from [CoinMarketCap](https://coinmarketcap.com).

Expand the logo catalogue with `node scripts/expand-coins.mjs`, then run `node scripts/refresh-categories.mjs` to refresh category membership from CoinMarketCap. The first script checks each new logo URL, and both scripts preserve the existing catalogue.
