import { useEffect, useId, useState } from "react";

import { asset } from "@/lib/assets";
import { useDialogClose } from "@/lib/use-dialog-close";
import { useScrollLock } from "@/lib/use-scroll-lock";
import { ApplicationForm } from "./application-form";
import styles from "./resume-modal.module.css";

/**
 * "Send us your Resume" overlay for the careers page: the same Submit Form
 * card used on the job pages, but with a free-text "Job Applying For" field
 * because the visitor isn't applying to one specific posting.
 */
export function ResumeModal({ open, onClose }) {
  const id = useId();
  const [closing, requestClose] = useDialogClose(onClose);
  const [sent, setSent] = useState(false);

  useEffect(() => {
    if (!open) return undefined;
    setSent(false);
    const onKeyDown = (event) => {
      if (event.key === "Escape") requestClose();
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [open, requestClose]);

  useScrollLock(open);

  if (!open) return null;

  return (
    <div
      className={`${styles.backdrop} ${closing ? styles.closing : ""} ${sent ? styles.sent : ""}`}
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) requestClose();
      }}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-label="Send us your resume"
        id={id}
        className={styles.dialog}
      >
        <button
          type="button"
          onClick={requestClose}
          aria-label="Close"
          className={styles.close}
        >
          <img src={asset.cancel01} alt="" />
        </button>
        <ApplicationForm
          askRole
          onDone={onClose}
          onSubmitted={() => setSent(true)}
        />
      </div>
    </div>
  );
}
