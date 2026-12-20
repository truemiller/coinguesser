import { ArrowRight } from "lucide-react";
import { useState } from "react";

import {
  CATEGORIES,
  DEFAULT_ROUNDS,
  getCoinPool,
  type Mode,
  MODES,
  type RunSettings,
} from "@/hooks/useGameState";

export function GameSetup({
  mode,
  onStart,
}: {
  mode: Mode;
  onStart: (settings: RunSettings) => void;
}) {
  const [categories, setCategories] = useState<string[]>([]);
  const [endless, setEndless] = useState(false);
  const [rounds, setRounds] = useState(String(DEFAULT_ROUNDS));
  const available = getCoinPool(mode, categories).length;
  const count = Number(rounds);
  const valid =
    available >= 4 &&
    (endless || (Number.isInteger(count) && count > 0 && count <= available));

  function toggleCategory(slug: string) {
    const selected = categories.includes(slug)
      ? categories.filter((category) => category !== slug)
      : [...categories, slug];
    setCategories(selected);
    const maximum = getCoinPool(mode, selected).length;
    if (count > maximum) setRounds(String(maximum));
  }

  return (
    <form
      className="game-setup"
      onSubmit={(event) => {
        event.preventDefault();
        if (valid)
          onStart({ mode, categories, roundCount: endless ? null : count });
      }}
    >
      <h2 id="dialog-title">Set up your run</h2>
      <label className="category-option endless-option">
        <input
          type="checkbox"
          checked={endless}
          onChange={(event) => setEndless(event.target.checked)}
        />
        <span>
          <strong>Endless mode</strong>
          <small>Keep guessing until you end the run.</small>
        </span>
      </label>
      {!endless && (
        <div className="setup-rounds">
          <label htmlFor="setup-round-count">How many rounds?</label>
          <input
            id="setup-round-count"
            type="number"
            inputMode="numeric"
            min={1}
            max={available}
            required
            value={rounds}
            aria-describedby="setup-round-limit"
            onChange={(event) => setRounds(event.target.value)}
          />
          <small id="setup-round-limit" aria-live="polite">
            Choose 1 to {available} rounds.
          </small>
        </div>
      )}
      <fieldset
        className="setup-categories"
        aria-describedby="setup-category-help"
      >
        <legend>Logo categories</legend>
        <p id="setup-category-help">
          Pick any CoinMarketCap categories, or leave them unchecked for{" "}
          {MODES[mode].title}.
        </p>
        <div className="category-options">
          {CATEGORIES.map(({ slug, name }) => (
            <label className="category-option" key={slug}>
              <input
                type="checkbox"
                checked={categories.includes(slug)}
                onChange={() => toggleCategory(slug)}
              />
              {name}
            </label>
          ))}
        </div>
      </fieldset>
      <button type="submit" className="primary" disabled={!valid}>
        Play <ArrowRight size={19} aria-hidden="true" />
      </button>
    </form>
  );
}
