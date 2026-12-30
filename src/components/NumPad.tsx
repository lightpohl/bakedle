import { useEffect, useState } from "react";
import clsx from "clsx";

import { DeleteIcon } from "./Icons";

import classes from "./NumPad.module.css";

const DIGITS = ["1", "2", "3", "4", "5", "6", "7", "8", "9", "0"];

interface NumPadProps {
  onChange: (value: string) => void;
  onSubmit: () => void;
  value: string;
  canSubmit: boolean;
  enableKeyboard?: boolean;
}

export const NumPad = ({
  onChange,
  onSubmit,
  value,
  canSubmit,
  enableKeyboard = false,
}: NumPadProps) => {
  const [pressedKey, setPressedKey] = useState("");

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.metaKey || e.ctrlKey || e.altKey) {
        return;
      }

      const isEditKey = /^[0-9]$/.test(e.key) || e.key === "Backspace";
      const focused = document.activeElement;
      // Closing a dialog puts focus back on its header button, where Enter would
      // open it again. Typing a guess drops that focus so Enter submits instead.
      if (
        isEditKey &&
        focused instanceof HTMLElement &&
        !focused.closest("[data-numpad]")
      ) {
        focused.blur();
      }

      if (/^[0-9]$/.test(e.key)) {
        setPressedKey(e.key);
        onChange(`${value}${e.key}`);
      } else if (e.key === "Enter") {
        const target = e.target as HTMLElement;
        // After clicking a keypad button it keeps focus, and Enter would press
        // it again. Treat Enter there as submit, like Enter on the page itself.
        if (target.tagName === "BODY" || target.closest("[data-numpad]")) {
          e.preventDefault();
          onSubmit();
        }
      } else if (e.key === "Backspace" && value.length) {
        setPressedKey(e.key);
        onChange(value.slice(0, -1));
      }
    };
    const onKeyUp = () => setPressedKey("");

    if (enableKeyboard) {
      window.addEventListener("keydown", onKeyDown);
    }
    window.addEventListener("keyup", onKeyUp);

    return () => {
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("keyup", onKeyUp);
    };
  }, [enableKeyboard, onChange, onSubmit, value]);

  return (
    <div className={classes.numPad} data-numpad>
      {DIGITS.map((digit) => (
        <button
          key={digit}
          type="button"
          className={clsx(pressedKey === digit && classes.pressed)}
          onClick={() => onChange(`${value}${digit}`)}
        >
          {digit}
        </button>
      ))}
      <button
        type="button"
        aria-label="Delete last digit"
        className={clsx(pressedKey === "Backspace" && classes.pressed)}
        onClick={() => onChange(value.slice(0, -1))}
      >
        <DeleteIcon />
      </button>
      <button
        type="button"
        className={classes.bake}
        disabled={!canSubmit}
        onClick={onSubmit}
      >
        Bake!
      </button>
    </div>
  );
};
