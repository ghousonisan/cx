import { useEffect, useRef, useState } from "react";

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
    title: "Clear & Structured Project Roadmap",
    body: "Every project starts with a clear plan. We make sure that you stay informed from the first step to final delivery.",
    corner: "cornerBr",
  },
  {
    title: "User Centered Business Solutions",
    body: "We design around your users and their needs. Every experience is made simple, intuitive, clear and engaging.",
    corner: "cornerBl",
  },
  {
    title: "Performance Focussed Solutions",
    body: "We build for performance and real results. Every solution is optimized to create lasting business value.",
    corner: "cornerTr",
  },
  {
    title: "Flexible Customer Engagement",
    body: "High-quality technology made accessible to startups and growing businesses, not just enterprises with big budgets.",
    corner: "cornerTl",
  },
];

/**
 * Swipes each reason card in from the page edge nearest its grid column
 * (left column from the left, right column from the right) the first time
 * the grid scrolls into view.
 */
function useSwipeReveal(count) {
  const refs = useRef([]);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const nodes = refs.current.filter(Boolean);
    if (nodes.length === 0) return undefined;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.2 },
    );

    observer.observe(nodes[0].closest("ul") ?? nodes[0]);
    return () => observer.disconnect();
  }, [count]);

  return { refs, visible };
}

export function WhyChooseUs() {
  const { refs, visible } = useSwipeReveal(reasons.length);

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
          {reasons.map((reason, index) => (
            <li
              key={reason.title}
              ref={(node) => {
                refs.current[index] = node;
              }}
              className={cx(
                styles.reason,
                styles[reason.corner],
                styles.swipe,
                index % 2 === 0 ? styles.swipeLeft : styles.swipeRight,
                visible && styles.swipeIn,
              )}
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
