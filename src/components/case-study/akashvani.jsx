import { cx } from "@/lib/cx";
import { Count } from "./count";
import { Band, cs, NextStep, Page, TopBar } from "./kit";
import styles from "./akashvani.module.css";

const COLOURS = ["#e5252a", "#f7941d", "#ffd400", "#2bb24c", "#1c9ad6", "#7a2e8e"];

const REELS = [
  { image: 1, views: 739563, facts: ["2,50,881", "6,917", "15 seconds"] },
  { image: 2, views: 218207, facts: ["1,37,181", "5,345", "10 seconds"] },
  { image: 3, views: 110999, facts: ["26,844", "208", "12 seconds"] },
];

const FACTS = ["People who watched", "New follows", "Average watch time"];

/** Where each piece of confetti flies to, in design pixels, and its turn in degrees. */
const CONFETTI = [
  [-330, -90, 200], [-270, -170, -160], [-215, -60, 240], [-180, -210, 120], [-130, -120, -220], [-85, -240, 180],
  [-40, -150, -140], [10, -260, 260], [45, -130, -200], [95, -225, 150], [135, -95, -260], [180, -190, 210],
  [225, -70, -150], [265, -160, 230], [310, -40, -190], [-300, 20, 170], [-100, -30, -240], [240, 30, 140],
];

/** Half a rainbow, drawn band by band. Sizes are the design's: one drawing per layout. */
function Rainbow({ radius, band, step, className }) {
  return (
    <svg
      data-each="draw"
      viewBox={`0 0 ${2 * radius} ${radius}`}
      fill="none"
      strokeWidth={band}
      aria-hidden="true"
      className={cx(styles.rainbow, className)}
    >
      {COLOURS.map((colour, index) => {
        const r = radius - band / 2 - index * step;
        return <path key={colour} pathLength={1} stroke={colour} d={`M${radius - r} ${radius}a${r} ${r} 0 0 1 ${2 * r} 0`} />;
      })}
    </svg>
  );
}

function Profile({ name, label }) {
  return (
    <div className={styles.profile}>
      <img src={cs(`akashvani-${name}-head.webp`)} decoding="async" alt={`Akashvani Trichy on Instagram, ${label}`} className={styles[`${name}Head`]} />
      <img src={cs(`akashvani-${name}-grid.webp`)} decoding="async" alt="" className={styles[`${name}Grid`]} />
    </div>
  );
}

export default function AkashvaniStudy() {
  return (
    <Page className={styles.page}>
      <Band className={styles.cover}>
        <TopBar theme={styles} />
        <Rainbow radius={560} band={47} step={54} className={styles.wideOnly} />
        <Rainbow radius={300} band={26} step={30} className={styles.narrowOnly} />
        <p data-play="fade" className={styles.client}>Akashvani Trichy, 102.1 FM</p>
        <h1 data-each="mask" style={{ "--gap": "0.18s" }}>
          <span>939 followers </span>
          <span>
            became <Count value={17652} from={939} wait={0.5} />
          </span>
        </h1>
        <div data-each="burst" aria-hidden="true" className={styles.confetti}>
          {CONFETTI.map(([x, y, turn], index) => (
            <i key={x} style={{ "--x": x, "--y": y, "--turn": `${turn}deg`, background: COLOURS[index % COLOURS.length] }} />
          ))}
        </div>
        <p data-play="fade" style={{ "--wait": "0.5s" }} className={styles.intro}>
          We took a Tamil radio station’s Instagram from noticeboard posts to
          reels from inside the studio.
        </p>
      </Band>

      <Band className={styles.compare}>
        <h2 data-play="mask">The same page, before and after</h2>
        <div className={styles.pages}>
          <div data-play="from-left">
            <strong>939</strong>
            <p>followers at the start</p>
            <Profile name="start" label="at the start" />
          </div>
          <div data-play="coin" style={{ "--wait": "0.7s" }}>
            <strong><Count value={17652} from={939} wait={0.9} /></strong>
            <p>followers now</p>
            <Profile name="now" label="now" />
          </div>
          <div className={styles.growth}>
            <div data-play="pop" style={{ "--wait": "1.3s" }}>
              <strong><Count value={18.8} from={1} digits={1} wait={1.3} /> times</strong>
              <p>the followers it started with</p>
            </div>
            <div data-play="pop" style={{ "--wait": "1.5s" }}>
              <strong><Count value={492} wait={1.5} /> more posts</strong>
              <p>from 4,059 to 4,551</p>
            </div>
          </div>
        </div>
      </Band>

      <Band className={styles.reels}>
        <h2 data-play="mask">Three reels passed one lakh views</h2>
        <p data-play="fade" style={{ "--wait": "0.3s" }}>
          Filmed inside the studio, then shared to Facebook too.
        </p>
        <div className={styles.films}>
          {REELS.map(({ image, views, facts }, index) => {
            const wait = index * 0.25;
            return (
              <article key={image} style={{ "--wait": `${wait}s` }}>
                <img data-play="tune" src={cs(`akashvani-reel-${image}.webp`)} width={180} height={240} alt="An announcer in the Akashvani Trichy studio" loading="lazy" />
                <p data-play="fade" className={styles.views}>
                  <strong><Count value={views} wait={wait} /></strong> views
                </p>
                <dl data-each="wipe">
                  {FACTS.map((fact, row) => (
                    <div key={fact}>
                      <dt>{fact}</dt>
                      <dd>{facts[row]}</dd>
                    </div>
                  ))}
                </dl>
              </article>
            );
          })}
        </div>
      </Band>

      <Band className={styles.totals}>
        <p data-play="pop">
          <strong><Count value={12470} /></strong> new follows from these three reels
        </p>
        <p data-play="pop" style={{ "--wait": "0.2s" }}>
          <strong><Count value={488855} wait={0.2} /></strong> views in 90 days, 24 September to 22 December 2026
        </p>
        <p data-play="pop" style={{ "--wait": "0.4s" }}>
          <strong><Count value={1.9} digits={1} wait={0.4} /> lakh</strong> views in the latest 30 days
        </p>
      </Band>

      <NextStep title="See more of our work" action="Back to portfolio" to="/" play="mask" theme={styles} />
    </Page>
  );
}
