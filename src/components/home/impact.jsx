import { cx } from "@/lib/cx";
import { asset } from "@/lib/assets";
import { Container, DarkButton, SectionHeading } from "../ui";
import styles from "./impact.module.css";

const metrics = [
  { value: "15+", label: "Projects Delivered" },
  { value: "20+", label: "Satisfied Clients" },
  { value: "10+", label: "Industries Served" },
  { value: "95%", label: "Project Success Rate" },
];

export function Impact() {
  return (
    <section className={styles.section}>
      <Container className={styles.inner}>
        <SectionHeading
          title="Our Impact So Far"
          subtitle="A few numbers that reflect the work, partnerships, and impact we've built together."
          className={styles.heading}
        />

        <dl className={styles.metrics}>
          {metrics.map((metric) => (
            <div key={metric.label} className={styles.metric}>
              <dt className="srOnly">{metric.label}</dt>
              <dd className={styles.metricBody}>
                <span className={styles.metricValue}>{metric.value}</span>
                <span className={styles.metricLabel}>{metric.label}</span>
              </dd>
            </div>
          ))}
        </dl>
      </Container>
    </section>
  );
}

const reasons = [
  {
    title: "Know what happens next",
    body: "Get a defined project scope, clear milestones and regular updates from kickoff to delivery.",
    corner: "cornerBr",
  },
  {
    title: "Design for the people who use it",
    body: "Make it easier for customers to find information, send an enquiry or complete a purchase.",
    corner: "cornerBl",
  },
  {
    title: "Build around your goals",
    body: "Tell us where customers or staff get stuck. We’ll use that to decide what to design, build or improve first.",
    corner: "cornerTr",
  },
  {
    title: "Start with the scope you need",
    body: "Begin with a single service or bring design, development and marketing into one project.",
    corner: "cornerTl",
  },
];

export function WhyChooseUs() {
  return (
    <section className={styles.whySection}>
      <Container className={styles.whyInner}>
        <SectionHeading
          title="Why Choose Us for your Business"
          subtitle="We build tailored digital experiences that solve problems and drive growth."
          className={styles.whyHeading}
        >
          <DarkButton to="/about">Know More</DarkButton>
        </SectionHeading>

        <ul className={styles.reasons}>
          {reasons.map((reason) => (
            <li
              key={reason.title}
              className={cx(styles.reason, styles[reason.corner])}
            >
              <span className={styles.reasonIcon}>
                <img src={asset.checkmarkBadge01} alt="" />
              </span>
              <div className={styles.reasonText}>
                <h3 className={styles.reasonTitle}>{reason.title}</h3>
                <p className={styles.reasonBody}>{reason.body}</p>
              </div>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
