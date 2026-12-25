import { useEffect, useRef, useState } from "react";

import { cx } from "@/lib/cx";
import styles from "./dashboard-activity.module.css";

/**
 * Brings the Mukkani dashboard picture to life. The picture is flat, so this
 * redraws its moving parts (counters, bars, stock, chart, alerts) on top, in
 * the picture's own 2160 x 1414 coordinates. Everything settles on the values
 * in the picture. Place it over the image, inside a positioned parent.
 *
 * With reduced motion the layer is hidden and the plain picture shows.
 */

const TRACK = "#eeeaf4";
const GREEN = "#2c8a3f";
const PURPLE = "#5b2a91";
const AMBER = "#a76b02";
const RED = "#b63b2d";

const COUNTERS = [
  { x: 478, value: 120, colour: PURPLE },
  { x: 902, value: 200, colour: GREEN },
  { x: 1324, value: 10, colour: "#1f6ca8" },
  { x: 1747, value: 15, colour: AMBER },
];

const BARS = [
  { y: 594, width: 522, colour: GREEN },
  { y: 666, width: 522, colour: GREEN },
  { y: 738, width: 365, colour: PURPLE, chip: 162 },
  { y: 810, width: 209, colour: PURPLE, chip: 162 },
  { y: 882, width: 42, colour: AMBER, chip: 128 },
];

const STOCK = [
  { y: 587, filled: 8, colour: GREEN },
  { y: 659, filled: 7, colour: GREEN },
  { y: 731, filled: 2, colour: RED, low: true },
  { y: 803, filled: 5, colour: AMBER },
  { y: 875, filled: 9, colour: GREEN },
];

const COLUMNS = [
  { x: 500, top: 1195 },
  { x: 637, top: 1174 },
  { x: 774, top: 1178 },
  { x: 911, top: 1150 },
  { x: 1047, top: 1140 },
  { x: 1184, top: 1126, colour: PURPLE },
  { x: 1321, top: 1212 },
];

const ALERTS = [1135, 1218, 1300];

const COUNT_DELAY = 500;
const COUNT_TIME = 1400;

export function DashboardActivity({ className }) {
  const ref = useRef(null);
  const [ready, setReady] = useState(false);
  const [live, setLive] = useState(false);

  // Nothing shows until the picture underneath has loaded.
  useEffect(() => {
    const picture = ref.current.parentElement.querySelector("img");
    const show = () => setReady(true);
    if (picture.complete && picture.naturalWidth) {
      show();
      return undefined;
    }
    picture.addEventListener("load", show);
    return () => picture.removeEventListener("load", show);
  }, []);

  // Runs only while on screen, and starts over on every return.
  useEffect(() => {
    if (!ready) return undefined;
    const observer = new IntersectionObserver(
      (entries) => {
        const { isIntersecting, intersectionRatio } = entries.at(-1);
        if (!isIntersecting) setLive(false);
        else if (intersectionRatio >= 0.2) setLive(true);
      },
      { threshold: [0, 0.2] },
    );
    observer.observe(ref.current);
    return () => observer.disconnect();
  }, [ready]);

  // Written straight to the DOM, so counting does not re-render every frame.
  useEffect(() => {
    if (!live) return undefined;
    const numbers = ref.current.querySelectorAll("text");
    const start = performance.now() + COUNT_DELAY;
    let frame = 0;
    const tick = (now) => {
      const t = Math.min(Math.max((now - start) / COUNT_TIME, 0), 1);
      const eased = 1 - (1 - t) ** 3;
      numbers.forEach((node, i) => {
        node.textContent = Math.round(COUNTERS[i].value * eased);
      });
      if (t < 1) frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [live]);

  return (
    <span ref={ref} className={cx(styles.layer, ready && styles.ready, live && styles.live, className)} aria-hidden="true">
      <svg viewBox="0 0 2160 1414" preserveAspectRatio="none">
        {/* Steps aside once the count is done, leaving the picture's numbers. */}
        <g className={styles.counters}>
          {COUNTERS.map(({ x, colour }) => (
            <g key={x}>
              <rect x={x - 6} y={276} width={150} height={72} fill="#ffffff" />
              <text x={x} y={336} fill={colour}>0</text>
            </g>
          ))}
        </g>

        {BARS.map(({ y, width, colour, chip }, i) => (
          <g key={y} style={{ "--i": i }}>
            <rect x={641} y={y - 4} width={529} height={25} fill="#ffffff" />
            <rect x={644} y={y - 1} width={523} height={19} rx={9.5} fill={TRACK} />
            <rect x={644} y={y - 1} width={width} height={19} rx={9.5} fill={colour} className={styles.bar} />
            {chip ? (
              <>
                <svg x={644} y={y - 1} width={width} height={19}>
                  <rect width={90} height={19} rx={9.5} className={styles.sheen} style={{ "--run": `${width}px` }} />
                </svg>
                <rect x={1224} y={y - 14} width={chip} height={46} rx={23} stroke={colour} className={styles.chip} />
              </>
            ) : null}
          </g>
        ))}

        {STOCK.map(({ y, filled, colour, low }, row) => (
          <g key={y} className={low ? styles.low : undefined}>
            {Array.from({ length: filled }, (_, i) => (
              <g key={i} style={{ "--i": row + i }}>
                <rect x={1742.5 + i * 32.4} y={y - 4} width={32} height={39} fill="#ffffff" />
                <rect x={1745 + i * 32.4} y={y - 1} width={27} height={33} rx={7} fill={TRACK} />
                <rect x={1745 + i * 32.4} y={y - 1} width={27} height={33} rx={7} fill={colour} className={styles.cell} />
              </g>
            ))}
          </g>
        ))}

        {COLUMNS.map(({ x, top, colour = "#d9caed" }, i) => (
          <g key={x} style={{ "--i": i }}>
            <rect x={x - 4} y={top - 4} width={92} height={1307 - top} fill="#ffffff" />
            <g className={styles.column}>
              <rect x={x} y={top} width={83} height={1299 - top} rx={14} fill={colour} className={styles.breathe} />
            </g>
          </g>
        ))}

        {ALERTS.map((y, i) => (
          <circle key={y} cx={1575} cy={y} r={27} className={styles.alert} style={{ "--i": i }} />
        ))}
      </svg>
    </span>
  );
}
