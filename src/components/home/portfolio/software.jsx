import { Link } from "react-router-dom";

import { DashboardActivity } from "@/components/dashboard-activity";
import { VyessMessage } from "@/components/vyess-message";
import { cx } from "@/lib/cx";
import { art } from "@/lib/portfolio-content";
import {
  Ak57Brand,
  CaseStudyAction,
  CardLink,
  CategoryHeading,
  Copy,
  CroppedLogo,
  SkBrand,
  Tiles,
} from "./shared";
import shared from "./shared.module.css";
import styles from "./software.module.css";

export function Software() {
  return (
    <section className={cx(shared.wrap, styles.section)}>
      <CategoryHeading title="Software & Business Automation">
        We transform manual business processes into intelligent digital
        workflows that simplify everyday operations.
      </CategoryHeading>

      <div className={styles.cards}>
        <article data-scene className={cx(styles.card, styles.mukkani, shared.hoverCard)}>
          <CardLink slug="mukkani" />
          <Tiles count={3} className={styles.tiles} />
          <div data-move="stand" className={cx(styles.mukkaniScreen, shared.lift)}>
            <img src={art("mock-mukkani.webp")} alt="Mukkani business dashboard, sample data" loading="lazy" />
            <DashboardActivity className={styles.mukkaniActivity} />
          </div>
          <div className={styles.fade} />
          <span data-move="tick" className={styles.logoChip} style={{ "--wait": "0.7s" }}>
            <CroppedLogo src="logo-mukkani.webp" alt="Mukkani" className={styles.mukkaniLogo} />
          </span>
          <div data-move="fade" className={styles.copy} style={{ "--wait": "0.35s" }}>
            <p className={styles.sector}>Food & Breakfast Subscriptions</p>
            <h3>Custom Business Management Software</h3>
            <p className={styles.text}>
              A tailored digital solution designed to simplify everyday
              business operations.
            </p>
            <div className={styles.foot}>
              <ul className={styles.tags}>
                <li>Custom Software</li>
                <li>Business Automation</li>
              </ul>
              <CaseStudyAction slug="mukkani">Explore Case Study</CaseStudyAction>
            </div>
          </div>
        </article>

        <article data-scene className={cx(styles.card, styles.vyess, shared.hoverCard)}>
          <CardLink slug="vyess-fms" />
          <div className={styles.vyessArt}>
            <div data-move="rise" className={shared.lift}>
              <img src={art("vyess-experts.webp")} alt="Four Vyess service experts with their tools" loading="lazy" />
            </div>
          </div>
          <span data-move="tick" className={styles.vyessLogo} style={{ "--wait": "0.5s" }}>
            <img src={art("logo-vyess.svg")} alt="Vyess FMS" />
          </span>
          <VyessMessage
            image={art("vyess-ac.webp")}
            title="You’re booked"
            data-move="ding"
            className={styles.vyessMessage}
            style={{ "--wait": "0.9s" }}
          >
            Monday, 11:00 am
          </VyessMessage>
          <div data-move="fade" className={styles.vyessCopy} style={{ "--wait": "0.3s" }}>
            <p className={styles.sector}>Multi-vendor Service Booking</p>
            <h3>
              Book a Service. <br />
              An Expert Arrives.
            </h3>
            <p className={styles.text}>
              <Copy
                wide="Customers pick a service and a time. An expert vendor comes to do the work."
                narrow="Customers pick a service and a time. An expert vendor does the work."
              />
            </p>
            <div className={styles.vyessFoot}>
              <ul className={styles.tags}>
                <li>In Development</li>
              </ul>
              <Link to="/case-studies/vyess-fms" aria-label="More details: Vyess FMS" className={cx(shared.pill, styles.vyessButton)}>
                More details
              </Link>
            </div>
          </div>
        </article>

        <article data-scene className={cx(styles.card, styles.ak57, shared.hoverCard)}>
          <CardLink slug="ak57" />
          <div data-move="shutter" className={cx(styles.ak57Screen, shared.lift)} style={{ "--wait": "0.25s" }}>
            <img src={art("ak57-admin.webp")} alt="AK57 store admin dashboard" loading="lazy" />
          </div>
          <div className={styles.copy}>
            <Ak57Brand data-move="stamp" className={styles.ak57Brand} style={{ "--wait": "0.1s" }} />
            <p className={cx(styles.sector, styles.wideOnly)}>Men’s Shirts and Veshtis</p>
            <h3>Store Admin with a Wholesale Module</h3>
            <p className={styles.text}>
              <Copy
                wide="Retail orders and bulk enquiries in one panel, each with its own stage."
                narrow="Retail orders and bulk enquiries in one panel."
              />
            </p>
            <div className={styles.foot}>
              <ul className={cx(styles.tags, styles.wideOnly)}>
                <li>Admin Dashboard</li>
              </ul>
              <CaseStudyAction slug="ak57" tone="black">Explore Case Study</CaseStudyAction>
            </div>
          </div>
        </article>

        <article data-scene className={cx(styles.card, styles.sk, shared.hoverCard)}>
          <CardLink slug="sk-one-way-cabs" label="SK One Way Cabs case study" />
          <span data-move="beam" className={styles.beam} aria-hidden="true" />
          <div data-move="fade" className={styles.skCopy} style={{ "--wait": "0.15s" }}>
            <SkBrand className={styles.skBrand} />
            <p className={styles.sector}>Travel and Cab Booking</p>
            <h3>AI Calls That Become Bookings</h3>
            <p className={styles.text}>
              <Copy
                wide="The assistant answers the lead, notes the trip and hands it to the booking dashboard."
                narrow="The assistant answers the lead and hands the trip to the booking dashboard."
              />
            </p>
            <ul className={cx(styles.tags, styles.wideOnly)}>
              <li>AI Lead Calls</li>
              <li>Booking Dashboard</li>
            </ul>
          </div>
          <div data-move="lit" className={cx(styles.skScreen, shared.lift)} style={{ "--wait": "0.35s" }}>
            <img src={art("mock-sk-cabs-home.webp")} alt="SK One Way Cabs AI call assistant and booking dashboard, sample data" loading="lazy" />
          </div>
        </article>
      </div>
    </section>
  );
}
