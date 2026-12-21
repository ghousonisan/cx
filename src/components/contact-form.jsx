import { sendForm, reportSendFailure } from "@/lib/submit-form";
import { useId, useRef, useState } from "react";
import { Link } from "react-router-dom";

import { asset } from "@/lib/assets";
import { services } from "@/lib/site";
import { FieldError, SelectField, phoneInputProps, useFormValidation } from "./form-validation";
import styles from "./form.module.css";
import { SuccessPopup } from "./success-popup";

const serviceOptions = [
  ...services.map((service) => ({ value: service.slug, label: service.title })),
  { value: "not-sure", label: "I’m not sure yet" },
];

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
  const { errors, isValid, fieldsReady, formProps, validateAll, fieldProps } =
    useFormValidation();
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
            placeholder="Enter the mobile number "
            className={styles.input}
            {...fieldProps("phone")}
          />
          <FieldError name="phone" errors={errors} />
        </Field>

        <Field label="Service Looking for" htmlFor={`${id}-service`}>
          <SelectField
            id={`${id}-service`}
            name="service"
            label="a service"
            placeholder="Select Service"
            options={serviceOptions}
            fieldProps={fieldProps("service")}
          />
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
        <label className={styles.consentCheck} htmlFor={`${id}-consent`}>
          <input
            id={`${id}-consent`}
            type="checkbox"
            name="consent"
            data-rule="checkbox"
            data-label="the consent"
            disabled={!fieldsReady}
            className={styles.checkbox}
            {...fieldProps("consent")}
          />
          <span className={styles.consentText}>
            <p>I agree that Cipher MuteX may contact me about my enquiry.</p>
            <p>
              Read our <Link to="/privacy-policy">Privacy Policy</Link> to
              learn how we handle your information.
            </p>
          </span>
        </label>
        <FieldError name="consent" errors={errors} />
      </div>

      <button
        type="submit"
        disabled={pending || !isValid}
        className={styles.submit}
      >
        {pending ? "Sending…" : "Submit Enquiry"}
        <img src={asset.arrowRight02} alt="" className={styles.submitIcon} />
      </button>
    </form>
    {popup}
    </>
  );
}
