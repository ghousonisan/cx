import { createContext, useContext } from "react";
import { cx } from "@/lib/cx";
import styles from "./marquee.module.css";

const MarqueeCopyContext = createContext(false);

/**
 * True inside the duplicated (decorative) copy of a marquee's children.
 * Links there stay clickable but should use tabIndex={-1} so keyboard users
 * don't tab through every item twice.
 */
export function useIsMarqueeCopy() {
  return useContext(MarqueeCopyContext);
}

/**
 * Infinite horizontal strip used by the client logo row, the tech-stack row
 * and the testimonial row. The children are rendered twice and the track is
 * translated by -50%, so the loop is seamless.
 */
export function Marquee({
  children,
  duration = 40,
  gap = 80,
  className,
  fadeColor,
}) {
  return (
    <div
      className={cx(styles.viewport, className)}
      style={{
        "--marquee-duration": `${duration}s`,
        "--marquee-gap": `${gap}px`,
        "--marquee-fade": fadeColor,
      }}
    >
      <div className={styles.track}>
        <div className={styles.group}>{children}</div>
        <div className={styles.group} aria-hidden>
          <MarqueeCopyContext.Provider value>{children}</MarqueeCopyContext.Provider>
        </div>
      </div>

      {fadeColor ? (
        <>
          <span aria-hidden className={styles.fadeLeft} />
          <span aria-hidden className={styles.fadeRight} />
        </>
      ) : null}
    </div>
  );
}
