import { Link, Navigate, useParams } from "react-router-dom";

import { findJob } from "@/lib/careers-content";
import { usePageMeta } from "@/lib/use-page-meta";
import { Container } from "@/components/ui";
import { ApplicationForm } from "@/components/application-form";
import styles from "./careers.module.css";

export default function JobDetailPage() {
  const { category: categorySlug, job: jobSlug } = useParams();
  const found = findJob(categorySlug, jobSlug);

  usePageMeta(found?.job.title, found?.job.overview);

  if (!found) return <Navigate to="/careers" replace />;

  const { category, job } = found;

  return (
    <article className={styles.article}>
      <Container className={styles.detailInner}>
        <div className={styles.detailMain}>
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
              <li className={styles.current}>{category.name}</li>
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
              <div className={styles.fact}>
                <dt>Type</dt>
                <dd>- {job.type}</dd>
              </div>
            </dl>
          </div>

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
        </div>

        <div className={styles.detailAside}>
          <ApplicationForm role={job.title} />
        </div>
      </Container>
    </article>
  );
}
