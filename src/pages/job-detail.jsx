import { Link, Navigate, useParams } from "react-router-dom";

import { findJob } from "@/lib/careers-content";
import { site } from "@/lib/site";
import { usePageMeta } from "@/lib/use-page-meta";
import AnimatedContent from "@/components/animated-content";
import { ApplicationForm } from "@/components/application-form";
import styles from "./careers.module.css";

export default function JobDetailPage() {
  const { category: categorySlug, job: jobSlug } = useParams();
  const found = findJob(categorySlug, jobSlug);

  usePageMeta(found?.job.title, found?.job.overview);

  if (!found) return <Navigate to="/careers" replace />;

  const { category, job } = found;

  return (
    <article>
      <section className={styles.detailHero}>
        <AnimatedContent
          key={`hero-${categorySlug}-${jobSlug}`}
          distance={40}
          duration={0.8}
          stagger={0.12}
          threshold={0.05}
          className={styles.detailHeroInner}
        >
          <nav aria-label="Breadcrumb">
            <ol className={styles.breadcrumb}>
              <li>
                <Link to="/">Home</Link>
              </li>
              <li aria-hidden>/</li>
              <li>
                <Link to="/careers">Careers</Link>
              </li>
              <li aria-hidden>/</li>
              <li className={styles.current} aria-current="page">
                {category.name}
              </li>
            </ol>
          </nav>

          <div className={styles.detailHead}>
            <h1 className={styles.detailTitle}>{job.title}</h1>
            <dl className={styles.facts}>
              <div className={styles.fact}>
                <dt>Exp</dt>
                <dd>- {job.experience}</dd>
              </div>
              <div className={styles.fact}>
                <dt>Work Mode</dt>
                <dd>- {job.workMode}</dd>
              </div>
            </dl>
          </div>
        </AnimatedContent>
      </section>

      <div className={styles.detailBody}>
        <AnimatedContent
          key={`main-${categorySlug}-${jobSlug}`}
          distance={44}
          duration={0.75}
          stagger={0.1}
          threshold={0.08}
          className={styles.detailMain}
        >
          <p className={styles.typeLine}>
            <strong>Type:</strong> {job.type}
          </p>

          <section className={styles.block}>
            <h2 className={styles.blockTitle}>Job overview</h2>
            <p className={styles.blockBody}>{job.overview}</p>
          </section>

          <section className={styles.block}>
            <h2 className={styles.blockTitle}>Roles and responsibilities</h2>
            <ul className={styles.bullets}>
              {job.responsibilities.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </section>

          <section className={styles.block}>
            <h2 className={styles.blockTitle}>Must-have qualifications</h2>
            <ul className={styles.bullets}>
              {job.qualifications.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </section>

          <section className={styles.block}>
            <h2 className={styles.blockTitle}>How to apply</h2>
            <p className={styles.blockBody}>
              Fill in the application form, or email your resume to{" "}
              <a href={`mailto:${site.hrEmail}`} className={styles.mailLink}>
                {site.hrEmail}
              </a>
              .
            </p>
          </section>
        </AnimatedContent>

        <div className={styles.detailAside}>
          <AnimatedContent
            key={`form-${categorySlug}-${jobSlug}`}
            distance={44}
            duration={0.8}
            delay={0.12}
            threshold={0.08}
            style={{ width: "100%" }}
          >
            <ApplicationForm role={job.title} />
          </AnimatedContent>
        </div>
      </div>
    </article>
  );
}
