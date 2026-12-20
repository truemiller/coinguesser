"use client";

import { useEffect, useReducer, useState } from "react";

import CATEGORIES from "@/data/categories.json";
import { type Coin, COINS } from "@/data/coins";

export { CATEGORIES };
export const DEFAULT_ROUNDS = 10;
export const MODES = {
  classic: { title: "Classic", description: "Bitcoin, Ethereum and more" },
  deep: { title: "Deep Cuts", description: "Explore the altcoin universe" },
} as const;
export type Mode = keyof typeof MODES;
export type RunSettings = {
  mode: Mode;
  categories: string[];
  roundCount: number | null;
};

export function isStandardRun({ categories, roundCount }: RunSettings) {
  return categories.length === 0 && roundCount === DEFAULT_ROUNDS;
}

const classicIds = new Set([
  1, 1027, 825, 1839, 5426, 3408, 52, 11419, 74, 1958, 2010, 5805, 5994, 1831,
  1975, 4943, 2, 3890, 6535, 7083, 8916, 24478, 21794, 328, 512, 1321, 20947,
  4847, 2280, 4642, 3077, 11841, 7278, 3794, 1518, 10603, 11840, 6719, 4157,
  23095, 2416, 3513, 4030, 8000, 23149, 4558, 1765, 6892, 1437, 2011, 6210,
  1966, 4066, 2586, 7186, 6538, 5692, 8104, 131, 2469, 1697, 2130,
]);
const uniqueCoins = [
  ...new Map(COINS.map((coin) => [coin.logoSrc, coin])).values(),
];
const classicCoins = uniqueCoins.filter((coin) =>
  classicIds.has(Number(coin.logoSrc.split("/").at(-1)?.replace(".png", ""))),
);
const deepCoins = uniqueCoins.filter(
  (coin) =>
    !classicIds.has(
      Number(coin.logoSrc.split("/").at(-1)?.replace(".png", "")),
    ),
);

const coinsById = new Map(
  uniqueCoins.map((coin) => [
    Number(coin.logoSrc.split("/").at(-1)?.replace(".png", "")),
    coin,
  ]),
);

export function getCoinPool(mode: Mode, categories: readonly string[]) {
  const ids = new Set(
    CATEGORIES.filter(({ slug }) => categories.includes(slug)).flatMap(
      ({ ids }) => ids,
    ),
  );
  const pool = categories.length
    ? [...ids].flatMap((id) => {
        const coin = coinsById.get(id);
        return coin ? [coin] : [];
      })
    : mode === "classic"
      ? classicCoins
      : deepCoins;
  return [
    ...new Map(pool.map((coin) => [coin.name.toLowerCase(), coin])).values(),
  ];
}

type Round = { coin: Coin; options: Coin[] };
type Reveal = { choice: Coin | null; points: number };
type Run = {
  settings: RunSettings;
  rounds: Round[];
  index: number;
  answers: Reveal[];
  score: number;
  streak: number;
  bestStreak: number;
  finished: boolean;
};
type Records = Record<Mode, number>;

type Action =
  | { type: "start"; settings: RunSettings; rounds: Round[] }
  | { type: "answer"; round: Round; choice: Coin | null }
  | { type: "next"; round: Round; moreRounds?: Round[] }
  | { type: "finish" }
  | { type: "quit" };

function shuffle<T>(items: readonly T[]) {
  const result = [...items];
  for (let i = result.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [result[i], result[j]] = [result[j], result[i]];
  }
  return result;
}

function makeRounds(pool: Coin[], roundCount: number) {
  return shuffle(pool)
    .slice(0, roundCount)
    .map((coin) => {
      const names = new Set([coin.name.toLowerCase()]);
      const distractors = shuffle(pool)
        .filter((option) => {
          const name = option.name.toLowerCase();
          if (names.has(name)) return false;
          names.add(name);
          return true;
        })
        .slice(0, 3);
      return { coin, options: shuffle([coin, ...distractors]) };
    });
}

