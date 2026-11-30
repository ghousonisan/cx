import { cx } from "@/lib/cx";
import { useId, useState } from "react";
import { Link } from "react-router-dom";

import { asset } from "@/lib/assets";

import styles from "./form.module.css";

function Field({ label, htmlFor, children }) {
  return (
    <div className={styles.field}>
      <label htmlFor={htmlFor} className={styles.label}>
        {label}
      </label>
      {children}
    </div>
  );
}

/** Figma "Careers development" application card and its submitted state. */
export function ApplicationForm({ role }) {
  const id = useId();
  const [submitted, setSubmitted] = useState(false);
  const [pending, setPending] = useState(false);
  const [fileName, setFileName] = useState(null);

  if (submitted) {
    return (
      <div className={styles.cardCentered}>
        <span className={styles.successIcon}>
          <img src={asset.checkmarkBadge01} alt="" />
        </span>
        <h2 className={styles.successTitle}>Application received</h2>
        <p className={styles.successBody}>
          Thanks for applying for {role}. Our team will review your application
          and get back to you.
        </p>
      </div>
    );
  }

  return (
    <form
      className={styles.card}
      onSubmit={(event) => {
        event.preventDefault();
        setPending(true);
        // No backend is specified in the design; the form resolves locally.
        window.setTimeout(() => {
          setPending(false);
          setSubmitted(true);
        }, 400);
      }}
    >
      <p className={styles.title}>
        Apply for <span className={styles.titleAccent}>{role}</span>
      </p>

      <div className={styles.fields}>
        <Field label="Your Name" htmlFor={`${id}-name`}>
          <input
            id={`${id}-name`}
            name="name"
            required
            autoComplete="name"
            placeholder="Name"
            className={styles.input}
          />
        </Field>

        <Field label="Email Address" htmlFor={`${id}-email`}>
          <input
            id={`${id}-email`}
            name="email"
            type="email"
            required
            autoComplete="email"
            placeholder="Email Address"
            className={styles.input}
          />
        </Field>

        <Field label="Mobile Number" htmlFor={`${id}-phone`}>
          <input
            id={`${id}-phone`}
            name="phone"
            type="tel"
            autoComplete="tel"
            placeholder="+91 - "
            className={styles.input}
          />
        </Field>

        <Field label="Portfolio Website Link" htmlFor={`${id}-portfolio`}>
          <input
            id={`${id}-portfolio`}
            name="portfolio"
            type="url"
            placeholder="Portfolio Link"
            className={styles.input}
          />
        </Field>

        <Field label="Upload Your Resume" htmlFor={`${id}-resume`}>
          <label
            htmlFor={`${id}-resume`}
            className={cx(styles.fileLabel, fileName && styles.fileChosen)}
          >
            <span>{fileName ?? "Upload Your Resume"}</span>
            <img src={asset.upload01} alt="" className={styles.fileIcon} />
            <input
              id={`${id}-resume`}
              name="resume"
              type="file"
              accept=".pdf,.doc,.docx"
              className="srOnly"
              onChange={(event) =>
                setFileName(event.target.files?.[0]?.name ?? null)
              }
            />
          </label>
        </Field>
      </div>

      <p className={styles.consent}>
        “I agree to be contacted by the CX team regarding my inquiry.” See our{" "}
        <Link to="/privacy-policy">Privacy Policy</Link>.
      </p>

      <button type="submit" disabled={pending} className={styles.submit}>
        {pending ? "Sending…" : "Submit Form"}
        <img src={asset.arrowRight02} alt="" className={styles.submitIcon} />
      </button>
    </form>
  );
}
