import { cx } from "@/lib/cx";
import { art } from "@/lib/portfolio-content";
import { CategoryHeading, SampleTag } from "./shared";
import shared from "./shared.module.css";
import styles from "./marketing.module.css";

const GOALS = [
  {
    title: "Leads",
    text: "For services, education and custom work.",
    icon: "step-green.svg",
    className: styles.leads,
    steps: ["Ad seen on Meta", "Enquiry by form or WhatsApp", "Your team closes the sale"],
  },
  {
    title: "Orders",
    text: "For online stores and products.",
    icon: "step-brown.svg",
    className: styles.orders,
    steps: ["Ad seen on Meta", "Product page opens", "Order lands in the dashboard"],
  },
];

export function Marketing() {
  return (
    <div className={styles.outer}>
      <section className={cx(shared.wrap, styles.section)}>
        <CategoryHeading
          big
          title={
            <>
              Digital <br className={shared.narrow} />
              Marketing
            </>
          }
        >
          Some businesses need leads, others need orders. We plan the ads
          around the one that brings the sale.
        </CategoryHeading>

        <div className={styles.grid}>
          {GOALS.map(({ title, text, icon, steps, className }) => (
            <article key={title} className={cx(styles.goal, className)}>
              <h3>{title}</h3>
              <p>{text}</p>
              <ol>
                {steps.map((step) => (
                  <li key={step}>
                    <span className={styles.step}>
                      <img src={art(icon)} alt="" />
                      <img src={art("step-check.svg")} alt="" />
                    </span>
                    {step}
                  </li>
                ))}
              </ol>
            </article>
          ))}

          <article className={styles.proof}>
            <h3>
              What went in, <br className={shared.narrow} />
              what came back
            </h3>
            <p>Straight from the Meta Ads account.</p>
            <div className={styles.screenshot}>
              <picture>
                <source media="(max-width: 767px)" srcSet={art("chart-column-narrow.svg")} />
                <img src={art("chart-column.svg")} alt="" />
              </picture>
              <b>Meta Ads screenshot goes here</b>
              <span>Show the date range, amount spent and results</span>
            </div>
            <dl className={styles.figures}>
              <div>
                <dt>Invested</dt>
                <dd>₹ 00,000</dd>
              </div>
              <div>
                <dt>Returned</dt>
                <dd className={styles.returned}>₹ 00,000</dd>
              </div>
              <div className={styles.goalFigure}>
                <dt>Goal</dt>
                <dd>Leads or orders</dd>
              </div>
            </dl>
            <SampleTag className={styles.proofTag}>Fill only from the real screenshot</SampleTag>
          </article>
        </div>
      </section>
    </div>
  );
}
