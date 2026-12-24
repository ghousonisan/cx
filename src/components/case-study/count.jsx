import { useEffect, useRef } from "react";

const LENGTH = 1400;

/**
 * A number that counts up from `from` each time the part around it starts to play (see
 * <Page> in kit.jsx). `wait` is in seconds. Readers that ask for less motion, and screen
 * readers, get the final number.
 */
export function Count({ value, from = 0, digits = 0, wait = 0 }) {
  const ref = useRef(null);
  const write = (number) =>
    number.toLocaleString("en-IN", { minimumFractionDigits: digits, maximumFractionDigits: digits });
  const final = write(value);

  useEffect(() => {
    const number = ref.current;
    const owner = number.closest("[data-play],[data-each]");
    if (!owner || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return undefined;

    let frame = 0;
    let playing = false;
    const show = (amount) => {
      number.textContent = amount.toLocaleString("en-IN", {
        minimumFractionDigits: digits,
        maximumFractionDigits: digits,
      });
    };
    const follow = () => {
      const on = "on" in owner.dataset;
      if (on === playing) return;
      playing = on;
      cancelAnimationFrame(frame);
      show(from);
      if (!on) return;
      const start = performance.now() + wait * 1000;
      const step = (now) => {
        const done = Math.min(Math.max((now - start) / LENGTH, 0), 1);
        show(from + (value - from) * (1 - (1 - done) ** 3));
        if (done < 1) frame = requestAnimationFrame(step);
      };
      frame = requestAnimationFrame(step);
    };

    const observer = new MutationObserver(follow);
    observer.observe(owner, { attributeFilter: ["data-on"] });
    follow();
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
      show(value);
    };
  }, [value, from, digits, wait]);

  return (
    <>
      <span ref={ref} aria-hidden="true">{final}</span>
      <span className="srOnly">{final}</span>
    </>
  );
}
