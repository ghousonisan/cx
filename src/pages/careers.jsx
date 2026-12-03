import { Link } from "react-router-dom";

import { asset } from "@/lib/assets";
import { jobCategories } from "@/lib/careers-content";
import { usePageMeta } from "@/lib/use-page-meta";
import { PrimaryButton } from "@/components/ui";
import styles from "./careers.module.css";

export default function CareersPage() {
  usePageMeta(
    "Careers",
    "Find a role that fits your skills and take the next step in your career at CipherMuteX.",
  );

  return (
    <>
      <section className={styles.hero}>
        <div className={styles.heroInner}>
          <div className={styles.heroCopy}>
            <h1 className={styles.title}>
              Ready to Build{" "}
              <span className={styles.accent}>Something Great?</span>
            </h1>
            <p className={styles.subtitle}>
              Find a role that fits your skills and take the next step in your
              career.
            </p>
          </div>
          <PrimaryButton to="/careers#open-positions">
            See Open Positions
          </PrimaryButton>
        </div>
      </section>

      <section id="open-positions" className={styles.section}>
        <div className={styles.categories}>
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
                  <li key={job.slug}>
                    <Link
                      to={`/careers/${category.slug}/${job.slug}`}
                      className={styles.job}
                    >
                      <span className={styles.jobText}>
                        <span className={styles.jobTitle}>{job.title}</span>
                        <span className={styles.jobType}>{job.type}</span>
                      </span>
                      <span className={styles.applyLink}>
                        Apply Now
                        <img src={asset.arrowRight3} alt="" />
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
