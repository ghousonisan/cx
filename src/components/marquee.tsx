import type { ReactNode } from "react";

import { cx } from "@/components/ui";

/**
 * Infinite horizontal strip used by the client logo row, the tech-stack row
 * and the testimonial row. The children are rendered twice and the track is
 * translated by -50%, so the loop is seamless.
 */
export function Marquee({
  children,
  duration = 40,
  gap = "gap-20",
  className,
  fadeColor,
}: {
  children: ReactNode;
  /** Seconds for one full pass. */
  duration?: number;
  gap?: string;
  className?: string;
  /** CSS colour for the left/right fade masks. Omit for no fade. */
  fadeColor?: string;
}) {
  return (
    <div
      className={cx("cx-marquee-viewport relative overflow-hidden", className)}
    >
      <div
        className="cx-marquee"
        style={{ "--cx-marquee-duration": `${duration}s` } as React.CSSProperties}
      >
        <div className={cx("flex shrink-0 items-center pr-20", gap)}>
          {children}
        </div>
        <div
          aria-hidden
          className={cx("flex shrink-0 items-center pr-20", gap)}
        >
          {children}
        </div>
      </div>

      {fadeColor ? (
        <>
          <div
            aria-hidden
            className="pointer-events-none absolute inset-y-0 left-0 w-16"
            style={{
              backgroundImage: `linear-gradient(to right, ${fadeColor}, transparent)`,
            }}
          />
          <div
            aria-hidden
            className="pointer-events-none absolute inset-y-0 right-0 w-16"
            style={{
              backgroundImage: `linear-gradient(to left, ${fadeColor}, transparent)`,
            }}
          />
        </>
      ) : null}
    </div>
  );
}
