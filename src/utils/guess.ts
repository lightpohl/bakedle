export type GuessState = "INACTIVE" | "ACTIVE" | "CORRECT" | "INCORRECT";

export const MAX_GUESSES = 5;

export interface Guess {
  guess: string;
  state: GuessState;
}

export const createGuesses = (): Guess[] =>
  Array.from({ length: MAX_GUESSES }, (_, index) => ({
    guess: "",
    state: index === 0 ? "ACTIVE" : "INACTIVE",
  }));

export const getSolutionDirection = (
  guess: string,
  solution: number[],
): string => {
  const [, max] = solution;

  try {
    const guessInt = parseInt(guess);

    if (guessInt > max) {
      return "⬇️";
    }

    return "⬆️";
  } catch (error) {
    console.error(error);
  }

  return "❓";
};

// "Close" scales with the bake: within 20% of the nearest end of the range,
// and never less than 2 minutes, so 8-minute cookies and 2-hour breads both
// get a fair hint.
const NEAR_FRACTION = 0.2;
const MIN_NEAR_MINUTES = 2;

export const getIsNearSolution = (guess: string, solution: number[]) => {
  const [min, max] = solution;
  const guessInt = parseInt(guess);

  if (Number.isNaN(guessInt)) {
    return false;
  }

  const edge = guessInt < min ? min : max;
  const distance = guessInt < min ? min - guessInt : guessInt - max;
  const limit = Math.max(MIN_NEAR_MINUTES, Math.round(edge * NEAR_FRACTION));

  return distance > 0 && distance <= limit;
};
