import { cx } from "@/lib/cx";
import { art } from "@/lib/portfolio-content";
import { Ak57Result, AkashvaniResult } from "./results";
import { CategoryHeading } from "./shared";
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
            <article key={title} data-scene className={cx(styles.goal, className)}>
              <h3 data-move="title">{title}</h3>
              <p data-move="fade">{text}</p>
              <ol>
                {steps.map((step, index) => (
                  <li key={step} data-move="step" style={{ "--i": index, "--wait": "0.25s" }}>
                    <span data-move="tick" className={styles.step} style={{ "--wait": `${0.4 + index * 0.28}s` }}>
                      <img src={art(icon)} alt="" />
                      <img src={art("step-check.svg")} alt="" />
                    </span>
                    {step}
                  </li>
                ))}
              </ol>
            </article>
          ))}

          <Ak57Result />
          <AkashvaniResult />
        </div>
      </section>
    </div>
  );
}
