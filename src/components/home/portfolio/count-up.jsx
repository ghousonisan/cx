import { useEffect, useRef, useState } from "react";

import { useInView } from "@/lib/use-in-view";

const DURATION = 1600;

/** Number that runs up from `from` to `to` each time it comes into view. */
export function CountUp({ from, to }) {
  const ref = useRef(null);
  const inView = useInView(ref, 0.5);
  const [value, setValue] = useState(to);

  useEffect(() => {
    if (!inView || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return undefined;
    let frame;
    let start;
    const step = (now) => {
      start ??= now;
      const progress = Math.min((now - start) / DURATION, 1);
      setValue(Math.round(from + (to - from) * (1 - (1 - progress) ** 4)));
      if (progress < 1) frame = requestAnimationFrame(step);
    };
    frame = requestAnimationFrame(step);
    return () => cancelAnimationFrame(frame);
  }, [inView, from, to]);

  return (
    <>
      <span ref={ref} aria-hidden="true">{value.toLocaleString("en-IN")}</span>
      <span className="srOnly">{to.toLocaleString("en-IN")}</span>
    </>
  );
}
