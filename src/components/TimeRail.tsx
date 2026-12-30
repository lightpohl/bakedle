import classes from "./TimeRail.module.css";

const MAX_MINUTES = 180;
const TICKS = [5, 15, 30, 60, 90, 120, 180];

// A square-root scale gives 6-minute toast and 2-hour breads both enough room.
// Longer guesses sit at the end of the rail.
const getPosition = (minutes: number) =>
  Math.sqrt(Math.min(Math.max(minutes, 0), MAX_MINUTES) / MAX_MINUTES) * 100;

// Marks at the very end would be clipped by the rail.
const getMarkStyle = (minutes: number) => ({
  left: `${Math.min(getPosition(minutes), 99)}%`,
});

interface TimeRailProps {
  solution: number[];
  guesses: number[];
  /** The guess being typed. */
  aim: number | null;
  isGameOver: boolean;
}

export const TimeRail = ({
  solution,
  guesses,
  aim,
  isGameOver,
}: TimeRailProps) => {
  const [min, max] = solution;
  const tooShort = Math.max(0, ...guesses.filter((guess) => guess < min));
  const tooLong = Math.min(...guesses.filter((guess) => guess > max));
  const hasTooLong = Number.isFinite(tooLong);

  const label = isGameOver
    ? `Answer: ${min === max ? min : `${min} to ${max}`} minutes`
    : `Still possible: over ${tooShort}${hasTooLong ? ` and under ${tooLong}` : ""} minutes`;

  return (
    <>
      <div className={classes.rail} role="img" aria-label={label}>
        <i
          className={classes.ruledOut}
          style={{
            left: 0,
            width: `${isGameOver ? 100 : getPosition(tooShort)}%`,
          }}
        />
        {hasTooLong && !isGameOver ? (
          <i
            className={classes.ruledOut}
            style={{ right: 0, width: `${100 - getPosition(tooLong)}%` }}
          />
        ) : null}
        {isGameOver ? (
          <i
            className={classes.answer}
            style={{
              left: `${getPosition(min)}%`,
              width: `${getPosition(max) - getPosition(min)}%`,
            }}
          />
        ) : null}
        {guesses.map((guess, index) => (
          <i key={index} className={classes.mark} style={getMarkStyle(guess)} />
        ))}
        {aim !== null ? (
          <i className={classes.aim} style={getMarkStyle(aim)} />
        ) : null}
      </div>
      <div className={classes.ticks} aria-hidden>
        {TICKS.map((minutes) => (
          <span key={minutes} style={{ left: `${getPosition(minutes)}%` }}>
            {minutes}
          </span>
        ))}
      </div>
    </>
  );
};
