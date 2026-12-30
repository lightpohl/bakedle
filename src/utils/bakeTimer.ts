import { useEffect, useRef, useState } from "react";

const BAKE_MS = 700;

/** Runs the timer up to a guess before revealing how it turned out. */
export const useBakeTimer = (onDone: () => void) => {
  const [target, setTarget] = useState<number | null>(null);
  const [bakingMinutes, setBakingMinutes] = useState<number | null>(null);
  const onDoneRef = useRef(onDone);

  useEffect(() => {
    onDoneRef.current = onDone;
  });

  useEffect(() => {
    if (target === null) {
      return;
    }

    const start = performance.now();
    let frame = requestAnimationFrame(function tick(now) {
      const progress = Math.min(Math.max(now - start, 0) / BAKE_MS, 1);

      if (progress < 1) {
        setBakingMinutes(Math.round(target * progress));
        frame = requestAnimationFrame(tick);
      } else {
        setTarget(null);
        setBakingMinutes(null);
        onDoneRef.current();
      }
    });

    return () => cancelAnimationFrame(frame);
  }, [target]);

  const startBaking = (minutes: number) => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      onDone();
      return;
    }

    setBakingMinutes(0);
    setTarget(minutes);
  };

  return { bakingMinutes, startBaking };
};
