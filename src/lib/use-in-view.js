import { useEffect, useRef, useState } from "react";

/**
 * Tracks whether `ref`'s element is in view. With `once: false`, triggers
 * when entering the `rootMargin` zone and resets once completely off-screen
 * so the animation replays on every visit.
 *
 * The element is observed once, on mount: if it is keyed, call this hook in a
 * component that carries the same key, or the replacement is never observed.
 */
export function useInView(options = 0.2) {
  const observerOptions =
    typeof options === "number" ? { threshold: options } : options;
  const {
    threshold = 0,
    rootMargin = "0px",
    once = true,
    resetRef,
  } = observerOptions;
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return undefined;

    const triggerObserver = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          if (once) triggerObserver.disconnect();
        }
      },
      { threshold, rootMargin },
    );
    triggerObserver.observe(el);

    if (once) {
      return () => triggerObserver.disconnect();
    }

    const resetTarget = resetRef?.current ?? el;
    const resetObserver = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) {
          setVisible(false);
        }
      },
      { threshold: 0, rootMargin: "0px" },
    );
    resetObserver.observe(resetTarget);

    return () => {
      triggerObserver.disconnect();
      resetObserver.disconnect();
    };
  }, [threshold, rootMargin, once, resetRef]);

  return [ref, visible];
}
