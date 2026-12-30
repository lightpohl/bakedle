import { useEffect, useState } from "react";
import { addDays } from "../utils/date";

import classes from "./Countdown.module.css";

interface CountdownProps {
  /** The day being played, MM/DD/YYYY. The next bake lands at the following midnight. */
  dateString: string;
}

const getMinutesLeft = (dateString: string) => {
  const nextBake = new Date(addDays(dateString, 1)).getTime();
  return Math.max(0, Math.ceil((nextBake - Date.now()) / (1000 * 60)));
};

export const Countdown = ({ dateString }: CountdownProps) => {
  const [minutesLeft, setMinutesLeft] = useState(() =>
    getMinutesLeft(dateString),
  );

  useEffect(() => {
    const interval = setInterval(() => {
      setMinutesLeft(getMinutesLeft(dateString));
    }, 1000);

    return () => clearInterval(interval);
  }, [dateString]);

  if (minutesLeft === 0) {
    return (
      <p className={classes.countdown}>
        <a href="/">A new bake is ready!</a>
      </p>
    );
  }

  const hours = Math.floor(minutesLeft / 60);
  const minutes = minutesLeft % 60;

  return (
    <p className={classes.countdown}>
      Next bake in {hours ? `${hours}h ` : ""}
      {minutes}m
    </p>
  );
};
