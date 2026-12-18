import { sendForm, reportSendFailure } from "@/lib/submit-form";
import { useCallback, useEffect, useId, useMemo, useState } from "react";
import { Link } from "react-router-dom";

import { asset } from "@/lib/assets";
import { useDialogClose } from "@/lib/use-dialog-close";
import { useScrollLock } from "@/lib/use-scroll-lock";
import { services } from "@/lib/site";
import { StartProjectContext } from "@/lib/start-project";
import { FieldError, phoneInputProps, useFormValidation } from "./form-validation";
import formStyles from "./form.module.css";
import { RocketIcon, SuccessPopup } from "./success-popup";
import styles from "./start-project-modal.module.css";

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
        text="Our team will contact you within 24 hours."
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
                Start a Project With Us
              </h2>
              <p className={styles.subtitle}>
                Let&apos;s talk about your project and find the right
                solution together.
              </p>
            </div>

            <div className={styles.card}>
              <div className={formStyles.fields}>
                <div className={formStyles.field}>
                  <label htmlFor={`${id}-name`} className={formStyles.label}>
                    Your Name
                  </label>
                  <input
                    id={`${id}-name`}
                    name="name"
                    data-rule="text"
                    data-label="Name"
                    autoComplete="name"
                    placeholder="Name"
                    className={formStyles.input}
                    {...fieldProps("name")}
                  />
                  <FieldError name="name" errors={errors} />
                </div>

                <div className={formStyles.field}>
                  <label htmlFor={`${id}-email`} className={formStyles.label}>
                    Work Email Address
                  </label>
                  <input
                    id={`${id}-email`}
                    name="email"
                    type="email"
                    data-rule="email"
                    autoComplete="email"
                    placeholder="Email Address"
                    className={formStyles.input}
                    {...fieldProps("email")}
                  />
                  <FieldError name="email" errors={errors} />
                </div>

                <div className={formStyles.field}>
                  <label htmlFor={`${id}-phone`} className={formStyles.label}>
                    Mobile Number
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
                    Service Looking for
                  </label>
                  <div className={formStyles.selectWrap}>
                    <select
                      id={`${id}-service`}
                      name="service"
                      defaultValue=""
                      data-rule="select"
                      data-label="a service"
                      className={formStyles.select}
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
                    <img
                      src={asset.arrowUp01}
                      alt=""
                      className={formStyles.selectIcon}
                    />
                  </div>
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
                {pending ? "Sending…" : "Submit"}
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
