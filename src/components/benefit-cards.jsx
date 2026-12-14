import { useEffect, useLayoutEffect, useRef, useState } from "react";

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
  const wrapRef = useRef(null);
  const headingRef = useRef(null);
  const refs = useRef([]);
  const [active, setActive] = useState(() => new Set());

  // The cards pin just below the pinned heading, so they need its real height,
  // and --benefits-tail stops the heading track right above the last card so
  // both scroll up together at the end instead of overlapping.
  useLayoutEffect(() => {
    const wrapNode = wrapRef.current;
    const headingNode = headingRef.current;
    const lastCardNode = refs.current[items.length - 1];
    if (!wrapNode || !headingNode || !lastCardNode) return undefined;

    const measure = () => {
      const headingH = headingNode.offsetHeight;
      document.documentElement.style.setProperty(
        "--benefits-heading-h",
        `${headingH}px`,
      );

      const headingTop =
        parseFloat(window.getComputedStyle(headingNode).top) || 0;
      const cardTop =
        parseFloat(window.getComputedStyle(lastCardNode).top) || 0;
      const pinnedGap = Math.max(0, cardTop - (headingTop + headingH));
      const tail = pinnedGap + lastCardNode.offsetHeight;

      wrapNode.style.setProperty("--benefits-tail", `${tail}px`);
    };

    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(headingNode);
    observer.observe(lastCardNode);
    window.addEventListener("resize", measure);
    return () => {
      observer.disconnect();
      window.removeEventListener("resize", measure);
    };
  }, [slug, items]);

  // Play each benefit card's icon animation when that card reaches 50% of the
  // viewport, and reset once it completely leaves so it replays on every visit.
  useEffect(() => {
    const cards = refs.current.slice(0, items.length).filter(Boolean);
    if (cards.length === 0) return undefined;

    const triggerObserver = new IntersectionObserver(
      (entries) => {
        setActive((prev) => {
          const next = new Set(prev);
          for (const entry of entries) {
            if (entry.isIntersecting) {
              next.add(Number(entry.target.dataset.cardIndex));
            }
          }
          return next.size === prev.size ? prev : next;
        });
      },
      { threshold: 0, rootMargin: "0px 0px -50% 0px" },
    );

    const resetObserver = new IntersectionObserver(
      (entries) => {
        setActive((prev) => {
          const next = new Set(prev);
          for (const entry of entries) {
            if (!entry.isIntersecting) {
              next.delete(Number(entry.target.dataset.cardIndex));
            }
          }
          return next.size === prev.size ? prev : next;
        });
      },
      { threshold: 0, rootMargin: "0px" },
    );

    for (const card of cards) {
      triggerObserver.observe(card);
      resetObserver.observe(card);
    }

    return () => {
      triggerObserver.disconnect();
      resetObserver.disconnect();
      setActive(new Set());
    };
  }, [slug, items]);

  return (
    <div ref={wrapRef} className={styles.wrap}>
      <div aria-hidden className={styles.headingSlot} />
      <div className={styles.headingTrack}>
        <div ref={headingRef} className={styles.heading}>
          <h2 className={styles.headingTitle}>{title}</h2>
          <p className={styles.headingSubtitle}>{subtitle}</p>
        </div>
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
            data-card-index={index}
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
    </div>
  );
}
