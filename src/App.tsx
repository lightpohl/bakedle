import { useState } from "react";
import { Toaster } from "react-hot-toast";

import { ActionButton } from "./components/ActionButton";
import { Countdown } from "./components/Countdown";
import { GameBoard } from "./components/GameBoard";
import { HelpIcon, StatsIcon } from "./components/Icons";
import { HelpDialog } from "./components/HelpDialog";
import { LeftoverGame } from "./components/LeftoverGame";
import { LoadError } from "./components/LoadError";
import { ShareButton } from "./components/ShareButton";
import { Spinner } from "./components/Spinner";
import { useDailyGame } from "./utils/game";
import { useDateString } from "./utils/date";
import { useLeftovers } from "./utils/leftovers";
import {
  getCurrentStreak,
  getStatsAfterGame,
  useSave,
  useStats,
} from "./utils/user";

import classes from "./App.module.css";
import { StatsDialog } from "./components/StatsDialog";

function App() {
  const [showHelp, setShowHelp] = useState(false);
  const [showStats, setShowStats] = useState(false);
  const [isLeftoversOpen, setIsLeftoversOpen] = useState(false);
  const { stats, updateStats } = useStats();
  const { save, updateSave } = useSave();
  const { leftover, startLeftover, updateLeftover } = useLeftovers();
  const { game, hasFailedToLoad, retry } = useDailyGame();
  const dateString = useDateString();

  const disableKeyboard = showHelp || showStats;
  const hasOpenLeftover = leftover !== null && !leftover.done;

  const openLeftovers = () => {
    if (!hasOpenLeftover) {
      startLeftover(dateString);
    }

    setIsLeftoversOpen(true);
    window.scrollTo(0, 0);
  };

  const closeLeftovers = () => {
    setIsLeftoversOpen(false);
    window.scrollTo(0, 0);
  };

  return (
    <>
      <div className={classes.shell}>
        <div className={classes.oven}>
          <header className={classes.header}>
            <h1 className="sr-only">BAKEDLE</h1>
            <a className={classes.logo} href="/">
              Bakedle
            </a>
            <div className={classes.label}>
              {isLeftoversOpen ? (
                <button
                  type="button"
                  className={classes.backButton}
                  onClick={closeLeftovers}
                >
                  Back to today
                </button>
              ) : (
                dateString
              )}
            </div>
            <button
              type="button"
              className={classes.iconButton}
              aria-label="Open help"
              onClick={() => setShowHelp(true)}
            >
              <HelpIcon />
            </button>
            <button
              type="button"
              className={classes.iconButton}
              aria-label="Open stats"
              onClick={() => setShowStats(true)}
            >
              <StatsIcon />
            </button>
          </header>
          <main className={classes.main}>
            {isLeftoversOpen && leftover ? (
              <LeftoverGame
                key={leftover.gameNumber}
                leftover={leftover}
                updateLeftover={updateLeftover}
                disableKeyboard={disableKeyboard}
                onNext={openLeftovers}
                onClose={closeLeftovers}
              />
            ) : game ? (
              <GameBoard
                activeGame={game}
                save={save}
                updateSave={updateSave}
                disableKeyboard={disableKeyboard}
                onGameOver={(hasWon) => {
                  updateStats(getStatsAfterGame(stats, save, hasWon));
                }}
                actions={
                  <>
                    <ShareButton game={game} guesses={save.guesses} />
                    <ActionButton onClick={openLeftovers}>
                      {hasOpenLeftover ? "Finish leftover" : "Try a leftover"}
                    </ActionButton>
                  </>
                }
                footnote={<Countdown dateString={dateString} />}
              />
            ) : hasFailedToLoad ? (
              <LoadError onRetry={retry} />
            ) : (
              <Spinner />
            )}
          </main>
        </div>
      </div>
      <HelpDialog show={showHelp} onClose={() => setShowHelp(false)} />
      <StatsDialog
        show={showStats}
        onClose={() => setShowStats(false)}
        stats={stats}
        currentStreak={getCurrentStreak(stats, dateString)}
      />
      <Toaster
        toastOptions={{
          className: classes.toast,
          success: {
            iconTheme: { primary: "var(--gold)", secondary: "var(--gold-ink)" },
          },
        }}
      />
    </>
  );
}

export default App;
