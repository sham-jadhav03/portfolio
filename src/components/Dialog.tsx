import { useEffect, useRef, type ReactNode } from "react";
import { X } from "lucide-react";

interface DialogProps {
  children: ReactNode;
  titleId: string;
  onClose: () => void;
  className?: string;
}

export default function Dialog({ children, onClose, titleId, className = "" }: DialogProps) {
  const ref = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = ref.current!;
    dialog.showModal();
    dialog.querySelector("input")?.focus();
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
      dialog.close();
    };
  }, []);

  return (
    <dialog
      className={className}
      aria-labelledby={titleId}
      ref={ref}
      onCancel={onClose}
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <div className="dialog-content">
        <button className="icon-button dialog-close" aria-label="Close" onClick={onClose}>
          <X size={20} />
        </button>
        {children}
      </div>
    </dialog>
  );
}
