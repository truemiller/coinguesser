import { motion } from "framer-motion";
import {
  ArrowRight,
  AudioLines,
  CircleHelp,
  Coins,
  Layers3,
  Orbit,
  Star,
  Zap,
} from "lucide-react";

import { type Mode, MODES, ROUND_COUNT } from "@/hooks/useGameState";

export function WaitingToStart({
  mode,
  onMode,
  onStart,
  onHelp,
  reduced,
}: {
  mode: Mode;
  onMode: (mode: Mode) => void;
  onStart: () => void;
  onHelp: () => void;
  reduced: boolean;
}) {
  return (
    <>
      <section className="hero panel" aria-labelledby="hero-title">
        <div className="hero-copy">
          <p className="eyebrow hero-tag">
            <Zap size={13} fill="currentColor" /> THE CRYPTO LOGO ARCADE
          </p>
          <h1 id="hero-title" tabIndex={-1}>
            Guess <br />
            the <em>crypto.</em>
          </h1>
          <p className="intro">
            From Bitcoin to altcoins, put your crypto knowledge to the test.
            Four choices, {ROUND_COUNT} rounds.
          </p>
          <div className="hero-actions">
            <motion.button
              type="button"
              className="primary"
              whileTap={reduced ? undefined : { scale: 0.96 }}
              onClick={onStart}
            >
              Start game <ArrowRight size={20} aria-hidden="true" />
            </motion.button>
            <button type="button" className="text-button" onClick={onHelp}>
              <CircleHelp size={17} aria-hidden="true" /> How to play
            </button>
          </div>
        </div>
        <div className="coin-art" aria-hidden="true">
          <div className="art-grid" />
          <div className="orbit orbit-outer" />
          <div className="orbit orbit-inner" />
          <span className="orbit-dot dot-top" />
          <span className="orbit-dot dot-bottom" />
          <Star className="art-star star-top" />
          <Star className="art-star star-bottom" />
          <span className="art-plus plus-top">+</span>
          <span className="art-plus plus-bottom">+</span>
          <span className="crypto-chip crypto-chip-bitcoin">
            ₿ <small>BTC</small>
          </span>
          <span className="crypto-chip crypto-chip-ethereum">
            Ξ <small>ETH</small>
          </span>
          <span className="crypto-chip crypto-chip-solana">
            ◎ <small>SOL</small>
          </span>
          <motion.div
            className="coin-stack"
            animate={reduced ? { y: 0 } : { y: [0, -10, 0], rotate: [0, 3, 0] }}
            transition={
              reduced
                ? { duration: 0 }
                : { duration: 5.5, repeat: Infinity, ease: "easeInOut" }
            }
          >
            <div className="minted-coin">
              <div className="coin-face">
                <span>?</span>
              </div>
            </div>
          </motion.div>
        </div>
        <div className="hero-rail">
          <span>
            <Layers3 size={15} aria-hidden="true" /> {ROUND_COUNT} ROUNDS
          </span>
          <span>
            <Zap size={15} aria-hidden="true" /> STREAK BONUSES
          </span>
          <span>
            <AudioLines size={16} aria-hidden="true" /> OPTIONAL SOUND
          </span>
        </div>
      </section>

      <fieldset className="mode-picker">
        <legend className="eyebrow">CHOOSE A MODE</legend>
        <div className="mode-options">
          {(Object.keys(MODES) as Mode[]).map((option) => {
            const Icon = option === "classic" ? Coins : Orbit;
            return (
              <label className="mode-card" key={option}>
                <input
                  type="radio"
                  name="mode"
                  value={option}
                  checked={mode === option}
                  onChange={() => onMode(option)}
                />
                <span className="mode-icon">
                  <Icon size={21} aria-hidden="true" />
                </span>
                <span className="mode-copy">
                  <strong>{MODES[option].title}</strong>
                  <small>{MODES[option].description}</small>
                </span>
                <span className="radio-mark" aria-hidden="true" />
              </label>
            );
          })}
        </div>
      </fieldset>
    </>
  );
}
