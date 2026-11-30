import { useId, useState } from "react";
import { Link } from "react-router-dom";

import { asset } from "@/lib/assets";
import { services } from "@/lib/site";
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

/**
 * Figma "Lets Have the Discussion" card, plus the "contact form submitted"
 * confirmation frame shown in its place once the enquiry goes through.
 */
export function ContactForm() {
  const id = useId();
  const [submitted, setSubmitted] = useState(false);
  const [pending, setPending] = useState(false);

  if (submitted) {
    return (
      <div className={styles.cardCentered}>
        <span className={styles.successIcon}>
          <img src={asset.checkmarkBadge01} alt="" />
        </span>
        <h2 className={styles.successTitle}>Enquiry received</h2>
        <p className={styles.successBody}>
          Thanks for reaching out. A member of the CX team will get back to you
          shortly.
        </p>
        <button
          type="button"
          onClick={() => setSubmitted(false)}
          className={styles.resetButton}
        >
          Send another enquiry
        </button>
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
        Lets Have the <span className={styles.titleAccent}>Discussion</span>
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

        <Field label="Business Name" htmlFor={`${id}-business`}>
          <input
            id={`${id}-business`}
            name="business"
            autoComplete="organization"
            placeholder="Business"
            className={styles.input}
          />
        </Field>

        <Field label="Work Email Address" htmlFor={`${id}-email`}>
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

        <Field label="Service Looking for" htmlFor={`${id}-service`}>
          <div className={styles.selectWrap}>
            <select
              id={`${id}-service`}
              name="service"
              defaultValue=""
              className={styles.select}
            >
              <option value="" disabled>
                Select Service
              </option>
              {services.map((service) => (
                <option key={service.slug} value={service.slug}>
                  {service.title}
                </option>
              ))}
            </select>
            <img src={asset.arrowUp01} alt="" className={styles.selectIcon} />
          </div>
        </Field>
      </div>

      <div className={styles.consent}>
        <p>“I agree to be contacted by the CX team regarding my inquiry.”</p>
        <p>
          Visit our <Link to="/privacy-policy">Privacy Policy</Link> to
          understand how we manage the information you provide.
        </p>
      </div>

      <button type="submit" disabled={pending} className={styles.submit}>
        {pending ? "Sending…" : "Submit Enquiry"}
        <img src={asset.arrowRight02} alt="" className={styles.submitIcon} />
      </button>
    </form>
  );
}
