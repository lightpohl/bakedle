import { useEffect, useState } from "react";
import { useBakeTimer } from "../utils/bakeTimer";
import { Game } from "../utils/game";
import { getIsNearSolution, Guess } from "../utils/guess";
import { GameDisplay } from "./GameDisplay";
import { GameOver } from "./GameOver";
import { NumPad } from "./NumPad";
import { Timer } from "./Timer";

import classes from "./GameBoard.module.css";
import { Progress } from "../utils/user";

const MAX_INPUT_LENGTH = 3;

interface GameBoardProps {
  activeGame: Game;
  save: Progress;
  updateSave: (partialSave: Partial<Progress>) => void;
  onGameOver?: (hasWon: boolean) => void;
  disableKeyboard?: boolean;
  /** Two buttons shown once the game is over. */
  actions: React.ReactNode;
  footnote?: React.ReactNode;
}

export const GameBoard = ({
  activeGame,
  save,
  updateSave,
  disableKeyboard,
  onGameOver,
  actions,
  footnote,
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
    if (isBaking) {
      return;
    }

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

  const { bakingMinutes, startBaking } = useBakeTimer(onSubmit);
  const isBaking = bakingMinutes !== null;

  // Nothing bakes for 0 minutes, so don't let it use up a try.
  const canBake = parseInt(activeGuess?.guess ?? "") > 0;

  const handleBake = () => {
    if (activeGuess && canBake && !isBaking) {
      startBaking(parseInt(activeGuess.guess));
    }
  };

  return (
    <div className={classes.board}>
      <GameDisplay
        game={activeGame}
        missCount={
          save.guesses.filter((guess) => guess.state === "INCORRECT").length
        }
        isBaking={isBaking}
        hasSolved={hasSolved}
        isGameOver={isGameOver}
      />
      <Timer
        game={activeGame}
        guesses={save.guesses}
        hasSolved={hasSolved}
        isGameOver={isGameOver}
        bakingMinutes={bakingMinutes}
      />
      <div className={classes.controls}>
        {isGameOver ? (
          <GameOver
            game={activeGame}
            hasSolved={hasSolved}
            wasClose={save.guesses.some((guess) =>
              getIsNearSolution(guess.guess, activeGame.solution),
            )}
            actions={actions}
            footnote={footnote}
          />
        ) : activeGuess ? (
          <>
            <NumPad
              onChange={handleChange}
              onSubmit={handleBake}
              value={activeGuess.guess}
              canSubmit={canBake}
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
          </>
        ) : null}
      </div>
    </div>
  );
};
