import clsx from "clsx";

import { Game, getClues } from "../utils/game";
import { CheckIcon, LockIcon } from "./Icons";

import classes from "./GameDisplay.module.css";

interface GameDisplayProps {
  game: Game;
  missCount: number;
  isBaking: boolean;
  hasSolved: boolean;
  isGameOver: boolean;
}

export const GameDisplay = ({
  game,
  missCount,
  isBaking,
  hasSolved,
  isGameOver,
}: GameDisplayProps) => (
  <>
    <div
      className={clsx(
        classes.door,
        isBaking && classes.baking,
        hasSolved && classes.lit,
      )}
    >
      <img src={game.image} alt={game.description} />
    </div>
    <div>
      <h2 className={classes.name}>{game.description}</h2>
      <ol className={classes.clues} aria-label="Clues" aria-live="polite">
        {getClues(game.prompt).map((clue, index) =>
          isGameOver || index < missCount ? (
            <li key={index}>
              <CheckIcon />
              <span>{clue}</span>
            </li>
          ) : (
            <li key={index}>
              <LockIcon />
              {/* Holds the clue's space so nothing moves when it unlocks. */}
              <span className={classes.hiddenClue} aria-hidden>
                {clue}
              </span>
              <span className={classes.lockedLabel}>
                Clue {index + 1} opens after{" "}
                {index === 0 ? "1 miss" : `${index + 1} misses`}
              </span>
            </li>
          ),
        )}
      </ol>
    </div>
  </>
);
