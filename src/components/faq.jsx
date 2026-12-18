import { cx } from "@/lib/cx";
import { useId, useState } from "react";

import { asset } from "@/lib/assets";

import styles from "./faq.module.css";

/** The orange elbow arrow beside an open answer. It draws itself from the dot
 * to the arrowhead, as in the design's motion (2s loop, drawn in the first 25%). */
function AnswerArrow() {
  const id = useId();
  return (
    <span aria-hidden className={styles.arrow}>
      <svg
        viewBox="0 0 31.9532 27.4313"
        width="31.9532"
        height="27.4313"
        fill="none"
        className={styles.arrowSvg}
      >
        <defs>
          <linearGradient
            id={`${id}-fill`}
            x1="15.7797"
            y1="0"
            x2="15.7797"
            y2="22.098"
            gradientUnits="userSpaceOnUse"
          >
            <stop stopColor="#E97735" />
            <stop offset="1" stopColor="#FFBC64" />
          </linearGradient>
          <mask id={`${id}-mask`} maskUnits="userSpaceOnUse">
            <path
              d="M5.33 22.1H20.2C23.9 22.1 26.2 19.8 26.2 16V0"
              pathLength="1"
              stroke="#fff"
              strokeWidth="14"
              strokeLinecap="round"
              strokeLinejoin="round"
              className={styles.arrowDraw}
            />
          </mask>
        </defs>
        <path
          mask={`url(#${id}-mask)`}
          fill={`url(#${id}-fill)`}
          d="M26.2029 16.0141L25.2029 16.0179L26.2029 16.0141ZM5.33333 22.098L5.33742 23.098L20.2316 23.0371L20.2275 22.0371L20.2234 21.0371L5.32925 21.098L5.33333 22.098ZM26.2029 16.0141L27.2029 16.0102L27.1759 8.99608L26.1759 8.99993L25.1759 9.00379L25.2029 16.0179L26.2029 16.0141ZM20.2275 22.0371L20.2316 23.0371C24.0969 23.0213 27.2178 19.8755 27.2029 16.0102L26.2029 16.0141L25.2029 16.0179C25.2136 18.7789 22.9844 21.0259 20.2234 21.0371L20.2275 22.0371ZM0 22.098C0 25.0435 2.38781 27.4313 5.33333 27.4313C8.27885 27.4313 10.6667 25.0435 10.6667 22.098C10.6667 19.1525 8.27885 16.7647 5.33333 16.7647C2.38781 16.7647 0 19.1525 0 22.098ZM26.1412 0L20.4063 10.0222L31.9532 9.97768L26.1412 0Z"
        />
      </svg>
    </span>
  );
}

/**
 * Figma "DROPDOWN" list: questions separated by hairlines, all closed to start
 * with. One answer is open at a time: its row turns light grey, the chevron
 * flips and the answer slides open beside the drawn elbow arrow.
 */
export function Faq({ items, visible = true }) {
  const [open, setOpen] = useState(null);

  return (
    <ul className={cx(styles.list, visible && styles.listVisible)}>
      {items.map((item, index) => {
        const expanded = open === index;
        const panelId = `faq-panel-${index}`;
        return (
          <li
            key={item.question}
            className={cx(styles.item, expanded && styles.itemOpen)}
            style={{ "--faq-delay": `${index * 80}ms` }}
          >
            <h3>
              <button
                type="button"
                aria-expanded={expanded}
                aria-controls={panelId}
                onClick={() => setOpen(expanded ? null : index)}
                className={styles.trigger}
              >
                <span className={styles.question}>{item.question}</span>
                <img
                  src={asset.arrowDown01}
                  alt=""
                  className={cx(
                    styles.chevron,
                    expanded && styles.chevronOpen,
                  )}
                />
              </button>
            </h3>
            <div
              id={panelId}
              role="region"
              className={cx(styles.panel, expanded && styles.panelOpen)}
              inert={expanded ? undefined : true}
            >
              <div className={styles.panelClip}>
                <div className={styles.answer}>
                  <AnswerArrow />
                  <p className={styles.answerText}>{item.answer}</p>
                </div>
              </div>
            </div>
          </li>
        );
      })}
    </ul>
  );
}
