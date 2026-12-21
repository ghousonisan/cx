import { sendForm, reportSendFailure } from "@/lib/submit-form";
import { useCallback, useEffect, useId, useMemo, useState } from "react";
import { Link } from "react-router-dom";

import { asset } from "@/lib/assets";
import { useDialogClose } from "@/lib/use-dialog-close";
import { useScrollLock } from "@/lib/use-scroll-lock";
import { services } from "@/lib/site";
import { StartProjectContext } from "@/lib/start-project";
import { FieldError, SelectField, phoneInputProps, useFormValidation } from "./form-validation";
import formStyles from "./form.module.css";
import { RocketIcon, SuccessPopup } from "./success-popup";
import styles from "./start-project-modal.module.css";

const serviceOptions = services.map((service) => ({
  value: service.slug,
  label: service.title,
}));

/**
 * Figma "start a project overlay" (node 1178:10218), triggered from the home
 * hero's "Start a Project" button, plus the "contact form submitted" frame
 * (node 1232:20408) shown in its place once the enquiry goes through.
 */
export function StartProjectModal({ open, onClose }) {
  const id = useId();
  const [submitted, setSubmitted] = useState(false);
  const [pending, setPending] = useState(false);
  const { errors, formProps, validateAll, fieldProps } = useFormValidation();
  const [closing, requestClose] = useDialogClose(onClose);

  // Reset to the form view the next time the overlay is opened, and let
  // Escape close it like any other dialog.
  useEffect(() => {
    if (!open) return undefined;

    setSubmitted(false);
    setPending(false);

    const onKeyDown = (event) => {
      if (event.key === "Escape") requestClose();
    };
    document.addEventListener("keydown", onKeyDown);

    return () => {
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [open, requestClose]);

  useScrollLock(open);

  if (!open) return null;

  if (submitted) {
    return (
      <SuccessPopup
        onDone={onClose}
        instant
        icon={<RocketIcon />}
        title="Project enquiry received"
        text="We’ll contact you to discuss your project."
      />
    );
  }

  return (
    <div
      className={`${styles.backdrop} ${closing ? styles.closing : ""}`}
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) requestClose();
      }}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby={`${id}-title`}
        className={styles.panel}
      >
        <button
          type="button"
          onClick={requestClose}
          aria-label="Close"
          className={styles.close}
        >
          <img src={asset.cancel01} alt="" />
        </button>

        <>
          <form className={styles.form} {...formProps} onSubmit={(event) => {
            event.preventDefault();
            const form = event.currentTarget;
            if (!validateAll(form)) return;
            setPending(true);
            sendForm(form, { kind: "contact", source: "Start a project" })
              .then(() => setSubmitted(true))
              .catch(reportSendFailure)
              .finally(() => setPending(false));
          }}>
            <div className={styles.header}>
              <h2 id={`${id}-title`} className={styles.title}>
                Start a project with Cipher MuteX
              </h2>
              <p className={styles.subtitle}>
                Share your contact details so we can talk through your goals
                and the scope of your project.
              </p>
            </div>

            <div className={styles.card}>
              <div className={formStyles.fields}>
                <div className={formStyles.field}>
                  <label htmlFor={`${id}-name`} className={formStyles.label}>
                    Full name
                  </label>
                  <input
                    id={`${id}-name`}
                    name="name"
                    data-rule="text"
                    data-label="Name"
                    autoComplete="name"
                    placeholder="Full name"
                    className={formStyles.input}
                    {...fieldProps("name")}
                  />
                  <FieldError name="name" errors={errors} />
                </div>

                <div className={formStyles.field}>
                  <label htmlFor={`${id}-email`} className={formStyles.label}>
                    Work email
                  </label>
                  <input
                    id={`${id}-email`}
                    name="email"
                    type="email"
                    data-rule="email"
                    autoComplete="email"
                    placeholder="Work email"
                    className={formStyles.input}
                    {...fieldProps("email")}
                  />
                  <FieldError name="email" errors={errors} />
                </div>

                <div className={formStyles.field}>
                  <label htmlFor={`${id}-phone`} className={formStyles.label}>
                    Mobile number
                  </label>
                  <input
                    id={`${id}-phone`}
                    name="phone"
                    {...phoneInputProps}
                    placeholder="+91 - "
                    className={formStyles.input}
                    {...fieldProps("phone")}
                  />
                  <FieldError name="phone" errors={errors} />
                </div>

                <div className={formStyles.field}>
                  <label
                    htmlFor={`${id}-service`}
                    className={formStyles.label}
                  >
                    Service you’re interested in
                  </label>
                  <SelectField
                    id={`${id}-service`}
                    name="service"
                    label="a service"
                    placeholder="Select Service"
                    options={serviceOptions}
                    fieldProps={fieldProps("service")}
                  />
                  <FieldError name="service" errors={errors} />
                </div>

                <p className={styles.consent}>
                  &ldquo;I agree to be contacted by the CX team regarding my
                  inquiry.&rdquo;
                </p>
              </div>

              <button
                type="submit"
                disabled={pending}
                className={styles.submit}
              >
                {pending ? "Sending…" : "Submit project enquiry"}
                <img
                  src={asset.arrowRight02}
                  alt=""
                  className={styles.submitIcon}
                />
              </button>
            </div>
          </form>

          <p className={styles.privacyNote}>
            Visit our <Link to="/privacy-policy">Privacy Policy</Link> to
            understand how we manage the information you provide.
          </p>
        </>
      </div>
    </div>
  );
}

/**
 * Provides `openModal()` / `closeModal()` to the whole site (see
 * `useStartProject` in `@/lib/start-project`) and renders the overlay once.
 */
export function StartProjectProvider({ children }) {
  const [open, setOpen] = useState(false);

  const openModal = useCallback(() => setOpen(true), []);
  const closeModal = useCallback(() => setOpen(false), []);

  const value = useMemo(
    () => ({ openModal, closeModal }),
    [openModal, closeModal],
  );

  return (
    <StartProjectContext.Provider value={value}>
      {children}
      <StartProjectModal open={open} onClose={closeModal} />
    </StartProjectContext.Provider>
  );
}
