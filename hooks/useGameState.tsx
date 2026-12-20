"use client";

import { useEffect, useReducer, useState } from "react";

import { type Coin, COINS } from "@/data/coins";

export const ROUND_COUNT = 10;
export const MODES = {
  classic: { title: "Classic", description: "Bitcoin, Ethereum and more" },
  deep: { title: "Deep Cuts", description: "Explore the altcoin universe" },
} as const;
export type Mode = keyof typeof MODES;

const classics = new Set(
  "BTC ETH USDT BNB SOL USDC XRP TON DOGE TRX ADA AVAX SHIB DOT LINK BCH NEAR MATIC LTC UNI DAI ICP XLM ETC ATOM XMR AAVE SUI APT FIL ARB OP ALGO HBAR VET LDO GRT SAND MANA THETA FTM EGLD CRV MKR CHZ EOS XTZ FLOW BAT ZEC DASH COMP CAKE ENJ 1INCH SNX ZIL PEPE RUNE STX IMX SEI BONK".split(
    " ",
  ),
);
const uniqueCoins = [
  ...new Map(COINS.map((coin) => [coin.logoSrc, coin])).values(),
];
const classicCoins = uniqueCoins.filter((coin) => classics.has(coin.symbol));
const deepCoins = uniqueCoins.filter((coin) => !classics.has(coin.symbol));

type Round = { coin: Coin; options: Coin[] };
type Reveal = { choice: Coin | null; points: number };
type Run = {
  mode: Mode;
  rounds: Round[];
  index: number;
  answers: Reveal[];
  score: number;
  streak: number;
  bestStreak: number;
};
type Records = Record<Mode, number>;

type Action =
  | { type: "start"; mode: Mode; rounds: Round[] }
  | { type: "answer"; round: Round; choice: Coin | null }
  | { type: "next"; round: Round }
  | { type: "quit" };

function shuffle<T>(items: readonly T[]) {
  const result = [...items];
  for (let i = result.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [result[i], result[j]] = [result[j], result[i]];
  }
  return result;
}

function makeRounds(mode: Mode) {
  const pool = mode === "classic" ? classicCoins : deepCoins;
  return shuffle(pool)
    .slice(0, ROUND_COUNT)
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
  if (action.type === "start") {
    return {
      mode: action.mode,
      rounds: action.rounds,
      index: 0,
      answers: [],
      score: 0,
      streak: 0,
      bestStreak: 0,
    };
  }
  if (!run || run.rounds[run.index] !== action.round) return run;

  const revealed = run.answers.length > run.index;
  if (action.type === "next") {
    return revealed ? { ...run, index: run.index + 1 } : run;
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
  const round = run?.rounds[run.index];
  const reveal = run?.answers[run.index];
  const finished = !!run && !round;

  useEffect(() => {
    const sync = () => setRecords(readRecords());
    sync();
    window.addEventListener("storage", sync);
    return () => window.removeEventListener("storage", sync);
  }, []);

  const start = (mode: Mode) => {
    setRecordBroken(false);
    dispatch({ type: "start", mode, rounds: makeRounds(mode) });
  };

  const answer = (choice: Coin | null) => {
    if (round) dispatch({ type: "answer", round, choice });
  };

  const next = () => {
    if (!run || !round || !reveal) return;
    if (run.index === run.rounds.length - 1) {
      const saved = readRecords();
      const previousBest = Math.max(records[run.mode], saved[run.mode]);
      if (run.score > previousBest) {
        const updated = { ...saved, ...records, [run.mode]: run.score };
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
    dispatch({ type: "next", round });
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
  };
}
