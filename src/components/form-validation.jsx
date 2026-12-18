import { useState } from "react";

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
      if (!value) return `Please enter your ${label.toLowerCase()}.`;
      if (value.length < 2) return `${label} must be at least 2 characters.`;
      return "";
    case "email":
      if (!value) return "Please enter your email address.";
      return EMAIL.test(value) ? "" : "Enter a valid email address, e.g. name@company.com.";
    case "phone":
      if (!value) return "Please enter your mobile number.";
      return /^\d{10}$/.test(value) ? "" : "Mobile number must be exactly 10 digits.";
    case "url":
      if (!value) {
        return el.dataset.optional ? "" : `Please enter your ${label.toLowerCase()}.`;
      }
      return isUrl(value) ? "" : "Enter a valid link, e.g. https://yourwebsite.com.";
    case "select":
      return value ? "" : `Please select ${label.toLowerCase()}.`;
    case "file":
      return el.files?.length ? "" : `Please upload your ${label.toLowerCase()}.`;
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

  const validateField = (el) => {
    if (!el?.name || !el.dataset?.rule) return;
    const message = check(el);
    setErrors((prev) =>
      (prev[el.name] ?? "") === message ? prev : { ...prev, [el.name]: message },
    );
  };

  const formProps = {
    noValidate: true,
    onBlur: (event) => validateField(event.target),
    onChange: (event) => {
      // Re-check as soon as a field that already shows an error changes.
      if (errors[event.target.name]) validateField(event.target);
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

  return { errors, formProps, validateAll, fieldProps };
}

export function FieldError({ name, errors }) {
  return errors[name] ? (
    <p id={`${name}-error`} role="alert" className={styles.error}>
      {errors[name]}
    </p>
  ) : null;
}
