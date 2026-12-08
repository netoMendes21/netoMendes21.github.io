import { useEffect, useRef, type ReactNode } from "react";
import { AnimatePresence, motion } from "motion/react";

interface OverlayProps {
  open: boolean;
  onClose: () => void;
  labelledBy: string;
  variant: "drawer" | "dialog";
  reduced: boolean;
  children: ReactNode;
}

const FOCUSABLE =
  'a[href], button:not([disabled]), input, select, textarea, [tabindex]:not([tabindex="-1"])';

/** Diálogo acessível e animado (gaveta lateral ou cartão central). */
export function Overlay({ open, onClose, labelledBy, variant, reduced, children }: OverlayProps) {
  const panelRef = useRef<HTMLDivElement>(null);
  const restoreRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    if (!open) return;
    restoreRef.current = document.activeElement as HTMLElement | null;
    const frame = requestAnimationFrame(() => {
      panelRef.current?.querySelector<HTMLElement>(FOCUSABLE)?.focus({ preventScroll: true });
    });

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        onClose();
        return;
      }
      if (event.key !== "Tab" || !panelRef.current) return;
      const focusable = [...panelRef.current.querySelectorAll<HTMLElement>(FOCUSABLE)];
      if (!focusable.length) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    window.addEventListener("keydown", onKeyDown, true);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("keydown", onKeyDown, true);
      restoreRef.current?.focus({ preventScroll: true });
    };
  }, [open, onClose]);

  const drawer = variant === "drawer";
  const hidden = drawer ? { x: "104%" } : { opacity: 0, y: 24, scale: 0.96 };
  const shown = drawer ? { x: "0%" } : { opacity: 1, y: 0, scale: 1 };

  return (
    <AnimatePresence>
      {open && (
        <div className={`overlay overlay-${variant}`}>
          <motion.div
            className="overlay-backdrop"
            onClick={onClose}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: reduced ? 0 : 0.3 }}
          />
          <motion.div
            ref={panelRef}
            className="overlay-panel"
            role="dialog"
            aria-modal="true"
            aria-labelledby={labelledBy}
            initial={hidden}
            animate={shown}
            exit={hidden}
            transition={
              reduced
                ? { duration: 0 }
                : drawer
                  ? { type: "spring", stiffness: 260, damping: 32 }
                  : { type: "spring", stiffness: 320, damping: 28 }
            }
          >
            {children}
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
