import { Navigate, useParams } from "react-router-dom";

import { asset } from "@/lib/assets";
import { serviceContent, serviceFaqs } from "@/lib/services-content";
import { usePageMeta } from "@/lib/use-page-meta";
import { useStartProject } from "@/lib/start-project";
import { Container, HeroPill, PrimaryButton, SectionHeading } from "@/components/ui";
import { CtaPanel } from "@/components/cta-panel";
import { Faq } from "@/components/faq";
import styles from "./services.module.css";

export default function ServiceDetailPage() {
  const { slug } = useParams();
  const { openModal } = useStartProject();
  const content = serviceContent[slug];

  usePageMeta(content?.eyebrow, content?.intro);

  if (!content) return <Navigate to="/services" replace />;

  return (
    <>
      <section className={styles.hero}>
        <Container className={styles.detailHeroInner}>
          <div className={styles.detailCopy}>
            <HeroPill>{content.eyebrow}</HeroPill>
            <h1 className={styles.detailTitle}>
              {content.headline}{" "}
              <span className={styles.accent}>{content.headlineAccent}</span>
            </h1>
            <p className={styles.detailIntro}>{content.intro}</p>
            <PrimaryButton onClick={openModal} className={styles.heroCta}>
              Start a Project
            </PrimaryButton>
          </div>

          <div className={styles.detailVisual}>
            <img
              src={content.hero.photo}
              alt=""
              className={styles.detailPhoto}
            />
            <figure className={styles.quoteCard}>
              <img src={asset.chat} alt="" />
              <figcaption className={styles.quoteText}>
                <span className={styles.quoteTitle}>
                  {content.hero.quoteTitle}
                </span>
                <span className={styles.quoteBody}>
                  {content.hero.quoteBody}
                </span>
              </figcaption>
            </figure>
          </div>
        </Container>
      </section>

      <section className={styles.section}>
        <Container className={styles.stack}>
          <SectionHeading
            title={content.impact.title}
            subtitle={content.impact.subtitle}
          />
          <dl className={styles.metrics}>
            {content.impact.metrics.map((metric) => (
              <div key={metric.label} className={styles.metric}>
                <dt className="srOnly">{metric.label}</dt>
                <dd className={styles.metric}>
                  <span className={styles.metricValue}>{metric.value}</span>
                  <span className={styles.metricLabel}>{metric.label}</span>
                </dd>
              </div>
            ))}
          </dl>
        </Container>
      </section>

      <section className={styles.sectionMuted}>
        <Container className={styles.stack}>
          <SectionHeading
            title={content.workflow.title}
            subtitle={content.workflow.subtitle}
          />
          <ol className={styles.steps}>
            {content.workflow.steps.map((step) => (
              <li key={step.number} className={styles.step}>
                <span className={styles.stepNumber}>{step.number}</span>
                <h3 className={styles.stepTitle}>{step.title}</h3>
                <p className={styles.stepBody}>{step.body}</p>
              </li>
            ))}
          </ol>
        </Container>
      </section>

      <section className={styles.section}>
        <Container className={styles.stack}>
          <SectionHeading
            title="Our Tech Stack"
            subtitle={content.techStack.subtitle}
          />
          <ul className={styles.logos}>
            {content.techStack.logos.map((logo) => (
              <li key={logo.label} className={styles.logo}>
                <img src={logo.icon} alt={logo.label} />
              </li>
            ))}
          </ul>
        </Container>
      </section>

      <section className={styles.sectionMuted}>
        <Container className={styles.stack}>
          <SectionHeading
            title={content.benefits.title}
            subtitle={content.benefits.subtitle}
          />
          <ul className={styles.benefits}>
            {content.benefits.items.map((item) => (
              <li key={item.title} className={styles.benefit}>
                <span className={styles.benefitPill}>{item.eyebrow}</span>
                <h3 className={styles.benefitTitle}>{item.title}</h3>
                <p className={styles.cardBody}>{item.body}</p>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      <section className={styles.section}>
        <Container className={styles.stack}>
          <SectionHeading
            title="Got Questions? We’re Here to Help"
            subtitle="Get the clarity you need about our CX services, solutions, and process."
          />
          <Faq items={serviceFaqs} />
        </Container>
      </section>

      <CtaPanel title={content.cta.title} body={content.cta.body} />
    </>
  );
}
