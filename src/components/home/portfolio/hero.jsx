import { useRef } from "react";

import { DashboardActivity } from "@/components/dashboard-activity";
import { cx } from "@/lib/cx";
import { art } from "@/lib/portfolio-content";
import { useInView } from "@/lib/use-in-view";
import { BrowserFrame, PhoneFrame, Tiles } from "./shared";
import shared from "./shared.module.css";
import styles from "./hero.module.css";

export function PortfolioHero() {
  const screensRef = useRef(null);
  const seen = useInView(screensRef);

  return (
    <section data-scene className={styles.hero}>
      <Tiles count={25} className={styles.tiles} />

      <div className={cx(shared.wrap, styles.inner)}>
        {/* <p className={styles.eyebrow}>OUR PORTFOLIO</p> */}
        <h1 className={styles.title}>
          <span>Real Businesses. </span>
          <span>Real Challenges. </span>
          <span className={styles.accent}>Real Digital Solutions.</span>
        </h1>

        <div ref={screensRef} className={cx(styles.screens, seen && styles.seen)}>
          <div className={cx(styles.screen, styles.dashboard)}>
            <img
              src={art("mock-mukkani.webp")}
              alt="Business dashboard built for Mukkani, shown with sample data"
            />
            {seen ? <DashboardActivity /> : null}
          </div>
          <BrowserFrame
            eager
            src="nesswa-desktop.webp"
            alt="Nesswa online store on a laptop"
            className={cx(styles.screen, styles.store)}
          />
          <PhoneFrame
            eager
            src="mother-terasa-mobile.webp"
            alt="Mother Terasa Group of Institutions website on a phone"
            className={cx(styles.screen, styles.college)}
          />
          <PhoneFrame
            eager
            src="nesswa-mobile.webp"
            alt="Nesswa online store on a phone"
            className={cx(styles.screen, styles.storePhone)}
          />
        </div>
      </div>
    </section>
  );
}
