import { Stats } from "../utils/user";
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
      </>
    </Dialog>
  );
};
