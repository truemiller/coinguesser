import { motion } from "framer-motion";
import {
  ArrowRight,
  Check,
  CircleHelp,
  Flag,
  Flame,
  Keyboard,
  Share2,
  X,
  Zap,
} from "lucide-react";
import Image from "next/image";
import { useEffect, useState } from "react";

import { type Coin } from "@/data/coins";

type Round = { coin: Coin; options: Coin[] };
type Reveal = { choice: Coin | null; points: number };

export function Playing({
  index,
  roundCount,
  round,
  reveal,
  streak,
  onAnswer,
  onNext,
  onQuit,
  onShare,
  reduced,
}: {
  index: number;
  roundCount: number | null;
  round: Round;
  reveal?: Reveal;
  streak: number;
  onAnswer: (coin: Coin | null) => void;
  onNext: () => void;
  onQuit: () => void;
  onShare?: () => void;
  reduced: boolean;
}) {
  const [image, setImage] = useState<"loading" | "ready" | "failed">("loading");
  useEffect(() => {
    if (image !== "loading") return;
    const timeout = window.setTimeout(() => setImage("failed"), 10_000);
    return () => window.clearTimeout(timeout);
  }, [image]);

  const correct = !!reveal?.points;
  const skipped = reveal?.choice === null;

  return (
    <section className="play panel" aria-labelledby="round-title">
      <div className="round-track">
        <span className="eyebrow">
          ROUND <b>{String(index + 1).padStart(2, "0")}</b>{" "}
          {roundCount === null ? "· ENDLESS" : `/ ${roundCount}`}
        </span>
        {roundCount === null ? null : roundCount > 20 ? (
          <progress
            className="round-meter"
            value={index + Number(!!reveal)}
            max={roundCount}
            aria-label="Rounds answered"
          />
        ) : (
          <ol
            className="progress"
            aria-label={`${index + Number(!!reveal)} of ${roundCount} answered`}
          >
            {Array.from({ length: roundCount }, (_, step) => (
              <li
                key={step}
                aria-hidden="true"
                className={
                  step < index || (step === index && reveal)
                    ? "done"
                    : step === index
                      ? "current"
                      : ""
                }
              />
            ))}
          </ol>
        )}
        <span className="streak">
          <Flame size={17} aria-hidden="true" /> {streak} streak
        </span>
      </div>
      <div className="question">
        <div className="question-grid" aria-hidden="true" />
        <h1 id="round-title" tabIndex={-1}>
          Which crypto is this?
        </h1>
        <motion.div
          className="logo-medallion"
          animate={
            !reduced && reveal
              ? correct
                ? { scale: [1, 1.14, 0.98, 1], rotate: [0, -5, 3, 0] }
                : { x: [0, -7, 7, -4, 0] }
              : undefined
          }
          transition={{ duration: 0.42 }}
        >
          {image !== "ready" && <CircleHelp size={52} aria-hidden="true" />}
          {image !== "failed" && (
            <Image
              src={round.coin.logoSrc}
              alt={reveal ? `${round.coin.name} logo` : "Mystery coin logo"}
              width={108}
              height={108}
              unoptimized
              referrerPolicy="no-referrer"
              onLoad={() => setImage("ready")}
              onError={() => setImage("failed")}
              className={image === "ready" ? "coin-logo" : "coin-logo loading"}
            />
          )}
        </motion.div>
        {correct && !reduced && (
          <div className="burst" aria-hidden="true">
            {Array.from({ length: 12 }, (_, i) => (
              <motion.i
                key={i}
                style={{
                  background: ["var(--lime)", "var(--peach)", "#9f8bfa"][i % 3],
                }}
                initial={{ opacity: 1, x: 0, y: 0, scale: 0.7 }}
                animate={{
                  opacity: 0,
                  x: Math.cos((i * Math.PI) / 6) * 106,
                  y: Math.sin((i * Math.PI) / 6) * 88,
                  scale: 1.2,
                  rotate: 140,
                }}
                transition={{ duration: 0.65, ease: "easeOut" }}
              />
            ))}
          </div>
        )}
      </div>
      <div className="answers" aria-label="Answer choices">
        {round.options.map((option, i) => {
          const state =
            reveal &&
            (option === round.coin
              ? "right"
              : option === reveal.choice
                ? "wrong"
                : "muted");
          return (
            <motion.button
              type="button"
              key={option.logoSrc}
              className={`answer ${state || ""}`}
              aria-disabled={!!reveal || image !== "ready"}
              onClick={() => {
                if (!reveal && image === "ready") onAnswer(option);
              }}
              whileTap={
                !reduced && !reveal && image === "ready"
                  ? { scale: 0.97 }
                  : undefined
              }
            >
              <kbd aria-hidden="true">{i + 1}</kbd>
              <span>{option.name}</span>
              {state === "right" && (
                <Check size={19} aria-label="Correct answer" />
              )}
              {state === "wrong" && (
                <X size={19} aria-label="Incorrect guess" />
              )}
            </motion.button>
          );
        })}
      </div>
      <div className="round-footer">
        <div className="round-message" role="status" aria-atomic="true">
          {reveal ? (
            <motion.div
              className={correct ? "feedback correct" : "feedback"}
              initial={reduced ? false : { opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
            >
              {correct ? (
                <Zap size={19} aria-hidden="true" />
              ) : (
                <CircleHelp size={19} aria-hidden="true" />
              )}
              <div>
                <strong>
                  {correct
                    ? `Nice! +${reveal.points} pts`
                    : skipped
                      ? "Round skipped"
                      : "Missed it!"}
                </strong>
                <span>
                  {round.coin.name} ({round.coin.symbol})
                </span>
              </div>
            </motion.div>
          ) : image === "failed" ? (
            "This logo couldn't load."
          ) : image === "loading" ? (
            "Loading logo…"
          ) : (
            <span className="shortcut">
              <Keyboard size={17} aria-hidden="true" /> Press 1–4 to guess
            </span>
          )}
        </div>
        {onShare && (
          <button type="button" className="text-button" onClick={onShare}>
            <Share2 size={17} aria-hidden="true" /> Share result
          </button>
        )}
        {roundCount === null && (reveal || image === "failed") && (
          <button type="button" className="text-button quit" onClick={onQuit}>
            <Flag size={16} aria-hidden="true" /> End run
          </button>
        )}
        {reveal ? (
          <button type="button" className="primary next" onClick={onNext}>
            {roundCount !== null && index === roundCount - 1
              ? "See results"
              : "Next coin"}{" "}
            <ArrowRight size={19} aria-hidden="true" />
          </button>
        ) : image === "failed" ? (
          <button
            type="button"
            className="primary next"
            onClick={() => onAnswer(null)}
          >
            Skip logo <ArrowRight size={19} aria-hidden="true" />
          </button>
        ) : (
          <button type="button" className="text-button quit" onClick={onQuit}>
            <Flag size={16} aria-hidden="true" /> End run
          </button>
        )}
      </div>
    </section>
  );
}
