import { useState } from "react";
import { Toaster } from "react-hot-toast";

import { ActionButton } from "./components/ActionButton";
import { Countdown } from "./components/Countdown";
import { GameBoard } from "./components/GameBoard";
import { HelpDialog } from "./components/HelpDialog";
import { LeftoverGame } from "./components/LeftoverGame";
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
  const { game } = useDailyGame();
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
      <header className={classes.header}>
        <nav className={classes.nav}>
          <ul>
            <li>
              <a href="/">
                <span className="bake-text">Bake</span>dle
              </a>
            </li>
            <li>
              <button
                type="button"
                aria-label="Open help"
                onClick={() => setShowHelp(true)}
              >
                ❓
              </button>
            </li>
            <li>
              <button
                type="button"
                aria-label="Open stats"
                onClick={() => setShowStats(true)}
              >
                📊
              </button>
            </li>
          </ul>
        </nav>
      </header>
      <main className={classes.main}>
        <h1 className="sr-only">BAKEDLE</h1>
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
            label={dateString}
            save={save}
            updateSave={updateSave}
            disableKeyboard={disableKeyboard}
            onGameOver={(hasWon) => {
              updateStats(getStatsAfterGame(stats, save, hasWon));
            }}
          >
            <ShareButton game={game} guesses={save.guesses} />
            <ActionButton onClick={openLeftovers}>
              {hasOpenLeftover
                ? "Finish your leftover"
                : "Still hungry? Try a leftover"}
            </ActionButton>
            <Countdown dateString={dateString} />
          </GameBoard>
        ) : (
          <Spinner />
        )}
      </main>
      <footer className={classes.footer}>
        These soggy bottoms made by{" "}
        <a href="https://lightpohl.me">@lightpohl</a>
      </footer>
      <HelpDialog show={showHelp} onClose={() => setShowHelp(false)} />
      <StatsDialog
        show={showStats}
        onClose={() => setShowStats(false)}
        stats={stats}
        currentStreak={getCurrentStreak(stats, dateString)}
      />
      <Toaster />
    </>
  );
}

export default App;
