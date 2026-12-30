import { useGame } from "../utils/game";
import { Leftover } from "../utils/leftovers";
import { Progress } from "../utils/user";
import { ActionButton } from "./ActionButton";
import { GameBoard } from "./GameBoard";
import { LoadError } from "./LoadError";
import { Spinner } from "./Spinner";

interface LeftoverGameProps {
  leftover: Leftover;
  updateLeftover: (progress: Partial<Progress>) => void;
  onNext: () => void;
  onClose: () => void;
  disableKeyboard?: boolean;
}

export const LeftoverGame = ({
  leftover,
  updateLeftover,
  onNext,
  onClose,
  disableKeyboard,
}: LeftoverGameProps) => {
  const { game, hasFailedToLoad, retry } = useGame(leftover.gameNumber);

  if (!game) {
    return hasFailedToLoad ? <LoadError onRetry={retry} /> : <Spinner />;
  }

  return (
    <GameBoard
      activeGame={game}
      save={leftover}
      updateSave={updateLeftover}
      disableKeyboard={disableKeyboard}
      actions={
        <>
          <ActionButton isPrimary onClick={onNext}>
            Another leftover
          </ActionButton>
          <ActionButton onClick={onClose}>Back to today</ActionButton>
        </>
      }
    />
  );
};
