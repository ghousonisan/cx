import { sendForm, reportSendFailure } from "@/lib/submit-form";
import { useId, useRef, useState } from "react";
import { Link } from "react-router-dom";

import { asset } from "@/lib/assets";
import { services } from "@/lib/site";
import { FieldError, phoneInputProps, useFormValidation } from "./form-validation";
import styles from "./form.module.css";
import { SuccessPopup } from "./success-popup";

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
  const { errors, formProps, validateAll, fieldProps } = useFormValidation();
  const formRef = useRef(null);

  const closePopup = () => {
    setSubmitted(false);
    formRef.current?.reset();
  };

  const popup = submitted ? (
    <SuccessPopup
      onDone={closePopup}
      title="Message Sent Successfully!"
      text="Thanks for reaching out. Our team will get back to you within 24 hours."
      icon={
        <span className={styles.sentIcon} aria-hidden>
          <span className={styles.sentLayerA}>
            <span className={styles.sentArt} style={{ inset: "-4.41% -3.75%" }}>
              <img src={asset.mailSendA} alt="" />
            </span>
          </span>
          <span className={styles.sentLayerB}>
            <span className={styles.sentArt} style={{ inset: "-13.04% -1.85% -15% -1.85%" }}>
              <img src={asset.mailSendB} alt="" />
            </span>
          </span>
          <span className={styles.sentLayerC}>
            <span className={styles.sentArt} style={{ inset: "-15% -9.38%" }}>
              <img src={asset.mailSendC} alt="" />
            </span>
          </span>
        </span>
      }
    />
  ) : null;

  return (
    <>
    <form
      ref={formRef}
      className={styles.card}
      {...formProps}
      onSubmit={(event) => {
        event.preventDefault();
        const form = event.currentTarget;
        if (!validateAll(form)) return;
        setPending(true);
        sendForm(form, { kind: "contact", source: "Contact form" })
          .then(() => {
            form.reset();
            setSubmitted(true);
          })
          .catch(reportSendFailure)
          .finally(() => setPending(false));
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
            data-rule="text"
            data-label="Name"
            autoComplete="name"
            placeholder="Name"
            className={styles.input}
            {...fieldProps("name")}
          />
          <FieldError name="name" errors={errors} />
        </Field>

        <Field label="Business Name" htmlFor={`${id}-business`}>
          <input
            id={`${id}-business`}
            name="business"
            data-rule="text"
            data-label="Business name"
            autoComplete="organization"
            placeholder="Business"
            className={styles.input}
            {...fieldProps("business")}
          />
          <FieldError name="business" errors={errors} />
        </Field>

        <Field label="Email Address" htmlFor={`${id}-email`}>
          <input
            id={`${id}-email`}
            name="email"
            type="email"
            data-rule="email"
            autoComplete="email"
            placeholder="Email Address"
            className={styles.input}
            {...fieldProps("email")}
          />
          <FieldError name="email" errors={errors} />
        </Field>

        <Field label="Mobile Number" htmlFor={`${id}-phone`}>
          <input
            id={`${id}-phone`}
            name="phone"
            {...phoneInputProps}
            placeholder="+91 - "
            className={styles.input}
            {...fieldProps("phone")}
          />
          <FieldError name="phone" errors={errors} />
        </Field>

        <Field label="Service Looking for" htmlFor={`${id}-service`}>
          <div className={styles.selectWrap}>
            <select
              id={`${id}-service`}
              name="service"
              defaultValue=""
              data-rule="select"
              data-label="a service"
              className={styles.select}
              {...fieldProps("service")}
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
          <FieldError name="service" errors={errors} />
        </Field>

        {/* Optional: no data-rule, so it isn't validated or marked with *. */}
        <Field label="Message" htmlFor={`${id}-message`}>
          <textarea
            id={`${id}-message`}
            name="message"
            rows={4}
            maxLength={2000}
            placeholder="Tell us about your project (optional)"
            className={`${styles.input} ${styles.textarea}`}
          />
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
    {popup}
    </>
  );
}
