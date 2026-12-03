import { useEffect, useRef } from "react";

import { useDialogClose } from "@/lib/use-dialog-close";
import { useScrollLock } from "@/lib/use-scroll-lock";
import styles from "./success-popup.module.css";

/** Rocket from Figma "contact form submitted" (1232:20408): layered vectors
 *  placed by percentage inside a 24px box, animated on a 2s loop. */
const rocketLayers = [
  { cls: "rocketBody", src: "/figma/rocket-body.svg", inset: "8.33% 25% 29.17% 25%", art: "-5% -6.25%" },
  { cls: "rocketWindow", src: "/figma/rocket-window.svg", inset: "29.17% 41.67% 54.17% 41.67%", art: "-18.75%" },
  { cls: "rocketFin", src: "/figma/rocket-finr.svg", inset: "45.83% 8.33% 29.17% 72.92%", art: "-12.5% -16.67%" },
  { cls: "rocketFin", src: "/figma/rocket-finl.svg", inset: "45.83% 72.92% 29.17% 8.33%", art: "-12.5% -16.67%" },
  { cls: "rocketFlame", src: "/figma/rocket-flame.svg", inset: "79.17% 39.58% 8.33% 39.58%", art: "-25% -15%" },
];

export function RocketIcon() {
  return (
    <span className={styles.rocket} aria-hidden>
      {rocketLayers.map((layer) => (
        <span
          key={layer.src}
          className={`${styles.layer} ${styles[layer.cls] ?? ""}`}
          style={{ inset: layer.inset }}
        >
          <span className={styles.art} style={{ inset: layer.art }}>
            <img src={layer.src} alt="" />
          </span>
        </span>
      ))}
    </span>
  );
}

/** File with a check from Figma "application form submitted" (1232:20611). */
export function FileCheckIcon() {
  const art = (src, inset) => (
    <span className={styles.art} style={{ inset }}>
      <img src={src} alt="" />
    </span>
  );
  return (
    <span className={styles.fileIcon} aria-hidden>
      <span className={`${styles.layer} ${styles.fcCorner}`} style={{ inset: "10.42% 18.75% 62.5% 54.17%" }}>
        {art("/figma/filecheck-corner.svg", "-11.54%")}
      </span>
      <span className={styles.layer} style={{ inset: "8.33% 16.67% 8.37% 16.67%" }}>
        {art("/figma/filecheck-body.svg", "-3.75% -4.69%")}
      </span>
      <span className={`${styles.layer} ${styles.fcTick}`} style={{ inset: "70.83% 12.5% 8.33% 58.33%" }}>
        <span className={styles.art} style={{ inset: "-15% -10.72%" }}>
          <svg viewBox="0 0 8.50037 6.50021" fill="none" preserveAspectRatio="none" overflow="visible">
            <path
              pathLength="1"
              d="M0.750164 3.7502C0.750164 3.7502 1.75016 4.2502 2.50016 5.7502C2.50016 5.7502 5.27956 1.5835 7.75016 0.750204"
              stroke="#141B34"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </span>
      </span>
    </span>
  );
}

/** Calendar with a check from Figma "call requested" (1232:20424). */
export function CalendarCheckIcon() {
  const art = (src, inset) => (
    <span className={styles.art} style={{ inset }}>
      <img src={src} alt="" />
    </span>
  );
  return (
    <span className={styles.calIcon} aria-hidden>
      <span className={styles.layer} style={{ inset: "8.33% 33.33% 75% 33.33%" }}>
        {art("/figma/cal-top.svg", "-18.75% -9.38%")}
      </span>
      <span className={styles.layer} style={{ inset: "16.67% 12.5% 8.33% 12.5%" }}>
        {art("/figma/cal-body.svg", "-4.17%")}
      </span>
      <span className={styles.layer} style={{ inset: "41.67% 12.5% 58.33% 12.5%" }}>
        {art("/figma/cal-line.svg", "-0.75px -4.17%")}
      </span>
      <span className={`${styles.layer} ${styles.calTick}`} style={{ inset: "56.25% 33.33% 22.92% 37.5%" }}>
        <span className={styles.art} style={{ inset: "-15% -10.72%" }}>
          <svg viewBox="0 0 8.50041 6.50022" fill="none" preserveAspectRatio="none" overflow="visible">
            <path
              pathLength="1"
              d="M0.750203 3.7502C0.750203 3.7502 2.2502 4.2502 2.7502 5.7502C2.7502 5.7502 4.9267 1.7502 7.7502 0.750204"
              stroke="#141B34"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </span>
      </span>
    </span>
  );
}

/**
 * The confirmation card from Figma "contact form submitted" shown as a popup
 * over the page: white 30px-radius card, animated icon plate, title, caption
 * and a dark "Done" button. Closes on Done, Escape or a click on the backdrop.
 * `icon` is the (animated) content of the grey icon plate.
 */
export function SuccessPopup({ icon, title, text, onDone, doneLabel = "Done", compact = false, plate = "", instant = false }) {
  const [closing, requestClose] = useDialogClose(onDone);
  const popupRef = useRef(null);

  useScrollLock(true);

  useEffect(() => {
    popupRef.current?.focus();
    const onKeyDown = (event) => {
      if (event.key === "Escape") requestClose();
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [requestClose]);

  return (
    <div
      className={[
        styles.backdrop,
        instant && styles.instant,
        closing && styles.closing,
      ]
        .filter(Boolean)
        .join(" ")}
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) requestClose();
      }}
    >
      <div
        ref={popupRef}
        tabIndex={-1}
        role="alertdialog"
        aria-modal="true"
        aria-label={title}
        className={styles.popup}
      >
        <span className={`${styles.plate} ${plate ? styles[plate] : ""}`}>{icon}</span>
        <div className={styles.copy}>
          <p className={styles.title}>{title}</p>
          <p className={styles.text}>{text}</p>
        </div>
        <button
          type="button"
          onClick={requestClose}
          className={compact ? `${styles.done} ${styles.doneCompact}` : styles.done}
        >
          {doneLabel}
        </button>
      </div>
    </div>
  );
}
