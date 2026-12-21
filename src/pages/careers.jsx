import { useState } from "react";
import { Link } from "react-router-dom";

import { asset } from "@/lib/assets";
import { jobCategories } from "@/lib/careers-content";
import { usePageMeta } from "@/lib/use-page-meta";
import AnimatedContent from "@/components/animated-content";
import { CtaPanel } from "@/components/cta-panel";
import { ResumeModal } from "@/components/resume-modal";
import { PrimaryButton } from "@/components/ui";
import styles from "./careers.module.css";

export default function CareersPage() {
  const [resumeOpen, setResumeOpen] = useState(false);
  const openCategories = jobCategories.filter(
    (category) => category.jobs.length > 0,
  );

  usePageMeta(
    "Careers",
    "Find a role that fits your skills and take the next step in your career at CipherMuteX.",
  );

  return (
    <>
      <section className={styles.hero}>
        <AnimatedContent
          distance={48}
          duration={0.8}
          stagger={0.12}
          threshold={0.05}
          className={styles.heroInner}
        >
          <div className={styles.heroCopy}>
            <h1 className={styles.title}>
              Work with us at{" "}
              <span className={styles.accent}>Cipher MuteX</span>
            </h1>
            <p className={styles.subtitle}>
              Explore opportunities in design, development and digital
              marketing. We’re based in Tiruchirappalli and work on websites,
              apps, software and campaigns for businesses.
            </p>
          </div>
          <PrimaryButton to="/careers#open-positions">
            View open roles
          </PrimaryButton>
        </AnimatedContent>
      </section>

      <section id="open-positions" className={styles.section}>
        <div className={styles.categories}>
          {openCategories.length === 0 ? (
            <p className={styles.emptyState}>
              There are no open roles at the moment. You can still share your
              résumé for future opportunities.
            </p>
          ) : null}
          {openCategories.map((category) => (
            <div key={category.slug} className={styles.category}>
              <AnimatedContent
                distance={40}
                duration={0.7}
                threshold={0.12}
                className={styles.categoryHead}
              >
                <div className={styles.categoryTitleRow}>
                  <h2 className={styles.categoryTitle}>{category.name}</h2>
                  <span className={styles.categoryCount}>
                    ( {category.jobs.length} Job
                    {category.jobs.length === 1 ? "" : "s"} )
                  </span>
                </div>
                <p className={styles.categoryBlurb}>{category.blurb}</p>
              </AnimatedContent>

              <AnimatedContent
                as="ul"
                distance={48}
                duration={0.7}
                stagger={0.08}
                threshold={0.1}
                className={styles.jobs}
              >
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
                        View role
                        <img src={asset.arrowRight3} alt="" />
                      </span>
                    </Link>
                  </li>
                ))}
              </AnimatedContent>
            </div>
          ))}
        </div>
      </section>

      <CtaPanel
        title="Interested in working with us?"
        body="Share your résumé and tell us what kind of work you’re looking for. Add a portfolio or work sample if it helps show what you do."
        action="Send your resume"
        onAction={() => setResumeOpen(true)}
      />

      <ResumeModal open={resumeOpen} onClose={() => setResumeOpen(false)} />
    </>
  );
}
