import { sendForm, reportSendFailure } from "@/lib/submit-form";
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
export function ApplicationForm({ role, askRole = false, onDone, onSubmitted }) {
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
    onDone?.();
  };

  const popup = submitted ? (
    <SuccessPopup
      onDone={closePopup}
      compact
      title="Application received"
      text="Thank you for applying. We’ll contact you if you’re shortlisted."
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
        const form = event.currentTarget;
        if (!validateAll(form)) return;
        setPending(true);
        sendForm(form, { kind: "careers" })
          .then(() => {
            form.reset();
            setFileName(null);
            setSubmitted(true);
            onSubmitted?.();
          })
          .catch(reportSendFailure)
          .finally(() => setPending(false));
      }}
    >
      <p className={cx(styles.title, styles.titleMedium)}>
        {askRole ? "Send your résumé" : "Apply for this role"}
      </p>
      {askRole ? null : <input type="hidden" name="role" value={role} />}

      <div className={styles.fields}>
        <Field label="Full name" htmlFor={`${id}-name`}>
          <input
            id={`${id}-name`}
            name="name"
            data-rule="text"
            data-label="Name"
            autoComplete="name"
            placeholder="Full name"
            className={styles.input}
            {...fieldProps("name")}
          />
          <FieldError name="name" errors={errors} />
        </Field>

        <Field label="Email address" htmlFor={`${id}-email`}>
          <input
            id={`${id}-email`}
            name="email"
            type="email"
            data-rule="email"
            autoComplete="email"
            placeholder="Email address"
            className={styles.input}
            {...fieldProps("email")}
          />
          <FieldError name="email" errors={errors} />
        </Field>

        <Field label="Mobile number" htmlFor={`${id}-phone`}>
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

        {askRole ? (
          <>
            <Field label="Role you’re interested in" htmlFor={`${id}-role`}>
              <input
                id={`${id}-role`}
                name="role"
                data-rule="text"
                data-label="role"
                placeholder="Role"
                className={styles.input}
                {...fieldProps("role")}
              />
              <FieldError name="role" errors={errors} />
            </Field>

          </>
        ) : (
          <>
            <Field label="Portfolio URL (optional)" htmlFor={`${id}-portfolio`}>
              <input
                id={`${id}-portfolio`}
                name="portfolio"
                type="url"
                data-rule="url"
                data-optional="true"
                data-label="Portfolio link"
                placeholder="Portfolio URL"
                className={styles.input}
                {...fieldProps("portfolio")}
              />
              <FieldError name="portfolio" errors={errors} />
            </Field>

          </>
        )}

        <Field label="Résumé" htmlFor={`${id}-resume`}>
          <label
            htmlFor={`${id}-resume`}
            className={cx(styles.fileLabel, fileName && styles.fileChosen)}
          >
            <img src={asset.upload01} alt="" className={styles.fileIcon} />
            <span>{fileName ?? "Choose file"}</span>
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

      <div className={styles.consent}>
        <label className={styles.consentCheck} htmlFor={`${id}-consent`}>
          <input
            id={`${id}-consent`}
            type="checkbox"
            name="consent"
            data-rule="checkbox"
            data-label="the consent"
            className={styles.checkbox}
            {...fieldProps("consent")}
          />
          <span>
            I agree that Cipher MuteX may contact me about this application.
          </span>
        </label>
        <FieldError name="consent" errors={errors} />
      </div>

      <button type="submit" disabled={pending} className={styles.submit}>
        {pending ? "Sending…" : "Submit application"}
        <img src={asset.arrowRight02} alt="" className={styles.submitIcon} />
      </button>
    </form>
    {popup}
    </>
  );
}
