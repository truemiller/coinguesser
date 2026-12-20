"use client";

import { motion, MotionConfig, useReducedMotion } from "framer-motion";
import {
  ArrowLeft,
  AudioLines,
  Check,
  CircleHelp,
  Coins,
  Flame,
  RotateCcw,
  Share2,
  Trophy,
  VolumeX,
  X,
} from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { FaFire } from "react-icons/fa";

import { GameSetup } from "@/components/GameSetup";
import { Playing } from "@/components/Playing";
import { ShareResult } from "@/components/ShareResult";
import { WaitingToStart } from "@/components/WaitingToStart";
import { type Coin } from "@/data/coins";
import {
  CATEGORIES,
  isStandardRun,
  type Mode,
  MODES,
  type RunSettings,
  useGame,
} from "@/hooks/useGameState";

const soundKey = "coinguesser:sound";
const autoAdvanceKey = "coinguesser:auto-advance";

export default function Home() {
  const [mode, setMode] = useState<Mode>("classic");
  const [sound, setSound] = useState(false);
  const [autoAdvance, setAutoAdvance] = useState(false);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [dialog, setDialog] = useState<"help" | "quit" | "setup" | "share">(
    "help",
  );
  const audio = useRef<AudioContext | null>(null);
  const modal = useRef<HTMLDialogElement>(null);
  const main = useRef<HTMLElement>(null);
  const hasPlayed = useRef(false);
  const reduced = !!useReducedMotion();
  const {
    run,
    round,
    reveal,
    finished,
    records,
    recordBroken,
    start,
    answer,
    next,
    quit,
    finish,
  } = useGame();
  const stage = finished ? "results" : run ? `round-${run.index}` : "lobby";
  const showScore = run && (!finished || !isStandardRun(run.settings));
  const runLabel = run?.settings.categories.length
    ? CATEGORIES.filter(({ slug }) => run.settings.categories.includes(slug))
        .map(({ name }) => name)
        .join(" · ")
    : MODES[run?.settings.mode ?? mode].title;
  const result = run?.answers.length
    ? {
        correct: run.answers.filter((answer) => answer.points > 0).length,
        played: run.answers.length,
      }
    : null;
  const nextRef = useRef(next);
  nextRef.current = next;

  useEffect(() => {
    if (!autoAdvance || !reveal || dialogOpen) return;
    const timer = window.setTimeout(() => nextRef.current(), 1800);
    return () => window.clearTimeout(timer);
  }, [autoAdvance, reveal, dialogOpen]);

  useEffect(() => {
    try {
      setSound(localStorage.getItem(soundKey) === "on");
      setAutoAdvance(localStorage.getItem(autoAdvanceKey) === "on");
    } catch {
      // Sound remains available for the current visit.
    }
    return () => {
      void audio.current?.close().catch(() => {});
      audio.current = null;
    };
  }, []);

  useEffect(() => {
    if (stage !== "lobby") hasPlayed.current = true;
    if (hasPlayed.current) main.current?.querySelector("h1")?.focus();
  }, [stage]);

  useEffect(() => {
    function handleKey(event: KeyboardEvent) {
      if (
        !run ||
        !round ||
        event.repeat ||
        event.defaultPrevented ||
        modal.current?.open ||
        event.altKey ||
        event.ctrlKey ||
        event.metaKey ||
        event.shiftKey
      )
        return;
      const target = event.target;
      if (
        target instanceof HTMLElement &&
        (target.isContentEditable || target.closest("input, textarea, select"))
      )
        return;
      if (!reveal && /^[1-4]$/.test(event.key)) {
        const button =
          main.current?.querySelectorAll<HTMLButtonElement>(".answer")[
            Number(event.key) - 1
          ];
        if (button?.getAttribute("aria-disabled") === "false") {
          event.preventDefault();
          button.click();
        }
      } else if (
        reveal &&
        (event.key === "Enter" || event.key === "Return") &&
        (!(target instanceof HTMLElement) ||
          !target.closest("a, button:not(.answer)"))
      ) {
        event.preventDefault();
        next();
      }
    }

    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [next, reveal, round, run]);

  function playSound(notes: number[]) {
    try {
      const context = (audio.current ??= new AudioContext());
      void context.resume().catch(() => {});
      notes.forEach((note, i) => {
        const tone = context.createOscillator();
        const gain = context.createGain();
        const time = context.currentTime + i * 0.078;
        tone.frequency.value = note;
        gain.gain.setValueAtTime(0.001, time);
        gain.gain.exponentialRampToValueAtTime(0.075, time + 0.012);
        gain.gain.exponentialRampToValueAtTime(0.001, time + 0.15);
        tone.connect(gain).connect(context.destination);
        tone.start(time);
        tone.stop(time + 0.16);
      });
    } catch {
      // Audio is optional on browsers where Web Audio is unavailable.
    }
  }

  function toggleAutoAdvance() {
    const enabled = !autoAdvance;
    setAutoAdvance(enabled);
    try {
      localStorage.setItem(autoAdvanceKey, enabled ? "on" : "off");
    } catch {
      // The setting remains available for the current visit.
    }
  }

  function toggleSound() {
    const enabled = !sound;
    setSound(enabled);
    if (enabled) playSound([440, 660]);
    try {
      localStorage.setItem(soundKey, enabled ? "on" : "off");
    } catch {}
  }

  function begin(settings: RunSettings) {
    if (sound) playSound([330, 440, 660]);
    start(settings);
  }

  function guess(coin: Coin | null) {
    if (sound && coin)
      playSound(coin === round?.coin ? [520, 660, 780] : [250, 186]);
    answer(coin);
  }

  function showDialog(kind: "help" | "quit" | "setup" | "share") {
    setDialog(kind);
    setDialogOpen(true);
    modal.current?.showModal();
  }

  return (
    <MotionConfig reducedMotion="user">
      <div className="shell">
        <header className="site-header">
          <div className="wordmark">
            <span className="brand-icon">
              <Coins size={22} aria-hidden="true" />
            </span>
            <span>
              Coin<span>Guesser</span>
            </span>
          </div>
          <div className="header-controls">
            <div className="stat-pill">
              <Trophy size={16} aria-hidden="true" />
              <span>{showScore ? "SCORE" : "BEST"}</span>
              <strong aria-live="polite">
                {(showScore
                  ? run.score
                  : records[run?.settings.mode ?? mode]
                ).toLocaleString("en")}
              </strong>
            </div>
            <button
              type="button"
              className="icon-button"
              aria-label="Auto-advance"
              aria-pressed={autoAdvance}
              title={
                autoAdvance ? "Disable auto-advance" : "Enable auto-advance"
              }
              onClick={toggleAutoAdvance}
            >
              <FaFire size={19} aria-hidden="true" />
            </button>
            <button
              type="button"
              className="icon-button"
              aria-label="Sound"
              aria-pressed={sound}
              title={sound ? "Mute sound" : "Enable sound"}
              onClick={toggleSound}
            >
              {sound ? (
                <AudioLines size={19} aria-hidden="true" />
              ) : (
                <VolumeX size={19} aria-hidden="true" />
              )}
            </button>
          </div>
        </header>

        <main ref={main}>
          <motion.div
            key={stage}
            initial={
              reduced || stage === "lobby" ? false : { opacity: 0, y: 12 }
            }
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.26, ease: "easeOut" }}
          >
            {!run && (
              <WaitingToStart
                mode={mode}
                onMode={setMode}
                onStart={() => showDialog("setup")}
                onHelp={() => showDialog("help")}
                reduced={reduced}
              />
            )}
            {run && round && (
              <Playing
                index={run.index}
                roundCount={run.settings.roundCount}
                round={round}
                reveal={reveal}
                streak={run.streak}
                onAnswer={guess}
                onNext={next}
                onQuit={() => showDialog("quit")}
                onShare={result ? () => showDialog("share") : undefined}
                reduced={reduced}
              />
            )}
            {finished && run && (
              <section
                className="results panel"
                aria-labelledby="results-title"
              >
                <motion.div
                  className="results-icon"
                  initial={reduced ? false : { scale: 0.6, rotate: -18 }}
                  animate={{ scale: 1, rotate: 0 }}
                  transition={{ type: "spring", stiffness: 280, damping: 13 }}
                >
                  <Trophy size={30} aria-hidden="true" />
                </motion.div>
                <p className="eyebrow">
                  {run.settings.roundCount === null ? "ENDLESS · " : ""}
                  {runLabel.toUpperCase()} ·{" "}
                  {recordBroken ? "NEW PERSONAL BEST" : "RUN COMPLETE"}
                </p>
                <h1 id="results-title" tabIndex={-1}>
                  {run.score.toLocaleString("en")} <em>pts</em>
                </h1>
                <div className="results-stats">
                  <span>
                    <Check size={17} aria-hidden="true" />{" "}
                    {result?.correct ?? 0}/{run.rounds.length} correct
                  </span>
                  <span>
                    <Flame size={17} aria-hidden="true" /> {run.bestStreak} best
                    streak
                  </span>
                </div>
                <div className="hero-actions results-actions">
                  <button
                    type="button"
                    className="primary"
                    onClick={() => begin(run.settings)}
                  >
                    <RotateCcw size={18} aria-hidden="true" /> Play again
                  </button>
                  <button type="button" className="text-button" onClick={quit}>
                    <ArrowLeft size={17} aria-hidden="true" /> Main menu
                  </button>
                </div>
                {result && (
                  <button
                    type="button"
                    className="text-button result-share"
                    onClick={() => showDialog("share")}
                  >
                    <Share2 size={17} aria-hidden="true" /> Share result
                  </button>
                )}
                <details className="review">
                  <summary>Review answers</summary>
                  <ol>
                    {run.rounds.map(({ coin }, i) => {
                      const result = run.answers[i];
                      return (
                        <li key={i}>
                          <span>
                            <strong>{coin.name}</strong>
                            <small>{coin.symbol}</small>
                          </span>
                          <span className={result.points ? "earned" : ""}>
                            {result.points
                              ? `+${result.points}`
                              : result.choice
                                ? `Guessed ${result.choice.name}`
                                : "Skipped"}
                          </span>
                        </li>
                      );
                    })}
                  </ol>
                </details>
              </section>
            )}
          </motion.div>
        </main>

        <footer className="site-footer">
          <span>
            Coin data from{" "}
            <a href="https://coinmarketcap.com/">CoinMarketCap</a>
          </span>
          <a href="https://github.com/truemiller/coinguesser">GitHub</a>
        </footer>
      </div>

      <dialog
        ref={modal}
        onClose={() => setDialogOpen(false)}
        className={
          dialog === "setup" ? "dialog panel setup-dialog" : "dialog panel"
        }
        aria-labelledby="dialog-title"
      >
        <button
          type="button"
          className="icon-button dialog-close"
          aria-label="Close"
          onClick={() => modal.current?.close()}
        >
          <X size={20} aria-hidden="true" />
        </button>
        {dialog === "share" ? (
          dialogOpen && result && <ShareResult result={result} />
        ) : dialog === "setup" ? (
          <GameSetup
            mode={mode}
            onStart={(settings) => {
              modal.current?.close();
              begin(settings);
            }}
          />
        ) : dialog === "help" ? (
          <>
            <CircleHelp className="dialog-icon" size={28} aria-hidden="true" />
            <h2 id="dialog-title">How to play</h2>
            <ol>
              <li>
                Pick the crypto project that matches each logo. Tap an answer or
                press 1–4.
              </li>
              <li>
                Earn 100 points per correct answer, plus 25 for each previous
                correct answer in your current streak, up to 100 bonus points.
              </li>
              <li>
                Press Enter after a reveal to advance, or enable auto-advance
                with the flame button. Personal bests are saved for standard
                10-round runs in each mode.
              </li>
            </ol>
            <button
              type="button"
              className="primary"
              onClick={() => modal.current?.close()}
            >
              Got it <Check size={18} aria-hidden="true" />
            </button>
          </>
        ) : (
          <>
            <h2 id="dialog-title">End this run?</h2>
            <p>
              {run?.settings.roundCount === null
                ? "End the run and see your results?"
                : "Your current score will be lost."}
            </p>
            <div className="hero-actions">
              <button
                type="button"
                className="primary"
                onClick={() => modal.current?.close()}
              >
                Keep playing
              </button>
              <button
                type="button"
                className="text-button"
                onClick={() => {
                  modal.current?.close();
                  if (run?.settings.roundCount === null) finish();
                  else quit();
                }}
              >
                End run
              </button>
            </div>
          </>
        )}
      </dialog>
    </MotionConfig>
  );
}
