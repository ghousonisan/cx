import { cx } from "@/lib/cx";
import { useId, useRef, useState } from "react";

import { asset } from "@/lib/assets";
import { FieldError, phoneInputProps, useFormValidation } from "./form-validation";

import styles from "./form.module.css";
import { FileCheckIcon, SuccessPopup } from "./success-popup";

function Field({ label, htmlFor, children }) {
  return (
    <div className={styles.field}>
      <label htmlFor={htmlFor} className={cx(styles.label, styles.labelSmall)}>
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
  const { errors, formProps, validateAll, fieldProps } = useFormValidation();
  const formRef = useRef(null);

  const closePopup = () => {
    setSubmitted(false);
    setFileName(null);
    formRef.current?.reset();
  };

  const popup = submitted ? (
    <SuccessPopup
      onDone={closePopup}
      compact
      title="Application Received!"
      text="We'll be in touch if you're shortlisted."
      icon={<FileCheckIcon />}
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
        if (!validateAll(event.currentTarget)) return;
        setPending(true);
        // No backend is specified in the design; the form resolves locally.
        window.setTimeout(() => {
          setPending(false);
          setSubmitted(true);
        }, 400);
      }}
    >
      <p className={cx(styles.title, styles.titleMedium)}>Submit Form</p>
      <input type="hidden" name="role" value={role} />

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

        <Field label="Portfolio Website Link" htmlFor={`${id}-portfolio`}>
          <input
            id={`${id}-portfolio`}
            name="portfolio"
            type="url"
            data-rule="url"
            data-optional="true"
            data-label="Portfolio link"
            placeholder="Portfolio Link"
            className={styles.input}
            {...fieldProps("portfolio")}
          />
          <FieldError name="portfolio" errors={errors} />
        </Field>

        <Field label="Upload Your Resume" htmlFor={`${id}-resume`}>
          <label
            htmlFor={`${id}-resume`}
            className={cx(styles.fileLabel, fileName && styles.fileChosen)}
          >
            <img src={asset.upload01} alt="" className={styles.fileIcon} />
            <span>{fileName ?? "Upload Your Resume"}</span>
            <input
              id={`${id}-resume`}
              name="resume"
              type="file"
              accept=".pdf,.doc,.docx"
              data-rule="file"
              data-label="Resume"
              className="srOnly"
              {...fieldProps("resume")}
              onChange={(event) =>
                setFileName(event.target.files?.[0]?.name ?? null)
              }
            />
          </label>
          <FieldError name="resume" errors={errors} />
        </Field>
      </div>

      <p className={styles.consent}>
        “I agree to be contacted by the CX team regarding my inquiry.”
      </p>

      <button type="submit" disabled={pending} className={styles.submit}>
        {pending ? "Sending…" : "Submit Form"}
        <img src={asset.arrowRight02} alt="" className={styles.submitIcon} />
      </button>
    </form>
    {popup}
    </>
  );
}
