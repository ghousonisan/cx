import { Link } from "react-router-dom";

import { PrimaryButton } from "@/components/ui";
import { cx } from "@/lib/cx";
import { useStartProject } from "@/lib/start-project";
import { Tiles } from "./shared";
import shared from "./shared.module.css";
import styles from "./closing.module.css";

/** `onGrey`: the section above it is grey, so the rounded top shows grey. */
export function Closing({ onGrey }) {
  const { openModal } = useStartProject();

  return (
    <>
      <div className={cx(styles.outer, onGrey && styles.onGrey)}>
        <section data-scene className={cx(shared.wrap, styles.section)}>
          <Tiles count={15} className={styles.tiles} />
          <div className={styles.inner}>
            <h2 data-move="title" style={{ "--time": "1.3s" }}>
              Your Business <br />
              Could Be Next.
            </h2>
            <p data-move="fade" style={{ "--wait": "0.3s" }}>
              Tell us what slows your business down. We’ll help you find a
              better way to work through technology and design.
            </p>
            <div data-move="fade" className={styles.buttons} style={{ "--wait": "0.5s" }}>
              <PrimaryButton onClick={() => openModal()} className={styles.button}>
                Let’s Discuss Your Project
              </PrimaryButton>
              <Link to="/contact" className={cx(styles.button, styles.outlined)}>
                Contact Us
              </Link>
            </div>
          </div>
        </section>
      </div>
      {/* Runs the navy on behind the footer's rounded top. */}
      <div className={styles.underFooter} aria-hidden="true" />
    </>
  );
}
