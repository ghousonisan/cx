import { cx } from "@/lib/cx";
import { Band, Desktop, kit, NextStep, Page, TopBar } from "./kit";
import styles from "./mars-force.module.css";

const LINE = [
  { title: "Distribute", text: "AI-powered oil and gas distribution, in one platform." },
  { title: "Predict", text: "Smart refill prediction, before the customer has to ask." },
  { title: "Deliver", text: "Automated delivery, once the refill is due." },
];

const MENU = ["About Us", "Leadership", "Services", "FAQ", "Careers", "Contact Us"];

const MARKS = Array.from({ length: 61 }, (_, index) => index);
const FILLED = 42;

/** Dial of 61 marks sweeping 240 degrees around the headline. */
function Gauge({ radius, markOf, className }) {
  return (
    <svg
      viewBox={`${-radius} ${-radius} ${radius * 2} ${radius * 1.52}`}
      className={cx(styles.gauge, className)}
      aria-hidden="true"
      data-each="dial"
    >
      {MARKS.map((index) => {
        const { outer = radius, length, width } = markOf(index);
        return (
          <line
            key={index}
            style={{ "--i": index }}
            y1={-outer}
            y2={length - outer}
            transform={`rotate(${index * 4 - 120})`}
            stroke={index < FILLED ? "#3fa535" : "#2a3b2e"}
            strokeWidth={width}
          />
        );
      })}
    </svg>
  );
}

const wideMark = (index) =>
  index % 5 === 0 ? { length: 50, width: 5 } : { outer: 624, length: 26, width: 2.5 };
const narrowMark = (index) => {
  if (index === 30) return { length: 54, width: 5 };
  return index % 5 === 0 ? { length: 16, width: 1.5 } : { outer: 187, length: 8, width: 1 };
};

export default function MarsForceStudy() {
  return (
    <Page className={styles.page}>
      <Band className={styles.hero}>
        <Gauge radius={650} markOf={wideMark} className={kit.wide} />
        <Gauge radius={195} markOf={narrowMark} className={kit.narrow} />
        <TopBar href="https://www.marsforce.in/" visit="Visit marsforce.in" theme={styles} />
        <h1 data-play="mask">
          The refill
          <br />
          knows first.
        </h1>
        <p data-play="fade" style={{ "--wait": "0.5s" }}>
          Smart refill prediction and automated delivery for oil and gas
          distributors, explained on one website.
        </p>
        <Desktop src="mars-force-desktop.webp" bar="browser-bar-soft.svg" alt="Mars Force website on a laptop" eager data-play="switch-on" style={{ "--wait": "0.3s" }} className={styles.heroShot} />
      </Band>

      <Band className={styles.line}>
        <h2 data-play="mask">
          One line, from
          <br />
          tank to doorstep.
        </h2>
        <svg viewBox="0 -20 1440 220" preserveAspectRatio="none" fill="none" data-play="wipe" style={{ "--d": "2s" }} className={styles.pipeWide} aria-hidden="true">
          {[["#3fa535", 34], ["#b9f08a", 6]].map(([stroke, width]) => (
            <path
              key={stroke}
              d="M0 40H300C380 40 380 180 460 180H660C740 180 740 0 820 0H1080C1160 0 1160 140 1240 140H1440"
              stroke={stroke}
              strokeWidth={width}
            />
          ))}
        </svg>
        <svg viewBox="-20 0 80 570" fill="none" data-play="road" style={{ "--d": "2s" }} className={styles.pipe} aria-hidden="true">
          {[["#3fa535", 24], ["#b9f08a", 5]].map(([stroke, width]) => (
            <path
              key={stroke}
              d="M0 0V110C0 170 40 170 40 230V310C40 370 0 370 0 430V570"
              stroke={stroke}
              strokeWidth={width}
            />
          ))}
        </svg>
        <ol data-each="valve" style={{ "--wait": "0.35s", "--gap": "0.5s" }}>
          {LINE.map(({ title, text }) => (
            <li key={title}>
              <span className={styles.valve} />
              <h3>{title}</h3>
              <p>{text}</p>
            </li>
          ))}
        </ol>
      </Band>

      <section className={styles.website}>
        <Desktop src="mars-force-desktop.webp" bar="browser-bar-soft.svg" alt="Mars Force website" data-play="switch-on" className={styles.site} />
      </section>

      <Band className={styles.checks}>
        <header data-play="rise">
          <h2>
            Distributors check
            <br />
            before they call.
          </h2>
          <p>
            So the menu answers the checks, and two buttons take the call: Book a
            Demo and Talk to our Team.
          </p>
        </header>
        <ul data-each="indicator" style={{ "--gap": "0.15s" }}>
          {MENU.map((name) => (
            <li key={name}>
              <h3>{name}</h3>
            </li>
          ))}
        </ul>
      </Band>

      <NextStep title="Selling something technical?" action="Discuss your website" play="mask" theme={styles} />
    </Page>
  );
}
