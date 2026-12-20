
# CoinGuesser

A browser arcade game about recognising crypto logos. Pick from four answers in each of ten rounds, then review your guesses and try to beat your best score.

- **Classic** uses familiar projects. **Deep Cuts** pulls from the rest of the catalogue.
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
