import { art } from "@/lib/portfolio-content";
import { Band, cs, Desktop, NextStep, Page, Phone, TopBar } from "./kit";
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
    <Page className={styles.page}>
      <Band className={styles.hero}>
        <div data-play="road" className={styles.road} />
        <TopBar href="https://skonewaycabs.in/" visit="Visit skonewaycabs.in" theme={styles} />
        <h1 data-play="from-left">
          Only the
          <br />
          way there.
        </h1>
        <p data-play="fade" style={{ "--wait": "0.5s" }}>
          One way cabs, hourly rentals and tour packages. A website that takes
          the enquiry, and an assistant that answers the call.
        </p>
        <Desktop src="sk-cabs-desktop.webp" bar="browser-bar-soft.svg" alt="SK One Way Cabs website on a laptop" eager data-play="drive" className={styles.heroShot} />
      </Band>

      <Band className={styles.ride}>
        <div data-play="road" className={styles.road} />
        <h2 data-play="fade">From a ring to a ride</h2>
        <ol className={styles.stops}>
          {STOPS.map(({ icon, title, text }, index) => (
            <li key={title} data-play={index % 2 ? "from-right" : "from-left"}>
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
        <h2 data-play="from-left">Every trip on one board.</h2>
        <img data-play="unfold" src={art("mock-sk-cabs.webp")} alt="AI call assistant and booking dashboard, sample data" loading="lazy" />
      </Band>

      <Band className={styles.choose}>
        <h2 data-play="mask">
          Choose the trip,
          <br />
          not the taxi.
        </h2>
        <Phone src="sk-cabs-mobile.webp" alt="SK One Way Cabs website on a phone" data-play="ring" className={styles.choosePhone} />
        <ul data-each="from-right" style={{ "--gap": "0.15s" }}>
          {TRIPS.map((trip) => (
            <li key={trip}>
              {trip}
              <img src={cs("icons/sk-arrow-right.svg")} alt="" />
            </li>
          ))}
        </ul>
      </Band>

      <NextStep title="Missing calls on the road?" action="Discuss your booking system" play="from-left" theme={styles} />
    </Page>
  );
}
