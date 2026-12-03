import { useCallback, useMemo, useState } from "react";
import { addDays, useDateString } from "./date";
import { Guess } from "./guess";

export interface Save {
  date: string;
  guesses: Guess[];
  done: boolean;
}

export const useSave = () => {
  const dateString = useDateString();
  const initSave = useMemo(() => {
    const item = window.localStorage.getItem("save");

    if (item) {
      const potentialSave = JSON.parse(item) as Save;

      if (potentialSave.date === dateString) {
        return potentialSave;
      }
    }

    return {
      date: dateString,
      guesses: [
        { guess: "", state: "ACTIVE" },
        { guess: "", state: "INACTIVE" },
        { guess: "", state: "INACTIVE" },
        { guess: "", state: "INACTIVE" },
        { guess: "", state: "INACTIVE" },
      ] as Guess[],
      done: false,
    };
  }, [dateString]);

  const [save, setSave] = useState<Save>(initSave);

  const updateSave = useCallback(
    (partialSave: Partial<Save>) => {
      const newSave = { ...save, ...partialSave };
      setSave(newSave);
      window.localStorage.setItem("save", JSON.stringify(newSave));

      return newSave;
    },
    [save],
  );

  return { save, updateSave };
};

export interface Stats {
  played: number;
  wins: number;
  streak: number;
  maxStreak: number;
  distribution: Record<number, number>;
  /** MM/DD/YYYY of the most recent win; missing for stats saved before this was tracked. */
  lastWonDate?: string;
}

/** The streak as it stands today: a missed day since the last win breaks it. */
export const getCurrentStreak = (stats: Stats, dateString: string) => {
  if (!stats.lastWonDate) {
    return stats.streak;
  }

  const isStreakAlive =
    stats.lastWonDate === dateString ||
    stats.lastWonDate === addDays(dateString, -1);

  return isStreakAlive ? stats.streak : 0;
};

export const getStatsAfterGame = (
  stats: Stats,
  save: Save,
  hasWon: boolean,
): Stats => {
  const newStats = { ...stats, played: stats.played + 1 };

  if (!hasWon) {
    return { ...newStats, streak: 0 };
  }

  const correctGuessIndex = save.guesses.findIndex(
    (guess) => guess.state === "CORRECT",
  );
  const key = correctGuessIndex + 1;
  const streak =
    !stats.lastWonDate || stats.lastWonDate === addDays(save.date, -1)
      ? stats.streak + 1
      : 1;

  return {
    ...newStats,
    wins: stats.wins + 1,
    streak,
    maxStreak: Math.max(stats.maxStreak, streak),
    lastWonDate: save.date,
    distribution: {
      ...stats.distribution,
      [key]: (stats.distribution?.[key] ?? 0) + 1,
    },
  };
};

export const useStats = () => {
  const initStats = useMemo(() => {
    const item = window.localStorage.getItem("stats");

    if (item) {
      return JSON.parse(item) as Stats;
    }

    return {
      played: 0,
      wins: 0,
      streak: 0,
      maxStreak: 0,
      distribution: {},
    };
  }, []);

  const [stats, setStats] = useState(initStats);

  const updateStats = useCallback(
    (partialStats: Partial<Stats>) => {
      const newStats = { ...stats, ...partialStats };
      setStats(newStats);
      window.localStorage.setItem("stats", JSON.stringify(newStats));

      return newStats;
    },
    [stats],
  );

  return { stats, updateStats };
};
