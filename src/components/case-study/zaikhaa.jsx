import { cx } from "@/lib/cx";
import { Band, cs, Desktop, NextStep, Page, Phone, TopBar } from "./kit";
import styles from "./zaikhaa.module.css";

const URL = "https://zaikhaarestaurants.com/";

const ITEMS = [
  { title: "Our Menu", text: "Everything on the table, one tap in" },
  { title: "Explore Menu", text: "The one button in the first screen" },
  { title: "Franchise Enquiry", text: "A separate door for business partners" },
  { title: "Contact", text: "Find the restaurant, call the restaurant" },
];

export default function ZaikhaaStudy() {
  return (
    <Page className={styles.page}>
      <Band className={styles.hero}>
        <TopBar href={URL} visit="Visit zaikhaarestaurants.com" theme={styles} />
        <div aria-hidden="true" data-each="ripple">
          <span className={cx(styles.ring, styles.r1)} />
          <span className={cx(styles.ring, styles.r2)} />
          <span className={cx(styles.ring, styles.r3)} />
          <span className={cx(styles.ring, styles.r4)} />
        </div>
        <h1 data-play="mask">
          Many kitchens,
          <br />
          one table.
        </h1>
        <p data-play="fade" style={{ "--wait": "0.5s" }}>The website for Zaikhaa, a Pan Indian restaurant.</p>
        <img src={cs("dish-1.webp")} alt="" data-play="serve" style={{ "--wait": "0.35s" }} className={cx(styles.dish, styles.d1)} />
        <img src={cs("dish-1.webp")} alt="" data-play="serve" style={{ "--wait": "0.65s" }} className={cx(styles.dish, styles.d3)} />
        <img src={cs("dish-2.webp")} alt="" data-play="serve" style={{ "--wait": "0.5s" }} className={cx(styles.dish, styles.d2)} />
      </Band>

      <Band className={styles.plate}>
        <h2 data-play="wipe">What the visitor came for, set around one plate.</h2>
        <div data-play="pop" className={styles.plateScreen}>
          <Phone src="zaikhaa-mobile.webp" alt="Zaikhaa website on a phone" className={styles.platePhone} />
        </div>
        <ul data-each="pop" style={{ "--wait": "0.35s", "--gap": "0.18s" }} className={styles.items}>
          {ITEMS.map(({ title, text }) => (
            <li key={title}>
              <h3>{title}</h3>
              <p>{text}</p>
            </li>
          ))}
        </ul>
      </Band>

      <Band className={styles.website}>
        <Desktop src="zaikhaa-desktop.webp" alt="Zaikhaa website on a laptop" data-play="frame" className={styles.site} />
      </Band>

      <section className={styles.guests}>
        <div className={styles.guest}>
          <h2 data-play="from-left">
            Some come
            <br />
            for dinner.
          </h2>
          <p data-play="fade" style={{ "--wait": "0.3s" }}>They get the menu first, with the food in full colour.</p>
          <a href={URL} target="_blank" rel="noopener noreferrer" data-play="pop" style={{ "--wait": "0.45s" }} className={styles.pill}>Explore Menu</a>
        </div>
        <div className={styles.guest}>
          <h2 data-play="from-right">
            Some come
            <br />
            for a branch.
          </h2>
          <p data-play="fade" style={{ "--wait": "0.3s" }}>
            Franchise Enquiry stays in the header on every page, away from the
            diners.
          </p>
          <a href={URL} target="_blank" rel="noopener noreferrer" data-play="pop" style={{ "--wait": "0.45s" }} className={styles.pill}>Franchise Enquiry</a>
        </div>
      </section>

      <NextStep title="What are you serving?" action="Discuss your website" play="mask" theme={styles} />
    </Page>
  );
}
