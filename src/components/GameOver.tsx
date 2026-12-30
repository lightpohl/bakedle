import { Game } from "../utils/game";
import { useRandomItem } from "../utils/random";
import { BurntLoaf, PerfectLoaf } from "./Icons";

import classes from "./GameOver.module.css";

// Leftovers show all of these too, so they can't mention today or tomorrow.
const SUCCESS_MESSAGES = [
  "You nailed it. Congratulations!",
  "You've cracked this bake.",
  "You're on fire!",
  "Wow, you really know your stuff!",
  "Bake master in action!",
  "You've hit the bullseye with this one!",
  "Bravo! Your bake skills are top-notch.",
  "You've outsmarted the bake once more!",
  "You're on a roll.",
];

const CLOSE_MESSAGES = [
  "Close, but not quite. Keep at it!",
  "Almost had it! You'll get 'em next time.",
  "Missed by a whisker!",
  "So close! This bake just got away.",
];

const FAILURE_MESSAGES = [
  "Sorry, better luck next time.",
  "Oops! This one was tricky.",
  "Stumped for now, but you'll bounce back.",
  "This bake put up a fight. You'll conquer the next one.",
  "Even champion bakers have off days. Keep your chin up.",
  "Tough luck. Your next win is just around the corner.",
  "Bake: 1, You: 0. But the game's not over!",
];

interface GameOverProps {
  game: Game;
  hasSolved: boolean;
  /** Whether any guess came close, for picking a fitting loss message. */
  wasClose: boolean;
  /** Two buttons for what to do next. */
  actions: React.ReactNode;
  footnote?: React.ReactNode;
}

export const GameOver = ({
  game,
  hasSolved,
  wasClose,
  actions,
  footnote,
}: GameOverProps) => {
  const successMessage = useRandomItem(SUCCESS_MESSAGES);
  const failureMessage = useRandomItem(
    wasClose ? CLOSE_MESSAGES : FAILURE_MESSAGES,
  );

  return (
    <div className={classes.gameOver}>
      <div className={classes.result}>
        {hasSolved ? <PerfectLoaf /> : <BurntLoaf />}
        <p>{hasSolved ? game.success || successMessage : failureMessage}</p>
      </div>
      <div className={classes.actions}>{actions}</div>
      <div className={classes.footer}>
        {game.source ? (
          <a href={game.source} rel="noreferrer" target="_blank">
            See the recipe
          </a>
        ) : null}
        {footnote}
      </div>
    </div>
  );
};
