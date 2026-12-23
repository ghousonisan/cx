import { Link } from "react-router-dom";

import { cx } from "@/lib/cx";
import { art, CAPABILITIES } from "@/lib/portfolio-content";
import shared from "./shared.module.css";
import styles from "./what-we-build.module.css";

export function WhatWeBuild() {
  return (
    <section className={cx(shared.wrap, styles.section)}>
      <h2 className={styles.title}>
        What We <br />
        Build
      </h2>
      <div className={styles.rows}>
        {CAPABILITIES.map((row) => (
          <div key={row[0].label} className={styles.row}>
            {row.map(({ label, icon, to }) => (
              <Link key={label} to={to} className={styles.tag}>
                <span
                  className={styles.icon}
                  style={{ maskImage: `url(${art(icon)})` }}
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
