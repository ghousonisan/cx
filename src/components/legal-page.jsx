import { Link } from "react-router-dom";

import { Container } from "./ui";
import styles from "./legal-page.module.css";

/** Shared layout for the Privacy Policy, Terms and Cookie Policy pages. */
export function LegalPage({ doc }) {
  return (
    <article className={styles.article}>
      <Container className={styles.inner}>
        <nav aria-label="Breadcrumb">
          <ol className={styles.breadcrumb}>
            <li>
              <Link to="/">Home</Link>
            </li>
            <li aria-hidden>/</li>
            <li>Legal</li>
            <li aria-hidden>/</li>
            <li className={styles.current}>{doc.title}</li>
          </ol>
        </nav>

        <h1 className={styles.title}>{doc.title}</h1>

        {doc.intro.map((paragraph) => (
          <p key={paragraph.slice(0, 40)} className={styles.paragraph}>
            {paragraph}
          </p>
        ))}

        {doc.sections.map((section) => (
          <section key={section.heading} className={styles.section}>
            <h2 className={styles.heading}>{section.heading}</h2>
            {section.paragraphs?.map((paragraph) => (
              <p key={paragraph.slice(0, 40)} className={styles.paragraph}>
                {paragraph}
              </p>
            ))}
            {section.bullets ? (
              <ul className={styles.bullets}>
                {section.bullets.map((bullet) => (
                  <li key={bullet.slice(0, 40)} className={styles.paragraph}>
                    {bullet}
                  </li>
                ))}
              </ul>
            ) : null}
          </section>
        ))}
      </Container>
    </article>
  );
}
