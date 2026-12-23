import { cx } from "@/lib/cx";
import { Band, Desktop, kit, NextStep, Phone, TopBar } from "./kit";
import styles from "./the-roy.module.css";

const COURSES = [
  { course: "To begin", title: "See the place", label: "Gallery", text: "Gallery and ambience, before anything else" },
  { course: "The main", title: "Read the menu", label: "Menu", text: "Multi-cuisine, sorted the way a guest orders" },
  { course: "To finish", title: "Reserve a table", label: "Reserve Table", text: "The gold button on every first screen" },
  { course: "On the way out", title: "Find the door, or open one", label: "Franchise", text: "Directions for guests, franchise for partners" },
];

export default function TheRoyStudy() {
  return (
    <div className={cx(kit.page, styles.page)}>
      <TopBar href="https://theroyrestaurants.com/" visit="Visit theroyrestaurants.com" theme={styles} />
      <Band className={styles.hero}>
        <p className={styles.kind}>Fine Dine Restaurant, Trichy</p>
        <h1>THE ROY</h1>
        <p className={styles.italic}>
          A website that begins the evening
          <br />
          before the guest arrives.
        </p>
        <hr />
      </Band>

      <section className={styles.menu}>
        <div className={styles.card}>
          <h2>The website, served in courses</h2>
          <ul>
            {COURSES.map(({ course, title, label, text }) => (
              <li key={course}>
                <span className={styles.label}>{label}</span>
                <p className={styles.italic}>{course}</p>
                <h3>{title}</h3>
                <p>{text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <Band className={styles.website}>
        <h2>
          Low light, gold type,
          <br />
          one dish in focus.
        </h2>
        <p>
          The site keeps the mood of the dining room: dark walls, warm metal and
          very few words.
        </p>
        <div className={styles.screens}>
          <Desktop src="the-roy-desktop.webp" alt="The Roy website on a laptop" className={styles.desktop} />
          <Phone src="the-roy-mobile.webp" alt="The Roy website on a phone" className={styles.mobile} />
        </div>
      </Band>

      <Band className={styles.tap}>
        <h2>
          The table is
          <br />
          one tap away.
        </h2>
        <p>
          On a phone, Reserve a Table and Get Directions sit in the first
          screen, under the name.
        </p>
        <Phone src="the-roy-mobile.webp" alt="Reserve a Table on the first screen" className={styles.tapPhone} />
      </Band>

      <NextStep title="Opening a dining room?" action="Discuss your website" theme={{ cta: cx(styles.cta, styles.italicTitle) }} />
    </div>
  );
}
