import { Link } from "react-router-dom";

import { asset } from "@/lib/assets";
import { caseStudiesContent } from "@/lib/case-studies-content";
import { usePageMeta } from "@/lib/use-page-meta";
import AnimatedContent from "@/components/animated-content";
import { Container, HeroPill, SectionHeading } from "@/components/ui";
import { CtaPanel } from "@/components/cta-panel";
import styles from "./case-studies.module.css";

export default function CaseStudiesPage() {
  usePageMeta(
    "Case Studies",
    "Real experiences from clients who partnered with CipherMuteX to transform their digital presence, streamline their operations, and accelerate growth.",
  );

  return (
    <>
      <section className={styles.hero}>
        <Container>
          <AnimatedContent distance={44} duration={0.8} threshold={0.05}>
            <SectionHeading
              eyebrow={<HeroPill>Case Studies</HeroPill>}
              title={
                <>
                  Client Stories,{" "}
                  <span className={styles.accent}>Real Impact.</span>
                </>
              }
              subtitle="Real experiences from clients who partnered with CipherMuteX to transform their digital presence, streamline their operations, and accelerate growth."
              className={styles.centeredHeading}
            />
          </AnimatedContent>
        </Container>
      </section>

      <section className={styles.section}>
        <Container>
          <AnimatedContent
            as="ul"
            className={styles.grid}
            distance={56}
            duration={0.75}
            stagger={0.08}
            threshold={0.12}
          >
            {caseStudiesContent.map((study) => (
              <li key={study.slug}>
                <Link
                  to={`/case-studies/${study.slug}`}
                  className={styles.cardLink}
                >
                  <span className={styles.industry}>{study.meta.industry}</span>
                  <h2 className={styles.cardTitle}>{study.title}</h2>
                  <p className={styles.cardBody}>{study.intro}</p>
                  <dl className={styles.cardStats}>
                    {study.impact.metrics.slice(0, 2).map((metric) => (
                      <div key={metric.label} className={styles.cardStat}>
                        <dt className={styles.cardStatLabel}>{metric.label}</dt>
                        <dd className={styles.cardStatValue}>{metric.value}</dd>
                      </div>
                    ))}
                  </dl>
                  <span className={styles.cardMore}>
                    Read the case study
                    <img src={asset.arrowRight02} alt="" />
                  </span>
                </Link>
              </li>
            ))}
          </AnimatedContent>
        </Container>
      </section>

      <CtaPanel
        title="Your Next Digital Move Starts Here."
        body="We create tailored digital experiences that solve real business challenges, engage your audience, and create opportunities for growth."
      />
    </>
  );
}
