import { Navigate, useParams } from "react-router-dom";

import { caseStudyBySlug, metaIcons } from "@/lib/case-studies-content";
import { usePageMeta } from "@/lib/use-page-meta";
import { Container, SectionHeading } from "@/components/ui";
import { CtaPanel } from "@/components/cta-panel";
import styles from "./case-studies.module.css";

function MetricGrid({ metrics, size = "lg" }) {
  const valueClass = size === "lg" ? styles.metricValueLg : styles.metricValueMd;
  const labelClass = size === "lg" ? styles.metricLabelLg : styles.metricLabelMd;

  return (
    <dl className={styles.metrics}>
      {metrics.map((metric) => (
        <div key={metric.label} className={styles.metric}>
          <dt className="srOnly">{metric.label}</dt>
          <dd className={styles.metric}>
            <span className={valueClass}>{metric.value}</span>
            <span className={labelClass}>{metric.label}</span>
          </dd>
        </div>
      ))}
    </dl>
  );
}

function ShiftCard({ item, tone }) {
  return (
    <li className={tone === "after" ? styles.shiftCardAfter : styles.shiftCard}>
      <img src={item.icon} alt="" />
      <span className={styles.shiftText}>
        <span className={styles.shiftTitle}>{item.title}</span>
        <span className={styles.shiftBody}>{item.body}</span>
      </span>
    </li>
  );
}

export default function CaseStudyDetailPage() {
  const { slug } = useParams();
  const study = caseStudyBySlug(slug);

  usePageMeta(study?.meta.client, study?.intro);

  if (!study) return <Navigate to="/case-studies" replace />;

  const meta = [
    { icon: metaIcons.client, label: "Client", value: study.meta.client },
    { icon: metaIcons.industry, label: "Industry", value: study.meta.industry },
    { icon: metaIcons.services, label: "Services", value: study.meta.services },
  ];

  return (
    <>
      <section className={styles.hero}>
        <Container className={styles.detailHeroInner}>
          <div className={styles.detailHead}>
            <h1 className={styles.detailTitle}>{study.title}</h1>
            <p className={styles.detailIntro}>{study.intro}</p>
          </div>

          <dl className={styles.meta}>
            {meta.map((item) => (
              <div key={item.label} className={styles.metaItem}>
                <img src={item.icon} alt="" />
                <div className={styles.metaText}>
                  <dt className={styles.metaLabel}>{item.label}</dt>
                  <dd className={styles.metaValue}>{item.value}</dd>
                </div>
              </div>
            ))}
          </dl>
        </Container>
      </section>

      <section className={styles.section}>
        <Container className={styles.stack}>
          <SectionHeading
            title={study.impact.title}
            subtitle={study.impact.subtitle}
          />
          <MetricGrid metrics={study.impact.metrics} />
        </Container>
      </section>

      <section className={styles.sectionMuted}>
        <Container className={styles.prose}>
          <h2 className={styles.proseTitle}>{study.about.title}</h2>
          {study.about.paragraphs.map((paragraph) => (
            <p key={paragraph.slice(0, 40)} className={styles.proseBody}>
              {paragraph}
            </p>
          ))}
        </Container>
      </section>

      <section className={styles.section}>
        <Container className={styles.stack}>
          <SectionHeading
            title={study.challenges.title}
            subtitle={study.challenges.subtitle}
          />
          <ol className={styles.challenges}>
            {study.challenges.items.map((item) => (
              <li key={item.number} className={styles.challenge}>
                <h3 className={styles.challengeTitle}>
                  {item.number}. {item.title}
                </h3>
                <p className={styles.cardBody}>{item.body}</p>
              </li>
            ))}
          </ol>
        </Container>
      </section>

      <section className={styles.sectionMuted}>
        <Container className={styles.stack}>
          <SectionHeading
            title={study.shift.title}
            subtitle={study.shift.subtitle}
          />
          <div className={styles.shift}>
            <div className={styles.shiftColumn}>
              <h3 className={styles.shiftHeading}>Before</h3>
              <ul className={styles.shiftList}>
                {study.shift.before.map((item) => (
                  <ShiftCard key={item.title} item={item} tone="before" />
                ))}
              </ul>
            </div>
            <div className={styles.shiftColumn}>
              <h3 className={styles.shiftHeadingAfter}>After</h3>
              <ul className={styles.shiftList}>
                {study.shift.after.map((item) => (
                  <ShiftCard key={item.title} item={item} tone="after" />
                ))}
              </ul>
            </div>
          </div>
        </Container>
      </section>

      <section className={styles.section}>
        <Container className={styles.stack}>
          <SectionHeading
            title={study.approach.title}
            subtitle={study.approach.subtitle}
          />
          <ol className={styles.approach}>
            {study.approach.steps.map((step) => (
              <li key={step.number} className={styles.approachStep}>
                <span className={styles.approachNumber}>{step.number}</span>
                <h3 className={styles.approachTitle}>{step.title}</h3>
                <p className={styles.approachBody}>{step.body}</p>
              </li>
            ))}
          </ol>
        </Container>
      </section>

      <section className={styles.sectionMuted}>
        <Container className={styles.stack}>
          <SectionHeading
            title={study.outcomes.title}
            subtitle={study.outcomes.subtitle}
          />
          <MetricGrid metrics={study.outcomes.metrics} size="md" />
        </Container>
      </section>

      <CtaPanel title={study.cta.title} body={study.cta.body} />
    </>
  );
}
