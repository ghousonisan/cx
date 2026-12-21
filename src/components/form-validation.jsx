import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";

import { cx } from "@/lib/cx";
import { asset } from "@/lib/assets";
import styles from "./form.module.css";

/**
 * Basic client-side validation shared by every form on the site.
 *
 * Mark a control with `data-rule` (text | email | phone | url | select | file)
 * and `data-label`; spread `formProps` on the <form> and call `validateAll`
 * from onSubmit. Fields are checked on blur and re-checked as the visitor
 * fixes them, with the message shown under the field.
 */

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

function isUrl(value) {
  try {
    const url = new URL(/^https?:\/\//i.test(value) ? value : `https://${value}`);
    return /^https?:$/.test(url.protocol) && url.hostname.includes(".");
  } catch {
    return false;
  }
}

function check(el) {
  const rule = el.dataset.rule;
  const label = el.dataset.label ?? "this field";
  const value = el.type === "file" ? "" : el.value.trim();

  switch (rule) {
    case "text":
      if (!value) return `Enter your ${label.toLowerCase()}.`;
      if (value.length < 2) return `${label} must be at least 2 characters.`;
      return "";
    case "email":
      if (!value) return "Enter your email address.";
      return EMAIL.test(value) ? "" : "Enter a valid email address.";
    case "phone":
      if (!value) return "Enter your mobile number.";
      return /^\d{10}$/.test(value) ? "" : "Mobile number must be exactly 10 digits.";
    case "url":
      if (!value) {
        return el.dataset.optional ? "" : `Enter your ${label.toLowerCase()}.`;
      }
      return isUrl(value) ? "" : "Enter a valid link, e.g. https://yourwebsite.com.";
    case "select":
      return value ? "" : `Select ${label.toLowerCase()}.`;
    case "file":
      return el.files?.length ? "" : `Upload your ${label.toLowerCase()}.`;
    case "checkbox":
      return el.checked ? "" : `Agree to ${label} to continue.`;
    default:
      return "";
  }
}

/** Keeps a phone input to digits only, at most 10 of them (also on paste). */
export function sanitizePhone(event) {
  event.target.value = event.target.value.replace(/\D/g, "").slice(0, 10);
}

/** Props that make an input a 10-digit, digits-only mobile number field. */
export const phoneInputProps = {
  type: "tel",
  inputMode: "numeric",
  autoComplete: "tel-national",
  maxLength: 10,
  onInput: sanitizePhone,
  "data-rule": "phone",
  "data-label": "Mobile number",
};

export function useFormValidation() {
  const [errors, setErrors] = useState({});
  const [isValid, setIsValid] = useState(false);
  const [fieldsReady, setFieldsReady] = useState(false);

  const validateField = (el) => {
    if (!el?.name || !el.dataset?.rule) return;
    const message = check(el);
    setErrors((prev) =>
      (prev[el.name] ?? "") === message ? prev : { ...prev, [el.name]: message },
    );
  };

  /** Recomputes whether every marked control currently passes, without
   *  touching `errors` (so the submit button can stay disabled before the
   *  visitor has a reason to see any error message). `fieldsReady` excludes
   *  the consent checkbox, so it can only be ticked once every other field
   *  already validates. */
  const recomputeValidity = (form) => {
    let allValid = true;
    let otherFieldsValid = true;
    for (const el of form.elements) {
      if (!el.name || !el.dataset?.rule) continue;
      if (check(el)) {
        allValid = false;
        if (el.dataset.rule !== "checkbox") otherFieldsValid = false;
      }
    }
    setIsValid(allValid);
    setFieldsReady(otherFieldsValid);
  };

  const formProps = {
    noValidate: true,
    onBlur: (event) => {
      validateField(event.target);
      recomputeValidity(event.currentTarget);
    },
    onChange: (event) => {
      // Re-check as soon as a field that already shows an error changes.
      if (errors[event.target.name]) validateField(event.target);
      recomputeValidity(event.currentTarget);
    },
  };

  /** Validates every marked control; focuses the first invalid one. */
  const validateAll = (form) => {
    const next = {};
    let first = null;
    for (const el of form.elements) {
      if (!el.name || !el.dataset?.rule) continue;
      const message = check(el);
      next[el.name] = message;
      if (message && !first) first = el;
    }
    setErrors(next);
    first?.focus();
    return !first;
  };

  /** aria attributes for a control, wired to its <FieldError />. */
  const fieldProps = (name) => ({
    "aria-invalid": errors[name] ? true : undefined,
    "aria-describedby": errors[name] ? `${name}-error` : undefined,
  });

  return { errors, isValid, fieldsReady, formProps, validateAll, fieldProps };
}

/**
 * A themed dropdown that replaces a native <select>, since browsers render
 * an open <select>'s option list themselves and ignore most of its styling.
 * A visually-hidden <select> stays in the form so the shared validation
 * (`data-rule="select"`, `form.elements`, blur/change checks) keeps working
 * unchanged; the visible button + listbox are purely presentational.
 */
export function SelectField({ id, name, label, placeholder, options, fieldProps }) {
  const [open, setOpen] = useState(false);
  const [value, setValue] = useState("");
  const [listStyle, setListStyle] = useState(null);
  const wrapRef = useRef(null);
  const triggerRef = useRef(null);
  const listRef = useRef(null);
  const hiddenRef = useRef(null);

  // The list is portalled to <body> and fixed under the trigger so a dialog's
  // rounded, overflow-clipped panel can never cut it off.
  useLayoutEffect(() => {
    if (!open) return;
    const rect = triggerRef.current.getBoundingClientRect();
    const gap = 8;
    const margin = 16;
    const wanted = Math.min(260, options.length * 38 + 16);
    const below = window.innerHeight - rect.bottom - gap - margin;
    const above = rect.top - gap - margin;
    const flip = below < wanted && above > below;
    setListStyle({
      position: "fixed",
      left: rect.left,
      width: rect.width,
      right: "auto",
      zIndex: 200,
      maxHeight: Math.max(120, Math.min(260, flip ? above : below)),
      ...(flip
        ? { top: "auto", bottom: window.innerHeight - rect.top + gap }
        : { top: rect.bottom + gap, bottom: "auto" }),
    });
  }, [open, options.length]);

  useEffect(() => {
    if (!open) return undefined;
    const onPointerDown = (event) => {
      const inside =
        wrapRef.current?.contains(event.target) || listRef.current?.contains(event.target);
      if (!inside) setOpen(false);
    };
    const onKeyDown = (event) => {
      if (event.key !== "Escape") return;
      // Close only the list, not the dialog that contains it.
      event.stopImmediatePropagation();
      setOpen(false);
    };
    const close = () => setOpen(false);
    const closeOnOuterScroll = (event) => {
      if (!listRef.current?.contains(event.target)) setOpen(false);
    };
    document.addEventListener("mousedown", onPointerDown);
    document.addEventListener("keydown", onKeyDown, true);
    window.addEventListener("resize", close);
    window.addEventListener("scroll", closeOnOuterScroll, true);
    return () => {
      document.removeEventListener("mousedown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown, true);
      window.removeEventListener("resize", close);
      window.removeEventListener("scroll", closeOnOuterScroll, true);
    };
  }, [open]);

  const selected = options.find((option) => option.value === value);

  const commit = (nextValue) => {
    setValue(nextValue);
    setOpen(false);
    const hidden = hiddenRef.current;
    if (hidden) {
      hidden.value = nextValue;
      hidden.dispatchEvent(new Event("change", { bubbles: true }));
    }
  };

  const handleTriggerBlur = () => {
    // Give a mousedown-selected option a tick to commit before validating.
    requestAnimationFrame(() => {
      hiddenRef.current?.dispatchEvent(new FocusEvent("focusout", { bubbles: true }));
    });
  };

  return (
    <div className={styles.selectWrap} ref={wrapRef}>
      <select
        ref={hiddenRef}
        id={`${id}-native`}
        name={name}
        value={value}
        onChange={() => {}}
        data-rule="select"
        data-label={label}
        tabIndex={-1}
        aria-hidden="true"
        className={styles.selectHidden}
      >
        <option value="" disabled>
          {placeholder}
        </option>
        {options.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>

      <button
        ref={triggerRef}
        type="button"
        id={id}
        className={styles.select}
        aria-haspopup="listbox"
        aria-expanded={open}
        onClick={() => setOpen((prev) => !prev)}
        onBlur={handleTriggerBlur}
        {...fieldProps}
      >
        <span className={selected ? undefined : styles.selectPlaceholder}>
          {selected ? selected.label : placeholder}
        </span>
      </button>

      <img
        src={asset.arrowUp01}
        alt=""
        className={cx(styles.selectIcon, open && styles.selectIconOpen)}
      />

      {open && listStyle
        ? createPortal(
            <ul
              ref={listRef}
              className={styles.selectList}
              style={listStyle}
              role="listbox"
            >
              {options.map((option) => (
                <li
                  key={option.value}
                  role="option"
                  aria-selected={option.value === value}
                  className={cx(
                    styles.selectOption,
                    option.value === value && styles.selectOptionActive,
                  )}
                  onMouseDown={(event) => {
                    event.preventDefault();
                    commit(option.value);
                  }}
                >
                  {option.label}
                </li>
              ))}
            </ul>,
            document.body,
          )
        : null}
    </div>
  );
}

export function FieldError({ name, errors }) {
  return errors[name] ? (
    <p id={`${name}-error`} role="alert" className={styles.error}>
      {errors[name]}
    </p>
  ) : null;
}
