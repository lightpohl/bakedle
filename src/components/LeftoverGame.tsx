import { useGame } from "../utils/game";
import { Leftover } from "../utils/leftovers";
import { Progress } from "../utils/user";
import { ActionButton } from "./ActionButton";
import { GameBoard } from "./GameBoard";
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
  const { game } = useGame(leftover.gameNumber);

  return (
    <>
      {game ? (
        <GameBoard
          activeGame={game}
          label="Leftovers"
          save={leftover}
          updateSave={updateLeftover}
          disableKeyboard={disableKeyboard}
        >
          <ActionButton onClick={onNext}>Another leftover</ActionButton>
        </GameBoard>
      ) : (
        <Spinner />
      )}
      <ActionButton onClick={onClose}>Back to today's bake</ActionButton>
    </>
  );
};
