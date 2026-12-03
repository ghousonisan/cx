import { useEffect, useRef, useState } from "react";

import { benefitIconSets, benefitIcons } from "@/lib/benefit-icons";
import { cx } from "@/lib/cx";
import styles from "./benefit-cards.module.css";
import motion from "./benefit-motion.module.css";

// The design fixes these four looks for every service page: a gradient card, a
// gradient eyebrow in the same family, and one animated 180px line icon.
const looks = [
  {
    icon: "users",
    tint: "#f8fff3",
    stop: 34.135,
    edge: "#8fda57",
    eyebrow: "linear-gradient(to left, #3fae49, #8fda57)",
  },
  {
    icon: "pointer",
    tint: "#fff2e1",
    stop: 33.655,
    edge: "#ffbc64",
    eyebrow: "linear-gradient(to left, #e97735, #ffbc64)",
  },
  {
    icon: "smile",
    tint: "#e9faff",
    stop: 0,
    edge: "#16b3e8",
    eyebrow: "linear-gradient(to left, #006ff7, #16b3e8)",
  },
  {
    icon: "rocket",
    tint: "#fadbff",
    stop: 0,
    edge: "#cb55dd",
    eyebrow: "linear-gradient(to bottom, #1c21ac, #cb55dd)",
  },
];

function BenefitIcon({ name }) {
  const icon = benefitIcons[name];
  return (
    <span
      aria-hidden
      className={cx(styles.icon, icon.wrap && motion[icon.wrap])}
    >
      {icon.layers.map((layer) => (
        <span
          key={layer.cls}
          className={cx(styles.layer, motion[layer.cls])}
          style={{ inset: layer.inset }}
        >
          <span className={styles.layerArt} style={{ inset: layer.inner }}>
            <svg
              viewBox={layer.viewBox}
              preserveAspectRatio="none"
              overflow="visible"
              fill="none"
              className={styles.svg}
            >
              <path
                d={layer.d}
                pathLength={layer.trim ? 1 : undefined}
                stroke={layer.stroke}
                strokeOpacity={layer.opacity}
                strokeWidth={layer.width}
                strokeLinecap={layer.cap}
                strokeLinejoin={layer.join}
              />
            </svg>
          </span>
        </span>
      ))}
    </span>
  );
}

/**
 * "Benefits of …": cards stack and overlap as you scroll, like the home page's
 * services. A card's icon animation plays while that card is on screen, restarting
 * top, and restarts if it scrolls away and comes back.
 */
export function BenefitCards({ title, subtitle, items, slug }) {
  const headingRef = useRef(null);
  const refs = useRef([]);
  const [active, setActive] = useState(() => new Set());

  // The cards pin just below the pinned heading, so they need its real height.
  useEffect(() => {
    const node = headingRef.current;
    if (!node) return undefined;
    const measure = () =>
      document.documentElement.style.setProperty(
        "--benefits-heading-h",
        `${node.offsetHeight}px`,
      );
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(node);
    return () => observer.disconnect();
  }, [slug]);

  useEffect(() => {
    setActive(new Set());
    const cards = refs.current.slice(0, items.length).filter(Boolean);
    let frame = 0;

    const update = () => {
      frame = 0;
      const next = new Set();
      cards.forEach((card, index) => {
        const rect = card.getBoundingClientRect();
        // Play whenever the card is on screen, from the moment it starts to
        // enter, so the icon is already moving as it arrives; leaving the
        // screen resets it so it plays again on every return.
        if (rect.top < window.innerHeight - 40 && rect.bottom > 0) {
          next.add(index);
        }
      });
      setActive((prev) => {
        if (
          prev.size === next.size &&
          [...next].every((index) => prev.has(index))
        ) {
          return prev;
        }
        return next;
      });
    };

    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    // After a refresh the browser restores the scroll position and the layout
    // keeps settling (fonts, images, the measured heading). Re-check then, so a
    // card that is already stacked still starts its animation.
    window.addEventListener("load", schedule);
    window.addEventListener("pageshow", schedule);
    const layoutWatch = new ResizeObserver(schedule);
    layoutWatch.observe(document.body);
    const timers = [100, 400, 900, 1800].map((ms) => setTimeout(schedule, ms));
    return () => {
      if (frame) cancelAnimationFrame(frame);
      timers.forEach(clearTimeout);
      layoutWatch.disconnect();
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      window.removeEventListener("load", schedule);
      window.removeEventListener("pageshow", schedule);
    };
  }, [slug, items]);

  return (
    <>
      <div ref={headingRef} className={styles.heading}>
        <h2 className={styles.headingTitle}>{title}</h2>
        <p className={styles.headingSubtitle}>{subtitle}</p>
      </div>
      <ul className={styles.cards}>
      {items.map((item, index) => {
        const look = looks[index % looks.length];
        return (
          <li
            key={`${slug}-${item.title}`}
            ref={(node) => {
              refs.current[index] = node;
            }}
            className={cx(styles.card, active.has(index) && motion.active)}
            style={{
              zIndex: index + 1,
              backgroundImage: [
                `linear-gradient(to right, #ffffff ${look.stop}%, ${look.tint} 100%)`,
                `linear-gradient(to right, #f8f8f8 0%, ${look.edge} 100%)`,
              ].join(", "),
            }}
          >
            <div className={styles.copy}>
              <p className={styles.eyebrow} style={{ backgroundImage: look.eyebrow }}>
                {item.eyebrow}
              </p>
              <h3 className={styles.title}>{item.title}</h3>
              <p className={styles.body}>{item.body}</p>
            </div>
            <BenefitIcon name={(benefitIconSets[slug] ?? [])[index] ?? look.icon} />
          </li>
        );
      })}
      </ul>
    </>
  );
}
