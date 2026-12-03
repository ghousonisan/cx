import { useCallback, useEffect, useId, useMemo, useRef, useState } from "react";
import { Link } from "react-router-dom";

import { asset } from "@/lib/assets";
import { cx } from "@/lib/cx";
import { services } from "@/lib/site";
import { StartProjectContext } from "@/lib/start-project";
import styles from "./start-project-modal.module.css";

const MOBILE_PATTERN = /^[6-9]\d{9}$/;

function getMobileValidationMessage(digits) {
  if (!digits) {
    return "Please enter a 10-digit mobile number starting with 6, 7, 8, or 9.";
  }
  if (!/^[6-9]/.test(digits)) {
    return "Mobile number must start with 6, 7, 8, or 9.";
  }
  if (digits.length !== 10) {
    return "Mobile number must be 10 digits.";
  }
  return "";
}

function StartProjectModal({ onClose }) {
  const id = useId();
  const titleId = `${id}-title`;
  const [phone, setPhone] = useState("");
  const [service, setService] = useState("");
  const [pending, setPending] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [closing, setClosing] = useState(false);
  const nameInputRef = useRef(null);
  const doneButtonRef = useRef(null);
  const closingRef = useRef(false);
  const closeTimerRef = useRef(null);

  const requestClose = useCallback(() => {
    if (closingRef.current) return;
    closingRef.current = true;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      onClose();
      return;
    }
    setClosing(true);
    closeTimerRef.current = window.setTimeout(onClose, 240);
  }, [onClose]);

  useEffect(() => {
    if (submitted) {
      doneButtonRef.current?.focus();
    }
  }, [submitted]);

  useEffect(() => {
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    nameInputRef.current?.focus();

    const handleKeyDown = (event) => {
      if (event.key === "Escape") requestClose();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      if (closeTimerRef.current !== null) {
        window.clearTimeout(closeTimerRef.current);
      }
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [requestClose]);

  return (
    <div
      className={cx(styles.backdrop, closing && styles.backdropClosing)}
      onClick={(event) => {
        if (event.target === event.currentTarget) requestClose();
      }}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        className={cx(
          styles.dialog,
          submitted && styles.dialogSubmitted,
          closing && styles.dialogClosing,
        )}
      >
        {!submitted && (
          <button
            type="button"
            onClick={requestClose}
            aria-label="Close dialog"
            className={styles.closeButton}
          >
            <svg
              width="18"
              height="18"
              viewBox="0 0 18 18"
              fill="none"
              aria-hidden="true"
            >
              <path
                d="M3.5 3.5L14.5 14.5M14.5 3.5L3.5 14.5"
                stroke="currentColor"
                strokeWidth="1.6"
                strokeLinecap="round"
              />
            </svg>
          </button>
        )}

        {submitted ? (
          <div className={styles.submitted}>
            <span className={styles.successIcon} aria-hidden="true">
              <svg
                width="28"
                height="28"
                viewBox="0 0 24 24"
                fill="none"
              >
                <path
                  d="M12 2.5C12 2.5 16.5 6.2 16.5 12.2C16.5 14.3 15.9 16 15.3 17H8.7C8.1 16 7.5 14.3 7.5 12.2C7.5 6.2 12 2.5 12 2.5Z"
                  stroke="#0d244b"
                  strokeWidth="1.85"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <circle
                  cx="12"
                  cy="10.2"
                  r="1.8"
                  stroke="#0d244b"
                  strokeWidth="1.85"
                />
                <path
                  d="M7.6 13L5.2 15.3C4.85 15.65 4.8 16.15 5.05 16.55L6.1 17.45C6.75 17.85 7.75 17.5 8.5 17M16.4 13L18.8 15.3C19.15 15.65 19.2 16.15 18.95 16.55L17.9 17.45C17.25 17.85 16.25 17.5 15.5 17"
                  stroke="#0d244b"
                  strokeWidth="1.85"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <path
                  d="M9.8 19.2C10.2 20.4 11 21.3 12 21.5C13 21.3 13.8 20.4 14.2 19.2"
                  stroke="#0d244b"
                  strokeWidth="1.85"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </span>
            <h2 id={titleId} className={styles.successTitle}>
              Project enquiry received
            </h2>
            <p className={styles.successBody}>
              Our team will contact you within 24 hours.
            </p>
            <button
              ref={doneButtonRef}
              type="button"
              onClick={requestClose}
              className={styles.doneButton}
            >
              Done
            </button>
          </div>
        ) : (
          <>
            <div className={styles.header}>
              <h2 id={titleId} className={styles.title}>
                Start a Project With Us
              </h2>
              <p className={styles.subtitle}>
                Let&apos;s talk about your project and find the right solution
                together.
              </p>
            </div>

            <form
              className={styles.form}
              onSubmit={(event) => {
                event.preventDefault();
                if (!MOBILE_PATTERN.test(phone)) return;
                setPending(true);
                // No backend is specified in the design; the form resolves locally.
                window.setTimeout(() => {
                  setPending(false);
                  setSubmitted(true);
                }, 400);
              }}
            >
              <div className={styles.field}>
                <label htmlFor={`${id}-name`} className={styles.label}>
                  Your Name
                </label>
                <input
                  ref={nameInputRef}
                  id={`${id}-name`}
                  name="name"
                  required
                  autoComplete="name"
                  placeholder="Name"
                  className={styles.input}
                />
              </div>

              <div className={styles.field}>
                <label htmlFor={`${id}-email`} className={styles.label}>
                  Work Email Address
                </label>
                <input
                  id={`${id}-email`}
                  name="email"
                  type="email"
                  required
                  autoComplete="email"
                  placeholder="Email Address"
                  className={styles.input}
                />
              </div>

              <div className={styles.field}>
                <label htmlFor={`${id}-phone`} className={styles.label}>
                  Mobile Number
                </label>
                <input
                  id={`${id}-phone`}
                  name="phone"
                  type="tel"
                  inputMode="numeric"
                  required
                  maxLength={10}
                  pattern="[6-9][0-9]{9}"
                  autoComplete="tel-national"
                  placeholder="phone"
                  value={phone}
                  onChange={(event) => {
                    const digits = event.target.value
                      .replace(/\D/g, "")
                      .replace(/^[0-5]+/, "")
                      .slice(0, 10);
                    setPhone(digits);
                    event.target.setCustomValidity(
                      digits ? getMobileValidationMessage(digits) : "",
                    );
                  }}
                  onInvalid={(event) => {
                    event.target.setCustomValidity(
                      getMobileValidationMessage(phone),
                    );
                  }}
                  className={styles.input}
                />
              </div>

              <div className={styles.field}>
                <label htmlFor={`${id}-service`} className={styles.label}>
                  Service Looking for
                </label>
                <div className={styles.selectWrap}>
                  <select
                    id={`${id}-service`}
                    name="service"
                    value={service}
                    onChange={(event) => setService(event.target.value)}
                    className={cx(
                      styles.select,
                      service === "" && styles.selectPlaceholder,
                    )}
                  >
                    <option value="" disabled>
                      Select Service
                    </option>
                    {services.map((item) => (
                      <option key={item.slug} value={item.slug}>
                        {item.title}
                      </option>
                    ))}
                  </select>
                  <img
                    src={asset.arrowDown01}
                    alt=""
                    className={styles.selectIcon}
                  />
                </div>
              </div>

              <p className={styles.consentTop}>
                &ldquo;I agree to be contacted by the CX team regarding my
                inquiry.&rdquo;
              </p>

              <button
                type="submit"
                disabled={pending}
                className={styles.submit}
              >
                {pending ? "Sending..." : "Submit"}
                <img
                  src={asset.arrowRight02}
                  alt=""
                  className={styles.submitIcon}
                />
              </button>

              <p className={styles.privacyNote}>
                Visit our{" "}
                <Link to="/privacy-policy" onClick={onClose}>
                  Privacy Policy
                </Link>{" "}
                to understand how we manage the information you provide.
              </p>
            </form>
          </>
        )}
      </div>
    </div>
  );
}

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
      {open ? <StartProjectModal onClose={closeModal} /> : null}
    </StartProjectContext.Provider>
  );
}
