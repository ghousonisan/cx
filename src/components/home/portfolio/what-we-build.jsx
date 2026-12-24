import { Link } from "react-router-dom";

import { cx } from "@/lib/cx";
import { art, CAPABILITIES } from "@/lib/portfolio-content";
import shared from "./shared.module.css";
import styles from "./what-we-build.module.css";

export function WhatWeBuild() {
  return (
    <section data-scene className={cx(shared.wrap, styles.section)}>
      <h2 data-move="title" className={styles.title}>
        What We <br />
        Build
      </h2>
      <div className={styles.rows}>
        {CAPABILITIES.map((row, rowIndex) => (
          <div key={row[0].label} className={styles.row}>
            {row.map(({ label, icon, to }, index) => (
              <Link
                key={label}
                to={to}
                data-move="snap"
                className={styles.tag}
                style={{ "--side": index % 2 ? 1 : -1, "--wait": `${0.15 + rowIndex * 0.16 + index * 0.08}s` }}
              >
                <span
                  data-move="spin"
                  className={styles.icon}
                  style={{ maskImage: `url(${art(icon)})`, "--wait": `${0.45 + rowIndex * 0.16 + index * 0.08}s` }}
                  aria-hidden="true"
                />
                {label}
                <img src={art("tag-arrow-white.svg")} alt="" className={styles.arrow} />
              </Link>
            ))}
          </div>
        ))}
      </div>
    </section>
  );
}
