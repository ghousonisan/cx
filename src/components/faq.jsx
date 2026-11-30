import { cx } from "@/lib/cx";
import { useState } from "react";

import { asset } from "@/lib/assets";

import styles from "./faq.module.css";

/** Figma "DROPDOWN" component — an accordion list of questions. */
export function Faq({ items }) {
  const [open, setOpen] = useState(0);

  return (
    <ul className={styles.list}>
      {items.map((item, index) => {
        const expanded = open === index;
        return (
          <li key={item.question} className={styles.item}>
            <h3>
              <button
                type="button"
                aria-expanded={expanded}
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
            {expanded ? <p className={styles.answer}>{item.answer}</p> : null}
          </li>
        );
      })}
    </ul>
  );
}
