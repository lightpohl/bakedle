import { useMemo } from "react";
import { useDebugDate } from "./debug";

export const formatDate = (date: Date) => {
  const dd = `${date.getDate()}`.padStart(2, "0");
  const mm = `${date.getMonth() + 1}`.padStart(2, "0");
  const yyyy = `${date.getFullYear()}`;

  return `${mm}/${dd}/${yyyy}`;
};

export const getDateString = () => formatDate(new Date());

/** Shift an MM/DD/YYYY date string by a number of calendar days. */
export const addDays = (dateString: string, days: number) => {
  const date = new Date(dateString);
  date.setDate(date.getDate() + days);
  return formatDate(date);
};

/** Whole calendar days from one MM/DD/YYYY date to another. */
export const getDaysBetween = (from: string, to: string) => {
  const timeDifference = new Date(to).getTime() - new Date(from).getTime();
  // Round, not ceil: across a DST change two local midnights are 23 or 25 hours apart.
  return Math.round(timeDifference / (1000 * 3600 * 24));
};

export const useDateString = () => {
  const debugDate = useDebugDate();
  const dateString = useMemo(
    () => (debugDate ? debugDate : getDateString()),
    [debugDate],
  );

  return dateString;
};
