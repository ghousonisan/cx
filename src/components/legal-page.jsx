import { Link } from "react-router-dom";

import AnimatedContent from "./animated-content";
import styles from "./legal-page.module.css";

/** Shared layout for the Privacy Policy, Terms and Cookie Policy pages
 *  (Figma "Privacy policy - Desktop" 1273:24908 / "Terms - Desktop" 1307:11585). */
export function LegalPage({ doc }) {
  return (
    <article>
      <AnimatedContent
        key={`legal-hero-${doc.title}`}
        as="header"
        distance={32}
        duration={0.75}
        stagger={0.1}
        threshold={0.05}
        className={styles.hero}
      >
        <nav aria-label="Breadcrumb">
          <ol className={styles.breadcrumb}>
            <li>
              <Link to="/">Home</Link>
            </li>
            <li aria-hidden className={styles.sep}>
              /
            </li>
            <li>Legal</li>
            <li aria-hidden className={styles.sep}>
              /
            </li>
            <li className={styles.current} aria-current="page">
              {doc.title}
            </li>
          </ol>
        </nav>
        <h1 className={styles.title}>{doc.title}</h1>
      </AnimatedContent>

      <div className={styles.body}>
        <div className={styles.inner}>
          {doc.intro.length ? (
            <AnimatedContent
              key={`legal-intro-${doc.title}`}
              distance={32}
              duration={0.65}
              delay={0.12}
              threshold={0.05}
              className={styles.intro}
            >
              {doc.intro.map((paragraph) => (
                <p key={paragraph.slice(0, 40)} className={styles.paragraph}>
                  {paragraph}
                </p>
              ))}
            </AnimatedContent>
          ) : null}

          {doc.sections.map((section) => (
            <AnimatedContent
              key={`${doc.title}-${section.heading}`}
              as="section"
              distance={36}
              duration={0.65}
              threshold={0.08}
              className={styles.section}
            >
              <h2 className={styles.heading}>{section.heading}</h2>
              {section.paragraphs?.map((paragraph) => (
                <p key={paragraph.slice(0, 40)} className={styles.paragraph}>
                  {paragraph}
                </p>
              ))}
              {section.bullets ? (
                <ul className={styles.bullets}>
                  {section.bullets.map((bullet) => (
                    <li key={bullet.slice(0, 40)}>{bullet}</li>
                  ))}
                </ul>
              ) : null}
            </AnimatedContent>
          ))}
        </div>
      </div>
    </article>
  );
}
