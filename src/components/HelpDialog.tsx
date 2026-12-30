import { Dialog } from "./Dialog";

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
          Start with just the photo and name. Each miss points you in the right
          direction and unlocks a clue 🔒 from the recipe.
        </p>
        <p>
          🔴 will appear next to an incorrect guess if you're getting close.
        </p>
        <p>
          Still hungry after today's bake? Leftovers are past bakes that don't
          count towards your stats.
        </p>
        <p>
          Good luck on today's <span className="bake-text">Bake</span>
          dle!
        </p>
      </>
    </Dialog>
  );
};
