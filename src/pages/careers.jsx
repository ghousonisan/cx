import { Link } from "react-router-dom";

import { asset } from "@/lib/assets";
import { jobCategories } from "@/lib/careers-content";
import { usePageMeta } from "@/lib/use-page-meta";
import { Container, PrimaryButton } from "@/components/ui";
import styles from "./careers.module.css";

export default function CareersPage() {
  usePageMeta(
    "Careers",
    "Find a role that fits your skills and take the next step in your career at CipherMuteX.",
  );

  return (
    <>
      <section className={styles.hero}>
        <Container className={styles.heroInner}>
          <h1 className={styles.title}>
            Ready to Build{" "}
            <span className={styles.accent}>Something Great?</span>
          </h1>
          <p className={styles.subtitle}>
            Find a role that fits your skills and take the next step in your
            career.
          </p>
          <PrimaryButton to="/careers#open-positions" withArrow={false}>
            See Open Positions
          </PrimaryButton>
        </Container>
      </section>

      <section id="open-positions" className={styles.section}>
        <Container className={styles.categories}>
          {jobCategories.map((category) => (
            <div key={category.slug} className={styles.category}>
              <div className={styles.categoryHead}>
                <div className={styles.categoryTitleRow}>
                  <h2 className={styles.categoryTitle}>{category.name}</h2>
                  <span className={styles.categoryCount}>
                    ( {category.jobs.length} Job
                    {category.jobs.length === 1 ? "" : "s"} )
                  </span>
                </div>
                <p className={styles.categoryBlurb}>{category.blurb}</p>
              </div>

              <ul className={styles.jobs}>
                {category.jobs.map((job) => (
                  <li key={job.slug} className={styles.job}>
                    <div className={styles.jobText}>
                      <h3 className={styles.jobTitle}>{job.title}</h3>
                      <p className={styles.jobType}>{job.type}</p>
                    </div>
                    <Link
                      to={`/careers/${category.slug}/${job.slug}`}
                      className={styles.applyLink}
                    >
                      Apply Now
                      <img src={asset.arrowRight02} alt="" />
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </Container>
      </section>
    </>
  );
}
