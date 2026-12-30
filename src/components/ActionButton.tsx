import clsx from "clsx";

import classes from "./ActionButton.module.css";

interface ActionButtonProps {
  children: React.ReactNode;
  onClick: () => void;
  isPrimary?: boolean;
}

export const ActionButton = ({
  children,
  onClick,
  isPrimary,
}: ActionButtonProps) => (
  <button
    type="button"
    className={clsx(classes.actionButton, isPrimary && classes.primary)}
    onClick={onClick}
  >
    {children}
  </button>
);
