import { useCallback, useEffect, useRef, useState } from "react";

/**
 * Lets a dialog play its exit animation before it is unmounted: call
 * `requestClose()` instead of `onClose()`, style the `closing` state, and
 * `onClose` runs once the animation is done (immediately for visitors who
 * prefer reduced motion).
 */
export function useDialogClose(onClose, duration = 220) {
  const [closing, setClosing] = useState(false);
  const timer = useRef(null);

  useEffect(() => () => window.clearTimeout(timer.current), []);

  const requestClose = useCallback(() => {
    if (timer.current) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      onClose();
      return;
    }
    setClosing(true);
    timer.current = window.setTimeout(onClose, duration);
  }, [onClose, duration]);

  return [closing, requestClose];
}
