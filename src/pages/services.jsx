import { Link } from "react-router-dom";

import { asset } from "@/lib/assets";
import { serviceContent } from "@/lib/services-content";
import { services } from "@/lib/site";
import { usePageMeta } from "@/lib/use-page-meta";
import AnimatedContent from "@/components/animated-content";
import { Container, HeroPill, SectionHeading } from "@/components/ui";
import { CtaPanel } from "@/components/cta-panel";
import styles from "./services.module.css";

export default function ServicesPage() {
  usePageMeta(
    "Our Services",
    "We create tailored digital experiences that solve real business challenges, engage your audience, and create opportunities for growth.",
  );

  return (
    <>
      <section className={styles.hero}>
        <Container>
          <AnimatedContent distance={44} duration={0.8} threshold={0.05}>
            <SectionHeading
              eyebrow={<HeroPill>Our Services</HeroPill>}
              title={
                <>
                  Everything you need to move{" "}
                  <span className={styles.accent}>Business Forward</span>
                </>
              }
              subtitle="We create tailored digital experiences that solve real business challenges, engage your audience, and create opportunities for growth."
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
            {services.map((service) => {
              const content = serviceContent[service.slug];
              return (
                <li key={service.slug}>
                  <Link
                    to={`/services/${service.slug}`}
                    className={styles.cardLink}
                  >
                    <img
                      src={content.hero.photo}
                      alt=""
                      className={styles.cardPhoto}
                    />
                    <h2 className={styles.cardTitle}>{service.title}</h2>
                    <p className={styles.cardBody}>{service.description}</p>
                    <span className={styles.cardMore}>
                      Know More
                      <img src={asset.arrowRight02} alt="" />
                    </span>
                  </Link>
                </li>
              );
            })}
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
