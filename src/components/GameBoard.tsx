import { useEffect, useState } from "react";
import { Game } from "../utils/game";
import { Guess } from "../utils/guess";
import { GameDisplay } from "./GameDisplay";
import { NumPad } from "./NumPad";

import classes from "./GameBoard.module.css";
import { Progress } from "../utils/user";

const MAX_INPUT_LENGTH = 3;

interface GameBoardProps {
  activeGame: Game;
  /** Shown above the bake's name, e.g. today's date. */
  label: string;
  save: Progress;
  updateSave: (partialSave: Partial<Progress>) => void;
  onGameOver?: (hasWon: boolean) => void;
  disableKeyboard?: boolean;
  /** Actions shown once the game is over. */
  children?: React.ReactNode;
}

export const GameBoard = ({
  activeGame,
  label,
  save,
  updateSave,
  disableKeyboard,
  onGameOver,
  children,
}: GameBoardProps) => {
  const [enableKeyboard, setEnableKeyboard] = useState(true);

  const activeGuess = save.guesses.find((guess) => guess.state === "ACTIVE");

  const hasSolved = save.guesses.some((guess) => guess.state === "CORRECT");
  const hasFailed = save.guesses.every((guess) => guess.state === "INCORRECT");

  const isGameOver = hasSolved || hasFailed;

  useEffect(() => {
    if (!save.done && (hasSolved || hasFailed)) {
      updateSave({ done: true });
      onGameOver?.(hasSolved);
    }
  }, [hasSolved, hasFailed, save.done, onGameOver, updateSave]);

  const getIsCorrectGuess = (guess: Guess): boolean => {
    let guessInt = 0;
    const [min, max] = activeGame.solution;

    try {
      guessInt = parseInt(guess.guess);
    } catch (error) {
      console.error(error);
    }

    return guessInt >= min && guessInt <= max;
  };

  const handleChange = (newValue: string) => {
    const newGuesses = save.guesses.map((guess) => {
      if (guess.state === "ACTIVE") {
        return {
          ...guess,
          guess: newValue.slice(0, MAX_INPUT_LENGTH),
        };
      }

      return guess;
    });

    updateSave({ guesses: newGuesses });
  };

  const onSubmit = () => {
    // Copy each guess so the current save in React state is never mutated.
    const newGuesses = save.guesses.map((guess) => ({ ...guess }));
    const activeIndex = newGuesses.findIndex(
      (guess) => guess.state === "ACTIVE",
    );

    if (activeIndex > -1) {
      const isCorrectGuess = getIsCorrectGuess(newGuesses[activeIndex]);
      newGuesses[activeIndex].state = isCorrectGuess ? "CORRECT" : "INCORRECT";

      if (!isCorrectGuess && newGuesses[activeIndex + 1]) {
        newGuesses[activeIndex + 1].state = "ACTIVE";
      }
    }

    updateSave({ guesses: newGuesses });
  };

  return (
    <>
      <GameDisplay
        game={activeGame}
        label={label}
        guesses={save.guesses}
        hasSolved={hasSolved}
        hasFailed={hasFailed}
      />
      {activeGuess ? (
        <div className={classes.actionsWrapper}>
          <div className={classes.numPadWrapper}>
            <NumPad
              onChange={handleChange}
              onSubmit={() => {
                if (activeGuess?.guess) {
                  onSubmit();
                }
              }}
              value={activeGuess.guess}
              enableKeyboard={enableKeyboard && !disableKeyboard}
            />
            <input
              aria-label="Set bake time"
              type="number"
              className="sr-only"
              value={activeGuess.guess}
              tabIndex={-1}
              onChange={(e) => {
                handleChange(e.target.value);
              }}
              maxLength={MAX_INPUT_LENGTH}
              onFocus={() => setEnableKeyboard(false)}
              onBlur={() => setEnableKeyboard(true)}
            />
          </div>
          <div className={classes.bakeButtonWrapper}>
            <button
              disabled={!activeGuess?.guess}
              type="button"
              onClick={onSubmit}
            >
              Bake!
            </button>
          </div>
        </div>
      ) : null}
      {isGameOver ? children : null}
    </>
  );
};
