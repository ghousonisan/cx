import { Fragment, useEffect, useState } from "react";

import { cx } from "@/lib/cx";
import { FILTERS } from "@/lib/portfolio-content";
import { Branding } from "./branding";
import { Ecommerce, StoreDashboard } from "./ecommerce";
import { Logos } from "./logos";
import { Marketing } from "./marketing";
import { MobileApps } from "./mobile-apps";
import { Software } from "./software";
import { Websites } from "./websites";
import { Closing } from "./closing";
import shared from "./shared.module.css";
import styles from "./explorer.module.css";

const FADE_MS = 250;

const SECTIONS = [
  { id: "software", category: "software", Section: Software },
  { id: "stores", category: "e-commerce", Section: Ecommerce },
  { id: "store-dashboard", category: "e-commerce", Section: StoreDashboard },
  { id: "mobile-apps", category: "mobile-apps", Section: MobileApps },
  { id: "websites", category: "websites", Section: Websites },
  { id: "branding", category: "branding", Section: Branding },
  { id: "logos", category: "branding", Section: Logos },
  { id: "marketing", category: "marketing", Section: Marketing },
];

const matches = (filter, category) => filter === "all" || filter === category;

export function Explorer() {
  // `active` is the pressed tab; `shown` follows once the old sections have
  // faded, and only then does the page close the gap.
  const [active, setActive] = useState("all");
  const [shown, setShown] = useState("all");

  useEffect(() => {
    if (active === shown) return undefined;
    const timer = setTimeout(() => setShown(active), FADE_MS);
    return () => clearTimeout(timer);
  }, [active, shown]);

  const select = (event, id) => {
    setActive(id);
    // Bring a half-hidden tab into view without moving the page.
    const tab = event.currentTarget;
    const strip = tab.parentElement;
    strip.scrollTo({
      left: tab.offsetLeft - (strip.clientWidth - tab.clientWidth) / 2,
      behavior: "smooth",
    });
  };

  return (
    <>
      <div className={styles.explorer}>
        <section data-scene className={cx(shared.wrap, styles.intro)}>
          <div>
            <p data-move="fade" className={styles.eyebrow}>SELECTED WORK</p>
            <h2>
              {["Explore", "Our", "Projects"].map((word, index) => (
                <Fragment key={word}>
                  <span data-move="word" className={styles.word} style={{ "--i": index }}>{word}</span>{" "}
                </Fragment>
              ))}
            </h2>
          </div>
          <p data-move="fade" className={styles.lead} style={{ "--wait": "0.35s" }}>
            Discover how we’ve helped businesses across different industries
            solve challenges through technology and design.
          </p>
        </section>

        <div className={cx(shared.wrap, styles.bar)}>
          <div data-scene className={styles.filters} role="group" aria-label="Filter projects by type">
            {FILTERS.map(({ id, label }, index) => (
              <button
                key={id}
                type="button"
                data-move="chip"
                style={{ "--i": index }}
                aria-pressed={active === id}
                className={cx(styles.filter, active === id && styles.active)}
                onClick={(event) => select(event, id)}
              >
                {label}
              </button>
            ))}
          </div>
        </div>

        <div>
          {SECTIONS.map(({ id, category, Section }) => (
            <div
              key={id}
              hidden={!matches(shown, category)}
              className={cx(styles.result, !matches(active, category) && styles.leaving)}
            >
              <Section />
            </div>
          ))}
        </div>
      </div>

      <Closing onGrey={matches(shown, "marketing")} />
    </>
  );
}
