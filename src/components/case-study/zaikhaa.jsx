import { cx } from "@/lib/cx";
import { Band, cs, Desktop, kit, NextStep, Phone, TopBar } from "./kit";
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
    <div className={cx(kit.page, styles.page)}>
      <Band className={styles.hero}>
        <TopBar href={URL} visit="Visit zaikhaarestaurants.com" theme={styles} />
        <div aria-hidden="true">
          <span className={cx(styles.ring, styles.r1)} />
          <span className={cx(styles.ring, styles.r2)} />
          <span className={cx(styles.ring, styles.r3)} />
          <span className={cx(styles.ring, styles.r4)} />
        </div>
        <h1>
          Many kitchens,
          <br />
          one table.
        </h1>
        <p>The website for Zaikhaa, a Pan Indian restaurant.</p>
        <img src={cs("dish-1.webp")} alt="" className={cx(styles.dish, styles.d1)} />
        <img src={cs("dish-1.webp")} alt="" className={cx(styles.dish, styles.d3)} />
        <img src={cs("dish-2.webp")} alt="" className={cx(styles.dish, styles.d2)} />
      </Band>

      <Band className={styles.plate}>
        <h2>What the visitor came for, set around one plate.</h2>
        <div className={styles.plateScreen}>
          <Phone src="zaikhaa-mobile.webp" alt="Zaikhaa website on a phone" className={styles.platePhone} />
        </div>
        <ul className={styles.items}>
          {ITEMS.map(({ title, text }) => (
            <li key={title}>
              <h3>{title}</h3>
              <p>{text}</p>
            </li>
          ))}
        </ul>
      </Band>

      <Band className={styles.website}>
        <Desktop src="zaikhaa-desktop.webp" alt="Zaikhaa website on a laptop" className={styles.site} />
      </Band>

      <section className={styles.guests}>
        <div className={styles.guest}>
          <h2>
            Some come
            <br />
            for dinner.
          </h2>
          <p>They get the menu first, with the food in full colour.</p>
          <a href={URL} target="_blank" rel="noopener noreferrer" className={styles.pill}>Explore Menu</a>
        </div>
        <div className={styles.guest}>
          <h2>
            Some come
            <br />
            for a branch.
          </h2>
          <p>
            Franchise Enquiry stays in the header on every page, away from the
            diners.
          </p>
          <a href={URL} target="_blank" rel="noopener noreferrer" className={styles.pill}>Franchise Enquiry</a>
        </div>
      </section>

      <NextStep title="What are you serving?" action="Discuss your website" theme={styles} />
    </div>
  );
}
