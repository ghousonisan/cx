import { art } from "@/lib/portfolio-content";
import { cx } from "@/lib/cx";
import { Band, cs, Desktop, kit, NextStep, Phone, TopBar } from "./kit";
import styles from "./sk-one-way-cabs.module.css";

const STOPS = [
  { icon: "phone", title: "A lead calls", text: "Or sends the trip form on the website." },
  { icon: "message-circle", title: "The AI assistant answers", text: "It asks where from, where to and when." },
  { icon: "clipboard-list", title: "The trip is noted", text: "Pick up, drop and cab type, with nothing to write by hand." },
  { icon: "layout-dashboard", title: "It lands on the dashboard", text: "The team sees the new lead and sends the estimate." },
];

const TRIPS = ["One Way Cab Service", "Hourly Rental", "Tour Package", "Popular Places"];

export default function SkStudy() {
  return (
    <div className={cx(kit.page, styles.page)}>
      <Band className={styles.hero}>
        <div className={styles.road} />
        <TopBar href="https://skonewaycabs.in/" visit="Visit skonewaycabs.in" theme={styles} />
        <h1>
          Only the
          <br />
          way there.
        </h1>
        <p>
          One way cabs, hourly rentals and tour packages. A website that takes
          the enquiry, and an assistant that answers the call.
        </p>
        <Desktop src="sk-cabs-desktop.webp" bar="browser-bar-soft.svg" alt="SK One Way Cabs website on a laptop" eager className={styles.heroShot} />
      </Band>

      <Band className={styles.ride}>
        <div className={styles.road} />
        <h2>From a ring to a ride</h2>
        <ol className={styles.stops}>
          {STOPS.map(({ icon, title, text }) => (
            <li key={title}>
              <span className={styles.badge}>
                <img src={cs(`icons/sk-${icon}.svg`)} alt="" />
              </span>
              <h3>{title}</h3>
              <p>{text}</p>
            </li>
          ))}
        </ol>
      </Band>

      <Band className={styles.board}>
        <h2>Every trip on one board.</h2>
        <img src={art("mock-sk-cabs.webp")} alt="AI call assistant and booking dashboard, sample data" loading="lazy" />
      </Band>

      <Band className={styles.choose}>
        <h2>
          Choose the trip,
          <br />
          not the taxi.
        </h2>
        <Phone src="sk-cabs-mobile.webp" alt="SK One Way Cabs website on a phone" className={styles.choosePhone} />
        <ul>
          {TRIPS.map((trip) => (
            <li key={trip}>
              {trip}
              <img src={cs("icons/sk-arrow-right.svg")} alt="" />
            </li>
          ))}
        </ul>
      </Band>

      <NextStep title="Missing calls on the road?" action="Discuss your booking system" theme={styles} />
    </div>
  );
}
