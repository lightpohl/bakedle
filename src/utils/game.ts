import { useQuery } from "@tanstack/react-query";
import { useEffect, useMemo } from "react";
import toast from "react-hot-toast";
import { useDateString } from "./date";

const START_DATE = new Date("07/29/2024");
const GAME_COUNT = 401;

export interface Game {
  description: string;
  prompt: string;
  image: string;
  solution: number[];
  source?: string;
  success?: string;
}

interface RawGame {
  description: string;
  prompt: string;
  image: string;
  solution: string[];
  source?: string;
  success?: string;
}

export const parseRawGame = (rawGame: RawGame): Game => {
  const solution: number[] = [];
  rawGame.solution.forEach((entry) => {
    try {
      const entryNum = parseInt(entry);
      solution.push(entryNum);
    } catch (e) {
      console.error(e);
    }
  });

  return {
    ...rawGame,
    solution,
  };
};

export const getGame = async (name: string) => {
  const url = `/games/${name.replace(/\//g, "-")}.json`;

  const res = await fetch(url);
  return res.json() as Promise<RawGame>;
};

const useDebugGameNumber = () => {
  const debugGameNumber = useMemo(() => {
    const urlParams = new URLSearchParams(window.location.search);
    return urlParams.get("debugGame");
  }, []);

  return debugGameNumber ? debugGameNumber.padStart(3, "0") : null;
};

/** The number of the bake served on a date, or a number of days before it. */
export const getGameNumber = (dateString: string, daysAgo = 0) => {
  const timeDifference = new Date(dateString).getTime() - START_DATE.getTime();
  // Round, not ceil: across a DST change two local midnights are 23 or 25 hours apart.
  const dayDifference = Math.round(timeDifference / (1000 * 3600 * 24));

  return `${((dayDifference - daysAgo) % GAME_COUNT) + 1}`.padStart(3, "0");
};

/** Split a prompt like "12 servings. 350°F. Bundt pan." into one clue per sentence. */
export const getClues = (prompt: string) =>
  prompt
    .trim()
    .replace(/([.!?])\s+(?=[A-Z0-9])/g, "$1\n")
    .split("\n");

export const useGame = (gameNumber: string) => {
  const { data, error, isLoading } = useQuery({
    queryKey: ["game", gameNumber],
    queryFn: () => getGame(gameNumber),
    refetchOnWindowFocus: false,
  });

  const game = useMemo(() => {
    return data ? parseRawGame(data) : null;
  }, [data]);

  const hasNoGame = !isLoading && !game;

  useEffect(() => {
    if (error || hasNoGame) {
      toast.error("Unable to load this bake");
    }
  }, [error, hasNoGame]);

  return {
    game,
    error,
    isLoading,
  };
};

export const useDailyGame = () => {
  const dateString = useDateString();
  const debugGameNumber = useDebugGameNumber();

  return useGame(debugGameNumber ?? getGameNumber(dateString));
};
