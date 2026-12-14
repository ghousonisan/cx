import { useEffect, useRef, useState } from "react";

import { cx } from "@/lib/cx";
import { asset } from "@/lib/assets";
import { Container, DarkButton, SectionHeading } from "../ui";
import styles from "./impact.module.css";

const metrics = [
  { value: "25+", label: "Projects Delivered" },
  { value: "20+", label: "Satisfied Clients" },
  { value: "10+", label: "Industries Served" },
  { value: "100%", label: "Project Success Rate" },
];

export function Impact() {
  const [sectionRef, metricsVisible] = useInView({
    threshold: 0,
    rootMargin: "0px 0px -50% 0px",
    once: false,
  });
  return (
    <section ref={sectionRef} className={styles.section}>
      <Container className={styles.inner}>
        <SectionHeading
          title="Our Impact So Far"
          subtitle="A few numbers that reflect the work, partnerships, and impact we've built together."
          className={styles.heading}
        />

        <dl
          className={cx(styles.metrics, metricsVisible && styles.metricsVisible)}
        >
          {metrics.map((metric, index) => {
            const isLeft = index < metrics.length / 2;
            const isOuter = index === 0 || index === metrics.length - 1;
            return (
              <div
                key={metric.label}
                className={cx(
                  styles.metric,
                  isLeft ? styles.metricLeft : styles.metricRight,
                )}
                style={{ transitionDelay: isOuter ? "250ms" : "0ms" }}
              >
                <dt className="srOnly">{metric.label}</dt>
                <dd className={styles.metricBody}>
                  <span className={styles.metricValue}>{metric.value}</span>
                  <span className={styles.metricLabel}>{metric.label}</span>
                </dd>
              </div>
            );
          })}
        </dl>
      </Container>
    </section>
  );
}

const reasons = [
  {
    title: "Flexible Customer Engagement",
    body: "High-quality technology made accessible to startups and growing businesses, not just enterprises with big budgets.",
    corner: "cornerBr",
  },
  {
    title: "Clear & Structured Project Roadmap",
    body: "Every project starts with a clear plan. We make sure that you stay informed from the first step to final delivery.",
    corner: "cornerBl",
  },
  {
    title: "User Centered Business Solutions",
    body: "We design around your users and their needs. Every experience is made simple, intuitive, clear and engaging.",
    corner: "cornerTr",
  },
  {
    title: "Performance Focussed Solutions",
    body: "We build for performance and real results. Every solution is optimized to create lasting business value.",
    corner: "cornerTl",
  },
];

/**
 * Tracks whether `ref`'s element is in view. With `once: false`, triggers
 * when entering the `rootMargin` zone and resets once completely off-screen
 * so the animation replays on every visit.
 */
function useInView(options = 0.2) {
  const observerOptions =
    typeof options === "number" ? { threshold: options } : options;
  const {
    threshold = 0,
    rootMargin = "0px",
    once = true,
    resetRef,
  } = observerOptions;
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return undefined;

    const triggerObserver = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          if (once) triggerObserver.disconnect();
        }
      },
      { threshold, rootMargin },
    );
    triggerObserver.observe(el);

    if (once) {
      return () => triggerObserver.disconnect();
    }

    const resetTarget = resetRef?.current ?? el;
    const resetObserver = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) {
          setVisible(false);
        }
      },
      { threshold: 0, rootMargin: "0px" },
    );
    resetObserver.observe(resetTarget);

    return () => {
      triggerObserver.disconnect();
      resetObserver.disconnect();
    };
  }, [threshold, rootMargin, once, resetRef]);

  return [ref, visible];
}

export function WhyChooseUs() {
  const [sectionRef, row1Visible] = useInView({
    threshold: 0,
    rootMargin: "0px 0px -50% 0px",
    once: false,
  });
  const [row1Ref, row2Visible] = useInView({
    threshold: 0,
    rootMargin: "0px 0px -50% 0px",
    once: false,
    resetRef: sectionRef,
  });

  return (
    <section ref={sectionRef} className={styles.whySection}>
      <Container className={styles.whyInner}>
        <SectionHeading
          title="Why Choose Us for your Business"
          subtitle="We build tailored digital experiences that solve problems and drive growth."
          className={styles.whyHeading}
        >
          <DarkButton to="/about">Know More</DarkButton>
        </SectionHeading>

        <ul className={styles.reasons}>
          {reasons.map((reason, index) => {
            const isRow2 = index >= reasons.length / 2;
            const cardVisible = isRow2 ? row2Visible : row1Visible;

            return (
              <li
                key={reason.title}
                ref={index === 0 ? row1Ref : undefined}
                className={cx(
                  styles.reason,
                  styles[reason.corner],
                  index % 2 === 0 ? styles.reasonLeft : styles.reasonRight,
                  cardVisible && styles.reasonVisible,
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
            );
          })}
        </ul>
      </Container>
    </section>
  );
}
