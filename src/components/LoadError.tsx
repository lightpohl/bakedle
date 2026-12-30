import { ActionButton } from "./ActionButton";

import classes from "./LoadError.module.css";

interface LoadErrorProps {
  onRetry: () => void;
}

export const LoadError = ({ onRetry }: LoadErrorProps) => (
  <div className={classes.loadError}>
    <p role="alert">This bake didn't load. Check your connection.</p>
    <ActionButton isPrimary onClick={onRetry}>
      Try again
    </ActionButton>
  </div>
);
