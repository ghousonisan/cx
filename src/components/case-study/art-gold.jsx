import { SampleTag } from "@/components/home/portfolio/shared";
import { art } from "@/lib/portfolio-content";
import { cx } from "@/lib/cx";
import { Band, Desktop, kit, NextStep, Phone, TopBar } from "./kit";
import styles from "./art-gold.module.css";

const STEPS = [
  { title: "Estimate", text: "Check the gold value online before deciding anything." },
  { title: "Request a home visit", text: "Send the request. The team comes to the doorstep." },
  { title: "Sell your old gold", text: "Valued and collected at the door." },
];

const FEATURES = [
  { title: "Buy gold", text: "From the phone." },
  { title: "Sell gold", text: "Turn old gold into value." },
  { title: "Chit", text: "Monthly saving, tracked in one place." },
];

export default function ArtGoldStudy() {
  return (
    <div className={cx(kit.page, styles.page)}>
      <Band className={styles.hero}>
        <TopBar href="https://artgold.in/" visit="Visit artgold.in" theme={styles} />
        <h1>
          Old gold,
          <br />
          weighed at
          <br />
          your door.
        </h1>
        <p>
          ART Gold Exchange buys gold without the trip to the shop. The website
          books the visit.
        </p>
        <div className={styles.coin}>
          <Phone src="art-gold-mobile.webp" alt="ART Gold website on a phone" eager className={styles.coinPhone} />
        </div>
      </Band>

      <Band className={styles.steps}>
        <h2>Stay home. The scale comes to you.</h2>
        <ol>
          {STEPS.map(({ title, text }, index) => (
            <li key={title}>
              <span className={styles.number}>{index + 1}</span>
              <h3>{title}</h3>
              <p>{text}</p>
            </li>
          ))}
        </ol>
      </Band>

      <section className={styles.languages}>
        <div className={styles.language}>
          <h2>English</h2>
          <p>The same page, in the language the seller is easy with.</p>
        </div>
        <div className={styles.language}>
          <h2 lang="ta">தமிழ்</h2>
          <p>One switch in the header changes the language.</p>
        </div>
        <Desktop src="art-gold-desktop.webp" bar="browser-bar-soft.svg" alt="ART Gold website on a laptop" className={styles.site} />
      </section>

      <Band className={styles.app}>
        <h2>
          Buy, sell and save
          <br />
          from one app.
        </h2>
        <ul>
          {FEATURES.map(({ title, text }) => (
            <li key={title}>
              <h3>{title}</h3>
              <p>{text}</p>
            </li>
          ))}
        </ul>
        <SampleTag />
        <div className={styles.phones}>
          <img src={art("mock-art-buy.webp")} alt="ART app buying gold, sample data" loading="lazy" />
          <img src={art("mock-art-chit.webp")} alt="ART app gold chit, sample data" loading="lazy" />
        </div>
      </Band>

      <NextStep title="Does your service travel?" action="Discuss your website and app" theme={styles} />
    </div>
  );
}
