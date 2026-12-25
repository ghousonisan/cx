import { Link } from "react-router-dom";

import { VyessMessage } from "@/components/vyess-message";
import { cx } from "@/lib/cx";
import { art } from "@/lib/portfolio-content";
import { Band, cs, kit, NextStep, Page } from "./kit";
import styles from "./vyess.module.css";

const SERVICES = [
  { image: "cleaning", name: "Deep cleaning", colour: "#b9f2fb" },
  { image: "ac", name: "AC service", colour: "#fcdeb8" },
  { image: "plumbing", name: "Plumbing", colour: "#c3f3e3" },
  { image: "housekeeping", name: "Housekeeping", colour: "#dbd2ff" },
  { image: "repairs", name: "Repairs", colour: "#ffeea9" },
  { image: "maintenance", name: "Maintenance", colour: "#0b0b49", light: true },
];

const VENDORS = [
  { name: "Vendor A", service: "Deep cleaning" },
  { name: "Vendor B", service: "AC service", chosen: true },
  { name: "Vendor C", service: "Plumbing" },
  { name: "Vendor D", service: "Housekeeping" },
];

const STEPS = [
  { title: "Register", text: "Add the business, its services and experience." },
  { title: "Upload documents", text: "Send the papers needed for verification." },
  { title: "Review the agreement", text: "Read the terms before joining." },
  { title: "Sign digitally", text: "Finish without paper." },
];

/** One of the platform's own phone screens, in a plain frame. */
function Screen({ name, alt, className, ...rest }) {
  return (
    <img
      src={cs(`vyess-${name}.webp`)}
      alt={alt}
      width={850}
      height={1840}
      loading="lazy"
      className={cx(styles.phone, className)}
      {...rest}
    />
  );
}

