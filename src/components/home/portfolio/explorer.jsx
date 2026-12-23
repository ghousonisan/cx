import { useEffect, useRef, useState } from "react";

import { cx } from "@/lib/cx";
import { FILTERS } from "@/lib/portfolio-content";
import { Branding } from "./branding";
import { Ecommerce, StoreDashboard } from "./ecommerce";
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
  { id: "marketing", category: "marketing", Section: Marketing },
];

const matches = (filter, category) => filter === "all" || filter === category;

export function Explorer() {
  // `active` is the pressed tab; `shown` follows once the old sections have
  // faded, and only then does the page close the gap.
  const [active, setActive] = useState("all");
  const [shown, setShown] = useState("all");
  const resultsRef = useRef(null);
  const barRef = useRef(null);

  useEffect(() => {
    if (active === shown) return undefined;
    const timer = setTimeout(() => setShown(active), FADE_MS);
    return () => clearTimeout(timer);
  }, [active, shown]);

  // Filtering from far down the page would otherwise leave the reader past
  // the end of the shorter list.
  const firstRun = useRef(true);
  useEffect(() => {
    if (firstRun.current) {
      firstRun.current = false;
      return;
    }
    // Where the bar rests when stuck, not where it is now: near the end of a
    // short list its container pushes it off the top.
    const bar = barRef.current;
    const barBottom = parseFloat(getComputedStyle(bar).top) + bar.offsetHeight;
    const top = resultsRef.current.getBoundingClientRect().top;
    if (top < barBottom) {
      window.scrollTo({ top: window.scrollY + top - barBottom, behavior: "instant" });
    }
  }, [shown]);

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
        <section className={cx(shared.wrap, styles.intro)}>
          <div>
            <p className={styles.eyebrow}>SELECTED WORK</p>
            <h2>Explore Our Projects</h2>
          </div>
          <p className={styles.lead}>
            Discover how we’ve helped businesses across different industries
            solve challenges through technology and design.
          </p>
        </section>

        <div ref={barRef} className={cx(shared.wrap, styles.bar)}>
          <div className={styles.filters} role="group" aria-label="Filter projects by type">
            {FILTERS.map(({ id, label }) => (
              <button
                key={id}
                type="button"
                aria-pressed={active === id}
                className={cx(styles.filter, active === id && styles.active)}
                onClick={(event) => select(event, id)}
              >
                {label}
              </button>
            ))}
          </div>
        </div>

        <div ref={resultsRef}>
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
