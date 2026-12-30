import { Stats } from "../utils/user";
import { MAX_GUESSES } from "../utils/guess";
import { Dialog } from "./Dialog";

import classes from "./StatsDialog.module.css";

interface StatsDialogProps {
  onClose: () => void;
  show: boolean;
  stats: Stats;
  currentStreak: number;
}

export const StatsDialog = ({
  onClose,
  show,
  stats,
  currentStreak,
}: StatsDialogProps) => {
  let solvedGames = 0;
  let totalGuesses = 0;
  for (const [guessNumber, count] of Object.entries(stats.distribution)) {
    solvedGames += count;
    totalGuesses += parseInt(guessNumber) * count;
  }

  const averageGuess = solvedGames
    ? parseFloat((totalGuesses / solvedGames).toFixed(1))
    : "?";

  const guessCounts = Array.from(
    { length: MAX_GUESSES },
    (_, index) => stats.distribution[index + 1] ?? 0,
  );
  const maxCount = Math.max(...guessCounts, 1);

  return (
    <Dialog title="Stats" show={show} onClose={onClose}>
      <>
        <div className={classes.statRow}>
          <div className={classes.statItem}>
            <div>Played</div>
            <div>{stats.played}</div>
          </div>
          <div className={classes.statItem}>
            <div>Wins</div>
            <div>{stats.wins}</div>
          </div>
          <div className={classes.statItem}>
            <div>Streak</div>
            <div>{currentStreak}</div>
          </div>
        </div>
        <div className={classes.statRow}>
          <div className={classes.statItem}>
            <div>Average Solve</div>
            <div>{averageGuess}</div>
          </div>
          <div className={classes.statItem}>
            <div>Max Streak</div>
            <div>{stats.maxStreak}</div>
          </div>
        </div>
        <h2 className={classes.chartTitle}>Solved in</h2>
        <ol className={classes.chart}>
          {guessCounts.map((count, index) => (
            <li key={index} className={classes.chartRow}>
              <span className="sr-only">
                {index + 1} {index === 0 ? "guess" : "guesses"}: {count}
              </span>
              <span aria-hidden>{index + 1}</span>
              <div className={classes.chartTrack} aria-hidden>
                <div
                  className={classes.chartBar}
                  style={{ flexBasis: `${(count / maxCount) * 100}%` }}
                />
                <span>{count}</span>
              </div>
            </li>
          ))}
        </ol>
      </>
    </Dialog>
  );
};
