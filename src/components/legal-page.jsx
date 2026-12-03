import { Link } from "react-router-dom";

import styles from "./legal-page.module.css";

/** Shared layout for the Privacy Policy, Terms and Cookie Policy pages
 *  (Figma "Privacy policy - Desktop" 1273:24908 / "Terms - Desktop" 1307:11585). */
export function LegalPage({ doc }) {
  return (
    <article>
      <header className={styles.hero}>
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
      </header>

      <div className={styles.body}>
        <div className={styles.inner}>
          {doc.intro.length ? (
            <div className={styles.intro}>
              {doc.intro.map((paragraph) => (
                <p key={paragraph.slice(0, 40)} className={styles.paragraph}>
                  {paragraph}
                </p>
              ))}
            </div>
          ) : null}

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
                    <li key={bullet.slice(0, 40)}>{bullet}</li>
                  ))}
                </ul>
              ) : null}
            </section>
          ))}
        </div>
      </div>
    </article>
  );
}
