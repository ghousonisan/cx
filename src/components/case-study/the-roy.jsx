import { cx } from "@/lib/cx";
import { Band, Desktop, NextStep, Page, Phone, TopBar } from "./kit";
import styles from "./the-roy.module.css";

const COURSES = [
  { course: "To begin", title: "See the place", label: "Gallery", text: "Gallery and ambience, before anything else" },
  { course: "The main", title: "Read the menu", label: "Menu", text: "Multi-cuisine, sorted the way a guest orders" },
  { course: "To finish", title: "Reserve a table", label: "Reserve Table", text: "The gold button on every first screen" },
  { course: "On the way out", title: "Find the door, or open one", label: "Franchise", text: "Directions for guests, franchise for partners" },
];

export default function TheRoyStudy() {
  return (
    <Page className={styles.page}>
      <TopBar href="https://theroyrestaurants.com/" visit="Visit theroyrestaurants.com" theme={styles} />
      <Band className={styles.hero}>
        <p data-play="fade" className={styles.kind}>Fine Dine Restaurant, Trichy</p>
        <h1 data-play="part" style={{ "--wait": "0.2s", "--d": "1.8s" }}>THE ROY</h1>
        <p data-play="fade" style={{ "--wait": "1.1s", "--d": "1.2s" }} className={styles.italic}>
          A website that begins the evening
          <br />
          before the guest arrives.
        </p>
        <hr data-play="unroll" style={{ "--wait": "1.5s" }} />
      </Band>

      <section className={styles.menu}>
        <div data-play="menu" className={styles.card}>
          <h2>The website, served in courses</h2>
          <ul data-each="fade" style={{ "--wait": "0.6s", "--gap": "0.3s" }}>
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
        <h2 data-play="fade" style={{ "--d": "1.6s" }}>
          Low light, gold type,
          <br />
          one dish in focus.
        </h2>
        <p data-play="fade" style={{ "--wait": "0.4s", "--d": "1.6s" }}>
          The site keeps the mood of the dining room: dark walls, warm metal and
          very few words.
        </p>
        <div className={styles.screens}>
          <Desktop src="the-roy-desktop.webp" alt="The Roy website on a laptop" data-play="lights" className={styles.desktop} />
          <Phone src="the-roy-mobile.webp" alt="The Roy website on a phone" data-play="lights" style={{ "--wait": "0.4s" }} className={styles.mobile} />
        </div>
      </Band>

      <Band className={styles.tap}>
        <h2 data-play="mask">
          The table is
          <br />
          one tap away.
        </h2>
        <p data-play="fade" style={{ "--wait": "0.4s" }}>
          On a phone, Reserve a Table and Get Directions sit in the first
          screen, under the name.
        </p>
        <Phone src="the-roy-mobile.webp" alt="Reserve a Table on the first screen" data-play="rise" className={styles.tapPhone} />
      </Band>

      <NextStep title="Opening a dining room?" action="Discuss your website" play="part" theme={{ cta: cx(styles.cta, styles.italicTitle) }} />
    </Page>
  );
}
