import { sendForm, reportSendFailure } from "@/lib/submit-form";
import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";

import { asset } from "@/lib/assets";
import { services } from "@/lib/site";
import { useDialogClose } from "@/lib/use-dialog-close";
import { useScrollLock } from "@/lib/use-scroll-lock";
import { FieldError, phoneInputProps, useFormValidation } from "./form-validation";
import formStyles from "./form.module.css";
import { CalendarCheckIcon, SuccessPopup } from "./success-popup";
import projectStyles from "./start-project-modal.module.css";
import styles from "./schedule-call.module.css";

const ScheduleCallContext = createContext({ openScheduleCall: () => {} });

export const useScheduleCall = () => useContext(ScheduleCallContext);

/**
 * Provides `openScheduleCall()` to the whole site and renders the overlay once:
 * Figma "Get free Consultation" (1141:3837) and, after submitting, the
 * "call requested" confirmation (1232:20424).
 */
export function ScheduleCallProvider({ children }) {
  const [open, setOpen] = useState(false);
  const openScheduleCall = useCallback(() => setOpen(true), []);
  const close = useCallback(() => setOpen(false), []);
  const value = useMemo(() => ({ openScheduleCall }), [openScheduleCall]);

  return (
    <ScheduleCallContext.Provider value={value}>
      {children}
      {open ? <ScheduleCallDialog onClose={close} /> : null}
    </ScheduleCallContext.Provider>
  );
}

function ScheduleCallDialog({ onClose }) {
  const [submitted, setSubmitted] = useState(false);
  const [pending, setPending] = useState(false);
  const { errors, formProps, validateAll, fieldProps } = useFormValidation();
  const [closing, requestClose] = useDialogClose(onClose);

  useScrollLock(true);

  useEffect(() => {
    const onKeyDown = (event) => {
      if (event.key === "Escape") requestClose();
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [requestClose]);

  if (submitted) {
    return (
      <SuccessPopup
        onDone={onClose}
        instant
        plate="plateCall"
        compact
        icon={<CalendarCheckIcon />}
        title="Request Received"
        text="We'll reach out to schedule your call."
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
        aria-labelledby="schedule-call-title"
        className={styles.panel}
      >
        <aside className={styles.aside}>
          <div className={styles.asideCopy}>
            <p className={styles.asideTitle}>
              <strong>Building Digital Solutions</strong> That Move Business
              Forward
            </p>
            <p className={styles.asideText}>
              Smart technology and thoughtful design that turn your ideas into
              results.
            </p>
          </div>
        </aside>

        <div className={styles.formSide}>
          <button
            type="button"
            onClick={requestClose}
            aria-label="Close"
            className={styles.close}
          >
            <img src={asset.cancel01} alt="" />
          </button>

          <form
            className={projectStyles.form}
            {...formProps}
            onSubmit={(event) => {
              event.preventDefault();
              const form = event.currentTarget;
              if (!validateAll(form)) return;
              setPending(true);
              sendForm(form, { kind: "contact", source: "Schedule a call" })
                .then(() => setSubmitted(true))
                .catch(reportSendFailure)
                .finally(() => setPending(false));
            }}
          >
            <div className={projectStyles.header}>
              <h2 id="schedule-call-title" className={projectStyles.title}>
                Schedule a Call With Us
              </h2>
              <p className={projectStyles.subtitle}>
                Let&apos;s talk about your project and find the right solution
                together.
              </p>
            </div>

            <div className={projectStyles.card}>
              <div className={formStyles.fields}>
                <div className={formStyles.field}>
                  <label htmlFor="sc-name" className={formStyles.label}>
                    Your Name
                  </label>
                  <input
                    id="sc-name"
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
                  <label htmlFor="sc-phone" className={formStyles.label}>
                    Mobile Number
                  </label>
                  <input
                    id="sc-phone"
                    name="phone"
                    {...phoneInputProps}
                    placeholder="+91 - "
                    className={formStyles.input}
                    {...fieldProps("phone")}
                  />
                  <FieldError name="phone" errors={errors} />
                </div>

                <div className={formStyles.field}>
                  <label htmlFor="sc-service" className={formStyles.label}>
                    Service Looking for
                  </label>
                  <div className={formStyles.selectWrap}>
                    <select
                      id="sc-service"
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

                <p className={projectStyles.consent}>
                  &ldquo;I agree to be contacted by the CX team regarding my
                  inquiry.&rdquo;
                </p>
              </div>

              <button
                type="submit"
                disabled={pending}
                className={`${projectStyles.submit} ${styles.book}`}
              >
                {pending ? "Sending…" : "Book Call"}
                <img
                  src={asset.arrowRight02}
                  alt=""
                  className={projectStyles.submitIcon}
                />
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
