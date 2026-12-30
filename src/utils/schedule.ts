import { addDays, getDaysBetween } from "./date";

interface ScheduleEntry {
  /** The first day this entry applies, as MM/DD/YYYY. */
  from: string;
  /** The number of the bake served on that day. */
  first: number;
  /** How many bakes are in the loop. After this number it wraps to 001. */
  count: number;
}

/**
 * Which bake lands on which day. Each entry counts up from `first`, one bake a
 * day, until the next entry takes over.
 *
 * Only append entries dated in the future: editing an old one, or renumbering
 * bake files, rewrites which bake was served on past days.
 *
 * To run new bakes 402-421 right away, then pick the loop back up:
 *   { from: "02/01/2027", first: 402, count: 421 },
 *   { from: "02/21/2027", first: <the bake 02/01/2027 would have had>, count: 421 },
 */
const SCHEDULE: ScheduleEntry[] = [
  // The switch to 401 bakes. Days before this ran on a different rotation, so
  // the numbers given for them are not what was served.
  { from: "12/03/2026", first: 56, count: 401 },
];

// Bakes this close to being the daily are never served as leftovers.
const SPOILER_DAYS = 100;

const getEntry = (dateString: string) => {
  const started = SCHEDULE.filter(
    ({ from }) => getDaysBetween(from, dateString) >= 0,
  );

  return started[started.length - 1] ?? SCHEDULE[0];
};

/** The number of the bake served on a date, like "083". */
export const getGameNumber = (dateString: string) => {
  const { from, first, count } = getEntry(dateString);
  const index = (first - 1 + getDaysBetween(from, dateString)) % count;

  // A date before the first entry gives a negative index, so wrap it around.
  return `${((index + count) % count) + 1}`.padStart(3, "0");
};

/** Bakes from past days, minus today's and any coming up soon. */
export const getPastGameNumbers = (dateString: string) => {
  const upcoming = new Set(
    Array.from({ length: SPOILER_DAYS + 1 }, (_, index) =>
      getGameNumber(addDays(dateString, index)),
    ),
  );
  const past = new Set(
    Array.from({ length: getEntry(dateString).count }, (_, index) =>
      getGameNumber(addDays(dateString, -(index + 1))),
    ),
  );

  return [...past].filter((gameNumber) => !upcoming.has(gameNumber));
};
