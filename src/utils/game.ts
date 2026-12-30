import { useQuery } from "@tanstack/react-query";
import { useMemo } from "react";
import { useDateString } from "./date";
import { getGameNumber } from "./schedule";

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

/** Split a prompt like "12 servings. 350°F. Bundt pan." into one clue per sentence. */
export const getClues = (prompt: string) =>
  prompt
    .trim()
    .replace(/([.!?])\s+(?=[A-Z0-9])/g, "$1\n")
    .split("\n");

export const useGame = (gameNumber: string) => {
  const { data, isLoading, refetch } = useQuery({
    queryKey: ["game", gameNumber],
    queryFn: () => getGame(gameNumber),
    refetchOnWindowFocus: false,
  });

  const game = useMemo(() => {
    return data ? parseRawGame(data) : null;
  }, [data]);

  return {
    game,
    hasFailedToLoad: !isLoading && !game,
    retry: () => void refetch(),
  };
};

export const useDailyGame = () => {
  const dateString = useDateString();
  const debugGameNumber = useDebugGameNumber();

  return useGame(debugGameNumber ?? getGameNumber(dateString));
};
