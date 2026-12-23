import { DashboardActivity } from "@/components/dashboard-activity";
import { cx } from "@/lib/cx";
import { art } from "@/lib/portfolio-content";
import {
  Ak57Brand,
  CaseStudyAction,
  CardLink,
  CategoryHeading,
  Copy,
  CroppedLogo,
  SampleTag,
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
        <article className={cx(styles.card, styles.mukkani, shared.hoverCard)}>
          <CardLink slug="mukkani" />
          <Tiles count={3} className={styles.tiles} />
          <div className={cx(styles.mukkaniScreen, shared.lift)}>
            <img src={art("mock-mukkani.webp")} alt="Mukkani business dashboard, sample data" loading="lazy" />
            <DashboardActivity className={styles.mukkaniActivity} />
          </div>
          <div className={styles.fade} />
          <span className={styles.logoChip}>
            <CroppedLogo src="logo-mukkani.webp" alt="Mukkani" className={styles.mukkaniLogo} />
          </span>
          <SampleTag className={styles.mukkaniSample} />
          <div className={styles.copy}>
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

        <article className={cx(styles.card, styles.ak57, shared.hoverCard)}>
          <CardLink slug="ak57" />
          <div className={cx(styles.ak57Screen, shared.lift)}>
            <img src={art("ak57-admin.webp")} alt="AK57 store admin dashboard" loading="lazy" />
          </div>
          <div className={styles.fade} />
          <div className={styles.copy}>
            <Ak57Brand className={styles.ak57Brand} />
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

        <article className={cx(styles.card, styles.sk, shared.hoverCard)}>
          <CardLink slug="sk-one-way-cabs" label="SK One Way Cabs case study" />
          <div className={styles.skCopy}>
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
            <SampleTag small className={styles.skSample} />
          </div>
          <div className={cx(styles.skScreen, shared.lift)}>
            <img src={art("mock-sk-cabs.webp")} alt="SK One Way Cabs AI call assistant and booking dashboard, sample data" loading="lazy" />
          </div>
        </article>
      </div>
    </section>
  );
}
