import clsx from "clsx";

import { Game } from "../utils/game";
import { Doneness, getDoneness, Guess } from "../utils/guess";
import { CheckIcon, DownIcon, UpIcon } from "./Icons";
import { TimeRail } from "./TimeRail";

import classes from "./Timer.module.css";

const HINTS: Record<Doneness, string> = {
  RAW: "Still raw. Go longer.",
  UNDERBAKED: "Close! A little longer.",
  PERFECT: "Perfect bake!",
  OVERBAKED: "Close! A little less.",
  BURNT: "Burnt. Go shorter.",
};

const DONENESS_CLASSES: Record<Doneness, string> = {
  RAW: classes.raw,
  UNDERBAKED: classes.underbaked,
  PERFECT: classes.perfect,
  OVERBAKED: classes.overbaked,
  BURNT: classes.burnt,
};

const DONENESS_ICONS: Record<Doneness, React.ReactNode> = {
  RAW: <UpIcon />,
  UNDERBAKED: <UpIcon />,
  PERFECT: <CheckIcon />,
  OVERBAKED: <DownIcon />,
  BURNT: <DownIcon />,
};

interface TimerProps {
  game: Game;
  guesses: Guess[];
  hasSolved: boolean;
  isGameOver: boolean;
  /** The minutes shown while the timer runs up to a guess, otherwise null. */
  bakingMinutes: number | null;
}

export const Timer = ({
  game,
  guesses,
  hasSolved,
  isGameOver,
  bakingMinutes,
}: TimerProps) => {
  const [min, max] = game.solution;
  const bakedGuesses = guesses.filter(
    (guess) => guess.state === "CORRECT" || guess.state === "INCORRECT",
  );
  const lastGuess = bakedGuesses[bakedGuesses.length - 1];
  const typed =
    guesses.find((guess) => guess.state === "ACTIVE" && !isGameOver)?.guess ??
    "";
  const isBaking = bakingMinutes !== null;

  let time = typed || "--";
  let message = "How long does it bake?";

  if (isGameOver) {
    time = min === max ? `${min}` : `${min}–${max}`;
    message = hasSolved
      ? `Perfect bake in ${bakedGuesses.length} ${bakedGuesses.length === 1 ? "try" : "tries"}.`
      : "That was the answer.";
  } else if (isBaking) {
    time = `${bakingMinutes}`;
    message = "Baking…";
  } else if (lastGuess) {
    message = HINTS[getDoneness(lastGuess.guess, game.solution)];
  }

  return (
    <div className={classes.glass}>
      <div className={classes.readout}>
        <div className={clsx(classes.time, time === "--" && classes.idle)}>
          {time}
          <small>{time === "1" ? "min" : "mins"}</small>
        </div>
        <p className={classes.message} aria-live="polite">
          {message}
        </p>
      </div>
      <TimeRail
        solution={game.solution}
        guesses={bakedGuesses.map((guess) => parseInt(guess.guess))}
        aim={typed ? parseInt(typed) : null}
        isGameOver={isGameOver}
      />
      <ol className={classes.tries} aria-label="Guesses">
        {guesses.map((guess, index) => {
          if (guess.state === "ACTIVE" || guess.state === "INACTIVE") {
            return (
              <li
                key={index}
                className={clsx(guess.state === "ACTIVE" && classes.active)}
              >
                <span className="sr-only">Not used yet</span>
              </li>
            );
          }

          const doneness = getDoneness(guess.guess, game.solution);

          return (
            <li key={index} className={DONENESS_CLASSES[doneness]}>
              {guess.guess}
              {DONENESS_ICONS[doneness]}
              <span className="sr-only">minutes. {HINTS[doneness]}</span>
            </li>
          );
        })}
      </ol>
    </div>
  );
};
