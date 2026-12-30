import classes from "./ActionButton.module.css";

interface ActionButtonProps {
  children: React.ReactNode;
  onClick: () => void;
}

export const ActionButton = ({ children, onClick }: ActionButtonProps) => (
  <button type="button" className={classes.actionButton} onClick={onClick}>
    {children}
  </button>
);