function updateRun(run: Run | null, action: Action): Run | null {
  if (action.type === "quit") return null;
  if (action.type === "finish") {
    if (!run || run.settings.roundCount !== null || run.finished) return run;
    return {
      ...run,
      rounds: run.rounds.slice(0, run.answers.length),
      finished: true,
    };
  }
  if (action.type === "start") {
    return {
      settings: action.settings,
      rounds: action.rounds,
      index: 0,
      answers: [],
      score: 0,
      streak: 0,
      bestStreak: 0,
      finished: false,
    };
  }
  if (!run || run.finished || run.rounds[run.index] !== action.round)
    return run;

  const revealed = run.answers.length > run.index;
  if (action.type === "next") {
    return revealed
      ? {
          ...run,
          index: run.index + 1,
          rounds: action.moreRounds
            ? [...run.rounds, ...action.moreRounds]
            : run.rounds,
        }
      : run;
  }
  if (revealed) return run;

  const correct = action.choice === action.round.coin;
  const streak = correct ? run.streak + 1 : 0;
  const points = correct ? 100 + Math.min(run.streak, 4) * 25 : 0;
  return {
    ...run,
    score: run.score + points,
    streak,
    bestStreak: Math.max(streak, run.bestStreak),
    answers: [...run.answers, { choice: action.choice, points }],
  };
}

const recordKey = "coinguesser:records";
const emptyRecords: Records = { classic: 0, deep: 0 };

function readRecords(): Records {
  try {
    const saved = JSON.parse(localStorage.getItem(recordKey) ?? "null");
    const score = (value: unknown) =>
      typeof value === "number" && Number.isSafeInteger(value) && value > 0
        ? value
        : 0;
    return { classic: score(saved?.classic), deep: score(saved?.deep) };
  } catch {
    return emptyRecords;
  }
}

export function useGame() {
  const [run, dispatch] = useReducer(updateRun, null);
  const [records, setRecords] = useState(emptyRecords);
  const [recordBroken, setRecordBroken] = useState(false);
  const round = run?.finished ? undefined : run?.rounds[run.index];
  const reveal = run?.finished ? undefined : run?.answers[run.index];
  const finished = !!run && (run.finished || !round);

  useEffect(() => {
    const sync = () => setRecords(readRecords());
    sync();
    window.addEventListener("storage", sync);
    return () => window.removeEventListener("storage", sync);
  }, []);

  const start = (settings: RunSettings) => {
    const pool = getCoinPool(settings.mode, settings.categories);
    const { roundCount } = settings;
    if (
      pool.length < 4 ||
      (roundCount !== null &&
        (!Number.isInteger(roundCount) ||
          roundCount < 1 ||
          roundCount > pool.length))
    )
      return;
    setRecordBroken(false);
    dispatch({
      type: "start",
      settings,
      rounds: makeRounds(pool, roundCount ?? pool.length),
    });
  };

  const answer = (choice: Coin | null) => {
    if (round) dispatch({ type: "answer", round, choice });
  };

  const next = () => {
    if (!run || !round || !reveal) return;
    if (run.index === run.rounds.length - 1 && isStandardRun(run.settings)) {
      const saved = readRecords();
      const previousBest = Math.max(
        records[run.settings.mode],
        saved[run.settings.mode],
      );
      if (run.score > previousBest) {
        const updated = {
          ...saved,
          ...records,
          [run.settings.mode]: run.score,
        };
        const merged = {
          classic: Math.max(saved.classic, updated.classic),
          deep: Math.max(saved.deep, updated.deep),
        };
        setRecordBroken(true);
        setRecords(merged);
        try {
          localStorage.setItem(recordKey, JSON.stringify(merged));
        } catch {
          // Keep the record in memory when storage is unavailable.
        }
      }
    }
    let moreRounds: Round[] | undefined;
    if (
      run.settings.roundCount === null &&
      run.index === run.rounds.length - 1
    ) {
      const pool = getCoinPool(run.settings.mode, run.settings.categories);
      moreRounds = makeRounds(pool, pool.length);
      if (moreRounds[0].coin === round.coin) {
        [moreRounds[0], moreRounds[1]] = [moreRounds[1], moreRounds[0]];
      }
    }
    dispatch({ type: "next", round, moreRounds });
  };

  return {
    run,
    round,
    reveal,
    finished,
    records,
    recordBroken,
    start,
    answer,
    next,
    quit: () => dispatch({ type: "quit" }),
    finish: () => dispatch({ type: "finish" }),
  };
}
