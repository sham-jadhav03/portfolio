import { useEffect, useRef, type KeyboardEventHandler, type ReactNode } from "react";
import { X } from "lucide-react";

interface DialogProps {
  children: ReactNode;
  titleId: string;
  onClose: () => void;
  className?: string;
  controls?: ReactNode;
  contentKey?: string;
  onKeyDown?: KeyboardEventHandler<HTMLDialogElement>;
}

export default function Dialog({ children, onClose, titleId, className = "", controls, contentKey, onKeyDown }: DialogProps) {
  const ref = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = ref.current!;
    dialog.showModal();
    dialog.querySelector("input")?.focus();
    return () => dialog.close();
  }, []);

  // Keep the same modal and focused controls while replacing a case study.
  useEffect(() => {
    const dialog = ref.current!;
    dialog.scrollTop = 0;
    let disposed = false;
    let stop: (() => void) | undefined;
    if (matchMedia("(prefers-reduced-motion: no-preference)").matches) {
      void import("../lib/lettering").then(({ animateDialog }) => {
        if (!disposed) stop = animateDialog(dialog);
      });
    }
    return () => {
      disposed = true;
      stop?.();
    };
  }, [contentKey]);

  const close = (
    <button className="icon-button dialog-close" aria-label="Close" onClick={onClose}>
      <X size={20} />
    </button>
  );
  return (
    <dialog
      className={className}
      aria-labelledby={titleId}
      ref={ref}
      onCancel={onClose}
      onKeyDown={onKeyDown}
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <div className="dialog-content">
        {controls ? <div className="dialog-bar">{controls}{close}</div> : close}
        {children}
      </div>
    </dialog>
  );
}
