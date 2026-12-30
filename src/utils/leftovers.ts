import { useCallback, useState } from "react";
import { getGameNumber } from "./game";
import { createGuesses } from "./guess";
import { Progress } from "./user";

// The bakes loop, so the oldest ones are also the next dailies. Only serving
// the last 300 of 401 keeps leftovers from spoiling the coming 100 days.
const LEFTOVER_DAYS = 300;

export interface Leftover extends Progress {
  gameNumber: string;
}

interface LeftoversSave {
  current: Leftover | null;
  /** Every bake already served as a leftover, so none repeat until all are eaten. */
  served: string[];
}

const pickLeftover = (dateString: string, served: string[]) => {
  const pool = Array.from({ length: LEFTOVER_DAYS }, (_, index) =>
    getGameNumber(dateString, index + 1),
  );
  const fresh = pool.filter((gameNumber) => !served.includes(gameNumber));
  const options = fresh.length ? fresh : pool;

  return {
    gameNumber: options[Math.floor(Math.random() * options.length)],
    served: fresh.length ? served : [],
  };
};

export const useLeftovers = () => {
  const [leftovers, setLeftovers] = useState<LeftoversSave>(() => {
    const item = window.localStorage.getItem("leftovers");

    return item
      ? (JSON.parse(item) as LeftoversSave)
      : { current: null, served: [] };
  });

  const save = useCallback((newLeftovers: LeftoversSave) => {
    setLeftovers(newLeftovers);
    window.localStorage.setItem("leftovers", JSON.stringify(newLeftovers));
  }, []);

  const startLeftover = useCallback(
    (dateString: string) => {
      const { gameNumber, served } = pickLeftover(dateString, leftovers.served);

      save({
        current: { gameNumber, guesses: createGuesses(), done: false },
        served: [...served, gameNumber],
      });
    },
    [leftovers, save],
  );

  const updateLeftover = useCallback(
    (progress: Partial<Progress>) => {
      if (leftovers.current) {
        save({ ...leftovers, current: { ...leftovers.current, ...progress } });
      }
    },
    [leftovers, save],
  );

  return { leftover: leftovers.current, startLeftover, updateLeftover };
};
