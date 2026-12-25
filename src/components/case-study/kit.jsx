import { useEffect, useRef } from "react";
import { Link } from "react-router-dom";

import { BrowserFrame, PhoneFrame } from "@/components/home/portfolio/shared";
import { cx } from "@/lib/cx";
import { useStartProject } from "@/lib/start-project";
import styles from "./kit.module.css";
import "./play.css";

export { cs } from "./asset";

export const kit = styles;

const SHARES = Array.from({ length: 21 }, (_, step) => step / 20);

/** The animations from play.css that are still to finish on an element. */
const playing = (element) =>
  element.getAnimations().filter(({ animationName, playState }) => animationName?.startsWith("play-") && playState !== "finished");

/**
 * A whole case study. Everything in it marked `data-play` or `data-each` (see play.css)
 * starts once a quarter of it is in view, or it fills a fifth of the screen, and starts
 * over after it has fully left.
 */
export function Page({ className, children }) {
  const ref = useRef(null);

  useEffect(() => {
    const groups = new Map();
    // An animation covers or moves its part, which the observer takes for leaving. So a
    // part stays on until its animation has ended, and is then looked at afresh.
    const start = async (owner, parts) => {
      owner.dataset.on = "";
      await Promise.allSettled(parts.flatMap(playing).map(({ finished }) => finished));
      if (!owner.isConnected) return;
      for (const part of parts) {
        observer.unobserve(part);
        observer.observe(part);
      }
    };
    const seen = new Set();
    const observer = new IntersectionObserver(
      (entries) => {
        const owners = new Set();
        for (const { target, isIntersecting, intersectionRatio, intersectionRect, rootBounds } of entries) {
          const owner = groups.has(target) ? target : target.parentElement;
          const enough = intersectionRatio >= 0.25 || intersectionRect.height >= rootBounds.height * 0.2;
          if (isIntersecting) seen.add(target);
          else seen.delete(target);
          if (isIntersecting && enough && !("on" in owner.dataset)) start(owner, groups.get(owner));
          owners.add(owner);
        }
        for (const owner of owners) {
          if (!groups.get(owner).some((part) => seen.has(part) || playing(part).length)) delete owner.dataset.on;
        }
      },
      { threshold: SHARES },
    );
    for (const element of ref.current.querySelectorAll("[data-play],[data-each]")) {
      // A group is where its children are: some are placed freely, outside its own box.
      const alone = "play" in element.dataset || element instanceof SVGElement;
      const parts = alone ? [element] : [...element.children];
      groups.set(element, parts);
      for (const part of parts) observer.observe(part);
    }
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={ref} className={cx(styles.page, className)}>
      {children}
    </div>
  );
}

/** Full-width band whose content sits between the site-wide page gutters. */
export function Band({ as: Tag = "section", className, children, ...rest }) {
  return (
    <Tag className={cx(styles.wrap, className)} {...rest}>
      {children}
    </Tag>
  );
}

/**
 * Top bar of a case study: back link, optional client logo, link to the live
 * site. `theme` carries the page's own classes for the parts it restyles.
 */
export function TopBar({ logo, href, visit, theme = {} }) {
  return (
    <header className={cx(styles.bar, logo && styles.branded, theme.bar)}>
      {logo ? <div className={cx(styles.logo, theme.logo)}>{logo}</div> : null}
      <Link to="/" className={cx(styles.back, theme.back)}>
        Back to portfolio
      </Link>
      {href ? (
        <a href={href} target="_blank" rel="noopener noreferrer" className={cx(styles.visit, theme.visit)}>
          <span className={styles.wide}>{visit}</span>
          <span className={styles.narrow}>Visit site</span>
        </a>
      ) : null}
    </header>
  );
}

export function Desktop({ className, ...rest }) {
  return <BrowserFrame className={cx(styles.screen, className)} {...rest} />;
}

export function Phone({ className, ...rest }) {
  return <PhoneFrame className={cx(styles.screen, className)} {...rest} />;
}

/** Closing band: a question and the button that opens the enquiry form, or leads to `to`.
    `play` is how the question comes in. */
export function NextStep({ title, action, to, play = "rise", theme = {} }) {
  const { openModal } = useStartProject();
  const [Tag, does] = to ? [Link, { to }] : ["button", { type: "button", onClick: openModal }];

  return (
    <section className={cx(styles.cta, theme.cta)}>
      <h2 data-play={play}>{title}</h2>
      <Tag {...does} data-play="pop" style={{ "--wait": "0.35s" }} className={cx(styles.button, theme.button)}>
        {action}
      </Tag>
    </section>
  );
}
