import { Link } from "react-router-dom";

import { cx } from "@/lib/cx";
import { art } from "@/lib/portfolio-content";
import { CountUp } from "./count-up";
import shared from "./shared.module.css";
import styles from "./results.module.css";

/** Conversations started from Meta ads, one bar per report, Feb to Nov 2026. */
const CHATS = [94, 544, 430, 1186, 902, 716, 390, 1330];
const LABELLED = [0, CHATS.length - 1];

const RAINBOW = [1, 2, 3, 4, 5, 6];

const GREEN = "#2bb24c";
const ORANGE = "#f7941d";
const RED = "#e5252a";
const BLUE = "#1c9ad6";
const PURPLE = "confetti-purple.svg";
const YELLOW = "confetti-yellow.svg";

/** Centre x, centre y, colour or dot image, turn in degrees. */
const CONFETTI_WIDE = [
  [125.7, 296, PURPLE], [470.6, 258.7, BLUE, -25], [32.2, 396.3, GREEN, -66],
  [462.9, 203.9, YELLOW], [445.3, 110.3, ORANGE, 51], [516, 154.2, RED, 22],
  [415.7, 162.8, PURPLE], [540.2, 98.1, BLUE, 0], [574.7, 294.4, GREEN, -57],
  [325.3, 147.7, YELLOW], [515.8, 334.1, ORANGE, -36], [344.4, 203.9, RED, -13],
  [221.2, 288.9, PURPLE], [398.8, 270.4, BLUE, 69], [24.8, 341.5, GREEN, -53],
  [562.8, 375.8, YELLOW], [119.5, 402.5, ORANGE, -74], [567.3, 181.7, RED, 6],
  [75.9, 317.6, PURPLE], [517.9, 276.9, BLUE, 66], [354.1, 294.4, GREEN, 30],
  [145.5, 367, YELLOW], [320, 242.4, ORANGE, -79], [513.7, 222.3, RED, -17],
];

const CONFETTI_NARROW = [
  [232.4, 161.7, GREEN, 26], [262.2, 226.8, YELLOW], [198.4, 183.1, ORANGE, 18],
  [295.3, 274.3, RED, 56], [225.7, 244.2, PURPLE], [233.5, 308.8, BLUE, 28],
  [327.9, 322.8, GREEN, 13], [348.4, 285.7, YELLOW], [58.2, 355.9, ORANGE, 77],
  [179.6, 270.1, RED, -75], [336.3, 359.1, PURPLE], [349.1, 222.8, BLUE, -57],
  [302.2, 168.4, GREEN, -21], [51.7, 296.1, YELLOW], [289.2, 317.7, ORANGE, -23],
  [132.9, 270.1, RED, 1],
];

/** `guns`: where the two party poppers stand, left and right. */
function Confetti({ pieces, guns, className }) {
  return (
    <div className={className}>
      {pieces.map(([x, y, look, turn], index) => {
        const [left, right, oy] = guns;
        const ox = x < (left + right) / 2 ? left : right;
        const place = { "--x": x, "--y": y, "--ox": ox, "--oy": oy, "--i": index, "--wait": "0.95s" };
        return look.endsWith(".svg") ? (
          <img key={`${x} ${y}`} src={art(look)} alt="" data-move="burst" className={styles.dot} style={place} />
        ) : (
          <span
            key={`${x} ${y}`}
            data-move="burst"
            className={styles.strip}
            style={{ ...place, background: look, rotate: `${turn}deg` }}
          />
        );
      })}
    </div>
  );
}

function Details({ client, slug }) {
  return (
    <Link to={`/case-studies/${slug}`} aria-label={`More details: ${client}`} className={cx(shared.pill, styles.button)}>
      More details
    </Link>
  );
}

export function Ak57Result() {
  return (
    <article data-scene className={cx(styles.card, styles.ak57)}>
      <div className={styles.inner}>
        <div className={styles.bars} aria-hidden="true">
          {CHATS.map((chats, index) => (
            <span key={chats} data-move="bar" style={{ "--i": index, "--share": chats / Math.max(...CHATS) }}>
              {LABELLED.includes(index) ? <b>{chats.toLocaleString("en-IN")}</b> : null}
            </span>
          ))}
        </div>
        <div className={styles.top}>
          <p className={styles.client}>AK57 Mens World</p>
          <span className={styles.tag}>Meta ads result</span>
        </div>
        <h3>
          94 to <CountUp from={94} to={1330} /> <br />
          chats a month
        </h3>
        <p className={styles.note}>From Meta ads, February to November 2026</p>
        <Details client="AK57 Mens World" slug="ak57-meta-ads" />
      </div>
    </article>
  );
}

export function AkashvaniResult() {
  return (
    <article data-scene className={cx(styles.card, styles.akashvani)}>
      <div className={styles.inner}>
        <div className={styles.party} aria-hidden="true">
          {RAINBOW.map((arc, index) => (
            <img key={arc} src={art(`rainbow-${arc}.svg`)} alt="" data-move="arc" className={styles.arc} style={{ "--i": index }} />
          ))}
          <Confetti pieces={CONFETTI_WIDE} guns={[60, 552, 450]} className={styles.confettiWide} />
          <Confetti pieces={CONFETTI_NARROW} guns={[36, 336, 382]} className={styles.confettiNarrow} />
          <span data-move="popper" className={cx(styles.popper, styles.popperLeft)} style={{ "--wait": "0.7s" }}>
            <img src={art("popper-left.svg")} alt="" />
          </span>
          <span data-move="popper" className={cx(styles.popper, styles.popperRight)} style={{ "--wait": "0.7s" }}>
            <img src={art("popper-right.svg")} alt="" />
          </span>
        </div>
        <div className={styles.top}>
          <p className={styles.client}>
            Akashvani Trichy<span className={styles.extra}>, 102.1 FM</span>
          </p>
          <span className={styles.tag}>
            Social media<span className={styles.extra}> result</span>
          </span>
        </div>
        <h3>
          <CountUp from={939} to={17652} />
        </h3>
        <p className={styles.note}>Instagram followers, up from 939</p>
        <Details client="Akashvani Trichy" slug="akashvani-trichy" />
      </div>
    </article>
  );
}