export default function VyessStudy() {
  return (
    <Page className={styles.page}>
      <Band className={styles.hero}>
        <img src={cs("vyess-hero.webp")} alt="" className={styles.experts} />
        <header className={styles.bar}>
          <Link to="/" className={cx(kit.back, styles.back)}>
            Back to portfolio
          </Link>
          <span className={styles.logo}>
            <img src={art("logo-vyess.svg")} alt="Vyess FMS" width={198} height={46} />
          </span>
          <span className={styles.status}>In development, sample data</span>
        </header>

        <h1 data-each="mask" style={{ "--gap": "0.18s" }}>
          <span>Book a service. </span>
          <span>An expert arrives.</span>
        </h1>
        <p data-play="fade" className={styles.intro} style={{ "--wait": "0.45s" }}>
          <span>Customers choose a service and a time. </span>
          <span>An expert vendor comes to do the work.</span>
        </p>

        <Screen
          name="choose"
          alt="Customer screen: choose a home service"
          loading="eager"
          data-play="rise"
          style={{ "--wait": "0.5s", "--d": "1.2s" }}
          className={styles.choose}
        />
        <VyessMessage
          image={art("vyess-ac.webp")}
          title="You’re booked"
          data-play="ring"
          style={{ "--wait": "1.3s" }}
          className={styles.booked}
        >
          <span className={kit.wide}>Monday, 11:00 am</span>
          <span className={kit.narrow}>Mon, 11:00 am</span>
        </VyessMessage>
        <VyessMessage
          image={cs("vyess-expert-2.webp")}
          title="New job"
          data-play="ring"
          style={{ "--wait": "2.1s" }}
          className={styles.newJob}
        >
          Vendor B<span className={kit.wide}>, AC service</span>
        </VyessMessage>
      </Band>

      <section className={styles.services}>
        <div className={styles.servicesCopy}>
          <h2 data-each="mask">
            <span>Choose </span>
            <span>a service.</span>
          </h2>
          <p data-play="fade" style={{ "--wait": "0.3s" }}>
            Customers find home services in one place.
          </p>
        </div>
        <ul data-each="curtain" className={styles.tiles}>
          {SERVICES.map(({ image, name, colour, light }) => (
            <li key={name} className={cx(light && styles.light)} style={{ background: colour }}>
              <img src={cs(`vyess-${image}.webp`)} alt="" width={500} height={500} loading="lazy" />
              <h3>{name}</h3>
            </li>
          ))}
        </ul>
      </section>

      <Band className={styles.book}>
        <h2 data-each="mask">
          <span>Book a time. </span>
          <span>Get a message.</span>
        </h2>
        <p data-play="fade" style={{ "--wait": "0.3s" }}>
          Customers pick the day and time that suit them. The booking details
          reach them as a message.
        </p>
        <Screen name="book" alt="Customer screen: pick a day and a time for the AC service" data-play="rise" className={styles.bookPhone} />
        <Screen
          name="message"
          alt="Customer screen: the booking is confirmed by message"
          data-play="ring"
          style={{ "--wait": "0.6s" }}
          className={styles.messagePhone}
        />
      </Band>

      <Band className={styles.arrives}>
        <img data-play="wipe-back" src={cs("vyess-door.webp")} alt="An expert with a toolbox is welcomed at the customer’s door" width={1024} height={1536} loading="lazy" />
        <h2 data-each="mask">
          <span>The expert </span>
          <span>arrives.</span>
        </h2>
        <p data-play="fade" style={{ "--wait": "0.3s" }}>
          <span className={kit.wide}>
            A vendor who knows the work comes at the booked time and completes it.
          </span>
          <span className={kit.narrow}>At the booked time, ready to work.</span>
        </p>
      </Band>

      <Band className={styles.vendors}>
        <h2 data-each="mask">
          <span>Many vendors. </span>
          <span>One platform.</span>
        </h2>
        <p data-play="fade" style={{ "--wait": "0.3s" }}>
          Independent experts do the work. Each vendor has their own login to
          see and accept jobs.
        </p>
        <div className={styles.match}>
          <div data-play="pop" className={styles.booking}>
            <b>AC service</b>
            Mon, 11:00 am
            <img src={cs("vyess-ac.webp")} alt="" width={500} height={500} loading="lazy" />
          </div>
          <svg data-each="draw" viewBox="0 0 100 300" fill="none" aria-hidden="true" className={cx(styles.paths, styles.pathsWide)} style={{ "--wait": "0.4s" }}>
            {[0, 200, 300, 100].map((y) => (
              <path key={y} pathLength={1} d={`M0 150C50 150 50 ${y} 100 ${y}`} className={cx(y === 100 && styles.chosenPath)} />
            ))}
          </svg>
          <svg data-each="draw" viewBox="0 0 32 142" fill="none" aria-hidden="true" className={cx(styles.paths, styles.pathsNarrow)} style={{ "--wait": "0.4s" }}>
            <path pathLength={1} d="M0 0V124C0 136 6 142 18 142H32" className={styles.chosenPath} />
          </svg>
          <ul data-each="from-right" style={{ "--wait": "0.5s" }}>
            {VENDORS.map(({ name, service, chosen }, index) => (
              <li key={name} className={cx(chosen && styles.chosen)}>
                <img src={cs(`vyess-expert-${index + 1}.webp`)} alt="" width={136} height={136} loading="lazy" />
                <b>{name}</b>
                <span>{service}</span>
              </li>
            ))}
          </ul>
        </div>
        <Screen name="jobs" alt="Vendor screen: today’s jobs, ready to accept" data-play="rise" style={{ "--wait": "0.4s" }} className={styles.jobs} />
      </Band>

      <Band className={styles.team}>
        <h2 data-play="mask">The Vyess team sees every job</h2>
        <p data-play="fade" style={{ "--wait": "0.3s" }}>
          One screen is designed to show what needs a quote, what needs a vendor
          and what is underway.
        </p>
        <img
          data-play="unfold"
          src={cs("vyess-dashboard.webp")}
          alt="Vyess team dashboard: jobs that need a quote, need a vendor or are underway, and the day’s schedule. Sample data"
          width={2400}
          height={1572}
          loading="lazy"
        />
      </Band>

      <Band className={styles.partners}>
        <h2 data-play="mask">New vendors join from their phone</h2>
        <Screen name="partner" alt="Vendor screen: join as a partner, step 1 of 4" data-play="rise" className={styles.partner} />
        <ol data-each="from-right" style={{ "--gap": "0.18s", "--wait": "0.2s" }}>
          {STEPS.map(({ title, text }) => (
            <li key={title}>
              <h3>{title}</h3>
              <p>{text}</p>
            </li>
          ))}
        </ol>
      </Band>

      <NextStep title="See more of our work" action="Back to portfolio" to="/" play="mask" theme={styles} />
    </Page>
  );
}
