import { Dialog } from "./Dialog";
import { CoffeeIcon } from "./Icons";

import classes from "./HelpDialog.module.css";

interface HelpDialogProps {
  onClose: () => void;
  show: boolean;
}

export const HelpDialog = ({ onClose, show }: HelpDialogProps) => {
  return (
    <Dialog title="Help" show={show} onClose={onClose}>
      <>
        <p>Guess the TOTAL baking time (minutes) in 5 attempts.</p>
        <p>
          Start with just the photo and name. Each miss shades out the times it
          rules out and unlocks a clue from the recipe.
        </p>
        <p>
          Arrows show which way to go. Pale guesses are raw and black ones are
          burnt. Gold or brown means you're close.
        </p>
        <p>
          Still hungry after today's bake? Leftovers are past bakes that don't
          count towards your stats.
        </p>
        <p>
          Good luck on today's <span className="bake-text">Bake</span>
          dle!
        </p>
        <p>
          These soggy bottoms made by{" "}
          <a href="https://lightpohl.me">@lightpohl</a>
        </p>
        <a
          className={classes.donate}
          href="https://ko-fi.com/lightpohl"
          target="_blank"
          rel="noreferrer"
        >
          <CoffeeIcon />
          Buy the baker a coffee
        </a>
      </>
    </Dialog>
  );
};
