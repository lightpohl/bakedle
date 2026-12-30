import { useEffect, useRef } from "react";
import { CloseIcon } from "./Icons";
import classes from "./Dialog.module.css";

interface DialogProps {
  children: React.ReactNode;
  onClose: () => void;
  show: boolean;
  title: string;
}

export const Dialog = ({ children, onClose, show, title }: DialogProps) => {
  const dialogRef = useRef<HTMLDialogElement | null>(null);
  const closeButtonRef = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    if (show) {
      dialogRef.current?.showModal();
    } else {
      dialogRef.current?.close();
    }
  }, [show]);

  useEffect(() => {
    if (show) {
      setTimeout(() => {
        closeButtonRef.current?.focus();
      }, 0);
    }
  }, [show]);

  return (
    <dialog
      className={classes.dialog}
      ref={(ref) => (dialogRef.current = ref)}
      // Escape closes a modal <dialog> natively; keep React's `show` in sync.
      onClose={onClose}
    >
      <div className={classes.dialogHeader}>
        <h2>{title}</h2>
        <button
          className={classes.dialogCloseButton}
          type="button"
          onClick={onClose}
          aria-label="Close"
          ref={(ref) => (closeButtonRef.current = ref)}
        >
          <CloseIcon />
        </button>
      </div>
      <div className={classes.dialogBody}>{children}</div>
    </dialog>
  );
};
