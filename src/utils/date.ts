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

export const useDateString = () => {
  const debugDate = useDebugDate();
  const dateString = useMemo(
    () => (debugDate ? debugDate : getDateString()),
    [debugDate],
  );

  return dateString;
};
